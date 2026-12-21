// Recalculates every "sum = number" on the Grade 10–12 flashcards: roots, powers, trig ratios, logs and factorials included.
// check(text, at) stops the build when two number-only sides of an equation differ. A side with a variable in it is left out.
// "≈" and "about" are not checked. unread collects number-only sides that could not be calculated: read those by eye.
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', FN = 'sin|cos|tan|log';
const fact = n => n < 2 ? 1 : n * fact(n - 1), rad = d => d * Math.PI / 180;
const env = { sqrt: Math.sqrt, cbrt: Math.cbrt, fact, sin: d => Math.sin(rad(d)), cos: d => Math.cos(rad(d)), tan: d => Math.tan(rad(d)), log: Math.log10, PI: Math.PI };
const calc = Function(...Object.keys(env), 'e', 'return eval(e)');
function value(s) {
  let e = s.trim().replace(/[.;:,]+$/, '').replace(/(\d)[ \u00A0](?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d)/g, '$1.').replace(/R(?=\d)/g, '');
  // words before the first number and after the last one are not part of the sum
  e = e.replace(new RegExp('^.*(?<![A-Za-zà-ÿ])(?!(?:' + FN + ')(?![a-zà-ÿ]))[A-Za-zà-ÿ’]{2,}[ :]+', 'i'), '').replace(/ (?!(?:sin|cos|tan|log)\b)[a-zà-ÿ’]{2,}.*$/i, '');
  if (!/\d|π/.test(e)) return null;
  const left = e.replace(new RegExp(FN, 'g'), '');
  if (/[A-Za-zα-ορ-ωΔ<>≤≥≠≈;%…ⁿₙ]/.test(left)) return null;
  e = e.replace(/⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '**(' + (m[0] === '⁻' ? '0-' : '') + [...m].filter(c => c !== '⁻').map(c => SUP.indexOf(c)).join('') + ')')
    .replace(/−/g, '-').replace(/\^/g, '**').replace(/÷/g, '/').replace(/×/g, '*')
    .replace(/(\d+)!/g, 'fact($1)').replace(/√(\d[\d.]*)/g, 'sqrt($1)').replace(/√\(/g, 'sqrt(').replace(/∛(\d[\d.]*)/g, 'cbrt($1)').replace(/∛\(/g, 'cbrt(')
    .replace(/(sin|cos|tan)(\*\*\(\d+\))? ?(\d[\d.]*)°/g, (m, f, p, d) => '(' + f + '(' + d + ')' + (p || '') + ')').replace(/log ?(\d[\d.]*)/g, 'log($1)').replace(/°/g, '').replace(/π/g, 'PI')
    .replace(/(^|\()\s*-/g, '$10-').replace(/([\d)I]) ?(?=\(|sqrt|cbrt|PI|sin|cos|tan|log|fact)/g, (m, a, i, all) => /(sqrt|cbrt|fact|sin|cos|tan|log)$/.test(all.slice(0, i + 1)) ? m : a + '*');
  try { const v = calc(...Object.values(env), e); return typeof v === 'number' && isFinite(v) ? v : undefined; } catch (x) { return undefined; }
}
const S = { sums: 0, unread: [], value, check(text, at) {
  for (const part of text.split(/; |: |\. |, (?!\d)| (?:so|dus|and|en|or|of|because|want|then|dan|is|which|wat|with|met) /)) {
    if (!part.includes('=')) continue;
    const sides = part.split('='), v = sides.map(value);
    v.forEach((x, i) => { if (x === undefined) S.unread.push(at + ' | ' + sides[i].trim()); });
    const n = v.filter(x => typeof x === 'number');
    if (n.length > 1) { S.sums++; if (n.some(x => Math.abs(x - n[0]) > 1e-9 * Math.max(1, Math.abs(n[0])))) throw new Error(at + ': ' + part + ' → ' + n.join(' | ')); }
  }
} };
module.exports = S;
