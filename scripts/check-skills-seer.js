// Checks the topics, questions and support of the Skills Seer teacher check (assets/skills-seer/*.json).
// Run: node scripts/check-skills-seer.js (after node scripts/build-skills-seer.js).
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.join(__dirname, '..'), DIR = path.join(ROOT, 'assets/skills-seer');
const bad = [], check = [];   // check: "undefined" is also a word in maths, so a person must look
const read = f => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
const dash = fs.readFileSync(path.join(ROOT, 'assets/dashboard-teacher.js'), 'utf8');
global.window = {}; eval(fs.readFileSync(path.join(ROOT, 'math-magician/answer-check.js'), 'utf8'));
const idx = read('index.json'), ids = new Set();
let topics = 0, questions = 0, longest = 0, mc = 0;
const by = {};
for (const S of idx.subjects) for (const G of S.grades) {
  const data = read(G.file), listed = G.areas.flatMap(a => a.topics);
  if (Object.keys(data).length !== listed.length) bad.push(`${G.file}: ${listed.length} topics in the index, ${Object.keys(data).length} in the file`);
  for (const t of listed) {
    const d = data[t.id], at = `${t.id} (${t.name})`; topics++;
    if (ids.has(t.id)) bad.push(`${at}: id used twice`); ids.add(t.id);
    if (!d) { bad.push(`${at}: no data`); continue; }
    if (d.q.length < 8) bad.push(`${at}: only ${d.q.length} questions`);
    if (!d.says.length) bad.push(`${at}: no learner answer to reply to`);
    if (!d.lessons.length) bad.push(`${at}: no lesson`);
    d.says.forEach(s => { if (!s[0] || !s[1]) bad.push(`${at}: empty learner answer or reply`); });
    d.lessons.forEach(l => { const u = l.u.split(/[?#]/)[0]; let f = path.join(ROOT, decodeURIComponent(u)); if (u.endsWith('/')) f = path.join(f, 'index.html'); if (!fs.existsSync(f)) bad.push(`${at}: lesson ${l.u} does not exist`); });
    d.guide.forEach(g => { if (!dash.includes(`id: '${g.id}'`) && !dash.includes(`id:'${g.id}'`)) bad.push(`${at}: guide ${g.id} does not exist`); });
    const seen = new Set();
    for (const q of d.q) {
      questions++;
      const w = `${at}: "${String(q.q).replace(/<[^>]+>/g, '').slice(0, 60)}"`;
      if (seen.has(q.q)) bad.push(`${w} is in the topic twice`); seen.add(q.q);
      if (!q.e) bad.push(`${w} has no explanation`);
      if (/previous question|(using|from) the (table|graph|diagram) above|^the same (loan|bag|graph)/i.test(q.q)) bad.push(`${w} needs another question to make sense`);
      if (/\[object|\bNaN\b|[=:>"(]\s?undefined|undefined[<")]/.test([q.q, q.e, q.in, ...(q.o || [])].join(' | '))) check.push(w);
      if (q.l !== undefined && !d.lessons[q.l]) bad.push(`${w} points to a lesson that is not there`);
      if (q.h) for (const m of [q.q, q.e, ...(q.o || [])].join(' ').matchAll(/\bsrc="([^"]+)"/g)) if (!m[1].startsWith('data:') && !(m[1].startsWith('/') && fs.existsSync(path.join(ROOT, m[1])))) bad.push(`${w}: picture ${m[1]} does not exist`);
      if (q.o) {
        if (q.o.length < 2 || !(q.a >= 0 && q.a < q.o.length)) bad.push(`${w}: right answer is not one of the options`);
        if (new Set(q.o.map(o => String(o).trim())).size !== q.o.length) bad.push(`${w}: two options are the same`);
        if (!q.h && q.o.length > 2) { const L = q.o.map(o => String(o).length), x = L[q.a]; const lead = L.every((l, i) => i === q.a || l * 1.25 < x); mc++; const b = by[S.id] = by[S.id] || [0, 0]; b[1]++; if (lead) { longest++; b[0]++; } }
      } else if (q.num === undefined && !window.MMAnswer.matches(q.in, { type: 'input', text: q.q, answer: q.in, altAnswers: q.alt })) bad.push(`${w}: its own answer "${q.in}" is marked wrong`);
      else if (q.num !== undefined && !isFinite(q.num)) bad.push(`${w}: answer is not a number`);
    }
  }
}
// Are the generated files up to date?
const now = Object.fromEntries(fs.readdirSync(DIR).map(f => [f, fs.readFileSync(path.join(DIR, f), 'utf8')]));
const built = cp.execFileSync(process.execPath, [path.join(__dirname, 'build-skills-seer.js')], { encoding: 'utf8' });
for (const f of fs.readdirSync(DIR)) if (fs.readFileSync(path.join(DIR, f), 'utf8') !== now[f]) bad.push(`${f} was out of date; it has been built again`);
console.log(`${topics} topics, ${questions} questions. Right answer is clearly the longest: ${Math.round(100 * longest / mc)}% (${Object.entries(by).map(([k, v]) => `${k} ${Math.round(100 * v[0] / v[1])}%`).join(', ')})`);
// A right answer that is clearly the longest gives itself away: about one in five or fewer is no better than a guess
for (const [k, v] of Object.entries(by)) if (v[0] / v[1] > 0.2) bad.push(`${k}: the right answer is clearly the longest in ${Math.round(100 * v[0] / v[1])}% of the questions; even some out in scripts/skills-seer-options.js`);
const stale = built.match(/^STALE (.*)$/m); if (stale) console.log(`Not used: ${stale[1]}`);
if (check.length) console.log(`Look at "undefined" or NaN here: ${check.join('; ')}`);
if (bad.length) { console.log(`${bad.length} problems:\n  ${bad.slice(0, 60).join('\n  ')}`); process.exit(1); }
console.log('PASS');
