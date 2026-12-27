/* The Magic Lab — figures beside the maths workbook questions, Grades 4 to 12, on the screen and in print.
   Each grade keeps its own list in gr<N>/workbook-figs.js: WBFigs.add(chapter, { '1a': figure, '2': figure }),
   '2' for a whole question and '1a' for one part. figs.js draws them (type "geo").
   A figure shows only what the question gives. Unknown angles are drawn a little off, so the answer cannot be measured. */
(function () {
'use strict';
const all = {}, key = (n, l) => String(n) + String(l || '').replace(/[^a-z]/gi, '').toLowerCase();
const af = () => document.documentElement.lang === 'af', deg = Math.PI / 180;
const at = (o, r, a) => [+(o[0] + r * Math.cos(a * deg)).toFixed(3), +(o[1] + r * Math.sin(a * deg)).toFixed(3)];
const HUES = ['gn', 'or', 'ac', 'hl'];

/* The nearest place on the middle of an angle where the whole label fits between its two arms. */
function inside(m, d, label, from) {
  const w = String(label).length * 0.095 + 0.1, h = 0.24;
  for (let r = from; r < 2.9; r += 0.05) { const t = at([0, 0], r, m);
    if (Math.hypot(Math.max(Math.abs(t[0]) - w, 0), Math.max(Math.abs(t[1]) - h, 0)) < 0.5) continue; // clear of the arc
    if ([[-w, -h], [w, -h], [w, h], [-w, h]].every(([x, y]) => { const X = t[0] + x, Y = t[1] + y, off = Math.atan2(Y, X) / deg - m; return Math.abs(((off + 540) % 360) - 180) < d / 2 - 3; })) return t; }
  return at([0, 0], 2.7, m);
}

/* Angles next to each other at one point, from the right and anticlockwise: [[size drawn, label, right angle?], …].
   They fill a straight line (together 180) or a full turn (360). */
function rays(list, o = {}) {
  const O = [0, 0], full = list.reduce((s, x) => s + x[0], 0) > 200, R = 3, s = { t: 'geo', pad: 8, w: 330, h: full ? 280 : 156, view: full ? [-3.3, -3, 3.3, 3] : [-3.3, -0.15, 3.3, 3], pts: { O }, nolab: ['O'], dots: ['O'], seg: [], ang: [], ra: [], txt: [] };
  let a = o.from || 0; const p = i => 'r' + i;
  list.forEach(([d, label, square], i) => {
    s.pts[p(i)] = at(O, R, a); s.nolab.push(p(i)); s.seg.push([O, p(i)]);
    const b = a + d, m = (a + b) / 2, q = full && i === list.length - 1 ? 'r0' : p(i + 1), t = inside(m, d, label, square ? 0.45 : 0.75);
    if (square) s.ra.push([p(i), 'O', q]); else s.ang.push([p(i), 'O', q, '', HUES[i % 4], 20]);
    s.txt.push([t[0], t[1] - 0.1, label, square ? null : HUES[i % 4]]); a = b;
  });
  if (!full) { s.pts[p(list.length)] = at(O, R, a); s.nolab.push(p(list.length)); s.seg.push([O, p(list.length)]); }
  return s;
}

/* Two lines that cross. d: the angle drawn; labels for the four angles, from the right one anticlockwise. */
function cross(d, labels) {
  const O = [0, 0], s = { t: 'geo', pad: 6, w: 330, h: 160, view: [-3.4, -1.6, 3.4, 1.6], pts: { O, a: at(O, 3, -d / 2), b: at(O, 3, d / 2), c: at(O, 3, 180 - d / 2), e: at(O, 3, 180 + d / 2) }, nolab: ['O', 'a', 'b', 'c', 'e'], dots: ['O'], seg: [['a', 'c'], ['b', 'e']], ang: [], txt: [] };
  [['a', 'b', 0], ['b', 'c', 90], ['c', 'e', 180], ['e', 'a', 270]].forEach(([p, q, m], i) => { const L = labels[i]; if (!L) return;
    const hue = HUES[i % 2 ? 1 : 0], t = at(O, m % 180 ? 0.95 : 1.05, m);
    s.ang.push([p, 'O', q, '', hue, 20]); s.txt.push([t[0], t[1] - 0.1, L, hue, m === 0 ? 'start' : m === 180 ? 'end' : 'middle']); });
  return s;
}

/* Two parallel lines and the line that cuts them.
   d: the angle drawn; top and bottom: the letters [left, crossing, right]; ends: letters at the two ends of the cutting line;
   marks: [crossing 't' or 'b', 'nw' | 'ne' | 'sw' | 'se', label] */
function parallel(d, o) {
  const h = 2, x = h / Math.tan(d * deg) / 2, T = [x, h], B = [-x, 0], [l1, t, r1] = o.top, [l2, b, r2] = o.bottom, up = at(T, 1.35, d), dn = at(B, 1.35, d + 180);
  const s = { t: 'geo', pad: 6, w: 380, h: 222, view: [-4, -1.4, 4, 3.4], pts: { [l1]: [-3.6, h], [r1]: [3.6, h], [l2]: [-3.6, 0], [r2]: [3.6, 0], [t]: T, [b]: B, up, dn }, lab: { [l1]: 'w', [r1]: 'e', [l2]: 'w', [r2]: 'e', up: 'n', dn: 's' },
    names: {}, nolab: ['up', 'dn'], dots: [t, b], seg: [[l1, r1], [l2, r2], ['up', 'dn', 'ac']], par: [[[1.6, h], [3.4, h], 1], [[1.6, 0], [3.4, 0], 1]], ang: [], txt: [] };
  if (o.plain) s.nolab.push(l1, t, r1, l2, b, r2); // a question that gives the lines no letters
  if (o.ends) { s.names = { up: o.ends[0], dn: o.ends[1] }; s.nolab = []; }
  // the letter of a crossing goes in an empty corner, a wide one first
  const used = w => o.marks.filter(m => m[0] === w).map(m => m[1]), free = (w, order) => order.find(k => !used(w).includes(k));
  s.lab[t] = free('t', d > 90 ? ['ne', 'sw', 'nw', 'se'] : ['nw', 'se', 'ne', 'sw']); s.lab[b] = free('b', d > 90 ? ['sw', 'ne', 'se', 'nw'] : ['se', 'nw', 'sw', 'ne']);
  const C = { ne: [0, d], nw: [d, 180], sw: [180, 180 + d], se: [180 + d, 360] };
  o.marks.forEach(([w, k, label], i) => { const V = w === 't' ? T : B, [f, g] = C[k], m = (f + g) / 2, hue = HUES[i % 4], p = 'm' + i, q = 'n' + i; s.pts[p] = at(V, 0.01, f); s.pts[q] = at(V, 0.01, g); s.nolab.push(p, q);
    const pt = at(V, 0.62, m); s.ang.push([p, w === 't' ? t : b, q, '', hue, 17]);
    if (label) s.txt.push([+(V[0] + (/w/.test(k) ? -0.6 : 0.6) + (pt[0] - V[0]) * 0.25).toFixed(2), +(V[1] + (/n/.test(k) ? 0.42 : -0.66)).toFixed(2), label, hue, /w/.test(k) ? 'end' : 'start']); });
  return s;
}

/* ── Shapes ── One unit is 48 pixels, so labels fit the same way everywhere. */
const U = 48, wide = s => Math.max(0, ...(s.txt || []).filter(x => x[3] === 'len').map(x => String(x[2]).length));
/* A figure from geo parts, sized to its points (and to the circles in it). */
function draw(s, o = {}) {
  const c = s.circ || [], P = Object.values(s.pts).concat(...c.map(q => { const v = s.pts[q[0]] || q[0]; return [[v[0] - q[1], v[1] - q[1]], [v[0] + q[1], v[1] + q[1]]]; }), s.also || []), X = P.map(p => p[0]), Y = P.map(p => p[1]);
  const view = [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)], px = o.px || Math.max(34, 12 + 7.4 * wide(s)), py = o.py || 26;
  // equal padding left and right, a smaller one above and below
  view[0] -= px / U; view[2] += px / U; view[1] -= py / U; view[3] += py / U;
  return Object.assign({ t: 'geo', pad: 0, view, w: Math.round((view[2] - view[0]) * U), h: Math.round((view[3] - view[1]) * U) }, s);
}
/* A polygon with corners v. names 'ABC'; sides { 0: '5 cm' } (0 runs from corner 0 to corner 1); ang { 0: '2x' };
   ra [corner]; tick and par [[side, how many]]; pts, seg, txt, lab, dots, circ, arc, also: extra parts for figs.js. */
function poly(v, o = {}) {
  const n = v.length, area = v.reduce((a, p, i) => a + p[0] * v[(i + 1) % n][1] - p[1] * v[(i + 1) % n][0], 0), id = i => o.names ? o.names[i % n] : 'v' + i % n, s = { pts: {}, poly: [v.map((_, i) => id(i))], seg: [], ang: [], ra: [], txt: (o.txt || []).slice(), tick: [], par: [], nolab: (o.nolab || []).slice(), dots: o.dots || [], lab: o.lab || {}, circ: o.circ, arc: o.arc, also: o.also };
  v.forEach((p, i) => { s.pts[id(i)] = p; if (!o.names) s.nolab.push(id(i)); s.seg.push([id(i), id(i + 1), (o.hue || {})[i]]);
    const L = (o.sides || {})[i]; if (!L) return; // the length of a side, outside it and clear of it
    const q = v[(i + 1) % n], dx = q[0] - p[0], dy = q[1] - p[1], z = Math.hypot(dx, dy), g = area > 0 ? 1 : -1, nx = dy / z * g, ny = -dx / z * g, r = Math.abs(nx) * (String(L).length * 3.7 + 1) / U + Math.abs(ny) * 6 / U + 0.13;
    s.txt.push([+((p[0] + q[0]) / 2 + nx * r).toFixed(3), +((p[1] + q[1]) / 2 + ny * r - 0.09).toFixed(3), L, 'len']); });
  Object.assign(s.pts, o.pts); (o.seg || []).forEach(x => s.seg.push(x));
  (o.ra || []).forEach(i => s.ra.push([id(i + 1), id(i), id(i + n - 1)]));
  (o.tick || []).forEach(([i, k]) => s.tick.push([id(i), id(i + 1), k || 1])); (o.par || []).forEach(([i, k, back]) => s.par.push([id(back ? i + 1 : i), id(back ? i : i + 1), k || 1])); // back: the arrow points the other way
  Object.keys(o.ang || {}).forEach((i, k) => { i = +i; const V = v[i], a = Math.atan2(v[(i + 1) % n][1] - V[1], v[(i + 1) % n][0] - V[0]) / deg, b = Math.atan2(v[(i + n - 1) % n][1] - V[1], v[(i + n - 1) % n][0] - V[0]) / deg, w = ((b - a) % 360 + 360) % 360, d = w > 180 ? 360 - w : w, m = (w > 180 ? b : a) + d / 2, L = o.ang[i];
    s.ang.push([id(i + 1), id(i), id(i + n - 1), '', HUES[k % 4], 18]);
    if (L) { const t = inside(m, d, L, 0.7); s.txt.push([+(V[0] + t[0]).toFixed(2), +(V[1] + t[1] - 0.1).toFixed(2), L, HUES[k % 4]]); } });
  return Object.assign(draw(s, o), o.scale ? { scale: true } : {});
}
/* A triangle on a level base from its angles at the left and the right; o as for poly, corners: left, right, top. */
const tri = (a, b, o = {}) => { const w = o.w || 4.6, h = w / (1 / Math.tan(a * deg) + 1 / Math.tan(b * deg)); return poly([[0, 0], [w, 0], [+(h / Math.tan(a * deg)).toFixed(3), +h.toFixed(3)]], o); };
/* A right-angled triangle: across and up are its legs. */
const right = (w, h, L, o = {}) => poly([[0, 0], [w, 0], [0, h]], Object.assign({ ra: [0], sides: { 0: L[0], 1: L[2], 2: L[1] } }, o));
const rect = (w, h, L = [], o = {}) => poly([[0, 0], [w, 0], [w, h], [0, h]], Object.assign({ ra: [0, 1, 2, 3], sides: { 0: L[0], 1: L[1] } }, o));
/* Side by side in one figure: a list of poly figures. */
function row(L, gap = 0.7) {
  const out = { pts: {}, nolab: [], names: {}, lab: {}, dots: [] }; let x = 0;
  L.forEach((s, k) => { const id = q => typeof q === 'string' && s.pts[q] ? q + '~' + k : q, mv = q => [q[0] + x - s.view[0], q[1]], pt = q => Array.isArray(q) ? mv(q) : id(q);
    Object.keys(s.pts).forEach(q => { out.pts[id(q)] = mv(s.pts[q]); out.names[id(q)] = q; if (s.nolab.includes(q)) out.nolab.push(id(q)); if (s.lab[q]) out.lab[id(q)] = s.lab[q]; });
    // the letters of each shape point away from that shape, not from the whole row
    const v = s.poly[0].map(q => s.pts[q]), m = [0, 1].map(i => v.reduce((a, p) => a + p[i], 0) / v.length);
    s.poly[0].forEach(q => { if (out.lab[id(q)] || out.nolab.includes(id(q))) return; const p = s.pts[q], dx = p[0] - m[0], dy = p[1] - m[1]; out.lab[id(q)] = (dy > 0.35 ? 'n' : dy < -0.35 ? 's' : '') + (dx > 0.5 ? 'e' : dx < -0.5 ? 'w' : '') || 'n'; });
    ['poly', 'seg', 'tick', 'par'].forEach(t => (s[t] || []).forEach(q => (out[t] = out[t] || []).push(q.map((z, i) => t !== 'poly' && i > 1 ? z : pt(z)))));
    ['ra', 'ang'].forEach(t => (s[t] || []).forEach(q => (out[t] = out[t] || []).push(q.map((z, i) => i < 3 ? pt(z) : z))));
    (s.txt || []).forEach(q => (out.txt = out.txt || []).push([q[0] + x - s.view[0], ...q.slice(1)])); (s.circ || []).forEach(q => (out.circ = out.circ || []).push([pt(q[0]), ...q.slice(1)])); out.dots.push(...s.dots.map(id));
    x += s.view[2] - s.view[0] + gap; });
  const y = L.map(s => s.view); return Object.assign({ t: 'geo', pad: 0, view: [0, Math.min(...y.map(v => v[1])), x - gap, Math.max(...y.map(v => v[3]))], w: Math.round((x - gap) * U), h: Math.round((Math.max(...y.map(v => v[3])) - Math.min(...y.map(v => v[1]))) * U) }, out);
}
/* A circle with its radius r, or its diameter d. */
const circle = (L, o = {}) => draw({ pts: { O: [0, 0] }, nolab: ['O'], dots: ['O'], circ: [['O', 1.6, 'fl'], ['O', 1.6]], seg: [[o.d ? [-1.6, 0] : 'O', [1.6, 0], 'ac']], txt: [[o.d ? 0 : 0.8, 0.14, L, 'len']] }, { px: 12, py: 12 });
/* A circle inside a bigger one: r is the small radius, w the width of the ring. */
const ring = (r, w) => draw({ pts: { O: [0, 0] }, nolab: ['O'], dots: ['O'], circ: [['O', 2.1, 'fl'], ['O', 2.1], ['O', 1.35]], seg: [['O', [1.35, 0], 'ac'], [[1.35, 0], [2.1, 0], 'or']], txt: [[0.68, 0.14, r, 'ac'], [1.72, 0.14, w, 'len']] }, { px: 12, py: 12 });
/* Points on squared paper; q { A: [1, 2] }, join: the order in which they are joined. True to scale. */
const grid = (q, view, o = {}) => ({ t: 'geo', scale: true, pad: 14, w: (view[2] - view[0]) * (o.u || 26) + 28, h: (view[3] - view[1]) * (o.u || 26) + 28, view, grid: 1, axes: { ticks: 1, o: false }, pts: q, dots: Object.keys(q), poly: o.join ? [o.join.split('')] : [], seg: (o.join ? o.join.split('').map((p, i, a) => [p, a[(i + 1) % a.length]]) : []).concat(o.seg || []), lab: o.lab || {}, nolab: o.nolab || [], txt: o.txt || [], fn: o.fn });
/* An upright prism, or a pyramid, on a base with n corners. */
function solidN(n, o = {}) {
  const top = o.pyramid ? null : o.h || 2, R = o.r || 1.35, a0 = o.turn || 0, s = { pts: {}, nolab: [], seg: [] }, P = i => at([0, 0], 1, a0 + i % n * 360 / n).map((v, k) => +(v * (k ? 0.4 : 1) * R).toFixed(3)), back = i => P(i)[1] > 0.05;
  if (!top) s.pts.T = [0, 2.3];
  for (let i = 0; i < n; i++) { s.pts['b' + i] = P(i); if (top) s.pts['t' + i] = [P(i)[0], P(i)[1] + top]; }
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, h = back(i) || back(j) ? 'mu dash' : null; s.seg.push(['b' + i, 'b' + j, h], top ? ['t' + i, 't' + j] : ['b' + i, 'T', back(i) ? 'mu dash' : null]); if (top) s.seg.push(['b' + i, 't' + i, back(i) ? 'mu dash' : null]); }
  s.nolab = Object.keys(s.pts); s.scale = true; return draw(s, { px: 12, py: 12 });
}
const solid = (kind, labels, o = {}) => Object.assign({ t: 'solid', kind, labels, w: 230, h: 170 }, o);
/* A spinner with equal parts. */
const spinner = L => { const n = L.length, R = L.some(q => q.length > 2) ? 1.9 : 1.5, z = R > 1.5 ? 1.25 : 1.1; return draw({ scale: true, pts: { O: [0, 0] }, nolab: ['O'], dots: ['O'], circ: [['O', R]], seg: L.map((_, i) => ['O', at([0, 0], R, 90 + i * 360 / n)]).concat([[at([0, 0], 0.3, 200), at([0, 0], 0.68, 20), 'hl', '>']]), txt: L.map((q, i) => { const p = at([0, 0], z, 90 - (i + 0.5) * 360 / n); return [p[0], p[1] - 0.12, q]; }) }, { px: 12, py: 12 }); };

window.WBFigs = { add: (ch, list) => { all[ch] = Object.assign(all[ch] || {}, list); }, all, rays, cross, parallel, draw, poly, tri, right, rect, row, circle, ring, grid, solidN, solid, spinner };
/* Afrikaans writes a decimal comma. */
const comma = f => JSON.parse(JSON.stringify(f, (k, v) => typeof v === 'string' ? v.replace(/(\d)\.(\d)/g, '$1,$2') : v));
window.wbFig = (ch, num, label) => {
  let f = (all[ch] || {})[key(num, label)]; if (!f) return '';
  if (af()) f = comma(typeof f === 'function' ? f(true) : f); else if (typeof f === 'function') f = f(false); // a figure with words in it
  const s = Object.assign({ alt: (af() ? 'Figuur by vraag ' : 'Figure for question ') + num + (label ? ' ' + String(label).replace(/\W/g, '') : ''), cap: f.scale ? undefined : af() ? 'Nie volgens skaal geteken nie' : 'Not drawn to scale' }, f);
  return `<div class="mf-fig wb-fig" data-fig="${JSON.stringify(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"></div>`;
};
/* On paper every line and letter is black. */
const st = document.createElement('style');
st.textContent = '.wb-fig{margin:6px 0 14px 32px;text-align:left;width:fit-content;max-width:calc(100% - 32px)}.wb-fig .mf-cap{text-align:center}@media screen and (min-width:900px){.wb-fig{zoom:1.3}.wb-fig .mf-cap{font-size:10.5px}}@media print{.wb-fig{break-inside:avoid;break-before:avoid;break-after:avoid;margin:2mm 0 3mm 32px}.wb-fig .mf :is(line,path,polyline,polygon,circle):not([class*=mf-arrowhead]):not(.mf-dot):not(.mf-grid){stroke:#000!important}.wb-fig .mf :is(text,.mf-dot,.mf-arrowhead){fill:#000!important}.wb-fig .mf-grid{stroke:#bbb!important}.wb-fig .mf-fl{fill:none!important}.wb-fig .mf-bar{fill:#bbb!important;stroke:#000!important}.wb-fig .mf-bar3{fill:#fff!important;stroke:#000!important}.wb-fig .mf-cap{color:#333!important}}';
document.head.append(st);
})();
