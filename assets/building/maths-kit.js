/* The Magic Lab — drawing helpers for the exhibits in the maths rooms (Math Magician, Grades 7 to 9): written working, fractions, number lines, grids, graphs, angles, solids, dice.
   Used by exhibits-maths-7.js, -8.js and -9.js and by examples-maths-7.js, -8.js and -9.js. Loads after data.js and code-kit.js. An exhibit is drawn in a 340 × 300 box and gives [picture, sentence, sentence in Afrikaans]. */
(function () {
'use strict';
const K = MLRooms.kit, { c, p, l, step, INK, CREAM, SUN, RED, BLUE, GREEN } = K, { r, rr } = K.code, R = Math.PI / 180;
const DIM = '#8fa3b8', F = v => Math.round(v * 10) / 10, esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
/* 1234.5 as the lessons write it: 1 234,5 with a real minus. */
const N = (v, d = 3) => { const [a, b] = String(+(+v).toFixed(d)).split('.'), s = a.replace('-', '−').replace(/\B(?=(\d{3})+$)/g, '\u00a0'); return b ? s + ',' + b : s; };
const wd = (s, z) => [...String(s)].reduce((a, q) => a + (/[²³¹⁰⁴-⁹⁻⁺ⁿᵐ₁₂]/.test(q) ? .37 : /[ijltfr.,;:!|'’I()[\]]/.test(q) ? .34 : /[mwMW%]/.test(q) ? .88 : /[A-Z△∠]/.test(q) ? .66 : /\s/.test(q) ? .26 : .57), 0) * z;
const t = (x, y, s, z = 20, f = CREAM, a = 'middle', o = '') => `<text x="${F(x)}" y="${F(y)}" style="font-size:${F(z)}px;fill:${f};text-anchor:${a};white-space:pre;${o}">${esc(s)}</text>`;
const tx = (x, y, s, z, f) => t(x, y, s, z, f, 'start');
/* A line of maths. {3|4} is a fraction, {3|4|1} a lit one, and *this* is lit. */
const bits = s => String(s).split(/(\{[^{}]+\}|\*[^*]+\*)/).filter(Boolean).map(q => q[0] === '{' ? q.slice(1, -1).split('|') : q[0] === '*' ? [q.slice(1, -1), 0, 1] : [q, 0, 0]);
const ew = (s, z) => bits(s).reduce((a, q) => a + (q[1] ? Math.max(wd(q[0], z * .82), wd(q[1], z * .82)) + z * .32 : wd(q[0], z)), 0);
const fit = (s, z, w) => Math.min(z, z * w / ew(s, z));
function eq(x, y, s, z = 26, f = CREAM, a = 'middle') {
  let X = a === 'middle' ? x - ew(s, z) / 2 : x, o = '';
  bits(s).forEach(q => {
    const col = q[2] ? SUN : f;
    if (q[1]) { const w = Math.max(wd(q[0], z * .82), wd(q[1], z * .82)) + z * .32; o += t(X + w / 2, y - z * .48, q[0], z * .82, col) + l(X + z * .08, y - z * .3, X + w - z * .08, y - z * .3, z * .09, col) + t(X + w / 2, y + z * .42, q[1], z * .82, col); X += w; }
    else { const w = wd(q[0], z); o += t(X + w / 2, y, q[0], z, col); X += w; }
  });
  return o;
}
/* Written working: the lines so far, with the newest one lit. */
function work(L, i, o = {}) {
  const n = L.length, tall = L.some(s => /\{/.test(s)), g = Math.min(tall ? 74 : 56, (o.h || 270) / n), z = Math.min(o.z || 32, g * (tall ? .5 : .66), ...L.map(s => fit(s, 40, 306))), y = (o.y || 150) - (n - 1) * g / 2 + z * .32;
  return L.map((s, k) => k > i ? '' : eq(170, y + k * g, s, z, k === i ? SUN : CREAM)).join('');
}
/* Exhibits: X shows n pictures in turn, C runs through the numbers from a to b, Wk writes working line by line, Cards turns over revision cards. */
const whole = s => s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/ ([=×÷+−]) (?=[−(]?\d)/g, '\u00a0$1\u00a0'), say = q => [q[0], whole(q[1]), whole(q[2])]; // a sum or a big number stays on one line
const X = (n, f, bg) => ({ bg, at: v => say(f(step(v, n))) }), C = (a, b, s, f, bg) => ({ bg, at: v => say(f(+(a + Math.round(v * (b - a) / s) * s).toFixed(6))) });
const Wk = (L, o, bg) => X(L.length, i => [work(L.map(q => q[0]), i, o), L[i][1], L[i][2]], bg);
const Cards = (L, bg) => X(L.length, i => [L.map((q, k) => `<g transform="rotate(${(k - i) * 5} 170 150)">${rr(34, 56, 272, 172, k === i ? CREAM : '#b9ae92', 12, `stroke="${INK}" stroke-width="3"`)}</g>`).filter((q, k) => k !== i).join('') + rr(34, 56, 272, 172, CREAM, 12, `stroke="${INK}" stroke-width="3"`) + (Array.isArray(L[i][0]) ? L[i][0].map((s, k, a) => eq(170, 151 + (k - (a.length - 1) / 2) * 50, s, Math.min(32, ...a.map(q => fit(q, 32, 244))), INK)).join('') : eq(170, 156, L[i][0], fit(L[i][0], 40, 244), INK)) + L.map((q, k) => c(170 + (k - (L.length - 1) / 2) * 22, 272, k === i ? 7 : 5, k === i ? SUN : DIM)).join(''), L[i][1], L[i][2]], bg);

/* ── Numbers ── */
/* A number line from a to b in steps of s. o: y, k label every k-th, f(v) label, z. The result has X(v), the place of a number. */
function line(a, b, s, o = {}) {
  const y = o.y || 190, X = v => 26 + (v - a) / (b - a) * 288, n = Math.round((b - a) / s), k = o.k || 1; let g = l(12, y, 328, y, 5, CREAM);
  for (let i = 0; i <= n; i++) { const v = +(a + i * s).toFixed(6), m = i % k === 0; g += l(X(v), y - (m ? 11 : 6), X(v), y + (m ? 11 : 6), m ? 4 : 2.5, CREAM) + (m ? t(X(v), y + 34, o.f ? o.f(v) : N(v), o.z || 17) : ''); }
  return { g, X, y };
}
const head = (x, y, a, w, s) => p(`M${F(x)} ${F(y)}L${F(x - Math.cos(a - .5) * w)} ${F(y - Math.sin(a - .5) * w)}L${F(x - Math.cos(a + .5) * w)} ${F(y - Math.sin(a + .5) * w)}Z`, s);
const arrow = (x, y, X, Y, w = 5, s = SUN) => { const a = Math.atan2(Y - y, X - x), k = w * 2.8; return l(x, y, X - Math.cos(a) * k * .7, Y - Math.sin(a) * k * .7, w, s) + head(X, Y, a, k, s); };
/* A jump along a number line. */
const hop = (x, X, y, s, lab, h) => { h = h || Math.min(70, 22 + Math.abs(X - x) * .32); const d = X > x ? 1 : -1; return p(`M${F(x)} ${y - 14}Q${F((x + X) / 2)} ${F(y - 14 - h * 2)} ${F(X - d * 3)} ${y - 20}`, 'none', s, 4) + head(X, y - 13, Math.atan2(h * 2, (X - x) / 2), 13, s) + (lab ? t((x + X) / 2, y - 22 - h, lab, 20, s) : ''); };
const cells = (n, m, x, y, s, f, gap = 2) => Array.from({ length: n * m }, (_, i) => r(x + i % n * s, y + (i / n | 0) * s, s - gap, s - gap, f(i % n, i / n | 0, i))).join('');
/* A bar cut into parts: v are the sizes, f the colours, lab the words in each part. */
const bar = (v, x, y, w, h, f, lab = []) => { const s = v.reduce((a, b) => a + b, 0); let X = x; return v.map((q, i) => { const k = q / s * w, o = r(X, y, Math.max(0, k - 2), h, typeof f === 'function' ? f(i) : f[i % f.length]) + (lab[i] ? eq(X + k / 2, y + h / 2 + 7, lab[i], fit(lab[i], 20, Math.max(8, k - 6)), INK) : ''); X += k; return o; }).join(''); };
/* A circle cut into sectors, starting at the top. */
const pie = (v, x, y, R0, f, gap = 2) => { const s = v.reduce((a, b) => a + b, 0); let a = 0; return v.map((q, i) => { const b = a + q / s * 360, P = d => `${F(x + R0 * Math.sin(d * R))} ${F(y - R0 * Math.cos(d * R))}`, col = typeof f === 'function' ? f(i) : f[i % f.length], o = q / s > .9999 ? c(x, y, R0, col) : p(`M${x} ${y}L${P(a)}A${R0} ${R0} 0 ${b - a > 180 ? 1 : 0} 1 ${P(b)}Z`, col, gap ? INK : 0, gap); a = b; return o; }).join(''); };
/* A table; the first row is the heading. on(row, column) gives a cell its own colour. */
function tab(rows, o = {}) {
  const n = rows[0].length, cw = o.cw || Math.min(96, 316 / n), rh = o.rh || 40, x = o.x == null ? 170 - n * cw / 2 : o.x, y = o.y == null ? 150 - rows.length * rh / 2 : o.y, on = o.on || (() => 0);
  return rows.map((q, j) => q.map((s, i) => { const m = on(j, i), h = o.side ? i === 0 : j === 0; return r(x + i * cw + 1, y + j * rh + 1, cw - 2, rh - 2, m || (h ? '#2f5f8a' : CREAM)) + (s === '' || s == null ? '' : eq(x + i * cw + cw / 2, y + j * rh + rh / 2 + 6, s, fit(String(s), o.z || 19, cw - 8), m || !h ? INK : '#fff')); }).join('')).join('');
}
/* A number machine: what goes in, the rules, what comes out. */
const mach = (a, ops, b, y = 150, i = 9) => { const w = ops.length > 1 ? 74 : 110, g = 18, s = 170 - (ops.length * w + (ops.length - 1) * g) / 2; return arrow(14, y, s - 4, y, 5, CREAM) + arrow(170 + (170 - s) + 2, y, 330, y, 5, i >= ops.length ? SUN : DIM) + ops.map((q, k) => (k ? l(s + k * (w + g) - g, y, s + k * (w + g), y, 5, CREAM) : '') + rr(s + k * (w + g), y - 40, w, 80, i > k ? SUN : '#c9d3dc', 8, `stroke="${INK}" stroke-width="3"`) + eq(s + k * (w + g) + w / 2, y + 9, q, fit(q, 28, w - 10), INK)).join('') + eq(Math.max(30, s / 2 - 4), y - 18, a, 26) + (i >= ops.length ? eq(340 - Math.max(30, s / 2 - 4), y - 18, b, fit(b, 26, s - 6), SUN) : t(340 - Math.max(30, s / 2 - 4), y - 18, '?', 26, DIM)); };
/* A balance; k tilts it: −1 left side down, 1 right side down. */
const scales = (a, b, k = 0, y = 110) => { const d = k * 16, pan = (x, Y, s) => l(x, Y, x - 40, Y + 66, 3, CREAM) + l(x, Y, x + 40, Y + 66, 3, CREAM) + p(`M${x - 58} ${Y + 66}H${x + 58}Q${x} ${Y + 104} ${x - 58} ${Y + 66}Z`, BLUE) + (Array.isArray(s) ? s : [s]).map((q, i, A) => eq(x + (i - (A.length - 1) / 2) * 42, Y + 58, q, fit(q, 27, 104 / A.length))).join(''); return p('M150 268H190L176 104H164Z', '#b9813f') + r(116, 266, 108, 12, '#b9813f') + l(78, y - d, 262, y + d, 9, SUN) + c(170, y, 9, SUN) + pan(78, y - d, a) + pan(262, y + d, b); };
const dots = (n, w, x, y, g, z, f) => Array.from({ length: n }, (_, i) => c(x + i % w * g, y + (i / w | 0) * g, z, typeof f === 'function' ? f(i) : f)).join('');

/* ── Graphs ── */
/* Axes. o: x [from, to, step], y [from, to, step], box [left, top, width, height], lx and ly their names, fx and fy the labels. Gives g, X(v), Y(v) and plot(points). */
function axes(o) {
  const [L, T, W, H] = o.box || [46, 30, 270, 220], [a, b, s] = o.x, [d, e, u] = o.y, X = v => L + (v - a) / (b - a) * W, Y = v => T + H - (v - d) / (e - d) * H, x0 = Math.min(b, Math.max(a, 0)), y0 = Math.min(e, Math.max(d, 0)), z = o.z || 14; let g = r(L, T, W, H, '#0002');
  for (let v = a; v <= b + 1e-9; v += s) g += l(X(v), T, X(v), T + H, 1, '#ffffff38') + (o.fx === 0 || (a < 0 && Math.abs(v) < 1e-9) ? '' : t(X(v), Y(y0) + 18, o.fx ? o.fx(+v.toFixed(6)) : N(v), z));
  for (let v = d; v <= e + 1e-9; v += u) g += l(L, Y(v), L + W, Y(v), 1, '#ffffff38') + (o.fy === 0 || (d < 0 && Math.abs(v) < 1e-9) ? '' : t(X(x0) - 7, Y(v) + 5, o.fy ? o.fy(+v.toFixed(6)) : N(v), z, CREAM, 'end'));
  g += l(L, Y(y0), L + W, Y(y0), 3, CREAM) + l(X(x0), T, X(x0), T + H, 3, CREAM) + (o.lx ? t(L + W, T + H + 38, o.lx, 15, CREAM, 'end') : '') + (o.ly ? t(L - 34, T - 11, o.ly, 15, CREAM, 'start') : '');
  const plot = (q, s = SUN, w = 5, dash) => `<path d="M${q.map(v => F(X(v[0])) + ' ' + F(Y(v[1]))).join('L')}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  return { g, X, Y, plot, dot: (x, y, f = RED, z = 7) => c(X(x), Y(y), z, f, INK, 2), fn: (f, u, v, s, w) => plot(Array.from({ length: 41 }, (_, i) => { const x = u + (v - u) * i / 40; return [x, f(x)]; }), s, w) };
}
/* A square grid with both axes, −m to m, for points and shapes that move. */
const plane = (m, o = {}) => axes({ x: [-m, m, o.s || 1], y: [-m, m, o.s || 1], box: [35, 15, 270, 270], fx: o.f || (v => v % 2 ? '' : N(v)), fy: o.f || (v => v % 2 ? '' : N(v)), z: 13 });
const shape = (A, q, f, s = CREAM, o = '') => `<path d="M${q.map(v => F(A.X(v[0])) + ' ' + F(A.Y(v[1]))).join('L')}Z" fill="${f}" stroke="${s}" stroke-width="3" stroke-linejoin="round" ${o}/>`;
/* Columns with their labels; hi is the lit one. o: x, y (base), w, h, max, gap, f colours, top(v) */
const cols = (v, lab, o = {}) => { const x = o.x == null ? 40 : o.x, y = o.y || 236, w = (o.w || 280) / v.length, m = o.max || Math.max(...v), h = o.h || 180, g = o.gap == null ? 10 : o.gap; return l(x - 6, y, x + (o.w || 280) + 6, y, 4, CREAM) + v.map((q, i) => r(x + i * w + g / 2, y - q / m * h, w - g, q / m * h, o.hi === i ? SUN : (o.f || [BLUE])[i % (o.f || [1]).length], g ? '' : `stroke="${INK}" stroke-width="2"`) + (o.top === 0 ? '' : t(x + (i + .5) * w, y - q / m * h - 8, o.top ? o.top(q) : N(q), 17)) + eq(x + (i + .5) * w, y + 24, lab[i], fit(lab[i], 17, w + 4))).join(''); };

/* ── Shapes ── */
const pol = (q, f, s = CREAM, w = 4, dash) => `<path d="M${q.map(v => F(v[0]) + ' ' + F(v[1])).join('L')}Z" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const at = (x, y, a, d) => [x + Math.cos(a * R) * d, y - Math.sin(a * R) * d]; // d away from (x, y), a degrees up from the right
const ngon = (n, x, y, d, a = 90) => Array.from({ length: n }, (_, i) => at(x, y, a + i * 360 / n, d));
/* The angle at (x, y) from a to b degrees, as a filled sector. */
/* Blue, green and red are too dark for words on the board: words in those colours are written in a lighter one. */
const PALE = { [BLUE]: '#8ccbf5', [GREEN]: '#9adba6', [RED]: '#ff9d8a' }, ink = f => PALE[f] || f;
const ang = (x, y, d, a, b, f = SUN, lab, z = 20, k = 1.55) => { const A = at(x, y, a, d), B = at(x, y, b, d), m = at(x, y, (a + b) / 2, d * k); return p(`M${F(x)} ${F(y)}L${F(A[0])} ${F(A[1])}A${d} ${d} 0 ${b - a > 180 ? 1 : 0} 0 ${F(B[0])} ${F(B[1])}Z`, f) + (lab ? t(m[0], m[1] + z * .35, lab, z, ink(f)) : ''); };
const arc = (x, y, d, a, b, s = SUN, w = 4, dash) => { const A = at(x, y, a, d), B = at(x, y, b, d); return `<path d="M${F(A[0])} ${F(A[1])}A${F(d)} ${F(d)} 0 ${b - a > 180 ? 1 : 0} 0 ${F(B[0])} ${F(B[1])}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`; };
/* The little square of a right angle, at q, between the directions to u and v. */
const sq = (q, u, v, d = 15, s = CREAM) => { const n = w => { const k = Math.hypot(w[0] - q[0], w[1] - q[1]); return [(w[0] - q[0]) / k * d, (w[1] - q[1]) / k * d]; }, A = n(u), B = n(v); return p(`M${F(q[0] + A[0])} ${F(q[1] + A[1])}L${F(q[0] + A[0] + B[0])} ${F(q[1] + A[1] + B[1])}L${F(q[0] + B[0])} ${F(q[1] + B[1])}`, 'none', s, 3); };
/* n small marks across the middle of a side: sides with the same marks are equal. */
const same = (a, b, n = 1, s = CREAM) => { const dx = b[0] - a[0], dy = b[1] - a[1], k = Math.hypot(dx, dy), u = dx / k, v = dy / k; return Array.from({ length: n }, (_, i) => { const d = (i - (n - 1) / 2) * 7, x = (a[0] + b[0]) / 2 + u * d, y = (a[1] + b[1]) / 2 + v * d; return l(x - v * 8, y + u * 8, x + v * 8, y - u * 8, 3.5, s); }).join(''); };
/* The name of a side, just outside it; swap a and b to put it on the other side. */
const side = (a, b, s, z = 20, f = CREAM, d = 18) => { const dx = b[0] - a[0], dy = b[1] - a[1], k = Math.hypot(dx, dy); return eq((a[0] + b[0]) / 2 + dy / k * d, (a[1] + b[1]) / 2 - dx / k * d + z * .35, s, z, ink(f)); };
const move = (q, x, y) => q.map(v => [v[0] + x, v[1] + y]);

/* ── Solids ── */
const HUE = { blue: ['#3aa0e8', '#8ccbf5', '#1f6fa8'], sun: ['#ffcb45', '#ffe59a', '#c8921c'], red: ['#e2563f', '#f39a72', '#a8351f'], green: ['#4fb06a', '#9adba6', '#2c7a45'], cream: ['#f1e4cb', '#fff6dc', '#c9b697'] };
/* A prism: the front face q pushed back by (dx, dy). */
function prism(q, dx, dy, h = 'blue', open) {
  const C = HUE[h], n = q.length, B = move(q, dx, dy), cx = q.reduce((a, v) => a + v[0], 0) / n, cy = q.reduce((a, v) => a + v[1], 0) / n; let o = pol(B, C[2], INK, 2);
  q.forEach((a, i) => { const b = q[(i + 1) % n], nx = b[1] - a[1], ny = a[0] - b[0], out = nx * ((a[0] + b[0]) / 2 - cx) + ny * ((a[1] + b[1]) / 2 - cy) > 0 ? 1 : -1; if ((nx * dx + ny * dy) * out > 0) o += pol([a, b, B[(i + 1) % n], B[i]], Math.abs(ny) > Math.abs(nx) ? C[1] : C[2], INK, 2); });
  return o + (open ? '' : pol(q, C[0], INK, 2));
}
/* A box: x, y is the bottom left corner of its front. */
const box = (x, y, w, h, d, hue) => prism([[x, y], [x + w, y], [x + w, y - h], [x, y - h]], d * .5, -d * .42, hue);
/* w × h × d unit cubes, n of them placed: along the row, then the rows behind, then the layer above. */
const cubes = (w, h, d, s, x, y, n = 1e9, hue = 'blue') => { let o = ''; for (let j = 0; j < h; j++) for (let k = d - 1; k >= 0; k--) for (let i = 0; i < w; i++) if (j * w * d + k * w + i < n) o += box(x + i * s + k * s * .5, y - j * s - k * s * .42, s, s, s, Array.isArray(hue) ? hue[j % hue.length] : hue); return o; };
const drum = (x, y, a, h, hue = 'blue') => { const C = HUE[hue], b = a * .3; return p(`M${x - a} ${y - h}V${y}A${a} ${b} 0 0 0 ${x + a} ${y}V${y - h}Z`, C[0], INK, 2) + `<ellipse cx="${x}" cy="${y - h}" rx="${a}" ry="${b}" fill="${C[1]}" stroke="${INK}" stroke-width="2"/>`; };
const cone = (x, y, a, h, hue = 'red') => { const C = HUE[hue], b = a * .3; return p(`M${x - a} ${y}A${a} ${b} 0 0 0 ${x + a} ${y}L${x} ${y - h}Z`, C[0], INK, 2) + p(`M${x + a * .45} ${y + b * .89}L${x} ${y - h}L${x + a} ${y}Q${x + a * .9} ${y + b * .5} ${x + a * .45} ${y + b * .89}Z`, C[2]); };
const ball = (x, y, a, hue = 'sun') => c(x, y, a, HUE[hue][0], INK, 2) + `<ellipse cx="${x - a * .34}" cy="${y - a * .4}" rx="${a * .3}" ry="${a * .2}" fill="${HUE[hue][1]}" transform="rotate(-35 ${x - a * .34} ${y - a * .4})"/>`;
/* A pyramid on a square base, seen from the front right. */
const pyr = (x, y, a, h, hue = 'sun') => { const C = HUE[hue], q = [[x - a, y], [x + a * .4, y + a * .3], [x + a, y - a * .12], [x - a * .4, y - a * .4]], T = [x, y - h]; return pol([q[0], q[1], T], C[0], INK, 2) + pol([q[1], q[2], T], C[2], INK, 2); };

/* ── Chance ── */
const PIPS = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
const die = (x, y, s, n, f = CREAM) => rr(x, y, s, s, f, s * .16, `stroke="${INK}" stroke-width="2"`) + PIPS[n].map(i => c(x + s * (.24 + i % 3 * .26), y + s * (.24 + (i / 3 | 0) * .26), s * .085, INK)).join('');
const coin = (x, y, d, s, f = SUN) => c(x, y, d, f, INK, 2) + t(x, y + d * .36, s, d * 1.05, INK);
const marble = (x, y, f, d = 13) => c(x, y, d, f, INK, 2) + c(x - d * .3, y - d * .35, d * .22, '#fff9');
/* A tree of two steps. A: [[name, chance, colour]...]; B(i): the second step after branch i. on(i, j) lights a path. */
function tree(A, B, on = () => 0, o = {}) {
  const x = o.x || [24, 138, 252], all = A.map((a, i) => B(i)), n = all.reduce((s, b) => s + Math.max(1, b.length), 0), g = 262 / n; let y = 20 + g / 2, back = '', lit = '', pts = '';
  A.forEach((a, i) => { const ys = (all[i].length ? all[i] : [0]).map((_, k) => y + k * g), m = (ys[0] + ys[ys.length - 1]) / 2, L1 = all[i].length ? all[i].some((_, j) => on(i, j)) : on(i, 0), z = 17;
    const e = l(x[0], 151, x[1] - 16, m, L1 ? 6 : 3, L1 ? SUN : DIM); L1 ? lit += e : back += e; if (a[1]) pts += eq((x[0] + x[1]) / 2 - 6, (151 + m) / 2 - 9, a[1], z, L1 ? SUN : CREAM); pts += coin(x[1], m, 16, a[0], a[2] || CREAM);
    all[i].forEach((b, j) => { const h = on(i, j), f = l(x[1] + 16, m, x[2] - 16, ys[j], h ? 6 : 3, h ? SUN : DIM); h ? lit += f : back += f; if (b[1]) pts += eq((x[1] + x[2]) / 2, (m + ys[j]) / 2 - 8, b[1], z, h ? SUN : CREAM); pts += coin(x[2], ys[j], 16, b[0], b[2] || CREAM) + (b[3] ? tx(x[2] + 24, ys[j] + 7, b[3], 19, h ? SUN : CREAM) : ''); });
    y += Math.max(1, all[i].length) * g; });
  return back + lit + pts;
}
const label = (s, y = 34, f = CREAM, z = 24) => eq(170, y, s, fit(s, z, 312), f); // a line of words across the exhibit

MLRooms.kit.maths = { N, t, tx, eq, ew, fit, work, X, C, Wk, Cards, line, hop, arrow, cells, bar, pie, tab, mach, scales, dots, axes, plane, shape, cols, pol, at, ngon, ang, arc, sq, same, side, move, prism, box, cubes, drum, cone, ball, pyr, HUE, die, coin, marble, tree, label, DIM };

/* ── Worked examples ── */
/* Used by examples-maths-7.js, -8.js and -9.js, the drawings beside the worked examples. */
const RAD = R;
/* Two lines cut by a third at an angle of a degrees. F: [0 top or 1 bottom crossing, from, to, colour, label, how far away the label is, in which direction].
   par: the arrows that say the lines are parallel; lit: the lines light up, because that is what was found; names: AB, CD, EF, G and H. */
function lines(a, F, o = {}) {
  const y1 = 82, y2 = 176, d = 47 / Math.tan(a * RAD), P = [170 + d, y1], Q = [170 - d, y2], hue = o.lit ? SUN : CREAM;
  const angles = F.map(f => { const w = f[0] ? Q : P, m = at(...w, f[6] || (f[1] + f[2]) / 2, f[5] || 52); return ang(...w, 30, f[1], f[2], f[3]) + t(m[0], m[1] + 7, f[4], 21, ink(f[3])); }).join('');
  const names = o.names ? [['A', 12, y1 + 7], ['B', 328, y1 + 7], ['C', 12, y2 + 7], ['D', 328, y2 + 7], ['E', at(...P, a, 76)[0], at(...P, a, 76)[1] + 7], ['F', at(...Q, a + 180, 78)[0], at(...Q, a + 180, 78)[1] + 7], ['G', P[0] - 14, P[1] - 9], ['H', Q[0] + 15, Q[1] + 23]].map(n => t(n[1], n[2], n[0], 20)).join('') : '';
  return angles + l(24, y1, 316, y1, 5, hue) + l(24, y2, 316, y2, 5, hue) + l(...at(...P, a, 62), ...at(...Q, a + 180, 62), 5, CREAM) + (o.par ? p('M294 73L306 82L294 91M294 167L306 176L294 185', 'none', hue, 4) : '') + names;
}
const under = (s, f = SUN) => label(s, 284, ink(f), 27);
const WASH = '#3aa0e844', LIT = '#ffcb4555', LEAF = '#4fb06a66', S = L => s => L[Math.min(s, L.length - 1)];
const seg = (a, b, w = 4, f = CREAM) => l(a[0], a[1], b[0], b[1], w, f), dash = (a, b, f = CREAM) => `<path d="M${a.join(' ')}L${b.join(' ')}" fill="none" stroke="${f}" stroke-width="3" stroke-dasharray="7 7"/>`;
const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], dot = (q, f = SUN, z = 6) => c(q[0], q[1], z, f, INK, 2), sum = q => q.reduce((a, v) => [a[0] + v[0] / q.length, a[1] + v[1] / q.length], [0, 0]);
/* Names of corners, just outside the shape. */
const names = (q, s, d = 17, o = sum(q)) => q.map((v, i) => { const k = Math.hypot(v[0] - o[0], v[1] - o[1]) || 1; return t(v[0] + (v[0] - o[0]) / k * d, v[1] + (v[1] - o[1]) / k * d + 7, [...s.matchAll(/[A-Z]'?/g)][i][0], 20); }).join('');
/* The angle inside a shape at corner i, whatever way round the shape is drawn. */
const corner = (q, i, f, lab, d = 26, far) => {
  const n = q.length, v = q[i], dir = w => Math.atan2(v[1] - w[1], w[0] - v[0]) / RAD, a = dir(q[(i + 1) % n]), b = dir(q[(i + n - 1) % n]), w = ((b - a) % 360 + 360) % 360, from = w <= 180 ? a : b, size = w <= 180 ? w : 360 - w;
  const m = at(...v, from + size / 2, far || d + 20); return ang(...v, d, from, from + size, f) + (lab ? t(m[0], m[1] + 7, lab, 18, ink(f)) : '');
};
const rect = (x, y, w, h, f = WASH, s = CREAM) => pol([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], f, s);
/* A right-angled triangle, legs a (up) and b (along), with the right angle at the bottom left. */
const right = (a, b, la, lb, lc, o = {}) => { const k = o.k || Math.min(150 / a, 210 / b), x = o.x || 170 - b * k / 2, y = o.y || 222, A = [x, y - a * k], C = [x, y], B = [x + b * k, y]; return pol([A, B, C], o.f || WASH) + sq(C, A, B) + side(C, A, la, 21, o.ca || SUN, 14 + String(la).length * 4) + side(B, C, lb, 21, o.cb || SUN) + side(A, B, lc, 21, o.cc || BLUE, 18 + String(lc).length * 3); };
/* Half a circle on the right of the line x, from y − r to y + r. */
const half = (x, y, r, f, s = CREAM) => p(`M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}Z`, f, s, 4);
/* Solids with their sizes. */
const can = (r, h, x = 150, a = 72, H = 140, y = 220) => drum(x, y, a, H) + seg([x, y - H], [x + a, y - H], 4, INK) + (r ? t(x, y - H - a * .3 - 10, r, 21) : '') + (h ? seg([x + a + 14, y], [x + a + 14, y - H], 3, SUN) + tx(x + a + 23, y - H / 2 + 7, h, 21, SUN) : '');
/* The letter that shows which two angles belong together, traced over two parallel lines: Z and N alternate, F corresponding, C co-interior. */
const LETTERS = { // the angle drawn, then: the two parallel lines, the line that cuts them, the letter, and its two angles as [corner, from, to]
  Z: [48, a => { const d = 60 / Math.tan(a * RAD), P = [170 + d, 80], Q = [170 - d, 200]; return { a: [[30, 80], [310, 80]], b: [[30, 200], [310, 200]], P, Q, d: `M80 80H${P[0]}L${Q[0]} 200H260`, w: [[180, 180 + a], [0, a]] }; }],
  N: [50, a => { const y = 90 + 120 / Math.tan(a * RAD); return { a: [[110, 250], [110, 30]], b: [[230, 250], [230, 30]], P: [110, 90], Q: [230, y], d: `M110 235V90L230 ${y}V45`, w: [[270, 270 + a], [90, 90 + a]] }; }],
  F: [110, a => { const k = 1 / Math.tan((180 - a) * RAD), x = 160 - 80 * k; return { a: [[30, 80], [310, 80]], b: [[30, 160], [310, 160]], P: [160, 80], Q: [x, 160], d: `M270 80H160L${160 - 150 * k} 230M${x} 160H240`, w: [[360 - a, 360], [360 - a, 360]] }; }],
  C: [75, a => { const x = 105 + 120 / Math.tan(a * RAD); return { a: [[30, 80], [310, 80]], b: [[30, 200], [310, 200]], P: [105, 80], Q: [x, 200], d: `M265 80H105L${x} 200H265`, w: [[360 - a, 360], [0, 180 - a]] }; }]
};
/* L: the labels of the two angles; a: the angle drawn. */
function letter(n, L, a) {
  const q = LETTERS[n][1](a || LETTERS[n][0]), [P, Q] = [q.P, q.Q], k = Math.hypot(Q[0] - P[0], Q[1] - P[1]), u = [(Q[0] - P[0]) / k, (Q[1] - P[1]) / k], e = n === 'F' ? [40, 95] : [46, 46], hue = n === 'C' ? GREEN : BLUE, tip = q.a[1][0] === q.a[0][0] ? z => `M${z[0] - 9} ${z[1] + 12}L${z[0]} ${z[1] + 2}L${z[0] + 9} ${z[1] + 12}` : z => `M${z[0] - 12} ${z[1] - 9}L${z[0] - 2} ${z[1]}L${z[0] - 12} ${z[1] + 9}`;
  return [P, Q].map((z, i) => { const w = q.w[i], m = at(...z, (w[0] + w[1]) / 2, w[1] - w[0] < 60 ? 78 : 62); return ang(...z, 40, ...w, i ? hue : BLUE) + (L ? t(m[0], m[1] + 8, L[i], 23, ink(i ? hue : BLUE)) : ''); }).join('')
    + l(...q.a[0], ...q.a[1], 3, CREAM) + l(...q.b[0], ...q.b[1], 3, CREAM) + l(P[0] - u[0] * e[0], P[1] - u[1] * e[0], Q[0] + u[0] * e[1], Q[1] + u[1] * e[1], 3, CREAM) + p(tip(q.a[1]) + tip(q.b[1]), 'none', CREAM, 3)
    + `<path d="${q.d}" fill="none" stroke="${SUN}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
}
/* All four letters, for the part that explains them. */
const letters = () => [['Z', 'N', 'F', 'C'].map((n, i) => `<g transform="translate(${i % 2 * 160 + 12} ${(i / 2 | 0) * 142 + 12}) scale(.46)">${letter(n)}</g>`).join('') + [[162, 40, 'Z'], [322, 40, 'N'], [162, 182, 'F'], [322, 182, 'C']].map(q => t(q[0] - 4, q[1] - 8, q[2], 24, SUN)).join(''), 'The yellow letter joins two angles that belong together.', 'Die geel letter verbind twee hoeke wat bymekaar hoort.'];
MLRooms.kit.ex = { t: (x, y, s, z, f = CREAM, a) => t(x, y, s, z, ink(f), a), ink, RAD, lines, under, WASH, LIT, LEAF, S, seg, dash, mid, dot, names, corner, rect, right, half, can, letter, letters };
})();
