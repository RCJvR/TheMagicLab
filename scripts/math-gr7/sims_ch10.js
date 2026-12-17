// Grade 7 Math Magician, Chapter 10 sims (functions and relationships): data makers and figures for the shared engine `multi`. d.w is in hundredths.
const { inp } = require('../math-gr6/sims_ch15.js'), { sel } = require('../math-gr6/sims_ch17.js'), { flow } = require('../math-gr6/sims_ch9.js');
Object.assign(exports, { inp, sel, flow });
/* Hundredths → text with a decimal comma */
exports.d2 = h => { const s = String(Math.floor(h / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '), r = h % 100; return r ? s + ',' + (r % 10 ? String(r).padStart(2, '0') : r / 10) : s; };
/* Two-row table: head cells first. rows = [[name, …values]] */
exports.tab = rows => '<div style="overflow-x:auto;margin:8px 0"><table style="border-collapse:collapse">' + rows.map(r => '<tr>' + r.map((c, j) => '<' + (j ? 'td' : 'th') + ' style="border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:' + (j ? 600 : 800) + '">' + c + '</' + (j ? 'td' : 'th') + '>').join('') + '</tr>').join('') + '</table></div>';
/* 1001 Flow diagram: × m, then + c or − c. m and c in hundredths. Two outputs and one input are missing. */
exports.g1001 = rnd => { const m = [50, 25, 150, 250, 200, 300, 400, 500][rnd(0, 7)], step = m % 100 === 25 ? 4 : m % 100 ? 2 : 1, neg = rnd(0, 1), x = [], c = rnd(1, 9) * 50; let a = neg ? Math.ceil(c / m / step) * step + step : step * rnd(1, 2); for (let i = 0; i < 4; i++) { x.push(a); a += step * rnd(1, 3); } const y = x.map(v => v * m + (neg ? -c : c)); return { k: m + '-' + c, m, c, neg, x, y, w: [y[1], y[2], x[3] * 100] }; };
/* 1002 Table from a formula. t = 0: y = mx − c, 1: y = mx + c, 2: y = x² + c, 3: y = x/2 + c */
exports.g1002 = rnd => { const t = rnd(0, 3), m = rnd(2, 6), c = t ? rnd(1, 12) : rnd(1, m), g = v => t === 0 ? m * v - c : t === 1 ? m * v + c : t === 2 ? v * v + c : v / 2 + c, s = t === 3 ? 2 : 1, x = [1, 2, 5, rnd(6, 12)].map(v => v * s); return { k: t + '-' + m, t, m, c, x, y: x.map(g), w: [g(x[1]) * 100, g(x[2]) * 100, x[3] * 100] }; };
/* 1003 Find the rule y = m × x + c */
exports.g1003 = rnd => { const m = rnd(2, 9), c = rnd(1, 12), n = [10, 20, 50, 100][rnd(0, 3)]; return { k: m + '-' + c, m, c, n, w: [m * 100, c * 100, (m * n + c) * 100] }; };
/* 1004 Same rule in words, as a formula and as a number sentence. t = 0: × m then + c; 1: + c then × m */
exports.g1004 = (rnd) => { const t = rnd(0, 1); let m, c; do { m = rnd(2, 9); c = rnd(2, 9); } while (m === c); const a = rnd(2, 9), b = rnd(3, 12), g = v => t ? (v + c) * m : v * m + c, O = ['y = ' + m + ' × x + ' + c, 'y = ' + m + ' × (x + ' + c + ')', 'y = ' + c + ' × x + ' + m, 'y = ' + c + ' × (x + ' + m + ')'], r = rnd(0, 3), o = O.map((_, i) => O[(i + r) % 4]); return { k: t + '-' + m + c, t, m, c, a, b, o, A: g(a), B: g(b), w: [(o.indexOf(O[t]) + 1) * 100, g(a) * 100, b * 100] }; };
