/* TechFig — the pictures in the Tech Tower mechanisms and structures lessons (EN and AF pages share them).
 * Needs explore-kit.js (MLX.art) loaded first. Every function draws one frame on a canvas context.
 *   gear(ctx, x, y, r, teeth, angle, colour, phase)   r is the PITCH radius; at angle 0 a tooth points along `phase`
 *   lever, pulleys, press, truss, bevel, rack, worm   see each function
 */
(function () {
  const A = MLX.art, L = MLX.L, TAU = Math.PI * 2;
  const T = {
    load: { en: 'LOAD', af: 'LAS' }, effort: { en: 'EFFORT', af: 'INSPANNING' }, ful: { en: 'FULCRUM', af: 'DRAAIPUNT' },
    bal: { en: 'Balanced: load × load arm = effort × effort arm', af: 'Gebalanseer: las × lasarm = inspanning × inspanningsarm' },
    pull: { en: 'Pull here (effort)', af: 'Trek hier (inspanning)' }, inn: { en: 'INPUT', af: 'INSET' }, out: { en: 'OUTPUT', af: 'UITSET' }, oil: { en: 'oil', af: 'olie' },
    b90: { en: 'the axis turns through 90°', af: 'die as draai deur 90°' }, rk: { en: 'pinion turns ↔ rack slides', af: 'kleinrat draai ↔ tandstang skuif' },
    w1: { en: 'worm (fast)', af: 'wurm (vinnig)' }, w2: { en: 'worm wheel (slow, strong)', af: 'wurmwiel (stadig, sterk)' }, ten: { en: 'pulled', af: 'getrek' }, com: { en: 'pushed', af: 'gedruk' },
  };
  const INK = '#e8edf5', SOFT = 'rgba(226,232,240,0.72)', STEEL = '#8b97a8', WOOD = '#b98a55', BLUE = '#6fb1ff', RED = '#ff8f8f';
  const lab = (c, s, x, y, o) => MLX.text(c, s, x, y, Object.assign({ size: 12, weight: 700, align: 'center', color: SOFT }, o || {}));
  function arrow(c, x1, y1, x2, y2, col, w) {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 5 + w * 2; c.save(); c.strokeStyle = c.fillStyle = col; c.lineWidth = w; c.lineCap = 'butt';
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - h * 0.8 * Math.cos(a), y2 - h * 0.8 * Math.sin(a)); c.stroke();
    c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)); c.lineTo(x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)); c.fill(); c.restore();
  }
  function ground(c, x0, x1, y) { c.fillStyle = '#4a5160'; c.fillRect(x0, y, x1 - x0, 3); c.strokeStyle = '#4a5160'; c.lineWidth = 1.2; c.beginPath(); for (let x = x0 + 8; x < x1; x += 12) { c.moveTo(x, y + 3); c.lineTo(x - 8, y + 11); } c.stroke(); }
  // double-headed measuring line
  function measure(c, x0, x1, y, s) { c.strokeStyle = SOFT; c.lineWidth = 1; c.beginPath(); [x0, x1].forEach((x) => { c.moveTo(x, y - 6); c.lineTo(x, y + 6); }); c.stroke(); const m = (x0 + x1) / 2; if (x1 - x0 > 26) { arrow(c, m, y, x0, y, SOFT, 1.2); arrow(c, m, y, x1, y, SOFT, 1.2); } lab(c, s, m, y + 19, { mono: true, color: INK }); }

  function gear(c, x, y, r, teeth, angle, col, phase) {
    const m = 2 * r / teeth, tip = r + m * 0.92, root = r - m * 1.12, p = TAU / teeth;
    c.save(); c.translate(x, y); c.rotate(angle + (phase || 0));
    c.beginPath();
    for (let i = 0; i < teeth; i++) { const q = i * p, pt = (R, a) => c.lineTo(Math.cos(q + a) * R, Math.sin(q + a) * R); pt(root, -p * 0.31); pt(r, -p * 0.235); pt(tip, -p * 0.12); pt(tip, p * 0.12); pt(r, p * 0.235); pt(root, p * 0.31); }
    c.closePath();
    // the light stays where it is while the gear turns
    const la = -2.2 - angle - (phase || 0), g = c.createRadialGradient(Math.cos(la) * r * 0.5, Math.sin(la) * r * 0.5, r * 0.1, 0, 0, tip);
    g.addColorStop(0, A.pale(col, 0.42)); g.addColorStop(0.55, col); g.addColorStop(1, A.dark(col, 0.34)); c.fillStyle = g; c.fill(); c.strokeStyle = A.dark(col, 0.6); c.lineWidth = 1.3; c.lineJoin = 'round'; c.stroke();
    if (r > 26) {
      // rim, spokes and hub: holes between the spokes show the background
      const ri = root * 0.8, hub = Math.max(8, r * 0.24), n = r > 60 ? 5 : 4;
      for (let i = 0; i < n; i++) { const a0 = i * TAU / n + 0.2, a1 = (i + 1) * TAU / n - 0.2, b0 = i * TAU / n + 0.42, b1 = (i + 1) * TAU / n - 0.42; c.beginPath(); c.arc(0, 0, ri, a0, a1); c.arc(0, 0, hub * 1.45, b1, b0, true); c.closePath(); c.fillStyle = '#0a0e18'; c.fill(); c.strokeStyle = A.dark(col, 0.5); c.lineWidth = 1.5; c.stroke(); }
      c.strokeStyle = A.pale(col, 0.3); c.lineWidth = 1; c.globalAlpha = 0.5; c.beginPath(); c.arc(0, 0, root * 0.9, 0, TAU); c.stroke(); c.globalAlpha = 1;
    }
    const h = Math.max(5, r * 0.15); A.ball(c, 0, 0, h, STEEL); c.fillStyle = '#2a303b'; c.fillRect(h * 0.35, -h * 0.22, h * 0.5, h * 0.44);
    c.restore();
  }

  function lever(c, W, H, effortArm, loadArm) {
    c.clearRect(0, 0, W, H);
    const s = W * 0.7 / (effortArm + loadArm), x0 = W * 0.15, fx = x0 + loadArm * s, x1 = fx + effortArm * s, y = H * 0.55, ma = effortArm / loadArm, gy = y + 48;
    ground(c, W * 0.06, W * 0.94, gy);
    // fulcrum: a steel wedge
    c.beginPath(); c.moveTo(fx, y + 7); c.lineTo(fx - 24, gy); c.lineTo(fx + 24, gy); c.closePath(); const g = c.createLinearGradient(fx - 24, 0, fx + 24, 0); g.addColorStop(0, A.pale('#f08a3c', 0.25)); g.addColorStop(0.5, '#e8752a'); g.addColorStop(1, A.dark('#e8752a', 0.4)); c.fillStyle = g; c.fill(); c.strokeStyle = A.dark('#e8752a', 0.6); c.lineWidth = 1.2; c.stroke();
    // wooden beam with grain
    c.fillStyle = A.cyl(c, y - 7, y + 7, WOOD); MLX.roundRect(c, x0 - 22, y - 7, x1 - x0 + 44, 14, 3); c.fill(); c.strokeStyle = A.dark(WOOD, 0.6); c.lineWidth = 1; c.stroke();
    c.strokeStyle = 'rgba(70,40,15,0.35)'; c.beginPath(); [-3, 1.5, 4].forEach((d, i) => { c.moveTo(x0 - 18, y + d); c.bezierCurveTo(x0 + 40, y + d - 2, x1 - 60, y + d + 2, x1 + 18, y + d + (i - 1)); }); c.stroke();
    A.ball(c, fx, y, 4.5, STEEL);
    // the load is a crate; the effort is an arrow. Both are drawn to size from the mechanical advantage
    const q = Math.max(16, Math.min(56, 26 * Math.sqrt(ma))), e = Math.max(22, Math.min(74, 44 * Math.sqrt(1 / ma)));
    A.crate(c, x0, y - 7, q, q * 0.9); arrow(c, x1, y - 12 - e, x1, y - 10, BLUE, 5);
    lab(c, T.load, x0, y - 16 - q * 0.9, { color: '#ffc7a1' }); lab(c, T.effort, x1, y - 22 - e, { color: BLUE });
    measure(c, x0, fx, gy + 26, loadArm + ' mm'); measure(c, fx, x1, gy + 26, effortArm + ' mm');
    lab(c, T.ful, Math.max(fx - 30, x0 + q / 2 + 8), y - 15, { size: 11, align: 'left' }); lab(c, T.bal, W / 2, gy + 74, { color: '#8fe3ad', size: W < 420 ? 11 : 13 });
  }

  // a real reeving: n vertical strands carry the load, the last strand is the one you pull
  function pulleys(c, W, H, n) {
    c.clearRect(0, 0, W, H);
    const d = Math.min(H > 300 ? 40 : 34, (W - 70) / (n + 1)), r = d / 2, cx = W / 2 - d / 2, X = (k) => cx + (k - (n - 1) / 2) * d, top = 26, fy = top + 24 + r, small = H < 300, my = fy + (small ? 92 : 128), odd = n % 2 === 1, R = '#d9b98a', nm = Math.floor(n / 2);
    const xl = X(0) - r - 14, xr = X(n) + r + 14;
    // ceiling beam
    c.fillStyle = A.cyl(c, top - 14, top, '#6b7688'); c.fillRect(xl - 14, top - 14, xr - xl + 28, 14); c.strokeStyle = '#6b7688'; c.lineWidth = 1.2; c.beginPath(); for (let x = xl - 8; x < xr + 14; x += 12) { c.moveTo(x, top - 14); c.lineTo(x + 7, top - 21); } c.stroke();
    const fixed = [], move = []; for (let k = 0; k <= n; k++) if (k < n) { ((k % 2 === 0) === odd ? fixed : move).push((X(k) + X(k + 1)) / 2); }
    if (!odd) { /* strand 0 is tied to the ceiling block; even n: movable first */ }
    const lx = n === 1 ? X(0) : (X(0) + X(n - 1)) / 2, ly = n === 1 ? my - 6 : my + r + 26, box = small ? 34 : 42;
    const rope = (x0, y0, x1, y1) => A.tube(c, () => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); }, 4, R);
    const wheel = (x, y) => { A.ball(c, x, y, r + 1, '#c9793a'); c.strokeStyle = A.dark('#c9793a', 0.55); c.lineWidth = 1.2; c.beginPath(); c.arc(x, y, r + 1, 0, TAU); c.stroke(); c.fillStyle = A.dark('#c9793a', 0.25); c.beginPath(); c.arc(x, y, r * 0.66, 0, TAU); c.fill(); };
    const strap = (x, y, yEnd) => { c.fillStyle = A.cyl(c, x - 5, x + 5, STEEL, true); c.fillRect(x - 5, Math.min(y, yEnd), 10, Math.abs(yEnd - y)); A.ball(c, x, y, 6, '#c3ccd8'); };
    fixed.forEach((x) => wheel(x, fy)); move.forEach((x) => wheel(x, my));
    // ropes: straight strands between the two rows, then half turns round the wheels
    const pull = H - (small ? 34 : 46);
    for (let k = 0; k < n; k++) rope(X(k), k === 0 && !odd ? top : fy, X(k), k === 0 && odd ? (n === 1 ? ly : my + r + 12) : my);
    rope(X(n), fy, X(n), pull);
    const turn = (x, y, up) => A.tube(c, () => { c.beginPath(); c.arc(x, y, r, up ? Math.PI : 0, up ? 0 : Math.PI); }, 4, R);
    fixed.forEach((x) => turn(x, fy, true)); move.forEach((x) => turn(x, my, false));
    fixed.forEach((x) => strap(x, fy, top)); move.forEach((x) => strap(x, my, my + r + 12));
    // the load hangs from the bar joining the movable wheels
    if (n > 1) { c.fillStyle = A.cyl(c, my + r + 8, my + r + 17, STEEL); MLX.roundRect(c, X(0) - 7, my + r + 8, X(n - 1) - X(0) + 14, 9, 3); c.fill(); c.strokeStyle = '#aab4c2'; c.lineWidth = 3; c.beginPath(); c.moveTo(lx, my + r + 16); c.lineTo(lx, ly + 2); c.stroke(); }
    c.fillStyle = A.cyl(c, lx - box * 0.62, lx + box * 0.62, '#5b6b84', true); MLX.roundRect(c, lx - box * 0.62, ly, box * 1.24, box * 0.86, 4); c.fill(); c.strokeStyle = '#1e2633'; c.lineWidth = 1; c.stroke();
    lab(c, '100 N', lx, ly + box * 0.43 + 4, { color: '#fff', size: small ? 11.5 : 13 });
    // number the strands that hold the load up
    if (n > 1 || !small) for (let k = 0; k < n; k++) { const y = (fy + my) / 2; c.fillStyle = '#0a0e18'; c.beginPath(); c.arc(X(k), y, 8, 0, TAU); c.fill(); c.strokeStyle = '#ffb27a'; c.lineWidth = 1.4; c.stroke(); lab(c, String(k + 1), X(k), y + 4, { size: 11, color: '#ffd0ac' }); }
    arrow(c, X(n), pull - 8, X(n), pull + 16, BLUE, 4); lab(c, T.pull, Math.min(X(n), W - 66), pull + 30, { color: BLUE });
  }

  // hydraulic press: the oil volume stays the same, so the output piston rises by (area in ÷ area out) × the input travel
  function press(c, W, H, dIn, dOut, push) {
    c.clearRect(0, 0, W, H);
    const base = H * 0.8, k = Math.min(W * 0.32 / Math.max(dIn, dOut, 40), 2.6), h = 96, xi = W * 0.27, xo = W * 0.71, ri = dIn / 2 * k, ro = dOut / 2 * k, ratio = (dIn / dOut) ** 2, mid = base - h * 0.52, tr = Math.min(h * 0.32, h * 0.32 / ratio), yi = mid - 8 + push * tr, yo = mid + 8 - push * tr * ratio, oil = '#c98a2b';
    const cg = (x0, x1) => { const g = c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, A.dark(oil, 0.35)); g.addColorStop(0.3, A.pale(oil, 0.2)); g.addColorStop(1, A.dark(oil, 0.3)); return g; };
    ground(c, W * 0.06, W * 0.94, base + 20);
    // oil in the pipe and in both cylinders
    c.fillStyle = '#566173'; c.fillRect(xi - 9, base - 2, xo - xi + 18, 20); c.fillStyle = A.cyl(c, base + 2, base + 14, oil); c.fillRect(xi - 5, base + 2, xo - xi + 10, 12);
    [[xi, ri, yi, -1], [xo, ro, yo, 1]].forEach(([x, r, y, out]) => {
      c.fillStyle = cg(x - r, x + r); c.fillRect(x - r, y + 5, 2 * r, base - y - 1); c.fillStyle = oil; c.fillRect(x - 5, base - 4, 10, 10);
      // cylinder wall
      c.fillStyle = A.cyl(c, x - r - 7, x - r, STEEL, true); c.fillRect(x - r - 7, base - h, 7, h + 5); c.fillStyle = A.cyl(c, x + r, x + r + 7, STEEL, true); c.fillRect(x + r, base - h, 7, h + 5);
      c.fillStyle = STEEL; c.fillRect(x - r - 7, base, r + 2, 5); c.fillRect(x + 5, base, r + 2, 5);
      // piston with a seal, and its rod
      c.fillStyle = A.cyl(c, x - r, x + r, '#c3ccd8', true); c.fillRect(x - r, y - 9, 2 * r, 14); c.fillStyle = '#20242c'; c.fillRect(x - r, y - 3, 2 * r, 3);
      const top = y - 58, w = Math.max(6, Math.min(16, r * 0.35)); c.fillStyle = A.cyl(c, x - w / 2, x + w / 2, '#c3ccd8', true); c.fillRect(x - w / 2, top, w, 50);
      const pw = Math.max(34, Math.min(r * 1.6, 110)); c.fillStyle = A.cyl(c, top - 6, top, '#9aa6b8'); MLX.roundRect(c, x - pw / 2, top - 6, pw, 7, 2); c.fill();
      if (out < 0) arrow(c, x, top - 48, x, top - 9, BLUE, 4); else { const q = Math.max(18, Math.min(40, 18 + Math.sqrt(1 / ratio) * 5)); A.crate(c, x, top - 6, q * 1.3, q); if (x + pw / 2 + 24 < W) arrow(c, x + pw / 2 + 12, top + 26, x + pw / 2 + 12, top - 16, '#8fe3ad', 4); }
    });
    lab(c, L(T.inn) + ' · Ø ' + dIn + ' mm', xi, base + 46, { color: INK }); lab(c, L(T.out) + ' · Ø ' + dOut + ' mm', xo, base + 46, { color: INK }); lab(c, T.oil, (xi + ri + xo - ro) / 2, base - 8, { color: '#e9b765' });
  }

  // truss: `members` = [{ a, b, w, color, force, on, hover }]; kind 'roof' or 'bridge'
  function truss(c, W, H, kind, members) {
    c.clearRect(0, 0, W, H);
    const P = members.flatMap((m) => [m.a, m.b]), x0 = Math.min(...P.map((p) => p[0])), x1 = Math.max(...P.map((p) => p[0])), yb = Math.max(...P.map((p) => p[1])), yt = Math.min(...P.map((p) => p[1]));
    if (kind === 'roof') { // brick walls, wall plates and roof covering
      [x0, x1].forEach((x, i) => { const w = 26, l = x - (i ? 14 : 12), t = yb + 10; c.fillStyle = '#7d4a38'; c.fillRect(l, t, w, H - t); c.strokeStyle = '#4a2a1f'; c.lineWidth = 1; c.beginPath(); for (let y = t, r = 0; y < H; y += 9, r++) { c.moveTo(l, y); c.lineTo(l + w, y); c.moveTo(l + (r % 2 ? 9 : 17), y); c.lineTo(l + (r % 2 ? 9 : 17), y + 9); } c.stroke(); c.fillStyle = A.dark(WOOD, 0.25); c.fillRect(l - 2, t - 5, w + 4, 6); });
      const m = (x0 + x1) / 2; c.strokeStyle = '#39424f'; c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x0 - 24, yb + 4); c.lineTo(m, yt - 13); c.lineTo(x1 + 24, yb + 4); c.stroke();
    } else { // deck, road, a car and stone piers over water
      c.fillStyle = '#17324d'; c.fillRect(0, H - 22, W, 22); c.strokeStyle = 'rgba(150,200,240,0.35)'; c.lineWidth = 1.2; c.beginPath(); for (let x = 6; x < W; x += 46) { c.moveTo(x, H - 13); c.quadraticCurveTo(x + 8, H - 17, x + 16, H - 13); } c.stroke();
      [x0, x1].forEach((x) => { c.fillStyle = A.cyl(c, x - 17, x + 17, '#7b8491', true); c.fillRect(x - 15, yb + 15, 30, H - yb); c.fillRect(x - 19, yb + 12, 38, 7); });
      c.fillStyle = A.cyl(c, yb + 4, yb + 13, '#59616e'); c.fillRect(Math.max(0, x0 - 46), yb + 4, Math.min(W, x1 + 46) - Math.max(0, x0 - 46), 9);
    }
    members.slice().sort((p, q) => p.on - q.on).forEach((m) => {
      const dx = m.b[0] - m.a[0], dy = m.b[1] - m.a[1], l = Math.hypot(dx, dy), w = m.w + 4 + (m.on ? 2 : 0), col = m.color;
      c.save(); c.globalAlpha = m.on ? 1 : m.hover ? 0.9 : 0.62; c.translate(m.a[0], m.a[1]); c.rotate(Math.atan2(dy, dx)); c.fillStyle = A.cyl(c, -w / 2, w / 2, m.on ? col : A.dark(col, 0.22)); MLX.roundRect(c, 0, -w / 2, l, w, 3); c.fill(); c.strokeStyle = m.on ? '#fff' : A.dark(col, 0.65); c.lineWidth = m.on ? 1.4 : 1; c.stroke();
      if (m.on) { // the forces in this member: pulled apart (tension) or squeezed (compression)
        const t = m.force === 'tension', q = Math.min(34, l * 0.22), o = l * 0.16, y = -w / 2 - 11; [[0.5 * l - o, -1], [0.5 * l + o, 1]].forEach(([x, s]) => { const f = t ? s : -s, u = x - f * q / 2; arrow(c, u, y, u + f * q, y, col, 3); });
      }
      c.restore();
    });
    // steel plates and bolts at the joints
    const seen = {}; P.forEach((p) => { const k = Math.round(p[0]) + ',' + Math.round(p[1]); if (seen[k]) return; seen[k] = 1; c.fillStyle = '#aeb8c6'; c.strokeStyle = '#3a4350'; c.lineWidth = 1; c.beginPath(); c.arc(p[0], p[1], 9, 0, TAU); c.fill(); c.stroke(); c.fillStyle = '#39424f'; [0, 1, 2].forEach((i) => { const a = i * TAU / 3 - 1.57; c.beginPath(); c.arc(p[0] + Math.cos(a) * 4.4, p[1] + Math.sin(a) * 4.4, 1.5, 0, TAU); c.fill(); }); });
  }

  // two equal bevel gears: pitch cones share the point O; teeth drawn on the front half and turning
  function bevel(c, W, H, rot, col) {
    c.clearRect(0, 0, W, H); const ox = W / 2 + 34, oy = H / 2 - 34, R = 72, f = 0.46, n = 18, B = '#7ea6d9';
    const cone = (horiz, color, th) => {
      const P = (rho, s) => horiz ? [ox - rho, oy + rho * s] : [ox + rho * s, oy + rho], q = (pts, s) => { c.beginPath(); pts.forEach((p) => c.lineTo(...p)); c.closePath(); c.fillStyle = s; c.fill(); };
      const sh = horiz ? [ox - R - 74, ox - R] : [oy + R, oy + R + 60];
      if (horiz) { c.fillStyle = A.cyl(c, oy - 9, oy + 9, STEEL); c.fillRect(sh[0], oy - 9, 74, 18); c.fillStyle = A.cyl(c, oy - 24, oy + 24, color); c.fillRect(ox - R - 20, oy - 24, 21, 48); } else { c.fillStyle = A.cyl(c, ox - 9, ox + 9, STEEL, true); c.fillRect(ox - 9, sh[0], 18, 60); c.fillStyle = A.cyl(c, ox - 24, ox + 24, color, true); c.fillRect(ox - 24, oy + R - 1, 48, 21); }
      q([P(R, -0.94), P(R, 0.94), P(R * f, 0.94), P(R * f, -0.94)], horiz ? A.cyl(c, oy - R, oy + R, A.dark(color, 0.45)) : A.cyl(c, ox - R, ox + R, A.dark(color, 0.45), true));
      for (let i = 0; i < n; i++) { const a = th + i * TAU / n, w = TAU / n * 0.25; if (Math.cos(a) < -0.12) continue; const s0 = Math.sin(a - w) * 1.05, s1 = Math.sin(a + w) * 1.05, lit = 0.28 + 0.6 * Math.max(0, Math.cos(a + 0.5)); q([P(R + 3, s0), P(R + 3, s1), P(R * f, s1), P(R * f, s0)], A.mix(A.dark(color, 0.5), A.pale(color, 0.3), lit)); }
    };
    cone(true, col, rot); cone(false, B, -rot + Math.PI / n);
    c.strokeStyle = c.fillStyle = SOFT; c.lineWidth = 2; c.beginPath(); c.ellipse(ox - R - 58, oy, 7, 19, 0, -2.2, 1.6); c.stroke(); c.beginPath(); c.ellipse(ox, oy + R + 44, 19, 7, 0, -0.6, 3.4); c.stroke();
    lab(c, T.b90, W / 2, H - 14, { color: INK });
  }

  function rack(c, W, H, rot, col) {
    c.clearRect(0, 0, W, H); const n = 14, r = 50, a = 1.5 * Math.sin(rot * 0.9), cy = H / 2 - 44, y = cy + r, m = 2 * r / n, p = TAU * r / n, s = -a * r, x0 = W / 2 - 14 * p / 2 + s, S = '#8fa3bd';
    // rack teeth fit the pinion's gaps; it moves by exactly the arc the pinion turns through
    ground(c, W * 0.06, W * 0.94, y + 42); c.save(); c.beginPath(); c.rect(6, 0, W - 12, H); c.clip();
    c.beginPath(); c.moveTo(x0 - p / 2, y + 30); c.lineTo(x0 - p / 2, y + m * 1.12);
    for (let i = 0; i < 14; i++) { const u = x0 + i * p; c.lineTo(u - p * 0.31, y + m * 1.12); c.lineTo(u - p * 0.12, y - m * 0.92); c.lineTo(u + p * 0.12, y - m * 0.92); c.lineTo(u + p * 0.31, y + m * 1.12); }
    c.lineTo(x0 + 13.5 * p, y + m * 1.12); c.lineTo(x0 + 13.5 * p, y + 30); c.closePath(); c.fillStyle = A.cyl(c, y - m, y + 30, S); c.fill(); c.strokeStyle = A.dark(S, 0.6); c.lineWidth = 1.3; c.stroke(); c.restore();
    [-0.3, 0.3].forEach((k) => A.ball(c, W / 2 + k * W, y + 36, 6, STEEL));
    gear(c, W / 2, cy, r, n, a, col, Math.PI / 2);
    const v = Math.cos(rot * 0.9); if (Math.abs(v) > 0.15) { const d = v > 0 ? -1 : 1; arrow(c, W / 2 - d * 26, y + 62, W / 2 + d * 26, y + 62, BLUE, 3.5); }
    lab(c, T.rk, W / 2, H - 12, { color: INK });
  }

  // the worm lies along the rim: one turn of the worm moves the wheel on by one tooth
  function worm(c, W, H, rot, col) {
    c.clearRect(0, 0, W, H); const n = 24, r = 76, cx = W / 2, cy = 26 + r, p = TAU * r / n, wr = 19, phi = rot * 5, th = phi / n, wy = cy + r + wr, s = -th * r, half = 5.5 * p, m = 2 * r / n;
    gear(c, cx, cy, r, n, th, col, Math.PI / 2);
    const S = '#93a4bb'; c.fillStyle = A.cyl(c, wy - 8, wy + 8, STEEL); c.fillRect(cx - half - 46, wy - 8, 2 * half + 92, 16);
    c.fillStyle = A.cyl(c, wy - wr + m, wy + wr - m, A.dark(S, 0.35)); c.fillRect(cx - half, wy - wr + m, 2 * half, 2 * (wr - m));
    const f = ((s / p) % 1 + 1) % 1; c.save(); c.beginPath(); c.rect(cx - half, wy - wr - m - 2, 2 * half, 2 * (wr + m) + 4); c.clip();
    for (let k = -8; k <= 8; k++) { // each thread runs from the top edge round the front to the bottom edge
      const b = cx + (k - 0.5 + f) * p, e = (w) => { const o = []; for (let i = 0; i <= 14; i++) { const u = i / 14; o.push([b + p * 0.5 * u + w, wy - (wr + m * 0.6) * Math.cos(Math.PI * u)]); } return o; };
      c.beginPath(); e(-p * 0.2).forEach((q) => c.lineTo(...q)); e(p * 0.2).reverse().forEach((q) => c.lineTo(...q)); c.closePath(); c.fillStyle = A.cyl(c, wy - wr - m, wy + wr + m, S); c.fill(); c.strokeStyle = A.dark(S, 0.6); c.lineWidth = 1; c.stroke();
    }
    c.restore(); [-1, 1].forEach((d) => { c.fillStyle = A.cyl(c, wy - 14, wy + 14, '#5d6879'); c.fillRect(cx + d * (half + 26) - 9, wy - 14, 18, 28); });
    lab(c, T.w1, cx, wy + wr + 28, { color: INK }); if (W > 520) lab(c, T.w2, cx + r + 20, cy + 4, { color: INK, align: 'left' }); else lab(c, T.w2, cx, wy + wr + 48, { color: INK });
  }

  window.TechFig = { gear, lever, pulleys, press, truss, bevel, rack, worm, lab };
})();
