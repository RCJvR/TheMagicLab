/* The Magic Lab — drawing helpers for the exhibits in the Coding & Robotics rooms (Computer Codex, Grades 7 to 9): blocks, windows, sheets, lamps, flow diagrams.
   Used by exhibits-code-7.js and exhibits-code-8.js. These lessons are in English only, so an exhibit gives [picture, caption]. */
(function () {
'use strict';
const { c, p, l, st, INK, CREAM, SUN, RED, BLUE, GREEN } = MLRooms.kit, F = v => typeof v === 'number' ? Math.round(v * 10) / 10 : v;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'), TYPE = 'Consolas,Menlo,monospace';
const t = (x, y, s, z, f, a, o = '') => `<text x="${F(x)}" y="${F(y)}" style="font-size:${z}px;fill:${f};text-anchor:${a || 'middle'};${o}">${esc(s)}</text>`;
const tx = (x, y, s, z, f) => t(x, y, s, z, f, 'start');
const code = (x, y, s, z, f, a) => t(x, y, s, z, f, a || 'start', `font-family:${TYPE};white-space:pre`);
const r = (x, y, w, h, f, o = '') => `<rect x="${F(x)}" y="${F(y)}" width="${F(w)}" height="${F(h)}" fill="${f}" ${o}/>`;
const rr = (x, y, w, h, f, q = 6, o = '') => r(x, y, w, h, f, `rx="${q}" ${o}`);
const arrow = (x, y, X, Y, w, s) => { const a = Math.atan2(Y - y, X - x), k = w * 2.1, q = d => F(X - Math.cos(a) * k + Math.cos(a + d) * k * .85) + ' ' + F(Y - Math.sin(a) * k + Math.sin(a + d) * k * .85); return l(x, y, X - Math.cos(a) * k * .8, Y - Math.sin(a) * k * .8, w, s) + `<path d="M${F(X)} ${F(Y)}L${q(1.9)}L${q(-1.9)}Z" fill="${s}"/>`; };
const wide = (s, z) => [...String(s)].reduce((a, q) => a + (/[iljtfr.,;:!|'’I]/.test(q) ? .34 : /[mwMW@]/.test(q) ? .86 : /[A-Z]/.test(q) ? .66 : q === ' ' ? .28 : .57), 0) * z;
/* Numbers the way these lessons write them: 38.6 and 1 023. */
const dec = (v, d = 1) => String(+(+v).toFixed(d)).replace('-', '−').replace(/^(−?)(\d+)/, (_, m, n) => m + n.replace(/\B(?=(\d{3})+$)/g, '\u00a0'));

/* Words set over several lines; mark(i, word) gives a word its own colour behind it. */
function para(s, x, y, w, z, f, mark, lh = 1.35) {
  let X = x, Y = y, o = '';
  s.split(' ').forEach((q, i) => { const k = wide(q, z); if (X > x && X + k > x + w) { X = x; Y += z * lh; } const m = mark && mark(i, q); if (m) o += rr(X - 4, Y - z * .95, k + 6, z * 1.28, m, 4); o += tx(X, Y, q, z, m ? INK : f); X += k + z * .34; });
  return o;
}
/* A stack of coding blocks: [colour, text, indent]. The one that runs now has a light edge. */
const B = { var: '#c4500e', ctrl: '#a86400', look: '#6b4bc9', sense: '#14708f', move: '#2f62c4', pen: '#0b7557', event: '#7d5300', music: '#b42a2a', radio: '#b01f6f', list: '#b0341c' };
const blocks = (a, now, x, y, z = 17, h = 31) => a.map((b, i) => { const X = x + (b[2] || 0) * 16; return rr(X, y + i * h, Math.max(70, wide(b[1], z) + 22), h - 3, B[b[0]], 6, i === now ? `stroke="${CREAM}" stroke-width="4"` : '') + tx(X + 11, y + i * h + h * .5 + z * .28, b[1], z, '#fff'); }).join('');
/* A window with a title bar and its three buttons. */
const win = (title, x, y, w, h, body = '', f = CREAM) => rr(x - 3, y - 3, w + 6, h + 6, INK, 8) + rr(x, y, w, h, f) + p(`M${x} ${y + 28}V${y + 6}Q${x} ${y} ${x + 6} ${y}H${x + w - 6}Q${x + w} ${y} ${x + w} ${y + 6}V${y + 28}Z`, '#2f5f8a') + tx(x + 10, y + 20, title, 16, '#fff') + p(`M${x + w - 62} ${y + 18}h10M${x + w - 42} ${y + 9}h10v10h-10ZM${x + w - 20} ${y + 9}l10 10m0 -10l-10 10`, 'none', '#fff', 2) + body;
/* A spreadsheet. o: { x, y, cw: widths, rh, z, on(ref, row, column) → colour } */
function sheet(rows, o) {
  const { x, y, cw, rh = 30, z = 17, on = () => 0 } = o, X = i => x + 26 + cw.slice(0, i).reduce((a, b) => a + b, 0), W = X(cw.length) - x; let s = rr(x - 3, y - 3, W + 6, 24 + rows.length * rh + 6, INK, 5) + r(x, y, W, 24, '#c9d3dc') + r(x, y, 26, 24 + rows.length * rh, '#c9d3dc');
  cw.forEach((w, i) => { s += t(X(i) + w / 2, y + 18, 'ABCDEF'[i], 15, INK); });
  rows.forEach((q, j) => { const Y = y + 24 + j * rh; s += t(x + 13, Y + rh / 2 + 5, j + 1, 15, INK); cw.forEach((w, i) => { const v = q[i] == null ? '' : q[i], n = typeof v === 'number', m = on('ABCDEF'[i] + (j + 1), j, i); s += r(X(i) + 1, Y + 1, w - 2, rh - 2, m || CREAM) + (n ? t(X(i) + w - 6, Y + rh / 2 + z * .33, dec(v, 2), z, INK, 'end') : tx(X(i) + 6, Y + rh / 2 + z * .33, v, z, INK)); }); });
  return s;
}
/* The 25 lights of a micro:bit, five rows of 0 and 1, and the board round them. */
const leds = (a, x, y, g) => a.replace(/ /g, '').split('').map((k, i) => rr(x + i % 5 * g, y + (i / 5 | 0) * g, g * .5, g * .78, k === '1' ? '#ff5a44' : '#3a2325', 2)).join('');
const bit = (x, y, k, a, lit) => rr(x, y, 150 * k, 124 * k, '#15191f', 16 * k, `stroke="${CREAM}" stroke-width="3"`) + leds(a, x + 40 * k, y + 20 * k, 15.5 * k) + [['A', 16], ['B', 134]].map(q => c(x + q[1] * k, y + 58 * k, 10 * k, lit === q[0] ? SUN : '#aab6c4') + (k > .8 ? t(x + q[1] * k, y + 88 * k, q[0], 16, CREAM) : '')).join('') + [22, 48, 75, 102, 128].map(q => c(x + q * k, y + 112 * k, 7 * k, '#d9a441') + c(x + q * k, y + 112 * k, 3 * k, '#15191f')).join('');
/* Binary lamps: what each place is worth, a lamp, and its digit. */
const lamps = (n, places, x, y, g, R = 19) => places.map((q, i) => { const on = n >> places.length - 1 - i & 1; return t(x + i * g, y - R - 12, q, places.length > 6 ? 15 : 21, on ? SUN : CREAM) + (on ? c(x + i * g, y, R * 1.4, 'rgba(255,220,110,.28)') : '') + c(x + i * g, y, R, on ? '#ffe58a' : '#3b4152', CREAM, 3) + t(x + i * g, y + R + 30, on, 26, on ? SUN : CREAM); }).join('');
/* Flow diagram shapes: o round, d diamond, i input or output, r step. */
function node(k, x, y, w, h, s, on, z = 16) {
  const f = on ? SUN : '#e8e2d2', a = w / 2, b = h / 2, L = String(s).split('|');
  return (k === 'd' ? p(`M${x} ${y - b}L${x + a} ${y}L${x} ${y + b}L${x - a} ${y}Z`, f) : k === 'i' ? p(`M${x - a + 12} ${y - b}H${x + a}L${x + a - 12} ${y + b}H${x - a}Z`, f) : rr(x - a, y - b, w, h, f, k === 'o' ? b : 3)) + L.map((q, i) => t(x, y + z * .34 + (i - (L.length - 1) / 2) * z * 1.1, q, z, INK)).join('');
}
const way = (d, on) => p(d, 'none', on ? SUN : '#8b94a3', on ? 6 : 3); // a line of a flow diagram, lit when it is used
const folder = (x, y, w, s, f = '#e9b949', z = 16) => p(`M${x} ${y + w * .14}V${y}H${x + w * .38}L${x + w * .46} ${y + w * .1}H${x + w}V${y + w * .72}H${x}Z`, f) + (s ? t(x + w / 2, y + w * .72 + 20, s, z, CREAM) : '');
const page = (x, y, w, s, f = BLUE, z = 16, paper = CREAM) => p(`M${x} ${y}H${x + w * .7}L${x + w} ${y + w * .3}V${y + w * 1.3}H${x}Z`, paper) + p(`M${x + w * .7} ${y}V${y + w * .3}H${x + w}Z`, '#c9bfa2') + (s ? rr(x - 4, y + w * .72, w + 8, z * 1.5, f, 3) + t(x + w / 2, y + w * .72 + z * 1.08, s, z, '#fff') : '');
const lines = (x, y, w, n, g = 12, f = '#8b94a3') => Array.from({ length: n }, (_, i) => l(x, y + i * g, x + w * (i === n - 1 ? .6 : 1), y + i * g, 4, f)).join('');
const phone = (x, y, w, h, body = '') => rr(x, y, w, h, '#0f1319', 12, `stroke="#aab6c4" stroke-width="3"`) + r(x + 7, y + 14, w - 14, h - 32, CREAM) + c(x + w / 2, y + h - 9, 4, '#aab6c4') + body;
const laptop = (x, y, w, body = '') => rr(x, y, w, w * .62, '#0f1319', 6, 'stroke="#aab6c4" stroke-width="3"') + r(x + 8, y + 8, w - 16, w * .62 - 16, '#bfe4fb') + p(`M${x - w * .1} ${y + w * .74}L${x} ${y + w * .64}H${x + w}L${x + w * 1.1} ${y + w * .74}Z`, '#aab6c4') + body;
const cloud = (x, y, k, f = '#d7e6f2') => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 0a24 24 0 0 1 8 -46a34 34 0 0 1 64 -10a28 28 0 0 1 32 56Z" fill="${f}"/>`;
const lock = (x, y, k, open, f = SUN) => `<g transform="translate(${x} ${y}) scale(${k})">` + p(open ? 'M-14 0V-20A14 14 0 0 1 13 -26' : 'M-14 0V-18A14 14 0 0 1 14 -18V0', 'none', CREAM, 7) + rr(-24, 0, 48, 38, f, 5) + c(0, 16, 5, INK) + l(0, 18, 0, 27, 5, INK) + '</g>';
/* A small robot car seen from the side; a is how far it has turned, in degrees. */
const bot = (x, y, k = 1, eye = SUN, a = 0) => `<g transform="translate(${F(x)} ${F(y)}) rotate(${F(a)}) scale(${k})">` + rr(-40, -44, 74, 40, BLUE, 9) + rr(-20, -72, 40, 32, '#d7e6f2', 8) + c(8, -57, 7, eye, INK, 3) + l(-6, -72, -6, -86, 4, '#d7e6f2') + c(-6, -89, 5, RED) + c(-22, 0, 15, INK, '#aab6c4', 5) + c(18, 0, 15, INK, '#aab6c4', 5) + '</g>';
const tick = (x, y, k = 1, f = GREEN) => p(`M${x - 10 * k} ${y}L${x - 2 * k} ${y + 9 * k}L${x + 13 * k} ${y - 11 * k}`, 'none', f, 7 * k), cross = (x, y, k = 1, f = RED) => p(`M${x - 10 * k} ${y - 10 * k}L${x + 10 * k} ${y + 10 * k}M${x + 10 * k} ${y - 10 * k}L${x - 10 * k} ${y + 10 * k}`, 'none', f, 7 * k);
const bulb = (x, y, k, f = '255,90,70', R = 20) => (k ? c(x, y, R * (1.2 + k * .8), `rgba(${f},${(k * .45).toFixed(2)})`) : '') + p(`M${x - R} ${y + R * .7}V${y - R * .2}A${R} ${R} 0 0 1 ${x + R} ${y - R * .2}V${y + R * .7}Z`, k ? `rgb(${f})` : '#5b3a3a', CREAM, 3) + l(x - R - 4, y + R * .7, x + R + 4, y + R * .7, 6, CREAM);

MLRooms.kit.code = { t, tx, code, r, rr, arrow, wide, dec, para, blocks, win, sheet, leds, bit, lamps, node, way, folder, page, lines, phone, laptop, cloud, lock, bot, tick, cross, bulb, B };
})();
