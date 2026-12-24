/* The Magic Lab — the album page beside a Grade 4–6 lesson. Loads before /assets/posters/lesson.js, which does the rest.
   The lesson's sticker colours in as the parts are opened. Practice decides the rest: 60% sticks it in, 75% makes it shiny.
   The pages, stickers and sentences are in data.js, which loads first. */
(function () {
'use strict';
const A = window.MLAlbum, ST = A.sticker, EARN = A.EARN, SHINE = A.SHINE, state = A.state;
const esc = t => t.replace(/&/g, '&amp;');
const W = {
  en: { explore: 'Guess first, then play and see if you were right.', practice: (a, b, n) => `Get ${a} out of ${n} to win this sticker. Get ${b} to make it shiny.`, workbook: 'Write and draw in your exercise book.', again: 'Try the questions again', turn: 'Your turn. Try it, then tell someone what you found.',
    miss: (s, n, a) => `${s} out of ${n}. You need ${a} for the sticker. Read the answers, then try again.`, got: (s, n, b) => `${s} out of ${n}. The sticker is yours! Get ${b} to make it shiny.`, shine: (s, n) => `${s} out of ${n}. You earned a shiny sticker!`,
    label: { no: 'not earned yet', yes: 'earned', shiny: 'shiny' }, move: 'Move the sticker' },
  af: { explore: 'Raai eers, speel dan en kyk of jy reg was.', practice: (a, b, n) => `Kry ${a} uit ${n} om hierdie plakker te wen. Kry ${b} om dit te laat blink.`, workbook: 'Skryf en teken in jou oefeningboek.', again: 'Probeer die vrae weer', turn: 'Jou beurt. Probeer dit en vertel dan vir iemand wat jy uitgevind het.',
    miss: (s, n, a) => `${s} uit ${n}. Jy het ${a} nodig vir die plakker. Lees die antwoorde en probeer weer.`, got: (s, n, b) => `${s} uit ${n}. Die plakker is joune! Kry ${b} om dit te laat blink.`, shine: (s, n) => `${s} uit ${n}. Jy het ’n blink plakker verdien!`,
    label: { no: 'nog nie verdien nie', yes: 'verdien', shiny: 'blink' }, move: 'Beweeg die plakker' }
};
let box, big, info, tried = null;
const visit = new Set(); // parts opened now, before we know whose album it is
function build(el, g, at, lang) {
  const af = lang === 'af' ? 1 : 0, w = W[lang], pg = A.PAGES[at.page], me = at.lesson, st = ST(me[2]), rest = A.list(g, at.page).filter(x => x !== me);
  el.closest('.mlp-po').dataset.scene = pg.id;
  el.innerHTML = `<div class="al"><svg class="al-art" viewBox="0 0 600 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${A.SCENES[pg.id]}</svg><p class="al-h"><b>${pg.name[af]}</b><span>${pg.term[af]}</span></p>
    <div class="al-mid"><button type="button" class="al-big" aria-label="${w.move}"><span class="al-slot"></span><span class="al-st"><img class="sh" src="${st}" alt=""><img class="co" src="${st}" alt=""><i style="--m:url(${st})"></i></span></button><p class="al-n"><b>${me[1]}</b> ${esc(me[3 + af])}</p></div>
    <div class="al-row${rest.length > 3 ? ' many' : ''}">${rest.map(x => `<a href="${A.href(g, x[0], af)}" data-f="${x[0]}" class="al-s"><img src="${ST(x[2])}" alt=""><span>${esc(x[3 + af])}<i></i></span></a>`).join('')}</div></div>`;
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
window.MLLook = { name: 'album', css: '/assets/album/lesson.css', fonts: 'https://fonts.googleapis.com/css2?family=Chelsea+Market&family=Atkinson+Hyperlegible+Next:ital,wght@0,400;0,500;0,700;1,400&display=swap' };
window.MLStage = ref => {
  const [t, g, file] = ref.split(':'), at = t === 'ss' && A.find(g, file); if (!at) return null;
  const me = at.lesson, all = ML_ALBUM[g].flat(), id = x => `ss:${g}:${x[0]}`, facts = me[5], say = me[6];
  document.addEventListener('ml-album', () => { if (info) info.repaint(); });
  return {
    colour: '#ffd23f', subject: [`Grade ${g} album`, `Graad ${g}-album`, `/album.html?g=${g}`], done: ['Open your album', 'Maak jou album oop'],
    lessons: A.list(g, at.page).map(id), order: all.map(id), names: Object.fromEntries(all.map(x => [id(x), [x[3], x[4]]])), slider: false, split: '.try-box', start: () => 0,
    paint(el, o) {
      info = o; const af = o.lang === 'af' ? 1 : 0, w = W[o.lang], d = A.read(), e = d[ref] = d[ref] || {};
      if (box !== el) {
        box = el; build(el, g, at, o.lang); watch(g, file, ref, o.repaint);
        document.querySelectorAll('.lesson-body .fact .ic').forEach((x, i) => { if (facts[i] && facts[i] !== '-') x.innerHTML = `<img src="${ST(facts[i])}" alt="">`; else x.classList.add('al-ic'); });
      }
      const seen = new Set(e.seen || []), n0 = seen.size; if (o.parts.length > 2) visit.add(o.part); visit.forEach(x => seen.add(x)); if (seen.size !== n0) { e.seen = [...seen]; A.save(d); }
      el.querySelectorAll('.al-s').forEach(x => { const s = state(A.best(g, x.dataset.f, d)); x.className = 'al-s ' + s; x.querySelector('i').textContent = ', ' + w.label[s]; });
      const st = state(A.best(g, file, d)), f = st !== 'no' ? 1 : o.parts.length < 3 ? .12 : Math.min(1, seen.size / o.parts.length); // the free preview is a single part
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
