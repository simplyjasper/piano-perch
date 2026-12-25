// Piano Perch: shared parts. Storage, players, sound, microphone, life-size keyboard and the bird.
// © 2027 Jasper Ang. All rights reserved.
const $ = i => document.getElementById(i), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const makeStore = p => ({ get(k, d) { try { return JSON.parse(localStorage.getItem(p + '.' + k)) ?? d } catch { return d } }, set(k, v) { try { localStorage.setItem(p + '.' + k, JSON.stringify(v)) } catch { } } });
const NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
let flats = false;                         // true while a song is written with flats
const isBlack = m => [1, 3, 6, 8, 10].includes(m % 12), letter = m => flats && isBlack(m) ? NAMES[m % 12 + 1] + '♭' : NAMES[m % 12], nameOf = m => letter(m) + (Math.floor(m / 12) - 1);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, INK = '#2a0a14', IVORY = '#fff5e0';
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');

/* ---------- sound out ---------- */
let ac = null, bus = null;
// While the app itself makes a sound the mic would hear it as a second note, so strikes in that window are ignored.
const own = { from: 0, to: 0, held: 0, start() { const t = performance.now(); if (!this.held && t > this.to) this.from = t }, until(ms) { this.to = Math.max(this.to, performance.now() + ms) }, covers(t) { return t > this.from - 30 && (this.held > 0 || t < this.to) } };
function audio() {
  if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }); bus = ac.createDynamicsCompressor(); bus.threshold.value = -14; bus.connect(ac.destination) }
  if (ac.state !== 'running') ac.resume().catch(() => { }); return ac;
}
// A piano-like note that rings, fading slowly like a real string, until off() drops the damper.
function noteOn(m, wait = 0) {
  const c = audio(), t = c.currentTime + wait, f = 440 * 2 ** ((m - 69) / 12), ring = clamp(13 * 2 ** ((60 - m) / 20), 5, 20), g = c.createGain(), os = [];
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.3, t + .005); g.connect(bus);
  for (const [r, a] of [[1, 1], [2.001, .5], [3.004, .26], [4.01, .15], [5.02, .08], [6.04, .04]]) {
    const o = c.createOscillator(), k = c.createGain(); o.frequency.value = f * r; if (f * r > 12000) continue;
    k.gain.setValueAtTime(a, t); k.gain.exponentialRampToValueAtTime(a * (r < 2 ? .55 : .3), t + .35); k.gain.exponentialRampToValueAtTime(a * (r < 2 ? .03 : .004), t + ring); k.gain.exponentialRampToValueAtTime(.0001, t + ring + 2); o.connect(k).connect(g); o.start(t); o.stop(t + ring + 2); os.push(o);
  }
  let gone = false;
  return { off(after = 0) { if (gone) return; gone = true; const s = Math.max(c.currentTime + after, t + .12); if (!after) g.gain.cancelScheduledValues(s); g.gain.setTargetAtTime(0, s, .07); for (const o of os) o.stop(s + .6) } };
}
function pluck(m, len = .6, wait = 0) { own.start(); own.until((wait + len) * 1000 + 450); noteOn(m, wait).off(wait + len) }
const cheer = () => [72, 76, 79, 84].forEach((m, i) => pluck(m, i > 2 ? .8 : .2, i * .13));

/* ---------- screen keys: press, hold to sustain, slide to the next key ---------- */
const held = new Map(), isHeld = m => { for (const h of held.values()) if (h.m === m) return true; return false };
function press(id, m, strike) {
  const cold = !ac || ac.state !== 'running'; own.start(); own.held++; const h = { m, cold, v: noteOn(m) }; held.set(id, h); strike(m, 'touch');
}
function lift(id) { const h = held.get(id); if (!h) return; held.delete(id); h.v.off(); own.held--; own.until(450); if (h.cold) { audio(); pluck(h.m, .4) } } // iPads only allow sound once the first touch ends
const liftAll = () => { for (const id of [...held.keys()]) lift(id) };
function playable(cv, keyFor, strike) {
  const at = e => { const r = cv.getBoundingClientRect(); return keyFor(e.clientX - r.left, e.clientY - r.top) };
  cv.addEventListener('pointerdown', e => { if (e.button) return; const k = at(e); if (!k) return; try { cv.setPointerCapture(e.pointerId) } catch { } lift(e.pointerId); press(e.pointerId, k.m, strike) });
  cv.addEventListener('pointermove', e => { const h = held.get(e.pointerId); if (!h) return; const k = at(e); if (k && k.m !== h.m) { lift(e.pointerId); press(e.pointerId, k.m, strike) } });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) cv.addEventListener(t, e => lift(e.pointerId));
  cv.addEventListener('contextmenu', e => e.preventDefault()); cv.addEventListener('touchstart', e => e.preventDefault(), { passive: false }); // no long-press menu
}
addEventListener('blur', liftAll);
// Keys hidden but no mic to listen with: a tap anywhere on the page means "I played that one".
const byPage = () => me.piano === 'real' && !mic.on;
function earUi(box, text, watch) { const t = byPage(); box.hidden = watch || !mic.on && !t; box.classList.toggle('tap', t); text.textContent = t ? 'Tap after each note' : 'I’m listening' }

/* ---------- one answer per strike ---------- */
// The mic and the screen both count. If the same key arrives from both at once, count it once.
const lastHit = { m: 0, from: '', t: -1e9 };
const twin = (m, from, t) => lastHit.m === m && lastHit.from !== from && Math.abs(t - lastHit.t) < 400;
const counted = (m, from, t) => Object.assign(lastHit, { m, from, t });

/* ---------- microphone ---------- */
const mic = { on: false, ear: null, nodes: [], off: null, tuning: 0, usual: 0, onNote() { } };
async function startMic() {
  if (mic.on) return;
  if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(Error(), { name: 'NotAllowedError' });
  const c = audio();
  try { if (navigator.audioSession) navigator.audioSession.type = 'play-and-record' } catch { }
  // The voice clean-up filters would erase piano notes, so they are all switched off.
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
  const src = c.createMediaStreamSource(stream), sp = c.createScriptProcessor(512, 1, 1), z = c.createGain(); z.gain.value = 0;
  mic.ear = new NoteListener(c.sampleRate, n => {
    n.at = mic.off + n.sample / mic.ear.sr * 1000;                        // page time of the strike
    if (own.covers(n.at)) return;
    n.sure = n.confidence > .85 && n.attack > .8 && n.level > mic.usual * .3; // clear enough to call a wrong note
    mic.onNote(n);
  });
  mic.ear.tuning = mic.tuning; mic.off = null;
  sp.onaudioprocess = e => {
    if (!mic.ear) return;
    const x = e.inputBuffer.getChannelData(0), end = (mic.ear.count + x.length) / c.sampleRate * 1000, d = performance.now() - end;
    mic.off = mic.off === null || d < mic.off || d > mic.off + 400 ? d : mic.off + .002; // steady map from samples to page time
    mic.ear.push(x);
  };
  src.connect(sp); sp.connect(z); z.connect(c.destination);
  Object.assign(mic, { on: true, stream, nodes: [src, sp, z] });
  stream.getAudioTracks()[0].onended = () => { stopMic(); for (const k in APPS) APPS[k].pause() };
}
function stopMic() { mic.stream?.getTracks().forEach(t => t.stop()); mic.nodes.forEach(n => n.disconnect()); Object.assign(mic, { on: false, stream: null, ear: null, nodes: [] }) }
function learn(n, k) { // follow this piano's tuning and usual loudness from notes known to be right
  mic.usual = mic.usual ? mic.usual * .85 + n.level * .15 : n.level;
  if (mic.ear && Math.abs(n.cents) < 45) mic.ear.tuning = mic.tuning = clamp(mic.tuning + n.cents * k, -45, 45);
}
const micFail = e => e?.name === 'NotFoundError' ? 'Grown-ups: no microphone was found on this device.'
  : /claude/.test(location.hostname) ? 'Grown-ups: the mic isn’t available. If you just allowed it, the page may have reloaded, so press Play once more. The Claude app doesn’t allow the mic. To have your piano heard, open simplyjasper.github.io/piano-perch in Safari.'
    : 'Grown-ups: the mic is switched off for this page. Allow the microphone in the browser’s settings for this website, then press Play again.';

/* ---------- life-size keyboard ---------- */
// A real white key is 23.5 mm wide and a black key 13.7 mm. CSS pixels per mm differ by device.
const guessMm = () => { const s = Math.min(screen.width, screen.height), t = navigator.maxTouchPoints > 1; return !t ? 96 / 25.4 : s < 600 || s === 744 ? 6.42 : 5.2 };
const SHIFT = { 1: -2.4, 3: 2.4, 6: -3.4, 8: 0, 10: 3.4 };                  // black keys sit slightly off the gaps, in mm
function keyboard(lo, hi, W, H, mm) {
  let a = lo, b = hi; if (isBlack(a)) a--; if (isBlack(b)) b++;
  let n = 0; for (let m = a; m <= b; m++) n += !isBlack(m);
  let ww = 23.5 * mm; const fit = Math.max(1, Math.floor(W / ww + .02)); let real = true;
  if (n > fit) { ww = W / n; real = false }
  for (let up = false; n < fit; up = !up) { if (up) { if (b < 107) { b++; if (isBlack(b)) b++; n++ } } else if (a > 21) { a--; if (isBlack(a)) a--; n++ } if (a <= 21 && b >= 107) break }
  const x0 = (W - n * ww) / 2, u = ww / 23.5, keys = []; let i = 0;
  for (let m = a; m <= b; m++) { const k = isBlack(m); keys.push({ m, k, x: x0 + (k ? i * ww + SHIFT[m % 12] * u : (i + .5) * ww), w: k ? 13.7 * u : ww }); if (!k) i++ }
  return { keys, at: Object.fromEntries(keys.map(k => [k.m, k])), ww, x0, real, h: Math.min(H * .34, 150 * u) };
}
function drawKeys(g, K, W, H, now, flash, want, names, fingers) { if (!K.h) return; // fingers: {midi: {f, side}} to show on the keys
  const ky = H - K.h; g.fillStyle = INK; g.fillRect(0, ky, W, K.h); g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const pass of [false, true]) for (const k of K.keys) {
    if (k.k !== pass) continue; const f = flash[k.m], on = f && now - f.t < 320 || isHeld(k.m), h = k.k ? K.h * (K.cut || .63) : K.h - 2, w = want === k.m;
    g.fillStyle = on ? (f?.ok === false ? '#ffab8f' : f?.ok ? '#6fe0d2' : '#f3d9a4') : w ? '#ffcb3d' : k.k ? INK : IVORY;
    const y = ky + (on ? 4 : 0); g.beginPath(); if (g.roundRect) g.roundRect(k.x - k.w / 2 + 1, y, k.w - 2, h, [0, 0, 6, 6]); else g.rect(k.x - k.w / 2 + 1, y, k.w - 2, h); g.fill();
    if (k.k) { g.strokeStyle = '#7a3a4b'; g.lineWidth = 1.5; g.stroke() }
    if (names && (!k.k || w || on)) { g.fillStyle = k.k && !w && !on ? IVORY : INK; g.font = '800 ' + clamp(k.w * .28, 13, 34) + 'px Nunito,system-ui,sans-serif'; g.fillText(letter(k.m), k.x, ky + h - (k.k ? 24 : 48)); if (k.m === 60 && K.ww > 60) { g.font = '800 14px Nunito,system-ui,sans-serif'; g.fillText('middle C', k.x, ky + h - 18) } }
    const p = fingers?.[k.m]; if (p && K.ww > 40) { const r = clamp(K.ww * .13, 8, 15); fingerBadge(g, names && !k.k ? k.x + k.w / 2 - r - 5 : k.x, k.k ? ky + h * .55 : ky + h - 48, r, p.f, p.side) }
  }
}
function keyAt(K, H, x, y) { const ky = H - K.h; if (y < ky) return null; return K.keys.find(k => k.k && y < ky + K.h * (K.cut || .63) && Math.abs(x - k.x) < k.w / 2) || K.keys.find(k => !k.k && Math.abs(x - k.x) <= k.w / 2) || null }

/* ---------- the bird, and small pictures ---------- */
const svg = (b, s = 48) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${s}" height="${s}" aria-hidden="true">${b}</svg>`;
// One set of feathers for each colour a child can pick: body, wing, tummy.
const FEATHERS = { teal: ['#22a99d', '#13867d', '#d6f7ef'], red: ['#e2574c', '#b8372f', '#ffe3dc'], blue: ['#4a90e2', '#2c68b4', '#dcebff'], purple: ['#8f6ad8', '#6a47b0', '#ece2ff'], yellow: ['#f7c33c', '#d18f12', '#fff4d2'], pink: ['#ef7fab', '#c9527f', '#ffe4ee'] };
const BIRD = (up, c = 'teal') => { const [body, wing, tummy] = FEATHERS[c] || FEATHERS.teal; return `<path d="M8 30 1 25l2 9z" fill="${wing}"/><path d="M18 40v5m8-5v5" stroke="#d97a1c" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="22" cy="27" rx="16" ry="14.5" fill="${body}"/><ellipse cx="26" cy="32" rx="10" ry="8.5" fill="${tummy}"/><path d="M26 12q-2-8 4-9-1 4 2 9z" fill="${wing}"/><path d="M36 ${up ? '19l10-5-4 7 3 5' : '20l11 4'}-11 ${up ? 2 : 4}z" fill="#ffb52e"/><circle cx="29.5" cy="20" r="4.6" fill="#fff"/><circle cx="31" cy="20" r="2.6" fill="#2a0a14"/><circle cx="32" cy="19" r=".9" fill="#fff"/><path d="${up ? 'M8 25Q4 10 14 6q6 8 6 19z' : 'M7 25q4 15 17 7-1-9-9-11z'}" fill="${wing}"/>` };
const pic = b => { const i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(svg(b, 144)); return i };
const birds = {}; function dressBird(c) { birds.sit = pic(BIRD(false, c)); birds.up = pic(BIRD(true, c)) }
const bird = { x: null, y: 0, t: 0 };
function drawBird(g, x, y, s, now, happy) { // eases towards its perch at (x, y = feet), with a little hop
  if (bird.x === null || calm) { bird.x = x; bird.y = y } const far = Math.hypot(x - bird.x, y - bird.y); bird.x += (x - bird.x) * .2; bird.y += (y - bird.y) * .2;
  const lift = calm ? 0 : Math.min(26, far * .3) + (happy ? Math.abs(Math.sin(now / 90)) * 10 : 0), im = happy || far > 14 ? birds.up : birds.sit;
  if (im.complete && im.naturalWidth) g.drawImage(im, bird.x - s / 2, bird.y - s * .93 - lift, s, s);
}
const STAR = c => `<path d="M24 4l6 13 14 2-10 10 2.500 14L24 36 11.500 43 14 29 4 19l14-2z" fill="${c}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;
const stars = (n, s) => [0, 1, 2].map(i => svg(STAR(i < n ? '#f2a81d' : '#e0ceb0'), s)).join('');
const PIC = {
  hand: '<path d="M13 44V27L7 20q0-4 4-3l5 5V8q3-4 5 0v11V5q3-4 5 0v14V8q3-4 5 0v13l1-8q4-3 5 1l-2 18-5 12z" fill="#f4b98a" stroke="#b8693c" stroke-width="2" stroke-linejoin="round"/>',
  bun: '<path d="M4 30Q4 12 24 12t20 18q0 10-20 10T4 30z" fill="#d98a3d"/><path d="M24 12v27M6 25q18-7 36 0" stroke="#fff5e0" stroke-width="5" fill="none"/>',
  lamb: '<path d="M16 34v9m14-9v9" stroke="#2a0a14" stroke-width="4" stroke-linecap="round"/><g fill="#fff" stroke="#cdbba0" stroke-width="1.500"><circle cx="15" cy="27" r="9"/><circle cx="24" cy="21" r="9"/><circle cx="30" cy="29" r="9"/><circle cx="21" cy="31" r="8"/></g><ellipse cx="37" cy="20" rx="7" ry="8" fill="#2a0a14"/><circle cx="39" cy="18" r="1.700" fill="#fff"/>',
  star: STAR('#ffcb3d'),
  moon: '<path d="M31 5A20 20 0 1 0 43 34 17 17 0 0 1 31 5z" fill="#ffcb3d"/>',
  bell: '<path d="M8 36q6-4 6-14 0-13 10-13t10 13q0 10 6 14z" fill="#f2a81d"/><circle cx="24" cy="40" r="5" fill="#a01735"/><circle cx="24" cy="7" r="3" fill="#a01735"/>',
  sun: '<g stroke="#f2a81d" stroke-width="4" stroke-linecap="round"><path d="M24 3v5m0 32v5M3 24h5m32 0h5M9 9l4 4m22 22 4 4M39 9l-4 4M13 35l-4 4"/></g><circle cx="24" cy="24" r="11" fill="#ffcb3d"/>',
  gift: '<path d="M7 20h34v23H7z" fill="#22a99d"/><path d="M4 13h40v9H4z" fill="#13867d"/><path d="M24 13v30M24 13q-14-1-9-8 6-3 9 8 3-11 9-8 5 7-9 8" stroke="#ffcb3d" stroke-width="4" fill="none"/>',
  rain: '<path d="M12 27a9 9 0 0 1 1-18 12 12 0 0 1 22 2 8 8 0 0 1 1 16z" fill="#8bb8d9"/><path d="M14 33l-3 8m13-8-3 8m13-8-3 8" stroke="#2f7fb5" stroke-width="4" stroke-linecap="round"/>',
  goose: '<path d="M8 30q12 4 18-4V13q0-8 7-8t7 8v12q0 15-17 15Q9 40 8 30z" fill="#fff" stroke="#b9a68a" stroke-width="2"/><path d="M39 11l8 3-8 3z" fill="#f28c1d"/><circle cx="34" cy="12" r="2" fill="#2a0a14"/><path d="M20 40v5m7-5v5" stroke="#f28c1d" stroke-width="3" stroke-linecap="round"/>',
  boat: '<path d="M4 30h40l-7 11H11z" fill="#a01735"/><path d="M23 4v24H8z" fill="#ffcb3d"/><path d="M27 10v18h12z" fill="#22a99d"/><path d="M3 45h42" stroke="#2f7fb5" stroke-width="3" stroke-linecap="round"/>',
  barn: '<path d="M5 21 24 5l19 16v22H5z" fill="#b8263f"/><path d="M16 43V27h16v16zM16 27l16 16M32 27 16 43" fill="none" stroke="#fff5e0" stroke-width="3"/><path d="M3 22 24 4l21 18" fill="none" stroke="#2a0a14" stroke-width="4" stroke-linecap="round"/>',
  dog: '<ellipse cx="24" cy="26" rx="15" ry="16" fill="#d99a5b"/><path d="M11 12Q2 14 4 30q7 1 9-8zM37 12q9 2 7 18-7 1-9-8z" fill="#7b4a27"/><circle cx="18" cy="23" r="2.4" fill="#2a0a14"/><circle cx="30" cy="23" r="2.4" fill="#2a0a14"/><ellipse cx="24" cy="31" rx="4" ry="3" fill="#2a0a14"/><path d="M24 33v4" stroke="#2a0a14" stroke-width="2"/>',
  bridge: '<path d="M2 32h44M12 8v34M36 8v34" stroke="#6b4a45" stroke-width="5" stroke-linecap="round"/><path d="M2 26Q8 20 12 10q12 22 24 0 4 10 10 16" fill="none" stroke="#e9a52b" stroke-width="3"/><path d="M3 44h42" stroke="#2f7fb5" stroke-width="3"/>',
  hill: '<path d="M2 42 18 12l9 16 6-9 13 23z" fill="#8f6ad8"/><path d="M18 12l-6 11 6-2 5 3z" fill="#fff"/><path d="M31 10q4 3 0 7M36 6q8 7 0 14" fill="none" stroke="#f2a81d" stroke-width="3" stroke-linecap="round"/>',
  cake: '<path d="M6 25h36v18H6z" fill="#f29bb0"/><path d="M6 25h36v6q-6 6-12 0-6 6-12 0-6 6-12 0z" fill="#fff"/><path d="M24 25V13" stroke="#22a99d" stroke-width="4"/><path d="M24 3q6 6 0 9-6-3 0-9z" fill="#f2a81d"/>',
  hat: '<path d="M8 35Q10 8 30 8q10 2 12 18l-7-6 2 15z" fill="#b8263f"/><path d="M5 33h35v9H5z" fill="#fff" stroke="#cdbba0" stroke-width="1.5"/><circle cx="42" cy="28" r="4.5" fill="#fff" stroke="#cdbba0" stroke-width="1.5"/>',
  crown: '<path d="M5 38V13l10 10 9-15 9 15 10-10v25z" fill="#f2b32d"/><circle cx="24" cy="30" r="4" fill="#a01735"/><circle cx="13" cy="31" r="2.6" fill="#22a99d"/><circle cx="35" cy="31" r="2.6" fill="#22a99d"/>',
  tree: '<path d="M20 38h8v7h-8z" fill="#7b4a27"/><path d="M24 4 10 21h6L6 38h36L32 21h6z" fill="#3f9250"/><circle cx="21" cy="19" r="2.5" fill="#ffcb3d"/><circle cx="29" cy="28" r="2.5" fill="#e2455f"/><circle cx="17" cy="32" r="2.5" fill="#ffcb3d"/>',
  shoe: '<path d="M4 36V20l12 1q6 8 18 9 10 1 10 9H4z" fill="#a01735"/><path d="M19 25l4-4m2 8 4-4" stroke="#fff5e0" stroke-width="3" stroke-linecap="round"/>',
  leaf: '<path d="M6 42Q4 10 42 6q0 34-28 30" fill="#4e9f4a"/><path d="M6 42 30 18" stroke="#fff5e0" stroke-width="3" stroke-linecap="round"/>',
  lantern: '<path d="M24 2v6M24 38v8" stroke="#f2a81d" stroke-width="3" stroke-linecap="round"/><ellipse cx="24" cy="23" rx="18" ry="13" fill="#d8283f"/><path d="M24 10v26M14 12q-6 11 0 22M34 12q6 11 0 22" fill="none" stroke="#ffcb3d" stroke-width="2"/><path d="M16 8h16v4H16zM16 34h16v4H16z" fill="#f2a81d"/>',
  packet: '<rect x="9" y="4" width="30" height="40" rx="4" fill="#d8283f"/><path d="M9 8q15 15 30 0" fill="none" stroke="#ffcb3d" stroke-width="2.5"/><circle cx="24" cy="26" r="8" fill="#ffcb3d"/><path d="M21 23h6v6h-6z" fill="#d8283f"/>',
  drum: '<path d="M7 17v17q17 12 34 0V17z" fill="#d8283f"/><ellipse cx="24" cy="17" rx="17" ry="8" fill="#fff5e0" stroke="#f2a81d" stroke-width="3"/><path d="M27 15 42 3M20 16 9 3" stroke="#7b4a27" stroke-width="3.5" stroke-linecap="round"/><g fill="#ffcb3d"><circle cx="12" cy="29" r="2"/><circle cx="24" cy="33" r="2"/><circle cx="36" cy="29" r="2"/></g>',
  flower: '<path d="M24 30v15M24 41q8 0 11-7-9-1-11 7z" fill="#4e9f4a" stroke="#4e9f4a" stroke-width="3"/><g fill="#fff" stroke="#cdbba0" stroke-width="1.5"><ellipse cx="24" cy="10" rx="5.500" ry="8"/><ellipse cx="24" cy="10" rx="5.500" ry="8" transform="rotate(72 24 20)"/><ellipse cx="24" cy="10" rx="5.500" ry="8" transform="rotate(144 24 20)"/><ellipse cx="24" cy="10" rx="5.500" ry="8" transform="rotate(216 24 20)"/><ellipse cx="24" cy="10" rx="5.500" ry="8" transform="rotate(288 24 20)"/></g><circle cx="24" cy="20" r="4" fill="#ffcb3d"/>',
  lion: '<path d="M5 24Q5 6 24 6t19 18q0 18-19 18T5 24z" fill="#f2a81d"/><path d="M10 26Q10 12 24 12t14 14q0 14-14 14T10 26z" fill="#d8283f"/><path d="M24 2l4 7h-8z" fill="#22a99d"/><g fill="#fff" stroke="#2a0a14" stroke-width="1.500"><circle cx="17" cy="21" r="5"/><circle cx="31" cy="21" r="5"/></g><circle cx="18" cy="22" r="2.2" fill="#2a0a14"/><circle cx="30" cy="22" r="2.2" fill="#2a0a14"/><path d="M15 31q9-4 18 0-2 7-9 7t-9-7z" fill="#fff5e0"/><circle cx="24" cy="27" r="2.500" fill="#ffcb3d"/>',
  holly: '<path d="M23 25Q19 20 21 15q-6 1-8-4-3 4-8 3 2 5-1 8 5 1 6 6 6-4 13-3zM25 25q4-5 2-10 6 1 8-4 3 4 8 3-2 5 1 8-5 1-6 6-6-4-13-3z" fill="#3f9250" stroke="#2b6b39" stroke-width="1.500" stroke-linejoin="round"/><g fill="#d8283f"><circle cx="24" cy="27" r="5"/><circle cx="18" cy="34" r="5"/><circle cx="30" cy="34" r="5"/></g>',
  candle: '<path d="M18 20h12v22H18z" fill="#fff5e0" stroke="#cdbba0" stroke-width="1.500"/><path d="M24 3q8 8 0 14-8-6 0-14z" fill="#f2a81d"/><path d="M10 40h28v5H10z" fill="#a01735"/><path d="M18 24q6 4 12 0v5q-6 4-12 0z" fill="#d8283f"/>',
  note: '<path d="M18 36V8l20-4v28" fill="none" stroke="#a01735" stroke-width="5" stroke-linejoin="round"/><ellipse cx="13" cy="37" rx="7" ry="5.500" fill="#a01735"/><ellipse cx="33" cy="33" rx="7" ry="5.500" fill="#a01735"/>',
};
let wake = null;
const awake = on => { if (on) navigator.wakeLock?.request('screen').then(l => wake = l).catch(() => { }); else { try { wake?.release() } catch { } wake = null } };
/* ---------- players: each child has a name, a bird, stars and settings of their own ---------- */
const disk = makeStore('pianoperch');
const players = disk.get('players', { list: [], cur: null }), savePlayers = () => disk.set('players', players);
const player = () => players.list.find(p => p.id === players.cur) || null;
const kidStore = part => ({ get: (k, d) => disk.get((players.cur || 'guest') + '.' + part + '.' + k, d), set: (k, v) => disk.set((players.cur || 'guest') + '.' + part + '.' + k, v) });
// Where a new player begins, chosen by a grown-up when they are added.
const STARTS = {
  new: { say: 'Just starting', more: 'Slow, and the right key always lights up', me: { hint: 'always' }, songs: { speed: .5 }, reading: { lv: 'a1' } },
  some: { say: 'Playing a little', more: 'Help appears after a few seconds', me: { hint: 'soon' }, songs: { speed: .75, song: 'mary' }, reading: { lv: 'a1' } },
  reads: { say: 'Reading notes', more: 'No letters on the keys, help only when asked', me: { hint: 'ask', names: false }, songs: { speed: .75, song: 'lightly' }, reading: { lv: 'c1' } }
};
function addPlayer(name, colour, start) {
  const p = { id: 'p' + Date.now().toString(36), name: name.trim().slice(0, 20), colour }; players.list.push(p); players.cur = p.id; savePlayers();
  const s = STARTS[start] || STARTS.new; for (const [part, key] of [['me', 'me'], ['songs', 'opt'], ['reading', 'opt']]) kidStore(part).set(key, s[part]); return p;
}
function dropPlayer(id) { players.list = players.list.filter(p => p.id !== id); if (players.cur === id) players.cur = players.list[0]?.id || null; savePlayers(); try { for (const k of Object.keys(localStorage)) if (k.startsWith('pianoperch.' + id + '.')) localStorage.removeItem(k) } catch { } }

/* ---------- settings: some belong to the device, some to the child ---------- */
const DEVICE = { mm: guessMm(), lag: 40, tuning: 0 }, CHILD = { names: true, anyOct: false, hint: 'soon', hands: true, fingers: true, piano: 'both' } /* piano: real, screen or both */, me = {};
function loadMe() { Object.assign(me, DEVICE, disk.get('device', {}), CHILD, kidStore('me').get('me', {}), { who: player()?.name || '' }); mic.tuning = me.tuning; dressBird(player()?.colour || 'teal') }
function saveMe() { me.tuning = mic.tuning; const pick = o => Object.fromEntries(Object.keys(o).map(k => [k, me[k]])); disk.set('device', pick(DEVICE)); kidStore('me').set('me', pick(CHILD)) }

{ // Bring over progress saved by Piano Steps, this app's earlier name, if it was used in this browser.
  const was = makeStore('psteps'), best = was.get('best', null);
  if (!players.list.length && best && !disk.get('moved', false)) {
    const m = makeStore('piano').get('me', {}); disk.set('moved', true);
    if (m.who) { addPlayer(m.who, 'teal', 'some'); kidStore('songs').set('best', best); kidStore('reading').set('best', makeStore('preader').get('best', {})); disk.set('mine', was.get('mine', [])); disk.set('device', { mm: m.mm || DEVICE.mm, lag: m.lag ?? 40, tuning: m.tuning || 0 }) }
  }
}
loadMe();
const SONGS = []; let parseSong = null;      // the song list and its reader live in falling.js; Read music uses the same songs
const APPS = {}; let tab = '';   // APPS.songs and APPS.reading offer note, pause, leave, enter, range, refresh, reload, score
