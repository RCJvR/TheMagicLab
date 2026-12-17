// Grade 7 Math Magician, Chapter 8 sims (percentages): data makers and figures for the shared engine `multi`. Money is in cents; d.w is in hundredths.
const { inp } = require('../math-gr6/sims_ch15.js'), { sel, R } = require('../math-gr6/sims_ch17.js'), { pbar } = require('../math-gr6/sims_ch16.js'), { F } = require('../math-gr5/sims_ch8.js');
Object.assign(exports, { inp, sel, R, pbar, F });
/* Hundredths → text with a decimal comma */
exports.d2 = h => { const s = String(Math.floor(h / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '), r = h % 100; return r ? s + ',' + (r % 10 ? String(r).padStart(2, '0') : r / 10) : s; };
/* Hundred square with p blocks coloured, column by column */
exports.hund = (p, w) => { let g = ''; for (let i = 0; i < 100; i++) g += '<rect x="' + (3 + Math.floor(i / 10) * 18) + '" y="' + (3 + i % 10 * 18) + '" width="18" height="18" fill="' + (i < p ? '#f59e0b' : 'none') + '" fill-opacity=".75" stroke="currentColor" stroke-width="1"/>'; return '<svg viewBox="0 0 186 186" style="width:' + (w || 170) + 'px;max-width:100%;display:block;margin:8px 0" role="img" aria-hidden="true">' + g + '</svg>'; };
/* Old and new amount as two bars */
exports.updown = (a, b, la, lb, w) => { const m = Math.max(a, b), B = (v, y, c, t) => '<rect x="4" y="' + y + '" width="' + (270 * v / m).toFixed(1) + '" height="34" fill="' + c + '" fill-opacity=".6" stroke="currentColor" stroke-width="2"/><text x="' + (12 + 270 * v / m).toFixed(1) + '" y="' + (y + 24) + '" font-size="18" font-weight="800" fill="currentColor">' + t + '</text>'; return '<svg viewBox="0 0 400 88" style="width:100%;max-width:' + (w || 440) + 'px;display:block;margin:8px 0" role="img" aria-hidden="true">' + B(a, 4, '#38bdf8', la) + B(b, 48, '#f59e0b', lb) + '</svg>'; };
/* 801 One value, three names */
exports.g801 = rnd => { const gcd = (x, y) => y ? gcd(y, x % y) : x, q = [2, 4, 5, 10, 20, 25, 50][rnd(0, 6)]; let p; do p = rnd(1, q - 1); while (gcd(p, q) > 1); const h = p * 100 / q; return { k: p + '-' + q, p, q, h, w: [h * 100, h, h * 100] }; };
/* 802 10%, 5%, then p% of an amount of rand */
exports.g802 = rnd => { const p = [15, 35, 45, 55, 65, 85][rnd(0, 5)], A = rnd(2, 45) * 20; return { k: p + '-' + A, p, A, t: Math.floor(p / 10), w: [A * 10, A * 5, A * p] }; };
/* 803 a out of b as a percentage; the rest */
exports.g803 = rnd => { const b = [20, 25, 40, 50, 60, 75, 80, 120, 150, 200][rnd(0, 9)]; let a; do a = rnd(2, b - 1); while (a * 1000 % b); return { k: a + '-' + b, a, b, w: [a * 10000 / b, 10000 - a * 10000 / b] }; };
/* 804 Increase or decrease */
exports.g804 = rnd => { const up = rnd(0, 1), p = [5, 10, 15, 20, 25, 30, 40, 50, 60, 75][rnd(0, 9)], a = rnd(2, 40) * 20, c = a * p / 100, b = up ? a + c : a - c; return { k: p + '-' + up, up, p, a, b, c, w: [up ? 100 : 200, c * 100, p * 100] }; };
