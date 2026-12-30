/* The Magic Lab — the album page beside a Grade 4–6 lesson. Loads before /assets/posters/lesson.js, which does the rest.
   The lesson's sticker colours in as the parts are opened. Practice decides the rest: 60% sticks it in, 75% makes it shiny.
   The pages, stickers and sentences are in data.js, which loads first.
   In maths the sticker belongs to the chapter, and each topic wins one slice of it (maths.js). */
(function () {
'use strict';
const A = window.MLAlbum, ST = A.sticker, EARN = A.EARN, SHINE = A.SHINE, state = A.state;
const esc = A.soft;
const W = {
  en: { explore: 'Guess first, then play and see if you were right.', practice: (a, b, n) => `Get ${a} out of ${n} to win this sticker. Get ${b} to make it shiny.`, workbook: 'Write and draw in your exercise book.', again: 'Try the questions again', turn: 'Your turn. Try it, then tell someone what you found.',
    miss: (s, n, a) => `${s} out of ${n}. You need ${a} for the sticker. Read the answers, then try again.`, got: (s, n, b) => `${s} out of ${n}. The sticker is yours! Get ${b} to make it shiny.`, shine: (s, n) => `${s} out of ${n}. You earned a shiny sticker!`,
    label: { no: 'not earned yet', yes: 'earned', shiny: 'shiny' }, move: 'Move the sticker',
    ch: 'Chapter', answers: 'Mark your own work, then fix what went wrong.', mPractice: (s, a, b, n, left) => s === 'no' ? left > 1 ? `Get ${a} out of ${n} to win this slice. The sticker has ${left} slices to go.` : `Get ${a} out of ${n} to win the last slice!` : s === 'yes' ? `This slice is yours. Get ${b} out of ${n} on every topic to make the sticker shiny.` : 'This slice is yours, and it is good enough for a shiny sticker.',
    mMiss: (s, n, a) => `${s} out of ${n}. You need ${a} for this slice. Read the lesson again, then have another go.`, mGot: (s, n, left) => `${s} out of ${n}. The slice is yours! ${left > 1 ? left + ' slices to go.' : 'One slice to go.'}`,
    mFull: (s, n) => `${s} out of ${n}. That was the last slice. The sticker is yours!`, mShiny: (s, n) => `${s} out of ${n}. Every topic is at the top. You earned a shiny sticker!` },
  af: { explore: 'Raai eers, speel dan en kyk of jy reg was.', practice: (a, b, n) => `Kry ${a} uit ${n} om hierdie plakker te wen. Kry ${b} om dit te laat blink.`, workbook: 'Skryf en teken in jou oefeningboek.', again: 'Probeer die vrae weer', turn: 'Jou beurt. Probeer dit en vertel dan vir iemand wat jy uitgevind het.',
    miss: (s, n, a) => `${s} uit ${n}. Jy het ${a} nodig vir die plakker. Lees die antwoorde en probeer weer.`, got: (s, n, b) => `${s} uit ${n}. Die plakker is joune! Kry ${b} om dit te laat blink.`, shine: (s, n) => `${s} uit ${n}. Jy het ’n blink plakker verdien!`,
    label: { no: 'nog nie verdien nie', yes: 'verdien', shiny: 'blink' }, move: 'Beweeg die plakker',
    ch: 'Hoofstuk', answers: 'Merk jou eie werk en maak dan reg wat verkeerd was.', mPractice: (s, a, b, n, left) => s === 'no' ? left > 1 ? `Kry ${a} uit ${n} om hierdie skyf te wen. Die plakker kort nog ${left} skywe.` : `Kry ${a} uit ${n} om die laaste skyf te wen!` : s === 'yes' ? `Hierdie skyf is joune. Kry ${b} uit ${n} vir elke onderwerp om die plakker te laat blink.` : 'Hierdie skyf is joune, en dit is goed genoeg vir ’n blink plakker.',
    mMiss: (s, n, a) => `${s} uit ${n}. Jy het ${a} nodig vir hierdie skyf. Lees weer die les en probeer dan nog ’n keer.`, mGot: (s, n, left) => `${s} uit ${n}. Die skyf is joune! ${left > 1 ? 'Nog ' + left + ' skywe.' : 'Nog een skyf.'}`,
    mFull: (s, n) => `${s} uit ${n}. Dit was die laaste skyf. Die plakker is joune!`, mShiny: (s, n) => `${s} uit ${n}. Elke onderwerp is boaan. Jy het ’n blink plakker verdien!` }
};
let box, big, info, tried = null;
const visit = new Set(); // parts opened now, before we know whose album it is
const near = (l, me) => { const a = Math.max(0, Math.min(l.indexOf(me) - 2, l.length - 6)); return l.slice(a, a + 6).filter(x => x !== me); }; // the five nearest lessons of the page
function build(el, g, at, lang) {
  const af = lang === 'af' ? 1 : 0, me = at.lesson, rest = near(A.list(g, at.page, at.t), me), pg = (at.t === 'cc' ? A.codeOf(g) : A.PAGES)[at.page];
  page(el, pg, me[2], pg.term[af], me[1], me[3 + af], lang, rest.length > 3 ? ' many' : '',
    rest.map(x => `<a href="${A.href(g, x[0], af, at.t)}" data-f="${x[0]}" class="al-s"><img src="${ST(x[2])}" alt=""><span>${esc(x[3 + af])}<i></i></span></a>`).join(''));
}
function page(el, pg, sticker, right, num, name, lang, many, row) {
  const af = lang === 'af' ? 1 : 0, w = W[lang], st = ST(sticker);
  el.closest('.mlp-po').dataset.scene = pg.id;
  el.innerHTML = `<div class="al"><svg class="al-art" viewBox="0 0 600 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${A.SCENES[pg.id]}</svg><p class="al-h"><b>${pg.name[af]}</b><span>${right}</span></p>
    <div class="al-mid"><button type="button" class="al-big" aria-label="${w.move}"><span class="al-slot"></span><span class="al-st"><img class="sh" src="${st}" alt=""><img class="co" src="${st}" alt=""><i style="--m:url(${st})"></i></span></button><p class="al-n"><b>${num}</b> ${esc(name)}</p></div>
    <div class="al-row${many}">${row}</div></div>`;
  big = el.querySelector('.al-big');
  // The sticker leans towards the pointer, and the shine moves over it as if it were held up to a lamp.
  const lean = (x, y) => { big.style.setProperty('--x', x.toFixed(2)); big.style.setProperty('--y', y.toFixed(2)); };
  el.onpointermove = e => { const b = big.getBoundingClientRect(); lean(Math.max(-1, Math.min(1, (e.clientX - b.left) / b.width * 2 - 1)), Math.max(-1, Math.min(1, (e.clientY - b.top) / b.height * 2 - 1))); };
  el.onpointerleave = () => lean(0, 0);
  big.onclick = () => { big.classList.remove('hop'); void big.offsetWidth; big.classList.add('hop'); };
}
/* The practice panel already marks itself; its score banner tells us the result. */
function watch(g, file, ref, repaint) {
  const b = document.getElementById('scoreBanner'); if (!b || b.dataset.al) return; b.dataset.al = 1;
  new MutationObserver(() => {
    const m = /(\d+)\s*\/\s*(\d+)/.exec(document.getElementById('scoreNum').textContent);
    if (!b.classList.contains('show') || !m) return;
    tried = [+m[1], +m[2]];
    const d = A.read(), e = d[ref] = d[ref] || {}, was = state(e.best || 0); e.best = Math.max(e.best || 0, tried[0] / tried[1]); A.save(d);
    if (state(e.best) !== was) { big.classList.remove('stick'); void big.offsetWidth; big.classList.add('stick'); }
    let go = document.querySelector('.al-again');
    if (!go) { go = document.createElement('button'); go.type = 'button'; go.className = 'al-again btn print-btn'; go.textContent = W[info.lang].again; b.after(go); go.onclick = again; }
    go.hidden = false; repaint();
  }).observe(b, { attributes: true, attributeFilter: ['class'] });
}
function again() { // the page's own questions, from the start
  try { score = 0; answered = new Array(QUESTIONS.length).fill(false); buildPractice(); document.dispatchEvent(new CustomEvent('ml:quiz:again')); } catch (e) { location.reload(); return; }
  tried = null; document.getElementById('scoreBanner').classList.remove('show'); document.querySelector('.al-again').hidden = true; scrollTo(0, 0); info.repaint();
}
document.addEventListener('ml-album', () => { if (info) info.repaint(); });
window.MLLook = { name: 'album', css: '/assets/album/lesson.css', fonts: 'https://fonts.googleapis.com/css2?family=Chelsea+Market&family=Atkinson+Hyperlegible+Next:ital,wght@0,400;0,500;0,700;1,400&display=swap' };
/* ── Maths ── */
/* One round of practice: the answers to this topic's questions since question 1 was last opened. */
let round = null;
const count = e => { if (!round) return; round.n++; if (e.detail.ok) round.ok++; };
function watchMaths(g) {
  const p = document.getElementById('practicePanel'); if (!p || p.dataset.al) return; p.dataset.al = 1;
  document.addEventListener('ml:answer', count);
  // Opening the practice starts it from question 1, so its score starts again too.
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#practiceTabBtn,#goToPractice')) topicScores[currentTopicId] = { correct: 0, total: 0 }; }, true);
  new MutationObserver(() => {
    if (window.MMExam && MMExam.active) { round = null; return; }
    if (!p.querySelector('.complete-banner')) { if (qIndex === 0 && !answered) { round = { id: currentTopicId, n: 0, ok: 0 }; if (tried) { tried = null; info.repaint(); } } return; }
    if (!round || round.id !== currentTopicId || !round.n) return;
    const at = A.topic(g, round.id), d = A.read(), k = `mm:${g}:${round.id}`, e = d[k] = d[k] || {}, was = A.chapterState(g, at.chapter, d), had = state(A.bestTopic(g, at.topic, d)), n = at.topic[3];
    tried = [round.ok, n]; e.best = Math.max(e.best || 0, round.ok / n); A.save(d); round = null;
    const now = A.chapterState(g, at.chapter, d); big.classList.remove('stick', 'hop'); void big.offsetWidth;
    if (now !== was) big.classList.add('stick'); else if (state(A.bestTopic(g, at.topic, d)) !== had) big.classList.add('hop');
    info.repaint();
  }).observe(p, { childList: true });
}
function maths(ref, g, id) {
  const at = A.topic(g, id); if (!at) return null;
  const c = at.chapter, t = at.topic, all = [0, 1, 2, 3].flatMap(p => A.chapters(g, p)).sort((a, b) => a[0] - b[0]).flatMap(x => x[4]), rf = x => `mm:${g}:${x[0]}`, pg = A.MATHS[at.page];
  tried = null; box = null; visit.clear();
  return {
    colour: '#ffd23f', subject: [`Grade ${g} album`, `Graad ${g}-album`, `/album.html?g=${g}&s=maths`], done: ['Open your album', 'Maak jou album oop'],
    lessons: c[4].map(rf), order: all.map(rf), names: Object.fromEntries(all.map(x => [rf(x), [x[1], x[2]]])), slider: false, split: '.g4-sim', start: () => 0,
    paint(el, o) {
      info = o; const af = o.lang === 'af' ? 1 : 0, w = W[o.lang], d = A.read(), e = d[ref] = d[ref] || {};
      if (box !== o.lang) {
        box = o.lang; page(el, pg, c[1], `${w.ch} ${c[0]}`, at.at + 1, t[1 + af], o.lang, c[4].length > 5 ? ' many lots' : c[4].length > 4 ? ' many' : '', c[4].map((x, i) => `<a href="${A.topicHref(g, x[0], af)}" data-t="${x[0]}" class="al-s al-t"${x === t ? ' aria-current="page"' : ''}><b>${i + 1}</b><span>${esc(x[1 + af])}<i></i></span></a>`).join(''));
        el.querySelector('.al').classList.add('al-maths'); watchMaths(g);
        document.querySelectorAll('.lesson-heading,.lesson-body :is(.g4-hero p,.def-box-title,.example-box-title,h4)').forEach(x => { const it = document.createTreeWalker(x, NodeFilter.SHOW_TEXT); while (it.nextNode()) { const b = A.breaks(it.currentNode.data); if (b !== it.currentNode.data) it.currentNode.data = b; } });
        el.querySelectorAll('.al-t').forEach(a => { a.onclick = ev => { if (typeof window.selectTopic !== 'function') return; ev.preventDefault(); if (+a.dataset.t === id) return; history.pushState(null, '', '?topic=' + a.dataset.t); selectTopic(+a.dataset.t); }; });
      }
      const seen = new Set(e.seen || []), n0 = seen.size; if (o.parts.length > 2) visit.add(o.part); visit.forEach(x => seen.add(x)); if (seen.size !== n0) { e.seen = [...seen]; A.save(d); }
      el.querySelectorAll('.al-t').forEach(x => { const s = state(A.bestTopic(g, c[4].find(y => y[0] === +x.dataset.t), d)); x.className = 'al-s al-t ' + s; x.querySelector('i').textContent = ', ' + w.label[s]; });
      const st = A.chapterState(g, c, d), left = c[4].filter(x => state(A.bestTopic(g, x, d)) === 'no').length, n = t[3], a = Math.ceil(n * EARN), b = Math.ceil(n * SHINE);
      big.style.setProperty('--slices', A.slices(g, c, d)); big.className = big.className.replace(/\b(no|yes|shiny)\b/g, '').trim() + ' ' + st;
      if (/practice/.test(o.id)) return !tried ? w.mPractice(state(A.bestTopic(g, t, d)), a, b, n, left) : tried[0] / n < EARN ? w.mMiss(...tried, a) : st === 'shiny' ? w.mShiny(...tried) : left ? w.mGot(...tried, left) : w.mFull(...tried);
      if (/workbook/.test(o.id)) return w.workbook; if (/answerKey/.test(o.id)) return w.answers;
      return ((o.parts[o.part] || {}).nodes || []).some(x => x.matches('.g4-sim')) ? w.explore : o.example ? ['Follow the steps of this example.', 'Volg die stappe van hierdie voorbeeld.'][af] : t[4 + af]; // the topic's own sentence has other numbers
    }
  };
}
window.MLStage = ref => {
  if (/^mm:[456]:\d+$/.test(ref)) { const r = ref.split(':'); return maths(ref, +r[1], +r[2]); }
  const [t, g, file] = ref.split(':'), at = (t === 'ss' || t === 'cc') && A.find(g, file, t); if (!at) return null; at.t = t;
  const me = at.lesson, all = (t === 'cc' ? ML_ALBUM_CODE : ML_ALBUM)[g].flat(), id = x => `${t}:${g}:${x[0]}`, facts = me[5], say = me[6];
  return {
    colour: '#ffd23f', subject: [`Grade ${g} album`, `Graad ${g}-album`, `/album.html?g=${g}${t === 'cc' ? '&s=code' : ''}`], done: ['Open your album', 'Maak jou album oop'],
    lessons: A.list(g, at.page, t).map(id), order: all.map(id), names: Object.fromEntries(all.map(x => [id(x), [x[3], x[4]]])), slider: false, split: '.try-box', start: () => 0,
    paint(el, o) {
      info = o; const af = o.lang === 'af' ? 1 : 0, w = W[o.lang], d = A.read(), e = d[ref] = d[ref] || {};
      if (box !== el) {
        box = el; build(el, g, at, o.lang); watch(g, file, ref, o.repaint);
        document.querySelectorAll('.lesson-body .fact .ic').forEach((x, i) => { if (facts[i] && facts[i] !== '-') x.innerHTML = `<img src="${ST(facts[i])}" alt="">`; else x.classList.add('al-ic'); });
      }
      const seen = new Set(e.seen || []), n0 = seen.size; if (o.parts.length > 2) visit.add(o.part); visit.forEach(x => seen.add(x)); if (seen.size !== n0) { e.seen = [...seen]; A.save(d); }
      el.querySelectorAll('.al-s').forEach(x => { const s = state(A.best(g, x.dataset.f, d, t)); x.className = 'al-s ' + s; x.querySelector('i').textContent = ', ' + w.label[s]; });
      const st = state(A.best(g, file, d, t)), f = st !== 'no' ? 1 : o.parts.length < 3 ? .12 : Math.min(1, seen.size / o.parts.length); // the free preview is a single part
      big.style.setProperty('--f', f.toFixed(3)); big.className = big.className.replace(/\b(no|yes|shiny)\b/g, '').trim() + ' ' + st;
      const n = (typeof QUESTIONS !== 'undefined' && QUESTIONS.length) || 6, a = Math.ceil(n * EARN), b = Math.ceil(n * SHINE);
      if (/practice/.test(o.id)) return !tried ? w.practice(a, b, n) : tried[0] / tried[1] >= SHINE ? w.shine(...tried) : tried[0] / tried[1] >= EARN ? w.got(...tried, b) : w.miss(...tried, a);
      if (/explore|simulate/.test(o.id)) return w.explore; if (/workbook/.test(o.id)) return w.workbook;
      // One sentence per numbered section; a block to try gets its own.
      const p = o.parts[o.part] || {}, h = x => (x.nodes || []).some(y => y.tagName === 'H2');
      return (p.nodes || []).length && !h(p) ? w.turn : say[Math.min(say.length, Math.max(1, o.parts.slice(0, o.part + 1).filter(h).length)) - 1][af];
    }
  };
};
})();
