/* Gr12 Motion graphs of a bouncing ball. Ball dropped from height h₀ (no air friction), a = 9,8 m·s⁻² downward in the air.
 *  Impact speed v = √(2·g·h). Each bounce keeps a chosen share of the speed: 100% elastic, less is inelastic, 0% no rebound.
 *  Height after the bounce = v²/2g, so the share of height (and Ek) kept is the speed share squared.
 *  Contact time is drawn as 0,02 s: v jumps almost straight up and a shows a short, very large spike (cut off).
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root'); if (!root) return;
  const { L, num, text } = MLX, g = 9.8, DT = 0.02, TMAX = 3;
  const T = {
    aria: { en: 'Graphs of a bouncing ball', af: 'Grafieke van ’n bal wat bons' }, h: { en: 'Drop height', af: 'Valhoogte' }, e: { en: 'Speed kept at each bounce', af: 'Spoed behou by elke bons' },
    pos: { en: 'Positive direction', af: 'Positiewe rigting' }, up: { en: 'Up', af: 'Op' }, down: { en: 'Down', af: 'Af' }, drop: { en: 'Drop the ball', af: 'Laat val die bal' }, pause: { en: 'Pause', af: 'Pouseer' }, go: { en: 'Continue', af: 'Gaan voort' },
    vi: { en: 'Speed just before impact', af: 'Spoed net voor impak' }, vr: { en: 'Speed just after', af: 'Spoed net daarna' }, h1: { en: 'Height after the bounce', af: 'Hoogte ná die bons' }, ek: { en: 'Kinetic energy lost', af: 'Kinetiese energie verloor' }, ty: { en: 'Collision', af: 'Botsing' },
    el: { en: 'elastic', af: 'elasties' }, inel: { en: 'inelastic', af: 'onelasties' }, t: { en: 'time (s)', af: 'tyd (s)' }, y: { en: 'y (m)', af: 'y (m)' }, v: { en: 'v (m·s⁻¹)', af: 'v (m·s⁻¹)' }, a: { en: 'a (m·s⁻²)', af: 'a (m·s⁻²)' }, time: { en: 'Time', af: 'Tyd' },
    air: { en: 'In the air the only force is the weight: a is the same going up, at the top and coming down, so all the sloping lines on the v–t graph are parallel.', af: 'In die lug is die enigste krag die gewig: a is dieselfde op pad op, bo en op pad af, dus is al die skuins lyne op die v–t-grafiek ewewydig.' },
    hit: { en: 'Bounce: the floor pushes up hard for a very short time, so v changes sign almost instantly.', af: 'Bons: die vloer stoot vir ’n baie kort tyd hard op, dus verander v byna oombliklik van teken.' },
    top: { en: 'At the top v = 0, but the acceleration is still 9.8 m·s⁻² downward.', af: 'Bo is v = 0, maar die versnelling is steeds 9,8 m·s⁻² afwaarts.' },
    rest: { en: 'No rebound: the ball stays on the floor, with v = 0 and a = 0.', af: 'Geen terugbons nie: die bal bly op die vloer, met v = 0 en a = 0.' },
  };
  const S = { h: 1.8, e: 70, sg: 1, t: 0, run: false };
  // segments: air {t0,t1,y0,v0} and contact {t0,t1,v0,v1}, up positive
  function segs() {
    const out = [{ k: 'air', t0: 0, t1: Math.sqrt(2 * S.h / g), y0: S.h, v0: 0 }]; let t = out[0].t1, v = Math.sqrt(2 * g * S.h);
    while (t < TMAX) {
      const u = v * S.e / 100; if (u < 0.35) { out.push({ k: 'hit', t0: t, t1: t + DT, v0: -v, v1: 0 }, { k: 'rest', t0: t + DT, t1: 99 }); break; }
      out.push({ k: 'hit', t0: t, t1: t + DT, v0: -v, v1: u }, { k: 'air', t0: t + DT, t1: t + DT + 2 * u / g, y0: 0, v0: u }); t += DT + 2 * u / g; v = u;
    }
    return out;
  }
  let sg = segs();
  function at(t) { const s = sg.find(q => t < q.t1) || sg[sg.length - 1], d = t - s.t0; return s.k === 'air' ? { k: 'air', y: Math.max(0, s.y0 + s.v0 * d - g * d * d / 2), v: s.v0 - g * d, a: -g } : s.k === 'hit' ? { k: 'hit', y: 0, v: s.v0 + (s.v1 - s.v0) * d / DT, a: (s.v1 - s.v0) / DT } : { k: 'rest', y: 0, v: 0, a: 0 }; }
  const ui = MLX.layout(root, { height: w => w < 640 ? 400 : 470, ariaLabel: T.aria, draw }); ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.vi, unit: 'm·s⁻¹' }), ro = MLX.readout(prim.el, [['r', T.vr], ['h', T.h1], ['e', T.ek], ['c', T.ty]]);
  const c = MLX.card(ui.side);
  const sH = MLX.slider(c, { label: T.h, min: 0.6, max: 3, step: 0.1, value: S.h, fmt: v => num(v, 1) + ' m', onInput: v => { S.h = v; reset(); } });
  const sE = MLX.slider(c, { label: T.e, min: 0, max: 100, step: 5, value: S.e, fmt: v => v + '%', onInput: v => { S.e = v; reset(); } });
  MLX.seg(c, { label: T.pos, options: [[1, T.up], [-1, T.down]], value: S.sg, onChange: v => { S.sg = v; update(); } });
  const btn = MLX.button(c, T.drop, () => { if (S.run) { S.run = false; lp.stop(); } else { if (S.t >= TMAX) S.t = 0; S.run = true; lp.start(); } update(); }, 'primary');
  const sT = MLX.slider(c, { label: T.time, min: 0, max: TMAX, step: 0.01, value: 0, fmt: v => num(v, 2) + ' s', onInput: v => { S.t = v; S.run = false; lp.stop(); update(); } });
  const lp = MLX.loop(ui.cv.el, dt => { S.t += dt * 0.6; if (S.t >= TMAX) { S.t = TMAX; S.run = false; lp.stop(); } sT.set(S.t); update(); });
  function reset() { sg = segs(); S.t = 0; S.run = false; lp.stop(); sT.set(0); update(); }
  let lastCap;
  function update() {
    const v = Math.sqrt(2 * g * S.h), u = v * S.e / 100, q = at(S.t);
    prim.set(num(v, 2)); ro.set('r', num(u, 2) + ' m·s⁻¹'); ro.set('h', num(u * u / 2 / g, 2) + ' m'); ro.set('e', num(100 - S.e * S.e / 100, 0) + '%'); ro.set('c', L(S.e === 100 ? T.el : T.inel));
    btn.textContent = L(S.run ? T.pause : S.t > 0 && S.t < TMAX ? T.go : T.drop);
    const near = sg.some(s => s.k === 'hit' && Math.abs(S.t - s.t0) < 0.05), cap = q.k === 'rest' ? T.rest : near ? T.hit : S.t > 0.3 && Math.abs(q.v) < 0.6 ? T.top : T.air;
    if (cap !== lastCap) ui.setCaption(lastCap = cap); ui.cv.draw();
  }
  MLX.onTheme(() => ui.cv.draw());
  function draw(x, W, H) {
    const c = MLX.colors(); x.fillStyle = c.stage; x.fillRect(0, 0, W, H);
    const bw = W < 640 ? 56 : 110, q = at(S.t), fl = H - 34, top = 26, Y = y => fl - 10 - y / 3 * (fl - top - 20);
    x.strokeStyle = c.lineHard; x.lineWidth = 2; x.beginPath(); x.moveTo(6, fl); x.lineTo(bw - 6, fl); x.stroke();
    x.setLineDash([3, 4]); x.lineWidth = 1; x.beginPath(); x.moveTo(6, Y(S.h)); x.lineTo(bw - 6, Y(S.h)); x.stroke(); x.setLineDash([]);
    x.fillStyle = c.accent; x.beginPath(); x.arc(bw / 2, Y(q.y), 10, 0, 7); x.fill();
    const vm = Math.ceil(Math.sqrt(2 * g * S.h) + 1), hh = (H - 6) / 3, s = S.sg;
    const G = [[T.y, s > 0 ? 0 : -S.h * 1.1, s > 0 ? S.h * 1.1 : 0, p => p.y * s], [T.v, -vm, vm, p => p.v * s], [T.a, s > 0 ? -15 : -30, s > 0 ? 30 : 15, p => p.a * s]];
    G.forEach(([ti, lo, hi, f], i) => {
      const A = MLX.axes(x, { x0: bw, y0: i * hh, w: W - bw, h: hh + (i === 2 ? 0 : 12), xMin: 0, xMax: TMAX, yMin: lo, yMax: hi, yTicks: 3, xTicks: 6, xTitle: i === 2 ? L(T.t) : '', yTitle: L(ti) });
      if (lo < 0 && hi > 0) { x.strokeStyle = c.lineHard; x.lineWidth = 1; x.beginPath(); x.moveTo(A.box.x0, A.Y(0)); x.lineTo(A.box.x1, A.Y(0)); x.stroke(); }
      x.save(); x.beginPath(); x.rect(A.box.x0, A.box.y0, A.box.x1 - A.box.x0, A.box.y1 - A.box.y0 + 2); x.clip();
      [[TMAX, c.lineHard, 1.5], [S.t, c.accent, 2.6]].forEach(([te, col, lw]) => { x.strokeStyle = col; x.lineWidth = lw; x.beginPath(); for (let t = 0; t <= te + 1e-9; t += 0.005) x.lineTo(A.X(t), A.Y(f(at(t)))); x.stroke(); });
      x.fillStyle = c.ink; x.beginPath(); x.arc(A.X(S.t), Math.max(A.box.y0, Math.min(A.box.y1, A.Y(f(q)))), 4.5, 0, 7); x.fill(); x.restore();
    });
  }
  window.Bounce = { S, at, segs, set(o) { Object.assign(S, o); sH.set(S.h); sE.set(S.e); sg = segs(); sT.set(S.t); update(); } };
  update();
});
