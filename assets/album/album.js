/* The Magic Lab — album.html. Every sticker opens its lesson. Practice wins it: see data.js.
   In maths a sticker is a chapter, and it opens the first topic whose slice still has to be won.
   Colour always means won. Someone who isn't a learner sees the empty album, with a button that shows a full one. */
(function () {
'use strict';
const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)], A = window.MLAlbum, esc = A.soft;
const W = {
  en: { grade: 'Grade', other: 'Afrikaans', tools: 'All tools', subject: 'Subject', science: 'Science', maths: 'Maths', code: 'Coding', notebook: 'Notebook', cards: 'Flashcards', tests: 'Tests', signin: 'Sign in', h: (g, s) => `My Grade ${g} ${{ maths: 'maths', code: 'coding' }[s] || 'science'} album`, h0: (g, s) => `The Grade ${g} ${{ maths: 'maths', code: 'coding' }[s] || 'science'} album`,
    count: (n, a, s) => `${n} of ${a} stickers${s ? `, ${s} shiny` : ''}.`, all: (n, m) => m ? `${n} chapters with a sticker each. Every topic wins you a slice of it.` : `${n} lessons, and a sticker to win in each one.`, slices: (n, a) => `${n} of ${a} slices won`, of: (n, a) => `${n} of ${a}`, next: 'Next sticker', first: 'Start here', full: 'Your album is full!', shine: 'Make this one shiny', hw: n => `Homework (${n})`, demo: ['See a full album', 'Back to the empty album'], demoOn: 'An example of a full album.',
    state: { no: 'not earned yet', yes: 'earned', shiny: 'shiny' } },
  af: { grade: 'Graad', other: 'English', tools: 'Alle hulpmiddels', subject: 'Vak', science: 'Wetenskap', maths: 'Wiskunde', code: 'Kodering', notebook: 'Notaboek', cards: 'Flitskaarte', tests: 'Toetse', signin: 'Meld aan', h: (g, s) => `My Graad ${g}-${{ maths: 'wiskunde', code: 'kodering' }[s] || 'wetenskap'}album`, h0: (g, s) => `Die Graad ${g}-${{ maths: 'wiskunde', code: 'kodering' }[s] || 'wetenskap'}album`,
    count: (n, a, s) => `${n} van ${a} plakkers${s ? `, ${s} blink` : ''}.`, all: (n, m) => m ? `${n} hoofstukke met ’n plakker elk. Elke onderwerp wen vir jou ’n skyf daarvan.` : `${n} lesse, en ’n plakker om in elkeen te wen.`, slices: (n, a) => `${n} van ${a} skywe gewen`, of: (n, a) => `${n} van ${a}`, next: 'Volgende plakker', first: 'Begin hier', full: 'Jou album is vol!', shine: 'Laat hierdie een blink', hw: n => `Huiswerk (${n})`, demo: ['Kyk na ’n vol album', 'Terug na die leë album'], demoOn: '’n Voorbeeld van ’n vol album.',
    state: { no: 'nog nie verdien nie', yes: 'verdien', shiny: 'blink' } }
};
const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const url = new URLSearchParams(location.search), junior = g => ML_ALBUM[g] ? +g : 0;
let lang = url.get('lang') === 'af' || (!url.get('lang') && get('ml_lang') === 'af') ? 'af' : 'en', G = junior(url.get('g')) || junior(window.MLGrade && MLGrade.get()) || 4, has = s => s !== 'code' || !!(ML_ALBUM_CODE[G] || [])[0], S = ['maths', 'code'].includes(url.get('s')) && has(url.get('s')) ? url.get('s') : 'science', role = '', demo = 0;
$('.n').insertAdjacentHTML('afterend', '<button class="demo" type="button" hidden></button>'); $('.demo').onclick = () => { demo = 1 - demo; draw(); };

/* What the pages show, the same for both subjects: { n, st: sticker, name, href, s: state, f: how much is coloured in, sl: the slices, extra } */
function lessons(d, af) {
  const t = S === 'code' ? 'cc' : 'ss';
  if (S !== 'maths') return (S === 'code' ? A.codeOf(G) : A.PAGES).map((p, i) => ({ ...p, list: A.list(G, i, t).map(x => { const e = d[`${t}:${G}:${x[0]}`] || {};
    return { n: x[1], st: x[2], name: x[3 + af], href: A.href(G, x[0], af, t), s: A.state(A.best(G, x[0], d, t)), f: Math.min(.92, (e.seen || []).length / 9) }; }) })).filter(p => p.list.length); // a lesson has about nine parts
  return A.MATHS.map((p, i) => ({ ...p, list: A.chapters(G, i).map(c => { const t = c[4], won = t.filter(x => A.state(A.bestTopic(G, x, d)) !== 'no'), s = A.chapterState(G, c, d);
    const go = t.find(x => !won.includes(x)) || t.find(x => A.state(A.bestTopic(G, x, d)) !== 'shiny') || t[0];
    return { n: c[0], st: c[1], name: c[2 + af], href: A.topicHref(G, go[0], af), s, f: won.length / t.length || (t.some(x => ((d[`mm:${G}:${x[0]}`] || {}).seen || []).length) ? .01 : 0), sl: s === 'no' && A.slices(G, c, d), extra: W[lang].slices(won.length, t.length) }; }) }));
}
function draw() {
  if (!has(S)) S = 'science'; const w = W[lang], af = lang === 'af' ? 1 : 0, m = S === 'maths', pages = lessons(A.read(), af), all = pages.flatMap(p => p.list).sort((a, b) => m ? a.n - b.n : 0);
  const own = role === 'student' || (!role && all.some(v => v.f || v.s !== 'no')), won = l => l.filter(x => x.s !== 'no').length;
  document.documentElement.lang = af ? 'af' : 'en-ZA'; document.title = `${w.h0(G, S).replace(/^(The|Die) /, '')} | The Magic Lab`;
  $$('[data-w]').forEach(e => { e.textContent = w[e.dataset.w]; }); $('#lg').lang = af ? 'en' : 'af'; $('.gr').setAttribute('aria-label', w.grade); $('.su').setAttribute('aria-label', w.subject);
  $$('.gr [data-g]').forEach(b => { b.setAttribute('aria-pressed', b.dataset.g == G); b.setAttribute('aria-label', w.grade + ' ' + b.dataset.g); });
  $$('.su button').forEach(b => { b.hidden = !has(b.dataset.s); b.setAttribute('aria-pressed', b.dataset.s === S); });
  const s = $('.top button.ml-auth-btn'); if (s && !s.querySelector('.ml-user-chip')) s.textContent = w.signin;
  $('.tool').textContent = m ? 'Math Magician' : S === 'code' ? 'Coding Cauldron' : 'Science Sage'; $('.tool').href = m ? '/math-magician/index.html' : S === 'code' ? '/coding-cauldron/index.html' : '/science-sage/index.html';
  $('h1').textContent = own ? w.h(G, S) : w.h0(G, S);
  $('.n').textContent = own ? w.count(won(all), all.length, all.filter(x => x.s === 'shiny').length) : demo ? w.demoOn : w.all(all.length, m); $('.demo').hidden = own; $('.demo').textContent = w.demo[demo];
  // The next one to win; with a full album, the first that isn't shiny yet.
  const go = $('.go'), left = own ? all.find(x => x.s === 'no') : all[0], n = left || all.find(x => x.s !== 'shiny'); go.hidden = !n; go.classList.toggle('col', own ? !left : !!demo);
  if (n) { go.href = n.href; go.innerHTML = `<img src="${A.sticker(n.st)}" alt=""><span>${!own ? w.first : left ? w.next : w.shine}<b>${esc(n.name)}</b></span>`; }
  $('.book').innerHTML = pages.map(p => `<section class="page ${p.id}"><svg class="art" viewBox="0 330 600 310" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${A.SCENES[p.id]}</svg><h2>${p.name[af]}<span>${own ? w.of(won(p.list), p.list.length) : p.term ? p.term[af] : ''}</span></h2><div class="st${p.list.length > (pages.length > 1 ? 6 : 8) ? ' two' : ''}">${p.list.map((x, k) => {
      const v = own ? x : demo ? { s: 'yes', f: 1 } : { s: 'no', f: 0 }, img = A.sticker(x.st);
      return `<a class="s ${v.s === 'no' ? '' : 'won'} ${v.s}" href="${x.href}" style="--r:${x.n * 47 % 13 - 6}deg;--k:${k};--f:${v.f.toFixed(2)}${v.sl ? ';--sl:' + v.sl : ''}"><span class="pic"><img class="sh" src="${img}" alt=""><img class="co" src="${img}" alt=""><i style="--m:url(${img})"></i></span><span class="t">${esc(x.name)}${own ? `<span class="vh">, ${v.s === 'no' && x.extra || w.state[v.s]}</span>` : ''}</span></a>`; }).join('')}</div></section>`).join('');
}
const address = () => history.replaceState(null, '', '?g=' + G + (S === 'science' ? '' : '&s=' + S));
$('.gr').onclick = e => { const b = e.target.closest('button'); if (!b) return; G = +b.dataset.g; if (window.MLGrade) MLGrade.set(G); address(); sync(); draw(); };
$('.su').onclick = e => { const b = e.target.closest('button'); if (!b) return; S = b.dataset.s; address(); sync(); draw(); };
// Maths results made on another device: fetched once per grade, when that maths album is opened.
const synced = {};
function sync() { const M = window.MagicLabAuth; if (S === 'maths' && window.MMResults && !synced[G] && M && M.isLoggedIn && M.isLoggedIn()) { synced[G] = 1; MMResults.sync(G); } }
$('#lg').onclick = () => { lang = lang === 'af' ? 'en' : 'af'; try { localStorage.setItem('ml_lang', lang); } catch (e) {} draw(); homework(); };

async function homework() {
  const a = $('.hw'), M = window.MagicLabAssignments; let n = 0;
  if (role === 'student' && M) n = (await M.getMyAssignments().catch(() => [])).filter(x => !x.done).length;
  a.hidden = !n; if (n) a.textContent = W[lang].hw(n > 9 ? '9+' : n);
}
function person() { const M = window.MagicLabAuth, p = M && M.getProfile && M.getProfile(); role = (p && p.role) || ''; if (window.MLResults) { MLResults.use('science-sage'); MLResults.use('computer-codex'); } sync(); draw(); homework(); }
['magiclab:auth:ready', 'magiclab:auth:change'].forEach(n => document.addEventListener(n, () => setTimeout(person, 0)));
document.addEventListener('magiclab:assignments:ready', homework);
document.addEventListener('ml-album', draw);
// The grade on a learner's profile arrives after sign-in; a grade in the address wins.
document.addEventListener('ml-grade', e => { const g = junior(e.detail.grade); if (g && g !== G && !new URLSearchParams(location.search).get('g')) { G = g; sync(); draw(); } });
addEventListener('pageshow', e => { if (e.persisted) draw(); });
draw();
})();
