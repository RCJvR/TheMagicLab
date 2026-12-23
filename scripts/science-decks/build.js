// Builds the Grade 8-11 science flashcard decks for Memory Mirror.
// Source: gr8.txt … gr11.txt in this folder. "# strand/slug | term | paper | title EN | title AF",
// then one card per line: question EN | answer EN | question AF | answer AF.
// Run: node scripts/science-decks/build.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), OUT = path.join(ROOT, 'assets', 'memory-mirror');
const NS = { en: 'Natural Sciences', af: 'Natuurwetenskappe' }, PS = { en: 'Physical Sciences', af: 'Fisiese Wetenskappe' }, LS = { en: 'Life Sciences', af: 'Lewenswetenskappe' };
const GET = { life: [NS, 'Life and Living', 'Lewe en Lewende Dinge'], matter: [NS, 'Matter and Materials', 'Materie en Materiale'], energy: [NS, 'Energy and Change', 'Energie en Verandering'], earth: [NS, 'Planet Earth and Beyond', 'Planeet Aarde en die Ruimte'] };
const FET = { physics: [PS, 'Physics', 'Fisika'], chemistry: [PS, 'Chemistry', 'Chemie'], life: [LS, 'Life Sciences', 'Lewenswetenskappe'] };
// Lessons that go beyond the CAPS plan of their grade: placed with the topic they follow on.
const TERM = { '11/momentum-impulse': 1, '11/work-energy-power': 1, '11/optical-phenomena': 2, '11/rate-of-reaction': 3, '11/chemical-equilibrium': 3 };
const man = JSON.parse(fs.readFileSync(path.join(OUT, 'manifest.json'), 'utf8'));
let bad = 0, decks = 0, cards = 0; const err = m => { bad++; console.log('ERROR', m); };
for (const g of [8, 9, 10, 11]) {
  const groups = {}; let d;
  fs.readFileSync(path.join(__dirname, 'gr' + g + '.txt'), 'utf8').split(/\r?\n/).forEach((l, i) => {
    if (!l.trim()) return;
    const at = 'gr' + g + ':' + (i + 1), p = l.replace(/^# /, '').split('|').map(s => s.trim());
    if (l[0] === '#') {
      const [strand, slug] = p[0].split('/');
      if (!fs.existsSync(path.join(ROOT, 'science-sage', 'gr' + g, strand, slug + '.html'))) err(at + ' no lesson ' + p[0]);
      d = { lesson: slug, title: { en: p[3], af: p[4] }, term: +p[1] || TERM[g + '/' + slug], papers: p[2] ? [+p[2]] : [], cards: [] };
      if (!d.term || !p[4]) err(at + ' heading');
      (groups[strand] = groups[strand] || []).push(d); decks++; return;
    }
    if (p.length !== 4 || p.some(s => !s)) return err(at + ' has ' + p.length + ' parts');
    d.cards.push({ id: d.lesson + '-' + String(d.cards.length + 1).padStart(2, '0'), q: p[0], a: p[1], qAf: p[2], aAf: p[3] }); cards++;
  });
  for (const s in groups) {
    const have = groups[s].map(x => x.lesson);
    fs.readdirSync(path.join(ROOT, 'science-sage', 'gr' + g, s)).filter(f => f.endsWith('.html') && !/\.af\.|_t_|index/.test(f)).forEach(f => { if (!have.includes(f.slice(0, -5))) err('no deck for gr' + g + '/' + s + '/' + f); });
    groups[s].forEach(x => { if (x.cards.length < 8) err(x.lesson + ' only ' + x.cards.length); });
    groups[s].sort((a, b) => a.term - b.term);
    const id = 'science-sage-gr' + g + '-' + s, m = (g < 10 ? GET : FET)[s];
    fs.writeFileSync(path.join(OUT, id + '.json'), JSON.stringify({ id, decks: groups[s] }, null, 1) + '\n');
    const e = { id, file: id + '.json', path: 'science-sage/gr' + g + '/' + s, grade: g, subject: m[0], part: { en: m[1], af: m[2] } };
    const i = man.groups.findIndex(x => x.id === id); if (i >= 0) man.groups[i] = e; else man.groups.push(e);
  }
}
if (bad) process.exit(1);
// Subject buttons follow this order: Grade 12 first, then Grades 4-11, mathematics before science.
const rank = x => (x.grade === 12 ? 0 : x.grade) * 2 + (x.id.startsWith('math') ? 0 : 1);
man.groups = man.groups.map((x, i) => [x, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(x => x[0]);
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(man, null, 2) + '\n');
console.log(decks + ' decks, ' + cards + ' cards');
