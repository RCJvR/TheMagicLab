/* Checks assets/coding/explain.js against every code window in Code Conjurer's lessons: the code itself must stay exactly the same,
   every bracket must have its partner. Run: node scripts/check-explain.js [--show] */
const fs = require('fs'), path = require('path'), { parts } = require('../assets/coding/explain.js');
const page = fs.readFileSync(path.join(__dirname, '../code-conjurer.html'), 'utf8');
const plain = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
let bad = 0, n = 0, tips = 0;
for (const m of page.matchAll(/<div class="les-code">([\s\S]*?)<\/div>/g)) {
  const code = plain(m[1]), p = parts(code), pair = {};
  n++; tips += p.filter(x => x[1]).length;
  if (p.map(x => x[0]).join('') !== code) { bad++; console.log('CHANGED', code.slice(0, 60)); }
  p.forEach(x => { if (x[2] !== undefined) pair[x[2]] = (pair[x[2]] || 0) + 1; });
  if (Object.values(pair).some(v => v !== 2)) { bad++; console.log('BRACKETS', code.slice(0, 60)); }
  p.forEach(x => { if (/undefined|null object/.test(x[1])) { bad++; console.log('WORDING', x); } });
  if (process.argv.includes('--show')) { console.log('\n════ ' + code.split('\n')[0]); p.filter(x => x[1]).forEach(x => console.log('  ' + x[0].padEnd(26) + x[1])); }
}
console.log(`${n} code windows, ${tips} explanations, ${bad} problems`);
process.exit(bad ? 1 : 0);
