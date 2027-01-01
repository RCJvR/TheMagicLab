/* The Magic Lab — the working exhibits in the Technology rooms (Tech Tower, Grades 7 to 9). See exhibits-7.js for the form. */
(function () {
'use strict';
const { c, p, l, t, st, step, num, big, mix, INK, CREAM, SUN, RED, BLUE, GREEN, WOOD } = MLRooms.kit, E = MLRooms.exhibits, F = v => v.toFixed(1), TAU = Math.PI * 2;
const PULL = '#4db4f2', PUSH = '#f0664c', STEEL = '#aab6c4';
const r = (x, y, w, h, f, o = '') => `<rect x="${F(x)}" y="${F(y)}" width="${F(w)}" height="${F(h)}" fill="${f}" ${o}/>`;
const poly = (a, f, s, w) => p('M' + a.map(q => F(q[0]) + ' ' + F(q[1])).join('L') + 'Z', f, s, w);
const arrow = (x, y, X, Y, w, s) => { const a = Math.atan2(Y - y, X - x), k = w * 2.1, q = d => F(X - Math.cos(a) * k + Math.cos(a + d) * k * .85) + ' ' + F(Y - Math.sin(a) * k + Math.sin(a + d) * k * .85); return l(x, y, X - Math.cos(a) * k * .8, Y - Math.sin(a) * k * .8, w, s) + `<path d="M${F(X)} ${F(Y)}L${q(1.9)}L${q(-1.9)}Z" fill="${s}"/>`; };
/* A gear with n teeth on a pitch circle R, one tooth pointing along the angle a. */
function gear(x, y, R, n, a, f, dot) {
  const h = Math.PI * R / n * .62, q = [], at = (k, d) => q.push([x + Math.cos(k) * d, y + Math.sin(k) * d]);
  for (let i = 0; i < n; i++) { const k = a + i / n * TAU, u = TAU / n; at(k - u * .29, R - h); at(k - u * .14, R + h * .8); at(k + u * .14, R + h * .8); at(k + u * .29, R - h); }
  return poly(q, f) + c(x, y, R * .2, INK) + (dot ? c(x + Math.cos(a) * R * .6, y + Math.sin(a) * R * .6, Math.max(6, R * .1), CREAM) : '');
}
const lamp = (x, y, k, R = 24) => (k ? c(x, y, R * (1.25 + k * .5), `rgba(255,220,110,${(k * .4).toFixed(2)})`) : '') + c(x, y, R, mix('#4a4d57', '#fff0a0', k), CREAM, 4) + p(`M${x - R * .7} ${y - R * .7}L${x + R * .7} ${y + R * .7}M${x + R * .7} ${y - R * .7}L${x - R * .7} ${y + R * .7}`, 'none', k > .3 ? '#8a5a08' : CREAM, 4);
/* A switch in a horizontal wire: a gap of 48 between two contacts. */
const sw = (x, y, on, n) => p(`M${x} ${y}L${x + (on ? 48 : 42)} ${y - (on ? 0 : 24)}`, 'none', on ? SUN : CREAM, 6) + c(x, y, 6, CREAM) + c(x + 48, y, 6, CREAM) + (n ? t(x + 24, y + 32, n, 24, on ? SUN : CREAM) : '');

/* ── Grade 7 ── */
E['design/design-process'] = { bg: '#4a2f42', on: 'magnifying-glass paper tape-measure paint wooden-chair', at(v) {
  const i = step(v, 5), book = (x, y, w, h, f, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a})">${r(-w / 2, -h, w, h, f, 'rx="2"')}${r(-w / 2 + 3, -h + 5, w - 6, 3, CREAM)}</g>`, shelf = (s, w, f) => p('M100 214V96M240 214V96M100 154H240M100 212H240', f, s, w);
  const pile = [book(84, 236, 66, 15, RED, 8), book(140, 238, 70, 16, BLUE, -14), book(206, 238, 64, 15, GREEN, 5), book(256, 236, 60, 14, SUN, -24), book(168, 220, 66, 15, '#b06ad0', 12)].join(''), row = [RED, BLUE, GREEN, SUN].map((f, k) => r(112 + k * 24, 108, 19, 44, f, 'rx="2"')).join('') + [BLUE, '#b06ad0', RED].map((f, k) => r(124 + k * 26, 164, 20, 46, f, 'rx="2"')).join('');
  const art = [pile + st('magnifying-glass', 120, 70, 120), r(56, 60, 228, 180, CREAM, 'rx="4"') + p('M100 214V96M240 214V96M100 154H240M100 212H240', 'none', INK, 4) + p('M78 214V96M70 96H86M70 214H86M100 76H240M100 68V84M240 68V84', 'none', '#7a8794', 2) + t(170, 72, '600', 17, INK), r(20, 236, 300, 10, '#7a5a34') + shelf(WOOD, 13, 'none') + st('tape-measure', 252, 176, 60), r(20, 236, 300, 10, '#7a5a34') + shelf(WOOD, 13, 'none') + row + arrow(170, 40, 170, 88, 12, SUN), r(20, 236, 300, 10, '#7a5a34') + shelf('#2f8f83', 15, 'none') + row + p('M284 82l12 13l26 -32', 'none', '#8fe08a', 9)][i];
  return [art + t(170, 34, i + 1 + ' / 5', 26, SUN) + (i === 3 ? '' : ''),
    ['Investigate: the books lie on the floor. Who uses them, and how many are there?', 'Design: sketch a shelf, choose its size and choose the material.', 'Make: measure, cut and join the wood according to the plan.', 'Evaluate: load the shelf with books. Does it stay up?', 'Communicate: the shelf is finished. Show it and explain how you solved the problem.'][i],
    ['Ondersoek: die boeke lê op die vloer. Wie gebruik hulle, en hoeveel is daar?', 'Ontwerp: skets ’n rak, kies die grootte en kies die materiaal.', 'Maak: meet, sny en las die hout volgens die plan.', 'Evalueer: laai die rak vol boeke. Bly dit staan?', 'Kommunikeer: die rak is klaar. Wys dit en verduidelik hoe jy die probleem opgelos het.'][i]]; } };

E['design/drawing-ideas'] = { bg: '#28364a', on: 'paper protractor tape-measure solid-shapes paint', at(v) {
  const vx = 40 + v * 260, vy = 78, F = [[116, 146], [224, 146], [224, 246], [116, 246]], k = .44, B = F.map(q => [q[0] + (vx - q[0]) * k, q[1] + (vy - q[1]) * k]), R = vx > 224, L = vx < 116;
  return [l(10, vy, 330, vy, 2, '#5d7391') + F.map((q, i) => i === 3 && !L ? '' : i === 2 && !R ? '' : l(q[0], q[1], vx, vy, 1.6, '#9fb3cc')).join('') + poly([F[0], F[1], B[1], B[0]], '#ffd98a', CREAM, 3) + (R ? poly([F[1], F[2], B[2], B[1]], '#9a5f22', CREAM, 3) : '') + (L ? poly([F[0], F[3], B[3], B[0]], '#9a5f22', CREAM, 3) : '') + poly(F, '#d99a45', CREAM, 4) + p('M170 146V246M116 180H224', 'none', '#a86c25', 4) + c(vx, vy, 9, SUN) + c(vx, vy, 16, 'none', SUN, 3),
    R ? 'The vanishing point is on the right. You see the front, the top and the right side of the crate.' : L ? 'The vanishing point is on the left. You see the front, the top and the left side of the crate.' : 'The vanishing point is behind the crate. You see only the front and the top.',
    R ? 'Die verdwynpunt is regs. Jy sien die voorkant, die bokant en die regterkant van die krat.' : L ? 'Die verdwynpunt is links. Jy sien die voorkant, die bokant en die linkerkant van die krat.' : 'Die verdwynpunt is agter die krat. Jy sien net die voorkant en die bokant.']; } };

E['mechanical/levers'] = { bg: '#23403f', on: 'wheelbarrow spade balance-scale cutlery bicycle', at(v) {
  const q = 6 - step(v, 9) * .5, a = q / 10, ef = 60 * a / (1 - a), X = x => 30 + 28 * x, y = 188, fx = X(q), h = 20 + ef * .75, s = ef > 61 ? 0 : ef < 59 ? 2 : 1; // the beam is 10 parts long
  return [r(26, y - 7, 288, 14, WOOD, 'rx="4"') + poly([[fx, y + 8], [fx - 24, y + 56], [fx + 24, y + 56]], SUN) + l(16, y + 58, 324, y + 58, 4, '#6d8583') + r(24, y - 65, 58, 58, RED, 'rx="4"') + t(53, y - 28, '60 N', 21, CREAM) + arrow(300, y - 14 - h, 300, y - 11, 11, '#8fe08a') + t(286, Math.max(34, y - 28 - h), Math.round(ef) + ' N', 28, '#8fe08a') + t(170, 38, '× ' + num(60 / ef), 30, SUN),
    `The load is 60 N and you push with ${Math.round(ef)} N. ` + ['The fulcrum is far from the load, so you must push harder than the load.', 'The fulcrum is in the middle, so the two forces are equal.', `The fulcrum is close to the load. Your force becomes ${num(60 / ef)} times bigger.`][s],
    `Die las is 60 N en jy druk met ${Math.round(ef)} N. ` + ['Die draaipunt is ver van die las, dus moet jy harder druk as die las.', 'Die draaipunt is in die middel, dus is die twee kragte gelyk.', `Die draaipunt is naby die las. Jou krag word ${num(60 / ef)} keer groter.`][s]]; } };

E['mechanical/linkages'] = { bg: '#3d2f24', on: 'cutlery spring nail toy-car robot', at(v) {
  const a = (14 + v * 48) * Math.PI / 180, L = 100, w = L * Math.cos(a), h = L * Math.sin(a), n = 2, x = 170 - w / 2, y = 262, hh = n * h; let s = '';
  for (let i = 0; i < n; i++) { const Y = y - i * h; s += l(x, Y, x + w, Y - h, 11, STEEL) + l(x + w, Y, x, Y - h, 11, '#7f8fa1'); }
  for (let i = 0; i <= n; i++) s += c(x, y - i * h, 7, SUN) + c(x + w, y - i * h, 7, SUN) + (i < n ? c(170, y - i * h - h / 2, 7, SUN) : '');
  return [r(20, y + 6, 300, 12, '#6b5138') + s + r(112, y - hh - 20, 116, 12, WOOD, 'rx="3"') + st('toy-car', 138, y - hh - 78, 64) + arrow(x - 62, y - 8, x - 14, y - 8, 9, '#8fe08a') + arrow(x + w + 62, y - 8, x + w + 14, y - 8, 9, '#8fe08a') + l(300, y, 300, y - hh, 4, SUN),
    `One push at the bottom lifts the car. The arms stand at ${Math.round(14 + v * 48)}° and the platform is ${Math.round(hh)} mm high.`,
    `Een stoot onderaan lig die motor op. Die arms staan teen ${Math.round(14 + v * 48)}° en die platform is ${Math.round(hh)} mm hoog.`]; } };

E['mechanical/air-and-water-power'] = { bg: '#1f3a55', on: 'water measuring-jug truck tractor car', at(v) {
  const d = v * 80, D = d / 5, y = 236, x1 = 66, x2 = 236, W = '#4db4f2'; // the wide plunger has five times the area of the narrow one
  return [r(x1 - 15, 116 + d, 30, y - 116 - d, W) + r(x2 - 64, 190 - D, 128, y - 190 + D, W) + r(x1, y - 12, x2 - x1, 12, W) + p(`M${x1 - 17} 104V${y + 2}H${x2 + 66}V150M${x1 + 17} 104V${y - 14}H${x2 - 66}V150`, 'none', CREAM, 5) + r(x1 - 14, 108 + d, 28, 10, STEEL) + r(x1 - 5, 64 + d, 10, 46, STEEL) + r(x1 - 20, 58 + d, 40, 9, STEEL, 'rx="3"') + arrow(x1, 14 + d, x1, 54 + d, 9, '#8fe08a') + r(x2 - 62, 180 - D, 124, 12, STEEL) + st('car', x2 - 54, 86 - D, 108) + t(x1 + 24, 60 + d, '1 N', 26, '#8fe08a', 'start') + t(x2, 58, '5 N', 34, SUN) + t(x2, 282, '× 5', 24, SUN) + arrow(x2 + 74, 146, x2 + 74, 106, 12, SUN),
    d < 1 ? 'Water links a narrow plunger to a wide one. Push the narrow one down.' : `You pushed ${Math.round(d)} mm down and the car rose ${num(D)} mm. The force is five times as big, but the distance is five times as small.`,
    d < 1 ? 'Water koppel ’n smal suier aan ’n breë een. Druk die smal een af.' : `Jy het ${Math.round(d)} mm afgedruk en die motor het ${num(D)} mm gestyg. Die krag is vyf keer so groot, maar die afstand is vyf keer so klein.`]; } };

E['mechanical/jaws-of-life'] = { bg: '#4a2320', on: 'car truck alarm stopwatch water', at(v) {
  const a = .03 + v * .3, P = [[96, 128], [96, 172]], at = (d, k) => [96 + d * Math.cos(a), P[k][1] + (k ? 1 : -1) * d * Math.sin(a)], w = Math.round(v * 130); let s = r(2, 104, 100, 92, '#c9372a', 'rx="10"') + r(14, 118, 48, 22, '#8d1f16', 'rx="4"') + p('M4 214Q50 236 60 196', 'none', '#e8eef4', 9);
  const m = [at(64, 0), at(64, 1)]; s += r(m[0][0] - 13, m[0][1], 26, m[1][1] - m[0][1], '#4db4f2') + p(`M${F(m[0][0] - 15)} ${F(m[0][1])}V${F(m[1][1])}M${F(m[0][0] + 15)} ${F(m[0][1])}V${F(m[1][1])}`, 'none', CREAM, 4);
  [0, 1].forEach(k => { const b = at(140, k), e = at(200, k), z = k ? 1 : -1; s += l(96, P[k][1], b[0], b[1], 25, '#c4cdd8') + poly([[b[0], b[1] - 12], [b[0], b[1] + 12], [e[0], e[1] - z * 10], [e[0] + 6, e[1] - z * 16], [b[0] + 10, b[1] - z * 16]], '#8d99a8') + c(96, P[k][1], 9, SUN) + c(...m[k], 7, INK); });
  return [s + l(318, at(200, 0)[1] + 6, 318, at(200, 1)[1] - 6, 4, SUN) + t(170, 40, w * 5 + ' mm', 30, SUN),
    v < .05 ? 'The jaws are closed. Rescuers push the thin tips into the gap of a jammed car door.' : `The liquid pushes the arms apart. The tips are now ${w * 5} mm apart, and the door is forced open.`,
    v < .05 ? 'Die kake is toe. Redders druk die dun punte in die gleuf van ’n motordeur wat vassit.' : `Die vloeistof druk die arms uitmekaar. Die punte is nou ${w * 5} mm uitmekaar, en die deur word oopgedwing.`]; } };

E['structures/what-is-a-structure'] = { bg: '#2b3a55', on: 'house pylon boiled-egg glass-jar pram', at(v) {
  const i = step(v, 3), g = l(20, 250, 320, 250, 5, '#6b7c9c');
  const art = [p('M90 200A80 104 0 0 1 250 200A80 52 0 0 1 90 200Z', CREAM, INK, 5) + p('M114 176Q122 122 158 106', 'none', '#cdbf9f', 6),
    [[110, 250, 158, 84], [230, 250, 182, 84], [158, 84, 182, 84], [122, 208, 218, 208], [134, 166, 206, 166], [146, 124, 194, 124], [110, 250, 218, 208], [122, 208, 206, 166], [134, 166, 194, 124], [146, 124, 182, 84]].map(q => l(...q, 7, SUN)).join(''),
    poly([[84, 250], [140, 92], [200, 92], [256, 250]], '#8d97a6', INK, 5) + p('M124 140H216M106 194H234M170 92V140M146 140V194M196 140V194M170 194V250', 'none', '#6a7482', 4)][i];
  return [g + art + arrow(170, 26, 170, i === 0 ? 88 : 76, 12, RED),
    ['A shell structure, such as an egg or a tin, spreads the load over its curved skin.', 'A frame structure, such as a tower or a bicycle, carries the load along its members.', 'A solid structure, such as a dam wall, resists the load with its own mass.'][i],
    ['’n Dopstruktuur, soos ’n eier of ’n blik, versprei die las oor sy geboë vel.', '’n Raamstruktuur, soos ’n toring of ’n fiets, dra die las langs sy lede.', '’n Soliede struktuur, soos ’n damwal, weerstaan die las met sy eie massa.'][i]]; } };

E['structures/stiff-structures'] = { bg: '#3a2a4a', on: 'paper nail pylon bicycle tape-measure', at(v) {
  const F = Math.round(v * 10), d = F * 5.4, y = 236, sq = (x, s, k) => poly([[x, y], [x + s, y - 104], [x + 100 + s, y - 104], [x + 100, y]], 'none', k ? '#8fe08a' : SUN, 9) + (k ? l(x, y, x + 100 + s, y - 104, 9, '#8fe08a') : '') + [[x, y], [x + s, y - 104], [x + 100 + s, y - 104], [x + 100, y]].map(q => c(q[0], q[1], 8, CREAM)).join('');
  return [l(16, y + 12, 324, y + 12, 5, '#76638c') + sq(38, d, 0) + sq(214, 0, 1) + (F ? arrow(Math.max(4, 28 + d - F * 4 - 26), y - 104, 28 + d, y - 104, 9, RED) + arrow(204 - Math.min(40, F * 4) - 14, y - 128, 204, y - 112, 9, RED) : '') + t(170, 52, F * 2 + ' N', 32, CREAM),
    F ? `You push both frames with ${F * 2} N. The square folds over, but the frame with a diagonal keeps its shape.` : 'Two frames of the same material. One has a diagonal member. Push them!',
    F ? `Jy druk albei rame met ${F * 2} N. Die vierkant vou om, maar die raam met ’n diagonale lid hou sy vorm.` : 'Twee rame van dieselfde materiaal. Een het ’n diagonale lid. Druk hulle!']; } };

E['structures/towers-and-people'] = { bg: '#23443a', on: 'radio-dish house thorn-tree school sun', at(v) {
  const h = 10 + Math.round(v * 6) * 5, R = 40 + h * 3.1, H = [[-34, 6], [30, -22], [-62, -30], [58, 26], [10, 52], [-90, 22], [84, -40], [-20, -66], [-104, -46], [104, 44], [40, -78], [-60, 66], [132, -6], [-134, 4], [70, 78]], cx = 170, cy = 158, on = H.filter(q => Math.hypot(...q) < R).length;
  return [c(cx, cy, R, 'rgba(255,220,110,.16)', SUN, 3) + H.map(q => { const k = Math.hypot(...q) < R, x = cx + q[0], y = cy + q[1]; return poly([[x - 11, y + 9], [x - 11, y - 3], [x, y - 13], [x + 11, y - 3], [x + 11, y + 9]], k ? SUN : '#567468', INK, 2); }).join('') + poly([[cx - 9, cy + 12], [cx, cy - 26], [cx + 9, cy + 12]], 'none', CREAM, 5) + c(cx, cy - 28, 6, RED) + t(48, 288, h + ' m', 32, CREAM),
    `The tower is ${h} m high and gives a signal to ${on} of the 15 homes. ` + (h > 30 ? 'But more people can see it from far away.' : 'A higher tower would reach more homes.'),
    `Die toring is ${h} m hoog en gee sein aan ${on} van die 15 huise. ` + (h > 30 ? 'Maar meer mense kan dit van ver af sien.' : '’n Hoër toring sou meer huise bereik.')]; } };

E['structures/cell-phone-tower'] = { bg: '#26405c', on: 'paper tape-measure pylon radio-dish thorn-tree', at(v) {
  const n = 1 + step(v, 5), k = Math.min(n, 4), X = (s, i) => 170 + s * (62 - i * 12), Y = i => 262 - i * 48; let s = l(20, 266, 320, 266, 6, '#5d7391');
  for (let i = 0; i < k; i++) s += l(X(-1, i), Y(i), X(-1, i + 1), Y(i + 1), 9, CREAM) + l(X(1, i), Y(i), X(1, i + 1), Y(i + 1), 9, CREAM) + l(X(i % 2 ? 1 : -1, i), Y(i), X(i % 2 ? -1 : 1, i + 1), Y(i + 1), 6, '#8fe08a') + l(X(-1, i + 1), Y(i + 1), X(1, i + 1), Y(i + 1), 7, CREAM);
  if (n === 5) s += l(170, 70, 170, 40, 5, RED) + [0, 1, 2].map(i => poly([[170 - 34 - i * 18, 98 + i * 40], [170, 44 + i * 36], [170 + 34 + i * 18, 98 + i * 40]], 'rgba(63,143,90,.72)', '#2f6b45', 3)).join('');
  return [s + (n < 5 ? t(170, 40, n * 15 + ' cm', 28, SUN) : ''),
    n < 5 ? `Your paper tower has ${n} ${n === 1 ? 'storey' : 'storeys'} and is ${n * 15} cm tall. Every face gets a diagonal, so it stays stiff.` : 'The tower is finished and disguised as a pine tree, so that it blends in with its surroundings.',
    n < 5 ? `Jou papiertoring het ${n} ${n === 1 ? 'verdieping' : 'verdiepings'} en is ${n * 15} cm hoog. Elke kant kry ’n diagonale lid, dus bly dit styf.` : 'Die toring is klaar en as ’n denneboom vermom, sodat dit by sy omgewing inpas.']; } };

E['electrical/magnets'] = { bg: '#2a2f52', on: 'magnet paper-clip nail copper-wire coins', at(v) {
  const x = 60 + v * 200, y = 62, near = q => Math.abs(x + 10 - q) < 46, it = (n, q, m) => { const k = m && near(q); return st(n, (k ? x + 10 : q) - 30, k ? y + 66 : 206, 60); };
  const k = near(82) ? 1 : near(170) ? 2 : near(258) ? 3 : 0;
  return [r(20, 262, 300, 12, WOOD) + it('nail', 82, 1) + it('copper-wire', 170, 0) + it('paper-clip', 258, 1) + r(x - 10, y - 26, 40, 48, RED) + r(x - 10, y + 22, 40, 48, BLUE) + t(x + 10, y + 7, 'N', 26, CREAM) + t(x + 10, y + 55, 'S', 26, CREAM),
    ['Move the magnet over the three metals. Which ones jump up?', 'The steel nail jumps up: steel contains iron.', 'The copper wire does not move. Copper is a metal, but a magnet does not attract it.', 'The paper clip is made of steel, so it sticks.'][k],
    ['Skuif die magneet oor die drie metale. Watter een spring op?', 'Die staalspyker spring op: staal bevat yster.', 'Die koperdraad beweeg nie. Koper is ’n metaal, maar ’n magneet trek dit nie aan nie.', 'Die skuifspeld is van staal gemaak, dus kleef dit.'][k]]; } };

E['electrical/scrap-metal'] = { bg: '#3f3426', on: 'aluminium-can rusty-nail copper-wire oil-drum rubbish-bin', at(v) {
  const n = step(v, 7), I = [['rusty-nail', 0], ['aluminium-can', 1], ['oil-drum', 0], ['copper-wire', 1], ['nail', 0], ['aluminium-foil', 1]], P = [0, 0]; let s = r(24, 150, 130, 110, '#5a4a36', 'rx="6"') + r(186, 150, 130, 110, '#5a4a36', 'rx="6"') + st('magnet', 66, 92, 46);
  I.forEach((q, i) => { if (i < n) { const k = P[q[1]]++; s += st(q[0], (q[1] ? 190 : 28) + k % 2 * 58, 152 + Math.floor(k / 2) * 52, 58); } else s += st(q[0], 14 + (i - n) * 52, 20, 50); });
  return [s + t(251, 138, '✕', 34, RED),
    n === 0 ? 'A mixed pile is worth little. Sort it with a magnet.' : n < 6 ? `${n} of 6 pieces sorted. Iron and steel go left; aluminium and copper go right.` : 'Sorted! Left are the ferrous metals and right the non-ferrous metals. Now the scrap is worth more.',
    n === 0 ? '’n Gemengde hoop is min werd. Sorteer dit met ’n magneet.' : n < 6 ? `${n} van 6 stukke gesorteer. Yster en staal gaan links; aluminium en koper gaan regs.` : 'Gesorteer! Links is die ysterhoudende metale en regs die nie-ysterhoudende metale. Nou is die skroot meer werd.']; } };

E['electrical/circuits-and-electromagnets'] = { bg: '#1f3350', on: 'battery copper-wire nail paper-clip simple-circuit', at(v) {
  const n = step(v, 9) * 5, k = Math.round(n * .3); let s = r(158, 40, 24, 150, '#9aa3b0') + r(146, 30, 48, 14, '#b9c0ca', 'rx="4"') + p('M148 62H60V120M60 158V180H148', 'none', RED, 6) + r(40, 112, 40, 54, SUN, 'rx="5"') + r(51, 103, 18, 10, CREAM);
  for (let i = 0; i < n / 2.5; i++) { const y = 58 + 118 * (i + .5) / Math.max(1, n / 2.5); s += l(146, y + 3, 194, y - 3, 6, i % 2 ? '#d97a22' : '#f2a13a'); }
  for (let i = 0; i < k; i++) { const x = 170 + (i % 5 - 2) * 20, y = 206 + Math.floor(i / 5) * 30; s += p(`M${x - 6} ${y - 12}V${y + 10}a6 6 0 0 0 12 0V${y - 10}a4 4 0 0 0 -8 0V${y + 7}`, 'none', CREAM, 3); }
  return [s + t(258, 112, n, 44, '#f2a13a') + t(258, 200, k, 44, CREAM) + st('copper-wire', 292, 76, 42) + st('paper-clip', 292, 164, 42),
    n ? `${n} turns of wire around the nail pick up ${k} paper clips. More turns make the electromagnet stronger.` : 'There is no coil yet, so the nail is not a magnet. Wind the wire around it.',
    n ? `${n} windings om die spyker tel ${k} skuifspelde op. Meer windings maak die elektromagneet sterker.` : 'Daar is nog geen spoel nie, dus is die spyker nie ’n magneet nie. Draai die draad daarom.']; } };

E['mechanical/cranks-and-pulleys'] = { bg: '#234238', on: 'water bicycle sa-flag wheelbarrow cement-bag', at(v) {
  const a = v * TAU * 2, x = 116, y = 176, R = 24, by = 232 - v * 118, hx = x + 66 * Math.cos(a), hy = y - 66 * Math.sin(a);
  return [l(40, 268, 320, 268, 6, '#5d7d70') + poly([[x - 48, 264], [x, y], [x + 48, 264]], 'none', WOOD, 11) + l(x, y, 236, 48, 9, WOOD) + l(236, 48, 236, 40, 9, WOOD) + p(`M${x - 8} ${y - R + 2}L222 40`, 'none', CREAM, 4) + c(236, 52, 22, '#6f7c86', CREAM, 4) + c(236, 52, 5, SUN) + l(258, 52, 258, by, 4, CREAM) + poly([[236, by], [280, by], [274, by + 34], [242, by + 34]], BLUE, INK, 4) + c(x, y, R, '#8a5a2b', WOOD, 5) + l(x, y, hx, hy, 11, STEEL) + c(x, y, 7, SUN) + c(hx, hy, 11, SUN, INK, 3),
    `${num(v * 2)} turns of the crank: the bucket rises ${Math.round(v * 60)} cm. The crank makes your force bigger, and the pulley changes its direction.`,
    `${num(v * 2)} draaie van die kruk: die emmer styg ${Math.round(v * 60)} cm. Die kruk maak jou krag groter, en die katrol verander die rigting.`]; } };

E['electrical/electromagnet-crane'] = { bg: '#4a3524', on: 'magnet battery light-switch rusty-nail truck', at(v) {
  const i = step(v, 5), x = [236, 236, 236, 118, 118][i], y = [96, 176, 106, 106, 106][i], on = i > 0 && i < 4, held = on;
  return [l(16, 266, 324, 266, 6, '#8a6a48') + l(40, 262, 40, 50, 10, SUN) + l(40, 50, 306, 50, 10, SUN) + l(40, 110, 100, 50, 8, SUN) + r(78, 206, 84, 58, '#2f6d8f', 'rx="4"') + l(x, 52, x, y, 4, CREAM) + r(x - 13, y, 26, 40, '#9aa3b0') + [0, 1, 2, 3].map(k => l(x - 19, y + 8 + k * 8, x + 19, y + 5 + k * 8, 6, '#f2a13a')).join('') + st('nail', (held ? x : i === 4 ? 118 : 236) - 24, held ? y + 36 : i === 4 ? 210 : 216, 48) + st('copper-wire', 266, 212, 50) + lamp(306, 88, on ? 1 : 0, 15),
    ['The crane hangs above the scrap. The current is off.', 'Lower the magnet and switch it on. The lamp shines and the steel nail sticks.', 'Raise the magnet. The copper stays behind.', 'Swing the arm to the bin.', 'Switch off: the magnetism fades away and the nail drops into the bin.'][i],
    ['Die hyskraan hang bo die skroot. Die stroom is af.', 'Laat sak die magneet en skakel dit aan. Die lamp skyn en die staalspyker kleef.', 'Lig die magneet. Die koper bly agter.', 'Swaai die arm na die houer.', 'Skakel af: die magnetisme verdwyn en die spyker val in die houer.'][i]]; } };

E['processing/emergencies'] = { bg: '#2f3f4f', on: 'water baby adults child water-tap', at(v) {
  const n = 20 + step(v, 13) * 20, m = n / 20; let s = '';
  for (let i = 0; i < m; i++) { const x = 40 + i % 7 * 44, y = 52 + Math.floor(i / 7) * 62; s += c(x, y, 9, CREAM) + p(`M${x - 13} ${y + 30}a13 18 0 0 1 26 0Z`, CREAM); }
  return [s + t(82, 210, n, 40, CREAM) + p('M156 176C142 196 138 204 138 212A18 18 0 0 0 174 212C174 204 170 196 156 176Z', PULL) + t(156, 262, big(n * 15) + ' l', 28, PULL) + r(236, 180, 44, 56, WOOD, 'rx="4"') + r(246, 192, 24, 44, '#6b4520') + t(258, 264, m, 30, SUN),
    `${n} people need ${big(n * 15)} litres of water every day and ${m} ${m === 1 ? 'toilet' : 'toilets'}. (Each figure stands for 20 people.)`,
    `${n} mense het elke dag ${big(n * 15)} liter water en ${m} ${m === 1 ? 'toilet' : 'toilette'} nodig. (Elke figuur staan vir 20 mense.)`]; } };

E['processing/emergency-food'] = { bg: '#4a3a1f', on: 'beans mealie rice cooking-oil cooking-pot', at(v) {
  const n = 10 + step(v, 10) * 10, k = [['mealie', .43], ['beans', .08], ['cooking-oil', .035]];
  return [t(170, 48, '× ' + n, 40, SUN) + k.map((q, i) => { const x = 66 + i * 104, kg = q[1] * n, h = Math.min(112, kg * 2.6); return r(x - 34, 206 - h, 68, h, [SUN, '#c2703d', '#fde68a'][i], 'rx="4"') + st(q[0], x - 30, 206, 60) + t(x, 198 - h, num(kg) + ' kg', 22, CREAM); }).join('') + l(20, 206, 320, 206, 4, '#8a6f3f'),
    `Food for ${n} people for one day: ${num(.43 * n)} kg maize meal, ${num(.08 * n)} kg beans and ${num(.035 * n)} kg oil.`,
    `Kos vir ${n} mense vir een dag: ${num(.43 * n)} kg mieliemeel, ${num(.08 * n)} kg bone en ${num(.035 * n)} kg olie.`]; } };

E['processing/protective-textiles'] = { bg: '#3c2430', on: 'cotton-tshirt wool-jersey fire water cotton-plant', at(v) {
  const i = step(v, 4), f = ['#e8edf3', '#d6b98c', '#7dc7ee', '#c2a05c'][i], h = [54, 118, 92, 150][i], y = 50 + h, fl = (x, k) => p(`M${x} ${y + 12}C${x - 20 * k} ${y} ${x - 10 * k} ${y - 26 * k} ${x} ${y - 46 * k}C${x + 10 * k} ${y - 26 * k} ${x + 20 * k} ${y} ${x} ${y + 12}Z`, '#ff9d3c') + p(`M${x} ${y + 10}C${x - 9 * k} ${y + 4} ${x - 5 * k} ${y - 10 * k} ${x} ${y - 20 * k}C${x + 5 * k} ${y - 10 * k} ${x + 9 * k} ${y + 4} ${x} ${y + 10}Z`, SUN);
  return [l(90, 44, 250, 44, 10, STEEL) + r(134, 48, 72, h, f) + r(134, y - 12, 72, 12, '#231a17') + [fl(154, 1.3) + fl(186, 1.5), '', [150, 172, 192].map((x, k) => c(x, y + 22 + k * 24, 7, '#7dc7ee')).join('') + fl(170, .8), ''][i] + r(94, 262, 152, 16, '#b5813f', 'rx="4"') + (i === 0 ? p('M118 262Q170 238 222 262Z', '#a4a9b1') : i === 1 ? c(150, 256, 6, '#231a17') + c(180, 256, 8, '#231a17') : ''),
    ['Cotton burns like paper until only soft ash is left.', 'Wool goes out by itself. It leaves crumbly black ash.', 'Polyester melts, and the hot drops stick to skin.', 'Aramid turns black but does not burn on. Firefighters wear it.'][i],
    ['Katoen brand soos papier totdat net sagte as oorbly.', 'Wol gaan vanself dood. Dit laat bros swart as agter.', 'Poliëster smelt, en die warm druppels kleef aan vel.', 'Aramied word swart maar brand nie verder nie. Brandweerlede dra dit.'][i]]; } };

E['processing/homes-from-what-is-near'] = { bg: '#33506b', on: 'reeds grass clay thorn-tree woven-nest', at(v) {
  const h = Math.round(v * 24), wave = k => Math.cos((h - k) / 24 * TAU), sun = h > 6 && h < 18 ? Math.sin((h - 6) / 12 * Math.PI) : 0, A = Math.round(25 + 8 * wave(15) + 9 * sun), B = Math.round(25 + 2.4 * wave(20) + .5 * sun), th = (x, T, f) => r(x - 8, 60, 16, 84, CREAM, 'rx="8"') + r(x - 4, 140 - (T - 10) * 2.2, 8, (T - 10) * 2.2 + 8, f) + c(x, 150, 13, f, CREAM, 3) + t(x, 48, T + ' °C', 24, f === RED ? '#ffb4a2' : '#bfe6a8');
  return [r(0, 0, 340, 300, `rgba(${sun ? '255,205,110' : '8,12,40'},${sun ? (sun * .22).toFixed(2) : '.4'})`) + (sun ? c(30 + (h - 6) / 12 * 280, 40 - sun * 14, 15, SUN) : c(114, 34, 12, CREAM)) + r(0, 244, 340, 56, '#5a6b3a') + r(42, 176, 92, 70, '#9fb0c0') + Array.from({ length: 10 }, (_, i) => l(48 + i * 9, 178, 48 + i * 9, 244, 2, '#6d7e90')).join('') + poly([[34, 178], [40, 162], [142, 170], [138, 182]], '#a3572f', INK, 3) + r(76, 206, 24, 40, INK) + r(208, 194, 92, 52, '#b5744a') + poly([[194, 200], [254, 142], [314, 200]], '#d6a94f', '#a8792f', 4) + r(242, 210, 24, 36, INK) + `<g transform="translate(0 4)">${th(44, A, RED) + th(186, B, '#63b04f')}</g>` + t(170, 286, String(h % 24).padStart(2, '0') + ':00', 28, CREAM),
    `At ${String(h % 24).padStart(2, '0')}:00 it is ${A} °C in the iron house and ${B} °C in the house of clay and thatch.`,
    `Om ${String(h % 24).padStart(2, '0')}:00 is dit ${A} °C in die sinkhuis en ${B} °C in die huis van klei en dekgras.`]; } };

E['processing/emergency-shelter'] = { bg: '#24463f', on: 'adults child water torch wind', at(v) {
  const i = step(v, 5), g = r(0, 236, 340, 64, '#3d5a36'), F = [[88, 240], [150, 112], [212, 240]], d = [92, -26], B = F.map(q => [q[0] + d[0], q[1] + d[1]]), pole = l(150, 238, 150, 112, 8, WOOD) + l(242, 212, 242, 86, 8, WOOD) + l(150, 112, 242, 86, 8, WOOD);
  const cloth = poly([F[1], B[1], B[2], F[2]], '#e3d6b2', INK, 4) + poly(F, '#c9b78f', INK, 4) + poly([[134, 240], [150, 150], [166, 240]], INK), rope = l(150, 112, 44, 252, 3, CREAM) + l(242, 86, 322, 226, 3, CREAM) + l(38, 246, 50, 260, 7, STEEL) + l(316, 232, 328, 218, 7, STEEL);
  return [(i === 4 ? Array.from({ length: 22 }, (_, k) => l(k * 47 % 340, k * 61 % 200, k * 47 % 340 - 7, k * 61 % 200 + 16, 3, PULL)).join('') : '') + g + (i === 0 ? r(120, 206, 110, 34, '#c9b78f', 'rx="12"') + l(148, 206, 148, 240, 5, INK) + l(202, 206, 202, 240, 5, INK) : i === 1 ? poly([[80, 244], [212, 244], [304, 216], [180, 216]], '#7c5a36') + pole : poly([[80, 244], [212, 244], [304, 216], [180, 216]], '#7c5a36') + pole + cloth + (i > 2 ? rope : '')) + (i === 4 ? st('adults', 20, 170, 74) : ''),
    ['The shelter is folded into one bag that two people can carry.', 'Spread the groundsheet and put up the poles.', 'Stretch the waterproof canvas over the ridge.', 'Tie the guy ropes to the pegs, so that the wind cannot blow it over.', 'It rains, and the family stays dry.'][i],
    ['Die skuiling is opgevou in een sak wat twee mense kan dra.', 'Sprei die grondseil oop en rig die pale op.', 'Span die waterdigte seildoek oor die nok.', 'Bind die ankertoue aan die penne vas, sodat die wind dit nie kan omwaai nie.', 'Dit reën, en die gesin bly droog.'][i]]; } };

/* ── Grade 8 ── */
E['structures/frame-structures-and-forces'] = { bg: '#22364a', on: 'pylon bicycle house spade wooden-chair', at(v) {
  // King post truss with the roof load on the middle of each rafter: every force follows from the load and the slope.
  const L = Math.round(v * 10) * 2, a = 134, h = 96, s = h / Math.hypot(a, h), P = L / 2, rl = P / s, ru = rl / 2, tie = P / (h / a), X = 170, y = 214, w = f => 9 + f * .75;
  const lab = (x, Y, f, col) => L ? t(x, Y, num(f) , 19, col) : '';
  return [r(20, 226, 30, 60, '#8d7a66') + r(290, 226, 30, 60, '#8d7a66') +
    l(X - a, y, X + a, y, w(tie), L ? PULL : STEEL) + l(X, y, X, y - h, w(P), L ? PULL : STEEL) + [-1, 1].map(k => l(X + k * a, y, X + k * a / 2, y - h / 2, w(rl), L ? PUSH : STEEL) + l(X + k * a / 2, y - h / 2, X, y - h, w(ru), L ? PUSH : STEEL) + l(X, y, X + k * a / 2, y - h / 2, w(ru), L ? PUSH : STEEL) + (L ? arrow(X + k * a / 2, 46 - L * .4 + 24, X + k * a / 2, y - h / 2 - 16, 6 + L * .3, SUN) : '') + c(X + k * a, y, 9, CREAM) + c(X + k * a / 2, y - h / 2, 8, CREAM)).join('') + c(X, y, 9, CREAM) + c(X, y - h, 9, CREAM) +
    t(X, 40, L + ' kN', 30, SUN) + lab(X, y + 32, tie, PULL),
    L ? `The roof carries ${L} kN. The red members are pushed, so they are in compression. The blue ones are pulled, so they are in tension: ${num(tie)} kN in the tie beam.` : 'A king post truss with no load on the roof. Add a load and see which members are pushed and which are pulled.',
    L ? `Die dak dra ${L} kN. Die rooi dele word gedruk en is dus onder druk (kompressie). Die bloues word getrek en is onder spanning: ${num(tie)} kN in die bindbalk.` : '’n Koningstylkap sonder ’n las op die dak. Voeg ’n las by en kyk watter dele gedruk en watter getrek word.']; } };

E['mechanical/simple-machines-and-gears'] = { bg: '#3a2c22', on: 'bicycle toy-car wind-up-robot motorbike tape-measure', at(v) {
  const n = Math.round(v * 16) / 4, a = v * 4 * TAU; // 10 teeth drive 20 teeth
  return [gear(222, 150, 90, 20, Math.PI + Math.PI / 20 - a / 2, SUN, 1) + gear(87, 150, 45, 10, a, RED, 1) + p('M52 84A74 74 0 0 1 118 82', 'none', CREAM, 6) + p('M116 70L132 90L108 92Z', CREAM) + p('M166 42A122 122 0 0 1 274 40', 'none', CREAM, 6) + p('M170 28L152 50L176 54Z', CREAM) + t(87, 236, num(n, 2), 32, RED) + t(222, 288, num(n / 2, 3), 32, SUN),
    n ? `The small driver has made ${num(n, 2)} turns. The large gear has twice the teeth, so it made ${num(n / 2, 3)}, the other way round: slower, but stronger.` : 'A small driver with 10 teeth meets a large gear with 20. Turn the driver.',
    n ? `Die klein dryfrat het ${num(n, 2)} draaie gemaak. Die groot rat het twee keer soveel tande, dus het dit ${num(n / 2, 3)} gemaak, in die ander rigting: stadiger, maar sterker.` : '’n Klein dryfrat met 10 tande ontmoet ’n groot rat met 20. Draai die dryfrat.']; } };

E['mechanical/mechanical-advantage-calculations'] = { bg: '#234238', on: 'wheelbarrow balance-scale spade bicycle cutlery', at(v) {
  const M = 1 + step(v, 8) / 2, ea = 300 * M, e = 600 / M, fx = 92, x = fx + 48 * M, y = 196;
  return [p(`M${fx} ${y + 8}L${fx - 34} 282H${fx + 34}Z`, RED) + r(20, 282, 300, 8, '#8fa79b') + r(18, y - 6, 306, 13, WOOD, 'rx="4"') + r(18, y - 62, 52, 56, '#5e6b7a', 'rx="4"') + t(44, y - 76, '600 N', 23, CREAM) + arrow(x, y - 30 - e * .17, x, y - 10, 11, SUN) + t(Math.min(286, x + (M > 3.4 ? -8 : 10)), y - 42 - e * .17, Math.round(e) + ' N', 25, SUN) +
    p(`M44 ${y + 22}V${y + 34}H${fx - 3}V${y + 22}`, 'none', CREAM, 3) + p(`M${fx + 3} ${y + 22}V${y + 34}H${x}V${y + 22}`, 'none', SUN, 3) + t(Math.max(fx + 78, (fx + x) / 2 + 24), y + 62, big(ea) + ' mm', 23, SUN) + t(30, y + 62, '300', 23, CREAM),
    `Effort arm ${big(ea)} mm, load arm 300 mm: MA = ${big(ea)} ÷ 300 = ${num(M)}. An effort of ${Math.round(e)} N balances the load of 600 N.`, `Inspanningsarm ${big(ea)} mm, lasarm 300 mm: MV = ${big(ea)} ÷ 300 = ${num(M)}. ’n Inspanning van ${Math.round(e)} N balanseer die las van 600 N.`]; } };

E['processing/impact-of-technology'] = { bg: '#28405a', on: 'paper plastic-bottle rubbish-bin glass-jar cement-bag', at(v) {
  // The development of a box: four sides hinged on the base, the lid hinged on the back side. All fold through the same angle.
  const A = v * Math.PI / 2, C = Math.cos(A), S = Math.sin(A), s = 1, C2 = Math.cos(2 * A), S2 = Math.sin(2 * A);
  const Q = [[[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]], [[0, 0, 0], [1, 0, 0], [1, -C, S], [0, -C, S]], [[1, 0, 0], [1, 1, 0], [1 + C, 1, S], [1 + C, 0, S]], [[0, 0, 0], [0, 1, 0], [-C, 1, S], [-C, 0, S]], [[0, 1, 0], [1, 1, 0], [1, 1 + C, S], [0, 1 + C, S]], [[0, 1 + C, S], [1, 1 + C, S], [1, 1 + C + C2, S + S2], [0, 1 + C + C2, S + S2]]];
  const z = 62 + v * 48, cx = .5, cy = .5 + (1 - v) * .5, G = q => { const x = q[0] - cx, y = q[1] - cy; return [170 + (x * .94 + y * .34) * z, 172 + v * 34 + (x * .2 - y * .62) * z - q[2] * z * .78]; }, far = f => f.reduce((m, q) => m + q[1] * .9 - q[0] * .3 - q[2] * .8, 0);
  const col = ['#b98a4e', '#d9a765', '#c4934f', '#c4934f', '#b98a4e', '#e6bb7c'];
  return [Q.map((f, i) => [far(f) + (i === 5 ? -9 * v : 0) + (i === 0 ? 9 * v : 0), poly(f.map(G), col[i], '#6d4a20', 3)]).sort((a, b) => b[0] - a[0]).map(x => x[1]).join(''),
    v < .08 ? 'The development of a box: one flat piece of cardboard, drawn and cut before it is folded. The cardboard is made from used paper.' : v < .92 ? 'Fold along the lines. Every side must meet its neighbour exactly, so the development has to be drawn accurately.' : 'The finished box protects a product. Afterwards it can be pulped and made into new packaging.',
    v < .08 ? 'Die ontvouing van ’n boks: een plat stuk karton, geteken en gesny voordat dit gevou word. Die karton is van gebruikte papier gemaak.' : v < .92 ? 'Vou op die lyne. Elke kant moet presies by die volgende pas, dus moet die ontvouing akkuraat geteken word.' : 'Die klaar boks beskerm ’n produk. Daarna kan dit verpulp en in nuwe verpakking verander word.']; } };

E['electrical/circuits-and-cells'] = { bg: '#1f2b4d', on: 'battery bulb light-switch bell copper-wire', at(v) {
  const i = step(v, 3), k = [0, 1, .04][i], W = i === 2 ? PUSH : i ? SUN : CREAM;
  return [p('M226 84H284V126M284 180V226H226', 'none', i === 1 ? SUN : CREAM, 6) + p('M146 226H56V84H116M164 84H226M226 226H164', 'none', W, 6) + sw(116, 84, i > 0) + r(140, 206, 7, 40, CREAM) + r(159, 192, 7, 68, CREAM) + t(188, 262, '+', 28, CREAM) + t(122, 262, '−', 28, CREAM) + (i === 2 ? p('M226 84V226', 'none', PUSH, 11) + c(226, 84, 8, CREAM) + c(226, 226, 8, CREAM) + p('M262 38L244 62H256L246 80L274 54H261L270 38Z', SUN) : '') + lamp(284, 153, k, 27),
    ['The switch is open. The loop is broken, so no current flows and the lamp is off.', 'The switch is closed. Current flows in one unbroken loop through the lamp and back to the cell.', 'A stray wire bypasses the lamp: a short circuit. The lamp goes dark, the wires overheat and the cell drains fast.'][i],
    ['Die skakelaar is oop. Die lus is gebreek, dus vloei daar geen stroom nie en die lamp is af.', 'Die skakelaar is toe. Stroom vloei in een ononderbroke lus deur die lamp en terug na die sel.', '’n Los draad omseil die lamp: ’n kortsluiting. Die lamp gaan dood, die drade raak te warm en die sel loop vinnig pap.'][i]]; } };

E['electrical/generating-electricity-and-logic-gates'] = { bg: '#33244f', on: 'battery wind power-station pole-transformer alarm', at(v) {
  const i = step(v, 4), a = i > 1, b = i % 2 === 1, N = a && b, O = a || b, W = k => k ? SUN : CREAM, cell = y => r(18, y - 12, 6, 24, CREAM) + r(30, y - 22, 6, 44, CREAM);
  return [t(300, 34, 'AND', 26, W(N)) + p('M36 72H84M132 72H168M216 72H276M300 96V122H8V72H18', 'none', W(N), 5) + cell(72) + sw(84, 72, a, 'A') + sw(168, 72, b, 'B') + lamp(300, 72, N ? 1 : 0, 23) + l(12, 144, 328, 144, 3, '#ffffff30') +
    t(300, 172, 'OR', 26, W(O)) + p('M36 218H100M206 218H276M300 242V286H8V218H18', 'none', W(O), 5) + p('M128 188H100V248H128M176 188H206V248H176', 'none', W(O), 5) + cell(218) + sw(128, 188, a) + sw(128, 248, b) + t(118, 178, 'A', 22, W(a)) + t(118, 276, 'B', 22, W(b)) + lamp(300, 218, O ? 1 : 0, 23),
    `A is ${a ? 'on' : 'off'} and B is ${b ? 'on' : 'off'}. ` + (N ? 'Both lamps light up.' : O ? 'In parallel (OR) one switch is enough. In series (AND) the lamp needs both.' : 'Neither lamp lights up.'),
    `A is ${a ? 'aan' : 'af'} en B is ${b ? 'aan' : 'af'}. ` + (N ? 'Albei lampe brand.' : O ? 'In parallel (OR) is een skakelaar genoeg. In serie (AND) het die lamp albei nodig.' : 'Nie een van die lampe brand nie.')]; } };

/* ── Grade 9 ── */
E['structures/orthographic-projection'] = { bg: '#f4eddc', on: 'solid-shapes protractor paper tape-measure magnifying-glass', at(v) {
  // A stepped block, 90 wide, 60 deep, 80 high. First angle: the top view under the front view, the view from the left on the right.
  const i = step(v, 3), hi = k => k === i ? SUN : '#fffaf0', G = (x, y, z) => [252 + (x - y) * .72, 292 - (x + y) * .42 - z * .8], f = (a, k) => poly(a.map(q => G(...q)), k === i ? SUN : ['#d8cdb4', '#efe6d2', '#c4b79a'][k], INK, 3);
  const out = (d, k) => p(d, hi(k), INK, 5), thin = (a, b, x, y) => l(a, b, x, y, 1.6, '#8a8471');
  return [thin(40, 130, 40, 186) + thin(85, 130, 85, 186) + thin(130, 130, 130, 186) + thin(130, 40, 196, 40) + thin(130, 80, 196, 80) + thin(130, 120, 196, 120) +
    out('M40 120V80H85V40H130V120Z', 0) + out('M40 190H130V250H40Z', 1) + l(85, 190, 85, 250, 5, INK) + out('M200 40H260V120H200Z', 2) + l(200, 80, 260, 80, 5, INK) +
    f([[0, 60, 0], [0, 0, 0], [0, 0, 40], [0, 60, 40]], 2) + f([[45, 60, 40], [45, 0, 40], [45, 0, 80], [45, 60, 80]], 2) + f([[0, 0, 40], [45, 0, 40], [45, 60, 40], [0, 60, 40]], 1) + f([[45, 0, 80], [90, 0, 80], [90, 60, 80], [45, 60, 80]], 1) + f([[0, 0, 0], [90, 0, 0], [90, 0, 80], [45, 0, 80], [45, 0, 40], [0, 0, 40]], 0),
    ['The front view: look straight at the front of the stepped block. Every line has its true length.', 'The top view: look straight down. In first-angle projection it goes directly under the front view.', 'The side view: look from the left. In first-angle projection it goes to the right of the front view, in line with it.'][i],
    ['Die vooraansig: kyk reguit na die voorkant van die trapblok. Elke lyn het sy ware lengte.', 'Die bo-aansig: kyk reguit van bo af. In eerstehoekprojeksie kom dit direk onder die vooraansig.', 'Die sy-aansig: kyk van links af. In eerstehoekprojeksie kom dit regs van die vooraansig, in lyn daarmee.'][i]]; } };

E['structures/forces-and-materials'] = { bg: '#3d2a3c', on: 'house wooden-chair cement-bag paint rusty-nail', at(v) {
  const k = Math.round(v * 10), d = k * 5.2, y = 136, q = (o) => `M34 ${y + o}Q170 ${F(y + o + d * 2)} 306 ${y + o}`;
  return [p(`M34 ${y + 44}L10 268H58Z`, STEEL) + p(`M306 ${y + 44}L282 268H330Z`, STEEL) + r(0, 268, 340, 32, '#2a1c29') + p(q(0) + `L306 ${y + 21}Q170 ${F(y + 21 + d * 2)} 34 ${y + 21}Z`, mix('#c98a4b', PUSH, k / 10)) + p(q(21).replace('M', 'M') + `L306 ${y + 42}Q170 ${F(y + 42 + d * 2)} 34 ${y + 42}Z`, mix('#c98a4b', PULL, k / 10)) + p(q(21), 'none', '#0004', 2) +
    Array.from({ length: Math.ceil(k / 2) }, (_, i) => r(136, y + d - 24 - i * 23, 68, 21, i % 2 ? '#7d8794' : '#929dab', 'rx="3"')).join('') + (k ? arrow(118, y + d + 10, 146, y + d + 10, 6, CREAM) + arrow(222, y + d + 10, 194, y + d + 10, 6, CREAM) + arrow(150, y + d + 33, 118, y + d + 33, 6, CREAM) + arrow(190, y + d + 33, 222, y + d + 33, 6, CREAM) : ''),
    k ? `${k * 10} kg on the beam. The top is squashed together (compression) and the bottom is stretched (tension). The middle does the least work.` : 'A beam with no load. Put weights on it and watch the top and the bottom.',
    k ? `${k * 10} kg op die balk. Die bokant word saamgedruk (druk) en die onderkant word gerek (spanning). Die middel doen die minste werk.` : '’n Balk sonder ’n las. Sit gewigte daarop en kyk na die bokant en die onderkant.']; } };

E['mechanical/hydraulics-and-pneumatics'] = { bg: '#1c3a4a', on: 'water tractor car measuring-jug cooking-oil', at(v) {
  const m = Math.round(v * 10) * 10, a = 110 + m * .9, b = 200 - m * .09, O = '#e0a13a'; // areas 2 and 20 cm²: ten times the force, a tenth of the distance
  return [p(`M46 ${a}H76V256H196V${b}H292V282H46Z`, O) + p('M42 70V286H296V120M80 70V252H192V120', 'none', '#dfe9ee', 7) + r(47, a - 14, 28, 15, '#5e6b7a') + r(57, a - 66, 8, 54, STEEL) + r(40, a - 74, 42, 10, STEEL, 'rx="4"') + r(197, b - 18, 94, 19, '#5e6b7a') + r(236, b - 44, 16, 28, STEEL) + r(200, b - 52, 88, 9, STEEL, 'rx="3"') + st('cement-bag', 200, b - 133, 88) + arrow(61, 8, 61, a - 80, 8, SUN) + t(126, 42, '50 N', 28, SUN) + t(136, 224, '500 N', 28, CREAM),
    m ? `Push the small piston down ${m} mm with 50 N. The big piston has ten times the area, so it rises ${m / 10} mm with 500 N.` : 'A small piston of 2 cm² and a big one of 20 cm², joined by oil. Push the small one down.',
    m ? `Druk die klein suier ${m} mm af met 50 N. Die groot suier se oppervlakte is tien keer groter, dus styg dit ${m / 10} mm met 500 N.` : '’n Klein suier van 2 cm² en ’n groot een van 20 cm², verbind deur olie. Druk die klein een af.']; } };

E['mechanical/pulleys-and-control-systems'] = { bg: '#2c3352', on: 'bicycle truck sa-flag balance-scale motorbike', at(v) {
  const n = step(v, 4) + 1, e = 400 / n, w = (n - 1) * 26, x0 = 128 - w / 2, up = Math.floor(n / 2), wheel = (x, y) => c(x, y, 15, STEEL, INK, 3) + c(x, y, 4, INK), rope = '#f2d9a0', fx = 270;
  const X = i => x0 + i * 26, top = 74, low = 168; // rope sections, from left to right; the last one goes up and over to the free end
  return [r(20, 14, 300, 16, WOOD) + r(X(0) - 14, 30, w + 28, 12, '#5e6b7a') + (n === 1 ? wheel(143, 60) + p('M128 60A15 15 0 0 1 158 60', 'none', rope, 5) + l(128, 60, 128, 196, 5, rope) + l(158, 60, fx, 190, 5, rope) :
    Array.from({ length: n }, (_, i) => l(X(i), 46, X(i), low, 5, rope)).join('') + Array.from({ length: up }, (_, i) => wheel(X(n - 2 * i - 1) - 13, low)).join('') + Array.from({ length: Math.ceil(n / 2) }, (_, i) => i ? wheel(X(n - 2 * i) - 13, 58) : wheel(X(n - 1) + 13, 58)).join('') + l(X(n - 1) + 27, 60, fx, 190, 5, rope) + r(x0 - 12, low + 14, w + 24, 10, '#5e6b7a') + l(128, low + 20, 128, 200, 5, STEEL)) +
    r(84, 200, 88, 70, '#8a4a2a', 'rx="4"') + t(128, 244, '400 N', 25, CREAM) + arrow(fx, 188, fx + 14, 206 + e * .12, 10, SUN) + t(272, 284, Math.round(e) + ' N', 28, SUN),
    n === 1 ? 'One rope section carries the whole 400 N. The fixed pulley only changes the direction of your pull: MA = 1.' : `${n} rope sections share the 400 N, so you pull with about ${Math.round(e)} N. To lift the load 1 m you must pull in ${n} m of rope.`,
    n === 1 ? 'Een tou-gedeelte dra die hele 400 N. Die vaste katrol verander net die rigting van jou trek: MV = 1.' : `${n} tou-gedeeltes deel die 400 N, dus trek jy met omtrent ${Math.round(e)} N. Om die las 1 m te lig, moet jy ${n} m tou intrek.`]; } };

E['mechanical/advanced-gear-systems'] = { bg: '#24403f', on: 'car guitar electric-gate motorbike wind-up-robot', at(v) {
  const n = Math.round(v * 40) / 4, k = v * 10, pit = TAU * 84 / 20, o = k % 1 * pit; // one turn of the worm moves the wheel by one tooth of its 20
  let th = ''; for (let i = -1; i < 8; i++) { const x = 78 + i * pit + o; th += p(`M${F(x - 5)} 206L${F(x + 5)} 262`, 'none', '#7c2f22', 9); }
  return [gear(170, 110, 84, 20, Math.PI / 2 + Math.PI / 20 - k / 20 * TAU, SUN, 1) + r(20, 226, 300, 16, STEEL) + `<clipPath id="tw"><rect x="70" y="202" width="200" height="64" rx="8"/></clipPath><g clip-path="url(#tw)">${r(70, 202, 200, 64, RED)}${th}</g>` + p('M34 208A28 28 0 0 1 34 260', 'none', CREAM, 6) + p('M20 260L42 246L44 270Z', CREAM) + t(170, 292, num(n, 2), 26, CREAM),
    n ? `The worm has made ${num(n, 2)} turns. The wheel moves on one tooth per turn, so it needs 20 turns to go round once: very slow, but very strong.` : 'A worm and a wheel with 20 teeth. Turn the worm and watch the wheel.',
    n ? `Die wurm het ${num(n, 2)} draaie gemaak. Die wiel skuif een tand per draai aan, dus vat dit 20 draaie om een keer om te gaan: baie stadig, maar baie sterk.` : '’n Wurm en ’n wiel met 20 tande. Draai die wurm en kyk na die wiel.']; } };

E['electrical/ohms-law-and-resistors'] = { bg: '#1d2f3f', on: 'battery bulb copper-wire simple-circuit torch', at(v) {
  const V = Math.round(v * 12) / 2, I = V / 20, x = 66 + V * 40, y = 262 - I * 420; // red, black, black, gold: 20 Ω
  return [l(20, 38, 320, 38, 6, STEEL) + r(96, 16, 148, 44, '#d9c39a', 'rx="16"') + [['#c8322b', 118], ['#17181c', 146], ['#17181c', 174], ['#caa23a', 214]].map(q => r(q[1], 16, 13, 44, q[0])).join('') + t(288, 26, '20 Ω', 25, CREAM) +
    p('M66 92V262H318', 'none', CREAM, 5) + t(66, 84, 'A', 21, CREAM) + t(326, 250, 'V', 21, CREAM, 'end') + [2, 4, 6].map(q => l(66 + q * 40, 258, 66 + q * 40, 268, 3, CREAM) + t(66 + q * 40, 288, q, 19, CREAM)).join('') + [.1, .2, .3].map(q => l(60, 262 - q * 420, 70, 262 - q * 420, 3, CREAM) + t(54, 269 - q * 420, num(q), 19, CREAM, 'end')).join('') +
    l(66, 262, x, y, 7, SUN) + (V ? l(x, y, x, 262, 2.5, '#fff8', '5 6') + l(66, y, x, y, 2.5, '#fff8', '5 6') : '') + c(x, y, 11, SUN, INK, 3),
    V ? `${num(V)} V across a 20 Ω resistor: I = V ÷ R = ${num(V)} ÷ 20 = ${num(I, 3)} A. The graph is a straight line from the origin.` : 'A 20 Ω resistor with no voltage across it, so no current flows. Turn up the voltage.',
    V ? `${num(V)} V oor ’n weerstand van 20 Ω: I = V ÷ R = ${num(V)} ÷ 20 = ${num(I, 3)} A. Die grafiek is ’n reguit lyn uit die oorsprong.` : '’n Weerstand van 20 Ω met geen spanning daaroor nie, dus vloei daar geen stroom nie. Draai die spanning op.']; } };

E['electrical/electronic-components-and-sensors'] = { bg: '#182238', on: 'sun thermometer bell street-light alarm', at(v) {
  const L = Math.round(v * 20) * 5, R = 10 - L * .098, on = R <= 3, k = L / 100;
  return [c(62, 62, 40, mix('#39415c', '#ffcb45', k)) + [0, 1, 2].map(i => l(100 + i * 5, 84 + i * 15, 132 + i * 3, 104 + i * 14, 6, `rgba(255,203,69,${(.1 + k * .9).toFixed(2)})`)).join('') + p('M168 104H214M168 184V246H262V212M262 160V104H238', 'none', on ? SUN : CREAM, 6) + r(212, 86, 7, 36, CREAM) + r(230, 74, 7, 60, CREAM) + c(168, 144, 40, mix('#8b8168', '#fff1c4', k), CREAM, 4) + p('M146 128H190Q198 136 190 144H146Q138 152 146 160H190', 'none', '#b3352a', 6) +
    p('M236 212A26 26 0 0 1 288 212Z', on ? SUN : '#5a6377', CREAM, 4) + l(262, 160, 262, 186, 6, on ? SUN : CREAM) + (on ? [0, 1].map(i => p(`M${298 + i * 13} ${184 - i * 6}Q${308 + i * 15} ${198} ${298 + i * 13} ${212 + i * 6}`, 'none', SUN, 5)).join('') : '') + t(62, 128, L + '%', 25, CREAM) + t(66, 214, num(R) + ' kΩ', 31, on ? SUN : CREAM),
    `Light at ${L}%: the LDR has a resistance of ${num(R)} kΩ. ` + (on ? 'That lets enough current through, so the buzzer sounds.' : 'The less light, the higher the resistance. Too little current flows to sound the buzzer.'),
    `Lig by ${L}%: die LDR se weerstand is ${num(R)} kΩ. ` + (on ? 'Dit laat genoeg stroom deur, dus lui die zoemer.' : 'Hoe minder lig, hoe hoër die weerstand. Te min stroom vloei om die zoemer te laat lui.')]; } };

E['processing/preserving-materials-and-plastics'] = { bg: '#33403a', on: 'rusty-nail paint biltong plastic-bottle mealie', at(v) {
  const m = Math.round(v * 12), k = m / 12, X = [18, 126, 234], N = ['#9aa5b1', '#3a7fc4', '#c9d3dc'];
  const spot = (x, y, n, s, f) => Array.from({ length: Math.round(n) }, (_, i) => { const a = i * 2.39996, d = Math.sqrt(i + .4) * s; return c(x + Math.cos(a) * d * .62, y + Math.sin(a) * d, 6 + i * 7 % 6, ['#a8501f', '#8a3d16', '#c26a2c'][i % 3]); }).join('');
  const cut = x => p(`M${x + 24} 122L${x + 62} 176`, 'none', '#5b6570', 8);
  return [X.map((x, i) => `<clipPath id="tp${i}"><rect x="${x}" y="70" width="88" height="158" rx="5"/></clipPath>` + r(x, 70, 88, 158, N[i], 'rx="5"') + c(x + 44, 84, 6, '#33403a')).join('') + (m ? `<g clip-path="url(#tp0)">${spot(62, 152, k * 74, 9.4)}</g>` : '') + cut(126) + `<g clip-path="url(#tp1)">${spot(170, 150, k * 15, 7)}</g>` + cut(234) + (m ? p('M250 112L304 186', 'none', `rgba(255,255,255,${(k * .55).toFixed(2)})`, 7) : '') +
    st('cloud', 26, 0, 66) + st('cloud', 236, 0, 66) + t(170, 46, m, 36, CREAM) + p('M46 244L62 262L78 244M154 244L170 262L186 244', 'none', '#e08a4a', 6) + p('M262 252L274 264L298 240', 'none', '#8fd28a', 7),
    m ? `After ${m} ${m > 1 ? 'months' : 'month'} outside: the bare steel rusts, and the painted one rusts where the paint is scratched. The zinc on the third corrodes in place of the steel.` : 'Three steel plates go outside: bare, painted and galvanised with zinc. The last two are scratched.',
    m ? `Ná ${m} ${m > 1 ? 'maande' : 'maand'} buite: die kaal staal roes, en die geverfde een roes waar die verf gekrap is. Die sink op die derde een korrodeer in die plek van die staal.` : 'Drie staalplate gaan buite toe: kaal, geverf en met sink gegalvaniseer. Die laaste twee is gekrap.']; } };

/* ── Grades 8 and 9: the projects, perspective drawing and everyday products ── */
E['structures/drawbridge'] = { bg: '#26405c', on: 'tape-measure paper copper-wire river paint', at(v) {
  // The deck turns around its hinge; the cable from the tower pays in as it rises.
  const g = Math.round(v * 14) * 5, a = g * Math.PI / 180, X = 96, Y = 214, D = 170, T = [X - 6, 70], e = [X + D * Math.cos(a), Y - D * Math.sin(a)], q = (u, n) => [X + u * Math.cos(a) - n * Math.sin(a), Y - u * Math.sin(a) - n * Math.cos(a)];
  const truss = Array.from({ length: 9 }, (_, i) => q(i * D / 8, i % 2 ? 24 : 0)), cable = Math.hypot(e[0] - T[0], e[1] - T[1]);
  return [r(0, 246, 340, 54, '#2f86c4') + r(0, 222, X + 2, 78, '#5d7a46') + r(X + D, 222, 100, 78, '#5d7a46') + l(X - 6, 222, T[0], T[1], 11, WOOD) + l(36, 222, T[0], T[1] + 12, 7, WOOD) + l(...T, 44, 204, 3, CREAM) + l(...T, ...e, 3, CREAM) + l(X, Y, ...e, 9, WOOD) + p('M' + truss.map(k => F(k[0]) + ' ' + F(k[1])).join('L'), 'none', WOOD, 5) + c(...T, 9, CREAM, INK) + c(X, Y, 7, CREAM) + c(44, 204, 11, CREAM, INK) + l(44, 204, 44 + 30 * Math.cos(v * 20), 204 + 30 * Math.sin(v * 20), 6, RED) + (g >= 60 ? p('M170 256h56l-12 20h-34Z', CREAM) + l(198, 256, 198, 176, 4, WOOD) + p('M202 180L232 246H202Z', CREAM) : '') + t(286, 54, g + '°', 32, SUN),
    g >= 60 ? `The deck stands at ${g}°. A boat with a tall mast can pass.` : g ? `The winch pulls in the cable and the deck rises to ${g}°. The triangles keep it stiff.` : 'The deck is down, and people can walk across. Turn the winch.',
    g >= 60 ? `Die brugdek staan teen ${g}°. ’n Boot met ’n hoë mas kan verbykom.` : g ? `Die wenas trek die kabel in en die brugdek styg tot ${g}°. Die driehoeke hou dit styf.` : 'Die brugdek is onder, en mense kan oorstap. Draai die wenas.']; } };

E['processing/less-harm'] = { bg: '#2b5a45', on: 'plastic-bottle rubbish-bin paper tree glass-jar', at(v) {
  const n = Math.round(v * 10), bad = 200 - n * 20; let s = ''; // ten stacks of 20 boxes a day; each stack changes to cardboard
  for (let i = 0; i < 10; i++) { const x = 24 + i % 5 * 60, y = 84 + Math.floor(i / 5) * 88, ok = i < n; s += [0, 1, 2].map(k => p(`M${x + 2} ${y + 50 - k * 18}h44l-5 14h-34Z`, ok ? '#c8985a' : '#f4f6f9', ok ? '#7a5426' : '#9aa3b0', 2)).join('') + (ok ? p(`M${x + 24} ${y + 8}q-14 -4 -12 -18q14 0 12 18q2 -16 15 -16q1 14 -15 16`, '#8fe08a') : ''); }
  return [s + t(170, 46, `${bad}`, 36, bad ? CREAM : '#8fe08a'),
    bad ? `The stall still throws away ${bad} polystyrene boxes a day. Each group stands for 20 boxes. Replace them with cardboard.` : 'No polystyrene at all. The cardboard boxes do the same job and can become compost.',
    bad ? `Die stalletjie gooi nog ${bad} polistireenhouers per dag weg. Elke groep staan vir 20 houers. Vervang hulle met karton.` : 'Geen polistireen nie. Die kartonhouers doen dieselfde werk en kan kompos word.']; } };

E['mechanical/mine-headgear'] = { bg: '#3b3a52', on: 'rock truck copper-wire adults gold-ring', at(v) {
  const d = Math.round(500 - v * 500), y = 262 - v * 130, y2 = 150 + v * 112;
  return [r(0, 128, 340, 172, '#6e5236') + r(80, 128, 84, 172, '#1f1a16') + l(86, 128, 108, 46, 8, STEEL) + l(158, 128, 136, 46, 8, STEEL) + l(136, 48, 226, 128, 9, STEEL) + l(93, 102, 151, 102, 4, STEEL) + l(100, 76, 144, 76, 4, STEEL) + r(246, 92, 70, 36, '#b7714f') + c(122, 42, 17, CREAM, INK) + l(122, 42, 122 + 13 * Math.cos(v * 30), 42 + 13 * Math.sin(v * 30), 4, INK) + l(107, 46, 107, y, 3, CREAM) + l(137, 46, 137, y2, 3, CREAM) + l(134, 32, 268, 102, 3, CREAM) + c(276, 110, 12, CREAM, INK) + r(90, y, 32, 34, SUN) + p(`M93 ${F(y + 31)}v-14q13 -12 26 0v14Z`, INK) + r(130, y2, 15, 36, '#8d99a8') + t(250, 214, d + ' m', 34, SUN),
    d ? `The ore is ${d} m below the surface. As the cage comes up, the counterweight goes down.` : 'The ore has reached the surface. The winder had to lift only the difference between the two masses.',
    d ? `Die erts is ${d} m onder die oppervlak. Terwyl die hyshok opkom, gaan die teengewig af.` : 'Die erts is by die oppervlak. Die wenas moes net die verskil tussen die twee massas lig.']; } };

E['electrical/panic-button'] = { bg: '#4a2638', on: 'alarm battery light-switch copper-wire torch', at(v) {
  const i = step(v, 4), A = i === 1 || i === 3, B = i > 1, on = i > 0, w = on ? SUN : CREAM, up = (x, k, n) => l(x, 196, x + (k ? 0 : 24), k ? 148 : 154, 6, k ? SUN : CREAM) + c(x, 196, 6, CREAM) + c(x, 148, 6, CREAM) + t(x - 24, 180, n, 26, k ? SUN : CREAM);
  return [p('M150 60H90V100M190 60H280V150M280 200V250H90V230M50 148V100H130V148M50 196V230H130V196', 'none', w, 5) + l(150, 38, 150, 82, 4, CREAM) + l(164, 48, 164, 72, 9, CREAM) + l(164, 60, 176, 60, 5, w) + l(176, 38, 176, 82, 4, CREAM) + l(190, 48, 190, 72, 9, CREAM) + up(50, A, 'A') + up(130, B, 'B') + p('M262 150H298V200H262Z', on ? RED : '#6b4a58', CREAM, 4) + (on ? p('M308 158q10 17 0 34M320 146q16 29 0 58M252 158q-10 17 0 34M240 146q-16 29 0 58', 'none', RED, 5) : '') + t(280, 184, '♪', 30, CREAM),
    ['Nobody presses a button, so the alarm is silent.', 'Button A is pressed. Current flows through the left branch, and the alarm sounds.', 'Button B is pressed. Current flows through the right branch, and the alarm sounds.', 'Both buttons are pressed. The alarm sounds. This is OR logic.'][i],
    ['Niemand druk ’n knoppie nie, so die alarm is stil.', 'Knoppie A word gedruk. Stroom vloei deur die linkertak, en die alarm lui.', 'Knoppie B word gedruk. Stroom vloei deur die regtertak, en die alarm lui.', 'Albei knoppies word gedruk. Die alarm lui. Dit is OR-logika.'][i]]; } };

E['structures/bridge-tender'] = { bg: '#27464f', on: 'river car cement-bag tape-measure adults', at(v) {
  const n = Math.round(v * 8), X = i => 50 + i * 30, y = 170; let s = r(0, 236, 340, 64, '#2f86c4') + p('M0 176H52L66 300H0ZM340 176H288L274 300H340Z', '#5d7a46');
  for (let i = 0; i < n; i++) s += l(X(i), y, X(i + 1), y, 8, STEEL) + l(X(i), i % 2 ? y - 46 : y, X(i + 1), i % 2 ? y : y - 46, 6, '#7fd0c8') + (i && i < 7 ? l(X(i), y - 46, X(i + 1), y - 46, 7, STEEL) : '');
  return [s + (n === 8 ? st('car', 138, 112, 64) : p(`M${X(n)} ${y - 60}V40H${X(n) + 30}`, 'none', SUN, 5)) + t(284, 44, n * 3 + ' m', 34, SUN),
    n === 8 ? 'The bridge spans 24 m, and people can reach the other side.' : `${n * 3} m of the 24 m are finished. Every new piece makes another triangle.`,
    n === 8 ? 'Die brug span oor 24 m, en mense kan die oorkant bereik.' : `${n * 3} m van die 24 m is klaar. Elke nuwe stuk maak nog ’n driehoek.`]; } };

E['mechanical/everyday-products'] = { bg: '#4b3a22', on: 'cutlery wooden-spoon aluminium-can bicycle tape-measure', at(v) {
  const mm = 100 + Math.round(v * 20) * 10, f = 12000 / mm, x = 56, y = 196, e = x + mm * .82, h = f * .95;
  return [`<circle cx="${x}" cy="${y}" r="30" fill="none" stroke="${STEEL}" stroke-width="15"/>` + poly([0, 1, 2, 3, 4, 5].map(i => [x + 22 * Math.cos(i * Math.PI / 3), y + 22 * Math.sin(i * Math.PI / 3)]), SUN, INK, 3) + r(x + 34, y - 10, e - x - 30, 20, STEEL, 'rx="8"') + arrow(e - 6, y - 24 - h, e - 6, y - 16, 12, RED) + t(Math.min(290, e - 6), y - 34 - h, Math.round(f) + ' N', 28, RED) + l(x, 246, e - 6, 246, 3, CREAM) + t((x + e) / 2, 276, mm + ' mm', 25, CREAM),
    `A spanner of ${mm} mm needs ${Math.round(f)} N for a turning effect of 12 N·m. ${mm < 160 ? 'Short, but hard work.' : mm > 240 ? 'Light work, if there is enough space.' : 'A good balance between force and space.'}`,
    `’n Sleutel van ${mm} mm het ${Math.round(f)} N nodig vir ’n draai-effek van 12 N·m. ${mm < 160 ? 'Kort, maar harde werk.' : mm > 240 ? 'Ligte werk, as daar genoeg ruimte is.' : '’n Goeie balans tussen krag en ruimte.'}`]; } };

E['design/perspective-drawing'] = { bg: '#39304f', on: 'paper paint wooden-chair solid-shapes protractor', at(v) {
  const i = step(v, 5), V = [292, 62], Q = [[50, 142], [166, 142], [166, 256], [50, 256]], B = Q.map(q => [q[0] + (V[0] - q[0]) * .42, q[1] + (V[1] - q[1]) * .42]), m = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], g = (a, b, d, e) => [.25, .5, .75].map(k => l(...m(a, e, k), ...m(b, d, k), 2.5, 'rgba(60,30,5,.5)')).join('');
  return [l(14, 62, 326, 62, 3, '#9db7d6') + c(...V, 8, SUN) + t(292, 42, 'VP', 22, SUN) + (i > 1 ? Q.map(q => l(...q, ...V, 2, '#b9a9dd', '7 6')).join('') : '') + (i > 2 ? poly([Q[0], Q[1], B[1], B[0]], i > 3 ? '#f0c684' : '#564a72', CREAM, 4) + poly([Q[1], Q[2], B[2], B[1]], i > 3 ? '#9a5f22' : '#564a72', CREAM, 4) : '') + (i ? poly(Q, i > 3 ? '#d99a45' : '#463b60', CREAM, 4) : '') + (i > 3 ? g(Q[0], Q[1], Q[2], Q[3]) + g(Q[0], Q[1], B[1], B[0]) + g(Q[1], B[1], B[2], Q[2]) : ''),
    ['Start with the horizon and the vanishing point.', 'Draw the front as a true rectangle.', 'Draw light lines from the corners to the VP.', 'Add the back edges, parallel to the front.', 'Finish with wood grain and shading. The grain follows the perspective.'][i],
    ['Begin met die horison en die verdwynpunt.', 'Teken die voorkant as ’n ware reghoek.', 'Trek ligte lyne van die hoeke na die VP.', 'Voeg die agterste rande by, parallel met die voorkant.', 'Voltooi dit met houtnerf en verskaduwing. Die nerf volg die perspektief.'][i]]; } };

E['mechanical/integrated-machine'] = { bg: '#234238', on: 'toy-car water-tap truck balance-scale light-switch', at(v) {
  const k = Math.round(v * 20), a = (.3 - v * .6), fx = 176, fy = 128, X = [fx - 138, fx - 46], Yl = X.map(x => fy - Math.sin(a) * (fx - x)), up = k * 1.6, pist = Yl[1] + 46;
  return [p(`M${X[1]} 236V262H268V232`, 'none', BLUE, 14) + r(X[1] - 11, pist, 22, Math.max(4, 240 - pist), BLUE) + p(`M${X[1] - 12} 176V242H${X[1] + 12}V176`, 'none', CREAM, 4) + l(X[1], Yl[1], X[1], pist, 7, STEEL) + r(246, 222 - up, 44, 24 + up, BLUE) + p('M245 170V246H291V170', 'none', CREAM, 4) + l(268, 222 - up, 268, 152 - up, 9, STEEL) + r(212, 142 - up, 112, 11, STEEL, 'rx="4"') + st('toy-car', 232, 74 - up, 74) + l(fx, fy, X[0], Yl[0], 12, WOOD) + p(`M${fx} ${fy + 4}L${fx - 15} ${fy + 34}H${fx + 15}Z`, SUN) + arrow(X[0] + 4, Yl[0] - 62, X[0] + 4, Yl[0] - 10, 11, RED) + t(170, 296, '3 × 4 = 12', 26, SUN),
    `Your hand has moved ${k * 12} mm and the car has risen ${k} mm. The lever gives 3 and the pistons give 4, so 10 N lifts 120 N.`, `Jou hand het ${k * 12} mm beweeg en die motor het ${k} mm gestyg. Die hefboom gee 3 en die suiers gee 4, so 10 N lig 120 N.`]; } };

E['electrical/electronic-device'] = { bg: '#3a2a4d', on: 'fridge battery copper-wire torch loudspeaker', at(v) {
  const on = v > .35, w = v * 120; // the fridge door opens, light falls on the LDR
  return [r(40, 40, 150, 226, '#e8edf2', 'rx="8"') + r(54, 54, 122, 198, mix('#26313d', '#fff3c0', v)) + [110, 168].map(y => l(56, y, 174, y, 4, '#9aa3b0')).join('') + st('juice-box', 64, 62, 46) + st('cheese', 116, 120, 48) + r(128, 200, 40, 40, on ? RED : '#6b7787', 'rx="6"') + c(148, 214, 7, mix('#3b3b3b', '#ffe27a', v)) + poly([[190, 40], [190 - 150 + w * 1.5, 40 - v * 14 + 0], [190 - 150 + w * 1.5, 266 + v * 20], [190, 266]], v > .97 ? '#c5d0db' : 'rgba(197,208,219,.92)', INK, 3) + (on ? p('M236 200q14 20 0 40M254 188q24 32 0 64M272 176q34 44 0 88'.replace(/M(\d+)/g, (_, x) => 'M' + (+x + 30)), 'none', RED, 6) : ''),
    on ? 'Light falls on the LDR. Its resistance drops, and the buzzer warns you: close the door!' : 'The door is closed. It is dark inside, so the LDR lets almost no current through.',
    on ? 'Lig val op die LDR. Sy weerstand daal, en die zoemer waarsku jou: maak die deur toe!' : 'Die deur is toe. Dit is donker binne, so die LDR laat amper geen stroom deur nie.']; } };

E['processing/plastic-product'] = { bg: '#1f4f4b', on: 'plastic-bottle rubbish-bin tape-measure cool-drink sun', at(v) {
  // One strip of 190 mm: base 70, back 100, lip 20. The back folds up to 60°, and the lip stays square to it.
  const k = 1.45, Y = 232, A = (180 - 120 * v) * Math.PI / 180, o = [170, Y], done = v > .97, at = (u, b) => [o[0] + u * k * Math.cos(b), Y - u * k * Math.sin(b)];
  return [r(0, Y + 6, 340, 62, '#8a6a42') + l(...o, o[0] + 70 * k, Y, 11, '#8fe0d4') + l(...o, ...at(100, A), 11, '#8fe0d4') + c(...o, 7, SUN) + (done ? l(...o, ...at(20, A + Math.PI / 2), 11, '#8fe0d4') + `<g transform="translate(${o[0]} ${o[1]}) rotate(-60)">${r(4, -24, 150 * k * .82, 15, INK, 'rx="5"')}</g>` : '') + t(170, 44, Math.round(v * 120) + '°', 30, SUN),
    v < .03 ? 'A flat strip from an old container. Warm the fold line, and bend.' : done ? 'The stand is finished. It leans at 60°, holds a phone, and no new plastic was needed.' : 'Only the warm line becomes soft. The rest of the strip stays flat.',
    v < .03 ? '’n Plat strook uit ’n ou houer. Verhit die voulyn, en buig.' : done ? 'Die staander is klaar. Dit leun teen 60°, hou ’n foon, en geen nuwe plastiek was nodig nie.' : 'Net die warm lyn word sag. Die res van die strook bly plat.']; } };
})();
