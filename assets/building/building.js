/* The Magic Lab — building.html, the Grade 7–9 building, and tech-tower/index.html, the Tech Tower (Technology, Grades 8 and 9). building.html?s=code is the coding wing (Computer Codex) and ?s=ai the AI rooms (AI Oracle, Grades 8 and 9). Every window opens its lesson; the light stays on once the lesson's questions are answered (see data.js).
   Someone who isn't a learner sees every window lit. */
(function () {
'use strict';
const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)], R = window.MLRooms, esc = t => t.replace(/&(?!\w+;)/g, '&amp;');
const W = {
  en: { grade: 'Grade', other: 'Afrikaans', tools: 'All tools', maths: 'Maths', notebook: 'Notebook', cards: 'Flashcards', tests: 'Tests', signin: 'Sign in', science: 'Science', tech: 'Technology', all4: 'All four terms', open: 'Open the Tech Tower', code: 'Coding', allc: n => `All ${n} rooms`, ch: g => `My Grade ${g} coding wing`, ch0: g => `The Grade ${g} coding wing`, call: n => `${n} Coding & Robotics lessons, each with its own room.`, ai: 'How AI works', aih: g => `My Grade ${g} AI rooms`, aih0: g => `The Grade ${g} AI rooms`, aiall: n => `${n} lessons on how AI works and how to use it well, each with its own room.`, inEn: '', back: g => `Grade ${g} building`, h: g => `My Grade ${g} building`, h0: g => `The Grade ${g} building`, title: 'building', th: g => `My Grade ${g} Tech Tower`, th0: g => `The Grade ${g} Tech Tower`, time: ['Sky: now', 'Sky: sunrise', 'Sky: midday', 'Sky: sunset', 'Sky: night'],
    count: (n, a) => n ? `${n} of ${a} rooms lit.` : 'Answer the questions in a lesson to light its room.', all: n => `${n} lessons, each with its own room.`, tall: n => `CAPS Technology: ${n} lessons, each with its own room.`, of: (n, a) => `${n} of ${a} lit`, next: 'Next room', on: 'Carry on', first: 'Start here', full: 'Every room is lit!', hw: n => `Homework (${n})`, state: { '': 'dark', half: 'started', lit: 'lit' } },
  af: { grade: 'Graad', other: 'English', tools: 'Alle hulpmiddels', maths: 'Wiskunde', notebook: 'Notaboek', cards: 'Flitskaarte', tests: 'Toetse', signin: 'Meld aan', science: 'Wetenskap', tech: 'Tegnologie', all4: 'Al vier kwartale', open: 'Maak die Tech Tower oop', code: 'Kodering', allc: n => `Al ${n} kamers`, ch: g => `My Graad ${g}-koderingsvleuel`, ch0: g => `Die Graad ${g}-koderingsvleuel`, call: n => `${n} lesse in Kodering en Robotika, elkeen met sy eie kamer.`, ai: 'Hoe KI werk', aih: g => `My Graad ${g}-KI-kamers`, aih0: g => `Die Graad ${g}-KI-kamers`, aiall: n => `${n} lesse oor hoe KI werk en hoe om dit goed te gebruik, elkeen met sy eie kamer.`, inEn: ' Die lesse self is in Engels.', back: g => `Graad ${g}-gebou`, h: g => `My Graad ${g}-gebou`, h0: g => `Die Graad ${g}-gebou`, title: 'gebou', th: g => `My Graad ${g} Tech Tower`, th0: g => `Die Graad ${g} Tech Tower`, time: ['Lug: nou', 'Lug: sonop', 'Lug: middag', 'Lug: sononder', 'Lug: nag'],
    count: (n, a) => n ? `${n} van ${a} kamers verlig.` : 'Beantwoord die vrae in ’n les om sy kamer te verlig.', all: n => `${n} lesse, elkeen met sy eie kamer.`, tall: n => `KABV-Tegnologie: ${n} lesse, elkeen met sy eie kamer.`, of: (n, a) => `${n} van ${a} verlig`, next: 'Volgende kamer', on: 'Gaan voort', first: 'Begin hier', full: 'Elke kamer is verlig!', hw: n => `Huiswerk (${n})`, state: { '': 'donker', half: 'begin', lit: 'verlig' } }
};
const LOOK = { 'life/fertilisation-seeds': .95, 'earth/seasons': .1, 'energy/heat-transfer': .4, 'matter/chemical-bonding': 1, 'life/reproduction-plants': .95, 'earth/stored-solar-energy': .9, 'energy/static-electricity': 1, 'matter/chemical-reactions': .5, 'earth/history-of-astronomy': .95, 'life/animal-diversity': .7, 'energy/energy-forms': .2, 'earth/tides': 0, 'energy/magnetism': .1, 'life/plant-diversity': .95, 'earth/beyond-solar-system': .7, 'matter/acids-bases-neutrals': .1, 'earth/earth-as-a-system': .1, 'energy/national-electricity-supply': .77, 'earth/life-cycle-of-stars': .5, 'electrical/ohms-law-and-resistors': .8, 'electrical/electronic-components-and-sensors': .9, 'structures/forces-and-materials': .8, 'structures/orthographic-projection': .1 }; // the most telling moment of an exhibit
const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const url = new URLSearchParams(location.search), tower = document.body.classList.contains('tower'), s0 = tower ? '' : url.get('s'), ai = s0 === 'ai', wing = ai || s0 === 'code', mid = g => (tower ? ML_TECH : ai ? ML_AI : ML_ROOMS)[g] ? +g : 0;
let lang = url.get('lang') === 'af' || (!url.get('lang') && get('ml_lang') === 'af') ? 'af' : 'en', G = mid(url.get('g')) || mid(window.MLGrade && MLGrade.get()) || (tower ? mid(get('techTowerGrade')) || 8 : ai ? 8 : 7), role = '', when = 0;

const pic = x => { const e = R.exhibits[x[0]]; return `<span class="win"><svg viewBox="0 0 340 300" aria-hidden="true" style="background:${e.bg}">${e.at(LOOK[x[0]] != null ? LOOK[x[0]] : .6)[0]}</svg></span>`; };
function draw() {
  const w = W[lang], af = lang === 'af' ? 1 : 0, d = R.read(), tech = ML_TECH[G] || [];
  const all = wing ? (ai ? ML_AI : ML_CODE)[G].flat() : [0, 1, 2, 3].flatMap(i => [...(tower ? [] : ML_ROOMS[G][i]), ...(tech[i] || [])]), code = ML_CODE[G].flat(), think = (ML_AI[G] || []).flat(), at = new Map([...all, ...(tower || wing ? [] : [...code, ...think])].map(x => [x, R.state(G, x, d)])); // term by term, so the next room is this term's
  if (tower) try { localStorage.setItem('techTowerGrade', G); } catch (e) {}
  const own = role === 'student' || (!role && [...at.values()].some(Boolean)), lit = l => l.filter(x => at.get(x) === 'lit').length;
  document.documentElement.lang = af ? 'af' : 'en-ZA'; document.title = tower ? `The Tech Tower: ${w.grade} ${G} ${w.tech} | The Magic Lab` : `${w.grade} ${G} ${ai ? w.ai : wing ? w.code.toLowerCase() : w.title} | The Magic Lab`;
  $$('[data-w]').forEach(e => { e.textContent = w[e.dataset.w]; }); $('#lg').lang = af ? 'en' : 'af'; $('.gr').setAttribute('aria-label', w.grade); $('#tm').textContent = w.time[when];
  $$('.gr button').forEach(b => { b.hidden = ai && b.dataset.g < 8; b.setAttribute('aria-pressed', b.dataset.g == G); b.setAttribute('aria-label', w.grade + ' ' + b.dataset.g); });
  const s = $('.top button.ml-auth-btn'); if (s && !s.querySelector('.ml-user-chip')) s.textContent = w.signin;
  $('.maths').href = `/math-magician/gr${G}/index.html`;
  const sc = $('.sci'); if (sc) sc.href = `/building.html?g=${G}`;
  const bk = $('.bk'); if (bk) { bk.hidden = !wing; bk.textContent = w.back(G); bk.href = '/building.html?g=' + G; }
  $('h1').textContent = wing ? (ai ? (own ? w.aih : w.aih0) : own ? w.ch : w.ch0)(G) : tower ? (own ? w.th(G) : w.th0(G)) : own ? w.h(G) : w.h0(G);
  $('.n').textContent = (!own ? (ai ? w.aiall : wing ? w.call : tower ? w.tall : w.all)(at.size) : lit([...at.keys()]) === at.size ? w.full : w.count(lit([...at.keys()]), at.size)) + (wing ? w.inEn : '');
  const go = $('.go'), half = own && [...at.keys()].find(x => at.get(x) === 'half'), n = half || (own ? all.find(x => !at.get(x)) : all[0]); go.hidden = !n;
  if (n) { go.href = R.href(G, n[0], af, n[3]); go.innerHTML = `${half ? w.on : own && lit(all) ? w.next : w.first}<b>${esc(n[1 + af])}</b>`; }
  const state = x => own ? at.get(x) : 'lit', say = x => own ? `<span class="vh">, ${w.state[at.get(x)]}</span>` : '';
  if (tower) return rooms(tech, state, say, own, lit, w, af);
  const room = x => `<a class="r ${state(x)}" href="${R.href(G, x[0], af, x[3])}">${pic(x)}<span class="t">${esc(x[1 + af])}${say(x)}</span></a>`;
  const floor = (id, order, name, sub, l, whole = l) => `<section class="floor ${id}" style="order:${order}"><h2>${name}<span>${sub}${own ? '<br>' + w.of(lit(whole), whole.length) : ''}</span></h2><div class="rooms">${l.map(room).join('')}</div></section>`;
  document.body.classList.toggle('wing', wing);
  if (wing) { $('.floors').innerHTML = (ai ? ML_AI_FLOORS : ML_CODE_FLOORS[G]).map((f, i) => floor(f[0], i, f[1 + af], f[3 + af], (ai ? ML_AI : ML_CODE)[G][i])).join(''); return; }
  const six = l => { const i = own ? Math.max(0, l.findIndex(x => at.get(x) !== 'lit')) : 0, a = Math.max(0, Math.min(i - 2, l.length - 6)); return l.slice(a, a + 6); }; // six rooms of a wing, around the next one
  // Term 4 is on the top floor, nearest the sky; Term 1 is above the Technology workshop, which is at ground level.
  $('.floors').innerHTML = R.FLOORS.map((f, i) => floor(f.id, 4 - i, f.name[af], f.term[af], ML_ROOMS[G][i])).join('') + (tech.length ? floor('tech', 5, `<a href="/tech-tower/index.html?g=${G}" title="${w.open}">${w.tech}</a>`, w.all4, tech.flat()) : '') +
    floor('code', 6, `<a href="/building.html?g=${G}&s=code">${w.code}</a>`, w.allc(code.length), six(code), code) +
    (think.length ? floor('ai', 7, `<a href="/building.html?g=${G}&s=ai">${w.ai}</a>`, w.allc(think.length), six(think), think) : '');
}
/* The Tech Tower's lessons are links in the page itself; each gets its window, its light and its name in this language. */
function rooms(tech, state, say, own, lit, w, af) {
  [8, 9].forEach(g => { $('#gradeSection' + g).hidden = g !== G; });
  $$('[data-af]').forEach(e => { if (!e.dataset.en) e.dataset.en = e.textContent; if (!e.matches('a')) e.textContent = af ? e.dataset.af : e.dataset.en; });
  tech.forEach((l, i) => { const f = $(`#grade${G}-${l[0][0].split('/')[0]} h2 span`); f.textContent = R.FLOORS[i].term[af] + (own ? `: ${w.of(lit(l), l.length)}` : '');
    l.forEach(x => { const a = $(`#gradeSection${G} a.strand-topic[href^="gr${G}/${x[0]}."]`), h = `gr${G}/${x[0]}.html`; a.dataset.enHref = h; a.setAttribute('href', af ? h.replace('.html', '.af.html') : h); a.className = 'strand-topic r ' + state(x); a.innerHTML = `${pic(x)}<span class="t">${af ? esc(a.dataset.af) : esc(a.dataset.en)}${say(x)}</span>`; }); });
  document.dispatchEvent(new CustomEvent('ml-rooms-drawn'));
}
function sky() {
  const w = $('main').clientWidth, phone = w <= 620, s = R.sky(when, 0, phone ? 98 : 40, w, phone ? 150 : 300), st = document.documentElement.style, c = s.colours, lum = h => [1, 3, 5].reduce((a, i, k) => a + [.2126, .7152, .0722][k] * Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2), 0);
  c.forEach((x, i) => st.setProperty('--s' + (i + 1), x)); st.setProperty('--day', s.day.toFixed(2)); st.setProperty('--ink', lum(c[0]) > .18 ? '#101116' : '#fff');
  $('#sky').innerHTML = s.svg; $('.visitor').src = R.sticker(s.visitor);
}
const address = () => history.replaceState(null, '', '?g=' + G + (wing ? '&s=' + s0 : ''));
$('.gr').onclick = e => { const b = e.target.closest('button'); if (!b) return; G = +b.dataset.g; if (window.MLGrade) MLGrade.set(G); address(); draw(); };
$('#lg').onclick = () => { lang = lang === 'af' ? 'en' : 'af'; try { localStorage.setItem('ml_lang', lang); } catch (e) {} draw(); homework(); };
$('#tm').onclick = () => { when = (when + 1) % 5; $('#tm').textContent = W[lang].time[when]; sky(); };

async function homework() {
  const a = $('.hw'), M = window.MagicLabAssignments; let n = 0;
  if (role === 'student' && M) n = (await M.getMyAssignments().catch(() => [])).filter(x => !x.done).length;
  a.hidden = !n; if (n) a.textContent = W[lang].hw(n > 9 ? '9+' : n);
}
function person() { const M = window.MagicLabAuth, p = M && M.getProfile && M.getProfile(); role = (p && p.role) || ''; if (window.MLResults) { if (!tower) { MLResults.use('science-sage'); MLResults.use('computer-codex'); } MLResults.use('tech-tower'); } draw(); homework(); }
['magiclab:auth:ready', 'magiclab:auth:change'].forEach(n => document.addEventListener(n, () => setTimeout(person, 0)));
document.addEventListener('magiclab:assignments:ready', homework);
document.addEventListener('ml-rooms', draw);
// The grade on a learner's profile arrives after sign-in; a grade in the address wins.
document.addEventListener('ml-grade', e => { const g = mid(e.detail.grade); if (g && g !== G && !new URLSearchParams(location.search).get('g')) { G = g; draw(); } });
addEventListener('pageshow', e => { if (e.persisted) draw(); }); addEventListener('resize', sky);
draw(); sky(); setInterval(() => when || sky(), 30000);
})();
