// Piano Perch: the library. Sets down the side, one grid of cards, and a filter for songs played with one hand or two.
// © 2027 Jasper Ang. All rights reserved.

// A small open hand. Thumbs point to the middle, as they do on the keys: left hand blue, right hand yellow, everywhere.
const HANDPIC = side => `<svg class="hp" viewBox="0 0 40 44" aria-hidden="true"><g ${side === 'L' ? 'transform="translate(40) scale(-1 1)"' : ''} stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" fill="${HAND[side]}"><path d="M11 25V11a3 3 0 0 1 6 0V6a3 3 0 0 1 6 0v3a3 3 0 0 1 6 0v6a3 3 0 0 1 6 0v14c0 8-5 13-12 13-6 0-9-3-12-8L4 26c-2-4 3-6 5-3z"/><path d="M17 11v10M23 9v12M29 13v9" fill="none" stroke-linecap="round"/></g></svg>`;
const handPics = h => h.either ? HANDPIC('R') : (h.L ? HANDPIC('L') : '') + (h.R ? HANDPIC('R') : '');
const twoHands = h => !h.either && h.L > 0 && h.R > 0;
const handWords = h => h.either ? 'Right or left hand' : twoHands(h) ? 'Two hands' : h.L ? 'Left hand' : 'Right hand';
// Counts how many notes each hand plays, from the same fingering that the songs use.
const countHands = notes => { const h = { L: 0, R: 0 }; for (const n of notes) h[n.side || (n.m < 60 ? 'L' : 'R')]++; return h };
const handCache = new Map();
function songHands(s) {
  const k = s.id + s.txt; if (!s.txt) return { L: 0, R: 1 };
  if (!handCache.has(k)) { const was = flats; flats = /[A-G][b♭]\d/.test(s.txt); const notes = parseSong(s.txt).notes; if (!s.free) giveFingers(notes, s.hands); flats = was; handCache.set(k, countHands(notes)) }
  return handCache.get(k);
}
// The line under a song's title before it starts.
function handLine(h) {
  const few = Math.min(h.L, h.R), side = h.L < h.R ? 'left' : 'right';
  return handPics(h) + `<b>${twoHands(h) ? 'Two hands, taking turns' : 'One hand: ' + (h.L ? 'left' : 'right')}</b>` + (twoHands(h) && few <= 5 ? `<span>The ${side} hand plays only ${few} ${few === 1 ? 'note' : 'notes'}.</span>` : '');
}

const LICON = {
  all: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>'
};
// part: 'songs' or 'reading'. sets: [key, name, picture, tint]. items(): {id, name, pic, set, hands, stars, note}.
function makeLibrary({ part, root, side, pane, sets, all, items, now, extra }) {
  const store = kidStore(part); let view = { set: '', hands: '' }, top = 0;
  const load = () => { view = Object.assign({ set: '', hands: '' }, store.get('view', {})); if (view.set && !sets.some(s => s[0] === view.set)) view.set = ''; top = 0 };
  const count = n => n + ' to play';
  const card = i => `<button class="tile" data-id="${esc(i.id)}"><i>${i.pic}</i><b>${esc(i.name)}</b><span class="tag ${twoHands(i.hands) ? 'duo' : ''}">${handPics(i.hands)}${handWords(i.hands)}</span><span class="got" ${i.stars ? `role="img" aria-label="${i.stars} of 3 stars"` : ''}>${i.stars ? stars(i.stars, 22) : ''}</span></button>`;
  const setBtn = (k, name, pic, tint, n) => `<button class="set" data-set="${k}" aria-pressed="${view.set === k}" style="--c:${tint}"><i>${pic}</i><span>${name}</span><small>${n}</small></button>`;
  function render() {
    const list = items(), here = list.filter(i => !view.set || i.set === view.set), one = here.filter(i => !twoHands(i.hands)), two = here.filter(i => twoHands(i.hands)), set = sets.find(s => s[0] === view.set);
    side.innerHTML = setBtn('', all, LICON.all, '#ffe9a8', list.length) + sets.map(([k, name, pic, tint]) => setBtn(k, name, pic, tint, list.filter(i => i.set === k).length)).join('');
    const pill = (v, label, pics) => `<button data-hands="${v}" aria-pressed="${view.hands === v}">${pics}<span>${label}</span></button>`;
    const next = !view.set && !view.hands && now();
    let h = `<div class="phead"><h2>${set ? set[1] : all}</h2><span>${count(view.hands === '1' ? one.length : view.hands === '2' ? two.length : here.length)}</span></div>
<div class="pills" role="group" aria-label="One hand or two hands">${pill('', 'All', '')}${pill('1', 'One hand', HANDPIC('R'))}${pill('2', 'Two hands', HANDPIC('L') + HANDPIC('R'))}</div>`;
    if (next) h += `<button class="carry" data-id="${esc(next.id)}"><i>${next.pic}</i><span><small>${list.some(i => i.stars) ? 'Carry on with' : 'Start here'}</small><b>${esc(next.name)}</b></span><em>Play</em></button>`;
    const block = (v, title, say, pics, l) => view.hands && view.hands !== v || !l.length ? '' : `<section class="${v === '2' ? 'h2s' : 'h1s'}"><div class="hhead">${pics}<div><h3>${title}</h3><p>${say}</p></div></div><div class="tiles">${l.map(card).join('')}</div></section>`;
    h += block('1', 'One hand', 'One hand plays the whole tune.', HANDPIC('R'), one) + block('2', 'Two hands', 'The hands take turns. They never play at the same time.', HANDPIC('L') + HANDPIC('R'), two);
    if (!(view.hands === '1' ? one : view.hands === '2' ? two : here).length) h += `<div class="none"><p>${set && set[0] === 'mine' && !here.length ? 'Songs that you add will be here.' : 'Nothing here ' + (view.hands === '1' ? 'for one hand' : 'for two hands') + ' yet.'}</p>${view.hands ? '<button class="btn ghost" data-hands="">Show all</button>' : ''}</div>`;
    pane.innerHTML = h + (extra?.(view.set) || '');
  }
  const scroller = () => getComputedStyle(root).overflowY === 'auto' ? root : pane.parentElement;
  root.addEventListener('click', e => {
    const b = e.target.closest('button'), d = b?.dataset; if (!d) return;
    if (d.id) { top = scroller().scrollTop; goTo(part + '/' + d.id) }
    else if ('set' in d) { view.set = d.set; store.set('view', view); render(); scroller().scrollTop = 0; side.querySelector('[aria-pressed=true]').scrollIntoView({ block: 'nearest', inline: 'center' }) }
    else if ('hands' in d) { view.hands = d.hands; store.set('view', view); render() }
  });
  load();
  return { render, reload() { load(); render() }, show() { render(); scroller().scrollTop = top } };
}
let goTo = h => { location.hash = h };     // app.js gives this its full job
