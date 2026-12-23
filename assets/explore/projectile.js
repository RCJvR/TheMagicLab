/* Gr12 Vertical projectile motion — a ball thrown up, dropped or thrown down from a chosen height, with no air
 * friction, so the only force is its weight and a = g = 9,8 m·s⁻² downward the whole time (also at the top).
 *  With up as positive: y = h₀ + vᵢ·t − ½·g·t²,  v = vᵢ − g·t.  Highest point: v = 0 at t = vᵢ/g.
 *  Time of flight to the ground: t = (vᵢ + √(vᵢ² + 2·g·h₀)) / g.  The learner picks which direction is positive;
 *  the graphs then show displacement from the launch point, velocity and acceleration with that sign.
 *  The ball leaves a dot every 0,1 s, so the spacing shows the speed. "Compare" adds a ball dropped from the
 *  same height at the same moment: both have the same acceleration, the thrown-down one lands first.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text } = MLX;
  const G = 9.8;
  const T = {
    aria: { en: 'Vertical projectile simulator: a ball on a height scale, with a graph of its motion', af: 'Vertikale projektiel-simulator: ’n bal op ’n hoogteskaal, met ’n grafiek van sy beweging' },
    time: { en: 'Time', af: 'Tyd' }, throwL: { en: 'Launch', af: 'Lanseer' }, up: { en: 'Throw up', af: 'Gooi op' }, drop: { en: 'Drop', af: 'Laat val' }, down: { en: 'Throw down', af: 'Gooi af' },
    vi: { en: 'Initial speed', af: 'Aanvangspoed' }, h0: { en: 'Starting height', af: 'Beginhoogte' }, pos: { en: 'Positive direction', af: 'Positiewe rigting' }, pUp: { en: 'Up', af: 'Op' }, pDown: { en: 'Down', af: 'Af' },
    graph: { en: 'Graph', af: 'Grafiek' }, gx: { en: 'Position', af: 'Posisie' }, gv: { en: 'Velocity', af: 'Snelheid' }, ga: { en: 'Acceleration', af: 'Versnelling' },
    go: { en: 'Launch', af: 'Lanseer' }, pause: { en: 'Pause', af: 'Pouse' }, resume: { en: 'Resume', af: 'Gaan voort' }, reset: { en: 'Reset', af: 'Herstel' },
    compare: { en: 'Compare with a dropped ball', af: 'Vergelyk met ’n bal wat laat val word' },
    height: { en: 'Height above the ground', af: 'Hoogte bo die grond' }, vel: { en: 'Velocity', af: 'Snelheid' }, top: { en: 'Highest point', af: 'Hoogste punt' },
    flight: { en: 'Time of flight', af: 'Vlugtyd' }, impact: { en: 'Velocity on impact', af: 'Snelheid met impak' },
    upw: { en: 'upward', af: 'opwaarts' }, dnw: { en: 'downward', af: 'afwaarts' },
    xAx: { en: 'Displacement Δy (m)', af: 'Verplasing Δy (m)' }, vAx: { en: 'Velocity (m·s⁻¹)', af: 'Snelheid (m·s⁻¹)' }, aAx: { en: 'Acceleration (m·s⁻²)', af: 'Versnelling (m·s⁻²)' }, tAx: { en: 'Time (s)', af: 'Tyd (s)' },
    ground: { en: 'ground', af: 'grond' }, dropped: { en: 'dropped', af: 'laat val' },
    capReady: { en: 'Choose how to launch the ball, then press Launch. With no air friction, the only force on the ball is its weight.', af: 'Kies hoe om die bal te lanseer en druk dan Lanseer. Sonder lugweerstand is die enigste krag op die bal sy gewig.' },
    capUp: { en: 'Going up, the ball slows down by 9.8 m·s⁻¹ every second: the velocity and the acceleration point in opposite directions.', af: 'Op pad op raak die bal elke sekonde 9,8 m·s⁻¹ stadiger: die snelheid en die versnelling wys in teenoorgestelde rigtings.' },
    capTop: { en: 'At the highest point the velocity is zero for an instant, but the acceleration is still 9.8 m·s⁻² downward.', af: 'By die hoogste punt is die snelheid vir ’n oomblik nul, maar die versnelling is steeds 9,8 m·s⁻² afwaarts.' },
    capDown: { en: 'Coming down, the ball speeds up by 9.8 m·s⁻¹ every second: the dots get further apart.', af: 'Op pad af raak die bal elke sekonde 9,8 m·s⁻¹ vinniger: die kolletjies kom verder uitmekaar.' },
    capLand: { en: 'The ball landed after {t} s at {v} m·s⁻¹ downward. The acceleration was 9.8 m·s⁻² downward the whole time.', af: 'Die bal het ná {t} s teen {v} m·s⁻¹ afwaarts geland. Die versnelling was die hele tyd 9,8 m·s⁻² afwaarts.' },
    capCmp: { en: ' The dropped ball took {t2} s: both had the same acceleration, so the one thrown down simply started faster.', af: ' Die bal wat laat val is, het {t2} s geneem: albei het dieselfde versnelling gehad, die afgegooide een het net vinniger begin.' },
  };
  const S = { dir: 'up', vi: 15, h0: 0, posUp: true, gr: 'v', cmp: false, t: 0, run: false, done: false };

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 400 : Math.max(380, Math.min(440, Math.round(w * 0.55))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.time, unit: 's' });
  const ro = MLX.readout(prim.el, [['h', T.height], ['v', T.vel], ['top', T.top], ['tf', T.flight], ['vf', T.impact]]);
  const c1 = MLX.card(ui.side, null);
  const segD = MLX.seg(c1, { label: T.throwL, options: [['up', T.up], ['drop', T.drop], ['down', T.down]], value: S.dir, onChange: (v) => { S.dir = v; if (v !== 'up' && S.h0 === 0) { S.h0 = 20; slH.set(20); } reset(); } });
  const slV = MLX.slider(c1, { label: T.vi, min: 1, max: 30, value: S.vi, fmt: (v) => num(S.dir === 'drop' ? 0 : v, 0) + ' m·s⁻¹', onInput: (v) => { S.vi = v; reset(); } });
  const slH = MLX.slider(c1, { label: T.h0, min: 0, max: 60, step: 5, value: S.h0, fmt: (v) => v + ' m', onInput: (v) => { S.h0 = v; if (S.dir !== 'up' && v === 0) { S.h0 = 5; slH.set(5); } reset(); } });
  const bRow = MLX.h('div', { class: 'mlx-btns' }); c1.appendChild(bRow);
  const goB = MLX.button(bRow, T.go, () => { if (S.done) reset(); S.run = !S.run; label(); if (S.run) anim.start(); }, 'primary');
  MLX.button(bRow, T.reset, () => reset());
  const c2 = MLX.card(ui.side, null);
  MLX.seg(c2, { label: T.pos, options: [[true, T.pUp], [false, T.pDown]], value: true, onChange: (v) => { S.posUp = v; update(); } });
  const segG = MLX.seg(c2, { label: T.graph, options: [['x', T.gx], ['v', T.gv], ['a', T.ga]], value: S.gr, onChange: (v) => { S.gr = v; update(); } });
  MLX.check(c2, { label: T.compare, value: false, onChange: (v) => { S.cmp = v; update(); } });
  function label() { goB.textContent = L(S.run ? T.pause : S.t > 0 && !S.done ? T.resume : T.go); }
  function reset() { S.t = 0; S.run = false; S.done = false; label(); slV.set(S.vi); update(); }

  const v0 = () => S.dir === 'up' ? S.vi : S.dir === 'drop' ? 0 : -S.vi;            // up positive
  const tFlight = (vi, h) => (vi + Math.sqrt(vi * vi + 2 * G * h)) / G;
  const yAt = (vi, h, t) => h + vi * t - 0.5 * G * t * t, vAt = (vi, t) => vi - G * t;
  const sg = () => S.posUp ? 1 : -1;
  const f1 = (v) => num(v, 1), f2 = (v) => num(v, 2);

  const anim = MLX.loop(ui.cv.el, (dt) => {
    if (!S.run) { anim.stop(); return; }
    S.t += dt; const tf = tFlight(v0(), S.h0), tEnd = S.cmp ? Math.max(tf, Math.sqrt(2 * S.h0 / G)) : tf;
    if (S.t >= tEnd) { S.t = tEnd; S.run = false; S.done = true; label(); }
    update();
  });

  function update() {
    const vi = v0(), tf = tFlight(vi, S.h0), t = Math.min(S.t, tf), y = Math.max(0, yAt(vi, S.h0, t)), v = vAt(vi, t);
    prim.set(f2(S.t));
    ro.set('h', f1(y) + ' m');
    const vs = v * sg();
    ro.set('v', (Math.abs(v) < 0.05 ? f1(0) : (vs > 0 ? '+' : '−') + f1(Math.abs(v))) + ' m·s⁻¹' + (Math.abs(v) < 0.05 ? '' : ' (' + L(v > 0 ? T.upw : T.dnw) + ')'));
    ro.set('top', f1(S.h0 + Math.max(0, vi) ** 2 / (2 * G)) + ' m');
    ro.set('tf', f2(tf) + ' s');
    ro.set('vf', f1(Math.abs(vAt(vi, tf))) + ' m·s⁻¹ ' + L(T.dnw));
    let cap = T.capReady;
    if (S.done || S.t >= tf) {
      cap = L(T.capLand).replace('{t}', f2(tf)).replace('{v}', f1(Math.abs(vAt(vi, tf))));
      if (S.cmp && S.h0 > 0) cap += L(T.capCmp).replace('{t2}', f2(Math.sqrt(2 * S.h0 / G)));
    } else if (S.t > 0) cap = Math.abs(v) < 0.6 && vi > 0 ? T.capTop : v > 0 ? T.capUp : T.capDown;
    ui.setCaption(cap);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. t = ' + f2(S.t) + ' s, ' + L(T.height).toLowerCase() + ' ' + f1(y) + ' m.');
    ui.cv.draw();
  }
  MLX.onTheme(() => ui.cv.draw());

  let c, ctx;
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    const small = W < 640, colW = small ? Math.round(W * 0.36) : Math.round(W * 0.34);
    const vi = v0(), tf = tFlight(vi, S.h0), t = Math.min(S.t, tf);
    const yTop = S.h0 + Math.max(0, vi) ** 2 / (2 * G), yMax = Math.max(10, yTop * 1.08);
    const st = MLX.ticks(0, yMax, 5).step, yScale = Math.ceil(yMax / st - 1e-9) * st, tk = MLX.ticks(0, yScale, 5), top = 26, gnd = H - 30, Ys = (y) => gnd - (y / yScale) * (gnd - top);
    // height scale
    ctx.strokeStyle = c.lineHard; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(34, top); ctx.lineTo(34, gnd); ctx.stroke();
    tk.values.forEach(v => { ctx.beginPath(); ctx.moveTo(30, Ys(v)); ctx.lineTo(34, Ys(v)); ctx.stroke(); text(ctx, num(v, 0), 27, Ys(v) + 4, { size: 11, mono: true, align: 'right', color: c.text3 }); });
    text(ctx, 'm', 34, top - 8, { size: 11, align: 'center', color: c.text3 });
    // ground and tower
    ctx.fillStyle = c.light ? '#c9b48a' : '#3a3222'; ctx.fillRect(38, gnd, colW - 38, 6);
    text(ctx, L(T.ground), colW - 4, gnd + 20, { size: 11, align: 'right', color: c.text3 });
    const bx = 44, bw = Math.max(18, colW * 0.22);
    if (S.h0 > 0) { ctx.fillStyle = c.light ? 'rgba(22,24,29,0.10)' : 'rgba(255,255,255,0.08)'; ctx.fillRect(bx, Ys(S.h0), bw, gnd - Ys(S.h0)); ctx.strokeStyle = c.line; ctx.strokeRect(bx, Ys(S.h0), bw, gnd - Ys(S.h0)); ctx.save(); ctx.beginPath(); ctx.rect(bx, Ys(S.h0), bw, gnd - Ys(S.h0)); ctx.clip(); for (let yy = gnd - 8, r = 0; yy > Ys(S.h0) - 8; yy -= 8, r++) for (let xx = bx - (r % 2 ? 7 : 0); xx < bx + bw; xx += 14) { ctx.fillStyle = MLX.art.mix('#a4664a', '#7d4632', ((r * 5 + Math.round(xx - bx)) % 7) / 7); ctx.fillRect(xx + 0.6, yy + 0.6, 12.8, 6.8); } ctx.restore(); }
    const ballX = bx + bw + Math.max(14, colW * 0.16), ghostX = ballX + Math.max(22, colW * 0.2);
    // strobe dots every 0.1 s
    ctx.fillStyle = c.accent;
    for (let s = 0; s <= t + 1e-9; s += 0.1) { ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.arc(ballX, Ys(Math.max(0, yAt(vi, S.h0, s))), 2.6, 0, Math.PI * 2); ctx.fill(); }
    ctx.globalAlpha = 1;
    if (yTop > S.h0 + 0.2) { ctx.strokeStyle = c.text3; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(ballX - 12, Ys(yTop)); ctx.lineTo(colW, Ys(yTop)); ctx.stroke(); ctx.setLineDash([]); text(ctx, L(T.top), colW - 2, Ys(yTop) - 5, { size: 10, align: 'right', color: c.text3 }); }
    // the ball, with velocity (blue) and acceleration (amber) arrows
    const yb = Ys(Math.max(0, yAt(vi, S.h0, t))), v = vAt(vi, t);
    MLX.art.ball(ctx, ballX, yb - 8, 8, '#e8892f');
    if (!(S.done || S.t >= tf)) {
      arrow(ballX - 14, yb - 7, -v * 2.2, '#3b82f6'); arrow(ballX + 14, yb - 7, 9.8 * 2.2, c.warn);
    }
    if (S.cmp && S.h0 > 0) {
      const tg = Math.min(S.t, Math.sqrt(2 * S.h0 / G)), yg = Ys(Math.max(0, S.h0 - 0.5 * G * tg * tg));
      ctx.strokeStyle = c.text2; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ghostX, yg - 7, 6.5, 0, Math.PI * 2); ctx.stroke();
      text(ctx, L(T.dropped), ghostX, Math.min(gnd - 20, yg + 12), { size: 10, align: 'center', color: c.text3 });
    }
    // graph
    const gx0 = colW + 10, tEnd = S.cmp && S.h0 > 0 ? Math.max(tf, Math.sqrt(2 * S.h0 / G)) : tf;
    const s = sg();
    let fn, lo, hi, title;
    if (S.gr === 'x') { fn = (vi2, h2, tt) => s * (Math.max(0, yAt(vi2, h2, tt)) - h2); const ext = [0, s * (yTop - S.h0), -s * S.h0]; lo = Math.min(...ext); hi = Math.max(...ext); title = T.xAx; }
    else if (S.gr === 'v') { fn = (vi2, h2, tt) => s * vAt(vi2, tt); const vf = vAt(vi, tf); lo = Math.min(s * vi, s * vf, 0); hi = Math.max(s * vi, s * vf, 0); title = T.vAx; }
    else { fn = () => -s * G; lo = Math.min(0, -s * G) - 2; hi = Math.max(0, -s * G) + 2; title = T.aAx; }
    if (hi - lo < 1) { hi += 1; lo -= 1; }
    const pad = (hi - lo) * 0.08;
    const ax = MLX.axes(ctx, { x0: gx0, y0: 4, w: W - gx0, h: H - 4, xMin: 0, xMax: Math.max(0.5, tEnd), yMin: lo - pad, yMax: hi + pad, xTitle: L(T.tAx), yTitle: L(title), xTicks: small ? 4 : 6, yTicks: 5 });
    ctx.strokeStyle = c.lineHard; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(ax.box.x0, ax.Y(0)); ctx.lineTo(ax.box.x1, ax.Y(0)); ctx.stroke();
    const curve = (vi2, h2, t0, t1, col, lw, dash) => {
      const tEndC = tFlight(vi2, h2); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.beginPath();
      for (let k = 0; k <= 120; k++) { const tt = t0 + (Math.min(t1, tEndC) - t0) * k / 120; const X = ax.X(tt), Y = ax.Y(fn(vi2, h2, tt)); k ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }
      ctx.stroke(); ctx.setLineDash([]);
    };
    curve(vi, S.h0, 0, tf, c.lineHard, 1.2, [4, 4]);
    if (S.cmp && S.h0 > 0) curve(0, S.h0, 0, Math.min(S.t, tEnd), c.text2, 1.6, [2, 3]);
    if (S.t > 0) { curve(vi, S.h0, 0, t, c.accent, 2.4); ctx.fillStyle = c.accent; ctx.beginPath(); ctx.arc(ax.X(t), ax.Y(fn(vi, S.h0, t)), 4.5, 0, Math.PI * 2); ctx.fill(); }
  }
  function arrow(x, y, len, col) {
    if (Math.abs(len) < 3) return;
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + len); ctx.stroke();
    const d = Math.sign(len); ctx.beginPath(); ctx.moveTo(x, y + len + d * 6); ctx.lineTo(x - 5, y + len); ctx.lineTo(x + 5, y + len); ctx.closePath(); ctx.fill();
  }

  window.Projectile = { S, update, tFlight, v0, set(o) { Object.assign(S, o); if (o.dir) segD.set(o.dir); if ('h0' in o) slH.set(o.h0); if ('vi' in o) slV.set(o.vi); if (o.gr) segG.set(o.gr); update(); },
    frames(n) { for (let k = 0; k < n && S.run; k++) { S.t += 1 / 60; const tf = tFlight(v0(), S.h0), tEnd = S.cmp ? Math.max(tf, Math.sqrt(2 * S.h0 / G)) : tf; if (S.t >= tEnd) { S.t = tEnd; S.run = false; S.done = true; label(); } } update(); } };
  update();
});
