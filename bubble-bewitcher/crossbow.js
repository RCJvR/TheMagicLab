/* Bubble Bewitcher: the shooter. A geared brass and walnut crossbow, drawn afresh every frame so that the light
   stays at the top left while it turns. crossbow(k, x, y, u, { angle, pull, kick, wind, shots, load }) */
(function (A) {
  'use strict';
  const BRASS = ['#5e3a10', '#c48a34', '#ffeab0'], WOOD = ['#2f1a12', '#7a4728', '#c08656'], STEEL = ['#262f43', '#7f8da9', '#f3f7fd'], IRON = ['#0f1526', '#323f5e', '#7183ab'];
  const BIG = 1.86, SMALL = BIG * 8 / 20, SIDE = 0.76;          // the two small gears sit at this angle below the big one

  const slope = (k, x0, y0, x1, y1, m, lit) => { const g = k.createLinearGradient(x0, y0, x1, y1), t = Math.max(0.12, Math.min(0.88, lit == null ? 0.3 : lit)); g.addColorStop(0, A.mix(m[1], m[0], 0.45)); g.addColorStop(t, m[2]); g.addColorStop(Math.min(0.96, t + 0.26), m[1]); g.addColorStop(1, m[0]); return g; };
  const dome = (k, x, y, r, m) => { const g = k.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); g.addColorStop(0, m[2]); g.addColorStop(0.5, m[1]); g.addColorStop(1, m[0]); k.fillStyle = g; k.beginPath(); k.arc(x, y, r, 0, 7); k.fill(); };
  const slab = (k, x, y, w, h, r, fill) => { k.fillStyle = fill; k.beginPath(); k.roundRect(x, y, w, h, r); k.fill(); };

  function gear(k, x, y, pitch, teeth, turn, m) {
    const out = pitch + 0.13, dip = pitch - 0.15, path = () => { k.beginPath(); for (let i = 0; i < teeth; i++) { const a = turn + i * Math.PI * 2 / teeth, s = Math.PI / teeth; [[-0.62, dip], [-0.3, out], [0.3, out], [0.62, dip]].forEach(([d, r]) => k.lineTo(x + Math.cos(a + d * s) * r, y + Math.sin(a + d * s) * r)); } k.closePath(); };
    k.save(); k.translate(0.03, 0.16); path(); k.fillStyle = A.mix(m[0], '#0a0d18', 0.4); k.fill(); k.restore();
    path(); k.fillStyle = slope(k, x - pitch * 0.8, y - pitch * 0.8, x + pitch * 0.8, y + pitch * 0.8, m, 0.22); k.fill();
    const hole = pitch * 0.7;                                     // a hollow with spokes across it
    k.fillStyle = slope(k, x + hole, y + hole, x - hole, y - hole, [A.mix(m[0], '#0a0d18', 0.45), m[0], A.mix(m[0], m[1], 0.6)], 0.2); k.beginPath(); k.arc(x, y, hole, 0, 7); k.fill();
    k.lineCap = 'butt'; [[A.mix(m[0], '#0a0d18', 0.3), 0.06, 0.24], [m[1], 0, 0.2]].forEach(([c, d, w]) => { k.strokeStyle = c; k.lineWidth = pitch * w; k.beginPath(); for (let i = 0; i < 5; i++) { const a = turn + i * Math.PI * 2 / 5; k.moveTo(x + d, y + d); k.lineTo(x + d + Math.cos(a) * hole * 1.02, y + d + Math.sin(a) * hole * 1.02); } k.stroke(); });
    k.strokeStyle = m[2] + '90'; k.lineWidth = 0.05; k.beginPath(); k.arc(x, y, hole + 0.02, 0.4, 2.7); k.stroke();
    dome(k, x, y, pitch * 0.32, m);
  }

  // one arm of the bow: a tapering leaf from the nose out to its tip
  function arm(k, side, pull, upTo, thick, m) {
    const tx = 2.85 - 0.4 * pull, ty = -1.3 + 0.8 * pull, at = t => [2 * t * (1 - t) * 1.75 + t * t * tx, (1 - t) * (1 - t) * -1.72 + 2 * t * (1 - t) * (-2.25 + 0.25 * pull) + t * t * ty], up = [], down = [];
    for (let i = 0; i <= 14; i++) { const t = i / 14 * upTo, p = at(t), q = at(t + 0.01), l = Math.hypot(q[0] - p[0], q[1] - p[1]), w = thick * (1 - 0.62 * i / 14), nx = -(q[1] - p[1]) / l * w, ny = (q[0] - p[0]) / l * w; up.push([p[0] - nx, p[1] - ny]); down.unshift([p[0] + nx, p[1] + ny]); }
    k.save(); k.scale(side, 1); k.beginPath(); up.concat(down).forEach(p => k.lineTo(p[0], p[1])); k.closePath(); k.lineJoin = 'round'; k.strokeStyle = A.mix(m[0], '#0a0d18', 0.5); k.lineWidth = 0.1; k.stroke(); k.fillStyle = m[1]; k.fill();
    [[up, m[2], 0.3], [down, m[0], 0.34]].forEach(([line, c, w]) => { k.save(); k.clip(); k.beginPath(); line.forEach(p => k.lineTo(p[0], p[1])); k.strokeStyle = c; k.lineWidth = thick * w * 1.6; k.stroke(); k.restore(); k.beginPath(); up.concat(down).forEach(p => k.lineTo(p[0], p[1])); k.closePath(); });
    k.restore(); return [side * tx, ty];
  }

  function socket(k, x, y, r) {                    // the brass cup that holds the next bubble
    k.save(); k.translate(x, y); k.scale(r, r);
    k.fillStyle = 'rgba(6,10,24,.35)'; k.beginPath(); k.arc(0.05, 0.14, 1, 0, 7); k.fill();
    k.fillStyle = slope(k, -0.75, -0.75, 0.75, 0.75, BRASS, 0.2); k.beginPath(); k.arc(0, 0, 1, 0, 7); k.fill();
    const g = k.createRadialGradient(0.12, 0.2, 0.1, 0, 0, 0.84); g.addColorStop(0, '#34405f'); g.addColorStop(1, '#0d1222'); k.fillStyle = g; k.beginPath(); k.arc(0, 0, 0.84, 0, 7); k.fill(); k.restore();
  }

  function crossbow(k, x, y, u, o) {
    const tilt = Math.PI / 2 - o.angle, pull = o.pull, turn = tilt + (o.wind || 0), lit = 0.5 - 0.36 * Math.sin(0.56 + tilt), flat = 0.5 - 0.36 * Math.cos(0.56 + tilt);
    k.save(); k.translate(x, y); k.scale(u, u); k.lineCap = k.lineJoin = 'round';
    // the stand
    k.fillStyle = 'rgba(6,10,24,.35)'; k.beginPath(); k.ellipse(0.1, 3.36, 3.1, 0.24, 0, 0, 7); k.fill();
    k.fillStyle = slope(k, -1.5, 0, 1.5, 0, WOOD, 0.28); k.beginPath(); k.moveTo(-0.8, 0.4); k.lineTo(0.8, 0.4); k.quadraticCurveTo(1.05, 2.3, 2.1, 2.95); k.lineTo(-2.1, 2.95); k.quadraticCurveTo(-1.05, 2.3, -0.8, 0.4); k.fill();
    slab(k, -2.75, 2.84, 5.5, 0.52, 0.24, slope(k, 0, 2.84, 0, 3.36, BRASS, 0.24));
    // the gears turn with the aim, and when the string is wound back
    [-1, 1].forEach(s => { const a = Math.PI / 2 - s * SIDE; gear(k, Math.cos(a) * (BIG + SMALL), Math.sin(a) * (BIG + SMALL), SMALL, 8, a + Math.PI - Math.PI / 8 + (a - turn) * 20 / 8, STEEL); });
    gear(k, 0, 0, BIG, 20, turn, BRASS);

    k.save(); k.rotate(tilt); k.translate(0, 0.34 * (o.kick || 0));
    k.fillStyle = 'rgba(6,10,24,.32)'; k.beginPath(); k.roundRect(-0.5 + 0.12, -1.9, 1.1, 3.75, 0.4); k.fill();
    // the stock, with a brass rail down the middle
    k.fillStyle = slope(k, -0.62, 0, 0.62, 0, WOOD, lit); k.beginPath(); k.moveTo(-0.46, -1.95); k.lineTo(0.46, -1.95); k.lineTo(0.5, 0.9); k.quadraticCurveTo(0.74, 1.3, 0.66, 1.7); k.quadraticCurveTo(0, 2.02, -0.66, 1.7); k.quadraticCurveTo(-0.74, 1.3, -0.5, 0.9); k.fill();
    slab(k, -0.21, -1.9, 0.42, 3.15, 0.1, slope(k, -0.21, 0, 0.21, 0, BRASS, lit)); slab(k, -0.08, -1.9, 0.16, 3.05, 0.05, '#2a1a10');
    const tips = [-1, 1].map(s => { const tip = arm(k, s, pull, 1, 0.23, STEEL); arm(k, s, pull, 0.56, 0.3, WOOD); return tip; });
    const ny = -1.3 + 2.5 * pull;                              // where the string is held
    [['rgba(12,14,26,.6)', 0.2], ['#fff3d6', 0.1]].forEach(([c, w]) => { k.strokeStyle = c; k.lineWidth = w; k.beginPath(); k.moveTo(tips[0][0], tips[0][1]); k.lineTo(0, ny); k.lineTo(tips[1][0], tips[1][1]); k.stroke(); });
    tips.forEach(p => dome(k, p[0], p[1], 0.19, BRASS));
    slab(k, -0.33, ny - 0.13, 0.66, 0.36, 0.12, slope(k, -0.33, 0, 0.33, 0, BRASS, lit));
    // the nose: a clamp that holds the bow, and a sight
    k.fillStyle = slope(k, -0.2, 0, 0.2, 0, STEEL, lit); k.beginPath(); k.moveTo(0, -2.75); k.lineTo(0.2, -2.05); k.lineTo(-0.2, -2.05); k.fill();
    slab(k, -0.66, -2.12, 1.32, 0.66, 0.18, slope(k, 0, -2.12, 0, -1.46, BRASS, flat)); [-0.44, 0.44].forEach(q => dome(k, q, -1.79, 0.11, STEEL));
    if (o.load) o.load(k);
    k.restore();

    if (o.shots != null) {                                       // the plate that counts
      slab(k, -1.2, 1.86, 2.4, 1.42, 0.5, 'rgba(6,10,24,.4)'); slab(k, -1.2, 1.76, 2.4, 1.42, 0.5, slope(k, -0.8, 1.76, 0.8, 3.18, BRASS, 0.2)); slab(k, -1.04, 1.92, 2.08, 1.1, 0.36, slope(k, 0, 1.92, 0, 3.02, [IRON[0], '#1b2440', '#26314f'], 0.7));
      k.fillStyle = '#fff'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.font = '800 1.08px "Cabinet Grotesk", "Segoe UI", sans-serif'; k.fillText(o.shots, 0, 2.52);
    }
    k.restore();
  }
  Object.assign(A, { crossbow, socket });
})(BubbleArt);
