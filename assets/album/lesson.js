/* The Magic Lab — the album page beside a Grade 4–6 lesson. Loads before /assets/posters/lesson.js, which does the rest.
   The lesson's sticker colours in as the parts are opened. Practice decides the rest: 60% sticks it in, 75% makes it shiny.
   What was earned stays on this device in ml-album. */
(function () {
'use strict';
const ST = n => `/assets/stickers/${n}@2x.webp`, KEY = 'ml-album', EARN = .6, SHINE = .75;
/* One entry per album page (a term); one line per lesson. */
const PAGES = {
  'gr5-earth': {
    name: ['Planet Earth and beyond', 'Planeet Aarde en die ruimte'], term: ['Term 4', 'Kwartaal 4'], subject: ['Grade 5 album', 'Graad 5-album', '/science-sage/index.html#grade5'], done: ['All Grade 5 lessons', 'Alle Graad 5-lesse'], colour: '#ffd23f', page: '#27387d', scene: 'earth',
    list: [['ss:5:earth/planet-earth', 14, 'earth', 'Planet Earth', 'Planeet Aarde'], ['ss:5:earth/surface-of-the-earth', 15, 'cliff', 'The surface of the Earth', 'Die oppervlak van die aarde'], ['ss:5:earth/sedimentary-rocks', 16, 'layered-rock', 'Sedimentary rocks', 'Sedimentêre gesteentes'], ['ss:5:earth/fossils', 17, 'ammonite', 'Fossils', 'Fossiele']]
  }
};
/* What the page says at each part, and the stickers for the lesson's own fact blocks. */
const LESSONS = {
  'ss:5:earth/fossils': {
    facts: ['layered-rock', 'ammonite', 'magnifying-glass', 'fish', 'nest-eggs', 'cliff'],
    say: [
      ['Fossils are the remains of plants and animals that lived long ago, kept in rock.', 'Fossiele is die oorblyfsels van plante en diere wat lank gelede geleef het, bewaar in rots.'],
      ['The deeper the layer, the older the fossil.', 'Hoe dieper die laag, hoe ouer die fossiel.'],
      ['A shell is a body fossil. A footprint is a trace fossil.', '’n Skulp is ’n liggaamsfossiel. ’n Voetspoor is ’n spoorfossiel.'],
      ['A fossil fern leaf has the same shape as a fern in a garden.', '’n Fossielvaringblaar het dieselfde vorm as ’n varing in ’n tuin.'],
      ['A living coelacanth was caught near East London in 1938.', '’n Lewende selakant is in 1938 naby Oos-Londen gevang.'],
      ['Eggs and nests of a dinosaur, Massospondylus, were found in the Free State.', 'Eiers en neste van ’n dinosourus, Massospondylus, is in die Vrystaat gevind.']
    ]
  }
};
const W = {
  en: { explore: 'Guess first, then play and see if you were right.', practice: (a, b, n) => `Get ${a} out of ${n} to win this sticker. Get ${b} to make it shiny.`, workbook: 'Write and draw in your exercise book.', again: 'Try the questions again',
    miss: (s, n, a) => `${s} out of ${n}. You need ${a} for the sticker. Read the answers, then try again.`, got: (s, n, b) => `${s} out of ${n}. The sticker is yours! Get ${b} to make it shiny.`, shine: (s, n) => `${s} out of ${n}. You earned a shiny sticker!`,
    label: { no: 'not earned yet', yes: 'earned', shiny: 'shiny' }, turn: 'Move the sticker' },
  af: { explore: 'Raai eers, speel dan en kyk of jy reg was.', practice: (a, b, n) => `Kry ${a} uit ${n} om hierdie plakker te wen. Kry ${b} om dit te laat blink.`, workbook: 'Skryf en teken in jou oefeningboek.', again: 'Probeer die vrae weer',
    miss: (s, n, a) => `${s} uit ${n}. Jy het ${a} nodig vir die plakker. Lees die antwoorde en probeer weer.`, got: (s, n, b) => `${s} uit ${n}. Die plakker is joune! Kry ${b} om dit te laat blink.`, shine: (s, n) => `${s} uit ${n}. Jy het ’n blink plakker verdien!`,
    label: { no: 'nog nie verdien nie', yes: 'verdien', shiny: 'blink' }, turn: 'Beweeg die plakker' }
};
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const save = d => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} };
const state = b => b >= SHINE ? 'shiny' : b >= EARN ? 'yes' : 'no';

/* The page's printed background: flat shapes, one scene per strand. */
const SCENES = {
  earth: `<svg class="al-art" viewBox="0 0 600 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="#fff">${[[40, 96, 3], [118, 40, 2], [214, 118, 2], [500, 70, 3], [566, 180, 2], [30, 262, 2], [548, 300, 3], [70, 372, 2], [420, 34, 2]].map(s => `<circle cx="${s[0]}" cy="${s[1]}" r="${s[2]}"/>`).join('')}</g>
    <path d="M0 470Q90 440 190 462T390 452T600 470V640H0Z" fill="#4f9a4d"/><path d="M0 492Q90 464 190 486T390 476T600 494V640H0Z" fill="#b9793d"/><path d="M0 536Q130 516 260 532T600 528V640H0Z" fill="#8d5a34"/><path d="M0 588Q160 570 320 586T600 580V640H0Z" fill="#643f28"/>
    <g fill="none" stroke="#e8c58d" stroke-width="4" stroke-linecap="round"><path d="M28 516h20M330 506h14M560 512h16"/></g></svg>`
};

let box, big, info, tried = null;
function build(el, pg, ref, lang) {
  const af = lang === 'af' ? 1 : 0, w = W[lang], d = read(), me = pg.list.find(x => x[0] === ref);
  el.innerHTML = `<div class="al" style="--page:${pg.page}">${SCENES[pg.scene]}<p class="al-h"><b>${pg.name[af]}</b><span>${pg.term[af]}</span></p>
    <div class="al-mid"><button type="button" class="al-big" aria-label="${w.turn}"><span class="al-slot"></span><span class="al-st"><img class="sh" src="${ST(me[2])}" alt=""><img class="co" src="${ST(me[2])}" alt=""><i style="--m:url(${ST(me[2])})"></i></span></button><p class="al-n"><b>${me[1]}</b> ${me[3 + af]}</p></div>
    <div class="al-row">${pg.list.filter(x => x !== me).map(x => { const s = state((d[x[0]] || {}).best); return `<a href="/science-sage/gr5/${x[0].split(':')[2]}${af ? '.af' : ''}.html" class="al-s ${s}"><img src="${ST(x[2])}" alt=""><span>${x[3 + af]}<i>, ${w.label[s]}</i></span></a>`; }).join('')}</div></div>`;
  big = el.querySelector('.al-big');
  // The sticker leans towards the pointer, and the shine moves over it as if it were held up to a lamp.
  const lean = (x, y) => { big.style.setProperty('--x', x.toFixed(2)); big.style.setProperty('--y', y.toFixed(2)); };
  el.onpointermove = e => { const b = big.getBoundingClientRect(); lean(Math.max(-1, Math.min(1, (e.clientX - b.left) / b.width * 2 - 1)), Math.max(-1, Math.min(1, (e.clientY - b.top) / b.height * 2 - 1))); };
  el.onpointerleave = () => lean(0, 0);
  big.onclick = () => { big.classList.remove('hop'); void big.offsetWidth; big.classList.add('hop'); };
}
/* The practice panel already marks itself; its score banner tells us the result. */
function watch(ref, repaint) {
  const b = document.getElementById('scoreBanner'); if (!b || b.dataset.al) return; b.dataset.al = 1;
  new MutationObserver(() => {
    const m = /(\d+)\s*\/\s*(\d+)/.exec(document.getElementById('scoreNum').textContent);
    if (!b.classList.contains('show') || !m) return;
    tried = [+m[1], +m[2]];
    const d = read(), e = d[ref] = d[ref] || {}, was = state(e.best); e.best = Math.max(e.best || 0, tried[0] / tried[1]); save(d);
    if (state(e.best) !== was) { big.classList.remove('stick'); void big.offsetWidth; big.classList.add('stick'); }
    let go = document.querySelector('.al-again');
    if (!go) { go = document.createElement('button'); go.type = 'button'; go.className = 'al-again btn print-btn'; go.textContent = W[info.lang].again; b.after(go); go.onclick = again; }
    go.hidden = false; repaint();
  }).observe(b, { attributes: true, attributeFilter: ['class'] });
}
function again() { // the page's own questions, from the start
  try { score = 0; answered = new Array(QUESTIONS.length).fill(false); buildPractice(); } catch (e) { location.reload(); return; }
  tried = null; document.getElementById('scoreBanner').classList.remove('show'); document.querySelector('.al-again').hidden = true; scrollTo(0, 0); info.repaint();
}
window.MLLook = { name: 'album', css: '/assets/album/lesson.css', fonts: 'https://fonts.googleapis.com/css2?family=Chelsea+Market&family=Atkinson+Hyperlegible+Next:ital,wght@0,400;0,500;0,700;1,400&display=swap' };
window.MLStage = ref => {
  const pg = Object.values(PAGES).find(p => p.list.some(x => x[0] === ref)), les = LESSONS[ref]; if (!pg || !les) return null;
  return {
    colour: pg.colour, subject: pg.subject, done: pg.done, lessons: pg.list.map(x => x[0]), names: Object.fromEntries(pg.list.map(x => [x[0], [x[3], x[4]]])), slider: false, split: '.try-box', start: () => 0,
    paint(el, o) {
      info = o; const af = o.lang === 'af' ? 1 : 0, w = W[o.lang], d = read(), e = d[ref] = d[ref] || {};
      if (box !== el) {
        box = el; build(el, pg, ref, o.lang); watch(ref, o.repaint);
        document.querySelectorAll('.lesson-body .fact .ic').forEach((x, i) => { if (les.facts[i]) x.innerHTML = `<img src="${ST(les.facts[i])}" alt="" style="width:100%;height:100%;object-fit:contain">`; });
      }
      const seen = new Set(e.seen || []); if (o.parts.length > 2 && !seen.has(o.part)) { seen.add(o.part); e.seen = [...seen]; save(d); }
      const st = state(e.best), f = st !== 'no' ? 1 : o.parts.length < 3 ? .12 : Math.min(1, seen.size / o.parts.length); // the free preview is a single part
      big.style.setProperty('--f', f.toFixed(3)); big.className = big.className.replace(/\b(no|yes|shiny)\b/g, '').trim() + ' ' + st;
      const n = (typeof QUESTIONS !== 'undefined' && QUESTIONS.length) || 6, a = Math.ceil(n * EARN), b = Math.ceil(n * SHINE);
      if (/practice/.test(o.id)) return !tried ? w.practice(a, b, n) : tried[0] / tried[1] >= SHINE ? w.shine(...tried) : tried[0] / tried[1] >= EARN ? w.got(...tried, b) : w.miss(...tried, a);
      return /explore|simulate/.test(o.id) ? w.explore : /workbook/.test(o.id) ? w.workbook : (les.say[o.part] || les.say[0])[af];
    }
  };
};
})();
