// Piano Perch: Read music. Notes on treble and bass clef staves that wait for the right key.
// © 2027 Jasper Ang. All rights reserved.
{
const $ = i => document.getElementById('r-' + i) || document.getElementById(i), store = kidStore('reading');
// Music symbols are outlines from Bravura (Steinberg, SIL Open Font License 1.1), 250 units to a staff space.
const GL = {"three": "M213 248C212 248 211 248 209 248L202 249C201 249 199 249 198 249C112 249 26 192 26 139C26 106 45 62 107 58H112C156 58 178 90 178 123V131C175 168 150 170 145 172C140 174 125 172 125 186V190C127 207 158 215 167 215C252 215 260 162 260 138V131C260 57 201 28 138 25C128 24 114 19 114 8C114 -4 131 -4 139 -4C254 -4 263 -82 263 -95C263 -201 209 -213 187 -213C183 -213 179 -212 178 -212C170 -211 151 -211 150 -196V-191C150 -169 172 -154 173 -125C173 -83 144 -53 101 -53C97 -53 94 -53 90 -54C73 -57 54 -67 42 -80C25 -95 20 -119 20 -141C22 -219 93 -249 191 -251H200C299 -251 401 -200 401 -112V-105C399 -76 392 -57 373 -35C367 -27 359 -20 349 -14L328 -2L295 7C290 8 287 8 285 12C284 14 284 15 284 17C284 21 285 25 288 26C299 29 310 30 319 35C359 54 380 80 380 126C380 218 255 245 213 248Z", "sharp": "M237 118C244 121 249 129 249 135V206C249 211 246 214 242 214C240 214 239 214 237 213C237 213 217 205 212 204C205 204 198 209 198 217V339C198 345 192 350 184 350C174 350 168 345 168 339V209C167 199 164 186 155 180C143 173 109 159 92 155C83 155 80 167 80 175V295C80 301 73 306 66 306C56 306 50 301 50 295V160C50 146 44 136 38 133C32 130 12 122 12 122C5 120 0 112 0 106V35C0 29 3 26 9 26L11 27C12 27 27 33 35 37L36 38C44 38 50 28 50 20V-79C50 -90 45 -99 39 -102C33 -104 12 -113 12 -113C5 -115 0 -123 0 -129V-200C0 -206 3 -209 9 -209L11 -208C12 -208 26 -202 35 -199C36 -198 37 -198 38 -198C45 -198 50 -209 50 -214V-337C50 -343 56 -348 63 -348C73 -348 80 -343 80 -337V-198C80 -185 85 -178 90 -176L151 -151C151 -151 152 -151 152 -151L154 -150C163 -150 168 -162 168 -168V-293C168 -299 174 -304 181 -304C192 -304 198 -299 198 -293V-151C198 -143 202 -131 209 -128C216 -125 237 -117 237 -117C244 -114 249 -106 249 -100V-29C249 -24 246 -21 242 -21C240 -21 239 -21 237 -22L211 -32C205 -32 198 -26 198 -14V79C198 86 203 105 211 108ZM168 -45C162 -65 115 -85 92 -85C86 -85 81 -83 80 -80C78 -76 77 -54 77 -30C77 1 78 36 80 44C82 61 128 82 153 82C160 82 166 80 168 76C170 71 172 46 172 19C172 -8 170 -36 168 -45Z", "flat": "M12 -170C15 -174 18 -175 21 -175C24 -175 27 -173 27 -173C57 -156 81 -129 106 -112C195 -50 226 11 226 57C226 114 182 150 136 153C119 153 95 145 81 136C75 131 64 122 59 122C57 122 56 122 54 123C47 126 43 133 43 140C44 162 50 402 50 422C50 433 41 439 31 439C17 439 1 429 0 411C0 411 4 -160 12 -170ZM47 -81C47 -81 44 -21 44 19C44 35 45 47 46 51C53 71 93 100 116 100C145 100 157 67 157 42C157 -12 111 -66 68 -93C64 -95 61 -96 58 -96C49 -96 47 -86 47 -81Z", "natural": "M141 181C139 181 138 180 137 180C137 180 73 157 47 157C41 157 37 158 37 162V329C37 336 31 341 25 341H12C5 341 0 336 0 329V-186C0 -192 3 -195 9 -195L11 -194C12 -194 14 -194 15 -193C29 -187 85 -163 114 -163C124 -163 131 -166 131 -174V-323C131 -330 136 -335 143 -335H156C162 -335 168 -330 168 -323V179C168 184 164 187 160 187C159 187 157 187 156 186ZM37 39C37 53 98 79 122 79C128 79 131 78 131 74V-29C131 -47 74 -70 49 -70C42 -70 37 -68 37 -64Z", "flagUp": "M238 -790C238 -790 264 -695 264 -617C264 -492 212 -374 149 -274C98 -195 56 -109 40 -13C37 3 29 9 19 9C8 9 0 6 0 -6V-245C66 -257 161 -393 197 -478C212 -512 221 -569 221 -628C221 -673 214 -720 197 -765C195 -771 194 -776 194 -780C194 -796 204 -805 210 -809C216 -813 233 -807 238 -790Z", "flagDown": "M240 760C254 718 261 668 261 623C261 564 236 480 221 446C184 362 134 281 0 236V1C0 -9 8 -14 16 -14C25 -14 38 -8 40 8C57 103 131 190 182 269C245 368 306 487 306 612C306 690 286 761 278 793C275 804 269 808 262 808C247 808 230 789 240 760Z", "restQ": "M78 -38C94 -58 108 -77 121 -98C123 -102 127 -110 127 -112C127 -113 127 -115 126 -116C124 -120 120 -121 115 -121C111 -121 103 -119 99 -118C98 -118 96 -118 95 -118L87 -115C35 -115 1 -162 1 -211C1 -261 44 -310 117 -366C125 -372 135 -375 143 -375C150 -375 157 -373 158 -369C159 -366 160 -364 160 -362C160 -353 152 -345 144 -338C131 -338 120 -311 118 -302C115 -294 114 -285 114 -276C114 -235 135 -203 177 -203C206 -203 239 -214 256 -220L257 -221C261 -222 263 -222 265 -222C268 -222 270 -221 270 -218C270 -206 244 -173 233 -161C195 -115 164 -78 164 -22C164 -21 164 -20 164 -19L165 -12C165 -11 165 -10 165 -9C169 49 205 97 231 138C234 143 235 148 235 153C235 163 231 172 231 172C231 172 83 348 66 365C61 370 54 373 48 373C38 373 28 366 28 352C28 347 29 342 32 336C36 325 93 274 93 202C93 165 78 122 33 75C23 65 19 54 19 46C19 32 29 22 29 22Z", "restE": "M134 107C134 144 104 174 67 174C30 174 0 144 0 107C0 86 12 68 27 56C43 45 62 39 81 39C95 39 109 42 120 46C134 50 143 54 156 61C158 62 160 62 161 62C165 62 166 58 166 53C166 50 166 46 165 42C162 27 90 -172 72 -238C72 -250 95 -251 101 -251C112 -251 126 -249 136 -241C139 -239 237 112 237 112C241 130 246 146 247 151C247 161 237 166 235 167C233 167 230 167 224 163C217 157 167 97 134 97Z", "treble": "M376 415C374 427 376 428 382 434C490 535 572 662 572 815C572 902 548 988 507 1048C492 1070 466 1098 455 1098C441 1098 410 1072 390 1050C316 968 292 843 292 739C292 681 299 616 306 575C308 563 309 561 297 551C153 432 0 289 0 87C0 -87 119 -252 364 -252C387 -252 413 -250 433 -246C444 -244 446 -243 448 -255C460 -322 475 -409 475 -456C475 -604 375 -622 316 -622C262 -622 236 -606 236 -593C236 -586 245 -583 268 -576C299 -567 335 -540 335 -482C335 -427 300 -380 239 -380C172 -380 132 -433 132 -495C132 -560 171 -658 322 -658C389 -658 519 -628 519 -458C519 -401 501 -306 490 -244C488 -232 489 -233 503 -227C604 -187 671 -102 671 11C671 139 577 252 430 252C404 252 404 252 401 270ZM470 943C503 943 530 916 530 861C530 750 435 660 356 591C349 585 345 586 343 599C339 625 337 659 337 691C337 847 409 943 470 943ZM361 262C364 243 364 244 346 238C258 208 201 129 201 44C201 -46 248 -110 316 -133C324 -136 336 -139 343 -139C351 -139 355 -134 355 -128C355 -121 347 -118 340 -115C298 -97 268 -54 268 -8C268 49 307 92 368 109C384 113 386 112 388 101L438 -197C440 -208 439 -208 424 -211C408 -214 388 -216 368 -216C193 -216 80 -119 80 20C80 79 90 158 173 252C233 319 279 356 326 394C336 402 338 401 340 390ZM430 103C428 115 429 118 441 117C522 110 589 42 589 -46C589 -109 551 -160 495 -188C483 -194 481 -194 479 -182Z", "bass": "M252 262C78 262 0 135 0 39C0 -41 42 -110 123 -110C186 -110 229 -66 229 -4C229 60 182 100 133 100C106 100 96 93 83 93C70 93 67 101 67 111C67 151 127 224 229 224C335 224 381 120 381 -37C381 -316 243 -472 10 -605C1 -610 -5 -615 -5 -623C-5 -629 -1 -635 8 -635C13 -635 19 -633 25 -630C271 -510 531 -332 531 -28C531 146 425 262 252 262ZM629 180C598 180 574 156 574 125C574 94 598 70 629 70C660 70 684 94 684 125C684 156 660 180 629 180ZM630 -71C599 -71 576 -94 576 -125C576 -156 599 -179 630 -179C661 -179 684 -156 684 -125C684 -94 661 -71 630 -71Z", "four": "M362 -74V140C362 148 361 157 350 157C341 157 336 155 330 148L235 33C231 28 226 22 226 10V-74H91C171 -6 331 221 334 233L335 236C335 245 328 251 320 251C311 251 270 249 252 249C234 249 189 251 181 251C172 251 158 248 158 232C158 108 60 -31 30 -73L24 -81C24 -81 24 -82 24 -82L23 -83C21 -88 20 -92 20 -95C20 -105 28 -112 40 -112H226V-175C226 -202 204 -210 186 -210C170 -210 163 -219 163 -229C163 -239 167 -250 182 -250H395C405 -250 415 -243 415 -229C415 -215 403 -209 393 -209C383 -209 362 -203 362 -171V-112H435C445 -112 450 -105 450 -93C450 -81 446 -74 435 -74Z", "whole": "M216 125C83 125 0 70 0 2C0 -65 57 -125 206 -125C370 -125 422 -68 422 2C422 73 309 125 216 125ZM111 63C122 98 159 103 190 103C259 103 314 29 314 -31C314 -62 301 -90 268 -98C258 -101 247 -102 237 -102C201 -102 164 -78 143 -50C123 -27 108 7 108 39C108 47 109 55 111 63Z", "half": "M97 -125C262 -125 295 9 295 42C295 93 254 125 196 125C47 125 0 10 0 -42C0 -95 42 -125 97 -125ZM75 -87C54 -87 42 -76 35 -64C32 -58 29 -51 29 -44C29 5 174 84 221 84C240 84 251 75 258 63C261 57 264 51 264 44C264 1 123 -87 75 -87Z", "black": "M97 -125C186 -125 295 -43 295 42C295 93 255 125 198 125C88 125 0 44 0 -42C0 -94 43 -125 97 -125Z", "rest": "M282 -109V-17C282 -2 270 9 256 9H26C11 9 0 -2 0 -17V-109C0 -123 11 -135 26 -135H256C270 -135 282 -123 282 -109Z"}, P = Object.fromEntries(Object.entries(GL).map(([k, v]) => [k, new Path2D(v)]));
const LEN = { .5: ['Quaver', 'half a beat'], 1: ['Crotchet', '1 beat'], 1.5: ['Dotted crotchet', '1½ beats'], 2: ['Minim', '2 beats'], 3: ['Dotted minim', '3 beats'], 4: ['Semibreve', '4 beats'] };
const HEAD = d => d >= 4 ? 'whole' : d >= 2 ? 'half' : 'black', DOTTED = d => d === 1.5 || d === 3;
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
  // the rest come from the song list in Falling notes; sig is the key signature
  ...['buns', 'mac', 'oldman', 'london', 'jacques', 'row', 'ode', ['bday', 'F'], 'nick', 'jingle', 'wen', ['wish', 'F'], 'silent', 'joy', ['deck', ''], ['manger', 'F'], ['xtree', 'F'], 'noel', ['faithful', 'F'], ['hark', 'F'], ['angels', 'F'], ['godrest', 'G'], ['kings', 'G'],
    'lantern', 'packet', 'lion', 'xinnian', 'fengyang', 'molihua', ['canond', 'D'], ['minuet', 'G'], ['elise', '']].map(x => {
    const [id, sig] = [].concat(x), o = SONGS.find(q => q.id === id), g = { buns: 'More songs', nick: 'Christmas', lantern: 'Chinese New Year', canond: 'For when you’re bigger' }[id];
    return { ...(g && { g }), id, name: o.name, pic: o.pic, say: o.say, song: o, sig: sig || 'C', abc: sig !== undefined };   // letters show where there are sharps or flats
  }),
  { g: 'Make your own', id: 'mix', name: 'My mix', pic: 'gift', say: 'Choose what to practise.' }
];
const START = () => ({ lv: 'a1', hand: 'treble', mix: { clef: 'both', n: 5, len: [1, 2, 4] } }), opt = Object.assign(START(), store.get('opt', {}));
let best = store.get('best', {}); 
const save = () => { saveMe(); store.set('opt', opt) }, cur = () => A.find(l => l.id === opt.lv) || A[0], key = l => l.tune ? l.id + '-' + opt.hand : l.id;
const starsFor = acc => acc >= .85 ? 3 : acc >= .55 ? 2 : 1;            // finishing always earns a star
function spec() { const l = cur(); if (l.id !== 'mix') return l; const m = opt.mix; return { ...l, t: m.clef !== 'bass' ? run(C4, m.n) : null, b: m.clef !== 'treble' ? run(C4 - m.n + 1, m.n) : null, len: m.len } }

const SIG = { C: [], G: [10], D: [10, 7], F: [6] }, SIGN = { G: 'sharp', D: 'sharp', F: 'flat' };          // steps above middle C where each sign is written

/* ---------- write an exercise ---------- */
const X = { notes: [], bars: 1, clefs: ['treble'], K: null };
function compose() {
  const l = spec(), out = []; let bar = 0; X.beats = 4; X.sig = l.sig || 'C'; X.rests = []; flats = X.flats = X.sig === 'F';
  if (l.song) {
    const p = parseSong(l.song.txt), n = X.beats = l.song.bar, lead = l.song.pick ? n - l.song.pick : 0; let end = lead;    // a pick-up starts part way through the first bar
    const place = (b, d, add) => { for (let first = true; d > 1e-6; first = false) { const at = b % n, part = Math.min(d, n - at); add({ d: part, bar: Math.floor(b / n + 1e-6), at, tied: !first }); b += part; d -= part } };
    for (const x of p.notes) { const b = x.b + lead, clef = x.m < 60 ? 'bass' : 'treble'; if (b > end + 1e-6) place(end, b - end, r => X.rests.push({ ...r, clef })); place(b, x.d, o => out.push({ m: x.m, clef, ...o })); end = b + x.d }
    bar = Math.ceil(end / n - 1e-6); X.clefs = ['treble', 'bass'].filter(c => out.some(o => o.clef === c));
  } else   if (l.tune || l.turns) { // turns: hands take a line each, the left an octave below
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
  X.notes = out.map(n => ({ ...n, r: 0, wrong: 0 })); X.bars = bar; X.lo = Math.min(...out.map(n => n.m)); X.hi = Math.max(...out.map(n => n.m)); X.abc = l.abc; if (!l.song?.free) giveFingers(X.notes, l.hands || l.song?.hands); spell(); layout(); range();
}

// Work out how each note is written: its line or space, any sharp, flat or natural sign, and which quavers share a beam.
function spell() {
  const signed = new Set(SIG[X.sig].map(p => (p + C4) % 7)), now = {}; let bar = -1, prev = null;
  for (const n of X.notes) {
    if (n.bar !== bar) { bar = n.bar; for (const k in now) delete now[k] }
    n.st = whiteOf(n.m); const alter = isBlack(n.m) ? (X.flats ? 'flat' : 'sharp') : 'natural', usual = signed.has(n.st % 7) ? SIGN[X.sig] : 'natural', k = n.clef + n.st;
    n.sign = !n.tied && alter !== (now[k] || usual) ? alter : null; now[k] = alter;
    const mate = prev && !prev.pair && prev.d === .5 && n.d === .5 && prev.bar === n.bar && prev.clef === n.clef && Math.floor(prev.at) === Math.floor(n.at) && Math.abs(n.at - prev.at - .5) < .01;
    if (mate) { n.pair = prev; prev.pair = n; n.second = true } prev = n;
  }
}

/* ---------- playing ---------- */
const G = { state: 'idle', i: 0, page: 0, view: 0, turn: 0, since: 0, hint: false, flash: {}, sparks: [], word: null, happy: 0 }, BEAT = 800; // ms per counted beat
function range() { if (mic.ear) { const o = $('set').open; mic.ear.lo = o ? 40 : Math.max(38, X.lo - 9); mic.ear.hi = o ? 96 : X.hi + 10 } }
function reset() { compose(); Object.assign(G, { i: 0, paged: false, page: 0, view: 0, turn: 0, since: performance.now(), hint: false, word: null, sparks: [], end: 0 }) }
const keysUi = () => { $('keys').textContent = me.piano === 'real' ? 'Show keys' : 'Hide keys'; earUi($('ear'), $('earT'), false) };
async function begin(quiet) {   // quiet: keys hidden and no mic, so she taps the page after each note
  const tap = me.piano === 'screen' || quiet === true;
  $('micNote').hidden = true; audio(); G.byMic = !tap;
  if (!tap && !mic.on) { $('play').disabled = true; $('play').textContent = 'Turning on ears…'; try { await startMic() } catch (e) { $('micWhy').textContent = micFail(e); $('micNote').hidden = false; $('pagePlay').hidden = me.piano !== 'real'; mic.bad = true; $('micNote').scrollIntoView({ block: 'nearest' }); return } finally { $('play').disabled = false; $('play').textContent = 'Play' } }
  if (tap && mic.on) stopMic(); reset(); ready();
}
const ready = () => Hands.show(cur().name, X.notes, () => carryOn(false));
async function carryOn(over) { audio(); if (G.byMic && !mic.on) try { await startMic() } catch (e) { home(); $('micWhy').textContent = micFail(e); $('micNote').hidden = false; $('pagePlay').hidden = me.piano !== 'real'; mic.bad = true; $('micNote').scrollIntoView({ block: 'nearest' }); return } if (over) reset(); range(); go() }
function go() { G.state = 'run'; G.happy = 0; G.since = performance.now(); $('app').classList.add('playing'); $('plaque').hidden = true; $('hud').hidden = false; keysUi(); size(); awake(true) }
function show(w) { for (const k of ['pick', 'paused', 'done']) $(k).hidden = k !== w; $('plaque').hidden = false; $('hud').hidden = true; awake(false) }
function pause() { if (G.state !== 'run') return; G.state = 'pause'; show('paused') }
function home() { G.state = 'idle'; $('app').classList.remove('playing'); show('pick'); reset(); list(); pickUi(); size() }
function strike(m, from, n) {
  const now = performance.now(), when = from === 'mic' ? n.at : now; G.flash[m] = { t: now, ok: null };
  if (G.state !== 'run' || twin(m, from, when)) return;
  const q = X.notes[G.i]; if (!q) return;
  if (me.anyOct ? m % 12 === q.m % 12 : m === q.m) {
    counted(m, from, when); if (from === 'mic') learn(n, .08); q.r = 1; q.hit = now; G.flash[m].ok = true; G.happy = now; G.since = now; G.hint = false; G.i++; for (let t = X.notes[G.i], p = q; t?.tied; p = t, t = X.notes[++G.i]) { t.r = 1; t.hit = p.hit + p.d * BEAT }   // a tied note is held, not played again
    G.word = { w: (me.fingers && moveCue(X.notes, G.i)) || ['Yes!', 'Great!', 'Lovely!', 'Wow!'][G.i % 4], t: now }; if (!calm) for (let k = 0; k < 10; k++) G.sparks.push({ n: q, t: now, a: k * .628, v: 40 + Math.random() * 40 });
    if (G.i === X.notes.length) G.end = now + Math.min(q.d * BEAT, 1200) + 300;
  } else if (from === 'touch' || n.sure) { q.wrong++; G.flash[m].ok = false; G.word = { w: q.m > m ? 'Higher ▶' : '◀ Lower', bad: true, t: now } }
}
function pageTap() { const q = X.notes[G.i]; if (q) { G.paged = true; strike(q.m, 'touch') } }
const heardNote = n => strike(n.midi, 'mic', n);
function finish() {
  G.state = 'done'; const n = X.notes.filter(q => !q.tied).length, first = X.notes.filter(q => !q.tied && !q.wrong && !q.helped).length, acc = first / n, st = starsFor(acc), k = key(cur());
  if (!G.paged && !(best[k] >= acc)) { best[k] = acc; store.set('best', best) }
  $('stars').hidden = G.paged; $('stars').innerHTML = stars(st, 84); $('stars').setAttribute('aria-label', st + ' of 3 stars'); $('yay').textContent = ['Good reading', 'Well done', 'Brilliant'][G.paged ? 1 : st - 1] + (me.who ? ', ' + me.who + '!' : '!');
  $('sum').textContent = G.paged ? 'You played along. Stars are saved when the app can hear the piano or the keys are shown.' : 'You read ' + n + ' notes.'; const t = {}; for (const q of X.notes) if (q.wrong || q.helped) t[q.m] = 1; const hard = Object.keys(t).map(m => nameOf(+m));
  $('more').textContent = first + ' of ' + n + ' were right first time without help. ' + (hard.length ? 'Notes to practise: ' + hard.join(', ') + '.' : 'No tricky notes this time.') + ' The app checks which key is played, not how long it is held.';
  $('nextL').hidden = !after(); save(); show('done'); cheer();
}
const after = () => { const i = A.indexOf(cur()); return A[i + 1] && A[i + 1].id !== 'mix' && cur().id !== 'mix' ? A[i + 1] : null };

/* ---------- drawing ---------- */
const cv = $('cv'), g = cv.getContext('2d'); let W = 0, H = 0, M = {};
function size() { const r = $('stage').getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); layout() }
function layout() { // sizes in staff spaces (s), then centred on the sheet
  if (!W || !X.notes.length) return; X.K = keyboard(X.lo, X.hi, W, H, me.mm); if (me.piano === 'real') X.K.h = 0; const top = 68, h = H - X.K.h - top - 12, both = X.clefs.length > 1, rows = both ? 27.6 : 16.5;
  const least = Math.min(...X.notes.map(n => n.d)), stack = least < 1 || W < 500, s = Math.min(h / (rows + (stack ? 1.6 : 0)), (W - 24) / (least < 1 ? 52 : 40), X.K.h ? 30 : 42), y0 = top + (h - (rows + (stack ? 1.6 : 0)) * s) / 2, t = y0 + (both ? 8.6 : 10) * s; bird.x = null;
  M = { s, top, h, x0: 12 + 1.2 * s, x1: W - 12 - 1.2 * s, base: { treble: t, bass: both ? t + Math.max(12.3 * s, stack ? 7.9 * s + 62 : 0) : t } };   // base = y of the bottom line
  M.first = M.x0 + (7.6 + SIG[X.sig].length * 1.1) * s; M.stack = stack; const room = M.x1 - M.first; M.n = least < 1 ? clamp(room / (Math.max(40, 2.3 * s) * X.beats / least), 1.15, 2) : 2; M.bw = room / M.n;   // bars in view: two, or fewer where quavers would crowd
}
const LOW = { treble: C4 + 2, bass: C4 - 10 };                                            // bottom lines: E4 and G2
const yOf = n => M.base[n.clef] - (n.st - LOW[n.clef]) * M.s / 2;
const xOf = n => M.first + (n.bar - G.view) * M.bw + M.s * 1.3 + n.at / X.beats * (M.bw - M.s * 1.6);
function glyph(k, x, y, c) { g.save(); g.translate(x, y); g.scale(M.s / 250, -M.s / 250); g.fillStyle = c; g.fill(P[k]); g.restore() }
// Which way a stem points and where it ends. Two beamed quavers share a direction and a gently sloping beam.
function stem(n) {
  const s = M.s, y = yOf(n), mid = LOW[n.clef] + 4; if (!n.pair) { const up = n.st < mid; return { up, end: y + (up ? -3.5 : 3.5) * s } }
  const [a, b] = n.second ? [n.pair, n] : [n, n.pair], up = a.st + b.st < 2 * mid, ya = yOf(a), yb = yOf(b), tilt = clamp(yb - ya, -s, s), end = up ? Math.min(ya, yb - tilt) - 3.1 * s : Math.max(ya, yb - tilt) + 3.1 * s;
  return { up, end: n.second ? end + tilt : end };
}
function note(n, now, on) {
  const s = M.s, x = xOf(n), y = yOf(n), c = n.r ? '#13867d' : on ? '#a01735' : INK, d = n.st - LOW[n.clef], w = n.d >= 4 ? 1.69 : 1.18, ink = c;
  g.strokeStyle = '#6b4a45'; g.lineWidth = Math.max(1.5, s * .12); for (const [a, e] of [[-2, -1], [10, 1]]) for (let l = a; e < 0 ? l >= d : l <= d; l += 2 * e) { const ly = M.base[n.clef] - l * s / 2; g.beginPath(); g.moveTo(x - s * .45, ly); g.lineTo(x + (w + .45) * s, ly); g.stroke() }
  glyph(HEAD(n.d), x, y, c); if (n.sign) glyph(n.sign, x - (n.sign === 'natural' ? .95 : 1.2) * s, y, c);
  if (DOTTED(n.d)) { g.fillStyle = c; g.beginPath(); g.arc(x + (w + .4) * s, y - (d % 2 ? 0 : .5) * s, s * .21, 0, 7); g.fill() }
  if (n.tied) { const p = X.notes[X.notes.indexOf(n) - 1], x0 = xOf(p) + 1.4 * s, dir = d < 4 ? 1 : -1; g.strokeStyle = c; g.lineWidth = Math.max(2, s * .14); g.beginPath(); g.moveTo(x0, y + dir * .8 * s); g.quadraticCurveTo((x0 + x) / 2, y + dir * 2.1 * s, x - .2 * s, y + dir * .8 * s); g.stroke() }
  if (n.d < 4) {
    const { up, end } = stem(n), sx = up ? x + 1.12 * s : x + .06 * s; g.strokeStyle = c; g.lineWidth = Math.max(2, s * .13); g.beginPath(); g.moveTo(sx, y + (up ? -.15 : .15) * s); g.lineTo(sx, end); g.stroke();
    if (n.d === .5 && !n.pair) glyph(up ? 'flagUp' : 'flagDown', sx - .06 * s, end, c);
    if (n.second) { const p = n.pair, a = stem(p), px = xOf(p) + (up ? 1.12 : .06) * s, t = (up ? .5 : -.5) * s; g.fillStyle = p.r && n.r ? '#13867d' : INK; g.beginPath(); g.moveTo(px - .06 * s, a.end); g.lineTo(sx + .06 * s, end); g.lineTo(sx + .06 * s, end + t); g.lineTo(px - .06 * s, a.end + t); g.closePath(); g.fill() }
  }
  // beat dots: one for each beat, filling in time once the note is played
  const by = M.base[n.clef] + 3.7 * s, r = clamp(s * .34, 5, 10), gap = r * 2.7, cx = x + w * s / 2; n.cx = cx;
  for (let i = 0; i < n.d; i++) { const rr = n.d - i < 1 ? r * .62 : r, full = n.r && now - n.hit >= i * BEAT, bx = cx + (i - (Math.ceil(n.d) - 1) / 2) * gap; g.beginPath(); g.arc(bx, by, rr, 0, 7); g.fillStyle = full ? '#f2a81d' : '#fff'; g.fill(); g.strokeStyle = n.r ? '#b97a08' : '#b99c74'; g.lineWidth = 2; g.stroke() }
  const abc = X.abc || (on && (G.hint || (!X.K.h && me.hint === 'always'))) || n.r, low = by + r + clamp(s * .95, 14, 24), fr = clamp(s * .62, 9, 15); if (n.tied) return; if (me.fingers && n.f) fingerBadge(g, cx + (abc && !M.stack ? fr * 1.15 : 0), low + (M.stack ? fr * 2.1 : 0), fr, n.f, n.side);   // in songs with quavers the number goes under the letter
  if (abc) { g.font = '800 ' + clamp(s * 1.25, 18, 30) + 'px Nunito,system-ui,sans-serif'; g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(letter(n.m), cx - (me.fingers && n.f && !M.stack ? fr * 1.15 : 0), low) }
}
// Two bars show at a time: the one being played and the one after it, so she can always read ahead.
// G.view is the bar at the left edge; it glides, so it can be a fraction.
function sheet(now, q) {
  const s = M.s, tb = M.base[X.clefs[0]] - 4 * s, bb = M.base[X.clefs.at(-1)], from = Math.floor(G.view), xBar = b => M.first + (b - G.view) * M.bw;
  for (const c of X.clefs) { const b = M.base[c]; g.fillStyle = '#6b4a45'; for (let i = 0; i < 5; i++) g.fillRect(M.x0, b - i * s - 1, M.x1 - M.x0, Math.max(1.5, s * .1)); glyph(c, M.x0 + .7 * s, b - (c === 'treble' ? 1 : 3) * s, INK); const k = SIG[X.sig]; k.forEach((p, i) => glyph(SIGN[X.sig], M.x0 + (4.1 + i * 1.1) * s, b - (C4 + p - (c === 'bass' ? 14 : 0) - LOW[c]) * s / 2, INK)); const tx = M.x0 + (4.6 + k.length * 1.1) * s; glyph(X.beats === 3 ? 'three' : 'four', tx, b - 3 * s, INK); glyph('four', tx, b - s, INK) }
  g.fillStyle = INK; g.fillRect(M.x0 - 1, tb, 3, bb - tb);
  g.save(); g.beginPath(); g.rect(M.first - s * .2, 0, M.x1 - M.first + s * .2 + 2, H); g.clip();
  if (q && G.state === 'run') { const x = xOf(q); g.fillStyle = '#ffe08a'; g.beginPath(); const a = [x - s * .9, M.base[q.clef] - 6.3 * s, s * 3.1, 6.3 * s + Math.max(5.5 * s, M.stack ? 3.7 * s + 58 : 0)]; if (g.roundRect) g.roundRect(...a, 12); else g.rect(...a); g.fill();
    g.fillStyle = '#6b4a45'; for (let i = 0; i < 5; i++) g.fillRect(a[0], M.base[q.clef] - i * s - 1, a[2], Math.max(1.5, s * .1)) }
  for (let b = from; b <= from + 2 && b < X.bars; b++) {
    for (const c of X.clefs) if (!X.notes.some(n => n.bar === b && n.clef === c)) glyph('rest', xBar(b + .5) - .5 * s, M.base[c] - 3 * s, '#b59a8a');
    const x = xBar(b + 1); g.fillStyle = INK; if (b === X.bars - 1) { g.fillRect(x - s * .45, tb, s * .45, bb - tb); g.fillRect(x - s * .85, tb, 2, bb - tb) } else g.fillRect(x - 1, tb, 2, bb - tb);
  }
  for (const o of X.rests) if (o.bar >= from && o.bar <= from + 2) { const x = xOf(o), y = M.base[o.clef] - 2 * s; glyph(o.d >= 1 ? 'restQ' : 'restE', x, y, '#6b4a45') }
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
    const st = q.d < 4 ? stem(q) : null, topY = Math.min(M.base[q.clef] - 4 * s, st?.up ? st.end : yOf(q) - .6 * s) - s * .3; drawBird(g, q.cx, topY, clamp(s * 3.2, 50, 80), now, now - G.happy < 500);
  }
  g.restore();
  const show = q && G.state === 'run' && (G.hint || me.hint === 'always'); drawKeys(g, X.K, W, H, now, G.flash, show ? q.m : null, me.names, me.fingers && fingersAt(X.notes, G.i));
  const w = G.word, dur = w?.bad ? 1400 : 700; if (w && now - w.t < dur && G.state === 'run') { const z = (now - w.t) / dur; g.globalAlpha = z > .7 ? (1 - z) / .3 : 1; F(clamp(W * .04, 28, 46)); g.textAlign = 'right'; g.textBaseline = 'top'; g.fillStyle = w.bad ? '#a01735' : '#13867d'; g.fillText(w.w, W - 32, M.top + 12); g.globalAlpha = 1 }
}
let lastT = 0;
function frame(now) { // called by the page while this half is open
  flats = X.flats;
  const dt = now - lastT; lastT = now; G.view += calm ? G.page - G.view : (G.page - G.view) * Math.min(1, dt / 90);
  if (G.state === 'run') {
    const q = X.notes[G.i];
    if (q) {
      const L = W < 700 ? LEN[q.d][0] : LEN[q.d].join(', '); if ($('len').textContent !== L) $('len').textContent = L;
      const prev = X.notes[G.i - 1], to = clamp(q.bar, 0, Math.max(0, X.bars - Math.floor(M.n + .001))); if (to === G.page) G.turn = 0; else if (!G.turn) G.turn = now + 450; else if (now > G.turn) { G.page = to; G.turn = 0 }
      if (!G.hint && me.hint === 'soon' && (q.wrong >= 2 || now - G.since > 7000 + (prev ? prev.d * BEAT : 0))) { G.hint = true; q.helped = !X.abc }
    } else if (now > G.end) finish();
    $('bar').style.transform = `scaleX(${G.i / X.notes.length})`;
  }
  if (mic.ear) { mic.ear.expected = G.state === 'run' && !me.anyOct ? X.notes[G.i]?.m ?? null : null; $('lvl').firstChild.style.transform = `scaleX(${clamp(Math.sqrt(mic.ear.level) * 2.2, 0, 1)})` }
  draw(now);
}

/* ---------- controls ---------- */
const icon = l => l.pic ? svg(PIC[l.pic]) : `<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="12" fill="#fff"/><g transform="translate(${l.t && l.b ? 3 : l.t ? 14 : 10},${l.t ? 30 : 17}) scale(${l.t && l.b ? .018 : l.t ? .024 : .036},${l.t && l.b ? -.018 : l.t ? -.024 : -.036})"><path d="${GL[l.t ? 'treble' : 'bass']}" fill="${l.t ? '#a01735' : '#13756d'}"/></g>${l.t && l.b ? `<g transform="translate(23,17) scale(.029,-.029)"><path d="${GL.bass}" fill="#13756d"/></g>` : ''}</svg>`;
const card = d => `<div><svg viewBox="-250 -1000 ${d >= 4 ? 922 : 1000} 1200"><path transform="scale(1,-1)" d="${GL[HEAD(d)]}"/>${d < 4 ? '<path d="M280-40V-875" stroke="#2a0a14" stroke-width="32"/>' : ''}${d === .5 ? `<path transform="translate(264,-875) scale(1,-1)" d="${GL.flagUp}"/>` : ''}${DOTTED(d) ? '<circle cx="430" cy="-60" r="58"/>' : ''}</svg>${LEN[d][0]}<small>${LEN[d][1]}</small></div>`;
const SETS = { 'Right hand': 'first', 'Left hand': 'first', 'Both hands': 'first', Tunes: 'tunes', 'More songs': 'more', Christmas: 'xmas', 'Chinese New Year': 'cny', 'For when you’re bigger': 'big', 'Make your own': 'mix' };
{ let g = ''; for (const l of A) l.set = g = SETS[l.g] || g }
// Which hands a level uses. The short tunes can be played by either hand.
function handsOf(l) {
  if (l.song) return songHands(l.song); if (l.turns) return { L: l.turns.filter(t => t[0] === 'bass').join().match(/[A-G]/g).length, R: l.turns.filter(t => t[0] === 'treble').join().match(/[A-G]/g).length };
  if (l.tune) { const low = l.tune.match(/[a-g]/g)?.length; return low ? { L: low, R: l.tune.match(/[A-G]/g).length } : { either: true } }
  if (l.id === 'mix') return { L: +(opt.mix.clef !== 'treble'), R: +(opt.mix.clef !== 'bass') }; return { L: l.b ? 9 : 0, R: l.t ? 9 : 0 };
}
const top3 = l => Math.max(...(l.tune ? [best[l.id + '-treble'], best[l.id + '-bass']] : [best[l.id]]).map(x => x ?? -1));
const lib = makeLibrary({ part: 'reading', root: $('app'), side: $('side'), pane: $('list'), all: 'All music',
  sets: [['first', 'First steps', icon(A[0]), '#dff3ef'], ['tunes', 'Tunes', svg(PIC.lamb), '#fff0b8'], ['more', 'More songs', svg(PIC.boat), '#ffe0c7'], ['xmas', 'Christmas', svg(PIC.tree), '#d8f0dc'], ['cny', 'Chinese New Year', svg(PIC.lantern), '#ffd9c9'], ['big', 'For when you’re bigger', svg(PIC.note), '#e6defa'], ['mix', 'Make your own', svg(PIC.gift), '#ffdbe3']],
  items: () => A.map(l => ({ id: l.id, name: l.name, pic: icon(l), set: l.set, hands: handsOf(l), stars: l.id !== 'mix' && top3(l) >= 0 ? starsFor(top3(l)) : 0 })),
  now: () => ({ id: cur().id, name: cur().name, pic: icon(cur()) }) });
const shelf = () => $('app').classList.contains('shelf'), list = () => { if (shelf()) lib.render() };
function pickUi() {
  const l = cur(), press = (id, f) => { for (const b of $(id).children) b.setAttribute('aria-pressed', f(b.dataset.v)) }; $('ttl').textContent = l.name; $('hand').hidden = !l.tune; $('mix').hidden = l.id !== 'mix'; $('hnd').innerHTML = handLine(X.notes[0].side ? countHands(X.notes) : handsOf(l));
  $('where').textContent = l.say || (l.song ? 'It starts on ' + (X.notes[0].m === 60 ? 'middle C.' : letter(X.notes[0].m) + '.') : opt.hand === 'treble' ? 'Right hand. Starts on ' + (X.notes[0].m === 60 ? 'middle C.' : letter(X.notes[0].m) + '.') : 'Left hand, low down. Starts on ' + letter(X.notes[0].m) + '.');
  $('learn').classList.toggle('many', new Set(X.notes.map(n => n.d)).size > 3); $('learn').innerHTML = [...new Set(X.notes.map(n => n.d))].sort().map(card).join(''); press('hand', v => v === opt.hand); press('piano', v => v === me.piano); press('mClef', v => v === opt.mix.clef); press('mN', v => +v === opt.mix.n); press('mLen', v => opt.mix.len.includes(+v)); save();
}
const redo = () => { reset(); pickUi() };
$('back').onclick = $('quit1').onclick = $('quit2').onclick = () => goTo('reading');
$('piano').onclick = e => { const v = e.target.closest('button')?.dataset.v; if (v) { me.piano = v; $('micNote').hidden = true; if (v === 'screen' && mic.on) stopMic(); saveMe(); layout(); pickUi() } };
$('pagePlay').onclick = () => begin(true);
$('keys').onclick = async () => { // hide or show the keys without leaving the song
  liftAll(); me.piano = me.piano === 'real' ? mic.on ? 'both' : 'screen' : 'real'; saveMe(); keysUi(); layout();
  if (me.piano === 'real' && !mic.on && !mic.bad) try { await startMic(); G.byMic = true; range(); keysUi() } catch { mic.bad = true } else G.byMic = mic.on;
};
cv.addEventListener('pointerdown', () => { if (G.state === 'run' && byPage()) pageTap() });
$('tapPlay').onclick = () => { me.piano = 'screen'; saveMe(); layout(); pickUi(); begin() };
$('hand').onclick = e => { const v = e.target.dataset.v; if (v) { opt.hand = v; redo(); list() } };
$('mClef').onclick = e => { const v = e.target.dataset.v; if (v) { opt.mix.clef = v; redo() } }; $('mN').onclick = e => { const v = +e.target.dataset.v; if (v) { opt.mix.n = v; redo() } };
$('mLen').onclick = e => { const v = +e.target.dataset.v, L = opt.mix.len; if (!v) return; const n = L.includes(v) ? L.filter(x => x !== v) : [...L, v].sort(); if (n.length) { opt.mix.len = n; redo() } };
$('play').onclick = () => begin(); $('pause').onclick = pause; $('resume').onclick = () => carryOn(); $('again1').onclick = $('again2').onclick = () => carryOn(true);
$('nextL').onclick = () => { const l = after(); if (l) { opt.lv = l.id; save(); history.replaceState(null, '', '#reading/' + l.id); home(); ready() } };
$('help').onclick = () => { const q = X.notes[G.i]; if (q) { G.hint = true; q.helped = true; pluck(q.m, .7) } };
const stageRO = new ResizeObserver(size); stageRO.observe($('stage')); home();
playable(cv, (x, y) => X.K && keyAt(X.K, H, x, y), strike);
APPS.reading = { root: $('app'), note: heardNote, pause, frame, range, leave() { if (G.state !== 'idle') home() }, enter() { flats = X.flats; pickUi(); size() }, refresh() { layout(); list() }, shelf() { $('app').classList.add('shelf'); home(); lib.show() },
  pick(id) { if (!A.some(l => l.id === id)) return false; if (!shelf() && opt.lv === id) return true; opt.lv = id; $('app').classList.remove('shelf'); home(); return true },
  reload() { lib.reload(); $('micNote').hidden = true; Object.assign(opt, START(), store.get('opt', {})); best = store.get('best', {}); home() }, score() { const k = A.filter(l => l.id !== 'mix').flatMap(l => l.tune ? [l.id + '-treble', l.id + '-bass'] : [l.id]), b = k.filter(x => best[x] !== undefined); return { done: b.length, of: k.length, stars: b.reduce((a, x) => a + starsFor(best[x]), 0) } } };
}
