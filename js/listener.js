// Piano Perch: the listener.
// © 2026 Jasper Ang. All rights reserved.
// Listens to a stream of audio samples and reports piano notes as they are struck.
// 1. A short FFT every 512 samples finds the moment of each strike.
// 2. About 95 ms later, the spectrum just before the strike is subtracted from the
//    spectrum just after it, so notes still ringing do not hide the new one.
// 3. The new energy is matched against the harmonics of every candidate key.
class NoteListener {
  constructor(sampleRate, onNote) {
    this.sr = sampleRate; this.onNote = onNote;
    this.ring = new Float32Array(32768); this.count = 0;   // absolute sample counter
    this.hop = 512; this.nextHop = 1024;
    this.prev = null; this.flux = []; this.lastOnset = -1e9; this.pending = [];
    this.noise = 0.001; this.level = 0;
    this.tuning = 0;          // cents: how far this piano sits from A=440
    this.expected = null;     // midi number the game is waiting for, if any
    this.lo = 40; this.hi = 92;
    this.win = {}; this.hist = [];
  }
  push(block) {
    const R = this.ring, m = R.length - 1;
    for (let i = 0; i < block.length; i++) R[(this.count + i) & m] = block[i];
    this.count += block.length;
    while (this.nextHop <= this.count) { this.step(this.nextHop); this.nextHop += this.hop; }
  }
  spectrum(end, len, size) { // windowed magnitude spectrum of the len samples before end
    const key = len; let w = this.win[key];
    if (!w) { w = this.win[key] = new Float32Array(len); for (let i = 0; i < len; i++) w[i] = (0.5 - 0.5 * Math.cos(2 * Math.PI * i / len)) * 4 / len; }
    const re = new Float32Array(size), im = new Float32Array(size), m = this.ring.length - 1;
    const s = end - len;
    for (let i = 0; i < len; i++) re[i] = (s + i < 0 ? 0 : this.ring[(s + i) & m]) * w[i];
    fft(re, im);
    const out = new Float32Array(size / 2);
    for (let i = 0; i < out.length; i++) out[i] = Math.hypot(re[i], im[i]);
    return out;
  }
  step(end) {
    const mag = this.spectrum(end, 1024, 1024), bin = this.sr / 1024;
    const a = Math.ceil(120 / bin), b = Math.floor(5000 / bin);
    let e = 0; const cur = new Float32Array(b);
    for (let i = a; i < b; i++) { e += mag[i] * mag[i]; cur[i] = Math.log1p(mag[i] * 1500); }
    this.level = Math.sqrt(e / 2); this.hist.push(this.level); if (this.hist.length > 24) this.hist.shift();
    this.noise = this.level < this.noise ? this.noise * 0.9 + this.level * 0.1 : Math.min(0.01, this.noise * 1.002);
    let f = 0; if (this.prev) for (let i = a; i < b; i++) f += Math.max(0, cur[i] - this.prev[i]);
    f /= (b - a); this.prev = cur;
    const h = this.flux, sorted = [...h].sort((x, y) => x - y), med = sorted[sorted.length >> 1] || 0;
    const loud = this.level > Math.max(0.0012, this.noise * 2.5);
    if (loud && f > 0.045 + med * 2.2 && end - this.lastOnset > this.sr * 0.085) {
      this.lastOnset = end; this.onLevel = this.level; this.pending.push(end - 256);
    } else if (loud && this.pending.length && end - this.lastOnset > this.hop * 2 && f > 0.045 + med * 1.5 && this.level > this.onLevel * 1.9 && this.level > this.hist[this.hist.length - 2] * 1.25) {
      // A key release or bump came just before the real strike: time it from the strike instead.
      this.lastOnset = end; this.onLevel = this.level; this.pending[this.pending.length - 1] = end - 256;
    }
    h.push(f); if (h.length > 16) h.shift();
    const wait = Math.round(this.sr * 0.095);
    while (this.pending.length && end >= this.pending[0] + wait) this.decide(this.pending.shift(), end);
  }
  decide(onset, now) {
    const len = 4096, size = 8192;
    const post = this.spectrum(now, len, size), pre = this.spectrum(onset - 400, len, size);
    const d = new Float32Array(post.length);
    for (let i = 0; i < d.length; i++) d[i] = Math.sqrt(Math.max(0, post[i] - pre[i] * 1.05));
    const r = this.match(d);
    // A hammer strike is loudest at once; a voice swells. Compare the first 45 ms with what follows.
    const n = Math.round((now - onset) / this.hop), h = this.hist.slice(-n - 1), k = Math.min(h.length - 2, Math.round(this.sr * 0.045 / this.hop) + 1);
    const attack = Math.max(...h.slice(0, k)) / (Math.max(...h.slice(k)) || 1);
    if (r && attack > 0.62) this.onNote({ attack, midi: r.midi, cents: r.cents, confidence: r.conf, sample: onset, level: this.level });
  }
  match(d) {
    const bin = this.sr / 8192, tune = Math.pow(2, this.tuning / 1200), pk = [];
    // Work from spectral peaks: position (interpolated) and strength.
    const top = Math.min(d.length - 2, Math.floor(5000 / bin)); let max = 0;
    for (let i = Math.floor(70 / bin); i < top; i++) max = Math.max(max, d[i]);
    if (max < 0.012) return null;
    for (let i = Math.floor(70 / bin); i < top; i++) if (d[i] > max * 0.08 && d[i] >= d[i - 1] && d[i] > d[i + 1]) {
      const x = d[i - 1], y = d[i], z = d[i + 1], p = 0.5 * (x - z) / (x - 2 * y + z || 1);
      pk.push([(i + p) * bin, y]);
    }
    let total = 0, power = 0; for (const p of pk) { total += p[1]; power += p[1] ** 4; }
    let best = null, exp = null;
    for (let m = this.lo; m <= this.hi; m++) {
      const f0 = 440 * Math.pow(2, (m - 69) / 12) * tune; if (f0 < 75) continue;
      const stiff = 0.00035 * Math.pow(2, (m - 60) / 10); // piano strings run sharp in their upper harmonics
      let hit = 0, seen = 0, want = 0, cs = 0, cw = 0, first = 0, pow = 0;
      for (let h = 1; h <= 10; h++) {
        const f = f0 * h * Math.sqrt(1 + stiff * h * h); if (f > 4800) break;
        const w = 1 / Math.pow(h, 0.55), tol = Math.max(f * 0.027, bin * 1.1); want += w;
        let s = 0, c = 0, raw = 0;
        for (const p of pk) { const q = Math.abs(p[0] - f); if (q < tol) { const v = p[1] * (1 - 0.5 * q / tol); if (v > s) { s = v; raw = p[1]; c = 1200 * Math.log2(p[0] / f); } } }
        if (h === 1) first = s;
        hit += s; pow += raw ** 4; seen += w * Math.min(1, s / (max * 0.35)); cs += c * s; cw += s;
      }
      // share of the new sound this key explains, times how complete its harmonics are
      const share = hit / total, full = seen / want;
      const score = share * (0.35 + 0.65 * full) * (first > max * 0.12 ? 1 : 0.7);
      const c = { midi: m, score, conf: pow / power, cents: cw ? cs / cw : 0 };
      if (!best || score > best.score) best = c;
      if (m === this.expected) exp = c;
    }
    if (exp && best && exp.score > best.score * 0.88) best = exp;
    return best && best.conf > 0.4 && best.score > 0.07 ? best : null;
  }
}
function fft(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
  for (let len = 2; len <= n; len <<= 1) {
    const half = len >> 1, st = n / len; let T = fft.t; if (!T || T.n !== n) { T = (fft.c ??= {})[n]; if (!T) { T = { n, c: new Float32Array(n / 2), s: new Float32Array(n / 2) }; for (let i = 0; i < n / 2; i++) { T.c[i] = Math.cos(2 * Math.PI * i / n); T.s[i] = -Math.sin(2 * Math.PI * i / n); } fft.c[n] = T; } fft.t = T; }
    for (let i = 0; i < n; i += len) for (let k = 0; k < half; k++) {
      const wr = T.c[k * st], wi = T.s[k * st], a = i + k, b = a + half;
      const xr = re[b] * wr - im[b] * wi, xi = re[b] * wi + im[b] * wr;
      re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi;
    }
  }
}
