/* The Magic Lab — the working exhibits in the Technology rooms (Tech Tower, Grades 8 and 9). See exhibits-7.js for the form. */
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
})();
