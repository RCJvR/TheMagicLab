// Shared by the Grade 8 and up flashcard files: require('../math-gr7/deck-kit.js')(grade) gives { deck, write }.
// Card: [question EN, answer EN, question AF, answer AF]. Plain text only (Memory Mirror uses textContent).
// Every "sum = number" on a card is recalculated; a wrong one stops the build. Negative numbers: −7 has no space after its sign, 8 − 7 has spaces.
const fs = require('fs'), path = require('path'), S = require('./sums.js'), { nb, check } = S;
const FET = require('./fet-sums.js'); // Grades 10–12
const OUT = path.join(__dirname, '..', '..', 'assets', 'memory-mirror');
const nums = s => (s.match(/\d+/g) || []).join(' ');
// a part with a variable in it (36 = 4h) is algebra, not a sum: leave it out of the recalculation
const sumsOnly = s => s.split(/(?<=[;:] |\. |, (?!\d)| so | dus | and | en )/).filter(p => !/=/.test(p) || !/(^|[^A-Za-zêëïôûáé’])[b-zπ](?![A-Za-zêëïôûáé])/.test(p)).join('; ');
// powers and roots of brackets and decimals, written out so that sums.js can recalculate them: (−3)², (2/3)², 1,09², √(9/16), ∛(−27)
const val = e => Function('return ' + e.replace(/(\d+) (\d+)\/(\d+)/g, '($1+$2/$3)').replace(/,/g, '.').replace(/−/g, '-'))();
const num = v => { const r = String(+v.toFixed(12)).replace('.', ',').replace('-', '−'); return v < 0 ? '(' + r + ')' : r; };
const plain = s => s.replace(/([√∛])\(([−\d,\/ ]+)\)/g, (m, r, e) => { const v = val(e); return r === '∛' ? num(Math.cbrt(v)) : v < 0 ? m : num(Math.sqrt(v)); })
  .replace(/([√∛])(\d+,\d+)/g, (m, r, e) => num(r === '∛' ? Math.cbrt(val(e)) : Math.sqrt(val(e))))
  .replace(/(\([−\d,\/]+\)|\d+,\d+)([²³])/g, (m, a, p) => '(' + Array(p === '²' ? 2 : 3).fill(a).join(' × ') + ')');
// papers (Grades 10–12): { 1: [chapters], 2: [chapters] } gives learners the Paper 1 / Paper 2 filter
module.exports = (grade, papers = {}) => {
  const D = [];
  const deck = (n, en, af, term, cards) => {
    cards.forEach((c, i) => {
      const at = 'gr' + grade + ' ch' + n + ' card ' + (i + 1);
      if (c.length !== 4 || c.some(x => !x)) throw new Error(at);
      c.forEach(x => grade >= 10 ? FET.check(x, at) : check(plain(sumsOnly(x)), at));
      // both languages must show the same numbers
      for (const [a, b] of [[0, 2], [1, 3]]) if (nums(c[a]) !== nums(c[b])) console.log('numbers differ, check:', at, '|', c[a], '|', c[b]);
    });
    D.push({ lesson: 'ch' + n, title: { en, af }, term, papers: [1, 2].filter(p => (papers[p] || []).includes(n)), cards: cards.map((c, i) => ({ id: 'g' + grade + 'c' + n + '-' + String(i + 1).padStart(2, '0'), q: nb(c[0]), a: nb(c[1]), qAf: nb(c[2]), aAf: nb(c[3]) })) });
  };
  const write = () => {
    const id = 'math-magician-gr' + grade, file = id + '.json';
    fs.writeFileSync(path.join(OUT, file), JSON.stringify({ id, decks: D }, null, 1) + '\n');
    const mf = path.join(OUT, 'manifest.json'), man = JSON.parse(fs.readFileSync(mf, 'utf8')), maths = { en: 'Mathematics', af: 'Wiskunde' };
    const entry = { id, file, path: 'math-magician/gr' + grade, grade, subject: maths, part: maths };
    const i = man.groups.findIndex(g => g.id === id);
    // Maths sits before the other subjects of its grade
    if (i >= 0) man.groups[i] = entry; else { const at = man.groups.findIndex(g => g.grade === grade); man.groups.splice(at < 0 ? man.groups.length : at, 0, entry); }
    fs.writeFileSync(mf, JSON.stringify(man, null, 2) + '\n');
    console.log('wrote', file + ':', D.length, 'decks,', D.reduce((a, d) => a + d.cards.length, 0), 'cards,', (grade >= 10 ? FET : S).sums, 'sums checked');
    if (grade >= 10 && FET.unread.length) console.log('could not calculate, read by eye:\n  ' + FET.unread.join('\n  '));
  };
  return { deck, write };
};
