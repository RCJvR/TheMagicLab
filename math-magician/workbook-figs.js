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

window.WBFigs = { add: (ch, list) => { all[ch] = Object.assign(all[ch] || {}, list); }, all, rays, cross, parallel };
window.wbFig = (ch, num, label) => {
  const f = (all[ch] || {})[key(num, label)]; if (!f) return '';
  const s = Object.assign({ alt: (af() ? 'Figuur by vraag ' : 'Figure for question ') + num + (label ? ' ' + String(label).replace(/\W/g, '') : ''), cap: f.scale ? undefined : af() ? 'Nie volgens skaal geteken nie' : 'Not drawn to scale' }, f);
  return `<div class="mf-fig wb-fig" data-fig="${JSON.stringify(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"></div>`;
};
/* On paper every line and letter is black. */
const st = document.createElement('style');
st.textContent = '.wb-fig{margin:6px 0 14px 32px;text-align:left;width:fit-content;max-width:calc(100% - 32px)}.wb-fig .mf-cap{text-align:center}@media screen and (min-width:900px){.wb-fig{zoom:1.3}.wb-fig .mf-cap{font-size:10.5px}}@media print{.wb-fig{break-inside:avoid;break-before:avoid;break-after:avoid;margin:2mm 0 3mm 32px}.wb-fig .mf :is(line,path,polyline,polygon,circle):not([class*=mf-arrowhead]):not(.mf-dot):not(.mf-grid){stroke:#000!important}.wb-fig .mf :is(text,.mf-dot,.mf-arrowhead){fill:#000!important}.wb-fig .mf-cap{color:#333!important}}';
document.head.append(st);
})();
