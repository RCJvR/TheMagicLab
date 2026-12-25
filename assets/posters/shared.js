/* The Magic Lab — what the Grade 10–12 pages share: the subjects, the poster drawings and the learner's
   progress. Used by subjects.html (subjects.js) and the homepage (assets/home/home.js).
   Progress is read from the learner's own rows: progress_events, lesson_results and mm_results. */
window.MLTopics = (function () {
'use strict';
const T = window.ML_TOPICS;
let lang = 'en', G = 12;
const SUBJECTS = {
  maths: ['Mathematics', 'Wiskunde', '#9ed43c'], phys: ['Physical Sciences', 'Fisiese Wetenskappe', '#ee7544'], life: ['Life Sciences', 'Lewens&shy;wetenskappe', '#4acf6b'],
  it: ['Information Technology', 'Inligtings&shy;tegnologie', '#a98bff'], cat: ['Computer Applications', 'Rekenaar&shy;toepassings', '#45b0f5'], egd: ['Engineering Graphics', 'Ingenieurs&shy;grafika', '#17c4c0'],
  ai: ['How AI works', 'Hoe KI werk', '#7a7dff', 'extra'] // AI Oracle: for everyone, so it is not one of the subjects to choose from
};

/* ── Language ── */
const AF = () => window.ML_POSTERS_AF || { text: {}, names: {} };
function say(s) { // the numbers in a caption are put back into its Afrikaans sentence
  if (lang !== 'af') return s;
  const n = [], key = s.replace(/\d+(?:[ \u00a0]\d{3})*(?:,\d+)?/g, x => '{' + n.push(x) + '}'), a = AF().text[key];
  return a === undefined ? s : a.replace(/\{(\d+)\}/g, (_, i) => n[i - 1]);
}
function needAf() {
  if (lang !== 'af' || window.ML_POSTERS_AF) return Promise.resolve();
  return new Promise(ok => { const s = document.createElement('script'); s.src = '/assets/posters/af.js'; s.onload = s.onerror = ok; document.head.appendChild(s); });
}


/* ── Drawings ── */
let uid = 0;
function art(t, p) {
  const r = MLPosters.drawing(t[1])(p), n = 'p' + (++uid) + '-';
  // Each copy gets its own pattern ids, so one hidden copy can't blank another.
  let h = r[0].replace(/\bid="([^"]+)"/g, (_, i) => `id="${n}${i}"`).replace(/url\(#([^)]+)\)/g, (_, i) => `url(#${n}${i})`);
  if (lang === 'af') h = h.replace(/(<text[^>]*>)([^<]+)(<\/text>)/g, (_, a, b, c) => a + say(b) + c);
  return [h, say(r[1])];
}
const svg = (h, t) => `<svg viewBox="${t[3] ? '0 0 300 400' : '0 55 300 290'}" preserveAspectRatio="xMidYMid ${t[3] ? 'slice' : 'meet'}" aria-hidden="true">${h}</svg>`;

/* ── Progress ── */
const ieb = r => /^cc:\d+:\w+-ieb\//.test(r);
let done = new Set(), begun = new Map(), drawn = new Set(), learner = false; // begun: lesson → when it was last open
const drawings = r => DD[r.slice(3)] || [];
function lessonState(r) {
  if (r.startsWith('dd:')) { const a = drawings(r), n = a.filter(x => drawn.has(x)).length; return n && n === a.length ? 2 : n || begun.has(r) ? 1 : 0; }
  return done.has(r) ? 2 : begun.has(r) ? 1 : 0;
}
// IEB lessons are listed, but the topic is done when its CAPS lessons are.
const core = t => { const a = t[4].filter(r => !ieb(r)); return a.length ? a : t[4]; };
function topicState(t) { const a = core(t).map(lessonState); return a.every(x => x === 2) ? 2 : t[4].some(r => lessonState(r)) ? 1 : 0; }
const nextLesson = t => core(t).find(r => lessonState(r) < 2) || core(t)[0];
function now(k) { // the topic to open first: the one last worked on, unless it is finished
  const L = T[G][k], when = t => Math.max(0, ...t[4].map(r => begun.get(r) || 0));
  let best = -1; L.forEach((t, i) => { if (topicState(t) === 1 && (best < 0 || when(t) > when(L[best]))) best = i; });
  return best >= 0 ? best : Math.max(0, L.findIndex(t => topicState(t) === 0));
}

let NAMES = {}, DD = {}, byName = {}, byKey = {}, chapterOf = {};
function index() {
  NAMES = window.ML_POSTER_LESSONS || {}; DD = window.DD_CHAPTERS || {}; byName = {}; byKey = {}; chapterOf = {};
  Object.keys(NAMES).forEach(r => {
    const [t, g, ...k] = r.split(':');
    if (t === 'cc') byKey[k.join(':')] = r;
    if (t === 'ao') byName['ao' + NAMES[r][0].toLowerCase()] = r;
    if (t === 'ss' || t === 'mm') NAMES[r].forEach(n => { byName[t + g + String(n).toLowerCase()] = r; });
  });
  Object.keys(DD).forEach(c => DD[c].forEach(id => { chapterOf[id] = 'dd:' + c; }));
}
index();
async function progress() {
  const A = window.MagicLabAuth, p = A && A.getProfile && A.getProfile();
  done = new Set(); begun = new Map(); drawn = new Set(); learner = !!(p && p.role === 'student');
  if (!learner) return;
  const sb = A._supabase(), events = [];
  const touch = (r, at) => { if (r && NAMES[r] && at >= (begun.get(r) || 0)) begun.set(r, at || 1); };
  const pages = async () => { for (let i = 0; i < 4; i++) {
    const r = await sb.from('progress_events').select('tool,event_type,topic,grade,metadata,created_at').eq('user_id', p.id).in('event_type', ['lesson_complete', 'topic_started']).order('created_at', { ascending: false }).range(i * 1000, i * 1000 + 999);
    if (r.error) throw r.error; events.push(...(r.data || [])); if ((r.data || []).length < 1000) return; } };
  const [, lr, mr] = await Promise.all([pages(), sb.from('lesson_results').select('tool,grade,data').eq('user_id', p.id), sb.from('mm_results').select('grade,data').eq('user_id', p.id)]);
  if (lr.error) throw lr.error; if (mr.error) throw mr.error;
  events.forEach(e => {
    const m = e.metadata || {}, at = Date.parse(e.created_at) || 0, name = String(e.topic || '');
    let r = null;
    if (e.tool === 'drawing-druid') { r = chapterOf[name]; if (r && e.event_type === 'lesson_complete') drawn.add(name); touch(r, at); return; }
    if (e.tool === 'math-magician') r = m.topicId != null ? `mm:${e.grade}:${m.topicId}` : byName['mm' + e.grade + name.toLowerCase()];
    if (e.tool === 'science-sage') r = byName['ss' + e.grade + name.toLowerCase()];
    if (e.tool === 'computer-codex') r = byKey[m.lessonKey];
    if (e.tool === 'ai-oracle') r = byName['ao' + name.toLowerCase()];
    if (e.tool === 'code-conjurer') r = `cj:${e.grade}:${name}`;
    touch(r, at); if (r && e.event_type === 'lesson_complete') done.add(r);
  });
  (lr.data || []).forEach(row => {
    const l = (row.data && row.data.l) || {};
    Object.keys(l).forEach(k => {
      const r = row.tool === 'computer-codex' ? byKey[k] : row.tool === 'science-sage' ? `ss:${row.grade}:${k}` : null, x = l[k] || {};
      touch(r, x.t || 0); if (r && x.d) done.add(r);
    });
  });
  (mr.data || []).forEach(row => Object.keys((row.data || {}).t || {}).forEach(k => touch(`mm:${row.grade}:${k}`, 0)));
}

return { SUBJECTS, say, needAf, art, svg, drawings, ieb, lessonState, topicState, nextLesson, progress, index,
  now: (g, k) => { G = g; return now(k); }, name: t => (lang === 'af' && AF().names[t[0]]) || t[0],
  set lang(v) { lang = v; }, get learner() { return learner; }, set learner(v) { learner = v; }, get drawn() { return drawn; } };
})();
