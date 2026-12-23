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
function size() { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); if (!r.width || !Hands.places.length) return; W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); const ms = Hands.places.flatMap(p => reach(p.side, p.thumb, p.black).map(x => x.m)); K = keyboard(Math.min(...ms), Math.max(...ms), W, H, me.mm); K.h = Math.min(H * .5, 150 * K.ww / 23.5); top = 6 }
const spot = m => m === 60 ? 'middle C' : m < 60 ? 'the low ' + letter(m) : letter(m);
function words() {
  const p = Hands.order[Hands.i]; if (!p) { $('hdSay').textContent = 'Hands ready!'; $('hdTip').textContent = 'Here we go.'; return }
  const two = Hands.places.length > 1, first = p.f === Hands.order.find(o => o.side === p.side).f;
  $('hdSay').textContent = (first ? (p.side === 'R' ? 'Right hand. ' : 'Left hand. ') : '') + (p.f === 1 ? 'Put your thumb on ' : 'Now your ' + FINGER[p.f] + ' on ') + spot(p.m) + '.';
  $('hdTip').textContent = first ? 'Curve your fingers, as if you’re holding a little ball. Then press the yellow key.' : 'That’s finger ' + p.f + '. Press the yellow key.';
}
Hands.show = (name, notes, done) => {
  const places = []; for (const n of notes) if (n.f && !places.some(p => p.side === n.side)) places.push({ side: n.side, thumb: n.thumb, black: notes.black });
  if (!places.length || !me.hands) return done();
  Object.assign(Hands, { open: true, places, order: places.flatMap(p => reach(p.side, p.thumb, p.black)), i: 0, ok: {}, flash: {}, done, end: 0 }); since = performance.now();
  $('hdName').textContent = name; $('hands').hidden = false; $('hands').style.setProperty('--main', tab === 'reading' ? '#13756d' : '#a01735'); if (mic.ear) { mic.ear.lo = 40; mic.ear.hi = 96 } size(); words(); awake(true); $('hdGo').focus({ preventScroll: true });
};
Hands.close = go => { if (!Hands.open) return; Hands.open = false; liftAll(); $('hands').hidden = true; awake(false); if (go) Hands.done() };
Hands.strike = (m, from, n) => {
  const now = performance.now(), p = Hands.order[Hands.i], at = from === 'mic' ? n.at : now; Hands.flash[m] = { t: now, ok: null }; if (!p || twin(m, from, at)) return;
  if (me.anyOct ? m % 12 === p.m % 12 : m === p.m) { counted(m, from, at); if (from === 'mic') learn(n, .08); Hands.flash[m].ok = true; Hands.ok[p.side + p.f] = now; Hands.i++; since = now; words(); if (Hands.i === Hands.order.length) Hands.end = now + 1300 }
  else if (from === 'touch' || n.sure) { Hands.flash[m].ok = false; $('hdTip').textContent = p.m > m ? 'A little higher ▶' : '◀ A little lower' }
};
// A soft glove seen from above: fingertips on the keys, palm below them. Mirror-image for the left hand.
function hand(p, now) {
  const u = K.ww, dir = p.side === 'R' ? 1 : -1, ky = top, tips = reach(p.side, p.thumb, p.black).map(x => { const k = K.at[x.m], wait = Hands.order[Hands.i], lift = wait && wait.side === p.side && wait.f === x.f && !calm ? Math.sin(now / 200) * 4 : 0; return { ...x, x: k.x, y: ky + K.h * (k.k ? .52 : [0, .97, .8, .74, .79, .9][x.f]) - (Hands.ok[p.side + x.f] ? 0 : 4) + lift } });
  const mid = tips[2].x + dir * u * .12, palmY = ky + K.h + u * 1.15, base = f => [mid + dir * (f - 3) * u * .52, palmY - u * (f === 1 ? -.2 : .32)];
  const shape = (grow, c) => {
    g.strokeStyle = g.fillStyle = c; g.lineCap = g.lineJoin = 'round';
    for (const t of tips) { const [bx, by] = base(t.f); g.lineWidth = u * (t.f === 1 ? .56 : t.f === 5 ? .44 : .5) + grow; g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(t.x + (bx - t.x) * .25, by - (by - t.y) * .55, t.x, t.y); g.stroke() }
    g.beginPath(); g.ellipse(mid, palmY + u * .35, u * 1.42 + grow / 2, u * 1.05 + grow / 2, 0, 0, 7); g.fill(); g.fillRect(mid - u * .95 - grow / 2, palmY + u * .5, u * 1.9 + grow, H);
  };
  shape(7, INK); shape(0, HAND[p.side]);
  g.fillStyle = INK; g.font = '600 ' + clamp(u * .34, 17, 34) + 'px Fredoka,Nunito,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(p.side === 'R' ? 'Right hand' : 'Left hand', mid, Math.min(palmY + u * .45, H - 26));
  for (const t of tips) {
    const done = Hands.ok[p.side + t.f], r = clamp(u * .2, 12, 25), cur = Hands.order[Hands.i], hot = cur && cur.side === p.side && cur.f === t.f;
    g.beginPath(); g.arc(t.x, t.y, r, 0, 7); g.fillStyle = done ? '#13867d' : hot ? '#a01735' : '#fff'; g.fill(); g.strokeStyle = INK; g.lineWidth = 2.5; g.stroke(); g.fillStyle = done || hot ? '#fff' : INK; g.font = '800 ' + r * 1.35 + 'px Nunito,system-ui,sans-serif'; g.fillText(done ? '✓' : t.f, t.x, t.y + 1);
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
  for (const k of K.keys) if (k.k && used.has(k.m)) { g.fillStyle = Hands.order[Hands.i]?.m === k.m ? INK : IVORY; g.font = '800 ' + clamp(K.ww * .22, 12, 24) + 'px Nunito,system-ui,sans-serif'; g.fillText(letter(k.m), k.x, top + K.h * .3) }
  for (const k of K.keys) if (!k.k) { g.fillStyle = used.has(k.m) ? INK : '#b49c96'; g.font = '800 ' + clamp(K.ww * .26, 13, 28) + 'px Nunito,system-ui,sans-serif'; const gap = keyGap(k); g.fillText(letter(k.m), gap, top + K.h * .3) }
  for (const p of Hands.places) hand(p, now);
};
// the part of a white key left showing between its black neighbours
function keyGap(k) { const l = K.at[k.m - 1], r = K.at[k.m + 1], a = l?.k ? l.x + l.w / 2 : k.x - k.w / 2, b = r?.k ? r.x - r.w / 2 : k.x + k.w / 2; return (a + b) / 2 }
playable(cv, (x, y) => K && y < top + K.h ? keyAt(K, H, x, y + H - K.h - top) : null, m => Hands.strike(m, 'touch'));
$('hdGo').onclick = () => { audio(); Hands.close(true) }; $('hdBack').onclick = () => Hands.close(false);
const ro = new ResizeObserver(size); ro.observe(cv);
}
