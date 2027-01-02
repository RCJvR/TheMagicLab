// Memory Mirror flashcards for the Grade 12 science lessons added in November 2026.
// Source: physics-chemistry.txt and life.txt in this folder. "# strand/slug | term | papers | title EN | title AF",
// then one card per line: question EN | answer EN | question AF | answer AF. " // " starts a new line on the card.
// The older Grade 12 decks live only in assets/memory-mirror/science-sage-gr12-*.json. This script keeps them as they are.
// Run: node scripts/science-gr12/flashcards.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), OUT = path.join(ROOT, 'assets', 'memory-mirror');
const STRANDS = ['physics', 'chemistry', 'life'];
const SKIP = /\.af\.|_t_|index/;
const groups = { physics: [], chemistry: [], life: [] };
let bad = 0, d; const err = m => { bad++; console.log('ERROR', m); };
const nl = s => s.split(' // ').join('\n');
// both languages must show the same numbers (subscripts and signs left out)
const nums = s => (s.match(/\d+/g) || []).sort().join(' ');
for (const f of ['physics-chemistry.txt', 'life.txt']) {
  fs.readFileSync(path.join(__dirname, f), 'utf8').split(/\r?\n/).forEach((l, i) => {
    if (!l.trim()) return;
    const at = f + ':' + (i + 1), p = l.replace(/^# /, '').split('|').map(s => s.trim());
    if (l[0] === '#') {
      const [strand, slug] = p[0].split('/');
      if (p.length !== 5 || p.some(s => !s)) err(at + ' heading');
      if (!fs.existsSync(path.join(ROOT, 'science-sage', 'gr12', strand, slug + '.html'))) err(at + ' no lesson ' + p[0]);
      d = { lesson: slug, title: { en: p[3], af: p[4] }, term: +p[1], papers: p[2].split(',').map(Number), cards: [] };
      groups[strand].push(d); return;
    }
    if (p.length !== 4 || p.some(s => !s)) return err(at + ' has ' + p.length + ' parts');
    for (const [a, b] of [[0, 2], [1, 3]]) if (nums(p[a]) !== nums(p[b])) err(at + ' numbers differ: ' + p[a] + ' / ' + p[b]);
    d.cards.push({ id: d.lesson + '-' + String(d.cards.length + 1).padStart(2, '0'), q: nl(p[0]), a: nl(p[1]), qAf: nl(p[2]), aAf: nl(p[3]) });
  });
}
const files = {}; let decks = 0, cards = 0;
for (const s of STRANDS) {
  const file = path.join(OUT, 'science-sage-gr12-' + s + '.json'), data = JSON.parse(fs.readFileSync(file, 'utf8'));
  const mine = groups[s].map(x => x.lesson);
  const all = data.decks.filter(x => !mine.includes(x.lesson)).concat(groups[s]);
  // term order; inside a term the older decks stay first
  data.decks = all.map((x, i) => [x, i]).sort((a, b) => a[0].term - b[0].term || a[1] - b[1]).map(x => x[0]);
  const ids = data.decks.flatMap(x => x.cards.map(c => c.id));
  if (new Set(ids).size !== ids.length) err(s + ' has a card id twice');
  groups[s].forEach(x => { decks++; cards += x.cards.length; if (x.cards.length < 8) err(x.lesson + ' only ' + x.cards.length); });
  fs.readdirSync(path.join(ROOT, 'science-sage', 'gr12', s)).filter(f => f.endsWith('.html') && !SKIP.test(f))
    .forEach(f => { if (!data.decks.some(x => x.lesson === f.slice(0, -5))) err('no deck for ' + s + '/' + f); });
  files[file] = JSON.stringify(data, null, 2) + '\n';
}
if (bad) process.exit(1);
for (const f in files) fs.writeFileSync(f, files[f]);
console.log(decks + ' decks, ' + cards + ' cards added to the Grade 12 science files');
