/* Writes assets/first-steps/gr4.js … gr12.js: what the "Start here" panel (assets/next-step.js) offers a new learner,
   subject → topic → lesson, in English and Afrikaans. One small file per grade, so a phone fetches only its own.
   Everything comes from the lists the album, the building and the posters are drawn from:
     Gr 4–6    assets/album/data.js, assets/album/maths.js
     Gr 7–9    assets/building/data.js, assets/building/maths.js
     Gr 10–12  assets/posters/topics.js, lessons.js, af.js, shared.js
   Run it again after changing a lesson's name in one of them:  node scripts/build-first-steps.js   (--check: only report)

   Subject: [key, name, name in Afrikaans, topics]. Topic: [name, name in Afrikaans, lessons]. Lesson: [ref, name, name in Afrikaans]. */
const fs = require('fs'), path = require('path'), vm = require('vm'), root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const box = vm.createContext({ console, localStorage: { getItem: () => null, setItem() {} }, document: { addEventListener() {}, documentElement: { dataset: {} } }, location: { search: '' }, URLSearchParams });
box.window = box;
['assets/album/data.js', 'assets/album/maths.js', 'assets/building/data.js', 'assets/building/maths.js', 'assets/posters/topics.js', 'assets/posters/lessons.js', 'assets/posters/af.js'].forEach(f => vm.runInContext(read(f), box, { filename: f }));
const W = box, soft = s => String(s).replace(/&shy;|\u00ad/g, '').replace(/&amp;/g, '&'), bad = [];

const NAMES = { maths: ['Maths', 'Wiskunde'], sci: ['Science', 'Wetenskap'], tech: ['Technology', 'Tegnologie'], code: ['Coding & Robotics', 'Kodering en Robotika'],
  phys: ['Physical Sciences', 'Fisiese Wetenskappe'], life: ['Life Sciences', 'Lewenswetenskappe'], it: ['IT', 'IT'], cat: ['CAT', 'RTT'], egd: ['Engineering Graphics & Design', 'Ingenieursgrafika en -ontwerp'] };
const STRANDS = { design: ['Design skills', 'Ontwerpvaardighede'], mechanical: ['Mechanical systems', 'Meganiese stelsels'], structures: ['Structures', 'Strukture'], electrical: ['Electrical systems', 'Elektriese stelsels'], processing: ['Processing', 'Verwerking'], systems: ['Systems and control', 'Stelsels en beheer'] };

// Does the lesson exist? Pages are looked up as files; the rest in the tool's own list.
const java = read('code-conjurer.html');
const cat = vm.createContext({ console }); cat.window = cat; vm.runInContext(read('lesson-catalog.js'), cat);
const known = new Set(Object.values(cat.ML_LESSON_CATALOG).flat().flatMap(g => g.lessons.map(l => l.ref)).filter(Boolean));
function check(ref) {
  const [t, g, ...k] = ref.split(':'), key = k.join(':'), file = { ss: 'science-sage', tt: 'tech-tower' }[t];
  const ok = file ? fs.existsSync(path.join(root, file, 'gr' + g, key + '.html')) && fs.existsSync(path.join(root, file, 'gr' + g, key + '.af.html'))
    : t === 'cc' && +g < 7 ? fs.existsSync(path.join(root, 'coding-cauldron/gr' + g, key + '.html'))
    : t === 'mm' || t === 'cc' ? known.has(ref) : t === 'dd' ? fs.existsSync(path.join(root, 'drawing-druid/chapters', g + '.html')) : t === 'cj' ? new RegExp('title: *[\'"]' + key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[\'"]').test(java) : false;
  if (!ok) bad.push(ref);
}
// CAT, IT and Java lessons are in English only, so their names stay English; the CAPS and IEB versions of one topic say which they are.
const lesson = (ref, en, af) => {
  check(ref); if (!af && /^c[cj]:1/.test(ref)) af = en; if (!en || !af) bad.push(ref + ' has no name');
  const c = (ref.match(/-(caps|ieb)\//) || [])[1];
  return [ref, soft(en) + (c ? ` (${c.toUpperCase()})` : ''), soft(af) + (c ? ` (${c === 'caps' ? 'KABV' : 'IEB'})` : '')];
};
const topic = (n, l) => [soft(n[0]), soft(n[1]), l];
const subject = (k, topics) => [k, ...NAMES[k], topics.filter(t => t[2].length)];

const out = {};
for (const g of [4, 5, 6]) {
  const A = W.MLAlbum, file = t => (i) => A.list(g, i, t).map(x => lesson(`${t}:${g}:${x[0]}`, x[3], x[4]));
  out[g] = [
    subject('maths', [0, 1, 2, 3].flatMap(i => A.chapters(g, i)).sort((a, b) => a[0] - b[0]).map(c => topic([c[2], c[3]], c[4].map(x => lesson(`mm:${g}:${x[0]}`, x[1], x[2]))))),
    subject('sci', A.PAGES.map((p, i) => topic(p.name, file('ss')(i)))),
    subject('code', A.codeOf(g).map((p, i) => topic(p.name, file('cc')(i))))
  ].filter(s => s[3].length);
}
for (const g of [7, 8, 9]) {
  const own = g === 9 ? 8 : g, floor = f => [f[1], f[2]], tech = {};
  W.ML_TECH[g].flat().forEach(x => { const s = x[0].split('/')[0]; (tech[s] = tech[s] || []).push(lesson(`tt:${g}:${x[0]}`, x[1], x[2])); });
  out[g] = [
    subject('maths', W.ML_MATHS[g].map((l, i) => topic(floor(W.ML_MATHS_FLOORS[g][i]), l.map(x => lesson(`mm:${g}:${x[0]}`, x[1], x[2]))))),
    subject('sci', W.ML_ROOMS[g].map((l, i) => topic(W.MLRooms.FLOORS[i].name, l.map(x => lesson(`ss:${g}:${x[0]}`, x[1], x[2]))))),
    subject('tech', Object.keys(tech).map(s => { if (!STRANDS[s]) bad.push('strand ' + s); return topic(STRANDS[s], tech[s]); })),
    subject('code', W.ML_CODE[g].map((l, i) => topic(floor(W.ML_CODE_FLOORS[g][i]), l.map(x => lesson(`cc:${own}:${x[0]}`, x[1], x[2])))))
  ];
}
const AF = new Map(Object.entries(W.ML_POSTERS_AF.names).map(n => [soft(n[0]), n[1]]));
for (const g of [10, 11, 12]) out[g] = ['maths', 'phys', 'life', 'cat', 'it', 'egd'].map(k => subject(k, W.ML_TOPICS[g][k].map(t => {
  const af = AF.get(soft(t[0])); if (!af) bad.push('no Afrikaans for ' + t[0]);
  return topic([t[0], af || t[0]], t[4].map(r => lesson(r, ...(r[0] === 'd' ? [t[0], af] : W.ML_POSTER_LESSONS[r] || []))));
})));

const write = !process.argv.includes('--check'), dir = path.join(root, 'assets/first-steps'); let stale = 0;
if (bad.length) { console.error('Problems:', bad); process.exit(1); }
if (write) fs.mkdirSync(dir, { recursive: true });
for (const g in out) {
  const f = path.join(dir, `gr${g}.js`), s = `/* Written by scripts/build-first-steps.js: edit that file or its sources, not this one. */\n(window.ML_FIRST = window.ML_FIRST || {})[${g}] = ${JSON.stringify(out[g]).replace(/\],\[/g, '],\n[')};\n`;
  if (!write) stale += !fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== s; else fs.writeFileSync(f, s);
  console.log(`Gr ${g} ${(s.length / 1024).toFixed(1)} KB:`, out[g].map(s => `${s[1]} ${s[3].length} topics, ${s[3].reduce((n, t) => n + t[2].length, 0)} lessons`).join('; '));
}
if (stale) { console.error(stale + ' files are out of date'); process.exit(1); }
