#!/usr/bin/env node
// Skills Seer teacher check: writes assets/skills-seer/index.json (every subject, grade and topic)
// and one assets/skills-seer/<subject>-<grade>.json per grade, with that grade's questions and support.
//
// Everything already on the site is read from the site itself, so the check follows the lessons:
//   Mathematics            math-magician/grN/chM.js questions, chM.help.js worked solutions
//   Sciences               the QUESTIONS in each Science Sage lesson, plus assets/question-bank
//   Technology             the QUESTIONS in each Tech Tower lesson
//   CoRo, CAT, IT          the Computer Codex quizzes, and the Java Genie tutorial quizzes
//   Refreshers             Memory Mirror cards, or the "callout" boxes in a lesson
//   Extra questions        the module quizzes in assets/dashboard-teacher.js
// What the site does not have is written by hand in scripts/skills-seer/*.js.
//
// Run after changing lessons, cards or questions:  node scripts/build-skills-seer.js
// Then:                                            node scripts/check-skills-seer.js
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..') + '/', OUT = ROOT + 'assets/skills-seer/';
const read = f => fs.readFileSync(ROOT + f, 'utf8'), json = f => JSON.parse(read(f));
const list = process.argv.includes('--list');
const MAX_Q = 24, MAX_CARDS = 10;

/* ── text helpers ─────────────────────────────────────────────────── */
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ', rarr: '→', larr: '←', times: '×', divide: '÷', minus: '−', deg: '°', mdash: '—', ndash: '–', hellip: '…', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', sup2: '²', sup3: '³', ge: '≥', le: '≤', ne: '≠', pi: 'π', theta: 'θ', Delta: 'Δ', Omega: 'Ω', middot: '·', frac12: '½', eacute: 'é' };
const decode = s => String(s).replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (m, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&([a-zA-Z]+\d?);/g, (m, n) => ENT[n] || m);
// Text shown as plain text on the page: sub/superscripts survive as Unicode or ^( ).
const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '+': '⁺', '-': '⁻', '−': '⁻', n: 'ⁿ' };
const SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉', n: 'ₙ' };
const conv = (map, open) => (m, x) => [...decode(x)].every(c => map[c]) ? [...decode(x)].map(c => map[c]).join('') : open + x;
const plain = s => decode(String(s == null ? '' : s).replace(/<sup>([^<]*)<\/sup>/g, conv(SUP, '^')).replace(/<sub>([^<]*)<\/sub>/g, conv(SUB, '_')).replace(/<br\s*\/?>/g, ' ').replace(/<[a-zA-Z/!][^>]*>/g, '')).replace(/🧩\s*/gu, '').replace(/^Q\d+\s*[:.]\s*/, '').replace(/\s+/g, ' ').trim();
const slug = s => plain(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* ── questions ────────────────────────────────────────────────────────
   { q, o, a, e }   multiple choice: options (right one is o[a]), explanation
   { q, in, alt, e }  typed maths answer
   h:1 = q, o and e are HTML (Math Magician); f:1 = keep the option order; l = lesson link index */
const FIXED = /\b(all|none|both|neither|either) of (the )?(above|these|them)\b|\bboth [A-D] and [A-D]\b|\b[A-D] and [A-D]\b|^(true|false)$/i;
const LETTER = /\b(option|answer|choice)s? \(?[A-E]\b/i;
const CONTEXT = /\b(in|from|on) the (simulation|sim|table above|diagram above|graph above|lesson)\b|\b(shown|pictured) (above|below)\b/i;
function mc(q, o, a, e, extra) {
  const html = extra && extra.h, T = html ? String : plain;
  if (!Array.isArray(o) || o.length < 2 || !o[a]) return null;
  const item = Object.assign({ q: T(q), o: o.map(T), a, e: T(e || '') }, extra);
  if (new Set(item.o).size !== o.length || LETTER.test(plain(item.q + ' ' + item.e)) || CONTEXT.test(plain(item.q))) return null;
  if (item.o.some(x => FIXED.test(plain(x)))) item.f = 1;
  return item;
}
const key = q => plain(q.q).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
function unique(qs) { const seen = new Set(); return qs.filter(q => q && !seen.has(key(q)) && seen.add(key(q))); }
// Too many questions: take them evenly from each lesson of the topic.
function cap(qs, n) {
  if (qs.length <= n) return qs;
  const by = new Map(); qs.forEach(q => { const k = q.l || 0; if (!by.has(k)) by.set(k, []); by.get(k).push(q); });
  const out = []; while (out.length < n) for (const g of by.values()) if (g.length && out.length < n) out.push(g.shift());
  return out;
}

/* ── sources ──────────────────────────────────────────────────────── */
function literal(src, at, open, close) {        // the JS array/object literal that starts at `at`
  for (let e = src.indexOf(close, at); e > 0; e = src.indexOf(close, e + 1)) {
    if (!/^\s*[;,)\n]/.test(src.slice(e + 1, e + 5))) continue;
    try { return vm.runInNewContext('(' + src.slice(at, e + 1) + ')', {}); } catch (x) { /* not the end yet */ }
  }
}
function lessonQuestions(file) {                // const QUESTIONS = [{text|q, opts, ans, exp|fb}, …] in a lesson page
  const s = read(file), out = [];
  for (const m of s.matchAll(/(?:const|let|var)\s+(\w*(?:qs|questions)\w*)\s*=\s*\[/gi)) {
    if (/ieb/i.test(m[1])) continue;
    const a = literal(s, m.index + m[0].length - 1, '[', ']');
    if (Array.isArray(a)) a.forEach(q => q && q.opts && out.push(mc(q.text || q.q, q.opts, q.ans, q.exp || q.fb)));
  }
  return out;
}
const callouts = (html, max) => [...html.matchAll(/<div class="(?:callout[^"]*|key-fact)"[^>]*>([\s\S]*?)<\/div>/g)].map(m => plain(m[1])).filter(t => t.length > 30 && t.length < 420).slice(0, max || MAX_CARDS);

const bank = {};
json('assets/question-bank/manifest.json').banks.forEach(b => {
  const f = json('assets/question-bank/' + b.file); if (!/^science-sage/.test(f.lesson || '')) return;
  (bank[f.lesson] = bank[f.lesson] || []).push(...f.items.filter(i => !i.svg && !i.fig && !i.img).map(i =>
    !i.type || i.type === 'mcq' ? mc(i.q, i.options, i.answer, i.explain) : i.type === 'tf' ? mc('True or false? ' + i.q, ['True', 'False'], i.answer ? 0 : 1, String(i.explain || '').replace(/^(True|False)\.\s*/, ''), { f: 1 }) : i.type === 'num' && !CONTEXT.test(i.q) ? { q: plain(i.q), in: String(i.answer), num: i.answer, tol: i.tol, unit: i.unit, e: plain(i.explain) } : null));
});

const cards = {};
json('assets/memory-mirror/manifest.json').groups.forEach(g => json('assets/memory-mirror/' + g.file).decks.forEach(d => { cards[g.path + '/' + d.lesson] = d.cards.map(c => [plain(c.q), plain(c.a), c.id]); }));

const dash = read('assets/dashboard-teacher.js');
const MODULES = literal(dash, dash.indexOf('{', dash.indexOf('TRAINING_MODULES')), '{', '}');
const modQ = id => { for (const t of Object.values(MODULES)) { const m = t.find(x => x.id === id); if (m) return m.quiz.map(q => mc(q.q, q.opts, q.ans, q.exp)); } throw Error('no module ' + id); };
const modName = id => { for (const [tool, t] of Object.entries(MODULES)) { const m = t.find(x => x.id === id); if (m) return { id, tool, t: plain(m.title) }; } };

const codex = {};                               // track → lessons with their quiz questions
{
  let src = read('assets/computer-codex.js'); src = src.slice(0, src.indexOf('// APP LOGIC')) + '\nglobalThis.__tracks = TRACKS;';
  const no = () => null, ctx = { window: {}, console, document: { getElementById: no, querySelector: no, querySelectorAll: () => [], addEventListener() {} } }; ctx.globalThis = ctx;
  vm.runInNewContext(read('assets/codex-gr7.js'), ctx); vm.runInNewContext(src, ctx);
  for (const [k, t] of Object.entries(ctx.__tracks)) codex[k] = t.lessons.map(l => ({ track: k, title: plain(l.title), unit: plain(l.unit), grade: +l.grade, u: '/computer-codex.html?key=' + l.key, q: htmlQuizzes(l.content, 'quiz-q', 'quiz-opt'), cards: callouts(l.content, 3) }));
}
function htmlQuizzes(html, qc, oc) {
  const out = [], re = new RegExp('(?:data-why="([^"]*)"[^>]*>\\s*)?<(?:div|p) class="' + qc + '">([\\s\\S]*?)</(?:div|p)>([\\s\\S]*?)<div class="quiz-feedback', 'g');
  for (const m of html.matchAll(re)) {
    const o = [...m[3].matchAll(new RegExp('<button class="' + oc + '" data-correct="(true|false)">([\\s\\S]*?)</button>', 'g'))];
    out.push(mc(m[2], o.map(x => x[2]), o.findIndex(x => x[1] === 'true'), decode(m[1] || '')));
  }
  return out;
}

/* ── hand-written parts: extra questions, what learners say, refreshers ── */
const HAND = {};
const dir = path.join(__dirname, 'skills-seer');
if (fs.existsSync(dir)) fs.readdirSync(dir).filter(f => /\.js$/.test(f)).sort().forEach(f => {
  for (const [id, v] of Object.entries(require(path.join(dir, f)))) { HAND[id] = HAND[id] || {}; for (const k in v) HAND[id][k] = Array.isArray(v[k]) ? (HAND[id][k] || []).concat(v[k]) : v[k]; }
});
const usedHand = new Set();
const EXPLAIN = require('./skills-seer-explanations.js');
const OPTIONS = require('./skills-seer-options.js');

/* ── topics ───────────────────────────────────────────────────────── */
const subjects = new Map();
function add(sid, sname, g, glabel, area, t) {
  if (!subjects.has(sid)) subjects.set(sid, { id: sid, name: sname, grades: new Map() });
  const G = subjects.get(sid).grades; if (!G.has(g)) G.set(g, { label: glabel, areas: new Map() });
  const A = G.get(g).areas; if (!A.has(area)) A.set(area, []);
  const h = HAND[t.id] || {}; usedHand.add(t.id);
  // `w`: wrong answers for a Memory Mirror card, so the question and right answer stay the site's own
  const fromCards = Object.entries(h.w || {}).map(([cid, wrong]) => { const c = (t.deck || []).find(x => x[2] === cid || x[2].endsWith('-' + cid)); if (!c) throw Error(t.id + ': no card ' + cid); return mc(c[0], [c[1].replace(/\.$/, ''), ...wrong], 0, c[1]); });
  const own = (h.q || []).map(([q, right, wrong, why]) => { const x = mc(q, [right, ...wrong], 0, why); if (!x) throw Error(t.id + ': bad question ' + q); return x; });
  const qs = cap(unique([...t.q, ...(h.mods || []).flatMap(modQ), ...fromCards, ...own]), MAX_Q);
  A.get(area).push({ id: t.id, name: t.name, q: qs, cards: (t.cards && t.cards.length ? t.cards : (t.deck || []).map(c => [c[0], c[1]])).concat(h.points || []).slice(0, MAX_CARDS), says: h.says || [], lessons: t.lessons, guide: (h.guide || []).map(modName), task: h.task || '' });
}

/* Mathematics: one topic per chapter */
const CH = (() => { const w = {}; vm.runInNewContext(read('lesson-catalog.js'), { window: w }); return w.ML_LESSON_CATALOG['math-magician']; })();
for (let g = 4; g <= 12; g++) for (let c = 1; fs.existsSync(ROOT + `math-magician/gr${g}/ch${c}.js`); c++) {
  let reg, help = {};
  vm.runInNewContext(read(`math-magician/gr${g}/ch${c}.js`), { MathMagician: { registerChapter: (a, o) => reg = o }, window: {}, document: {} });
  const hf = `math-magician/gr${g}/ch${c}.help.js`;
  if (fs.existsSync(ROOT + hf)) { const w = { MMHelp: { add: (a, b, d) => { help = d; } } }; w.window = w; vm.runInNewContext(read(hf), w); }
  const fp = q => q.type === 'mc' ? 'm' + (q.options || []).length + ':' + q.answer : 'i:' + String(q.answer).replace(/,/g, '.').replace(/[^0-9.\-\/]/g, '');
  const qs = [], lessons = [];
  reg.topics.forEach((t, ti) => {
    lessons.push({ t: plain(t.name), u: `/math-magician/gr${g}/index.html?topic=${t.id}` });
    (t.questions || []).forEach((q, i) => {
      if (!/^(mc|input)$/.test(q.type) || q.text.length > 6000) return;
      let h = (help[t.id] || [])[i]; if (h && h[1] !== fp(q)) h = null;
      const e = h ? (h[4] || []).join('<br>') : '';
      if (q.type === 'mc') { const x = mc(q.text, q.options, q.answer, e, { h: 1, l: ti }); qs.push(x); }
      else if (!CONTEXT.test(plain(q.text))) qs.push({ q: q.text, in: String(q.answer), alt: q.altAnswers, e, h: 1, l: ti });
    });
  });
  const deck = cards[`math-magician/gr${g}/ch${c}`] || [];
  const grp = CH.find(x => new RegExp(`Grade ${g}\\b`).test(x.group) && x.lessons.some(l => l.ref === `mm:${g}:${reg.topics[0].id}`));
  const name = grp ? plain(grp.group).replace(/^.*?(?:Chapter|Ch\.?) ?\d+\s*[:·—–-]\s*/, '') : reg.topics[0].name;
  add('maths', 'Mathematics', g, 'Grade ' + g, 'Chapters', { id: `ma-${g}-${c}`, name, q: qs, deck, lessons });
}

/* Sciences and Technology: one topic per lesson */
const STR = { life: 'Life and living', matter: 'Matter and materials', energy: 'Energy and change', earth: 'Planet Earth and beyond', physics: 'Physics', chemistry: 'Chemistry', structures: 'Structures', systems: 'Systems and control', mechanical: 'Mechanical systems', electrical: 'Electrical systems', processing: 'Processing' };
for (const [d, glob, pre] of [['science-sage', 'SS_LESSON_INDEX', 'sc'], ['tech-tower', 'TT_LESSON_INDEX', 'te']]) {
  const w = {}; vm.runInNewContext(read(d + '/lesson-index.js'), { window: w });
  for (const [g, m] of Object.entries(w[glob])) for (const [k, name] of Object.entries(m)) {
    const [strand, file] = k.split('/'), f = `${d}/gr${g}/${k}.html`; if (!fs.existsSync(ROOT + f)) continue;
    if (pre === 'te' && +g === 7) continue; // six questions a topic and no learner answers to reply to yet: too few for a check
    const S = pre === 'te' ? ['technology', 'Technology'] : +g <= 6 ? ['nst', 'Natural Sciences and Technology'] : +g <= 9 ? ['ns', 'Natural Sciences'] : strand === 'life' ? ['life', 'Life Sciences'] : ['physical', 'Physical Sciences'];
    const deck = cards[`${d}/gr${g}/${k}`] || [];
    add(S[0], S[1], +g, 'Grade ' + g, S[0] === 'life' ? 'Topics' : STR[strand] || strand, { id: `${pre}-${g}-${file}`, name: plain(name), q: [...lessonQuestions(f), ...(bank[f] || [])], deck, cards: deck.length ? null : callouts(read(f)).map(t => ['', t]), lessons: [{ t: plain(name), u: '/' + f }] });
  }
}

/* Coding and Robotics, CAT, IT: Computer Codex units */
const fromCodex = (ls, extra) => ({ q: ls.flatMap((l, i) => l.q.map(q => q && Object.assign({}, q, { l: i }))).concat(extra || []), cards: ls.flatMap(l => l.cards.map(c => ['', c])), lessons: ls.map(l => ({ t: l.title + (/-(caps|ieb)$/.test(l.track) ? ` (${l.track.slice(-4).replace('-', '').toUpperCase()})` : ''), u: l.u })) });
for (const [track, g, label] of [['coding7', 7, 'Grade 7'], ['coding', 8, 'Grades 8–9']]) {
  const units = new Map(); codex[track].forEach(l => { if (!units.has(l.unit)) units.set(l.unit, []); units.get(l.unit).push(l); });
  [...units].forEach(([u, ls]) => { const n = u.match(/Unit (\d+)/)[1]; add('coro', 'Coding and Robotics', g, label, (u.match(/^Term \d/) || ['Units'])[0], Object.assign({ id: `cr-${g}-${n}`, name: u.replace(/^.*Unit \d+ — /, '') }, fromCodex(ls))); });
}
const pool = (sub, g, re) => [...codex[sub + '-caps'], ...codex[sub + '-ieb']].filter(l => l.grade === g && re.test(l.unit + ' :: ' + l.title));
const PRACT = /Solution Development|Preparing for the PAT|Databases, Reports|Productivity/;
for (const g of [10, 11, 12]) for (const [id, name, re] of [['sys', 'Systems technologies', /Systems Technologies/], ['net', 'Networks and the internet', /Network|Internet/], ['info', 'Information management', /Information Management/], ['soc', 'Social implications', /Social/]])
  add('cat', 'Computer Applications Technology', g, 'Grade ' + g, 'Theory', Object.assign({ id: `cat-${g}-${id}`, name }, fromCodex(pool('cat', g, re).filter(l => !/Solution Development/.test(l.unit)))));
{
  global.window = {}; require(ROOT + 'assets/skills-seer.js');
  const FW = window.SkillsSeer.FRAMEWORK.strands, cd = re => codex.coding.filter(l => re.test(l.unit + ' :: ' + l.title)), cat = re => [...codex['cat-caps'], ...codex['cat-ieb']].filter(l => re.test(l.title));
  const fw = id => FW.find(s => s.id === id).skills.filter(k => k.check).map(k => mc(k.check[0], k.check[1], k.check[2], k.check[3]));
  for (const [id, name, ls] of [['ss', 'Spreadsheets', [...cat(/Spreadsheet/), ...cd(/Unit 5 /)]], ['db', 'Databases', [...cat(/Database/), ...codex['it-ieb'].filter(l => /Introduction to Databases/.test(l.title))]], ['wp', 'Word processing', cd(/Unit 4 /)], ['web', 'HTML and web pages', [...cat(/HTML/), ...cd(/Unit 6 /)]], ['as', 'The PAT and the exams', cat(/PAT|Exam Readiness|Finding,|Evaluating Information/)]])
    add('cat', 'Computer Applications Technology', 'practical', 'Practical skills', 'Practical, Grades 10–12', Object.assign({ id: 'cat-p-' + id, name }, fromCodex(ls, fw(id))));
}
for (const g of [10, 11, 12]) for (const [id, name, re] of [['sys', 'Systems technologies', /Systems Technologies/], ['net', 'Networks and the internet', /Network|Internet Tech|Communication Tech|Internet and Comm/], ['data', 'Data and databases', /:: .*(Database|Data and|SQL|Managing and Protecting|Big Data|Data Strategy)|Data and Information Management ::(?! Comp)/], ['dev', 'Solution development', /Solution Development/], ['soc', 'Social and ethical issues', /Social/]])
  add('it', 'Information Technology', g, 'Grade ' + g, 'Topics', Object.assign({ id: `it-${g}-${id}`, name }, fromCodex(pool('it', g, re).filter(l => id !== 'dev' || !/Database|SQL|Data Strategy/.test(l.title)))));

/* Java, web, AI, robots, making, EGD: hand-written topics, with the site's own quizzes where there are some */
const genie = unique(htmlQuizzes(read('java-genie.html'), 'quiz-question', 'quiz-btn'));
const aiq = []; { const w = {}; vm.runInNewContext(read('question-bank.js'), { window: w }); w.ML_QUESTION_BANK['ai-oracle'].forEach(g => g.lessons.forEach(l => l.questions.forEach(q => aiq.push(mc(q.q, q.opts.map(o => o.text), q.opts.findIndex(o => o.correct), ''))))); }
const SRC = { genie, ai: aiq, 'codex-ai': codex.coding.filter(l => /Unit 11 /.test(l.unit)).flatMap(l => l.q), 'codex-cad': codex.coding.filter(l => /Unit 10 /.test(l.unit)).flatMap(l => l.q), 'codex-el': codex.coding.filter(l => /Unit 12 /.test(l.unit)).flatMap(l => l.q), 'codex-web': codex.coding.filter(l => /Unit 6 /.test(l.unit)).flatMap(l => l.q) };
for (const [id, h] of Object.entries(HAND)) if (h.topic) { const t = h.topic; add(t.sid, t.subject, t.g, t.label, t.area, { id, name: t.name, q: (t.from || []).flatMap(s => SRC[s]), cards: [], lessons: t.lessons.map(([a, u]) => ({ t: a, u })) }); }

const lost = Object.keys(HAND).filter(k => !usedHand.has(k)); if (lost.length) throw Error('hand-written notes for topics that do not exist: ' + lost.join(', '));

/* ── explanations and clearer wording for questions that need them ── */
const stale = [];   // answer lengths whose question or option has since changed in the lesson
{
  const byId = new Map([...subjects.values()].flatMap(s => [...s.grades.values()].flatMap(G => [...G.areas.values()].flat())).map(t => [t.id, t]));
  for (const [id, list] of Object.entries(EXPLAIN)) for (const [start, e, reword] of list) {
    const t = byId.get(id), hit = t ? t.q.filter(q => plain(q.q).startsWith(start)) : [];
    if (hit.length !== 1) throw Error(`explanations: ${hit.length} questions in ${id} start with "${start}"`);
    if (e && hit[0].e) throw Error(`explanations: "${start}" in ${id} already has its own explanation`);
    t.q[t.q.indexOf(hit[0])] = { ...hit[0], q: reword || hit[0].q, e: e || hit[0].e };
  }
  /* answers of about the same length, so the longest one is not the right one */
  for (const [id, list] of Object.entries(OPTIONS)) for (const [q, ...changes] of list) {
    const t = byId.get(id), i = t ? t.q.findIndex(x => x.q === q && x.o) : -1;
    if (i < 0 || changes.some(([was]) => !t.q[i].o.includes(was))) { stale.push(`${id}: "${q.slice(0, 60)}"`); continue; }
    const now = new Map(changes);
    t.q[i] = { ...t.q[i], o: t.q[i].o.map(o => now.get(o) || o) };
  }
}

/* ── write ────────────────────────────────────────────────────────── */
if (list) {
  for (const s of subjects.values()) for (const [g, G] of s.grades) for (const [a, ts] of G.areas) ts.forEach(t => console.log([t.id, t.name, 'q' + t.q.length, 'c' + t.cards.length, 's' + t.says.length].join(' | ')));
} else {
  fs.mkdirSync(OUT, { recursive: true }); fs.readdirSync(OUT).filter(f => /\.json$/.test(f)).forEach(f => fs.unlinkSync(OUT + f));
  const ORDER = ['maths', 'nst', 'ns', 'physical', 'life', 'technology', 'coro', 'cat', 'it', 'egd', 'ai'];
  const idx = [...subjects.values()].sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id)).map(s => ({ id: s.id, name: s.name, grades: [...s.grades].map(([g, G]) => {
    const file = `${s.id}-${g}.json`, topics = [...G.areas].flatMap(([a, ts]) => ts);
    fs.writeFileSync(OUT + file, JSON.stringify(Object.fromEntries(topics.map(({ id, name, ...t }) => [id, t]))));
    return { g: String(g), label: G.label, file, areas: [...G.areas].map(([a, ts]) => ({ name: a, topics: ts.map(t => ({ id: t.id, name: t.name, n: t.q.length })) })) };
  }) }));
  fs.writeFileSync(OUT + 'index.json', JSON.stringify({ subjects: idx }));
  const all = idx.flatMap(s => s.grades.flatMap(g => g.areas.flatMap(a => a.topics)));
  console.log(all.length, 'topics,', all.reduce((n, t) => n + t.n, 0), 'questions,', idx.length, 'subjects');
  if (stale.length) console.log(`STALE ${stale.length} entries in skills-seer-options.js no longer match: ${stale.join('; ')}`);
}
