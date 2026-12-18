// Random test of every `multi` sim in the generated Grade 7 chapters: node scripts/math-gr7/fuzz.js
// Each task must have one box per answer, answers that can be typed, and messages without gaps, in both languages.
const fs = require('fs'), path = require('path'), DIR = path.join(__dirname, '..', '..', 'math-magician', 'gr7');
const { multiN } = fs.existsSync(path.join(__dirname, 'sims_ch18.js')) ? require('./sims_ch18.js') : {}; // the engine that also takes negative answers
const src0 = require('../math-gr6/sims_ch15.js').multi.toString(), srcN = String(multiN), rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)); let n = 0, bad = 0;
for (let ch = +(process.argv.find(a => /^\d+$/.test(a)) || 1); fs.existsSync(path.join(DIR, `ch${ch}.js`)); ch++) for (const s of ['', '.af']) {
  let D; new Function('MathMagician', fs.readFileSync(path.join(DIR, `ch${ch}${s}.js`), 'utf8'))({ registerChapter: (_, d) => { D = d; } });
  D.topics.forEach(t => {
    const b = t.lesson.body, neg = b.includes(srcN), src = neg ? srcN : src0, i = b.indexOf(src); if (i < 0) return console.log(t.id + s, 'own sim'); const r = b.slice(i + src.length), L = new Function('const __rev = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v && v.__fn ? (0, eval)("(" + v.__fn + ")") : v])); return ' + r.slice(r.indexOf('(') + 1, r.indexOf(', document.getElementById')))(); n++; const seen = new Set();
    for (let k = 0; k < 3000; k++) {
      const d = L.gen(rnd), h = L.show(d, L), boxes = [...h.matchAll(/data-i="(\d)"/g)].map(m => +m[1]).sort().join(''), want = d.w.map((_, j) => j).join(''), msg = [h, L.ok(d, L), ...d.w.map((_, j) => L.err(j, d, L))];
      const e = boxes !== want ? 'boxes ' + boxes + ' want ' + want : d.w.some(v => !(neg || v >= 0) || v !== Math.round(v * 1e4) / 1e4) ? 'answer ' + d.w : msg.find(m => !m || /undefined|NaN|\{\d\}|\bnull\b|Infinity/.test(m)) !== undefined ? 'message ' + msg.map(m => String(m).slice(0, 200)).join(' || ') : d.w.some((v, j) => h.includes(`<select class="g4-input" data-i="${j}"`) && !(v % 100 === 0 && v > 0)) ? 'choice ' + d.w : '';
      if (e) { bad++; if (bad < 8) console.log('BAD', t.id + s, e, JSON.stringify(d).slice(0, 200)); break; } seen.add(d.w.join());
    }
    if (!s) { const d = L.gen(rnd); console.log(t.id, seen.size, 'different answers; e.g.', d.w.map(v => v / 100).join(' | '), '→', L.ok(d, L).replace(/<[^>]+>/g, '')); }
  });
}
console.log(n, 'sims tested,', bad, 'with a problem');
