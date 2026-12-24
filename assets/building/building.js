/* The Magic Lab — building.html. Every window opens its lesson; the light stays on once the lesson's questions are answered (see data.js).
   Someone who isn't a learner sees every window lit. */
(function () {
'use strict';
const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)], R = window.MLRooms, esc = t => t.replace(/&(?!\w+;)/g, '&amp;');
const W = {
  en: { grade: 'Grade', other: 'Afrikaans', tools: 'All tools', maths: 'Maths', notebook: 'Notebook', cards: 'Flashcards', tests: 'Tests', signin: 'Sign in', h: g => `My Grade ${g} science building`, h0: g => `The Grade ${g} science building`, title: 'science building', time: ['Sky: now', 'Sky: sunrise', 'Sky: midday', 'Sky: sunset', 'Sky: night'],
    count: (n, a) => n ? `${n} of ${a} rooms lit.` : 'Answer the questions in a lesson to light its room.', all: n => `${n} lessons, each with its own room.`, of: (n, a) => `${n} of ${a} lit`, next: 'Next room', on: 'Carry on', first: 'Start here', full: 'Every room is lit!', hw: n => `Homework (${n})`, state: { '': 'dark', half: 'started', lit: 'lit' } },
  af: { grade: 'Graad', other: 'English', tools: 'Alle hulpmiddels', maths: 'Wiskunde', notebook: 'Notaboek', cards: 'Flitskaarte', tests: 'Toetse', signin: 'Meld aan', h: g => `My Graad ${g}-wetenskapgebou`, h0: g => `Die Graad ${g}-wetenskapgebou`, title: 'wetenskapgebou', time: ['Lug: nou', 'Lug: sonop', 'Lug: middag', 'Lug: sononder', 'Lug: nag'],
    count: (n, a) => n ? `${n} van ${a} kamers verlig.` : 'Beantwoord die vrae in ’n les om sy kamer te verlig.', all: n => `${n} lesse, elkeen met sy eie kamer.`, of: (n, a) => `${n} van ${a} verlig`, next: 'Volgende kamer', on: 'Gaan voort', first: 'Begin hier', full: 'Elke kamer is verlig!', hw: n => `Huiswerk (${n})`, state: { '': 'donker', half: 'begin', lit: 'verlig' } }
};
const LOOK = { 'life/fertilisation-seeds': .95, 'earth/seasons': .1, 'energy/heat-transfer': .4, 'matter/chemical-bonding': 1, 'life/reproduction-plants': .95, 'earth/stored-solar-energy': .9, 'energy/static-electricity': 1, 'matter/chemical-reactions': .5, 'earth/history-of-astronomy': .95, 'life/animal-diversity': .7, 'energy/energy-forms': .2, 'earth/tides': 0, 'energy/magnetism': .1, 'life/plant-diversity': .95, 'earth/beyond-solar-system': .7, 'matter/acids-bases-neutrals': .1, 'earth/earth-as-a-system': .1, 'energy/national-electricity-supply': .77, 'earth/life-cycle-of-stars': .5 }; // the most telling moment of an exhibit
const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const url = new URLSearchParams(location.search), mid = g => ML_ROOMS[g] ? +g : 0;
let lang = url.get('lang') === 'af' || (!url.get('lang') && get('ml_lang') === 'af') ? 'af' : 'en', G = mid(url.get('g')) || mid(window.MLGrade && MLGrade.get()) || 7, role = '', when = 0;

function draw() {
  const w = W[lang], af = lang === 'af' ? 1 : 0, d = R.read(), all = ML_ROOMS[G].flat();
  const at = new Map(all.map(x => [x, R.done(G, x[0], d) ? 'lit' : ((d[`ss:${G}:${x[0]}`] || {}).seen || []).length ? 'half' : '']));
  const own = role === 'student' || (!role && [...at.values()].some(Boolean)), lit = l => l.filter(x => at.get(x) === 'lit').length;
  document.documentElement.lang = af ? 'af' : 'en-ZA'; document.title = `${w.grade} ${G} ${w.title} | The Magic Lab`;
  $$('[data-w]').forEach(e => { e.textContent = w[e.dataset.w]; }); $('#lg').lang = af ? 'en' : 'af'; $('.gr').setAttribute('aria-label', w.grade); $('#tm').textContent = w.time[when];
  $$('.gr button').forEach(b => { b.setAttribute('aria-pressed', b.dataset.g == G); b.setAttribute('aria-label', w.grade + ' ' + b.dataset.g); });
  const s = $('.top button.ml-auth-btn'); if (s && !s.querySelector('.ml-user-chip')) s.textContent = w.signin;
  $('.maths').href = `/math-magician/gr${G}/index.html`;
  $('h1').textContent = own ? w.h(G) : w.h0(G);
  $('.n').textContent = !own ? w.all(all.length) : lit(all) === all.length ? w.full : w.count(lit(all), all.length);
  const go = $('.go'), half = own && all.find(x => at.get(x) === 'half'), n = half || (own ? all.find(x => !at.get(x)) : all[0]); go.hidden = !n;
  if (n) { go.href = R.href(G, n[0], af); go.innerHTML = `${half ? w.on : own && lit(all) ? w.next : w.first}<b>${esc(n[1 + af])}</b>`; }
  // Term 4 is on the top floor, nearest the sky; Term 1 is at ground level.
  $('.floors').innerHTML = R.FLOORS.map((f, i) => { const l = ML_ROOMS[G][i];
    return `<section class="floor ${f.id}" style="order:${4 - i}"><h2>${f.name[af]}<span>${f.term[af]}${own ? '<br>' + w.of(lit(l), l.length) : ''}</span></h2><div class="rooms">${l.map(x => {
      const v = own ? at.get(x) : 'lit', e = R.exhibits[x[0]];
      return `<a class="r ${v}" href="${R.href(G, x[0], af)}"><span class="win"><svg viewBox="0 0 340 300" aria-hidden="true" style="background:${e.bg}">${e.at(LOOK[x[0]] != null ? LOOK[x[0]] : .6)[0]}</svg></span><span class="t">${esc(x[1 + af])}${own ? `<span class="vh">, ${w.state[v]}</span>` : ''}</span></a>`; }).join('')}</div></section>`; }).join('');
}
function sky() {
  const w = $('main').clientWidth, phone = w <= 620, s = R.sky(when, 0, phone ? 98 : 40, w, phone ? 150 : 300), st = document.documentElement.style, c = s.colours, lum = h => [1, 3, 5].reduce((a, i, k) => a + [.2126, .7152, .0722][k] * Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2), 0);
  c.forEach((x, i) => st.setProperty('--s' + (i + 1), x)); st.setProperty('--day', s.day.toFixed(2)); st.setProperty('--ink', lum(c[0]) > .18 ? '#101116' : '#fff');
  $('#sky').innerHTML = s.svg; $('.visitor').src = R.sticker(s.visitor);
}
const address = () => history.replaceState(null, '', '?g=' + G);
$('.gr').onclick = e => { const b = e.target.closest('button'); if (!b) return; G = +b.dataset.g; if (window.MLGrade) MLGrade.set(G); address(); draw(); };
$('#lg').onclick = () => { lang = lang === 'af' ? 'en' : 'af'; try { localStorage.setItem('ml_lang', lang); } catch (e) {} draw(); homework(); };
$('#tm').onclick = () => { when = (when + 1) % 5; $('#tm').textContent = W[lang].time[when]; sky(); };

async function homework() {
  const a = $('.hw'), M = window.MagicLabAssignments; let n = 0;
  if (role === 'student' && M) n = (await M.getMyAssignments().catch(() => [])).filter(x => !x.done).length;
  a.hidden = !n; if (n) a.textContent = W[lang].hw(n > 9 ? '9+' : n);
}
function person() { const M = window.MagicLabAuth, p = M && M.getProfile && M.getProfile(); role = (p && p.role) || ''; if (window.MLResults) MLResults.use('science-sage'); draw(); homework(); }
['magiclab:auth:ready', 'magiclab:auth:change'].forEach(n => document.addEventListener(n, () => setTimeout(person, 0)));
document.addEventListener('magiclab:assignments:ready', homework);
document.addEventListener('ml-rooms', draw);
// The grade on a learner's profile arrives after sign-in; a grade in the address wins.
document.addEventListener('ml-grade', e => { const g = mid(e.detail.grade); if (g && g !== G && !new URLSearchParams(location.search).get('g')) { G = g; draw(); } });
addEventListener('pageshow', e => { if (e.persisted) draw(); }); addEventListener('resize', sky);
draw(); sky(); setInterval(() => when || sky(), 30000);
})();
