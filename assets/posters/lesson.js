/* The Magic Lab — the part-by-part lesson layout (Grades 10–12).
   Loads on top of an existing lesson page. The lesson itself is untouched: nothing is moved, copied or rewritten.
   Its pieces are only labelled with the part they belong to, and shown one part at a time beside a drawing.
   Everything the page already does (practice, workbook, simulations, progress, Afrikaans, the sign-up preview) keeps working.
   The picture side is a "stage": here a poster drawing from drawings.js. Another age group can give MLStage instead:
   window.MLStage = ref => ({ colour, subject: [en, af, href], lessons, order (where the next lesson comes from, if not lessons), names, done: [en, af], start(part, parts) → value, and
     either draw(value, part) → { html, caption } or paint(box, { value, part, parts, lang, wide }) → caption, which keeps its own picture;
     slider: false or { steps, label: [en, af] }, split: selector of blocks that become a part of their own }) and
   window.MLLook = { name, css, fonts } for its style. See assets/album/ (Grades 4–6) and assets/building/ (Grades 7–9).
   Put this in <head>, not deferred. Checked by scripts/check-lessons.html. */
(function () {
'use strict';
const path = location.pathname, m = path.match(/\/(math-magician|science-sage|tech-tower|coding-cauldron)\/gr(\d+)\/(.*)$/) || path.match(/\/(computer-codex|code-conjurer|ai-oracle)(?:\.html)?$/) || path.match(/\/(drawing-druid)\/chapters\/([\w-]+)\.html$/);
if (!m) return;
const kind = { 'math-magician': 'maths', 'science-sage': 'science', 'tech-tower': 'science', 'coding-cauldron': 'science', 'computer-codex': 'codex', 'code-conjurer': 'conj', 'ai-oracle': 'oracle', 'drawing-druid': 'druid' }[m[1]], maths = kind === 'maths', codex = kind === 'codex', conj = kind === 'conj', druid = kind === 'druid', oracle = kind === 'oracle';
const swap = codex || oracle;            // these take the look of the learner's grade once they are open: a room or a poster
const app = maths || swap || conj;      // these change lesson without loading a new page, and scroll inside a panel
let grade = maths || kind === 'science' ? m[2] : '12';
if (maths ? !/^(index\.html)?$/.test(m[3]) : kind === 'science' && /index(\.af)?\.html$/.test(m[3])) return;
if (maths || kind === 'science') { if (+grade < 10 && !window.MLStage) return; } // the younger grades bring their own picture side
const look = window.MLLook, senior = +grade >= 10 && !swap;
const root = document.documentElement;
if (look) root.classList.add('mlp-' + look.name);
window.MLParts = { on: true };           // focus-reading, lesson-toc and lesson-progress stand aside for this layout
root.classList.add('mlp-' + kind, app ? 'mlp-app' : 'mlp-page');
if (oracle) root.classList.add('mlp-codex'); // the same page plan as Computer Codex
if (!swap && !conj) root.classList.add('mlp'); // those also hold lessons for other grades, or an editor

const $ = (q, e) => (e || document).querySelector(q), $$ = (q, e) => [...(e || document).querySelectorAll(q)];
const add = (tag, o) => { const e = Object.assign(document.createElement(tag), o || {}); return e; };
const css = add('link', { rel: 'stylesheet', href: '/assets/posters/lesson.css', media: 'screen' }); css.setAttribute('data-ml-no-theme', '');
// Printing uses the page's own print styles, with every part shown.
document.head.append(add('style', { media: 'print', textContent: '.mlp-po,.mlp-ft,.mlp-mn,.mlp-top{display:none!important}' }), css, add('link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Big+Shoulders:wght@800;900&family=Figtree:ital,wght@0,400;0,500;0,700;1,400&family=STIX+Two+Text:ital,wght@0,400;0,600;1,400&display=swap' }));
const dress = l => new Promise(ok => { const s = add('link', { rel: 'stylesheet', href: l.css, media: 'screen' }); s.setAttribute('data-ml-no-theme', ''); s.onload = s.onerror = ok; document.head.append(s, add('link', { rel: 'stylesheet', href: l.fonts })); });
if (look) dress(look);
const ink = add('style'); ink.setAttribute('data-ml-no-theme', ''); document.head.append(ink);
const load = src => new Promise(ok => { const s = add('script', { src, async: false }); s.onload = s.onerror = ok; document.head.append(s); });

const POSTERS = ['drawings', 'topics', 'lessons', 'af', ...(m[1] === 'science-sage' ? ['examples'] : [])].map(f => `/assets/posters/${f}.js`), ROOMS = g => ['data', 'code-kit', oracle ? 'exhibits-ai' : 'exhibits-code-' + g, 'lesson'].map(f => `/assets/building/${f}.js`);
/* Computer Codex holds Grades 7 to 12 in one page, so each grade fetches its own picture side the first time it is opened. */
const got = {}, kit = g => +g < 10 ? g : '10';
const bring = async g => { await Promise.all((+g < 10 ? ROOMS(g) : POSTERS).filter(f => !got[f] && (got[f] = 1)).map(load)); if (+g < 10 && window.MLLook && !got.look) { got.look = 1; await dress(MLLook); } got[kit(g)] = 1; };
let wait = '', opening = false; // the grade on its way, and whether the page is still opening

const SUB = { maths: ['Mathematics', 'Wiskunde', '#9ed43c'], phys: ['Physical Sciences', 'Fisiese Wetenskappe', '#ee7544'], life: ['Life Sciences', 'Lewens\u00adwetenskappe', '#4acf6b'],
  it: ['Information Technology', 'Inligtings\u00adtegnologie', '#a98bff'], cat: ['Computer Applications', 'Rekenaar\u00adtoepassings', '#45b0f5'], egd: ['Engineering Graphics', 'Ingenieurs\u00adgrafika', '#17c4c0'], ai: ['How AI works', 'Hoe KI werk', '#7a7dff'] };
const W = { en: { example: 'Worked example', follow: 'Follow the steps of this example.', back: 'Back', all: 'Show all', one: 'One part at a time', contents: 'Contents', here: 'This lesson', others: 'More on this topic', cards: 'Flashcards', chapters: 'All chapters and exam practice', of: (a, b) => `${a} of ${b}`, slide: 'Change the drawing', parts: 'Lesson parts', close: 'Close', start: 'Introduction', next: 'Next lesson: ', done: s => `All ${s} topics`, quiz: 'Lesson quiz', finish: 'Finish the course', editor: 'Back to the code editor', list: 'All lessons' },
            af: { example: 'Uitgewerkte voorbeeld', follow: 'Volg die stappe van hierdie voorbeeld.', back: 'Terug', all: 'Wys alles', one: 'Een deel op ’n slag', contents: 'Inhoud', here: 'Hierdie les', others: 'Meer oor hierdie onderwerp', cards: 'Flitskaarte', chapters: 'Alle hoofstukke en eksamenoefening', of: (a, b) => `${a} van ${b}`, slide: 'Verander die tekening', parts: 'Lesdele', close: 'Maak toe', start: 'Inleiding', next: 'Volgende les: ', done: s => `Alle ${s}-onderwerpe`, quiz: 'Lesvasvra', finish: 'Voltooi die kursus', editor: 'Terug na die kodeskerm', list: 'Alle lesse' } };
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc = t => String(t).replace(/&(?!shy;)/g, '&amp;').replace(/</g, '&lt;');
const plain = t => String(t).replace(/[\p{Extended_Pictographic}\uFE0F\u200D\u20E3\u2726]/gu, '').replace(/\s+/g, ' ').trim();

let lang = 'en', ref = '', stage = null, parts = [], cur = 0, one = true, val = 0, raf = 0, busy = false, lastRef = '', ready = false;
let po, foot, menu, top, onkey;
document.addEventListener('keydown', e => { if (onkey && root.classList.contains('mlp')) onkey(e); });

/* ── What the page has: its panels, their buttons, and the pieces inside ── */
const PANELS = maths
  ? [['lessonPanel', 'lessonTabBtn'], ['practicePanel', 'practiceTabBtn'], ['workbookPanel', 'workbookTabBtn'], ['answerKeyPrintPanel', 'answerKeyTabBtn']].map(([p, b]) => ({ el: () => document.getElementById(p), btn: () => document.getElementById(b) }))
  : swap ? [{ el: () => document.getElementById('lessonScroll') }] : conj ? [{ el: () => document.getElementById('lessonContentInner') }] : null;
function panels() {
  if (PANELS) return PANELS.map(x => ({ el: x.el(), btn: x.btn && x.btn() })).filter(x => x.el && (x.btn || !maths));
  const b = $$('.tabs .tab-btn');
  return $$('.tab-panel').map(el => ({ el, btn: b.find(x => (x.getAttribute('onclick') || '').includes("'" + el.id.replace(/^(tab|panel)-/, '') + "'")) })).filter(x => x.btn);
}
const shown = p => swap || conj ? true : maths ? !p.el.classList.contains('hidden') : p.el.classList.contains('active');

/* The lesson panel as a flat list: the lesson body is opened up, everything else is one piece. */
function pieces(panel) {
  const out = [], header = !app && $('.lesson-header');
  if (header) out.push(header);
  const walk = box => [...box.childNodes].forEach(n => {
    if (n.nodeType === 3 && n.data.trim()) { const s = add('span', { className: 'mlp-text' }); n.replaceWith(s); s.append(n); n = s; } // loose text, so that it can be hidden
    if (n.nodeType !== 1 || /^(SCRIPT|STYLE|LINK|TEMPLATE)$/.test(n.tagName)) return;
    if (n.matches('.lesson-body,.les-body,.ml-focus-seg,#lessonContent')) walk(n); else out.push(n);
  });
  walk(panel.el);
  return out;
}
const TITLE = '.def-box-title,.example-box-title,.ext-box-title', GAME = '.order-game-title,.hall-game-title,.nn-viz-title,.scenario-label'; // AI Oracle's activities, each a part of its own
function heading(n) { // the heading that opens a new part, if this piece starts with one
  if (n.tagName === (swap || conj ? 'H3' : 'H2')) return n;
  if (stage.split && !root.classList.contains('ml-locked') && n.matches(stage.split)) return n.querySelector('h3,h4');
  if (swap) return n.matches('.quiz-section') ? n.querySelector('.quiz-toggle') : oracle ? n.querySelector(GAME) : null;
  if (conj) return n.matches('.les-challenge') ? n.querySelector('h4') : null;
  if (!maths) return null;
  const t = n.matches(TITLE) ? n : n.querySelector(TITLE);
  return t && !n.matches('.ex-card,.tip-box') ? t : null;
}
/* Picture characters in front of a heading are hidden from view, not taken out. */
function clean(h) {
  const w = document.createTreeWalker(h, 4), t = w.nextNode();
  if (!t || t.parentNode.className === 'mlp-em') return;
  const x = /^\s*(?:[\p{Extended_Pictographic}\u2726\u2605]|[0-9]\uFE0F?\u20E3)[\uFE0F\u200D\u20E3]*\s*/u.exec(t.data);
  if (!x) return;
  const s = add('span', { className: 'mlp-em', textContent: x[0] }); t.data = t.data.slice(x[0].length); t.before(s);
}
const label = h => { const c = h.cloneNode(true); $$('.num', c).forEach(x => x.remove()); return plain(c.textContent); }; // without its number
const words = n => (n.textContent.match(/\S+/g) || []).length;

function build() {
  $$('.quiz-q,.les-load-btn').forEach(clean);
  if (codex && root.classList.contains('mlp-room')) $$('.visual-box div:is(:is([style*="font-weight:700"],[style*="font-weight: 700"]),:is([style*="padding:9px"],[style*="padding: 9px"]),:is([style*="padding:10px 14px"],[style*="padding: 10px 14px"]),:is([style*="font-size:24px;margin-bottom"],[style*="font-size: 24px;margin-bottom"]),:is([style*="font-size:24px;flex-shrink"],[style*="font-size: 24px;flex-shrink"])),.lesson-body>div div:is([style*="font-weight:700"],[style*="font-weight: 700"]),#fd-builder button').forEach(clean);
  if (oracle) $$('.visual-box-title,.visual-box strong,.callout strong,.pb-label,.order-chip,.compare-label,.ethics-title,.sc-choice,.sc-outcome-title,.hall-opt-label,.nn-viz p,.unit-review-btn').forEach(clean);
  if (maths) $$('.wb-chapter-header>span,.wb-chapter-title>span').forEach(clean);
  const list = panels(), out = [];
  if (!list.length) return [];
  const [lesson, ...rest] = list, locked = root.classList.contains('ml-locked');
  let part = null, seen = 0;
  const open = t => { part = { title: t, panel: lesson, nodes: [] }; out.push(part); seen = 0; };
  open(W[lang].start);
  pieces(lesson).forEach(n => {
    const h = heading(n);
    if (h && !n.closest('.ml-check')) {
      clean(h);
      if (maths && locked) { if (part.fresh !== false) { part.title = label(h); part.fresh = false; } part.nodes.push(n); return; } // the preview is one part, and ends at the sign-up panel
      h.classList.toggle('mlp-long', h.textContent.length > 64); // a heading that is really a question
      const own = h.matches('.quiz-toggle,.les-challenge h4,' + GAME), t = h.matches('.quiz-toggle') ? W[lang].quiz : label(h); // a quiz or challenge is always a part of its own
      if (own) { if (part.fresh !== false) part.title = title(); open(t); part.fresh = false; }
      else if (oracle && part.fresh !== false && part.rich) { part.title = title(); open(t); part.fresh = false; } // the prompt builder stands before the first heading
      else if (part.fresh !== false) { part.title = t; part.fresh = false; }  // the first heading joins the introduction
      else if (seen >= 18 || part.rich) { open(t); part.fresh = false; } // a very short piece keeps the next one with it
    }
    part.nodes.push(n);
    if (!n.matches('.lesson-header')) seen += words(n);
    if (n.querySelector('svg:not(.lucide),canvas,input,table') || n.matches('table,canvas') || (oracle && n.querySelector('textarea'))) part.rich = true;
  });
  if (out.length === 1 && part.fresh !== false && lesson.btn) out[0].title = plain(lesson.btn.textContent); // a lesson without headings, such as an EGD drawing
  if (druid) out.forEach(p => { p.wide = p.nodes.some(n => n.matches('.lesson-main') || n.querySelector('.lesson-main,.svg-wrap')); });
  out.forEach((p, i) => p.nodes.forEach(n => { n.dataset.mlp = i; }));
  if (maths && locked) part.nodes = part.nodes.filter(n => !n.classList.contains('ml-paywalled'));
  // In the sign-up preview only the open part is listed; the page's own invitation follows it.
  const free = locked ? out.filter(p => p.nodes.some(n => !n.classList.contains('ml-paywalled') && !n.matches('.lesson-header,.ml-wall'))).slice(0, 1) : out;
  if (locked) out.forEach(p => { if (!free.includes(p)) p.nodes.forEach(n => n.classList.add('mlp-off')); });
  if (!locked) rest.forEach(x => free.push({ title: plain(x.btn.textContent), panel: x, nodes: [], wide: /explore|simulate/.test(x.el.id) }));
  return free;
}

/* ── The picture side ── */
let uid = 0;
function say(s) {
  if (lang !== 'af' || !window.ML_POSTERS_AF) return s;
  const n = [], key = s.replace(/\d+(?:[ \u00a0]\d{3})*(?:,\d+)?/g, x => '{' + n.push(x) + '}'), a = ML_POSTERS_AF.text[key];
  return a === undefined ? s : a.replace(/\{(\d+)\}/g, (_, i) => n[i - 1]);
}
/* Lessons that belong to a whole subject instead of one topic borrow the drawing of a topic they lean on. */
const EXTRA = { 'ss:12:physics/physics-definitions': 1, 'ss:12:chemistry/chemistry-definitions': 5, 'ss:12:life/scientific-investigations': 8, 'ss:12:life/graphs-data-skills': 7, 'ss:12:life/essay-source-based': 5 };
function posterStage(r) {
  const T = window.ML_TOPICS, G = T && T[grade];
  if (!G) return null;
  let k = Object.keys(SUB).find(s => G[s].some(t => t[4].includes(r))), t = k && G[k].find(x => x[4].includes(r));
  let own = true;
  if (!t && (k = Object.keys(window.ML_TOPIC_EXTRA[grade] || {}).find(x => ML_TOPIC_EXTRA[grade][x].includes(r)))) { t = G[k][EXTRA[r] || 0]; own = false; }
  if (!t) return null;
  return {
    colour: SUB[k][2], subject: [SUB[k][0], SUB[k][1], `/subjects.html?g=${grade}&s=${k}${own ? '&t=' + (G[k].indexOf(t) + 1) : ''}`],
    lessons: k === 'ai' ? G.ai.flatMap(x => x[4]) : own ? t[4] : ML_TOPIC_EXTRA[grade][k], fill: t[3],
    // The drawing moves on with the lesson, and ends where the topic's own poster stands.
    start: (i, n) => n < 2 ? t[2] : (t[2] + 1 - (n - 1 - i) / n * .83) % 1,
    draw(p) {
      const d = MLPosters.drawing(t[1])(p), id = 'l' + (++uid) + '-';
      let h = d[0].replace(/\bid="([^"]+)"/g, (_, i) => `id="${id}${i}"`).replace(/url\(#([^)]+)\)/g, (_, i) => `url(#${id}${i})`);
      if (lang === 'af') h = h.replace(/(<text[^>]*>)([^<]+)(<\/text>)/g, (_, a, b, c) => a + say(b) + c);
      return { html: `<svg viewBox="${t[3] ? '0 40 300 320' : '0 50 300 300'}" preserveAspectRatio="xMidYMid ${t[3] ? 'slice' : 'meet'}" aria-hidden="true">${h}</svg>`, caption: say(d[1]) };
    }
  };
}
let drawnIn = '', shownEx = null;
/* The worked example being read: which one of the lesson, how many steps are open, and its title. The picture side then belongs to that example, not to the lesson's slider drawing. */
let reading = -1; // with every part shown: the part that has been scrolled to
/* In Science a worked example is often one block among the explanation, so the picture side follows the block on the screen: from its first line to the end of its working. */
const EXAMPLE = /^((?:worked|uitgewerkte)\s+(?:\p{L}+\s+)?(?:examples?|\p{L}*voorbeelde?)|example|voorbeeld)(\s+\d+)?(?!\p{L})/iu, HEAD = 'h1,h2,h3,h4';
let examples = null, picked = null; // picked: the example pointed at or tapped, until the page scrolls
function findExamples() {
  const box = parts[0] && parts[0].nodes.length && parts[0].panel.el, found = []; examples = []; if (!box) return;
  const push = (el, h) => { if (!found.some(x => x.el.contains(el) || el.contains(x.el))) found.push({ el, h }); };
  $$('.example-box', box).forEach(e => push(e, $('.example-box-title,' + HEAD + ',strong', e)));
  $$('strong,b,' + HEAD, box).forEach(h => {
    const t = plain(h.textContent), k = t.match(EXAMPLE) || h.dataset.ex, H = h.matches(HEAD); if (!k || h.closest('.ml-check')) return;
    push(h.closest('.callout,li') || (H ? h : h.closest('p,div')), h);
  });
  found.sort((a, b) => a.el.compareDocumentPosition(b.el) & 4 ? -1 : 1).forEach(({ el, h }, at) => {
    const text = plain(el.textContent), head = h ? plain(h.textContent) : '', k = head.match(EXAMPLE), nodes = [el];
    // Its working may stand in the blocks after it: always after a heading or a question, otherwise only a list, table, formula or figure that follows at once.
    const more = !el.matches('.callout,.example-box,li') && (el.matches(HEAD) || /[:?)]$/.test(text) || /(^|[.?] )(Find|Calculate|Determine|Vind|Bereken|Bepaal)\s[^?]*\.$/.test(text) || (k && /^(w|u)/i.test(k[1]) && text.length < 125));
    for (let n = el.nextElementSibling; n && !n.matches(HEAD + ',.ml-check,script,style') && !found.some(x => n === x.el || n.contains(x.el)); n = n.nextElementSibling) { if (!more && !n.matches('ol,ul,table,.formula,.table-wrap')) break; nodes.push(n); }
    const cut = s => s.replace(/^[\s:—–.-]+|[\s:.]+$/g, ''), after = cut(text.startsWith(head) ? text.slice(head.length) : ''), ask = after.match(/^[^?]{8,88}\?/);
    const part = parts.find(q => q.nodes.some(n => n.contains(el))), join = k && /^\s+(of|from|with|van|met|uit|vir)\s/i.test(head.slice(k[0].length)), t = join ? cut(head) : cut(k ? head.slice(k[0].length) : head).replace(/^\([^)]*\)$/, '') || (ask ? ask[0] : part ? part.title.replace(EXAMPLE, '').replace(/^[\s:—–.-]+/, '') || part.title : '');
    examples.push({ at, nodes, key: el.dataset.ex || (h && h.dataset.ex) || '', label: join ? '' : k ? k[0].charAt(0).toUpperCase() + k[0].slice(1).toLowerCase() : W[lang].example, title: /^(pH|p,|g )/.test(t) ? t : t.replace(/^(['’]n )?(\p{L})/u, (_, n, c) => (n || '') + c.toUpperCase()), step: 0 });
  });
}
function onScreen() {
  if (!examples || root.classList.contains('mlp-wide')) return null;
  const small = innerWidth <= 820, a = small ? po.getBoundingClientRect().bottom : po.getBoundingClientRect().top, b = foot.getBoundingClientRect().top || innerHeight, far = root.scrollHeight - innerHeight, line = a + (b - a) * (far > 8 ? .2 + .65 * Math.max(0, Math.min(1, scrollY / far)) : .45), min = Math.min(56, (b - a) / 4);
  const seen = examples.map(x => { const r = x.nodes.map(n => n.getBoundingClientRect()).filter(r => r.height); if (!r.length) return null; const t = Math.min(...r.map(q => q.top)), e = Math.max(...r.map(q => q.bottom)); return Math.min(e, b) - Math.max(t, a) >= Math.min(min, e - t) ? { x, t } : null; }).filter(Boolean);
  const y = seen.find(q => q.x === picked) || seen.filter(q => q.t <= line).pop() || seen[0]; return y && y.x.key !== 'keep' ? y.x : null;
}
function example() {
  if (examples) return onScreen();
  const q = maths && parts[one || reading < 0 ? cur : reading], x = q && q.nodes.map(n => n.matches('.example-box,[data-board]') ? n : n.querySelector('.example-box,[data-board]')).find(Boolean);
  if (!x) return null;
  const h = $('.example-box-title,.def-box-title', x);
  return { at: x.dataset.board || $$('#lessonPanel .example-box').indexOf(x), step: Math.max(0, $$('.example-step', x).filter(n => !n.classList.contains('sbs-wait')).length - 1), title: h ? label(h) : '' };
}
function paint() {
  drawnIn = lang;
  if (stage.paint) { const p = parts[cur] || {}, x = shownEx = example(); $('.mlp-cap', po).textContent = stage.paint($('.mlp-dr', po), { value: val, part: cur, parts, lang, example: x, wide: !!p.wide, id: p.panel && p.panel.el.id, quiz: !!p.nodes && p.nodes.some(n => n.matches('.quiz-section')), repaint: paint }); if (stage.slider !== false) $('input', po).value = val; return; }
  const x = example(), dr = x && x.key && window.ML_EXAMPLES && ML_EXAMPLES(x.key, lang); po.classList.toggle('ex-on', !!x); shownEx = x; if (!dr) delete $('.mlp-dr', po).dataset.ex;
  if (dr) { const b = $('.mlp-dr', po); if (b.dataset.ex !== x.key + lang) { b.innerHTML = dr.html; b.dataset.ex = x.key + lang; } $('.mlp-cap', po).textContent = dr.caption; return; } // the example's own drawing
  if (x) { // beside a worked example: its title on a clear poster, because the drawing has other numbers
    const L = W[lang], s = x.title.replace(/^(exam-level worked example|worked example|example|eksamenvlak-voorbeeld|eksamenvlak uitgewerkte voorbeeld|uitgewerkte voorbeeld|voorbeeld)\s*[:—–-]\s*/i, ''), t = x.label ? s : s.charAt(0).toUpperCase() + s.slice(1), label = x.label ?? L.example;
    $('.mlp-dr', po).innerHTML = `<div class="mlp-ex${t.length > 60 ? ' long' : ''}">${!label || label.toLowerCase() === t.toLowerCase() ? '' : `<span>${esc(label)}</span>`}<b>${esc(t)}</b></div>`; $('.mlp-cap', po).textContent = L.follow; return;
  }
  const d = stage.draw(val, cur);
  $('.mlp-dr', po).innerHTML = d.html; $('.mlp-cap', po).textContent = d.caption; $('input', po).value = val;
}
function moveTo(v) {
  cancelAnimationFrame(raf);
  if (still || document.hidden || !ready || stage.slider === false) { val = v; return paint(); } // without a slider nothing has to move
  const from = val, t0 = performance.now(), f = t => { const k = Math.max(0, Math.min(1, (t - t0) / 700)), e = 1 - (1 - k) ** 3; val = from + (v - from) * e; paint(); if (k < 1) raf = requestAnimationFrame(f); };
  raf = requestAnimationFrame(f);
}

/* ── Showing one part ── */
/* With every part shown, the part being read: Back and Next count from there, not from the last one opened. */
let mark = 0; // where the open part stood when it was opened
const partTop = k => { const n = parts[k] && parts[k].nodes.find(x => x.getBoundingClientRect().height); return n ? n.getBoundingClientRect().top : 0; };
function here() {
  if (one || !parts[cur] || !parts[cur].nodes.length || Math.abs(partTop(cur) - mark) < 8) return cur;
  let k = 0; parts.forEach((q, i) => { if (q.nodes.length && partTop(i) < innerHeight * .45) k = i; });
  return k;
}
function show(i, focus) {
  if (!parts.length) return;
  cur = Math.max(0, Math.min(parts.length - 1, i));
  const p = parts[cur];
  const quiz = p.nodes.map(n => n.matches('.quiz-section') && n.querySelector('.quiz-toggle')).find(Boolean); if (quiz && !quiz.classList.contains('open')) quiz.click();
  if (!shown(p.panel)) { busy = true; p.panel.btn.click(); busy = false; }
  view();
  scrollTo(0, 0); p.panel.el.scrollTop = 0;
  if (!one && p.nodes.length) { const n = p.nodes.find(heading) || p.nodes[0]; if (cur) n.scrollIntoView(); }
  moveTo(stage.start(cur, parts.length));
  if (!druid) try { history.replaceState(history.state, '', (swap || conj ? link(ref) : location.pathname + location.search) + (cur ? '#p' + (cur + 1) : '')); } catch (e) {}
  mark = partTop(cur);
  // The button keeps the focus, so that Enter can be pressed again; the page number is read out (role=status).
  if (focus && (!foot.contains(document.activeElement) || document.activeElement.hidden || document.activeElement.disabled)) $('.mlp-now', foot).focus({ preventScroll: true });
  if (maths && /workbook|answerKey/.test(p.panel.el.id)) setTimeout(() => toTopic(p.panel.el), 90);
  // Simulations measure themselves, and most are drawn while they are hidden.
  setTimeout(() => dispatchEvent(new Event('resize')), 60);
}
/* The maths workbook and answers hold every chapter: open them at this lesson, not at Chapter 1. */
function toTopic(panel) {
  let t; try { t = TOPICS.find(x => x.id === currentTopicId); } catch (e) { return; }
  const ch = t && $(`.wb-chapter-block[data-ch="${t.chapter}"]`, panel); if (!ch) return;
  const same = $$('.wb-topic-block', ch).find(b => { const l = $('.wb-topic-label', b); return l && plain(l.textContent) === plain(t.name || t.title || ''); });
  const el = same && same !== $('.wb-topic-block', ch) ? same : ch;
  panel.scrollTo({ top: panel.scrollTop + el.getBoundingClientRect().top - panel.getBoundingClientRect().top - 24, behavior: 'instant' });
}
function view() {
  const p = parts[cur], L = W[lang], lesson = !!p.nodes.length;
  parts.forEach((q, k) => q.nodes.forEach(n => n.classList.toggle('mlp-off', one ? k !== cur : false)));
  const h = !app && $('.lesson-header'); if (h) h.classList.toggle('mlp-off', cur > 0 && (one || !lesson));
  root.classList.toggle('mlp-wide', !!p.wide);
  root.classList.toggle('mlp-first', cur === 0);
  root.classList.toggle('mlp-all', !one);
  const n = parts[cur + 1];
  root.classList.toggle('mlp-single', parts.length < 2 && root.classList.contains('ml-locked'));
  const now = $('.mlp-now', foot), count = L.of(cur + 1, parts.length); if (now.textContent !== count) now.textContent = count;
  $('.mlp-pv', foot).disabled = !cur; $('.mlp-pv', foot).textContent = L.back;
  $('.mlp-nx', foot).hidden = !n; if (n) $('.mlp-nx span', foot).textContent = n.title;
  // After the last part: the next lesson on this topic, or back to the subject.
  const go = $('.mlp-go', foot), next = after(); go.hidden = !!n || root.classList.contains('ml-locked');
  go.href = next ? link(next) : stage.subject[2]; go.dataset.r = next || ''; go.textContent = next ? L.next + name(next, true) : unfinished() ? L.finish : stage.done ? stage.done[lang === 'af' ? 1 : 0] : L.done(stage.subject[lang === 'af' ? 1 : 0]);
  $('.mlp-one', top).textContent = one ? L.all : L.one; $('.mlp-one', top).setAttribute('aria-pressed', !one);
  contents();
}
/* AI Oracle's last lesson is only marked, and the certificate only given, when the learner says it is finished. */
const unfinished = () => { try { return oracle && currentLesson === LESSONS.length - 1 && !completed[currentLesson]; } catch (e) { return false; } };
const NAMES = () => window.ML_POSTER_LESSONS || {};
const name = (r, short) => { const n = (stage.names && stage.names[r]) || NAMES()[r] || [r.split(':').slice(2).join(':')]; return ((lang === 'af' && n[1]) || n[0]) + (!short && /^cc:\d+:\w+-ieb\//.test(r) ? ' (IEB)' : ''); };
function link(r) {
  const [t, g, ...k] = r.split(':'), key = k.join(':');
  return t === 'mm' ? `/math-magician/gr${g}/index.html?topic=${key}` : t === 'ss' || t === 'tt' ? `/${t === 'tt' ? 'tech-tower' : 'science-sage'}/gr${g}/${key}${lang === 'af' ? '.af' : ''}.html` : t === 'ao' ? `/ai-oracle.html?g=${grade}&lesson=${key}` : t === 'cc' && g < 7 ? `/coding-cauldron/gr${g}/${key}${lang === 'af' ? '.af' : ''}.html` : t === 'cc' ? '/computer-codex.html?key=' + encodeURIComponent(key)
    : t === 'cj' ? `/code-conjurer.html?grade=${g}&lesson=${encodeURIComponent(key)}` : `/drawing-druid/chapters/${g}.html`;
}
/* The lesson after this one: in the page's own order where it has one, otherwise the next on this topic. */
function after() {
  try {
    if (codex) { const l = LESSONS[currentLesson + 1]; return l && String(l.grade) === grade ? `cc:${grade}:${l.key}` : ''; }
    if (oracle) { const l = LESSONS[currentLesson + 1]; return l ? 'ao:8:' + l.key : ''; }
    if (conj) { const l = LESSONS[lessonGrade][lessonIndex + 1]; return l ? `cj:${grade}:${l.title}` : ''; }
  } catch (e) { return ''; }
  const l = (stage.order || stage.lessons || []).filter(r => r.slice(0, 2) === ref.slice(0, 2)), i = l.indexOf(ref); return i < 0 ? '' : l[i + 1] || '';
}
/* Rewriting a link between the press and the release of a click loses the click, so only real changes are written. */
const put = (el, html) => { if (el.mlpHtml !== html) { el.mlpHtml = html; el.innerHTML = html; } };
function contents() {
  const L = W[lang];
  const more = (stage.lessons || []).filter(r => r !== ref);
  put(menu, `<h2>${L.here}</h2>${parts.map((p, i) => `<button type="button" data-i="${i}" ${i === cur ? 'aria-current="true"' : ''}>${esc(p.title)}</button>`).join('')}` +
    (more.length ? `<h2>${L.others}</h2>${more.map(r => `<a href="${link(r)}" data-r="${r}">${esc(name(r))}</a>`).join('')}` : '') +
    `<div class="mlp-x"><button type="button" class="mlp-al">${one ? L.all : L.one}</button>${app ? `<button type="button" class="mlp-ch">${maths ? L.chapters : L.list}</button>` : ''}${conj ? `<button type="button" class="mlp-ed">${L.editor}</button>` : ''}${cards ? `<a href="${cards}">${L.cards}</a>` : ''}</div>`);
}

/* A link to the lesson's own flashcards, where it has a set. */
let cards = '';
function deck() {
  if (kind !== 'science' || !window.fetch) return;
  const key = path.replace(/^\/+/, '').replace(/(\.af)?\.html$/, ''), dir = key.slice(0, key.lastIndexOf('/')), slug = key.slice(key.lastIndexOf('/') + 1), base = '/assets/memory-mirror/';
  fetch(base + 'manifest.json').then(r => r.json()).then(x => { const g = x.groups.find(y => y.path === dir); return g && fetch(base + g.file).then(r => r.json()); })
    .then(d => { if (d && d.decks.some(x => x.lesson === slug)) { cards = '/memory-mirror.html?lesson=' + encodeURIComponent(key); if (parts.length) contents(); } }).catch(() => {});
}

/* ── Taps ── */
/* An iPhone first turns a tap into a mouse hover, and sometimes leaves it at that: the button changes colour
   and the click never comes. So a tap on a lesson's button is acted on when the finger lifts. A swipe, a long
   press, two fingers, or a page that is still gliding stays with the browser. */
function taps() {
  const BUTTON = 'button,a[href],.mc-option,.mc-opt', NOT = '.ml-nb-panel,.sim-outer,[contenteditable],[draggable=true]';
  let t = null;
  document.addEventListener('touchstart', e => {
    const b = e.touches.length === 1 && root.classList.contains('mlp') && e.target.closest && e.target.closest(BUTTON), p = e.touches[0];
    t = b && !b.closest(NOT) ? { b, x: p.clientX, y: p.clientY, at: e.timeStamp } : null;
  }, { capture: true, passive: true });
  document.addEventListener('touchcancel', () => { t = null; }, true);
  document.addEventListener('touchmove', e => { const p = e.touches[0]; if (t && Math.hypot(p.clientX - t.x, p.clientY - t.y) > 12) t = null; }, { capture: true, passive: true });
  document.addEventListener('touchend', e => {
    const was = t; t = null;
    if (!was || e.defaultPrevented || !e.cancelable || e.timeStamp - was.at > 700 || !was.b.isConnected) return;
    e.preventDefault(); // no hover and no second click
    const a = document.activeElement; if (a && a.matches('input,textarea') && !was.b.closest('.mlk')) a.blur(); // closes the keyboard, as a click would
    was.b.click();
  }, { passive: false });
}

/* ── The frame ── */
function frame() {
  const jump = (e, r) => {
    if (unfinished()) { e.preventDefault(); $('#btnNext').click(); view(); return; }
    if ((swap || conj) && e.currentTarget.matches('.mlp-go')) { const b = $(codex ? '#nextBtn' : oracle ? '#btnNext' : '#lesNext'); if (r) e.preventDefault(); if (r || conj) b.click(); return; } // the page's own button also saves progress
    if (!maths || !r || typeof window.selectTopic !== 'function') return; const id = +r.split(':')[2]; e.preventDefault(); history.pushState(null, '', '?topic=' + id); window.selectTopic(id);
  };
  po = add('aside', { className: 'mlp-po' }); po.setAttribute('data-ml-no-theme', '');
  po.innerHTML = '<div class="mlp-dr"></div><div class="mlp-ct"><input type="range" min="0" max="1" step=".005"><p class="mlp-cap" aria-live="polite"></p></div>';
  foot = add('div', { className: 'mlp-ft' }); foot.setAttribute('role', 'navigation'); foot.setAttribute('data-ml-no-theme', '');
  foot.innerHTML = '<button type="button" class="mlp-pv"></button><span class="mlp-now" role="status" tabindex="-1"></span><button type="button" class="mlp-nx"><span></span></button><a class="mlp-go" hidden></a>';
  $('.mlp-go', foot).onclick = e => jump(e, e.target.dataset.r);
  top = add('div', { className: 'mlp-top' }); top.setAttribute('data-ml-no-theme', '');
  top.innerHTML = '<a class="mlp-bk"></a><span class="mlp-ti"></span><button type="button" class="mlp-one"></button><button type="button" class="mlp-co" aria-expanded="false" aria-controls="mlp-menu"></button>';
  menu = add('div', { className: 'mlp-mn', id: 'mlp-menu', hidden: true }); menu.setAttribute('data-ml-no-theme', '');
  document.body.append(po, foot, menu);
  const bar = $('[data-ml-bar]'); bar.classList.add('mlp-bar'); bar.prepend(top);

  const slide = $('input', po), dr = $('.mlp-dr', po);
  slide.oninput = () => { cancelAnimationFrame(raf); val = +slide.value; paint(); };
  let drag = null;
  dr.onpointerdown = e => { if (stage.paint) return; cancelAnimationFrame(raf); drag = [e.clientX, val]; dr.setPointerCapture(e.pointerId); };
  dr.onpointermove = e => { if (!drag) return; val = Math.max(0, Math.min(1, drag[1] + (e.clientX - drag[0]) / (dr.clientWidth * .8))); paint(); };
  dr.onpointerup = dr.onpointercancel = () => { drag = null; };

  $('.mlp-pv', foot).onclick = () => show(cur - 1, true);
  $('.mlp-nx', foot).onclick = () => show(cur + 1, true);
  $('.mlp-one', top).onclick = () => { one = !one; reading = -1; view(); paint(); if (parts[cur].nodes.length && !one && cur) (parts[cur].nodes.find(heading) || parts[cur].nodes[0]).scrollIntoView(); else scrollTo(0, 0); };
  const co = $('.mlp-co', top), shut = f => { if (menu.hidden) return; menu.hidden = true; co.setAttribute('aria-expanded', 'false'); if (f) co.focus(); };
  co.onclick = () => { menu.hidden = !menu.hidden; co.setAttribute('aria-expanded', !menu.hidden); if (!menu.hidden) ($('[aria-current]', menu) || menu).focus(); };
  menu.onclick = e => {
    const b = e.target.closest('button,a'); if (!b) return;
    if (b.dataset.i) { shut(); show(+b.dataset.i, true); }
    else if (b.matches('.mlp-al')) { shut(); $('.mlp-one', top).click(); }
    else if (b.matches('.mlp-ed')) { shut(); $('#lesClose').click(); }
    else if (b.matches('.mlp-ch')) { shut(); drawer(true); }
    else if (maths && b.dataset.r && typeof window.selectTopic === 'function') {
      shut(); jump(e, b.dataset.r);
    }
  };
  document.addEventListener('scroll', () => { if (one || !ready || !parts.length || !stage) return; const k = here(); if (k !== cur) { cur = k; mark = partTop(k); view(); } }, { capture: true, passive: true });
  if (maths) {
    document.addEventListener('ml:step', () => { if (ready && parts.length && stage) paint(); });
    document.addEventListener('scroll', () => {
      if (one || !parts.length || !stage) return;
      let k = 0; parts.forEach((q, i) => { if (q.nodes[0] && q.nodes[0].getBoundingClientRect().top < innerHeight * .45) k = i; });
      if (k !== reading) { reading = k; paint(); }
    }, { capture: true, passive: true });
  }
  if (m[1] === 'science-sage') { const look = () => { if (!ready || !examples || !parts.length || !stage) return; const x = onScreen(); if (x !== shownEx) paint(); }; addEventListener('scroll', () => { picked = null; look(); }, { passive: true }); ['pointerover', 'pointerup'].forEach(n => document.addEventListener(n, e => { const x = (examples || []).find(x => x.nodes.some(n => n.contains(e.target))); if (x && x !== picked) { picked = x; look(); } })); addEventListener('resize', look); if (window.ResizeObserver) new ResizeObserver(look).observe(document.body); document.addEventListener('click', () => { setTimeout(look, 60); setTimeout(look, 450); }); } // a click can open a folded block
  document.addEventListener('pointerdown', e => { if (!menu.contains(e.target) && !co.contains(e.target)) shut(); if (root.classList.contains('mlp-drawer') && !e.target.closest('#sidebar,#lessonSidebar')) drawer(false); });
  onkey = e => {
    if (e.key === 'Escape') { if (!menu.hidden || root.classList.contains('mlp-drawer')) e.stopImmediatePropagation(); shut(true); drawer(false); return; }
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    if (swap || conj) e.stopImmediatePropagation(); // the page's own arrows would jump to another lesson
    if (druid || !one || !menu.hidden || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented) return;
    if (e.target.closest && e.target.closest('input,textarea,select,canvas,[contenteditable],[role=slider],[role=tab],.ml-nb-panel,.sim-outer,#mlx-root,#tab-explore,.mini-word')) return;
    show(cur + (e.key === 'ArrowRight' ? 1 : -1));
  };
  addEventListener('popstate', () => { const t = new URLSearchParams(location.search).get('topic'); if (maths && t && window.selectTopic && 'mm:' + grade + ':' + t !== ref) window.selectTopic(+t); });
}
/* Maths keeps its list of chapters, mixed exam practice and progress in a drawer. */
function drawer(v) {
  const s = $(conj ? '#lessonSidebar' : '#sidebar'); if (!s) return;
  if (v) { root.classList.add('mlp-drawer'); s.inert = false; const a = $('.topic-item.active,.les-item.active,.lesson-item.active', s); if (a) a.scrollIntoView({ block: 'center' }); }
  else root.classList.remove('mlp-drawer');
}

/* ── Keeping up with the page ── */
const ASKED = +(/[?&]g=(8|9|1[0-2])(?:&|$)/.exec(location.search) || [])[1] || 0; // the grade in the link, before this layout writes its own
function where() {
  try { // the pages' own variables
    if (kind === 'science') return `${{ 'tech-tower': 'tt', 'coding-cauldron': 'cc' }[m[1]] || 'ss'}:${grade}:${m[3].replace(/(\.af)?\.html$/, '')}`;
    if (maths) return currentTopicId || ($('.lesson-heading') && TOPICS.some(t => t.id === 0)) ? `mm:${grade}:${currentTopicId}` : ''; // Grade 9 begins with topic 0
    if (codex) { const l = LESSONS[currentLesson]; if (!l) return ''; grade = String(l.grade); return `cc:${grade}:${l.key}`; }
    if (oracle) { const g = ASKED || (window.MLGrade && MLGrade.get()) || 8; grade = String(Math.max(8, g)); return 'ao:8:' + LESSONS[currentLesson].key; } // one set of lessons for every grade
    if (conj) { if (lessonOverlay.classList.contains('hidden')) return ''; grade = String(lessonGrade); return `cj:${grade}:${LESSONS[lessonGrade][lessonIndex].title}`; }
    const r = 'dd:' + m[2], has = g => ML_TOPICS[g] && ML_TOPICS[g].egd.some(t => t[4].includes(r)), q = new URLSearchParams(location.search).get('g'), mine = window.MLGrade && MLGrade.get();
    grade = [q, mine, 10, 11, 12].map(String).find(has); return grade ? r : '';
  } catch (e) { return ''; }
}
function off() { lastRef = ''; root.classList.remove('mlp', 'mlp-drawer'); if (swap) root.classList.remove('mlp-room'); window.MLParts.on = false; }
function title() {
  const h = $(maths ? '.lesson-heading' : conj ? '.les-title' : '.lesson-title'); return h ? plain(h.textContent) : document.title;
}
function sync(first) {
  ref = where(); if (!ref) { if (!maths) off(); return; }
  if (swap && !got[kit(grade)]) { opening = opening || first; if (wait !== grade) { const g = wait = grade; bring(g).then(() => { if (wait === g) wait = ''; sync(); }); } return; }
  if (swap) { first = first || opening; opening = false; }
  const mark = oracle ? ref + '@' + kit(grade) : ref, fresh = mark !== lastRef;
  if (fresh) { stage = (window.MLStage && !(oracle && +grade >= 10) && MLStage(ref)) || posterStage(ref); }
  if (!stage) return off();
  if (!root.classList.contains('mlp')) root.classList.add('mlp'); window.MLParts.on = true;
  if (swap) root.classList.toggle('mlp-room', !!stage.paint);
  if (maths) lang = document.documentElement.lang === 'af' || (window.MLLang && MLLang.getLang() === 'af') ? 'af' : 'en';
  ink.textContent = `.mlp{--c:${stage.colour}}`; // in a sheet the light theme leaves alone, so the poster keeps its colour
  if (druid) { try { lang = (localStorage.getItem('dd-lang') || localStorage.getItem('dd-quiz-lang') || localStorage.getItem('ml_lang')) === 'af' ? 'af' : 'en'; } catch (e) {} }
  const L = W[lang], bk = $('.mlp-bk', top), old = parts[cur];
  put(bk, `<i aria-hidden="true"></i><span>${stage.subject[lang === 'af' ? 1 : 0]}</span>`); bk.href = stage.subject[2];
  $('.mlp-ti', top).textContent = title(); put($('.mlp-co', top), `<i aria-hidden="true"></i><span>${L.contents}</span>`); $('input', po).setAttribute('aria-label', stage.slider ? stage.slider.label[lang === 'af' ? 1 : 0] : L.slide); $('input', po).hidden = stage.slider === false; $('input', po).step = stage.slider ? 1 / stage.slider.steps : .005; foot.setAttribute('aria-label', L.parts);
  if (app) { const b = $('#lessonPanel .lesson-body,#lessonContent .lesson-body'); if (b) eye.observe(b, { childList: true }); }
  parts = build(); if (!parts.length) return;
  if (m[1] === 'science-sage') findExamples();
  const active = parts.findIndex(p => shown(p.panel));
  if (fresh) {
    lastRef = mark; const h = !druid && /^#p(\d+)$/.exec(location.hash);
    let i = first && h ? h[1] - 1 : active > 0 ? active : 0;
    // A link into a section, such as #ph-scale, opens the part that holds it.
    if (first && !h && !druid && location.hash.length > 1) { const t = document.getElementById(decodeURIComponent(location.hash.slice(1))), q = t && t.closest('[data-mlp]'); if (q) i = +q.dataset.mlp; }
    val = stage.start(Math.min(i, parts.length - 1), parts.length); show(i); ready = true;
  } else {
    if (old && !shown(parts[Math.min(cur, parts.length - 1)].panel) && active >= 0) { cur = active; moveTo(stage.start(cur, parts.length)); scrollTo(0, 0); }
    cur = Math.min(cur, parts.length - 1); view(); if (lang !== drawnIn) paint(); // the caption follows the language
  }
}
const eye = new MutationObserver(() => later()); // questions and pictures that the page adds a moment later join their part
let queued = 0;
const later = () => { if (busy) return; clearTimeout(queued); queued = setTimeout(() => sync(), 0); };

async function start() {
  lang = swap || conj ? 'en' : /\.af\.html$/.test(path) || root.lang === 'af' || (maths && window.MLLang && MLLang.getLang() === 'af') ? 'af' : 'en';
  if (senior) await Promise.all(POSTERS.map(load));
  if (!$('[data-ml-bar]')) return;
  if (swap || conj) await new Promise(ok => document.readyState === 'complete' ? ok() : addEventListener('load', () => setTimeout(ok), { once: true })); // after the page has opened the linked lesson
  frame(); taps(); deck(); sync(true);
  eye.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  if (app) eye.observe(document.getElementById({ maths: 'lessonPanel', codex: 'lessonContent', oracle: 'lessonContent', conj: 'lessonContentInner' }[kind]), { childList: true });
  else { const b = $('.lesson-body') || $('#tab-lesson'); if (b) eye.observe(b, { childList: true }); }
  if (conj) eye.observe(document.getElementById('lessonOverlay'), { attributes: true, attributeFilter: ['class'] });
  if (druid) document.addEventListener('click', e => { if (e.target.closest('.dl-lang')) later(); });
  if (oracle) { document.addEventListener('ml-grade', later); document.addEventListener('click', e => { if (e.target.closest('.order-slot')) setTimeout(() => $$('.slot-content').forEach(clean)); }); }
  if (!swap && !conj) panels().forEach((p, i) => eye.observe(p.el, { attributes: true, attributeFilter: ['class'], childList: !i })); // watching the same panel twice would replace the first request, so the lesson panel asks for both
  const others = () => [...root.classList].filter(c => !c.startsWith('mlp')).join(' '); // this script's own classes must not set off another round
  let seen = others();
  new MutationObserver(() => { const now = others(); if (now !== seen) { seen = now; later(); } }).observe(root, { attributes: true, attributeFilter: ['class'] });
  window.MLParts = { on: true, show, all: v => { one = !v; view(); }, get parts() { return parts; }, get examples() { return examples || []; }, get current() { return cur; }, sync };
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
