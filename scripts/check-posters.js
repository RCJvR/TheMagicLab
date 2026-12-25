// Checks subjects.html: every topic has a working drawing, every lesson exists, every Gr 10–12 lesson has a
// poster, and every name, caption and drawing label has its Afrikaans. Also writes assets/posters/lessons.js,
// the lesson names in both languages. Run: node scripts/check-posters.js (after changing lessons or posters).
const fs = require('fs'), path = require('path');
process.chdir(path.join(__dirname, '..'));
global.window = {};
for (const f of ['lesson-catalog.js', 'assets/posters/drawings.js', 'assets/posters/topics.js', 'drawing-druid/chapter-manifest.js']) require(path.resolve(f));
if (fs.existsSync('assets/posters/af.js')) require(path.resolve('assets/posters/af.js'));
const { ML_LESSON_CATALOG: CAT, ML_TOPICS: T, ML_TOPIC_EXTRA: X, MLPosters: P, DD_CHAPTERS: DD } = window, AF = window.ML_POSTERS_AF || { text: {}, names: {} };
const bad = [], plain = s => s.replace(/<[^>]+>/g, '').replace(/&shy;/g, '').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, '’').replace(/\s+/g, ' ').trim();

// 1. Lessons and their names
const name = {}, all = [];
for (const tool in CAT) for (const g of CAT[tool]) for (const l of g.lessons) if (l.ref && /^\w+:1[0-2]:/.test(l.ref)) { name[l.ref] = [l.label]; all.push(l.ref); }
const cj = fs.readFileSync('code-conjurer.html', 'utf8'), block = cj.slice(cj.indexOf('const LESSONS'), cj.indexOf('let lessonGrade'));
let g = 0;
for (const m of block.matchAll(/^\s*(1[0-2]):\s*\[|^\s*title:\s*"([^"]+)"/gm)) { if (m[1]) g = m[1]; else { const r = `cj:${g}:${m[2]}`; name[r] = [m[2]]; all.push(r); } }
for (const c in DD) name['dd:' + c] = [plain(fs.readFileSync(`drawing-druid/chapters/${c}.html`, 'utf8').match(/<title>([^<|]*?) (?:—|–) (?:Grade|Drawing)/)[1])];
const ao = [...fs.readFileSync('assets/building/data.js', 'utf8').matchAll(/^\s*\["([\w-]+)", "([^"]+)", "([^"]+)", "ao"\]/gm)], titles = [...fs.readFileSync('ai-oracle.html', 'utf8').matchAll(/^\s*key: '([\w-]+)',\s*title: '([^']+)'/gm)];
ao.forEach((m, i) => { const r = 'ao:8:' + m[1]; name[r] = [m[2], m[3]]; all.push(r); if (!titles[i] || titles[i][1] !== m[1] || titles[i][2] !== m[2]) bad.push('AI Oracle lesson and room differ: ' + m[1]); });
if (ao.length !== titles.length) bad.push('AI Oracle has ' + titles.length + ' lessons and ' + ao.length + ' rooms');
// Afrikaans: the lesson's own page, or its chapter file
const sage = fs.readFileSync('science-sage/index.html', 'utf8');
for (const r of all) {
  const [t, gr, ...k] = r.split(':'), key = k.join(':');
  if (t === 'ss') {
    const m = sage.match(new RegExp(`href="gr${gr}/${key}\\.html"[^>]*?data-af-html='([^']*)'`));
    const h = m || fs.readFileSync(`science-sage/gr${gr}/${key}.af.html`, 'utf8').match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
    if (h) name[r][1] = plain(h[1]);
  }
  if (t === 'mm') {
    const ch = Math.floor(+key / 100), s = fs.readFileSync(`math-magician/gr${gr}/ch${ch}.af.js`, 'utf8');
    const m = s.match(new RegExp(`id:\\s*${key},[\\s\\S]*?name:\\s*(["'\`])(.*?)\\1,?\\s*\\n`));
    if (m) name[r][1] = plain(m[2]); else bad.push('no Afrikaans name: ' + r);
  }
}
const used = new Set();
for (const gr in T) for (const k in T[gr]) for (const t of [...T[gr][k], ['', '', 0, 0, X[gr][k] || []]]) for (const r of t[4]) { used.add(r); if (!name[r]) bad.push('no such lesson: ' + r); }
all.filter(r => !used.has(r)).forEach(r => bad.push('lesson without a poster: ' + r));

// 2. Drawings and their Afrikaans
const key = s => { let n = 0; return s.replace(/\d+(?:[ \u00a0]\d{3})*(?:,\d+)?/g, () => '{' + (++n) + '}'); };
const slots = s => (s.match(/\{\d+\}/g) || []).sort().join();
let drawings = new Set(), missing = new Set();
const front = [...fs.readFileSync('drawing-druid/index.html', 'utf8').matchAll(/<a href="([^"]+)" data-g="[\d ]+" data-n="\w+" data-d="([^"]+)" data-v="([\d.]+)" data-af="([^"]+)"/g)]; // the front page of Drawing Druid
front.forEach(m => { if (!fs.existsSync('drawing-druid/' + m[1])) bad.push('no such chapter: ' + m[1]); }); if (!front.length) bad.push('no chapters found on drawing-druid/index.html');
for (const t of [...Object.values(T).flatMap(g => Object.values(g).flat()), ...front.map(m => [null, m[2]])]) {
  if (t[0] && !AF.names[t[0]]) missing.add('name: ' + t[0]);
  if (drawings.has(t[1])) continue; drawings.add(t[1]);
  const f = P.drawing(t[1]); if (!f) { bad.push('no drawing: ' + t[1]); continue; }
  for (let i = 0; i <= 200; i++) {
    const r = f(i / 200);
    if (/NaN|undefined|Infinity/.test(r.join(''))) { bad.push('broken drawing: ' + t[1] + ' at ' + i / 200); break; }
    const texts = [r[1], ...[...r[0].matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map(m => m[1].replace(/<[^>]*>/g, '')).filter(s => /[a-zA-Z]{2,}/.test(key(s)))];
    for (const s of texts) { const a = AF.text[key(s)]; if (a === undefined) missing.add(t[1] + ': ' + key(s)); else if (slots(a) !== slots(key(s))) bad.push('numbers differ: ' + key(s)); }
  }
}
fs.writeFileSync('assets/posters/lessons.js', '/* Lesson names for subjects.html, [English, Afrikaans]. Written by scripts/check-posters.js. */\nwindow.ML_POSTER_LESSONS = {\n' + [...used].map(r => ` ${JSON.stringify(r)}: ${JSON.stringify(name[r])}`).join(',\n') + '\n};\n');
console.log(`${drawings.size} drawings, ${used.size} lessons on posters, ${missing.size} texts without Afrikaans, ${bad.length} problems`);
[...new Set(bad)].slice(0, 40).forEach(x => console.log('  ' + x));
if (process.argv[2] === '-v') missing.forEach(x => console.log('  ' + x));
process.exitCode = bad.length ? 1 : 0;
