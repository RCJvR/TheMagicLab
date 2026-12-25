/* The Magic Lab — the moving parts of coding.css, for Code Conjurer, Java Genie and Web Wizard. Nothing here touches the learner's code.
   Poster look: a drawing and the number of lessons on each grade's button. Room look: the sky at this hour, and a lamp that comes on when the code runs. */
(function () {
'use strict';
const root = document.documentElement, $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];

function poster() {
  // From posters/drawings.js, which posters/lesson.js brings along for the lessons.
  const art = { 10: ['java', .9], 11: ['it:0', .45], 12: ['it:6', .9] }, mine = window.MLGrade ? +MLGrade.get() : 0;
  $$('.grade-pill').forEach(b => {
    const g = b.dataset.grade, n = LESSONS[g].length, d = window.MLPosters ? MLPosters.drawing(art[g][0])(art[g][1])[0] : '';
    b.innerHTML = `<svg viewBox="0 55 300 290" aria-hidden="true">${d.replace(/var\(--g,/g, 'var(--g0,')}</svg><b>Grade ${g}</b><span>${n} lessons</span>`;
    b.classList.toggle('mine', mine < 10 || mine === +g);
  });
}

function sky() {
  const h = $('#appHeader'), R = window.MLRooms; if (!h || !R) return;
  let s = $('#appHeader>#sky');
  if (!s) { s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.id = 'sky'; s.setAttribute('aria-hidden', 'true'); h.prepend(s); }
  const k = R.sky(0, 0, 0, h.clientWidth, h.clientHeight), c = k.colours;
  const lum = x => [1, 3, 5].reduce((a, i, j) => a + [.2126, .7152, .0722][j] * Math.pow(parseInt(x.slice(i, i + 2), 16) / 255, 2.2), 0), ls = c.slice(0, 2).map(lum);
  c.forEach((x, i) => root.style.setProperty('--s' + (i + 1), x));
  // dark or white letters, whichever is easier to read on this sky
  root.style.setProperty('--ink', Math.min(...ls.map(l => (l + .05) / .055)) > Math.min(...ls.map(l => 1.05 / (l + .05))) ? '#101116' : '#fff');
  // drawn for a whole wall: small clouds, sun and moon for a strip this low
  s.innerHTML = k.svg.replace(/scale\([\d.]+\)/g, 'scale(1.5)').replace(/r="(\d\d[\d.]*)"/g, 'r="22"').replace(/(<g transform="translate\([^)]*\))"/, '$1 scale(.4)"');
}

/* The drawings carry the page now, so the little pictures in the text go. Code, and what a program prints, stay as they are. */
const EMOJI = /(?![©®™↔])[\p{Extended_Pictographic}]\uFE0F?\s*/gu;
function clean(box) {
  const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('pre,code,.tut-code,.wt-code,.fill-code,textarea') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  for (let n; (n = w.nextNode());) if (n.data.search(EMOJI) >= 0) n.data = n.data.replace(EMOJI, '');
}

function start() {
  if (root.classList.contains('cd-poster')) {
    let n = 0; const wait = () => window.MLPosters || n++ > 40 ? poster() : setTimeout(wait, 100); wait();
    document.addEventListener('ml-grade', poster);
    clean($('#inputRow'));
    return;
  }
  sky(); setTimeout(sky, 600); addEventListener('resize', sky); setInterval(sky, 60000);
  $('#runButton').addEventListener('click', () => root.classList.add('cd-lit'));
  // the wall beside the lessons: two shelves of the building's stickers
  const on = $('#drawingSvg') ? [['wind-up-robot', 'solid-shapes'], ['paint', 'protractor']] : [['robot', 'speech-bubbles'], ['bulb', 'paint']];
  $$('#tutorialOverlay,#advancedOverlay,#webTutorialOverlay,#challengesOverlay').forEach(o => on.forEach((s, i) => o.insertAdjacentHTML('beforeend', `<div class="cd-shelf ${'lr'[i]}" aria-hidden="true">${s.map(n => `<div><img src="/assets/stickers/${n}@2x.webp" alt="" loading="lazy"></div>`).join('')}</div>`)));
  $$('#tutorialBox,#advancedBox,#webTutorialBox,#challengesBox').forEach(b => { clean(b); new MutationObserver(() => clean(b)).observe(b, { childList: true, subtree: true }); });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
