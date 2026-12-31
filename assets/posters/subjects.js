/* The Magic Lab — subjects.html: one poster per subject, then one per topic, for Grades 10–12.
   Drawings: drawings.js. Topics and their lessons: topics.js. Subjects, drawings and progress: shared.js. Lesson names: lessons.js (written by
   scripts/check-posters.js). Afrikaans: af.js, loaded only when it is needed. */
(function () {
'use strict';
const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
const esc = t => String(t).replace(/&(?!shy;)/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const get = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } }, put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const T = window.ML_TOPICS, EXTRA = window.ML_TOPIC_EXTRA, NAMES = window.ML_POSTER_LESSONS;

const X = window.MLTopics, { SUBJECTS, say, needAf, art, svg, drawings, ieb, lessonState, topicState, nextLesson } = X;
// Everything else for the subject: calculators, simulations, toolboxes.
const TOOL = { maths: g => ['Mathematics', `/math-magician/gr${g}/index.html`], phys: () => ['Science', '/science-sage/index.html'], life: () => ['Science', '/science-sage/index.html'], it: () => ['Java for IT', '/code-conjurer.html'], cat: () => ['CAT, IT and Coding', '/computer-codex.html'], egd: () => ['Engineering Graphics and Design', '/drawing-druid/index.html'], ai: g => ['How AI Works', `/ai-oracle.html?g=${g}`] };
const WORDS = {
  en: { states: ['Not started', 'Busy', 'Done'], act: ['Start', 'Carry on', 'Revise'], grade: 'Grade', back: 'Back', change: 'Change subjects', subjects: 'Subjects', yours: 'Your subjects', choose: 'Choose two to four.', save: 'Save', other: 'Afrikaans', notebook: 'Notebook', cards: 'Flashcards', tests: 'Tests', planner: 'Exam planner', timer: 'Timer', tools: 'All tools', slide: 'Change the drawing', signin: 'Sign in', all: t => 'All of ' + t,
    count: (g, d, n) => `Grade ${g}, ${d} of ${n} done`, topics: (g, n) => `Grade ${g}, ${n} topics`, lessons: n => n + ' lessons', drawings: (d, n) => d ? `${d} of ${n} drawings done` : n + ' drawings', shut: 'Show the drawing', whole: 'For the whole subject', hw: n => `Homework (${n})`, study: 'Study tools', title: 'Grade 10–12 subjects' },
  af: { states: ['Nog nie begin nie', 'Besig', 'Klaar'], act: ['Begin', 'Gaan voort', 'Hersien'], grade: 'Graad', back: 'Terug', change: 'Verander vakke', subjects: 'Vakke', yours: 'Jou vakke', choose: 'Kies twee tot vier.', save: 'Stoor', other: 'English', notebook: 'Notaboek', cards: 'Flitskaarte', tests: 'Toetse', planner: 'Eksamenbeplanner', timer: 'Tydhouer', tools: 'Alle hulpmiddels', slide: 'Verander die tekening', signin: 'Meld aan', all: t => 'Alles in ' + t,
    count: (g, d, n) => `Graad ${g}, ${d} van ${n} klaar`, topics: (g, n) => `Graad ${g}, ${n} onderwerpe`, lessons: n => n + ' lesse', drawings: (d, n) => d ? `${d} van ${n} tekeninge klaar` : n + ' tekeninge', shut: 'Wys die tekening', whole: 'Vir die hele vak', hw: n => `Huiswerk (${n})`, study: 'Studiehulp', title: 'Graad 10–12-vakke' }
};

const url = new URLSearchParams(location.search), senior = g => T[g] ? +g : 0;
let lang = get('ml_lang') === 'af' ? 'af' : 'en', W = WORDS[lang];
let G = senior(url.get('g')) || senior(window.MLGrade && MLGrade.get()) || 12;
let mine = String(get('ml-subjects', '')).split(',').filter(k => SUBJECTS[k] && !SUBJECTS[k][3]); if (mine.length < 2) mine = ['maths', 'phys', 'life'];
let sub = null, pick = 0, open = false, picked = false;

/* ── Language ── */
X.lang = lang;
const topicName = X.name;
const subjectName = k => SUBJECTS[k][lang === 'af' ? 1 : 0];
const lessonName = r => { const n = NAMES[r] || [r]; return (lang === 'af' && n[1]) || n[0]; };

/* ── Lessons ── */
function href(r) {
  const [t, g, ...k] = r.split(':'), key = k.join(':');
  if (t === 'mm') return `/math-magician/gr${g}/index.html?topic=${key}`;
  if (t === 'ss') return `/science-sage/gr${g}/${key}${lang === 'af' ? '.af' : ''}.html`;
  if (t === 'ao') return `/ai-oracle.html?g=${G}&lesson=${key}`;
  if (t === 'cc') return '/computer-codex.html?key=' + encodeURIComponent(key);
  if (t === 'cj') return `/code-conjurer.html?grade=${g}&lesson=${encodeURIComponent(key)}`;
  return `/drawing-druid/chapters/${g}.html`;
}
const now = k => X.now(G, k); // the topic to open first

/* ── Screen 1: the subjects ── */
function home() {
  const wall = $('.wall'); wall.style.setProperty('--n', mine.length); wall.classList.toggle('n4', mine.length === 4);
  wall.innerHTML = mine.map(k => { const t = T[G][k][now(k)], a = art(t, t[2]);
    return `<button class="po" data-k="${k}" style="--c:${SUBJECTS[k][2]}">${svg(a[0], t)}<span class="f"><span class="big">${subjectName(k)}</span><span class="tp">${topicName(t)}</span><span class="cap">${esc(a[1])}</span></span></button>`; }).join('');
}
function chrome() {
  W = WORDS[lang]; document.documentElement.lang = lang === 'af' ? 'af' : 'en-ZA';
  $$('[data-w]').forEach(e => { e.textContent = W[e.dataset.w]; });
  $('.low').setAttribute('aria-label', W.study); $('.gr').setAttribute('aria-label', W.grade); $('#lg').lang = lang === 'af' ? 'en' : 'af';
  $$('.gr button').forEach(b => { b.setAttribute('aria-pressed', b.dataset.g == G); b.setAttribute('aria-label', W.grade + ' ' + b.dataset.g); });
  const s = $('.top button.ml-auth-btn'); if (s && !s.querySelector('.ml-user-chip')) s.textContent = W.signin;
  document.title = (sub ? subjectName(sub).replace(/&shy;/g, '') + ', ' + W.grade + ' ' + G : W.title) + ' | The Magic Lab';
}

/* ── Screen 2: one subject's topics ── */
const colour = t => X.learner ? topicState(t) : 2; // nobody signed in: show every poster in colour
const tally = () => { const L = T[G][sub]; return X.learner ? W.count(G, L.filter(t => topicState(t) === 2).length, L.length) : W.topics(G, L.length); };
function subject() {
  const L = T[G][sub], n = L.length, el = $('#sub'), tool = TOOL[sub](G);
  el.style.setProperty('--c', SUBJECTS[sub][2]);
  el.innerHTML = `<div class="hd"><button class="bk">${W.back}</button><h1>${subjectName(sub)}</h1><p>${tally()}</p><a href="${tool[1]}">${W.all(tool[0])}</a></div><section class="on"></section><div class="set" style="--k:${n == 16 ? 4 : n > 12 ? 5 : n > 10 ? 4 : n > 8 ? 5 : 4};--m1:4">${L.map((t, i) => `<button class="s${colour(t)}" data-i="${i}">${svg(art(t, t[2])[0], t)}<span><span class="big">${topicName(t).replace(/^Electro(?=dyn|chem)/, 'Electro&shy;')}</span><small>${X.learner ? W.states[topicState(t)] : ''}</small></span></button>`).join('')}</div>`;
  panel();
}
function row(r) {
  const s = lessonState(r), a = r.startsWith('dd:') ? drawings(r).length : 0;
  return `<li><a href="${esc(href(r))}"><span>${ieb(r) ? 'IEB: ' : ''}${esc(lessonName(r))}</span><span>${a ? W.drawings(0, a) : X.learner && s ? W.states[s] : ''}</span></a></li>`;
}
function panel() {
  const t = T[G][sub][pick], o = $('.on'), extra = EXTRA[G][sub] || [], many = t[4].length + extra.length > 1, next = nextLesson(t), dd = next.startsWith('dd:') ? drawings(next) : null;
  $$('.set button').forEach(b => b.setAttribute('aria-pressed', b.dataset.i == pick));
  o.classList.toggle('open', open && many);
  const act = W.act[X.learner ? topicState(t) : 0], a = art(t, t[2]);
  o.innerHTML = (open && many ? `<div class="ls"><ol>${t[4].map(row).join('')}</ol>${extra.length ? `<h3>${W.whole}</h3><ul>${extra.map(row).join('')}</ul>` : ''}</div>` : svg(a[0], t))
    + `<div class="f"><h2>${topicName(t)}</h2>${open && many ? '' : `<input type="range" min="0" max="1" step=".005" value="${t[2]}" aria-label="${W.slide}"><p class="cap" aria-live="polite">${esc(a[1])}</p>`}
    <div class="act"><a class="go" href="${esc(href(next))}"><span>${act}${dd ? `<span class="nm">: ${W.drawings(dd.filter(x => X.drawn.has(x)).length, dd.length)}</span>` : t[4].length > 1 ? `<span class="nm">: ${esc(lessonName(next))}</span>` : ''}</span></a>${many ? `<button class="more" aria-expanded="${open}">${open ? W.shut : W.lessons(t[4].length + extra.length)}</button>` : ''}</div></div>`;
  const inp = o.querySelector('input'); if (inp) inp.oninput = () => { const d = art(t, +inp.value); o.querySelector('svg').innerHTML = d[0]; o.querySelector('.cap').textContent = d[1]; };
}

/* ── Moving between them. The address holds the grade, subject and topic, so Back from a lesson returns here. ── */
const address = () => '?g=' + G + (sub ? '&s=' + sub + (picked ? '&t=' + (pick + 1) : '') : '');
function route() {
  const q = new URLSearchParams(location.search), s = q.get('s'), t = +q.get('t');
  G = senior(q.get('g')) || G; sub = SUBJECTS[s] ? s : null; open = false;
  if (sub) { picked = t > 0 && t <= T[G][sub].length; pick = picked ? t - 1 : now(sub); }
  $('#home').hidden = !!sub; $('#sub').hidden = !sub;
  chrome(); if (sub) { $('.wall').innerHTML = ''; subject(); } else { $('#sub').innerHTML = ''; home(); }
}
addEventListener('popstate', route);
$('.wall').onclick = e => { const b = e.target.closest('.po'); if (!b) return; sub = b.dataset.k; picked = false; history.pushState({ in: 1 }, '', address()); route(); $('.bk').focus({ preventScroll: true }); };
// Move across a poster and its one value changes with you.
$('.wall').addEventListener('pointermove', e => {
  const b = e.target.closest('.po'); if (!b || e.pointerType === 'touch') return;
  const r = b.getBoundingClientRect(), k = b.dataset.k, a = art(T[G][k][now(k)], Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)));
  b.querySelector('svg').innerHTML = a[0]; b.querySelector('.cap').textContent = a[1];
});
$('#sub').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.matches('.bk')) { const k = sub; if (history.state && history.state.in) history.back(); else { sub = null; history.replaceState(null, '', address()); route(); } setTimeout(() => { const x = $(`.po[data-k=${k}]`); if (x) x.focus({ preventScroll: true }); }, 60); }
  else if (b.matches('.more')) { open = !open; panel(); $('.more').focus({ preventScroll: true }); }
  else if (b.dataset.i) { pick = +b.dataset.i; picked = true; history.replaceState(history.state, '', address()); panel(); }
};
$('.gr').onclick = e => { const b = e.target.closest('button'); if (!b) return; G = +b.dataset.g; if (window.MLGrade) MLGrade.set(G); history.replaceState(null, '', address()); route(); };
$('#lg').onclick = () => { lang = X.lang = lang === 'af' ? 'en' : 'af'; put('ml_lang', lang); needAf().then(route); };

/* ── Choosing subjects ── */
const d = $('dialog'), limit = () => { const c = [...d.querySelectorAll('input')], n = c.filter(x => x.checked).length; c.forEach(x => { x.disabled = !x.checked && n >= 4; }); d.querySelector('button').disabled = n < 2; };
$('#ch').onclick = () => { d.querySelector('.l').innerHTML = Object.keys(SUBJECTS).filter(k => !SUBJECTS[k][3]).map(k => `<label style="--c:${SUBJECTS[k][2]}"><input type="checkbox" value="${k}" ${mine.includes(k) ? 'checked' : ''}><i></i>${subjectName(k).replace(/&shy;/g, '')}</label>`).join(''); limit(); d.showModal(); };
d.onchange = limit; d.querySelector('button').onclick = () => { mine = [...d.querySelectorAll('input:checked')].map(x => x.value); put('ml-subjects', mine.join(',')); d.close(); home(); };

/* ── The learner ── */
let who = null;
async function person() {
  const A = window.MagicLabAuth, p = A && A.getProfile && A.getProfile();
  if (who === ((p && p.id) || '')) return; who = (p && p.id) || '';
  try { await X.progress(); } catch (e) { console.warn('[subjects] progress', e); X.learner = false; }
  const keep = pick, o = open, f = document.activeElement && document.activeElement.className;
  route(); if (sub && (picked || o)) { pick = keep; open = o; panel(); } if (f === 'bk' && $('.bk')) $('.bk').focus({ preventScroll: true });
  homework();
}
async function homework() {
  const a = $('.hw'), M = window.MagicLabAssignments; let n = 0;
  if (X.learner && M) n = (await M.getMyAssignments().catch(() => [])).filter(x => !x.done).length;
  a.hidden = !n; if (n) a.textContent = W.hw(n > 9 ? '9+' : n);
}
['magiclab:auth:ready', 'magiclab:auth:change'].forEach(n => document.addEventListener(n, () => setTimeout(person, 0)));
document.addEventListener('magiclab:assignments:ready', homework);
// The grade on a learner's profile arrives after sign-in; a grade in the address wins.
document.addEventListener('ml-grade', e => { const g = senior(e.detail.grade); if (g && g !== G && !new URLSearchParams(location.search).get('g')) { G = g; route(); } });
addEventListener('pageshow', e => { if (e.persisted) { who = null; person(); } });

needAf().then(() => { route(); if (window.MagicLabAuth && MagicLabAuth.getProfile && MagicLabAuth.getProfile()) person(); });
})();
