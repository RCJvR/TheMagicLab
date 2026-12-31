/* The Magic Lab — the front page of Drawing Druid (drawing-druid/index.html). The chapters are the links in the page itself;
   this file gives each one its drawing, shows the chosen one large, and lights the chapters of the learner's grade.
   Drawings: drawings.js. Afrikaans captions: af.js. Progress: shared.js. */
(function () {
'use strict';
const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)], X = window.MLTopics;
const get = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } }, put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const list = (k, d) => { try { return JSON.parse(get(k)) || d; } catch (e) { return d; } };
const W = {
  en: { back: 'Back', grade: 'Grade', all: 'All', other: 'Afrikaans', help: 'Help', signin: 'Sign in', slide: 'Change the drawing', chapters: 'Chapters', first: 'Start here', tasks: 'Formal tasks', res: 'Resources', tool: 'Explore tool', chapter: n => 'Chapter ' + n, grades: a => a.length > 1 ? `Grades ${a[0]}–${a[a.length - 1]}` : 'Grade ' + a[0], count: n => n + ' drawings', of: (d, n) => `${d} of ${n} done`, done: 'Done', opened: 'Opened', start: 'Start chapter', on: 'Carry on', revise: 'Revise', open: 'Open', begin: 'Start here: ' },
  af: { back: 'Terug', grade: 'Graad', all: 'Almal', other: 'English', help: 'Hulp', signin: 'Meld aan', slide: 'Verander die tekening', chapters: 'Hoofstukke', first: 'Begin hier', tasks: 'Formele take', res: 'Hulpbronne', tool: 'Hulpmiddel', chapter: n => 'Hoofstuk ' + n, grades: a => 'Graad ' + (a.length > 1 ? `${a[0]}–${a[a.length - 1]}` : a[0]), count: n => n + ' tekeninge', of: (d, n) => `${d} van ${n} klaar`, done: 'Klaar', opened: 'Oopgemaak', start: 'Begin hoofstuk', on: 'Gaan voort', revise: 'Hersien', open: 'Maak oop', begin: 'Begin hier: ' }
};
const links = $$('.set a'), KEY = 'drawing-druid', id = a => a.getAttribute('href').replace(/^.*\/|\.html$/g, '');
const words = $$('[data-af]').map(e => [e, e.matches('.set a') ? e.querySelector('b') : e]).map(([e, t]) => [t, t.innerHTML, e.dataset.af.replace(/&(?!shy;|amp;|nbsp;)/g, '&amp;')]); // element, English, Afrikaans
let lang = get('ml_lang') === 'af' ? 'af' : 'en', w = W[lang], G = window.MLGrade && MLGrade.get() >= 10 ? MLGrade.get() : 0, pick = null;
// The lessons keep their own language choice. A learner who reads this page in Afrikaans gets the lessons in Afrikaans.
if (lang === 'af' && !get('dd-lang')) { put('dd-lang', 'af'); put('dd-quiz-lang', 'af'); }

const drawing = a => [0, a.dataset.d, +a.dataset.v, 0], plain = s => s.replace(/\u00ad/g, '');
const visited = () => new Set(list(KEY + ':visited', []));
/* 2 done, 1 busy, 0 new; and the words for it */
function state(a) {
  const r = 'dd:' + id(a), all = X.drawings(r), d = X.learner ? all.filter(x => X.drawn.has(x)).length : 0;
  if (d) return d === all.length ? [2, w.done] : [1, w.of(d, all.length)];
  return visited().has(a.getAttribute('href')) || (X.learner && X.lessonState(r)) ? [1, w.opened] : [0, ''];
}
function wall() {
  links.forEach(a => {
    a.querySelector('svg')?.remove(); a.querySelector('small')?.remove();
    a.insertAdjacentHTML('afterbegin', X.svg(X.art(drawing(a), +a.dataset.v)[0], [0, 0, 0, 0]));
    const s = state(a)[1]; if (s) a.insertAdjacentHTML('beforeend', `<small>${s}</small>`);
  });
  lit();
}
function lit() {
  links.forEach(a => { a.classList.toggle('mine', !G || a.dataset.g.split(' ').includes(String(G))); if (a === pick) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  $$('.gr button').forEach(b => b.setAttribute('aria-pressed', b.dataset.g == G));
}
const intro = $('.on .f').cloneNode(true);
function panel() {
  const o = $('.on'), a = pick || links[0], n = a.dataset.n, s = state(a)[0], num = X.drawings('dd:' + id(a)).length, art = X.art(pick ? drawing(a) : [0, 'egd:2'], pick ? +a.dataset.v : .75);
  const act = pick ? (s === 2 ? w.revise : s ? w.on : +n || n === 'first' ? w.start : w.open) : w.begin + plain(a.querySelector('b').textContent);
  const text = pick ? `<h2>${a.querySelector('b').innerHTML}</h2><p class="meta">${[+n ? w.chapter(n) : w[n], w.grades(a.dataset.g.split(' ')), num ? w.count(num) : ''].filter(Boolean).join('. ')}.</p><p class="d">${a.querySelector('span').innerHTML}</p>`
    : `<h2>${lang === 'af' ? 'Ingenieursgrafika en -ontwerp' : 'Engineering Graphics and Design'}</h2><p class="d">${lang === 'af' ? intro.querySelector('.d').dataset.af : intro.querySelector('.d').innerHTML}</p>`;
  o.innerHTML = X.svg(art[0], [0, 0, 0, 0]) + `<div class="f"><input type="range" min="0" max="1" step=".005" value="${pick ? a.dataset.v : .75}" aria-label="${w.slide}"><p class="cap" aria-live="polite"></p>${text}<div class="act"><a class="go" href="${a.getAttribute('href')}">${act}</a></div></div>`;
  o.querySelector('.cap').textContent = art[1];
  o.querySelector('input').oninput = e => { const d = X.art(pick ? drawing(a) : [0, 'egd:2'], +e.target.value); o.querySelector('svg').innerHTML = d[0]; o.querySelector('.cap').textContent = d[1]; };
  o.querySelector('.go').onclick = () => remember(a);
}
function remember(a) { // the same two notes the page has always kept, so earlier visits still count
  const h = a.getAttribute('href'); put(KEY + ':visited', JSON.stringify([...visited().add(h)])); put(KEY + ':last', JSON.stringify({ href: h, label: plain(a.querySelector('b').textContent) }));
}
function speak() {
  w = W[lang]; X.lang = lang; document.documentElement.lang = lang === 'af' ? 'af' : 'en-ZA';
  words.forEach(([e, en, af]) => { if (e.isConnected) e.innerHTML = lang === 'af' ? af : en; });
  $$('[data-w]').forEach(e => { e.textContent = w[e.dataset.w]; }); $('#lg').lang = lang === 'af' ? 'en' : 'af';
  $('.gr').setAttribute('aria-label', w.grade); $('.set').setAttribute('aria-label', w.chapters);
  signin();
}
function signin() { const s = $('.top button.ml-auth-btn'); if (s && !s.querySelector('.ml-user-chip')) s.textContent = w.signin; }
function draw() { speak(); wall(); panel(); }

/* The address holds the chapter, so Back from a lesson returns to it. */
$('.set').onclick = e => {
  const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  if (a === pick) { remember(a); return; } // a second press opens the chapter
  e.preventDefault(); pick = a; history.replaceState(null, '', '?c=' + id(a)); lit(); panel();
  if (innerWidth <= 820) $('.on').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  if (!e.detail) $('.go').focus({ preventScroll: true });
};
$('.gr').onclick = e => { const b = e.target.closest('button'); if (!b) return; G = +b.dataset.g; if (G && window.MLGrade) MLGrade.set(G); lit(); };
$('#lg').onclick = () => { lang = lang === 'af' ? 'en' : 'af'; put('ml_lang', lang); put('dd-lang', lang); put('dd-quiz-lang', lang); X.lang = lang; X.needAf().then(draw); };
$('#hp').onclick = () => window.MagicLabWelcome && MagicLabWelcome.show('drawing-druid');

/* The learner */
let who = null;
async function person() {
  signin();
  const A = window.MagicLabAuth, p = A && A.getProfile && A.getProfile(); if (who === ((p && p.id) || '')) return; who = (p && p.id) || '';
  try { await X.progress(); } catch (e) { console.warn('[drawing-druid] progress', e); X.learner = false; }
  wall(); panel();
}
['magiclab:auth:ready', 'magiclab:auth:change'].forEach(n => document.addEventListener(n, () => setTimeout(person, 0)));
document.addEventListener('ml-grade', e => { if (e.detail.grade >= 10) { G = +e.detail.grade; lit(); } });
addEventListener('pageshow', e => { if (e.persisted) { who = null; person(); } });

const last = (list(KEY + ':last', {}) || {}).href, c = new URLSearchParams(location.search).get('c');
pick = links.find(a => id(a) === c) || links.find(a => a.getAttribute('href') === last) || null;
X.lang = lang; X.needAf().then(draw);
})();
