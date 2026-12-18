// Independent check of the generated Grade 7 chapters: node scripts/math-gr7/check.js
// 1. Every "a op b = c" chain in lessons, hints, worked steps, workbook parts and notes is worked out again with exact fractions.
// 2. The answer of every question must appear in its worked steps. 3. EN and AF must have the same numbers.
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..', '..', 'math-magician', 'gr7');
const clean = h => h.replace(/(\d)²/g, '$1^2').replace(/(\d)³/g, '$1^3').replace(/<sup>(\d+)<\/sup>/g, '^$1').replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<script[\s\S]*?<\/script>/g, ' ')
  .replace(/<span style="white-space:nowrap;font-weight:800">(\w+)<span style="display:inline-flex[^>]*><span[^>]*>(.*?)<\/span><span>(.*?)<\/span><\/span><\/span>/g, ' $1 ($2)/($3) ').replace(/<span style="display:inline-flex[^>]*><span[^>]*>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, ' ($1)/($2) ').replace(/<[^>]+>/g, ' ~ ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;| /g, ' ');
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const R = (n, d = 1) => { const g = gcd(n, d) || 1; return [n / g, d / g]; };
function val(s) {
  s = s.replace(/(\d),(?=\d)/g, "$1.").replace(/(\d) (?=\d{3}(?!\d))/g, "$1").replace(/(\d+) +(\d+)\/(\d+)/g, '($1+$2/$3)').replace(/(\d+) +\((\d+)\)\/\((\d+)\)/g, '($1+$2/$3)').replace(/R(?=\d)/g, '');
  s = s.replace(/(^|[(×÷+−]\s*)−(?=[\d(])/g, '$1~'); // a minus sign right in front of a number or bracket makes it negative
  let i = 0; const t = s.match(/\d+(?:\.\d+)?|[+−×÷/()^√∛~]/g) || []; if (t.join('') !== s.replace(/\s/g, '')) return null;
  const at = () => { let v = a0(); while (t[i] === "^") { i++; const e = +t[i++]; v = R(v[0] ** e, v[1] ** e); } return v; };
  const a0 = () => { if (t[i] === "~") { i++; const v = a0(); return R(-v[0], v[1]); } if (t[i] === "√" || t[i] === "∛") { const c = t[i++] === "√" ? 2 : 3, v = a0(), x = Math.round(v[0] ** (1 / c)); if (v[1] !== 1 || x ** c !== v[0]) throw 0; return R(x); } if (t[i] === '(') { i++; const v = ex(); if (t[i++] !== ')') throw 0; return v; } if (!/^\d+(\.\d+)?$/.test(t[i])) throw 0; const p = t[i++], dp = (p.split(".")[1] || "").length; return R(Math.round(p * 10 ** dp), 10 ** dp); };
  const fr = () => { let l = at(); while (t[i] === '/') { i++; const r = at(); l = R(l[0] * r[1], l[1] * r[0]); } return l; };
  const te = () => { let l = fr(); while (t[i] === '×' || t[i] === '÷') { const o = t[i++], r = fr(); l = o === '×' ? R(l[0] * r[0], l[1] * r[1]) : R(l[0] * r[1], l[1] * r[0]); } return l; };
  const ex = () => { let l = te(); while (t[i] === '+' || t[i] === '−') { const o = t[i++], r = te(); l = R(l[0] * r[1] + (o === '+' ? 1 : -1) * r[0] * l[1], l[1] * r[1]); } return l; };
  try { const v = ex(); return i === t.length ? v[0] / v[1] : null; } catch (e) { return null; }
}
let n = 0, bad = 0; const skipped = new Set();
function chains(txt, where) {
  clean(txt).split(/[;~:✓?]|, |\. |\.$|\b(?:and|en|so|but|maar|because|want|or|of)\b/i).forEach(c => {
    if (!/[=<>]/.test(c)) return; const p = c.split(/([=<>])/), v = p.map((x, i) => i % 2 ? x : val(x.replace(/^[^\d(R√∛]*?(?=−?[\d(R√∛])/, '').replace(/^− /, '').replace(/[^\d)]+$/, '')));
    for (let i = 1; i < p.length; i += 2) {
      const a = v[i - 1], b = v[i + 1]; if (a === null || b === null) { skipped.add(where + ' | ' + c.trim().slice(0, 90)); continue; }
      n++; if (!(p[i] === '=' ? Math.abs(a - b) < 1e-9 : p[i] === '<' ? a < b : a > b)) { bad++; console.log('CHECK', where, '|', c.trim()); }
    }
  });
}
const nums = s => (clean(s).replace(/(\d) (?=\d{3}(?!\d))/g, '$1').match(/\d+/g) || []).sort().join(',');
for (let ch = +(process.argv.find(a => /^\d+$/.test(a)) || 1); fs.existsSync(path.join(DIR, `ch${ch}.js`)); ch++) {
  const load = f => { let o; new Function('MathMagician', 'MMHelp', fs.readFileSync(path.join(DIR, f), 'utf8'))({ registerChapter: (_, d) => { o = d; } }, { add: (g, c, d) => { o = d; } }); return o; };
  const D = { en: load(`ch${ch}.js`), af: load(`ch${ch}.af.js`) }, H = load(`ch${ch}.help.js`);
  for (const l of ['en', 'af']) {
    D[l].topics.forEach(t => {
      chains(t.lesson.body, `${l} ${t.id} lesson`);
      t.questions.forEach((q, i) => {
        const h = H[t.id][i], k = l === 'en' ? 0 : 1, w = `${l} ${t.id} Q${i + 1}`;
        [].concat(h[2 + k], h[4 + k]).forEach(x => chains(x, w)); if (!/NOT|NIE|true|waar|says|sê/.test(q.text)) chains(q.text, w);
        const ans = q.type === 'mc' ? q.options[q.answer] : q.answer, norm = s => clean(s).replace(/[\sR~()]/g, '');
        if (/\d/.test(ans) && !norm([].concat(h[4 + k]).join(' ')).includes(norm(ans))) console.log('ANSWER NOT IN STEPS', w, clean(String(ans)), '|', clean([].concat(h[4 + k]).join(' ')));
        if (l === 'en' && nums(q.text) !== nums(D.af.topics.find(x => x.id === t.id).questions[i].text)) console.log('EN/AF NUMBERS DIFFER', w);
      });
    });
    D[l].answerKey.topics.forEach((t, ti) => t.answers.forEach((a, i) => {
      const parts = D[l].workbook.topics[ti].questions.flatMap(q => q.parts.map(p => q.text + ' ' + p.text)); chains(a.ans, `${l} ch${ch} ${t.name} ${a.num}`); chains(a.note, `${l} ch${ch} ${t.name} ${a.num}`);
      if (l === 'en' && process.argv.includes('-k')) console.log(a.num, '|', clean(parts[i]).trim(), '→', a.ans, '|', a.note);
    }));
  }
}
console.log(`${n} equalities worked out again, ${bad} to look at`); if (process.argv.includes('-v')) console.log([...skipped].join('\n'));
