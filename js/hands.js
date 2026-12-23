// Piano Perch: hands. Works out which finger plays each note, and shows a child where to put their hands before a song.
// © 2027 Jasper Ang. All rights reserved.
const HAND = { R: '#ffd05c', L: '#8fd0ff' };                                   // right hand yellow, left hand blue, everywhere
const FINGER = ['', 'thumb', 'pointer', 'middle finger', 'ring finger', 'little finger'];
const DEG = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6], WHITES = [0, 2, 4, 5, 7, 9, 11];
// Every key as a white-key number. A black key takes the finger of the letter it is named after.
const whiteOf = m => Math.floor(m / 12) * 7 + DEG[m % 12] + (flats && isBlack(m) ? 1 : 0), keyOf = w => Math.floor(w / 7) * 12 + WHITES[((w % 7) + 7) % 7];

// A hand covers five white keys side by side. Find the places it should sit so that it moves as little as possible.
// Each note gets: side (R or L), f (finger 1 to 5) and thumb (the white key under the thumb).
function giveFingers(notes, fixed) {
  const top = Math.max(...notes.map(n => n.m)), both = notes.some(n => n.clef ? n.clef === 'treble' : n.m >= 60) && notes.some(n => n.clef ? n.clef === 'bass' : n.m < 60);
  for (const n of notes) n.side = n.clef ? (n.clef === 'bass' ? 'L' : 'R') : n.m >= 60 ? 'R' : 'L';     // below middle C is for the left hand
  notes.black = {}; for (const n of notes) if (isBlack(n.m)) notes.black[whiteOf(n.m)] = n.m; for (const n of notes) if (!isBlack(n.m)) delete notes.black[whiteOf(n.m)]; // letters this song only plays as black keys
  for (const side of ['R', 'L']) {
    const mine = notes.filter(n => n.side === side), runs = []; if (!mine.length) continue;
    for (const n of mine) { const r = runs.at(-1); if (r && r[0].m === n.m) r.push(n); else runs.push([n]) }
    const finger = (w, t) => side === 'R' ? w - t + 1 : t - w + 1, C4 = whiteOf(60), only = fixed?.[side] !== undefined ? whiteOf(fixed[side]) : null;
    const liked = t => side === 'R' ? t % 7 === 0 || t % 7 === 4 : both && !mine[0].clef ? t === C4 - 1 : t === C4 || t % 7 === 4;   // homes from the first piano books
    const edge = side === 'R' ? Math.min(...mine.map(n => whiteOf(n.m))) : Math.max(...mine.map(n => whiteOf(n.m)));
    let prev = null; const back = [];
    for (const r of runs) {
      const w = whiteOf(r[0].m), now = new Map(), last = back.length && runs[back.length - 1].at(-1), rest = last && last.d > r[0].d * 1.5 ? .5 : 1;
      for (let f = 1; f <= 5; f++) {
        const t = side === 'R' ? w - f + 1 : w + f - 1; if (only !== null && t !== only) continue; const short = isBlack(r[0].m) ? (f === 1 ? 1.2 : f === 5 ? .4 : 0) : 0; /* black keys are for the longer fingers */ let cost = Infinity, from = null;
        if (!prev) cost = (liked(t) ? 0 : .3) + .05 * Math.abs(t - edge);
        else for (const [pt, p] of prev) { const d = Math.abs(t - pt), up = (w - p.w) * (side === 'R' ? 1 : -1) * (f - p.f), c = p.cost + ((d ? .35 + .12 * d : 0) + (d > 2 ? .8 : up <= 0 ? .9 : 0)) * rest; /* no jumps, sliding or crossing over, unless a long note gives time to move */ if (c < cost) { cost = c; from = pt } }
        now.set(t, { cost: cost + short, from, f, w });
      }
      if (!now.size) return giveFingers(notes);
      back.push(now); prev = now;
    }
    let t = [...prev].reduce((a, b) => b[1].cost < a[1].cost ? b : a)[0];
    for (let i = runs.length - 1; i >= 0; i--) { const b = back[i].get(t); for (const n of runs[i]) Object.assign(n, { f: b.f, thumb: t }); t = b.from }
  }
  return notes;
}
const reach = (side, thumb, black = {}) => [1, 2, 3, 4, 5].map(f => { const w = side === 'R' ? thumb + f - 1 : thumb - f + 1; return { f, side, m: (f > 1 && black[w]) || keyOf(w) } });
// Which finger rests on which key when note i is due: {midi: {f, side}}.
function fingersAt(notes, i) {
  const out = {}; for (const side of ['L', 'R']) { let n = null; for (let k = Math.min(i, notes.length - 1); k >= 0 && !n; k--) if (notes[k].side === side) n = notes[k]; n ||= notes.find(x => x.side === side); if (n?.thumb !== undefined) for (const x of reach(side, n.thumb, notes.black)) out[x.m] ||= x } return out;
}
// Words for a real change of place, or '' if the hand stays about where it is.
function moveCue(notes, i) { const n = notes[i]; if (!n?.f) return ''; for (let k = i - 1; k >= 0; k--) if (notes[k].side === n.side) return Math.abs(n.thumb - notes[k].thumb) >= 3 ? (n.thumb > notes[k].thumb ? 'Move hand ▶' : '◀ Move hand') : ''; return '' }
function fingerBadge(g, x, y, r, f, side) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = HAND[side]; g.fill(); g.strokeStyle = INK; g.lineWidth = Math.max(1.5, r * .14); g.stroke(); g.fillStyle = INK; g.font = '800 ' + r * 1.35 + 'px Nunito,system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(f, x, y + r * .07) }

/* ---------- the "hands ready" step before a song ---------- */
const Hands = { open: false, places: [], order: [], i: 0, ok: {}, flash: {}, done: null };
{
const cv = $('hdCv'), g = cv.getContext('2d'); let W = 0, H = 0, K = null, top = 0, since = 0;
function size() { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); if (!r.width || !Hands.places.length) return; W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); const ms = Hands.places.flatMap(p => reach(p.side, p.thumb, p.black).map(x => x.m)); K = keyboard(Math.min(...ms), Math.max(...ms), W, H, Math.min(me.mm, H / 6.3 / 23.5)); // a little smaller than life if need be, so the whole hand fits
  const u = K.ww; K.h = Math.min(u * 6.4, Math.max(u * 3.35, H * .5)); K.cut = 1 - 2.1 * u / K.h; // as on a real piano, white keys run 5 cm in front of the black ones; the far end is off screen
  top = 6; made = null }
const spot = m => m === 60 ? 'middle C' : m < 60 ? 'the low ' + letter(m) : letter(m);
function words() {
  const p = Hands.order[Hands.i]; if (!p) { $('hdSay').textContent = 'Hands ready!'; $('hdTip').textContent = 'Here we go.'; return }
  const key = me.piano === 'real' && mic.on ? 'that key on your piano.' : 'the yellow key.', first = p.f === Hands.order.find(o => o.side === p.side).f;
  $('hdSay').textContent = (first ? (p.side === 'R' ? 'Right hand. ' : 'Left hand. ') : '') + (p.f === 1 ? 'Put your thumb on ' : 'Now your ' + FINGER[p.f] + ' on ') + spot(p.m) + '.';
  $('hdTip').textContent = first ? 'Curve your fingers, as if you’re holding a little ball. Then press ' + key : 'That’s finger ' + p.f + '. Press ' + key;
}
Hands.show = (name, notes, done) => {
  const places = []; for (const n of notes) if (n.f && !places.some(p => p.side === n.side)) places.push({ side: n.side, thumb: n.thumb, black: notes.black });
  if (!places.length || !me.hands) return done();
  Object.assign(Hands, { open: true, places, order: places.flatMap(p => reach(p.side, p.thumb, p.black)), i: 0, ok: {}, flash: {}, done, end: 0 }); since = performance.now();
  $('hdName').textContent = name; $('hands').hidden = false; $('hands').style.setProperty('--main', tab === 'reading' ? '#13756d' : '#a01735'); if (mic.ear) { mic.ear.lo = 40; mic.ear.hi = 96 } size(); words(); awake(true); $('hdGo').focus({ preventScroll: true });
};
Hands.close = go => { if (!Hands.open) return; Hands.open = false; liftAll(); $('hands').hidden = true; awake(false); if (go) Hands.done() };
Hands.strike = (m, from, n) => {
  if (from === 'touch' && me.piano === 'real' && mic.on) return;   // here the picture only shows where to go
  const now = performance.now(), p = Hands.order[Hands.i], at = from === 'mic' ? n.at : now; Hands.flash[m] = { t: now, ok: null }; if (!p || twin(m, from, at)) return;
  if (me.anyOct ? m % 12 === p.m % 12 : m === p.m) { counted(m, from, at); if (from === 'mic') learn(n, .08); Hands.flash[m].ok = true; Hands.ok[p.side + p.f] = now; Hands.i++; since = now; words(); if (Hands.i === Hands.order.length) Hands.end = now + 1300 }
  else if (from === 'touch' || n.sure) { Hands.flash[m].ok = false; $('hdTip').textContent = p.m > m ? 'A little higher ▶' : '◀ A little lower' }
};
// The hand picture: a right hand and its mirror image, shown exactly in proportion. All places are in picture pixels.
// Its fingertips sit 170 apart, one white key each; thumbX is where the thumb's key is centred.
const ART = { gap: 170, thumbX: 230, tip: [0, 402, 90, 23, 87, 222], base: [0, 0, 420, 400, 410, 465], spot: [0, [268, 525], [425, 205], [590, 152], [754, 205], [888, 325]], w: 1200, h: 1140 };
const EDGE = { 2: [[330, 30, 385, 420], [494, 40, 535, 395]], 3: [[494, 40, 535, 395], [668, 40, 665, 405]], 4: [[668, 40, 665, 405], [825, 190, 790, 462]], 5: [[825, 190, 790, 462], [1000, 0, 1000, 465]] };
const shots = { R: new Image(), L: new Image() }; for (const k in shots) shots[k].onload = () => { made = null }; shots.R.src = 'img/child-hand-right.webp'; shots.L.src = 'img/child-hand-left.webp';
let made = null;                               // both hands, posed on this song's keys, drawn once and reused every frame
function pose() {
  const d = Math.min(2, devicePixelRatio || 1), c = document.createElement('canvas'); c.width = W * d; c.height = H * d; const o = c.getContext('2d'); made = { c, tips: {} };
  for (const p of Hands.places) {
    const im = shots[p.side], s = K.ww / ART.gap, dir = p.side === 'R' ? 1 : -1, home = K.at[keyOf(p.thumb)].x, y0 = top + K.h - K.ww * .36 - ART.tip[1] * s;
    const X = x => home + dir * (x - ART.thumbX) * s, Y = y => y0 + y * s, sx = x => dir > 0 ? x : ART.w - x;   // picture place -> screen, and -> place in the mirrored file
    const layer = document.createElement('canvas'); layer.width = c.width; layer.height = c.height; const l = layer.getContext('2d'); l.setTransform(d, 0, 0, d, 0, 0);
    const keys = reach(p.side, p.thumb, p.black), ok = im.complete && im.naturalWidth, left = Math.min(X(0), X(ART.w));
    if (ok) { l.drawImage(im, left, y0, ART.w * s, ART.h * s); if (Y(ART.h) < H) l.drawImage(im, 0, ART.h - 3, ART.w, 2, left, Y(ART.h) - 1, ART.w * s, H - Y(ART.h) + 2) }
    for (const x of keys) {
      let [bx, by] = ART.spot[x.f], px = X(bx), py = Y(by); const k = K.at[x.m];
      if (k.k && ok) { // reach for a black key: lift this one finger out and stretch it up and across, row by row
        const b = ART.base[x.f], t0 = ART.tip[x.f], [[a1, ay1, a2, ay2], [e1, ey1, e2, ey2]] = EDGE[x.f], at = (p1, y1, p2, y2, y) => p1 + (p2 - p1) * (y - y1) / (y2 - y1), lo = y => at(a1, ay1, a2, ay2, y), hi = y => at(e1, ey1, e2, ey2, y);
        const natural = K.at[keyOf(dir > 0 ? p.thumb + x.f - 1 : p.thumb - x.f + 1)].x, dx = k.x - natural, grow = Math.max(1, (Y(b) - (top + K.h * K.cut - K.ww * .3)) / (Y(b) - Y(t0)));
        const move = (px, y) => { const t = clamp((b - y) / (b - t0), 0, 1.1); return [X(px) + dx * t, Y(b) - (Y(b) - Y(y)) * grow] };
        l.save(); l.globalCompositeOperation = 'destination-out'; l.beginPath(); l.moveTo(X(lo(0)), Y(0) - 4); l.lineTo(X(hi(0)), Y(0) - 4); l.lineTo(X(hi(b)), Y(b)); l.lineTo(X(lo(b)), Y(b)); l.closePath(); l.fill(); l.restore();
        for (let y = 0; y < b; y += 2) { const f1 = lo(y), f2 = hi(y), [x1, yy] = move(f1, y), [x2] = move(f2, y); l.drawImage(im, Math.min(sx(f1), sx(f2)), y, f2 - f1, 3, Math.min(x1, x2), yy, Math.abs(x2 - x1), 3 * s * grow + .6) }
        [px, py] = move(bx, by);
      }
      made.tips[p.side + x.f] = [px, py];
    }
    made.tips[p.side] = [X(610), Math.min(Y(740), H - 26)];
    o.save(); o.shadowColor = '#2a0a1480'; o.shadowBlur = 14 * d; o.shadowOffsetY = 5 * d; o.drawImage(layer, 0, 0); o.restore();
  }
}
function hand(p, now) {
  const u = K.ww; g.textAlign = 'center'; g.textBaseline = 'middle';
  const [lx, ly] = made.tips[p.side]; g.fillStyle = '#5b2a12'; g.font = '600 ' + clamp(u * .32, 11, 34) + 'px Fredoka,Nunito,sans-serif'; g.fillText(p.side === 'R' ? 'Right hand' : 'Left hand', lx, ly);
  for (let f = 1; f <= 5; f++) {
    const [x, y] = made.tips[p.side + f], done = Hands.ok[p.side + f], cur = Hands.order[Hands.i], hot = cur && cur.side === p.side && cur.f === f, r = clamp(u * .2, 8, 25) * (hot && !calm ? 1.12 + .1 * Math.sin(now / 170) : 1);
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = done ? '#13867d' : hot ? '#a01735' : '#fff'; g.fill(); g.strokeStyle = done || hot ? '#fff' : INK; g.lineWidth = 2.5; g.stroke(); g.fillStyle = done || hot ? '#fff' : INK; g.font = '800 ' + r * 1.35 + 'px Nunito,system-ui,sans-serif'; g.fillText(done ? '✓' : f, x, y + 1);
  }
}
Hands.frame = now => {
  if (Hands.end && now > Hands.end) return Hands.close(true); if (!K) return size();
  if (mic.ear) { mic.ear.expected = me.anyOct ? null : Hands.order[Hands.i]?.m ?? null; $('hdLvl').style.transform = `scaleX(${clamp(Math.sqrt(mic.ear.level) * 2.2, 0, 1)})` } $('hdEar').hidden = !mic.on;
  const c = Hands.places[0] && tab === 'reading' ? '#13756d' : '#a01735'; g.fillStyle = c; g.fillRect(0, 0, W, H);
  g.save(); g.translate(0, top + K.h - H); drawKeys(g, K, W, H, now, Hands.flash, Hands.order[Hands.i]?.m ?? null, false); g.restore();
  g.fillStyle = c; g.fillRect(0, top + K.h, W, H); g.fillStyle = '#e9b44c'; g.fillRect(0, 0, W, 6);
  // letters go high on the keys, clear of the fingers
  g.textAlign = 'center'; g.textBaseline = 'middle'; const used = new Set(Hands.order.map(o => o.m));
  for (const k of K.keys) if (k.k && used.has(k.m)) { g.fillStyle = Hands.order[Hands.i]?.m === k.m ? INK : IVORY; g.font = '800 ' + clamp(K.ww * .22, 12, 24) + 'px Nunito,system-ui,sans-serif'; g.fillText(letter(k.m), k.x, top + K.h * K.cut * .5) }
  for (const k of K.keys) if (!k.k) { g.fillStyle = used.has(k.m) ? INK : '#b49c96'; g.font = '800 ' + clamp(K.ww * .26, 13, 28) + 'px Nunito,system-ui,sans-serif'; const gap = keyGap(k); g.fillText(letter(k.m), gap, top + K.h * K.cut * .5) }
  if (!made) pose(); g.drawImage(made.c, 0, 0, W, H); for (const p of Hands.places) hand(p, now);
};
// the part of a white key left showing between its black neighbours
function keyGap(k) { const l = K.at[k.m - 1], r = K.at[k.m + 1], a = l?.k ? l.x + l.w / 2 : k.x - k.w / 2, b = r?.k ? r.x - r.w / 2 : k.x + k.w / 2; return (a + b) / 2 }
playable(cv, (x, y) => K && y < top + K.h ? keyAt(K, H, x, y + H - K.h - top) : null, m => Hands.strike(m, 'touch'));
$('hdGo').onclick = () => { audio(); Hands.close(true) }; $('hdBack').onclick = () => Hands.close(false);
const ro = new ResizeObserver(size); ro.observe(cv);
}
