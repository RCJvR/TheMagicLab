/* Picture Robot (pictures.html): the SPIKE robot with picture blocks, for learners who cannot read yet.
   The puzzles and the rules are in picture-levels.js. Nothing on the page has to be read: the speaker button says the task,
   and the hand shows the next thing to tap. What is kept (localStorage "ml-pictures"): the ids of the puzzles done and of the last one, the learner's own mat and the robot's colour. */
(function () {
'use strict';
const P = window.PictureLevels, $ = q => document.querySelector(q), $$ = (q, e) => [...(e || document).querySelectorAll(q)];
const mat = $('#mat'), strip = $('#strip'), tray = $('#tray'), body = document.body, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const pic = n => `<img src="/assets/stickers/${n}.webp" alt="" draggable="false">`;
const wait = ms => new Promise(ok => setTimeout(ok, ms));

/* ── Drawings ── */
const svg = (inner, vb = '0 0 64 64') => `<svg viewBox="${vb}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
// The robot from above: an arrow on four wheels in the learner's own colour (--bot, turquoise at first), so its shape shows which way it drives. Two round eyes look ahead;
// the smile on its little lights stays upright when it turns.
const FACE = { happy: '01010 01010 00000 10001 01110', sad: '01010 01010 00000 01110 10001', think: '01110 10001 00010 00000 00100', love: '01010 11111 11111 01110 00100' };
const face = f => FACE[f].split(' ').map((r, y) => [...r].map((c, x) => `<rect x="${31.8 + x * 7.4}" y="${50.8 + y * 7.4}" width="6.300" height="6.300" rx="1.600" fill="${c === '1' ? '#ffe066' : '#3a3b46'}"/>`).join('')).join('');
const BODY = 'M50 6 82 30v56q0 7-7 7H25q-7 0-7-7V30z';
const robot = f => `<svg viewBox="0 0 100 100" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><path d="M11 42v14M89 42v14M11 75v12M89 75v12" stroke="#22232b" stroke-width="13"/>
  <path d="${BODY}" fill="var(--bot)" stroke="#fff" stroke-width="11"/><path d="${BODY}" fill="var(--bot)" stroke="var(--bot)" stroke-width="4"/><path d="M50 7 63 17q-13 6-26 0z" fill="var(--nose)" stroke="var(--nose)" stroke-width="4"/>
  <rect x="21" y="21" width="58" height="25" rx="12.500" fill="#fff"/><circle cx="36" cy="33" r="9" fill="#22232b"/><circle cx="64" cy="33" r="9" fill="#22232b"/><circle cx="38.500" cy="29.500" r="3" fill="#fff"/><circle cx="66.500" cy="29.500" r="3" fill="#fff"/>
  <rect x="28.500" y="47.500" width="43" height="43" rx="8" fill="#22232b"/><g class="face">${face(f)}</g></svg>`;
// the same robot, small, on the blocks: a plain smile, because the lights would be too small to see
const mini = (x, y) => `<g transform="translate(${x - 18} ${y - 19}) scale(.36)"><path d="M11 42v14M89 42v14M11 75v12M89 75v12" stroke="#22232b" stroke-width="14"/><path d="${BODY}" fill="var(--bot)" stroke="#fff" stroke-width="6"/><path d="M50 9 62 18q-12 5-24 0z" fill="var(--nose)" stroke="var(--nose)" stroke-width="4"/><rect x="21" y="22" width="58" height="27" rx="13" fill="#fff" stroke="none"/><circle cx="36" cy="35.500" r="9.500" fill="#22232b" stroke="none"/><circle cx="64" cy="35.500" r="9.500" fill="#22232b" stroke="none"/><rect x="29" y="54" width="42" height="34" rx="8" fill="#22232b" stroke="none"/><path d="M39 68q11 10 22 0" stroke="#ffe066" stroke-width="7"/></g>`;
const ICON = {
  f: svg(mini(32, 48) + '<path d="M32 30V8M21 18 32 7l11 11"/>'),
  b: svg(mini(32, 15) + '<path d="M32 33v23M21 46l11 11 11-11"/>'),
  r: svg(mini(27, 45) + '<path d="M27 25C28 13 41 10 50 19l3 13M42 27l11 6 6-11"/>'),
  l: svg(mini(37, 45) + '<path d="M37 25C36 13 23 10 14 19l-3 13M22 27l-11 6-6-11"/>'),
  s: svg('<path d="M25 48V15l27-6v33" /><circle cx="18" cy="48" r="7" fill="currentColor"/><circle cx="45" cy="42" r="7" fill="currentColor"/>'),
  d: svg(mini(32, 32) + '<path d="M9 40A25 25 0 0 1 23 9M55 24A25 25 0 0 1 41 55M15 7l9 1-3 9M49 57l-9-1 3-9" stroke-width="5"/>'),
  R: svg('<path d="M12 30a18 18 0 0 1 32-12l5 6M50 11v13H37M50 34a18 18 0 0 1-32 12l-5-6" stroke-width="7"/>'),
  play: svg('<path d="M20 12v40l33-20z" fill="currentColor"/>'), stop: svg('<rect x="15" y="15" width="34" height="34" rx="4" fill="currentColor"/>'),
  back: svg('<path d="M52 32H13M29 14 11 32l18 18"/>'), next: svg('<path d="M10 32h41M35 14l18 18-18 18"/>'), again: svg('<path d="M52 32a20 20 0 1 1-7-15l7 6M53 9v15H38"/>'),
  map: svg([[8, 8], [36, 8], [8, 36], [36, 36]].map(p => `<rect x="${p[0]}" y="${p[1]}" width="20" height="20" rx="5" fill="currentColor" stroke="none"/>`).join('')),
  say: svg('<path d="M8 25v14h11l15 12V13L19 25z" fill="currentColor" stroke-width="4"/><path d="M44 23a13 13 0 0 1 0 18M51 14a25 25 0 0 1 0 36" stroke-width="5"/>'),
  rub: svg('<path d="M23 51 9 37a4 4 0 0 1 0-6L31 9a4 4 0 0 1 6 0l17 17a4 4 0 0 1 0 6L35 51z" stroke-width="5"/><path d="m21 20 23 22L35 51H23L9 37z" fill="currentColor" stroke="none"/><path d="M20 55h36" stroke-width="5"/>'),
  plus: svg('<path d="M32 12v40M12 32h40" stroke-width="11"/>'), x: svg('<path d="m14 14 36 36M50 14 14 50" stroke-width="9"/>'), no: '<svg class="no" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="#e0141e" stroke-width="6"><circle cx="32" cy="32" r="28"/><path d="m12.500 12.500 39 39"/></svg>', tick: svg('<path d="m12 34 14 14 27-31" stroke-width="11"/>'), blocks: svg('<rect x="6" y="20" width="24" height="24" rx="6" fill="currentColor" stroke="none"/><circle cx="32" cy="32" r="5" fill="currentColor" stroke="none"/><rect x="36" y="20" width="22" height="24" rx="6" fill="currentColor" stroke="none"/>'),
  hand: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 33V9a5 5 0 0 1 10 0v17l3-1a4.500 4.500 0 0 1 6 2 4.500 4.500 0 0 1 7 2 4.500 4.500 0 0 1 7 4v11c0 10-6 17-16 17-8 0-12-3-16-10L10 38c-2-4 3-8 7-4z" fill="#fff" stroke="#14151c" stroke-width="3.500" stroke-linejoin="round"/></svg>`,
  z: svg('<path d="M34 8h20L34 30h20M8 32h18L8 54h18" stroke-width="7"/>')
};

/* ── Words: only spoken, and for screen readers ── */
let af = !!(window.MLLang && MLLang.getLang && MLLang.getLang() === 'af');
const L = (en, a) => af ? a : en;
const THING = { apple: ['the apple', 'die appel'], protea: ['the protea', 'die protea'], sunflower: ['the sunflower', 'die sonneblom'], orange: ['the orange', 'die lemoen'], daisy: ['the daisy', 'die madeliefie'], butterfly: ['the butterfly', 'die skoenlapper'], bee: ['the bee', 'die by'],
  carrot: ['the carrot', 'die wortel'], dog: ['the dog', 'die hond'], bone: ['the bone', 'die been'], mealie: ['the mealie', 'die mielie'], 'nest-eggs': ['the eggs', 'die eiers'], sheep: ['the sheep', 'die skaap'], cow: ['the cow', 'die koei'],
  fish: ['the fish', 'die vis'], 'ice-cream': ['the ice cream', 'die roomys'], crab: ['the crab', 'die krap'], seal: ['the seal', 'die rob'], penguin: ['the penguin', 'die pikkewyn'], kite: ['the kite', 'die vlieër'], 'snail-shell': ['the shell', 'die skulp'], banana: ['the banana', 'die piesang'], 'helium-balloon': ['the balloon', 'die ballon'],
  battery: ['the battery', 'die battery'], astronaut: ['the astronaut', 'die ruimtevaarder'], rocket: ['the rocket', 'die vuurpyl'], 'mars-rover': ['the space car', 'die ruimtekar'], earth: ['the Earth', 'die Aarde'], 'full-moon': ['the Moon', 'die Maan'], saturn: ['Saturn', 'Saturnus'],
  tomato: ['the tomato', 'die tamatie'], 'pea-pod': ['the peas', 'die ertjies'], caterpillar: ['the caterpillar', 'die ruspe'], snail: ['the snail', 'die slak'], chicken: ['the chicken', 'die hoender'], milk: ['the milk', 'die melk'], horse: ['the horse', 'die perd'], cheese: ['the cheese', 'die kaas'],
  lion: ['the lion', 'die leeu'], feather: ['the feather', 'die veer'], zebra: ['the zebra', 'die sebra'], giraffe: ['the giraffe', 'die kameelperd'], elephant: ['the elephant', 'die olifant'], rhino: ['the rhino', 'die renoster'], hippo: ['the hippo', 'die seekoei'], meerkat: ['the meerkat', 'die meerkat'],
  leopard: ['the leopard', 'die luiperd'], springbok: ['the springbok', 'die springbok'], sweets: ['the sweets', 'die lekkers'], dolphin: ['the dolphin', 'die dolfyn'], pizza: ['the pizza', 'die pizza'], 'toy-car': ['the toy car', 'die speelgoedkar'], drum: ['the drum', 'die drom'], bell: ['the bell', 'die klok'],
  bicycle: ['the bicycle', 'die fiets'], 'juice-box': ['the juice', 'die sap'], 'birthday-cake': ['the cake', 'die koek'], guitar: ['the guitar', 'die kitaar'], baby: ['the baby', 'die baba'], budgie: ['the budgie', 'die budjie'], mouse: ['the mouse', 'die muis'], 'space-telescope': ['the telescope', 'die teleskoop'], 'moon-lander': ['the moon lander', 'die maanlander'], honeycomb: ['the honeycomb', 'die heuningkoek'], 'bread-loaf': ['the bread', 'die brood'], 'cool-drink': ['the cool drink', 'die koeldrank'],
  sun: ['the Sun', 'die Son'],
  rock: ['a rock', '’n klip'], tree: ['a tree', '’n boom'], 'thorn-tree': ['a thorn tree', '’n doringboom'], aloe: ['an aloe', '’n aalwyn'], coconut: ['a coconut', '’n kokosneut'], house: ['a house', '’n huis'], truck: ['a truck', '’n vragmotor'], asteroid: ['a space rock', '’n ruimterots'] };
const NAME = { f: ['Drive forward', 'Ry vorentoe'], b: ['Drive backward', 'Ry agteruit'], l: ['Turn left', 'Draai links'], r: ['Turn right', 'Draai regs'], s: ['Sing', 'Sing'], d: ['Dance', 'Dans'], R: ['Repeat', 'Herhaal'] };
const nm = k => (NAME[k] || THING[k] || [k, k])[af ? 1 : 0];
const list = a => { const u = [...new Set(a)].map(nm); return u.length < 2 ? u.join('') : u.slice(0, -1).join(', ') + L(' and ', ' en ') + u[u.length - 1]; };
const wallPic = (k, w) => { const [x, y] = k.split(',').map(Number); return w === 2 ? 'tree' : own ? 'rock' : lv.block[(x * 3 + y) % 2]; };
const inWay = () => [...new Set(Object.entries(P.setUp(lv).wall).map(([k, w]) => wallPic(k, w)))]; // what is in the way in this puzzle
function task() {
  if (own) return L('This is your own mat. Make a program for the robot.', 'Dit is jou eie mat. Maak ’n program vir die robot.');
  const s = P.setUp(lv), get = Object.values(s.things), wake = Object.values(s.asleep), out = [];
  if (lv.start) out.push(L('This program has a mistake. Can you fix it?', 'Hierdie program het ’n fout. Kan jy dit regmaak?'));
  if (get.length) out.push(get.length > 1 ? L('Fetch ', 'Gaan haal ') + list(get) + '.' : L('Drive the robot to ', 'Laat die robot ry na ') + list(get) + '.');
  if (wake.length) out.push(new Set(wake).size > 1 || wake.length > 1 ? L('They are asleep: ', 'Hulle slaap: ') + list(wake) + L('. Drive up to each one and sing.', '. Ry tot by elkeen en sing.') : list(wake).replace(/^./, c => c.toUpperCase()) + L(' is asleep. Drive up to it and sing.', ' slaap. Ry tot daar en sing.'));
  if (lv.say === 'back') out.push(L('The robot can drive backward too.', 'Die robot kan ook agteruit ry.'));
  if (lv.say === 'repeat') out.push(L('The pink block does the same thing again and again.', 'Die pienk blok doen dieselfde ding oor en oor.'));
  const no = inWay(); if (no.length) out.push(L('Do not bump into ', 'Moenie teen ') + no.map(nm).join(L(' or ', ' of ')) + L('.', ' vasry nie.'));
  return out.join(' ');
}
let sayT = 0, voice = null;
function speak() {
  const t = task(), box = $('#say'); box.textContent = t; box.hidden = false; clearTimeout(sayT); sayT = setTimeout(() => { box.hidden = true; }, 3000 + t.length * 70);
  const S = window.speechSynthesis; if (!S || !window.SpeechSynthesisUtterance) return;
  const busy = S.speaking || S.pending; if (busy) S.cancel(); const v = S.getVoices(), want = af ? /^af/i : /^en/i, mine = v.find(x => /ZA/i.test(x.lang) && want.test(x.lang)) || v.find(x => /GB/i.test(x.lang) && want.test(x.lang)) || v.find(x => want.test(x.lang));
  if (af && !mine) return; // no Afrikaans voice on this device: the words are on the screen
  // The language has to be one the phone has, or it says nothing. The voice also stays in a variable: some browsers drop it halfway otherwise.
  voice = new SpeechSynthesisUtterance(t); voice.lang = mine ? mine.lang.replace('_', '-') : 'en-US'; if (mine) voice.voice = mine; voice.rate = .85; voice.volume = 1;
  const say = () => { S.resume(); S.speak(voice); };
  if (busy) setTimeout(say, 120); else say(); // straight after a cancel some phones swallow the next sentence; otherwise it has to start in the touch itself
}

/* ── Sounds ── */
// High and fairly loud: the small speaker of a phone hardly plays anything under 500 Hz.
let ac = null;
function wake() {
  try {
    if (!ac) {
      if (navigator.audioSession) navigator.audioSession.type = 'playback'; // iPhone and iPad: also with the silent switch on
      ac = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (ac.state !== 'running') { const p = ac.resume(); if (p) p.catch(() => {}); } // also after a call or another app
  } catch (e) { /* no sound on this device */ }
}
// phones only let a page make sound after a touch, so every touch opens the sound again when it is off
for (const t of ['pointerup', 'touchend', 'click', 'keydown']) document.addEventListener(t, wake, { capture: true, passive: true });
function tone(f, at = 0, len = .14, type = 'triangle', vol = .55) {
  wake(); if (!ac) return;
  try {
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at + .01; o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(.001, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + .02);
  } catch (e) { /* no sound on this device */ }
}
const SOUND = { tap: () => tone(1240, 0, .08), f: () => tone(660, 0, .2), b: () => tone(523, 0, .2), l: () => tone(880, 0, .16), r: () => tone(988, 0, .16), bump: () => { tone(330, 0, .2, 'square', .3); tone(247, .13, .28, 'square', .3); },
  s: () => [1047, 1319, 1568].forEach((f, i) => tone(f, i * .14, .26)), d: () => [1047, 1175, 1319, 1175].forEach((f, i) => tone(f, i * .1, .14)), got: () => { tone(1568, .1, .14); tone(2093, .2, .24); }, win: () => [1047, 1319, 1568, 2093, 1568, 2093].forEach((f, i) => tone(f, i * .12, .26)), hmm: () => { tone(784, 0, .22); tone(659, .2, .32); } };

/* ── What is kept ── */
let keep = { done: [], last: 0, own: null, ownProg: '', bot: 'turquoise' };
try { keep = Object.assign(keep, JSON.parse(localStorage.getItem('ml-pictures') || '{}')); } catch (e) { /* starts new */ }
const save = () => { try { localStorage.setItem('ml-pictures', JSON.stringify(keep)); } catch (e) { /* still works for this visit */ } };

/* ── The puzzle that is open ── */
let n = 0, lv, own = false, prog = [], at = prog, sel = null, run = null, fast = false, S, ang = 0, face0 = 'happy', building = false, tool = 'apple', ids = 0;
const programs = {}; // the program of each puzzle, while the page is open
const fresh = p => p.map(b => Object.assign(b, { id: ++ids }, b.b ? { b: fresh(b.b) } : {}));
const text = p => p.map(b => b.b ? b.n + '[' + text(b.b) + ']' : b.t).join('');
const OWN = { map: ['......', '.a..#.', '>...x.', '..#...'], a: 'apple', x: 'dog', tray: 'fblrsdR', world: 'garden', block: ['rock', 'tree'], sol: '' };

function open(i) {
  stop(); own = i === 'own'; building = false; body.classList.remove('building');
  if (own) { lv = Object.assign({}, OWN, keep.own || {}); prog = fresh(P.parse(keep.ownProg || '')); }
  else { n = i; lv = P.LEVELS[i]; keep.last = lv.id; save(); prog = programs[i] || (programs[i] = fresh(P.parse(lv.start || ''))); }
  at = prog; sel = null; body.dataset.world = lv.world; document.querySelector('meta[name=theme-color]').content = getComputedStyle(body).getPropertyValue('--round').trim();
  $('#map').hidden = $('#win').hidden = true; $('#say').hidden = true;
  reset(); words(); draw(); demo();
}
function size() {
  const r = $('#room'); if (!S || !r.clientWidth) return;
  mat.style.setProperty('--c', Math.floor(Math.min(r.clientWidth / S.cols, r.clientHeight / S.rows, 150)) + 'px');
}
// the mat as it is at the start of a run
function reset() {
  S = P.setUp(lv); ang = S.d; face0 = 'happy';
  mat.style.setProperty('--cols', S.cols); mat.style.setProperty('--rows', S.rows);
  const put = (k, cls, inner) => { const [x, y] = k.split(','); return `<div class="${cls}" data-k="${k}" style="--x:${x};--y:${y}">${inner}</div>`; };
  mat.innerHTML = Object.entries(S.wall).map(([k, w]) => put(k, 'wall', pic(wallPic(k, w)))).join('')
    + Object.entries(S.things).map(([k, t]) => put(k, 'thing', pic(t))).join('') + Object.entries(S.asleep).map(([k, t]) => put(k, 'thing zz', pic(t) + `<span class="z">${ICON.z}</span>`)).join('')
    + `<div class="bot still" id="bot"><span>${robot('happy')}</span></div>`;
  goals(); place(); size(); void mat.offsetWidth; $('#bot').classList.remove('still');
  mat.setAttribute('role', 'img'); mat.setAttribute('aria-label', task());
}
// What to fetch and whom to wake, in the order of the answer: a note means sing, a tick means done. Then what to stay away from, in a no-entry sign.
function goals() {
  const s = P.setUp(lv), all = Object.assign({}, s.things, s.asleep), first = [], g = $('#goals');
  const walk = l => l.forEach(b => { if (b.b) for (let i = 0; i < b.n; i++) walk(b.b); else { const r = P.step(s, b.t); if (r.got || r.woke) first.push(r.got || r.woke); } });
  if (!own) walk(P.parse(lv.sol));
  g.innerHTML = first.map(k => { const w = lv.map[k.split(',')[1]][k.split(',')[0]] > 'v'; return `<button type="button" class="goal${w ? ' sing' : ''}" data-g="${k}" aria-label="${w ? L('Wake ', 'Maak wakker: ') : L('Fetch ', 'Gaan haal ')}${nm(all[k])}">${pic(all[k])}<span class="mark">${w ? ICON.s : ''}</span></button>`; }).join('')
    + (own ? [] : inWay()).map(t => `<button type="button" class="avoid" data-no="${t}" aria-label="${L('Stay away from ', 'Bly weg van ')}${nm(t)}">${pic(t)}${ICON.no}</button>`).join('');
  g.classList.toggle('many', g.children.length > 4);
}
function tick(k) { const g = $(`.goal[data-g="${k}"]`); if (!g) return; g.classList.add('ok'); g.querySelector('.mark').innerHTML = ICON.tick; g.setAttribute('aria-label', g.getAttribute('aria-label') + L(', done', ', klaar')); }
// tap a picture at the top: the thing on the mat moves, to show where it is
$('#goals').addEventListener('click', e => { const g = e.target.closest('.goal'), no = e.target.closest('.avoid'); if (g || no) SOUND.tap();
  if (no) $$('.wall', mat).filter(w => wallPic(w.dataset.k, S.wall[w.dataset.k]) === no.dataset.no).forEach(nod);
  if (!g) return; nod(mat.querySelector(`.thing[data-k="${g.dataset.g}"]:not(.got)`)); });
// the robot drove into something: that thing and its sign move
function bumped(k) { if (!S.wall[k]) return; nod($(`.avoid[data-no="${wallPic(k, S.wall[k])}"]`)); nod(mat.querySelector(`.wall[data-k="${k}"]`)); }
function nod(e) { if (!e) return; e.classList.remove('left'); void e.offsetWidth; e.classList.add('left'); }
function place(dx = 0, dy = 0) { const b = $('#bot'); b.style.setProperty('--x', S.x + dx); b.style.setProperty('--y', S.y + dy); b.style.setProperty('--a', ang); }
function look(f) { if (f !== face0) { face0 = f; $('#bot .face').innerHTML = face(f); } }

/* ── The row of blocks ── */
const blk = (t, o = {}) => `<button type="button" class="blk k-${t}" data-t="${t}" aria-label="${nm(t)}${o.n ? ' ' + o.n : ''}" title="${nm(t)}">${ICON[t]}${o.n ? `<span class="num">${o.n}</span>` : ''}</button>`;
const slot = l => isFull() ? '' : `<span class="slot${at === l ? ' at' : ''}"></span>`;
function row(l) {
  return l.map(b => {
    const s = sel === b.id, x = s ? `<button type="button" class="x" aria-label="${L('Take this block away', 'Haal hierdie blok weg')}">${ICON.x}</button>` : '';
    return b.b ? `<div class="rep" data-id="${b.id}"><div class="item${s ? ' sel' : ''}">${blk('R', { n: b.n })}${x}</div><div class="list" data-list="${b.id}">${row(b.b)}${slot(b.b)}</div></div>`
      : `<div class="item${s ? ' sel' : ''}" data-id="${b.id}">${blk(b.t)}${x}</div>`;
  }).join('');
}
function draw() {
  const full = isFull(), t = building ? '' : [...lv.tray].map(k => blk(k)).join('');
  strip.innerHTML = row(prog) + slot(prog);
  if (building) drawTools(); else { tray.innerHTML = t; tray.style.setProperty('--n', lv.tray.length); $$('.blk', tray).forEach(b => b.classList.toggle('no', full)); }
  $('#pegs').innerHTML = lv.max ? Array.from({ length: lv.max }, (_, i) => `<i class="${i < P.count(prog) ? 'in' : ''}"></i>`).join('') : '';
  if (own) { keep.ownProg = text(prog); save(); }
  const a = $('.slot.at'); if (a && strip.scrollHeight > strip.clientHeight) a.scrollIntoView({ block: 'nearest' });
  size();
}
const isFull = () => P.count(prog) >= (lv.max || 14);
function find(id, l = prog) { for (let i = 0; i < l.length; i++) { if (l[i].id === id) return { l, i, b: l[i] }; if (l[i].b) { const r = find(id, l[i].b); if (r) return r; } } return null; }
function changed() { if (S && (S.x !== undefined) && dirty) { reset(); dirty = false; } }
let dirty = false; // the robot has moved since the start
function add(t, l = at, before = null) {
  if (isFull()) { SOUND.hmm(); const p = $('#pegs'); p.classList.remove('full'); void p.offsetWidth; p.classList.add('full'); return; }
  if (t === 'R' && l !== prog) l = prog;
  const b = { t, id: ++ids }; if (t === 'R') Object.assign(b, { n: 3, b: [] });
  const i = before ? l.findIndex(x => x.id === before) : -1; l.splice(i < 0 ? l.length : i, 0, b);
  at = b.b || l; sel = null; SOUND.tap(); changed(); draw(); demo();
}
function take(id) { const f = find(id); if (!f) return; f.l.splice(f.i, 1); if (f.b.b && at === f.b.b) at = prog; sel = null; SOUND.tap(); changed(); draw(); demo(); }

strip.addEventListener('click', e => {
  if (dragged) return;
  const item = e.target.closest('[data-id]');
  if (e.target.closest('.x')) return take(+item.dataset.id);
  const b = e.target.closest('.blk');
  if (b) {
    const f = find(+item.dataset.id);
    if (f.b.b && (e.target.closest('.num') || sel === f.b.id)) { f.b.n = f.b.n >= 6 ? 2 : f.b.n + 1; sel = f.b.id; at = f.b.b; changed(); }
    else { sel = sel === f.b.id ? null : f.b.id; if (f.b.b) at = f.b.b; }
    SOUND.tap(); draw(); demo(); const again = strip.querySelector(`[data-id="${f.b.id}"] .blk`); if (again) again.focus({ preventScroll: true }); return;
  }
  const li = e.target.closest('.list'); at = li ? find(+li.dataset.list).b.b : prog; sel = null; draw(); demo();
});
strip.addEventListener('keydown', e => {
  const b = e.target.closest('.blk'); if (!b) return; const id = +b.closest('[data-id]').dataset.id, f = find(id);
  if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); take(id); ($('#strip .blk') || $('#tray .blk')).focus(); }
  const m = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0;
  if (m && f.l[f.i + m]) { e.preventDefault(); f.l.splice(f.i, 1); f.l.splice(f.i + m, 0, f.b); changed(); draw(); strip.querySelector(`[data-id="${id}"] .blk`).focus(); }
});
tray.addEventListener('click', e => { const b = e.target.closest('.blk'), p = e.target.closest('.pick'); if (b && !dragged) add(b.dataset.t); if (p) { tool = p.dataset.p; SOUND.tap(); drawTools(); } });
$('#rub').addEventListener('click', () => { const l = at.length ? at : prog, b = l[l.length - 1]; if (b) take(b.id); });

/* Dragging: from the tray into the row, along the row, or out of the row to take a block away */
let dragged = false;
document.addEventListener('pointerdown', e => {
  const b = e.target.closest('.blk'); if (!b || run || e.button) return;
  const home = b.closest('#strip') ? +b.closest('[data-id]').dataset.id : 0, t = b.dataset.t, x0 = e.clientX, y0 = e.clientY; let ghost = null, spot = null, mark = null; dragged = false;
  const whole = home && t === 'R' ? b.closest('.rep') : b;
  const move = m => {
    if (m.pointerId !== e.pointerId) return;
    if (!ghost) { if (Math.hypot(m.clientX - x0, m.clientY - y0) < 9) return; dragged = true; hand(null); ghost = document.createElement('div'); ghost.className = 'ghost'; ghost.append(whole.cloneNode(true)); body.append(ghost); if (home) whole.classList.add('lift'); mark = document.createElement('span'); mark.className = 'drop'; }
    ghost.style.left = m.clientX + 'px'; ghost.style.top = m.clientY + 'px';
    spot = where(m.clientX, m.clientY, t, home);
    if (!spot) mark.remove(); else { const box = spot.l === prog ? strip : strip.querySelector(`[data-list="${spot.of}"]`); const ref = spot.before ? strip.querySelector(`[data-id="${spot.before}"]`) : [...box.children].find(c => c.classList.contains('slot')); if (mark.nextSibling !== ref) box.insertBefore(mark, ref); }
  };
  const up = m => {
    if (m.pointerId !== e.pointerId) return;
    removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
    if (!ghost) return;
    ghost.remove(); mark.remove(); whole.classList.remove('lift'); setTimeout(() => { dragged = false; }, 0);
    if (m.type === 'pointercancel') return;
    if (!home) { if (spot) add(t, spot.l, spot.before); return; }
    if (!spot) return take(home);
    if (spot.before === home) return;
    const f = find(home); f.l.splice(f.i, 1); const i = spot.before ? spot.l.findIndex(x => x.id === spot.before) : -1; spot.l.splice(i < 0 ? spot.l.length : i, 0, f.b);
    sel = null; SOUND.tap(); changed(); draw(); demo();
  };
  addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
});
// the gap in the row that is nearest to the finger
function where(x, y, t, home) {
  const r = strip.getBoundingClientRect(); if (x < r.left - 20 || x > r.right + 20 || y < r.top - 34 || y > r.bottom + 26) return null;
  let best = null; const see = (l, of, before, gx, gy) => { const d = Math.abs(gx - x) + Math.abs(gy - y) * 2.5; if (!best || d < best.d) best = { d, l, of, before }; };
  const go = (l, of, box) => {
    l.forEach((b, i) => {
      const e = strip.querySelector(`[data-id="${b.id}"]`), q = e.getBoundingClientRect(); see(l, of, b.id, q.left, q.top + q.height / 2);
      if (i === l.length - 1) see(l, of, null, q.right, q.top + q.height / 2);
      if (b.b && t !== 'R' && b.id !== home) go(b.b, b.id, e.querySelector('.list'));
    });
    if (!l.length) { const q = box.getBoundingClientRect(); see(l, of, null, q.left + 30, q.top + q.height / 2); }
  };
  go(prog, 0, strip); return best;
}

/* ── Driving ── */
const pace = () => fast ? 260 : 650;
function stop() { if (run) { run.off = true; run = null; } body.classList.remove('busy'); goLook(); $$('.on,.oops', strip).forEach(e => e.classList.remove('on', 'oops')); }
function goLook() { const g = $('#go'); g.classList.toggle('stop', !!run); g.innerHTML = run ? ICON.stop : ICON.play; g.setAttribute('aria-label', run ? L('Stop', 'Stop') : L('Go', 'Ry')); }
async function go() {
  if (run) { stop(); reset(); dirty = false; return; }
  hand(null); $('#say').hidden = true; sel = null; at = prog; draw(); reset(); dirty = true;
  if (!prog.length) { SOUND.hmm(); look('think'); hint(); return; }
  const me = run = { off: false }; body.classList.add('busy'); goLook(); document.documentElement.style.setProperty('--st', pace() / 1000 + 's');
  await wait(260);
  const end = await drive(prog, me); if (me.off) return;
  const first = end === 'won' && !own && !keep.done.includes(lv.id);
  if (end === 'won' && !own) { look('love'); SOUND.win(); ang += 4; place(); if (first) { keep.done.push(lv.id); save(); } track(); await wait(still ? 200 : pace() + 350); if (!me.off) { stop(); cheer(); } return; }
  if (end === 'won') { look('love'); SOUND.win(); } else if (end !== 'bump') { if (Object.keys(S.things).length + Object.keys(S.asleep).length) { look('think'); SOUND.hmm(); $$('.thing:not(.got):not(.up)', mat).concat($$('.goal:not(.ok)')).forEach(nod); } }
  if (own) track();
  if (end !== 'bump') stop(); else { await wait(900); if (!me.off) { run = null; body.classList.remove('busy'); goLook(); } } // the block that bumped stays marked
}
async function drive(l, me) {
  for (const b of l) {
    if (me.off) return 'off';
    const e = strip.querySelector(`[data-id="${b.id}"]`); e.classList.add('on'); e.scrollIntoView({ block: 'nearest' });
    if (b.b) {
      const num = e.querySelector('.num'); await wait(pace() * .4);
      for (let i = b.n; i > 0 && b.b.length; i--) { num.textContent = i; const r = await drive(b.b, me); if (r) return r; }
      num.textContent = b.n; e.classList.remove('on'); continue;
    }
    const r = P.step(S, b.t); if (SOUND[b.t]) SOUND[b.t]();
    if (b.t === 'l') ang--; if (b.t === 'r') ang++; if (b.t === 'd') ang += 4;
    if (r.bump) {
      place(r.bump[0] * .28, r.bump[1] * .28); await wait(pace() * .45); if (me.off) return 'off'; SOUND.bump(); look('sad'); bumped((S.x + r.bump[0]) + ',' + (S.y + r.bump[1])); place(); $('#bot').classList.add('ouch');
      $$('.on', strip).forEach(x => x.classList.remove('on')); e.classList.add('oops'); return 'bump';
    }
    place();
    if (b.t === 's') { const s = document.createElement('div'); s.className = 'notes'; s.style.cssText = `--x:${S.x};--y:${S.y}`; s.innerHTML = ICON.s.repeat(3); mat.append(s); setTimeout(() => s.remove(), 1200); }
    await wait(pace() * (r.got ? .75 : 1)); if (me.off) return 'off';
    if (r.got) { SOUND.got(); mat.querySelector(`.thing[data-k="${r.got}"]`).classList.add('got'); tick(r.got); await wait(pace() * .4); }
    if (r.woke) { SOUND.got(); tick(r.woke); const t = mat.querySelector(`.thing[data-k="${r.woke}"]`); t.classList.remove('zz'); t.classList.add('up'); t.querySelector('.z').remove(); await wait(pace() * .6); }
    if (me.off) return 'off'; e.classList.remove('on');
    if ((r.got || r.woke) && P.won(S) && !own) return 'won';
  }
  return l === prog ? (own && P.won(S) ? 'won' : 'end') : null;
}
function track() { const T = window.MagicLabProgress; if (T && T.track) T.track('spike-spellcaster', 'code_run', { metadata: { mission: own ? 'own-mat' : 'picture-' + (lv.id + 1), mode: 'pictures' } }); }
$('#go').addEventListener('click', go);

function cheer() {
  const w = $('#win'), s = P.setUp(lv), c = ['#ffd23f', '#2b74d6', '#e8761a', '#8a45c4', '#d9386f', '#22a652'], last = n === P.LEVELS.length - 1;
  w.innerHTML = `<div class="card">${Array.from({ length: 26 }, (_, i) => `<i class="bit" style="background:${c[i % 6]};--dx:${Math.cos(i * .97) * (150 + i * 11)}px;--dy:${Math.sin(i * .97) * (110 + i * 9)}px"></i>`).join('')}
    <div class="pics">${[...new Set([...Object.values(s.things), ...Object.values(s.asleep)])].map(pic).join('')}</div><button type="button" class="again" aria-label="${L('Do it again', 'Doen dit weer')}">${ICON.again}</button>
    <button type="button" class="next" aria-label="${last ? L('All the puzzles', 'Al die raaisels') : L('Next puzzle', 'Volgende raaisel')}">${last ? ICON.map : ICON.next}</button></div>`;
  w.hidden = false; $('.next', w).focus({ preventScroll: true });
}
$('#win').addEventListener('click', e => { if (e.target.closest('.next')) { if (n === P.LEVELS.length - 1) { $('#win').hidden = true; showMap(); } else open(n + 1); } else if (e.target.closest('.again')) { $('#win').hidden = true; reset(); dirty = false; $('#go').focus({ preventScroll: true }); } });

/* ── The hand that shows what to tap ── */
let handEl = null, handOn = null, handT = 0, demoT = 0;
function hand(q, ms) {
  clearTimeout(handT); clearTimeout(demoT); if (handEl) handEl.remove(); handEl = handOn = null;
  const e = q && (typeof q === 'string' ? $(q) : q); if (!e) return;
  handEl = document.createElement('div'); handEl.className = 'hand'; handEl.innerHTML = ICON.hand; handOn = e; body.append(handEl); aim();
  if (ms) handT = setTimeout(() => hand(null), ms);
}
function aim() { if (!handOn || !handOn.isConnected) return; const r = handOn.getBoundingClientRect(); handEl.style.left = r.left + r.width / 2 + 'px'; const low = r.top + r.height * .55 + 80 > innerHeight; handEl.classList.toggle('low', low); handEl.style.top = r.top + r.height * (low ? .3 : .55) + 'px'; }
// the next thing to do: compares the row with the answer, block by block
function nextStep(l = prog, want = P.parse(lv.sol)) {
  for (let i = 0; i < Math.max(l.length, want.length); i++) {
    const b = l[i], w = want[i], q = b && `#strip [data-id="${b.id}"]`;
    if (!w || (b && b.t !== w.t)) return sel === b.id ? `${q} .x` : `${q} .blk`;
    if (!b) return at === l ? `#tray [data-t="${w.t}"]` : l === prog ? '#strip>.slot' : `#strip [data-list="${prog.find(x => x.b === l).id}"] .slot`;
    if (w.b) { const r = nextStep(b.b, w.b); if (r) return r; if (b.n !== w.n) return `${q} .num`; }
  }
  return l === prog ? '#go' : null;
}
// when the row is full a wrong block has to go before the next one fits: the last block of the row
function clue() { const q = nextStep(); if (!isFull() || !/^#tray|slot/.test(q)) return q; const l = prog[prog.length - 1], e = `#strip [data-id="${l.id}"]`; return sel === l.id ? e + ' .x' : e + ' .blk'; }
function hint() { if (run || building) return; hand(own ? (prog.length ? '#go' : '#tray .blk') : clue(), 4500); }
function demo() { hand(null); if (!own && lv.demo && !keep.done.includes(lv.id)) demoT = setTimeout(() => { if (!run && $('#map').hidden && $('#win').hidden) hand(clue()); }, 1400); }
$('#bHint').addEventListener('click', hint);

/* ── All the puzzles ── */
function showMap() {
  stop(); hand(null); const m = $('#map'); let i = 0;
  m.innerHTML = P.WORLDS.map(w => `<div class="w ${w.id}">${w.levels.map(l => { const k = i++; return `<button type="button" class="lv${keep.done.includes(l.id) ? ' done' : ''}${k === n && !own ? ' now' : ''}" data-i="${k}" aria-label="${L('Puzzle', 'Raaisel')} ${k + 1}${keep.done.includes(l.id) ? L(', done', ', klaar') : ''}">${pic(l.pic || l.a || l.x)}<b>${k + 1}</b></button>`; }).join('')}</div>`).join('')
    + `<button type="button" class="own" data-i="own" aria-label="${L('Build your own mat', 'Bou jou eie mat')}"><span class="blank"><i>${ICON.plus}</i></span></button>`; // an empty mat with a plus: make a new one
  m.hidden = false; ($('.now', m) || $('.lv', m)).focus({ preventScroll: true }); const c = $('.now', m); if (c) c.scrollIntoView({ block: 'center' });
}
$('#map').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { SOUND.tap(); open(b.dataset.i === 'own' ? 'own' : +b.dataset.i); if (own && !keep.own) build(true); } });
$('#bMap').addEventListener('click', showMap);
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#map').hidden) { $('#map').hidden = true; demo(); } });

/* ── The learner's own mat: choose a thing, then tap a square. The robot tool puts the robot there, and turns it when it is there already. ── */
const TOOLS = ['robot', 'apple', 'protea', 'dog', 'sheep', 'rock', 'tree', 'rub'], LETTER = { apple: 'a', protea: 'b', dog: 'x', sheep: 'y', rock: '#', tree: '%' };
function drawTools() { tray.innerHTML = TOOLS.map(t => `<button type="button" class="pick" data-p="${t}" aria-pressed="${t === tool}" aria-label="${t === 'robot' ? 'Robot' : t === 'rub' ? L('Take away', 'Haal weg') : nm(t)}">${t === 'robot' ? robot('happy') : t === 'rub' ? ICON.rub : pic(t)}</button>`).join(''); }
function build(on) { stop(); building = on; body.classList.toggle('building', on); at = prog; sel = null; reset(); dirty = false; words(); draw(); }
$('#bBuild').addEventListener('click', () => { SOUND.tap(); build(!building); });
mat.addEventListener('click', e => {
  if (!building) return;
  const r = mat.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / r.width * S.cols), y = Math.floor((e.clientY - r.top) / r.height * S.rows); if (x < 0 || y < 0 || x >= S.cols || y >= S.rows) return;
  const m = lv.map.map(q => [...q]), here = m[y][x], bot = '^>v<'; SOUND.tap();
  if (tool === 'robot') { if (bot.includes(here)) m[y][x] = bot[(bot.indexOf(here) + 1) % 4]; else { let was = '>'; m.forEach(q => q.forEach((c, i) => { if (bot.includes(c)) { was = c; q[i] = '.'; } })); m[y][x] = was; } }
  else if (bot.includes(here)) return; else m[y][x] = tool === 'rub' ? '.' : LETTER[tool];
  lv.map = m.map(q => q.join('')); keep.own = { map: lv.map, a: 'apple', b: 'protea', x: 'dog', y: 'sheep' }; Object.assign(lv, keep.own); save(); reset();
});

/* ── The robot's colour: a button with the robot on it, and the same robot in each colour under it ── */
const COLOURS = { turquoise: ['#12b5c9', '#ff8a1f', 'Turquoise', 'Turkoois'], blue: ['#2f6be0', '#ff8a1f', 'Blue', 'Blou'], purple: ['#8747d1', '#ff8a1f', 'Purple', 'Pers'], pink: ['#f268b1', '#ffd23f', 'Pink', 'Pienk'],
  red: ['#e2333a', '#ffd23f', 'Red', 'Rooi'], orange: ['#ff8420', '#2f6be0', 'Orange', 'Oranje'], green: ['#2ca84c', '#ff8a1f', 'Green', 'Groen'], silver: ['#a9b3c1', '#ff8a1f', 'Silver', 'Silwer'] };
const paint = (e, c) => { e.style.setProperty('--bot', c[0]); e.style.setProperty('--nose', c[1]); };
function colour() { paint(document.documentElement, COLOURS[keep.bot] || COLOURS.turquoise); }
function colours(show) {
  const box = $('#colours'), b = $('#bBot'); box.hidden = !show; b.setAttribute('aria-expanded', !!show); if (!show) return; hand(null); $('#say').hidden = true;
  box.innerHTML = Object.entries(COLOURS).map(([k, c]) => `<button type="button" data-c="${k}" aria-pressed="${k === keep.bot}" aria-label="${c[af ? 3 : 2]}" style="--bot:${c[0]};--nose:${c[1]}">${robot('happy')}</button>`).join('');
  const r = b.getBoundingClientRect(); box.style.top = r.bottom + 8 + 'px'; box.style.left = Math.max(8, Math.min(r.left + r.width / 2 - box.offsetWidth / 2, innerWidth - box.offsetWidth - 8)) + 'px';
}
$('#bBot').addEventListener('click', () => { SOUND.tap(); colours($('#colours').hidden); if (!$('#colours').hidden) $('#colours [aria-pressed=true]').focus({ preventScroll: true }); });
$('#colours').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; keep.bot = b.dataset.c; save(); colour(); SOUND.s(); colours(false); $('#bBot').focus({ preventScroll: true }); });
document.addEventListener('pointerdown', e => { if (!$('#colours').hidden && !e.target.closest('#colours,#bBot')) colours(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#colours').hidden) { colours(false); $('#bBot').focus(); } });
addEventListener('resize', () => colours(false));

/* ── The buttons at the top ── */
function words() {
  document.documentElement.lang = af ? 'af' : 'en';
  const set = (q, html, name) => { const b = $(q); b.innerHTML = html; b.setAttribute('aria-label', name); b.title = name; };
  set('#bBack', ICON.back, L('Back to SPIKE', 'Terug na SPIKE')); set('#bMap', ICON.map + (own ? '' : `<span>${n + 1}</span>`), L('All the puzzles', 'Al die raaisels'));
  set('#bHint', ICON.hand, L('Show me what to do', 'Wys my wat om te doen')); set('#bSay', ICON.say, L('Say the task', 'Sê die taak'));
  set('#bFast', pic(fast ? 'rabbit' : 'tortoise'), fast ? L('Fast. Tap for slow', 'Vinnig. Tik vir stadig') : L('Slow. Tap for fast', 'Stadig. Tik vir vinnig'));
  set('#bBot', robot('happy'), L('Choose the colour of the robot', 'Kies die robot se kleur'));
  set('#bLang', af ? 'AF' : 'EN', af ? 'Afrikaans. Switch to English' : 'English. Skakel oor na Afrikaans'); set('#rub', ICON.rub, L('Rub out the last block', 'Vee die laaste blok uit'));
  const b = $('#bBuild'); b.hidden = !own; b.setAttribute('aria-pressed', building); set('#bBuild', building ? ICON.blocks : pic('spade'), building ? L('Back to the blocks', 'Terug na die blokke') : L('Build the mat', 'Bou die mat')); goLook();
}
$('#bSay').addEventListener('click', speak);
$('#say').addEventListener('click', () => { $('#say').hidden = true; });
$('#bFast').addEventListener('click', () => { fast = !fast; SOUND.tap(); words(); });
$('#bLang').addEventListener('click', () => { af = !af; if (window.MLLang && MLLang.setLang) MLLang.setLang(af ? 'af' : 'en'); $('#say').hidden = true; colours(false); words(); draw(); mat.setAttribute('aria-label', task()); if (!run) reset(); });
new ResizeObserver(() => { size(); aim(); }).observe($('#room'));
if (window.speechSynthesis) speechSynthesis.getVoices(); // some browsers only load the voices after the first question
colour();
window.PictureRobot = { open, get state() { return { n, own, prog: text(prog), done: keep.done.slice(), running: !!run, next: own ? null : clue() }; } };
open(Math.max(0, P.LEVELS.findIndex(l => l.id === keep.last)));
})();
