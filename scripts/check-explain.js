/* Checks assets/coding/explain.js against every code window in the lessons of Code Conjurer, Java Genie and Web Wizard: the code itself
   must stay exactly the same, and every bracket and tag must have its partner. Run: node scripts/check-explain.js [--show] */
const fs = require('fs'), path = require('path'), { parts, web } = require('../assets/coding/explain.js');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), show = process.argv.includes('--show');
const plain = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const windows = (page, cls) => [...page.matchAll(new RegExp(`<div class="${cls}"[^>]*>([\\s\\S]*?)</div>`, 'g'))].map(m => m[1]).filter(x => x && !/<span/.test(x)).map(plain);
const genie = read('java-genie.html');
const coloured = [...genie.match(/const slideCodeBlocks = \{([\s\S]*?)\n  \};/)[1].matchAll(/slide\d+code: '(.*)'/g)].map(m => m[1].replace(/\\n/g, '\n'));
let bad = 0;
for (const [name, list, explain] of [['Code Conjurer', windows(read('code-conjurer.html'), 'les-code'), parts],
  ['Java Genie', [...coloured, ...windows(genie, 'tut-code')], parts], ['Web Wizard', windows(read('web-wizard.html'), 'wt-code'), web]]) {
  let tips = 0;
  if (!list.length) { bad++; console.log('NO CODE FOUND', name); }
  for (const code of list) {
    const p = explain(code), pair = {}, wrong = (what, x = code.slice(0, 60)) => { bad++; console.log(what, name, x); };
    tips += p.filter(x => x[1]).length;
    if (p.map(x => x[0]).join('') !== code) wrong('CHANGED');
    p.forEach(x => { if (x[2] !== undefined) pair[x[2]] = (pair[x[2]] || 0) + 1; if (/undefined|null object|NaN|native code/.test(x[1])) wrong('WORDING', x); });
    if (Object.values(pair).some(v => v !== 2)) wrong('PAIRS');
    if (show) { console.log(`\n════ ${name}: ${code.split('\n')[0]}`); p.filter(x => x[1]).forEach(x => console.log('  ' + x[0].padEnd(30) + ' ' + x[1])); }
  }
  console.log(`${name}: ${list.length} code windows, ${tips} explanations`);
}
console.log(bad + ' problems');
process.exit(bad ? 1 : 0);
