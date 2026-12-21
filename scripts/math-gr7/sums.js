// Shared by flashcards.js and tests.js: number spacing, and a check that recalculates every sum in a text.
// "427 315" keeps its no-break space, so numbers do not wrap
const nb = s => s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0');
// Finds every chain like "3 × 4 = 12" or "8/12 = 2/3" (powers, roots, ratios, mixed numbers and % too) and checks that all its sides are equal
const val = e => Function('return ' + e.replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/,/g, '.')
  .replace(/(\d+) (\d+)\/(\d+)/g, '($1+$2/$3)').replace(/(\d+)\/(\d+)/g, '($1/$2)').replace(/%/g, '/100').replace(/−/g, ' - ').replace(/×/g, '*').replace(/÷/g, '/'))();
const check = (s, at) => {
  s = s.replace(/\u00a0/g, " ").replace(/([\d ]+) ÷ (\d+) (?:=|is) (\d+) (?:remainder|res) (\d+)/g, (m, a, b, q, r) => '; ' + q + ' × ' + b + ' + ' + r + ' = ' + a.trim() + ';')
    .replace(/√(\d+)/g, (m, a) => Math.sqrt(a)).replace(/∛(\d+)/g, (m, a) => Math.round(Math.cbrt(a) * 1e9) / 1e9)
    .replace(/(\d+)([²³⁴⁵])/g, (m, a, p) => '(' + Array('²³⁴⁵'.indexOf(p) + 2).fill(a).join(' × ') + ')').replace(/(\d+) : (\d+)/g, '$1/$2');
  for (const run of s.replace(/R(?=\d)/g, '').split(/[^\d ,+−×÷()\/=%]|, |,$/)) {
    const sides = run.split('=').map(x => (x.split('(').length === x.split(')').length ? x : x.replace(/[()]/g, '')).trim());
    if (sides.length < 2 || sides.some(x => !/\d/.test(x) || /^[+×÷]|^− |[+−×÷]$/.test(x))) continue;
    let v; try { v = sides.map(val); } catch (e) { console.log('not checked:', at, run); continue; }
    module.exports.sums++;
    if (v.some(x => !(Math.abs(x - v[0]) < 1e-9))) throw new Error(at + ': ' + run);
  }
};
module.exports = { nb, check, sums: 0 };
