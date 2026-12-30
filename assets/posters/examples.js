/* The Magic Lab — drawings beside the worked examples in the Science lessons (assets/posters/lesson.js).
   An example with data-ex="incline" in the lesson page shows D.incline here: the same objects, numbers and directions as the example itself.
   An example without data-ex gets a plain card with its title. data-ex="keep" leaves the lesson's own drawing, for the few examples it really shows.
   A drawing is (af, n) => [svg, caption] in a box 300 wide, from y = 50 to 350; n() writes a number the way the language does. Arrows of the same kind are drawn to scale. */
(function () {
'use strict';
const INK = 'var(--ik,#10130f)', PAPER = 'var(--pp,#fbf6ea)', R = Math.PI / 180;
const f = v => (+v).toFixed(1);
const ph = (d, w = 5, c = INK, fill = 'none', o = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const ln = (a, b, c, d, w, col, o) => ph(`M${f(a)} ${f(b)}L${f(c)} ${f(d)}`, w, col, 'none', o);
const rc = (x, y, w, h, fill = INK, s = INK, sw = 5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${s}" stroke-width="${sw}"/>`;
const ci = (x, y, r, fill = INK, sw = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
const tx = (x, y, s, z = 20, a = 'middle', c = INK) => `<text x="${f(x)}" y="${f(y)}" text-anchor="${a}" style="font:700 ${z}px Figtree,sans-serif;fill:${c}">${s}</text>`;
/* An arrow from a point, in a direction (degrees, anticlockwise from the right), with a solid head that ends exactly at its length. */
const ar = (x, y, deg, len, w = 7, c = INK) => { const u = Math.cos(deg * R), v = -Math.sin(deg * R), h = Math.min(18, len * .75), b = h * .56, X = x + u * len, Y = y + v * len, x1 = X - u * h, y1 = Y - v * h; return (len > h + 2 ? ph(`M${f(x)} ${f(y)}L${f(x1)} ${f(y1)}`, w, c) : '') + `<path d="M${f(X)} ${f(Y)}L${f(x1 - v * b)} ${f(y1 + u * b)}L${f(x1 + v * b)} ${f(y1 - u * b)}Z" fill="${c}"/>`; };
const car = (x, y, on) => ph(`M${x} ${y}V${y - 18}Q${x} ${y - 24} ${x + 8} ${y - 25}L${x + 20} ${y - 27}L${x + 32} ${y - 44}H${x + 62}L${x + 76} ${y - 27}H${x + 86}Q${x + 94} ${y - 26} ${x + 94} ${y - 18}V${y}Z`, 5, INK, on ? INK : PAPER) + ph(`M${x + 36} ${y - 38}H${x + 59}L${x + 67} ${y - 27}H${x + 28}Z`, 0, 'none', on ? PAPER : INK) + ci(x + 22, y, 10, PAPER) + ci(x + 72, y, 10, PAPER);

const D = {
  /* Grade 11, Newton's laws */
  slowing: (af, n) => [
    [18, 15, 12].map((v, i) => { const y = 112 + i * 64; return tx(12, y + 6, i + ' s', 20, 'start') + ci(66, y, 9, PAPER) + ar(76, y, 0, v * 11.5, 9) + tx(80, y - 14, v + ' m·s⁻¹', 20, 'start'); }).join('') +
    ar(284, 300, 180, 3 * 11.5 * 2, 9, PAPER) + tx(198, 306, 'a = −3 m·s⁻²', 20, 'end'),
    af ? 'Die snelheidspyl word elke sekonde 3 m·s⁻¹ korter. Die versnelling wys dus agtertoe: a = −3 m·s⁻².' : 'The velocity arrow gets 3 m·s⁻¹ shorter every second. So the acceleration points backwards: a = −3 m·s⁻².'],
  wall: af => [
    rc(196, 70, 104, 250) + ln(-60, 322, 360, 322, 6) +
    ci(96, 142, 19, PAPER) + ph('M88 172L64 238L88 276L78 318H94M64 238L40 274L24 318H40', 13) + ph('M86 180L132 196L186 184', 11) +
    ar(200, 184, 0, 84, 9, PAPER) + tx(248, 164, af ? 'op muur' : 'on wall', 20, 'middle', PAPER) +
    ar(184, 108, 180, 84, 9, INK) + tx(142, 90, af ? 'op jou' : 'on you'),
    af ? 'Twee ewe groot kragte op twee verskillende voorwerpe: jou stoot werk op die muur, die muur se stoot werk op jou.' : 'Two equal forces on two different objects: your push acts on the wall, and the wall’s push acts on you.'],
  braking: (af, n) => [
    car(8, 150, 1) + ar(112, 128, 0, 84, 8) + tx(150, 108, '15 m·s⁻¹') + ln(-60, 164, 360, 164, 5) +
    ln(102, 184, 102, 212, 3) + ln(292, 184, 292, 212, 3) + ar(197, 198, 0, 95, 3) + ar(197, 198, 180, 95, 3) + tx(197, 228, '45 m') +
    car(198, 300, 0) + ln(-60, 314, 360, 314, 5) + ar(194, 292, 180, 92, 8, PAPER) + tx(136, 268, 'f = 2 000 N') + tx(245, 342, af ? 'v = 0' : 'v = 0'),
    af ? 'Die motor van 800 kg stop oor 45 m. Wrywing werk agtertoe, teen die beweging.' : 'The 800 kg car stops over 45 m. Friction acts backwards, against the motion.'],
  incline: (af, n) => {
    const x0 = 14, y0 = 312, L = 312, u = Math.cos(30 * R), v = Math.sin(30 * R), m = 168, bx = x0 + m * u - 25 * v, by = y0 - m * v - 25 * u, k = 2.1;
    return [`<path d="M${x0} ${y0}H${f(x0 + L * u)}V${f(y0 - L * v)}Z" fill="${INK}"/>` + tx(x0 + 74, y0 - 9, '30°', 20, 'middle', PAPER) +
      `<g transform="translate(${f(bx)} ${f(by)}) rotate(-30)">${rc(-34, -25, 68, 50, PAPER)}</g>` +
      ar(bx, by, 120, 42.4 * k, 6) + ar(bx + 36 * u, by - 36 * v, 30, 8.49 * k, 6) + ln(bx, by, bx, by + 42, 6) + ar(bx, by + 42, 270, 49 * k - 42, 6, PAPER) + `<circle cx="${f(bx)}" cy="${f(by)}" r="5" fill="${INK}"/>` +
      tx(bx - 42.4 * k * v - 4, by - 42.4 * k * u - 10, `N = ${n(42.4)} N`) + tx(bx + 26, by - 62, `f = ${n(8.49)} N`, 20, 'start') + tx(bx + 14, by + 98, 'w = 49 N', 20, 'start', PAPER) + tx(bx - 52, by + 2, '5 kg', 20, 'end'),
      af ? `Drie kragte op die blok van 5 kg. Langs die helling trek ${n(24.5)} N af en hou ${n(8.49)} N wrywing terug.` : `Three forces on the 5 kg block. Along the slope, ${n(24.5)} N pulls down and ${n(8.49)} N of friction holds back.`];
  },
  pulley: (af, n) => [
    `<path d="M-60 176H212V200H200V420H182V200H-60Z" fill="${INK}"/>` + rc(70, 116, 84, 58, PAPER) + tx(112, 152, '4 kg', 22) +
    ph('M154 142H232', 4) + ph('M250 160V222', 4) + ph('M206 184L232 160', 7) + ci(232, 160, 18, PAPER) + `<circle cx="232" cy="160" r="4" fill="${INK}"/>` +
    rc(222, 222, 56, 48, PAPER) + tx(250, 253, '2 kg') +
    ar(66, 146, 180, 9.8 * 2.4, 7) + tx(10, 100, `f = ${n(9.8)} N`, 20, 'start') + tx(186, 130, 'T') + tx(268, 206, 'T') +
    ar(250, 274, 270, 19.6 * 2.4, 7) + tx(250, 343, `${n(19.6)} N`),
    af ? `Die gewig van die hangende blok trek met ${n(19.6)} N. Wrywing op die tafel hou ${n(9.8)} N terug.` : `The hanging block’s weight pulls with ${n(19.6)} N. Friction on the table holds back ${n(9.8)} N.`]
};
window.ML_EXAMPLES = (key, lang) => { const af = lang === 'af', d = D[key] && D[key](af, v => af ? String(v).replace('.', ',') : String(v)); return d && { html: `<svg viewBox="0 50 300 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${d[0]}</svg>`, caption: d[1] }; };
window.ML_EXAMPLES.keys = Object.keys(D);
})();
