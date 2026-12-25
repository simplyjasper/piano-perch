// Piano Perch: home page, players, tabs and the grown-ups' settings.
// © 2027 Jasper Ang. All rights reserved.
{
const show = (id, on) => { $(id).hidden = !on };
const birdPic = (c, s = 48) => svg(BIRD(false, c), s), face = p => `<span class="face">${birdPic(p.colour, 34)}</span>`;
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');

/* ---------- moving between home, Falling notes and Read music ---------- */
// #songs is the library, #songs/mary is one song. The back button and a swipe back both work.
function open(t, id) {
  if (!APPS[t] || !player()) { if (APPS[t]) history.replaceState(null, '', '#home'); t = 'home' }
  if (t !== tab) {
    liftAll(); Hands.close(false); APPS[tab]?.leave(); tab = t; show('home', t === 'home'); $('tab-home').setAttribute('aria-current', t === 'home' ? 'page' : 'false');
    for (const k in APPS) { $('tab-' + k).setAttribute('aria-current', k === t ? 'page' : 'false'); APPS[k].root.hidden = k !== t }
    document.documentElement.style.setProperty('--main', t === 'reading' ? '#13756d' : '#a01735'); document.title = { home: 'Piano Perch', songs: 'Falling notes, Piano Perch', reading: 'Read music, Piano Perch' }[t];
    if (t === 'home') { home(); $('home').scrollTop = 0 } else APPS[t].enter();
  }
  if (t !== 'home' && !(id && APPS[t].pick(id))) { Hands.close(false); APPS[t].shelf() }
}
const route = () => { const [t, id] = location.hash.slice(1).split('/'); open(t, id) };
addEventListener('hashchange', route);
goTo = h => { if (location.hash.slice(1) !== h) location.hash = h; route() };
for (const a of document.querySelectorAll('[data-go]')) a.addEventListener('click', e => { e.preventDefault(); if (a.dataset.go !== 'home' && !player()) { wanted = a.dataset.go; editPlayer(null, $('firstName')?.value) } else goTo(a.dataset.go) });
let wanted = '';

/* ---------- home ---------- */
function home() {
  const p = player();
  $('whoBox').innerHTML = p ? `<h2>Who’s playing?</h2><div class="chips">${players.list.map(x => `<button class="chip" data-pick="${esc(x.id)}" aria-pressed="${x === p}">${face(x)}${esc(x.name)}</button>`).join('')}<button class="chip" data-add>+ Add</button></div><a class="btn go" href="#songs">Play</a>`
    : '<h2><label for="firstName">Who’s playing today?</label></h2><form id="firstForm"><input id="firstName" maxlength="20" autocomplete="off" placeholder="Child’s first name"><button class="btn go">Let’s play</button></form>';
  for (const k in APPS) { const s = APPS[k].score(); $('meter-' + k).style.width = 100 * s.done / s.of + '%'; $('score-' + k).textContent = s.done ? s.done + ' of ' + s.of + ' played, ' + plural(s.stars, 'star') : (k === 'songs' ? s.of + ' songs and warm-ups' : '8 levels and 26 songs') }
  badge();
}
function badge() { const p = player(); show('whoBtn', !!p); if (p) $('whoBtn').innerHTML = face(p) + `<span>${esc(p.name)}</span><b>${svg(STAR('#f2a81d'), 18)}${APPS.songs.score().stars + APPS.reading.score().stars}</b>` }
$('whoBox').onclick = e => { const b = e.target.closest('button'); if (b?.dataset.pick) pick(b.dataset.pick); else if (b && 'add' in b.dataset) { wanted = ''; editPlayer(null) } };
$('whoBox').addEventListener('submit', e => { e.preventDefault(); wanted = 'songs'; editPlayer(null, $('firstName').value) });
function pick(id) { players.cur = id; savePlayers(); loadMe(); for (const k in APPS) APPS[k].reload(); home(); if (APPS[tab]) goTo(tab) }

/* ---------- players ---------- */
let editing = null;
function listPlayers() { $('plList').innerHTML = players.list.map(p => `<div class="pl" ${p === player() ? 'aria-current="true"' : ''}><button data-pick="${esc(p.id)}">${face(p)}${esc(p.name)}</button><button data-edit="${esc(p.id)}" aria-label="Change ${esc(p.name)}">Change</button></div>`).join('') }
$('whoBtn').onclick = $('setPlayers').onclick = () => { $('set').close(); APPS[tab]?.pause(); listPlayers(); $('pls').showModal() };
$('plList').onclick = e => { const d = e.target.closest('button')?.dataset; if (d?.pick) { pick(d.pick); $('pls').close() } else if (d?.edit) { $('pls').close(); editPlayer(players.list.find(p => p.id === d.edit)) } };
$('plAdd').onclick = () => { $('pls').close(); wanted = ''; editPlayer(null) };
$('pfBirds').innerHTML = Object.keys(FEATHERS).map(c => `<label><input type="radio" name="bird" value="${c}" aria-label="${c} bird">${birdPic(c, 62)}</label>`).join('');
$('pfStart').innerHTML = Object.entries(STARTS).map(([k, s]) => `<label><input type="radio" name="start" value="${k}"><b>${s.say}</b><span>${s.more}</span></label>`).join('');
function editPlayer(p, name = '') {
  editing = p; const taken = players.list.map(x => x.colour); $('pfH').textContent = p ? 'Change player' : 'New player'; $('pfName').value = p ? p.name : name; $('pfErr').textContent = '';
  const c = p ? p.colour : Object.keys(FEATHERS).find(c => !taken.includes(c)) || 'teal'; $('pf').querySelector(`[value="${c}"]`).checked = true; $('pf').querySelector('[value=new]').checked = true;
  show('pfStarts', !p); show('pfDel', !!p); $('pfDel').textContent = 'Remove player'; $('pf').showModal(); if (!$('pfName').value) $('pfName').focus();
}
$('pfForm').addEventListener('submit', e => {
  e.preventDefault(); const f = new FormData($('pfForm')), name = $('pfName').value.trim(); if (!name) { $('pfErr').textContent = 'Type a name first.'; $('pfName').focus(); return }
  if (editing) { editing.name = name; editing.colour = f.get('bird'); savePlayers(); pick(players.cur) } else pick(addPlayer(name, f.get('bird'), f.get('start')).id);
  $('pf').close(); if (!editing && wanted) goTo(wanted); wanted = '';
});
$('pfDel').onclick = () => { const b = $('pfDel'), sure = 'Tap again to remove ' + editing.name + ' and their stars'; if (b.textContent !== sure) { b.textContent = sure; return } dropPlayer(editing.id); $('pf').close(); pick(players.cur); if (!player()) goTo('home') };

/* ---------- settings ---------- */
const say = () => { $('micBtn').textContent = mic.on ? 'Turn off mic' : 'Turn on mic'; $('heard').textContent = '–'; $('heardSay').textContent = mic.on ? 'Listening. Play any key.' : 'Turn on the mic, then play any key.' };
const refresh = () => { for (const k in APPS) APPS[k].refresh(); APPS[tab]?.range() };
$('openSet').onclick = $('openSet2').onclick = () => { $('setWho').textContent = me.who || 'the first player'; $('setPlayers').hidden = !player(); $('mm').value = me.mm; $('sample').style.width = 23.5 * me.mm + 'px'; for (const k of ['names', 'anyOct', 'hands', 'fingers']) $('opt-' + k).checked = me[k]; $('hint').value = me.hint; $('lag').value = $('lagV').textContent = me.lag; say(); $('set').showModal(); APPS[tab]?.range() };
$('set').addEventListener('close', () => { saveMe(); refresh() });
$('micBtn').onclick = async () => { if (mic.on) { stopMic(); return say() } try { await startMic(); mic.ear.lo = 40; mic.ear.hi = 96; say() } catch (e) { $('heardSay').textContent = micFail(e) } };
$('mm').oninput = e => { me.mm = +e.target.value; $('sample').style.width = 23.5 * me.mm + 'px'; saveMe() };
$('lag').oninput = e => { me.lag = +e.target.value; $('lagV').textContent = me.lag; saveMe() };
$('hint').onchange = e => { me.hint = e.target.value; saveMe() };
for (const k of ['names', 'anyOct', 'hands', 'fingers']) $('opt-' + k).onchange = e => { me[k] = e.target.checked; saveMe() };
for (const b of document.querySelectorAll('[data-close]')) b.onclick = () => b.closest('dialog').close();
mic.onNote = n => {
  if (!$('set').open) return Hands.open ? Hands.strike(n.midi, 'mic', n) : APPS[tab]?.note(n);
  const c = Math.round(n.cents + mic.tuning); $('heard').textContent = nameOf(n.midi);
  $('heardSay').textContent = Math.abs(c) < 8 ? 'Heard clearly and in tune.' : 'Heard clearly. Your piano is ' + Math.abs(c) + ' cents ' + (c < 0 ? 'flat' : 'sharp') + ', and the app will adjust.'; learn(n, .4);
};
document.addEventListener('visibilitychange', () => { if (document.hidden) { liftAll(); for (const k in APPS) APPS[k].pause(); if (mic.on) stopMic() } });

/* ---------- start ---------- */
for (const f of ['600 40px Fredoka', '800 20px Nunito']) document.fonts?.load(f).catch(() => { });
for (const el of document.querySelectorAll('[data-bird]')) el.innerHTML = BIRD('up' in el.dataset, el.dataset.bird);
route(); badge();
// the star count changes when a round ends, so refresh the badge whenever the top bar returns
new MutationObserver(badge).observe($('s-app'), { attributes: true, attributeFilter: ['class'] }); new MutationObserver(badge).observe($('r-app'), { attributes: true, attributeFilter: ['class'] });
function frame(now) { if (Hands.open) Hands.frame(now); else if (APPS[tab] && !APPS[tab].root.classList.contains('shelf')) APPS[tab].frame(now); requestAnimationFrame(frame) } requestAnimationFrame(frame);
}
