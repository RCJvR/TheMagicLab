// Grade 7 Math Magician, Chapter 18 sims (integers): the shared engine with negative answers, a number line, and data makers. d.w is in hundredths.
const { multi } = require('../math-gr6/sims_ch15.js'), { sel } = require('./sims_ch10.js');
const adapt = (fn, pairs) => { let s = fn.toString(); pairs.forEach(([a, b]) => { if (!s.includes(a)) throw new Error('engine changed: ' + a); s = s.split(a).join(b); }); return eval('(' + s + ')'); };
exports.sel = sel;
/* multi, but a typed answer may be negative (any kind of minus sign) */
exports.multiN = adapt(multi, [[".replace(',', '.'); return /^(", ".replace(/[−–—]/g, '-').replace(/^\\+/, '').replace(',', '.'); return /^-?("]]);
/* Answer row for a number that may be negative: the normal keyboard, because the number pad of some phones has no minus sign */
exports.inpn = (i, t, u, w) => '<label class="g4-row" style="font-size:18px;margin:5px 0;gap:8px"><span style="flex:1 1 auto;max-width:250px">' + t + '</span><span style="white-space:nowrap"><input class="g4-input" data-i="' + i + '" inputmode="text" autocomplete="off" style="width:' + (w || 92) + 'px;padding:8px 4px;text-align:center"> ' + (u || '') + '</span></label>';
/* z: −5 with a real minus sign; zb: (−5) in brackets when negative */
exports.z = n => (n < 0 ? '−' : '') + String(Math.abs(n)).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
exports.zb = n => n < 0 ? '(−' + String(-n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ')' : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
/* Number line from lo to hi. o = { step: distance between ticks, lab: a number at every lab-th tick (counted from 0), P: [[value, name] …], J: jumps [[from, to] …], w } */
exports.nl = function (lo, hi, o) {
  o = o || {}; const s = o.step || 1, X = v => 22 + (v - lo) / (hi - lo) * 396, top = o.J ? 78 : o.P ? 46 : 20, t = (x, y, c, z) => '<text x="' + x.toFixed(1) + '" y="' + y + '" font-size="' + (z || 15) + '" font-weight="700" text-anchor="middle" fill="currentColor">' + c + '</text>'; let g = '<line x1="4" y1="' + top + '" x2="436" y2="' + top + '" stroke="currentColor" stroke-width="2.5"/><path d="M436 ' + top + ' l-9 -5 v10 z M4 ' + top + ' l9 -5 v10 z" fill="currentColor"/>';
  for (let v = lo; v <= hi; v += s) { const B = Math.round(v / s) % (o.lab || 1) === 0; g += '<line x1="' + X(v).toFixed(1) + '" y1="' + (top - (B ? 8 : 5)) + '" x2="' + X(v).toFixed(1) + '" y2="' + (top + (B ? 8 : 5)) + '" stroke="currentColor" stroke-width="' + (v === 0 ? 3.5 : 1.8) + '"/>' + (B ? t(X(v), top + 26, (v < 0 ? '−' : '') + Math.abs(v)) : ''); }
  (o.J || []).forEach((j, i) => { const a = X(j[0]), b = X(j[1]), m = (a + b) / 2, h = Math.min(62, 22 + Math.abs(b - a) * 0.22), d = b > a ? 1 : -1, c = i % 2 ? '#38bdf8' : '#f59e0b', n = j[1] - j[0]; g += '<path d="M' + a.toFixed(1) + ' ' + (top - 10) + ' Q' + m.toFixed(1) + ' ' + (top - 10 - h * 1.25).toFixed(1) + ' ' + b.toFixed(1) + ' ' + (top - 12) + '" fill="none" stroke="' + c + '" stroke-width="3.5"/><path d="M' + b.toFixed(1) + ' ' + (top - 8) + ' l' + -d * 11 + ' -5 l' + d * 5 + ' -7 z" fill="' + c + '"/>' + t(m, (top - 18 - h * 0.62).toFixed(1), (n > 0 ? '+' : '−') + Math.abs(n)); });
  (o.P || []).forEach(p => { g += '<circle cx="' + X(p[0]).toFixed(1) + '" cy="' + top + '" r="7" fill="#f59e0b" stroke="currentColor" stroke-width="2"/>' + t(X(p[0]), top - 15, p[1], 18); });
  return '<svg viewBox="0 0 440 ' + (top + 34) + '" style="width:100%;max-width:' + (o.w || 520) + 'px;display:block;margin:8px auto" role="img" aria-hidden="true">' + g + '</svg>';
};
/* 1801 Read three points on a number line, and the opposite of A. Ticks of 1, 2, 5 or 10. */
exports.g1801 = rnd => { const s = [1, 1, 2, 5, 10][rnd(0, 4)], V = []; while (V.length < 3) { const v = rnd(-9, 9); if (v && !V.some(u => Math.abs(u - v) < 2) && (V.length || v < 0)) V.push(v); } return { k: s + '/' + V, s, V: V.map(v => v * s), w: [...V.map(v => v * s * 100), -V[0] * s * 100] }; };
/* 1802 Two comparisons, then the smallest and the biggest of four */
exports.g1802 = rnd => { const m = [10, 50, 500][rnd(0, 2)], N = () => rnd(-m, m), a = -rnd(1, m), b = rnd(0, 5) ? -rnd(1, m) : a, c = N(), e = -c || 1, A = []; while (A.length < 4) { const v = A.length < 2 ? -rnd(1, m) : N(); if (!A.includes(v)) A.push(v); } const g = (x, y) => (x < y ? 1 : x === y ? 2 : 3) * 100; return { k: a + '/' + b, a, b, c, e, A, w: [g(a, b), g(c, e), Math.min(...A) * 100, Math.max(...A) * 100] }; };
/* 1803 Three additions, within −20 to 20 */
exports.g1803 = rnd => { const a = rnd(2, 10), b = rnd(2, 9), c = rnd(2, 10), f = rnd(2, 9), g = rnd(1, 9), h = rnd(1, 9), S = [[-a, b], [c, -f], [-g, -h]]; return { k: S + '', S, w: S.map(p => (p[0] + p[1]) * 100) }; };
/* 1804 Subtraction as adding the opposite: rewrite, work out, and one more */
exports.g1804 = rnd => { const a = rnd(-9, 9) || -4, b = -rnd(1, 9), c = rnd(-9, 8), e = c < 0 ? rnd(1, 9) : c + rnd(1, 9); return { k: a + '/' + b, a, b, c, e, w: [-b * 100, (a - b) * 100, (c - e) * 100] }; };
/* 1805 Four integers that can be regrouped: p and −p cancel, then r + s; and the check by subtraction */
exports.g1805 = rnd => { const p = rnd(11, 89) * (rnd(0, 1) ? 1 : -1), r = rnd(12, 60), s = -rnd(3, 60), o = rnd(0, 2), A = [[p, r, -p, s], [r, p, s, -p], [p, s, r, -p]][o]; return { k: p + '/' + r, p, r, s, A, w: [-p * 100, (r + s) * 100, s * 100] }; };
/* 1806 Stories: 0 temperature, 1 bank account, 2 lift, 3 sea level. Start a, change b, end a + b, and the difference with a third number e */
exports.g1806 = rnd => { const t = rnd(0, 3), u = [1, 10, 1, 5][t]; let a, b, e; do { a = rnd(-9, 9); b = rnd(-12, 12); e = rnd(-9, 9); } while (!a || Math.abs(b) < 3 || a * (a + b) >= 0 || e >= a + b || (t === 2 && (a + b < -4 || a < -4 || e < -4)) || (t === 3 && (a > 0 || a + b < 1))); return { k: t + '/' + a + '/' + b, t, a: a * u, b: b * u, e: e * u, w: [(a + b) * u * 100, (a + b - e) * u * 100] }; };
