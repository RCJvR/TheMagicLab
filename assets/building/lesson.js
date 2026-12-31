/* The Magic Lab — a room of the science building beside a Grade 7–9 lesson. Loads before /assets/posters/lesson.js, which does the rest.
   On the wall hangs an exhibit about the lesson, worked with the slider (exhibits-7.js, -8.js, -9.js, exhibits-tech.js for Tech Tower, exhibits-code-7.js and -8.js for Computer Codex, and exhibits-ai.js for AI Oracle, and exhibits-maths-7.js, -8.js, -9.js for Math Magician). The window shows the sky at this hour,
   with the real sunrise, sunset and Moon for Johannesburg. Things on the bench get their colour as the parts are opened, and once every
   practice question is answered the room stays lit. The Grade 8 circuits lesson has a room of its own: circuit.js. */
(function () {
'use strict';
const R = window.MLRooms, ST = R.sticker;
const W = {
  en: { explore: 'Guess first, then use the simulation to find out.', practice: 'Answer all the questions and this room stays lit in the building.', done: 'Every question is answered. This room stays lit.', workbook: 'Write in your exercise book.', quiz: 'Score 70% or more and this room stays lit in the building.', mDone: 'This room stays lit in the building.', mPractice: (a, n) => `Get ${a} out of ${n} and this room stays lit in the building.`, mGot: (x, n) => `${x} out of ${n}. This room stays lit.`, mMiss: (x, n, a) => `${x} out of ${n}. Get ${a} to light this room. Try again whenever you like.`, mTool: 'Try it out yourself.', answers: 'Do the workbook first, then check your answers here.', passed: 'You passed the quiz. This room stays lit.', sw: 'Room light', win: 'See another time of day', slide: 'Work the exhibit', example: 'Worked example', follow: 'Follow the steps of this example.' },
  af: { explore: 'Raai eers, en gebruik dan die simulasie om uit te vind.', practice: 'Beantwoord al die vrae en hierdie kamer bly verlig in die gebou.', done: 'Elke vraag is beantwoord. Hierdie kamer bly verlig.', workbook: 'Skryf in jou oefeningboek.', quiz: 'Kry 70% of meer en hierdie kamer bly verlig in die gebou.', mDone: 'Hierdie kamer bly verlig in die gebou.', mPractice: (a, n) => `Kry ${a} uit ${n} reg en hierdie kamer bly verlig in die gebou.`, mGot: (x, n) => `${x} uit ${n}. Hierdie kamer bly verlig.`, mMiss: (x, n, a) => `${x} uit ${n}. Kry ${a} reg om hierdie kamer te verlig. Probeer weer wanneer jy wil.`, mTool: 'Probeer dit self.', answers: 'Doen eers die werkboek en kyk dan hier na jou antwoorde.', passed: 'Jy het die vasvra geslaag. Hierdie kamer bly verlig.', sw: 'Kamerlig', win: 'Sien ’n ander tyd van die dag', slide: 'Werk met die uitstalling', example: 'Uitgewerkte voorbeeld', follow: 'Volg die stappe van hierdie voorbeeld.' }
};
function svg(w, ex) {
  return `<svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice">
<defs><clipPath id="rm-w"><rect x="34" y="62" width="150" height="176"/></clipPath><clipPath id="rm-x"><rect x="244" y="50" width="340" height="300"/></clipPath><linearGradient id="rm-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0"/><stop offset=".55"/><stop offset="1"/></linearGradient></defs>
<rect class="wall" x="-400" y="-500" width="1400" height="1100"/><path class="trim" d="M-400 0H1000V14H-400Z"/>
<g class="win" role="button" tabindex="0" aria-label="${w.win}"><rect class="wood" x="22" y="50" width="174" height="200"/><g clip-path="url(#rm-w)"><rect x="34" y="62" width="150" height="176" fill="url(#rm-s)"/><g class="sky"></g>
<path class="hill" d="M34 212L64 188H108L126 204L158 194L184 206V238H34Z"/><g class="town"><path d="M44 238V220H64V238M74 238V212H90V238M102 238V224H130V238M142 238V216H164V238"/><g class="tw"><path d="M50 226h5v5h-5zM79 218h5v5h-5zM107 229h5v5h-5zM119 229h5v5h-5zM149 222h5v5h-5z"/></g></g></g><path class="bar" d="M109 62V238M34 148H184"/><rect class="wood" x="14" y="242" width="190" height="14"/><image class="vis" x="128" y="168" width="76" height="80"/></g>
<g class="clock"><circle cx="70" cy="308" r="30"/><path class="hh"/><path class="mh"/></g>
<g class="switch" role="button" tabindex="0" aria-label="${w.sw}"><rect x="122" y="262" width="76" height="92" fill="transparent"/><rect class="plate" x="134" y="270" width="52" height="76" rx="8"/><rect x="147" y="286" width="26" height="44" rx="4" fill="#26313d"/><rect class="knob" x="150" y="288" width="20" height="20" rx="3"/></g>
<rect class="wood" x="232" y="38" width="364" height="324"/><rect x="244" y="50" width="340" height="300" fill="${ex.bg}"/><g clip-path="url(#rm-x)"><g class="ex" transform="translate(244 50)"></g></g>
<path class="cone" d="M334 26H494L640 440H188Z"/><path class="tube" d="M330 14H498V26H330Z"/>
<path class="bench" d="M-400 440H1000V458H-400Z"/><path class="under" d="M-400 458H1000V1400H-400Z"/><path class="seam" d="M40 476H190V584H40ZM206 476H394V584H206ZM410 476H560V584H410ZM102 494H128M286 494H314M472 494H498"/>
${ex.on.split(' ').map((n, i) => `<image class="it" href="${ST(n)}" x="${22 + i * 116}" y="${i > 1 ? 366 : 360}" width="${i > 1 ? 80 : 86}" height="${i > 1 ? 80 : 86}"/>`).join('')}</svg>`;
}
/* Beside a worked example the board belongs to that example: its own drawing, step by step (examples-maths-9.js), or its title on a clear board. */
function board(x, own, w) {
  const M = R.kit.maths || { t: (x, y, s, z = 20, f = R.kit.CREAM) => R.kit.t(x, y, String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'), z, f) }, SUN = R.kit.SUN, f = own && own[x.at], d = f && f(x.step), e = x.key && R.examples && R.examples[x.key];
  if (e) return e(w === W.af); // Science: at the end of exhibits-8.js and -9.js
  if (d) return [(typeof x.at === 'string' ? '' : R.kit.code.rr(8, 8, 30, 30, SUN, 5) + M.t(23, 30, x.step + 1, 21, R.kit.INK)) + d[0], d[1], d[2]];
  const L = ['']; x.title.split(' ').forEach(s => { const k = L.length - 1; if (L[k] && (L[k] + ' ' + s).length > 21) L.push(s); else L[k] += (L[k] ? ' ' : '') + s; });
  const z = Math.min(30, 190 / L.length), y = 162 - (L.length - 1) * z * .62;
  return [(/example|voorbeeld/i.test(x.title) ? '' : M.t(170, 60, x.label || w.example, 21, SUN)) + L.map((s, k) => M.t(170, y + k * z * 1.24, s, z)).join(''), w.follow, w.follow];
}
let el = null, box, info = null, size, on = true, when = 0, timer, drawn = null, visit = new Set();
const q = s => el.querySelector(s), press = (n, f) => { n.onclick = f; n.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(e); } }; };
/* Tapping the window steps through sunrise, midday, sunset and night, then back to the real time. */
function sky() {
  const s = R.sky(when, 34, 62, 150, 176), hand = (a, r) => `M70 308L${(70 + Math.sin(a) * r).toFixed(1)} ${(308 - Math.cos(a) * r).toFixed(1)}`;
  el.querySelectorAll('#rm-s stop').forEach((x, i) => x.setAttribute('stop-color', s.colours[i])); q('.sky').innerHTML = s.svg;
  q('.hh').setAttribute('d', hand(s.m / 720 * 2 * Math.PI, 15)); q('.mh').setAttribute('d', hand(s.m % 60 / 60 * 2 * Math.PI, 22));
  q('.vis').setAttribute('href', ST(s.visitor)); box.style.setProperty('--day', s.day.toFixed(2));
}
function fit() { // which slice of the room fits this space
  const r = Math.max(1, el.clientWidth) / Math.max(1, el.clientHeight), h = 600 / r;
  q('svg').setAttribute('viewBox', h < 450 ? `${(r > 1.7 ? 300 : 414) - 215 * r} 24 ${430 * r} 430` : `0 ${Math.min(0, (640 - h) / 2)} 600 ${h}`); // wide and low: the exhibit and the bench; tall: more wall and more cupboard
}
function build(host, lang, ex, strand) {
  el = host; const w = W[lang]; el.innerHTML = `<div class="rm r-${strand}">${svg(w, ex)}</div>`; box = q('.rm');
  press(q('.switch'), () => { on = !on; info.repaint(); }); press(q('.win'), () => { when = (when + 1) % 5; sky(); });
  if (size) size.disconnect(); size = new ResizeObserver(() => el.querySelector('.rm') && fit()); size.observe(el); fit(); sky(); clearInterval(timer); timer = setInterval(() => when || !el.querySelector('.rm') || sky(), 30000);
}
/* Every question of the lesson's own practice panel, or of its quiz in AI Oracle, has its answer marked. */
function allMarked() { const a = [...document.querySelectorAll('#tab-practice .mc-options,.mlp-oracle #lessonContent .quiz-box')]; return a.length > 0 && a.every(x => x.querySelector('.correct,.chosen-correct,.wrong,.chosen-wrong')); }

/* Maths: a round of practice that ends with 70% or more lights the room. Mixed exam papers don't count for one topic. */
let round = null, tried = null, watching = false;
function watchMaths(g) {
  const p = document.getElementById('practicePanel'); if (!p || watching) return; watching = true;
  document.addEventListener('ml:answer', e => { if (round && !(window.MMExam && MMExam.active)) { round.n++; if (e.detail.ok) round.ok++; } });
  // Opening the practice starts it from question 1, so its score starts again too.
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#practiceTabBtn,#goToPractice')) topicScores[currentTopicId] = { correct: 0, total: 0 }; }, true);
  new MutationObserver(() => {
    if (window.MMExam && MMExam.active) { round = null; return; }
    if (!p.querySelector('.complete-banner')) { if (qIndex === 0 && !answered) { round = { id: currentTopicId, n: 0, ok: 0 }; if (tried) { tried = null; repaint(); } } return; }
    if (!round || round.id !== currentTopicId || !round.n) return;
    const n = R.find(g, String(round.id), 'mm').room[4], d = R.read(), k = `mm:${g}:${round.id}`, e = d[k] = d[k] || {};
    tried = [round.ok, n]; if (round.ok / n >= .7) e.done = true; R.save(d); round = null; repaint();
  }).observe(p, { childList: true });
}

window.MLLook = { name: 'room', css: '/assets/building/lesson.css', fonts: 'https://fonts.googleapis.com/css2?family=Lilita+One&family=Atkinson+Hyperlegible+Next:ital,wght@0,400;0,500;0,700;1,400&display=swap' };
/* The lesson in this room. Computer Codex changes lesson without loading a new page, so this can change too. */
let now = null;
const repaint = () => { if (now && info) info.repaint(); };
document.addEventListener('ml-rooms', repaint);
document.addEventListener('click', e => { if (!now || now.maths || !e.target.closest || !e.target.closest('.mc-opt,.quiz-opt')) return; setTimeout(() => {
  if (!now) return; const { ref, g, file, tool } = now;
  if (tool === 'computer-codex') return repaint(); // that quiz has a pass mark, and reports its own result
  if (!allMarked()) return; const d = R.read(), x = d[ref] = d[ref] || {}; if (!x.done) { x.done = true; R.save(d); }
  const M = window.MLResults, r = M && M.lesson(tool, +g, file); if (r && !r.done) M.finished(tool, +g, file); // some practice panels have no closing banner to report it
  repaint(); }, 60); });
window.MLStage = ref => {
  const [t, n, ...k] = ref.split(':'), file = k.join(':'), ai = t === 'ao', code = t === 'cc' || ai, tech = t === 'tt', mm = t === 'mm', at = (t === 'ss' || tech || code || (mm && window.ML_MATHS)) && R.find(n, file, t); now = null; if (!at) return null;
  const g = code && n === '8' && ((ai && +new URLSearchParams(location.search).get('g')) || (window.MLGrade && MLGrade.get())) === 9 ? 9 : n, map = R.map(t)[g], tool = R.tool(t), ex = R.ex(g, at.room), own = t === 'ss' && window.MLRoom; if (!own && !ex) return null;
  const all = map.flat(), id = x => R.ref(g, x), mf = mm && ML_MATHS_FLOORS[g][at.floor], strand = mm ? mf[0] : tech ? file.split('/')[0] : ai ? ML_AI_FLOORS[at.floor][0] : code ? ML_CODE_FLOORS[g][at.floor][0] : R.FLOORS[at.floor].id;
  if (mm && !ex.on) ex.on = mf[5]; now = { ref, g, file, tool, maths: mm }; if (mm) tried = null; visit = new Set(); info = null;
  return {
    colour: '#ffcb45', subject: mm ? [`Grade ${g} maths`, `Graad ${g}-wiskunde`, `/building.html?g=${g}&s=maths`] : tech ? ['Technology', 'Tegnologie', `/tech-tower/index.html?g=${g}`] : ai ? ['How AI works', 'Hoe KI werk', `/building.html?g=${g}&s=ai`] : code ? [`Grade ${g} coding`, `Graad ${g}-kodering`, `/building.html?g=${g}&s=code`] : [`Grade ${g} building`, `Graad ${g}-gebou`, `/building.html?g=${g}`], done: tech ? ['Back to the Technology tower', 'Terug na die Tegnologietoring'] : ['Back to the building', 'Terug na die gebou'],
    lessons: (tech ? all : map[at.floor]).map(id), order: all.map(id), names: Object.fromEntries(all.map(x => [id(x), [x[1], x[2]]])), split: mm ? '.g4-sim,.g8-sim' : code ? '' : '.try-box',
    slider: own ? own.slider : { steps: 100, label: [W.en.slide, W.af.slide] }, start: own ? own.start : (i, n) => n > 1 ? i / (n - 1) : .5,
    paint(host, o) {
      info = o; const w = W[o.lang], af = o.lang === 'af' ? 1 : 0, d = R.read(), e = d[ref] = d[ref] || {}, seen = new Set(e.seen || []), n0 = seen.size;
      if (o.parts.length > 2) visit.add(o.part); visit.forEach(x => seen.add(x)); if (seen.size !== n0) { e.seen = [...seen]; R.save(d); }
      if (mm && typeof completed !== 'undefined') { let more = false; completed.forEach(i => { const k = `mm:${g}:${i}`, y = d[k] = d[k] || {}; if (!y.done) y.done = more = true; }); if (more) R.save(d); } // topics finished before, from the learner's account
      const done = R.done(g, file, d, t);
      if (own) return own.paint(host, o, done, o.parts.length > 2 ? seen : new Set([0]));
      if (el !== host || host.dataset.room !== ref || !host.querySelector('.rm')) { build(host, o.lang, ex, strand); host.dataset.room = ref; drawn = null; if (mm) watchMaths(+g); }
      const v = o.example ? board(o.example, (R.examples || {})[`m${g}-${file}`], w) : ex.at(o.value); if (mm || t === 'ss') box.closest('.mlp-po').classList.toggle('ex-on', !!o.example); if (v[0] !== drawn) { drawn = v[0]; q('.ex').innerHTML = drawn; }
      const k = done ? 5 : Math.max(1, Math.ceil(seen.size / o.parts.length * 5 - .01));
      el.querySelectorAll('.it').forEach((x, i) => x.classList.toggle('on', i < k));
      box.classList.toggle('open', !on); box.style.setProperty('--l', on ? (.2 + k * .075).toFixed(2) : 0); box.style.setProperty('--b', on ? (.3 + k * .14).toFixed(2) : 0);
      q('.switch').setAttribute('aria-pressed', on); q('.knob').setAttribute('y', on ? 289 : 307);
      if (mm) {
        const n = at.room[4], a = Math.ceil(n * .7); if (/practice/.test(o.id)) return tried ? (tried[0] < a ? w.mMiss(...tried, a) : w.mGot(...tried)) : done ? w.mDone : w.mPractice(a, n);
        return /workbook/.test(o.id) ? w.workbook : /answerKey/.test(o.id) ? w.answers : ((o.parts[o.part] || {}).nodes || []).some(x => x.matches('.g4-sim,.g8-sim')) ? w.mTool : v[1 + af];
      }
      return o.quiz ? (ai ? (done ? w.done : w.practice) : done ? w.passed : w.quiz) : /practice/.test(o.id) ? (done ? w.done : w.practice) : /explore|simulate|build/.test(o.id) ? w.explore : /workbook/.test(o.id) ? w.workbook : v[1 + af];
    }
  };
};
})();
