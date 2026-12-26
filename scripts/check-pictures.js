/* Checks the puzzles of Picture Robot (spike-spellcaster/picture-levels.js): every answer works without a bump and fits,
   no shorter answer without a repeat block fits where one should be needed, and every program with a mistake really has one.
   Run: node scripts/check-pictures.js [--best] (prints the shortest answer of each puzzle) */
const fs = require('fs'), path = require('path'), P = require('../spike-spellcaster/picture-levels.js');
let bad = 0; const no = (i, m) => { bad++; console.log(`Puzzle ${i + 1}: ${m}`); };
const flat = p => p.flatMap(b => b.t === 'R' ? Array(b.n).fill(flat(b.b)).flat() : [b.t]);
function run(l, p) { const s = P.setUp(l), left = flat(p); for (let i = 0; i < left.length; i++) { if (P.step(s, left[i]).bump) return 'bump'; if (P.won(s)) return i === left.length - 1 ? 'won' : 'won early'; } return 'not finished'; }
function best(l) { // the shortest answer without a repeat block
  const key = s => [s.x, s.y, s.d, Object.keys(s.things), Object.keys(s.asleep)].join('|'), first = P.setUp(l), seen = new Set([key(first)]);
  const moves = [...l.tray].filter(t => t !== 'R'); let edge = [[first, '']];
  while (edge.length) { const next = []; for (const [s, how] of edge) for (const t of moves) { const n = JSON.parse(JSON.stringify(s)); if (P.step(n, t).bump) continue; if (P.won(n)) return how + t; const k = key(n); if (!seen.has(k)) { seen.add(k); next.push([n, how + t]); } } edge = next; }
  return null;
}
P.LEVELS.forEach((l, i) => {
  const b = best(l), sol = P.parse(l.sol), n = P.count(sol), used = new Set(l.sol.replace(/\d/g, 'R').replace(/[[\]]/g, ''));
  if (process.argv.includes('--best')) console.log(i + 1, l.world, 'answer', l.sol, `(${n})`, run(l, sol), '| shortest', b, b && b.length);
  if (new Set(l.map.map(r => r.length)).size > 1) no(i, 'the rows of the map are not equally long');
  const end = run(l, sol); // the last turn of a repeat may not be needed any more
  if (end !== 'won' && !(end === 'won early' && l.sol.includes('['))) no(i, `the answer ${l.sol}: ${end}`);
  for (const t of used) if (!l.tray.includes(t)) no(i, `the answer needs ${t}, which is not in the tray`);
  if (l.max && n > l.max) no(i, 'the answer does not fit');
  if (l.max && b && b.length <= l.max) no(i, `can be done without a repeat block: ${b}`);
  if (!l.max && b && b.length < n && !l.sol.includes('[')) no(i, `there is a shorter answer: ${b}`);
  if (n > 14) no(i, 'more than 14 blocks');
  if (l.start !== undefined && run(l, P.parse(l.start)) !== 'bump' && run(l, P.parse(l.start)) !== 'not finished') no(i, 'the program with a mistake works');
  for (const s of ['a', 'b', 'c', 'd', 'w', 'x', 'y', 'z'].map(k => l[k]).concat(l.block)) if (s && !fs.existsSync(path.join(__dirname, '../assets/stickers', s + '.webp'))) no(i, 'no sticker called ' + s);
  l.map.join('').replace(/[a-dw-z]/g, c => { if (!l[c]) no(i, 'nothing given for ' + c); });
});
console.log(`${P.LEVELS.length} puzzles, ${bad} problems`);
process.exit(bad ? 1 : 0);
