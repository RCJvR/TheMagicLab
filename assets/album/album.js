/* The Magic Lab — album.html. Every sticker opens its lesson. Practice wins it: see data.js.
   Someone who isn't a learner sees the album full, as it looks at the end of the year. */
(function () {
'use strict';
const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)], A = window.MLAlbum, esc = t => t.replace(/&/g, '&amp;');
const W = {
  en: { grade: 'Grade', other: 'Afrikaans', tools: 'All tools', maths: 'Maths', notebook: 'Notebook', cards: 'Flashcards', tests: 'Tests', signin: 'Sign in', h: g => `My Grade ${g} science album`, h0: g => `The Grade ${g} science album`, title: 'science album',
    count: (n, a, s) => `${n} of ${a} stickers${s ? `, ${s} shiny` : ''}.`, all: n => `${n} lessons, and a sticker to win in each one.`, of: (n, a) => `${n} of ${a}`, next: 'Next sticker', first: 'Start here', full: 'Your album is full!', shine: 'Make this one shiny', hw: n => `Homework (${n})`,
    state: { no: 'not earned yet', yes: 'earned', shiny: 'shiny' } },
  af: { grade: 'Graad', other: 'English', tools: 'Alle hulpmiddels', maths: 'Wiskunde', notebook: 'Notaboek', cards: 'Flitskaarte', tests: 'Toetse', signin: 'Meld aan', h: g => `My Graad ${g}-wetenskapalbum`, h0: g => `Die Graad ${g}-wetenskapalbum`, title: 'wetenskapalbum',
    count: (n, a, s) => `${n} van ${a} plakkers${s ? `, ${s} blink` : ''}.`, all: n => `${n} lesse, en ’n plakker om in elkeen te wen.`, of: (n, a) => `${n} van ${a}`, next: 'Volgende plakker', first: 'Begin hier', full: 'Jou album is vol!', shine: 'Laat hierdie een blink', hw: n => `Huiswerk (${n})`,
    state: { no: 'nog nie verdien nie', yes: 'verdien', shiny: 'blink' } }
};
const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const url = new URLSearchParams(location.search), junior = g => ML_ALBUM[g] ? +g : 0;
let lang = url.get('lang') === 'af' || (!url.get('lang') && get('ml_lang') === 'af') ? 'af' : 'en', G = junior(url.get('g')) || junior(window.MLGrade && MLGrade.get()) || 4, role = '';

function draw() {
  const w = W[lang], af = lang === 'af' ? 1 : 0, d = A.read(), all = ML_ALBUM[G].flat();
  const at = new Map(all.map(x => { const e = d[`ss:${G}:${x[0]}`] || {}, best = A.best(G, x[0], d); return [x, { s: A.state(best), f: Math.min(.92, (e.seen || []).length / 9) }]; })); // a lesson has about nine parts
  const own = role === 'student' || (!role && [...at.values()].some(v => v.f || v.s !== 'no')), won = l => l.filter(x => at.get(x).s !== 'no').length;
  document.documentElement.lang = af ? 'af' : 'en-ZA'; document.title = `${w.grade} ${G} ${w.title} | The Magic Lab`;
  $$('[data-w]').forEach(e => { e.textContent = w[e.dataset.w]; }); $('#lg').lang = af ? 'en' : 'af'; $('.gr').setAttribute('aria-label', w.grade);
  $$('.gr button').forEach(b => { b.setAttribute('aria-pressed', b.dataset.g == G); b.setAttribute('aria-label', w.grade + ' ' + b.dataset.g); });
  const s = $('.top button.ml-auth-btn'); if (s && !s.querySelector('.ml-user-chip')) s.textContent = w.signin;
  $('.maths').href = `/math-magician/gr${G}/index.html`;
  $('h1').textContent = own ? w.h(G) : w.h0(G);
  $('.n').textContent = own ? w.count(won(all), all.length, all.filter(x => at.get(x).s === 'shiny').length) : w.all(all.length);
  // The next one to win; with a full album, the first that isn't shiny yet.
  const go = $('.go'), left = own ? all.find(x => at.get(x).s === 'no') : all[0], n = left || all.find(x => at.get(x).s !== 'shiny'); go.hidden = !n; go.classList.toggle('pic', !own || !left);
  if (n) { go.href = A.href(G, n[0], af); go.innerHTML = `<img src="${A.sticker(n[2])}" alt=""><span>${!own ? w.first : left ? w.next : w.shine}<b>${esc(n[3 + af])}</b></span>`; }
  $('.book').innerHTML = A.PAGES.map((p, i) => { const l = A.list(G, i);
    return `<section class="page ${p.id}"><svg class="art" viewBox="0 330 600 310" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${A.SCENES[p.id]}</svg><h2>${p.name[af]}<span>${own ? w.of(won(l), l.length) : p.term[af]}</span></h2><div class="st">${l.map((x, k) => {
      const v = own ? at.get(x) : { s: 'yes', f: 1 }, img = A.sticker(x[2]);
      return `<a class="s ${v.s === 'no' ? '' : 'won'} ${v.s}" href="${A.href(G, x[0], af)}" style="--r:${x[1] * 47 % 13 - 6}deg;--k:${k};--f:${v.f.toFixed(2)}"><span class="pic"><img class="sh" src="${img}" alt=""><img class="co" src="${img}" alt=""><i style="--m:url(${img})"></i></span><span class="t">${esc(x[3 + af])}${own ? `<span class="vh">, ${w.state[v.s]}</span>` : ''}</span></a>`; }).join('')}</div></section>`; }).join('');
}
const address = () => history.replaceState(null, '', '?g=' + G);
$('.gr').onclick = e => { const b = e.target.closest('button'); if (!b) return; G = +b.dataset.g; if (window.MLGrade) MLGrade.set(G); address(); draw(); };
$('#lg').onclick = () => { lang = lang === 'af' ? 'en' : 'af'; try { localStorage.setItem('ml_lang', lang); } catch (e) {} draw(); homework(); };

async function homework() {
  const a = $('.hw'), M = window.MagicLabAssignments; let n = 0;
  if (role === 'student' && M) n = (await M.getMyAssignments().catch(() => [])).filter(x => !x.done).length;
  a.hidden = !n; if (n) a.textContent = W[lang].hw(n > 9 ? '9+' : n);
}
function person() { const M = window.MagicLabAuth, p = M && M.getProfile && M.getProfile(); role = (p && p.role) || ''; if (window.MLResults) MLResults.use('science-sage'); draw(); homework(); }
['magiclab:auth:ready', 'magiclab:auth:change'].forEach(n => document.addEventListener(n, () => setTimeout(person, 0)));
document.addEventListener('magiclab:assignments:ready', homework);
document.addEventListener('ml-album', draw);
// The grade on a learner's profile arrives after sign-in; a grade in the address wins.
document.addEventListener('ml-grade', e => { const g = junior(e.detail.grade); if (g && g !== G && !new URLSearchParams(location.search).get('g')) { G = g; draw(); } });
addEventListener('pageshow', e => { if (e.persisted) draw(); });
draw();
})();
