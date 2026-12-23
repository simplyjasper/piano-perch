// Piano Perch: Read music. Notes on treble and bass clef staves that wait for the right key.
// © 2027 Jasper Ang. All rights reserved.
{
const $ = i => document.getElementById('r-' + i) || document.getElementById(i), store = kidStore('reading');
// Music symbols are outlines from Bravura (Steinberg, SIL Open Font License 1.1), 250 units to a staff space.
const GL = {"treble": "M376 415C374 427 376 428 382 434C490 535 572 662 572 815C572 902 548 988 507 1048C492 1070 466 1098 455 1098C441 1098 410 1072 390 1050C316 968 292 843 292 739C292 681 299 616 306 575C308 563 309 561 297 551C153 432 0 289 0 87C0 -87 119 -252 364 -252C387 -252 413 -250 433 -246C444 -244 446 -243 448 -255C460 -322 475 -409 475 -456C475 -604 375 -622 316 -622C262 -622 236 -606 236 -593C236 -586 245 -583 268 -576C299 -567 335 -540 335 -482C335 -427 300 -380 239 -380C172 -380 132 -433 132 -495C132 -560 171 -658 322 -658C389 -658 519 -628 519 -458C519 -401 501 -306 490 -244C488 -232 489 -233 503 -227C604 -187 671 -102 671 11C671 139 577 252 430 252C404 252 404 252 401 270ZM470 943C503 943 530 916 530 861C530 750 435 660 356 591C349 585 345 586 343 599C339 625 337 659 337 691C337 847 409 943 470 943ZM361 262C364 243 364 244 346 238C258 208 201 129 201 44C201 -46 248 -110 316 -133C324 -136 336 -139 343 -139C351 -139 355 -134 355 -128C355 -121 347 -118 340 -115C298 -97 268 -54 268 -8C268 49 307 92 368 109C384 113 386 112 388 101L438 -197C440 -208 439 -208 424 -211C408 -214 388 -216 368 -216C193 -216 80 -119 80 20C80 79 90 158 173 252C233 319 279 356 326 394C336 402 338 401 340 390ZM430 103C428 115 429 118 441 117C522 110 589 42 589 -46C589 -109 551 -160 495 -188C483 -194 481 -194 479 -182Z", "bass": "M252 262C78 262 0 135 0 39C0 -41 42 -110 123 -110C186 -110 229 -66 229 -4C229 60 182 100 133 100C106 100 96 93 83 93C70 93 67 101 67 111C67 151 127 224 229 224C335 224 381 120 381 -37C381 -316 243 -472 10 -605C1 -610 -5 -615 -5 -623C-5 -629 -1 -635 8 -635C13 -635 19 -633 25 -630C271 -510 531 -332 531 -28C531 146 425 262 252 262ZM629 180C598 180 574 156 574 125C574 94 598 70 629 70C660 70 684 94 684 125C684 156 660 180 629 180ZM630 -71C599 -71 576 -94 576 -125C576 -156 599 -179 630 -179C661 -179 684 -156 684 -125C684 -94 661 -71 630 -71Z", "four": "M362 -74V140C362 148 361 157 350 157C341 157 336 155 330 148L235 33C231 28 226 22 226 10V-74H91C171 -6 331 221 334 233L335 236C335 245 328 251 320 251C311 251 270 249 252 249C234 249 189 251 181 251C172 251 158 248 158 232C158 108 60 -31 30 -73L24 -81C24 -81 24 -82 24 -82L23 -83C21 -88 20 -92 20 -95C20 -105 28 -112 40 -112H226V-175C226 -202 204 -210 186 -210C170 -210 163 -219 163 -229C163 -239 167 -250 182 -250H395C405 -250 415 -243 415 -229C415 -215 403 -209 393 -209C383 -209 362 -203 362 -171V-112H435C445 -112 450 -105 450 -93C450 -81 446 -74 435 -74Z", "whole": "M216 125C83 125 0 70 0 2C0 -65 57 -125 206 -125C370 -125 422 -68 422 2C422 73 309 125 216 125ZM111 63C122 98 159 103 190 103C259 103 314 29 314 -31C314 -62 301 -90 268 -98C258 -101 247 -102 237 -102C201 -102 164 -78 143 -50C123 -27 108 7 108 39C108 47 109 55 111 63Z", "half": "M97 -125C262 -125 295 9 295 42C295 93 254 125 196 125C47 125 0 10 0 -42C0 -95 42 -125 97 -125ZM75 -87C54 -87 42 -76 35 -64C32 -58 29 -51 29 -44C29 5 174 84 221 84C240 84 251 75 258 63C261 57 264 51 264 44C264 1 123 -87 75 -87Z", "black": "M97 -125C186 -125 295 -43 295 42C295 93 255 125 198 125C88 125 0 44 0 -42C0 -94 43 -125 97 -125Z", "rest": "M282 -109V-17C282 -2 270 9 256 9H26C11 9 0 -2 0 -17V-109C0 -123 11 -135 26 -135H256C270 -135 282 -123 282 -109Z"}, P = Object.fromEntries(Object.entries(GL).map(([k, v]) => [k, new Path2D(v)]));
const LEN = { 1: ['Crotchet', '1 beat'], 2: ['Minim', '2 beats'], 4: ['Semibreve', '4 beats'] };
const WHITE = [0, 2, 4, 5, 7, 9, 11], step = m => Math.floor(m / 12) * 7 + WHITE.indexOf(m % 12), midi = s => Math.floor(s / 7) * 12 + WHITE[s % 7], C4 = step(60);
const run = (from, n) => Array.from({ length: n }, (_, i) => midi(from + i));

/* ---------- levels ---------- */
const A = [
  { g: 'Right hand', id: 'a1', name: 'C, D and E', t: run(C4, 3), len: [1], abc: 1, say: 'Right thumb on middle C.' },
  { id: 'a2', name: 'Meet the minim', t: run(C4, 3), len: [1, 2], abc: 1, say: 'Right thumb on middle C. Hold the minims for 2.' },
  { id: 'a3', name: 'Meet the semibreve', t: run(C4, 5), len: [1, 2, 4], say: 'Right thumb on middle C. Hold the semibreves for 4.' },
  { g: 'Left hand', id: 'b1', name: 'C, B and A', b: run(C4 - 2, 3), len: [1], abc: 1, say: 'Left thumb on middle C.' },
  { id: 'b2', name: 'Left hand walk', b: run(C4 - 4, 5), len: [1, 2, 4], say: 'Left thumb on middle C.' },
  { g: 'Both hands', id: 'c1', name: 'Take turns', t: run(C4, 5), b: run(C4 - 4, 5), len: [1, 2, 4], say: 'Both thumbs share middle C.' },
  { id: 'c2', name: 'Climb up high', t: run(C4, 11), len: [1, 2, 4], say: 'Treble clef, all the way up.' },
  { id: 'c3', name: 'Down deep', b: run(C4 - 10, 11), len: [1, 2, 4], say: 'Bass clef, all the way down.' },
  { g: 'Tunes', id: 'rain', name: 'Rain, Rain, Go Away', pic: 'rain', tune: 'G2 E2 G G E2 G G E A G G E2 G2 E2 G G E2 G G E A G G E2' },
  { id: 'rhody', name: 'Go Tell Aunt Rhody', pic: 'goose', tune: 'E2 E D C2 C2 D2 D2 F2 E D G2 G F E2 E2 D C D E C4' },
  { id: 'mary', name: 'Mary Had a Little Lamb', pic: 'lamb', tune: 'E D C D E E E2 D D D2 E G G2 E D C D E E E E D D E D C4' },
  { id: 'pets', name: 'Mary’s Lamb, two hands', pic: 'lamb', abc: 1, hands: { R: 59, L: 53 }, say: 'Left hand first, then right hand. Fingers 2, 3 and 4.', turns: [['bass', 'E D C D E E E2 D D D2 E E E2'], ['treble', 'E D C D E E E2 D D E D C2 C2'], ['bass', 'E D C D E E E2 D D D2 E E E2'], ['treble', 'E D C D E E E2 D D E D C2 C2']] },
  { id: 'march', name: 'Marching Feet', pic: 'shoe', abc: 1, say: 'Left hand first, then right hand. Five fingers, C to G.', turns: [['bass', 'C E G E F D G2 C E G E D F E2'], ['treble', 'G E C E F F D2 G E C E D G C2']] },
  { id: 'echo', name: 'Echo Mountain', pic: 'hill', abc: 1, say: 'Right hand calls, left hand echoes. Five fingers, C to G.', turns: [['treble', 'E G E2'], ['bass', 'E G E2'], ['treble', 'D F D2'], ['bass', 'D F D2'], ['treble', 'C E G F'], ['bass', 'C E G F'], ['treble', 'E D C2'], ['bass', 'E D C2']] },
  { id: 'clair', name: 'Au clair de la lune', pic: 'moon', tune: 'C C C D E2 D2 C E D D C4 C C C D E2 D2 C E D D C4 D D D D a2 a2 D C b a g4 C C C D E2 D2 C E D D C4' },
  { id: 'canon', name: 'Canon, easy', pic: 'leaf', abc: 1, say: 'By Pachelbel. Right hand starts, left hand takes over.', turns: [['treble', 'E2 D2 C2'], ['bass', 'B2 A2 G2 A2 B2'], ['treble', 'C2'], ['bass', 'B2 A2 G2 F2 E2 F2 G2'], ['treble', 'C E G F E C E D C'], ['bass', 'A'], ['treble', 'C G F A G F E C D'], ['bass', 'B'], ['treble', 'C'], ['bass', 'A B G A F G E F A G B'], ['treble', 'E2 D2 C2'], ['bass', 'B2 A2 G2 A2 B2'], ['treble', 'C4']] },
  { id: 'twinkle', name: 'Twinkle, Twinkle', pic: 'star', tune: 'C C G G A A G2 F F E E D D C2 G G F F E E D2 G G F F E E D2 C C G G A A G2 F F E E D D C2' },
  { id: 'lightly', name: 'Lightly Row', pic: 'boat', tune: 'G E E2 F D D2 C D E F G G G2 G E E2 F D D2 C E G G C4 D D D D D E F2 E E E E E F G2 G E E2 F D D2 C E G G C4' },
  { id: 'mac', name: 'Old MacDonald', pic: 'barn', tune: 'F F F C D D C2 A A G G F4 F F F C D D C2 A A G G F4' },
  { g: 'Make your own', id: 'mix', name: 'My mix', pic: 'gift', say: 'Choose what to practise.' }
];
const START = () => ({ lv: 'a1', hand: 'treble', mix: { clef: 'both', n: 5, len: [1, 2, 4] } }), opt = Object.assign(START(), store.get('opt', {}));
let best = store.get('best', {}); 
const save = () => { saveMe(); store.set('opt', opt) }, cur = () => A.find(l => l.id === opt.lv) || A[0], key = l => l.tune ? l.id + '-' + opt.hand : l.id;
const starsFor = acc => acc >= .85 ? 3 : acc >= .55 ? 2 : 1;            // finishing always earns a star
function spec() { const l = cur(); if (l.id !== 'mix') return l; const m = opt.mix; return { ...l, t: m.clef !== 'bass' ? run(C4, m.n) : null, b: m.clef !== 'treble' ? run(C4 - m.n + 1, m.n) : null, len: m.len } }

/* ---------- write an exercise: bars of four crotchet beats ---------- */
const X = { notes: [], bars: 1, clefs: ['treble'], K: null };
function compose() {
  const l = spec(), out = []; let bar = 0;
  if (l.tune || l.turns) { // turns: hands take a line each, the left an octave below
    let b = 0; const turns = l.turns || [[opt.hand, l.tune]]; for (const [clef, line] of turns) for (const t of line.split(' ')) { const d = +(t[1] || 1); const low = t[0] > 'Z'; out.push({ m: midi('CDEFGAB'.indexOf(t[0].toUpperCase()) + C4 - (clef === 'bass' ? 7 : 0) - (low ? 7 : 0)), d, bar: b >> 2, at: b % 4, clef: low ? 'bass' : clef }); b += d } // small letters lie below the tune's home octave
    bar = b / 4; X.clefs = ['treble', 'bass'].filter(c => out.some(n => n.clef === c));
  } else {
    const ok = d => l.len.includes(d), all = [[1, 1, 1, 1], [2, 1, 1], [1, 1, 2], [2, 2], [4]].filter(p => p.every(ok)), pick = a => a[Math.floor(Math.random() * a.length)];
    const forms = l.len.map(d => pick(all.filter(p => p.includes(d))) || (d === 1 ? [1, 1, 1, 1] : d === 2 ? [2, 2] : [4])); while (forms.length < (l.len.join() === '4' ? 6 : 4)) forms.push(pick(all));
    forms.sort((a, b) => b.length - a.length); if (forms.length > 2) forms.splice(1, 0, forms.splice(2, 1)[0]);      // finish on longer notes
    X.clefs = [l.t && 'treble', l.b && 'bass'].filter(Boolean); const pos = {};
    for (const f of forms) { const clef = X.clefs[bar % X.clefs.length], pool = clef === 'treble' ? l.t : l.b; let b = 0; pos[clef] ??= clef === 'treble' ? 0 : pool.length - 1; if (pool.length > 5 && bar >= X.clefs.length) pos[clef] = Math.floor(Math.random() * pool.length); // wide levels visit the whole range
      for (const d of f) { out.push({ m: pool[pos[clef]], d, bar, at: b, clef }); b += d; let j; do j = pos[clef] + pick([-2, -1, -1, 0, 1, 1, 2]); while (j < 0 || j >= pool.length); pos[clef] = j } bar++ }
  }
  X.notes = out.map(n => ({ ...n, r: 0, wrong: 0 })); X.bars = bar; X.lo = Math.min(...out.map(n => n.m)); X.hi = Math.max(...out.map(n => n.m)); X.abc = l.abc; giveFingers(X.notes, l.hands); layout(); range();
}

/* ---------- playing ---------- */
const G = { state: 'idle', i: 0, page: 0, view: 0, turn: 0, since: 0, hint: false, flash: {}, sparks: [], word: null, happy: 0 }, BEAT = 800; // ms per counted beat
function range() { if (mic.ear) { const o = $('set').open; mic.ear.lo = o ? 40 : Math.max(38, X.lo - 9); mic.ear.hi = o ? 96 : X.hi + 10 } }
function reset() { compose(); Object.assign(G, { i: 0, page: 0, view: 0, turn: 0, since: performance.now(), hint: false, word: null, sparks: [], end: 0 }) }
async function begin() {
  const tap = me.piano === 'screen';
  $('micNote').hidden = true; audio(); G.byMic = !tap;
  if (!tap && !mic.on) { $('play').disabled = true; $('play').textContent = 'Turning on ears…'; try { await startMic() } catch (e) { $('micWhy').textContent = micFail(e); $('micNote').hidden = false; return } finally { $('play').disabled = false; $('play').textContent = 'Play' } }
  if (tap && mic.on) stopMic(); reset(); ready();
}
const ready = () => Hands.show(cur().name, X.notes, () => carryOn(false));
async function carryOn(over) { audio(); if (G.byMic && !mic.on) try { await startMic() } catch (e) { home(); $('micWhy').textContent = micFail(e); $('micNote').hidden = false; return } if (over) reset(); range(); go() }
function go() { G.state = 'run'; G.happy = 0; G.since = performance.now(); $('app').classList.add('playing'); $('plaque').hidden = true; $('hud').hidden = false; $('ear').hidden = !mic.on; size(); awake(true) }
function show(w) { for (const k of ['pick', 'paused', 'done']) $(k).hidden = k !== w; $('plaque').hidden = false; $('hud').hidden = true; awake(false) }
function pause() { if (G.state !== 'run') return; G.state = 'pause'; show('paused') }
function home() { G.state = 'idle'; $('app').classList.remove('playing'); show('pick'); reset(); list(); pickUi(); size() }
function strike(m, from, n) {
  const now = performance.now(); when = from === 'mic' ? n.at : now; G.flash[m] = { t: now, ok: null };
  if (G.state !== 'run' || twin(m, from, when)) return;
  const q = X.notes[G.i]; if (!q) return;
  if (me.anyOct ? m % 12 === q.m % 12 : m === q.m) {
    counted(m, from, when); if (from === 'mic') learn(n, .08); q.r = 1; q.hit = now; G.flash[m].ok = true; G.happy = now; G.since = now; G.hint = false; G.i++;
    G.word = { w: (me.fingers && moveCue(X.notes, G.i)) || ['Yes!', 'Great!', 'Lovely!', 'Wow!'][G.i % 4], t: now }; if (!calm) for (let k = 0; k < 10; k++) G.sparks.push({ n: q, t: now, a: k * .628, v: 40 + Math.random() * 40 });
    if (G.i === X.notes.length) G.end = now + Math.min(q.d * BEAT, 1200) + 300;
  } else if (from === 'touch' || n.sure) { q.wrong++; G.flash[m].ok = false; G.word = { w: q.m > m ? 'Higher ▶' : '◀ Lower', bad: true, t: now } }
}
const heardNote = n => strike(n.midi, 'mic', n);
function finish() {
  G.state = 'done'; const n = X.notes.length, first = X.notes.filter(q => !q.wrong && !q.helped).length, acc = first / n, st = starsFor(acc), k = key(cur());
  if (!(best[k] >= acc)) { best[k] = acc; store.set('best', best) }
  $('stars').innerHTML = stars(st, 84); $('stars').setAttribute('aria-label', st + ' of 3 stars'); $('yay').textContent = ['Good reading', 'Well done', 'Brilliant'][st - 1] + (me.who ? ', ' + me.who + '!' : '!');
  $('sum').textContent = 'You read ' + n + ' notes.'; const t = {}; for (const q of X.notes) if (q.wrong || q.helped) t[q.m] = 1; const hard = Object.keys(t).map(m => nameOf(+m));
  $('more').textContent = first + ' of ' + n + ' were right first time without help. ' + (hard.length ? 'Notes to practise: ' + hard.join(', ') + '.' : 'No tricky notes this time.') + ' The app checks which key is played, not how long it is held.';
  $('nextL').hidden = !after(); save(); show('done'); cheer();
}
const after = () => { const i = A.indexOf(cur()); return A[i + 1] && A[i + 1].id !== 'mix' && cur().id !== 'mix' ? A[i + 1] : null };

/* ---------- drawing ---------- */
const cv = $('cv'), g = cv.getContext('2d'); let W = 0, H = 0, M = {};
function size() { const r = $('stage').getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); layout() }
function layout() { // sizes in staff spaces (s), then centred on the sheet
  if (!W || !X.notes.length) return; X.K = keyboard(X.lo, X.hi, W, H, me.mm); if (me.piano === 'real') X.K.h = 0; const top = 68, h = H - X.K.h - top - 12, both = X.clefs.length > 1, rows = both ? 27.6 : 16.5;
  const s = Math.min(h / rows, (W - 24) / 40, X.K.h ? 30 : 42), y0 = top + (h - rows * s) / 2, t = y0 + (both ? 8.6 : 10) * s; bird.x = null;
  M = { s, top, h, x0: 12 + 1.2 * s, x1: W - 12 - 1.2 * s, base: { treble: t, bass: both ? t + 12.3 * s : t } };   // base = y of the bottom line
  M.first = M.x0 + 7.6 * s; M.bw = (M.x1 - M.first) / 2;
}
const LOW = { treble: C4 + 2, bass: C4 - 10 };                                            // bottom lines: E4 and G2
const yOf = n => M.base[n.clef] - (step(n.m) - LOW[n.clef]) * M.s / 2;
const xOf = n => M.first + (n.bar - G.view) * M.bw + M.s * 1.3 + n.at / 4 * (M.bw - M.s * 1.6);
function glyph(k, x, y, c) { g.save(); g.translate(x, y); g.scale(M.s / 250, -M.s / 250); g.fillStyle = c; g.fill(P[k]); g.restore() }
function note(n, now, on) {
  const s = M.s, x = xOf(n), y = yOf(n), c = n.r ? '#13867d' : on ? '#a01735' : INK, d = step(n.m) - LOW[n.clef], w = n.d === 4 ? 1.69 : 1.18;
  g.strokeStyle = '#6b4a45'; g.lineWidth = Math.max(1.5, s * .12); for (const [a, e] of [[-2, -1], [10, 1]]) for (let l = a; e < 0 ? l >= d : l <= d; l += 2 * e) { const ly = M.base[n.clef] - l * s / 2; g.beginPath(); g.moveTo(x - s * .45, ly); g.lineTo(x + (w + .45) * s, ly); g.stroke() }
  glyph({ 1: 'black', 2: 'half', 4: 'whole' }[n.d], x, y, c);
  if (n.d < 4) { const up = d < 4; g.strokeStyle = c; g.lineWidth = Math.max(2, s * .13); g.beginPath(); g.moveTo(up ? x + 1.12 * s : x + .06 * s, y + (up ? -.15 : .15) * s); g.lineTo(up ? x + 1.12 * s : x + .06 * s, y + (up ? -3.5 : 3.5) * s); g.stroke() }
  // beat dots: one for each beat, filling in time once the note is played
  const by = M.base[n.clef] + 3.7 * s, r = clamp(s * .34, 5, 10), gap = r * 2.7, cx = x + w * s / 2; n.cx = cx;
  for (let i = 0; i < n.d; i++) { const full = n.r && now - n.hit >= i * BEAT, bx = cx + (i - (n.d - 1) / 2) * gap; g.beginPath(); g.arc(bx, by, r, 0, 7); g.fillStyle = full ? '#f2a81d' : '#fff'; g.fill(); g.strokeStyle = n.r ? '#b97a08' : '#b99c74'; g.lineWidth = 2; g.stroke() }
  const abc = X.abc || (on && (G.hint || (!X.K.h && me.hint === 'always'))) || n.r, low = by + r + clamp(s * .95, 14, 24), fr = clamp(s * .62, 9, 15); if (me.fingers && n.f) fingerBadge(g, cx + (abc ? fr * 1.15 : 0), low, fr, n.f, n.side);
  if (abc) { g.font = '800 ' + clamp(s * 1.25, 18, 30) + 'px Nunito,system-ui,sans-serif'; g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(letter(n.m), cx - (me.fingers ? fr * 1.15 : 0), low) }
}
// Two bars show at a time: the one being played and the one after it, so she can always read ahead.
// G.view is the bar at the left edge; it glides, so it can be a fraction.
function sheet(now, q) {
  const s = M.s, tb = M.base[X.clefs[0]] - 4 * s, bb = M.base[X.clefs.at(-1)], from = Math.floor(G.view), xBar = b => M.first + (b - G.view) * M.bw;
  for (const c of X.clefs) { const b = M.base[c]; g.fillStyle = '#6b4a45'; for (let i = 0; i < 5; i++) g.fillRect(M.x0, b - i * s - 1, M.x1 - M.x0, Math.max(1.5, s * .1)); glyph(c, M.x0 + .7 * s, b - (c === 'treble' ? 1 : 3) * s, INK); glyph('four', M.x0 + 4.6 * s, b - 3 * s, INK); glyph('four', M.x0 + 4.6 * s, b - s, INK) }
  g.fillStyle = INK; g.fillRect(M.x0 - 1, tb, 3, bb - tb);
  g.save(); g.beginPath(); g.rect(M.first - s * .2, 0, M.x1 - M.first + s * .2 + 2, H); g.clip();
  if (q && G.state === 'run') { const x = xOf(q); g.fillStyle = '#ffe08a'; g.beginPath(); const a = [x - s * .9, M.base[q.clef] - 6.3 * s, s * 3.1, s * 11.8]; if (g.roundRect) g.roundRect(...a, 12); else g.rect(...a); g.fill();
    g.fillStyle = '#6b4a45'; for (let i = 0; i < 5; i++) g.fillRect(a[0], M.base[q.clef] - i * s - 1, a[2], Math.max(1.5, s * .1)) }
  for (let b = from; b <= from + 2 && b < X.bars; b++) {
    for (const c of X.clefs) if (!X.notes.some(n => n.bar === b && n.clef === c)) glyph('rest', xBar(b + .5) - .5 * s, M.base[c] - 3 * s, '#b59a8a');
    const x = xBar(b + 1); g.fillStyle = INK; if (b === X.bars - 1) { g.fillRect(x - s * .45, tb, s * .45, bb - tb); g.fillRect(x - s * .85, tb, 2, bb - tb) } else g.fillRect(x - 1, tb, 2, bb - tb);
  }
  for (const n of X.notes) if (n.bar >= from && n.bar <= from + 2) note(n, now, n === q);
  g.restore();
}
const F = px => g.font = '600 ' + px + 'px Fredoka,Nunito,sans-serif';
function draw(now) {
  g.fillStyle = '#13756d'; g.fillRect(0, 0, W, H); if (!X.K) return; const q = X.notes[G.i], s = M.s;
  g.save(); g.beginPath(); if (g.roundRect) g.roundRect(12, M.top, W - 24, M.h, 18); else g.rect(12, M.top, W - 24, M.h); g.fillStyle = '#fffaf0'; g.fill(); g.clip();
  sheet(now, q);
  G.sparks = G.sparks.filter(p => now - p.t < 450); g.strokeStyle = '#f2a81d'; g.lineWidth = 5; g.lineCap = 'round';
  for (const p of G.sparks) { const z = (now - p.t) / 450, r = s * 1.2 + p.v * z, x = p.n.cx, y = yOf(p.n); g.globalAlpha = 1 - z; g.beginPath(); g.moveTo(x + Math.cos(p.a) * r, y + Math.sin(p.a) * r); g.lineTo(x + Math.cos(p.a) * (r + 12 * (1 - z)), y + Math.sin(p.a) * (r + 12 * (1 - z))); g.stroke() } g.globalAlpha = 1;
  if (q && G.state !== 'idle' && q.cx) {
    const up = q.d < 4 && step(q.m) - LOW[q.clef] < 4, topY = Math.min(M.base[q.clef] - 4 * s, yOf(q) - (up ? 3.5 : .6) * s) - s * .3; drawBird(g, q.cx, topY, clamp(s * 3.2, 50, 80), now, now - G.happy < 500);
  }
  g.restore();
  const show = q && G.state === 'run' && (G.hint || me.hint === 'always'); drawKeys(g, X.K, W, H, now, G.flash, show ? q.m : null, me.names, me.fingers && fingersAt(X.notes, G.i));
  const w = G.word, dur = w?.bad ? 1400 : 700; if (w && now - w.t < dur && G.state === 'run') { const z = (now - w.t) / dur; g.globalAlpha = z > .7 ? (1 - z) / .3 : 1; F(clamp(W * .04, 28, 46)); g.textAlign = 'right'; g.textBaseline = 'top'; g.fillStyle = w.bad ? '#a01735' : '#13867d'; g.fillText(w.w, W - 32, M.top + 12); g.globalAlpha = 1 }
}
let lastT = 0;
function frame(now) { // called by the page while this half is open
  const dt = now - lastT; lastT = now; G.view += calm ? G.page - G.view : (G.page - G.view) * Math.min(1, dt / 90);
  if (G.state === 'run') {
    const q = X.notes[G.i];
    if (q) {
      const L = LEN[q.d].join(', '); if ($('len').textContent !== L) $('len').textContent = L;
      const prev = X.notes[G.i - 1], to = clamp(q.bar, 0, Math.max(0, X.bars - 2)); if (to === G.page) G.turn = 0; else if (!G.turn) G.turn = now + 450; else if (now > G.turn) { G.page = to; G.turn = 0 }
      if (!G.hint && me.hint === 'soon' && (q.wrong >= 2 || now - G.since > 7000 + (prev ? prev.d * BEAT : 0))) { G.hint = true; q.helped = !X.abc }
    } else if (now > G.end) finish();
    $('bar').style.transform = `scaleX(${G.i / X.notes.length})`;
  }
  if (mic.ear) { mic.ear.expected = G.state === 'run' && !me.anyOct ? X.notes[G.i]?.m ?? null : null; $('lvl').firstChild.style.transform = `scaleX(${clamp(Math.sqrt(mic.ear.level) * 2.2, 0, 1)})` }
  draw(now);
}

/* ---------- controls ---------- */
const icon = l => l.pic ? svg(PIC[l.pic]) : `<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="12" fill="#fff"/><g transform="translate(${l.t && l.b ? 3 : l.t ? 14 : 10},${l.t ? 30 : 17}) scale(${l.t && l.b ? .018 : l.t ? .024 : .036},${l.t && l.b ? -.018 : l.t ? -.024 : -.036})"><path d="${GL[l.t ? 'treble' : 'bass']}" fill="${l.t ? '#a01735' : '#13756d'}"/></g>${l.t && l.b ? `<g transform="translate(23,17) scale(.029,-.029)"><path d="${GL.bass}" fill="#13756d"/></g>` : ''}</svg>`;
const card = d => `<div><svg viewBox="-250 -1000 ${d === 4 ? 922 : 795} 1200"><path transform="scale(1,-1)" d="${GL[{ 1: 'black', 2: 'half', 4: 'whole' }[d]]}"/>${d < 4 ? '<path d="M280-40V-875" stroke="#2a0a14" stroke-width="32"/>' : ''}</svg>${LEN[d][0]}<small>${LEN[d][1]}</small></div>`;
function list() { $('hi').textContent = me.who ? 'Hi ' + me.who + '! Play your piano, or tap the keys.' : 'Play your piano, or tap the keys.'; $('list').innerHTML = A.map(l => { const b = best[key(l)]; return (l.g ? `<h2>${l.g}</h2>` : '') + `<button data-id="${l.id}" aria-pressed="${l === cur()}">${icon(l)}<b>${l.name}</b>${b !== undefined && l.id !== 'mix' ? `<span role="img" aria-label="${starsFor(b)} stars">${stars(starsFor(b), 20)}</span>` : ''}</button>` }).join('') }
function pickUi() {
  const l = cur(), press = (id, f) => { for (const b of $(id).children) b.setAttribute('aria-pressed', f(b.dataset.v)) }; $('ttl').textContent = l.name; $('hand').hidden = !l.tune; $('mix').hidden = l.id !== 'mix';
  $('where').textContent = l.say || (opt.hand === 'treble' ? 'Right hand. Starts on ' + (X.notes[0].m === 60 ? 'middle C.' : letter(X.notes[0].m) + '.') : 'Left hand, low down. Starts on ' + letter(X.notes[0].m) + '.');
  $('learn').innerHTML = [...new Set(X.notes.map(n => n.d))].sort().map(card).join(''); press('hand', v => v === opt.hand); press('piano', v => v === me.piano); press('mClef', v => v === opt.mix.clef); press('mN', v => +v === opt.mix.n); press('mLen', v => opt.mix.len.includes(+v)); save();
}
const redo = () => { reset(); pickUi() };
$('list').onclick = e => { const b = e.target.closest('button'); if (!b) return; opt.lv = b.dataset.id; for (const x of $('list').querySelectorAll('button')) x.setAttribute('aria-pressed', x === b); redo() };
$('piano').onclick = e => { const v = e.target.dataset.v; if (v) { me.piano = v; $('micNote').hidden = true; if (v === 'screen' && mic.on) stopMic(); saveMe(); layout(); pickUi() } };
$('tapPlay').onclick = () => { me.piano = 'screen'; saveMe(); layout(); pickUi(); begin() };
$('hand').onclick = e => { const v = e.target.dataset.v; if (v) { opt.hand = v; redo(); list() } };
$('mClef').onclick = e => { const v = e.target.dataset.v; if (v) { opt.mix.clef = v; redo() } }; $('mN').onclick = e => { const v = +e.target.dataset.v; if (v) { opt.mix.n = v; redo() } };
$('mLen').onclick = e => { const v = +e.target.dataset.v, L = opt.mix.len; if (!v) return; const n = L.includes(v) ? L.filter(x => x !== v) : [...L, v].sort(); if (n.length) { opt.mix.len = n; redo() } };
$('play').onclick = () => begin(); $('pause').onclick = pause; $('resume').onclick = () => carryOn(); $('again1').onclick = $('again2').onclick = () => carryOn(true); $('quit1').onclick = $('quit2').onclick = home;
$('nextL').onclick = () => { const l = after(); if (l) { opt.lv = l.id; save(); home(); ready() } };
$('help').onclick = () => { const q = X.notes[G.i]; if (q) { G.hint = true; q.helped = true; pluck(q.m, .7) } };
const stageRO = new ResizeObserver(size); stageRO.observe($('stage')); home();
playable(cv, (x, y) => X.K && keyAt(X.K, H, x, y), strike);
APPS.reading = { root: $('app'), note: heardNote, pause, frame, range, leave() { if (G.state !== 'idle') home() }, enter() { pickUi(); size() }, refresh() { layout(); list() }, reload() { $('micNote').hidden = true; Object.assign(opt, START(), store.get('opt', {})); best = store.get('best', {}); home() }, score() { const k = A.filter(l => l.id !== 'mix').flatMap(l => l.tune ? [l.id + '-treble', l.id + '-bass'] : [l.id]), b = k.filter(x => best[x] !== undefined); return { done: b.length, of: k.length, stars: b.reduce((a, x) => a + starsFor(best[x]), 0) } } };
}
