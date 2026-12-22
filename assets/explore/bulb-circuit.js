/* Gr8 Electric circuits — cells, bulbs (in series or in parallel), a variable resistor, a switch and an ammeter.
 * Model: each cell 1,5 V with no internal resistance; each bulb 5 Ω (treated as constant); the variable
 * resistor 0–20 Ω is in series with the battery.
 *   series:   I = V / (n·Rb + R),              every bulb carries I,   P = I²·Rb
 *   parallel: I = V / (Rb/n + R),              each bulb carries I/n
 * Brightness is shown as power compared with one bulb on one cell (0,45 W = 100%).
 * An unscrewed bulb breaks its path: in series the whole circuit stops; in parallel the other branches stay on.
 * Symbols follow the textbook (SANS) style: cell = long thin plate (+) and short thick plate (−), bulb = circle
 * with a cross, resistor = rectangle (with an arrow for a variable resistor), ammeter = circle with A.
 * Conventional current flows from + to − outside the battery; the moving dots go faster when the current is bigger.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text } = MLX;
  const T = {
    aria: { en: 'A circuit diagram with cells, bulbs, a variable resistor, a switch and an ammeter', af: '\'n Stroombaandiagram met selle, gloeilampe, \'n veranderlike resistor, \'n skakelaar en \'n ammeter' },
    I: { en: 'Current (ammeter)', af: 'Stroom (ammeter)' }, V: { en: 'Battery voltage', af: 'Batteryspanning' }, Rt: { en: 'Total resistance', af: 'Totale weerstand' },
    br: { en: 'Brightness of each bulb', af: 'Helderheid van elke gloeilamp' },
    build: { en: 'Build the circuit', af: 'Bou die stroombaan' }, cells: { en: 'Cells (1,5 V each)', af: 'Selle (1,5 V elk)' }, bulbs: { en: 'Bulbs', af: 'Gloeilampe' },
    how: { en: 'Connect the bulbs', af: 'Verbind die gloeilampe' }, ser: { en: 'In series', af: 'In serie' }, par: { en: 'In parallel', af: 'In parallel' },
    R: { en: 'Variable resistor', af: 'Veranderlike resistor' }, sw: { en: 'Switch', af: 'Skakelaar' }, closed: { en: 'Close the switch', af: 'Sluit die skakelaar' }, opened: { en: 'Open the switch', af: 'Open die skakelaar' },
    unscrew: { en: 'Unscrew bulb 1', af: 'Skroef gloeilamp 1 uit' }, screw: { en: 'Put bulb 1 back', af: 'Sit gloeilamp 1 terug' },
    off: { en: 'off', af: 'af' }, gone: { en: 'removed', af: 'verwyder' }, one: { en: '100% = one bulb on one cell', af: '100% = een gloeilamp op een sel' },
    capOpen: { en: 'The switch is open: there is a gap in the circuit, so no current flows and the bulbs are off.', af: 'Die skakelaar is oop: daar is \'n gaping in die stroombaan, dus vloei geen stroom nie en die gloeilampe is af.' },
    capSerBroken: { en: 'In series there is only one path. Unscrewing one bulb breaks it, so every bulb goes off.', af: 'In serie is daar net een pad. As een gloeilamp uitgeskroef word, word dit onderbreek, dus gaan elke gloeilamp af.' },
    capParBroken: { en: 'In parallel each bulb has its own path. Unscrewing one bulb leaves the other paths complete, so the others stay on.', af: 'In parallel het elke gloeilamp sy eie pad. As een gloeilamp uitgeskroef word, bly die ander paaie volledig, dus bly die ander aan.' },
    capSer: { en: 'In series the same current flows through every bulb. More bulbs in series means more resistance, less current and dimmer bulbs.', af: 'In serie vloei dieselfde stroom deur elke gloeilamp. Meer gloeilampe in serie beteken meer weerstand, minder stroom en dowwer gloeilampe.' },
    capPar: { en: 'In parallel the current splits between the branches. Each bulb gets the full battery voltage, so the bulbs stay bright, but the battery must supply more current.', af: 'In parallel verdeel die stroom tussen die takke. Elke gloeilamp kry die volle batteryspanning, dus bly die gloeilampe helder, maar die battery moet meer stroom lewer.' },
    capR: { en: 'More resistance in the circuit: less current flows, so the bulbs are dimmer.', af: 'Meer weerstand in die stroombaan: minder stroom vloei, dus is die gloeilampe dowwer.' },
  };
  const VC = 1.5, RB = 5, P0 = VC * VC / RB;
  const S = { cells: 1, n: 2, par: false, R: 0, closed: true, broken: false, phase: 0, lastR: 0 };

  function solve() {
    const V = S.cells * VC, n = S.n;
    const working = S.broken ? n - 1 : n;
    let I = 0, Ib = new Array(n).fill(0), Rt = Infinity;
    if (S.closed) {
      if (!S.par) { if (!S.broken) { Rt = n * RB + S.R; I = V / Rt; Ib = Ib.map(() => I); } }
      else if (working > 0) { Rt = RB / working + S.R; I = V / Rt; Ib = Ib.map((_, i) => (S.broken && i === 0) ? 0 : I / working); }
    }
    return { V, I, Ib, Rt, P: Ib.map(i => i * i * RB / P0) };
  }

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 560 : Math.max(380, Math.min(440, Math.round(w * 0.46))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.I, unit: 'A' });
  const ro = MLX.readout(prim.el, [['v', T.V], ['r', T.Rt], ['b', T.br]]);
  const c1 = MLX.card(ui.side, T.build);
  MLX.slider(c1, { label: T.cells, min: 1, max: 3, step: 1, value: S.cells, fmt: (v) => v + ' (' + num(v * VC, 1) + ' V)', onInput: (v) => { S.cells = v; update(); } });
  MLX.slider(c1, { label: T.bulbs, min: 1, max: 3, step: 1, value: S.n, onInput: (v) => { S.n = v; update(); } });
  MLX.seg(c1, { label: T.how, options: [['s', T.ser], ['p', T.par]], value: 's', onChange: (v) => { S.par = v === 'p'; update(); } });
  MLX.slider(c1, { label: T.R, min: 0, max: 20, step: 1, value: S.R, fmt: (v) => v + ' Ω', onInput: (v) => { S.R = v; S.lastR = performance.now(); update(); } });
  const bt = MLX.h('div', { class: 'mlx-btns' }); c1.appendChild(bt);
  const bSw = MLX.button(bt, T.opened, () => { S.closed = !S.closed; update(); }, 'primary');
  const bBr = MLX.button(bt, T.unscrew, () => { S.broken = !S.broken; update(); });

  function tick(dt) { if (!MLX.reducedMotion) { S.phase += dt; ui.cv.draw(); } }
  MLX.loop(ui.cv.el, tick).start();
  MLX.onTheme(() => ui.cv.draw());

  let c, ctx, sol;
  const pal = () => c.light ? { wire: '#2b2f36', dot: '#c2410c', glow: '255,196,0' } : { wire: '#c9d1dc', dot: '#f5a524', glow: '255,214,90' };
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); sol = solve(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    const phone = W < 640;
    if (phone) { circuit(0, 0, W, 360); ctx.strokeStyle = c.line; ctx.beginPath(); ctx.moveTo(14, 360.5); ctx.lineTo(W - 14, 360.5); ctx.stroke(); bars(0, 366, W, H - 370); }
    else { const cw = Math.round(W * 0.66); circuit(0, 0, cw, H); ctx.strokeStyle = c.line; ctx.beginPath(); ctx.moveTo(cw + 0.5, 14); ctx.lineTo(cw + 0.5, H - 14); ctx.stroke(); bars(cw, 0, W - cw, H); }
  }

  function circuit(x0, y0, w, h) {
    const P = pal(), n = S.n, gapB = 58;
    const Lx = x0 + 48, Rx = x0 + w - 48, Ty = y0 + 56;
    const stack = S.par ? (n - 1) * gapB : 0;
    const By = Math.min(y0 + h - 40 - stack, Ty + 190);
    ctx.lineWidth = 2; ctx.strokeStyle = P.wire;
    const I = sol.I;
    // battery: cells across the top, left of centre; + plate on the right
    const cx = x0 + w * 0.36, cellW = 22, bw = S.cells * cellW, bx1 = cx - bw / 2, bx2 = cx + bw / 2;
    // switch on the top right
    const sx = x0 + w * 0.68;
    // bulbs along the bottom (series) or in stacked branches (parallel)
    const xa = x0 + w * 0.3, xb = x0 + w * 0.7;
    // wires with moving dots: [x1,y1,x2,y2,current]
    const segs = [[bx2, Ty, sx - 18, Ty, I], [sx + 18, Ty, Rx, Ty, I], [Rx, Ty, Rx, By, I]];
    if (!S.par) {
      const xs = bulbXs(xa, xb, n);
      segs.push([Rx, By, xs[n - 1] + 14, By, I]);
      for (let i = n - 1; i > 0; i--) segs.push([xs[i] - 14, By, xs[i - 1] + 14, By, I]);
      segs.push([xs[0] - 14, By, Lx, By, I]);
    } else {
      const bm = (xa + xb) / 2;
      segs.push([Rx, By, xb, By, I]);
      for (let k = 0; k < n; k++) {
        const y = By + k * gapB, Ik = sol.Ib[k];
        segs.push([xb, y, bm + 14, y, Ik], [bm - 14, y, xa, y, Ik]);
        if (k < n - 1) {
          const below = sol.Ib.slice(k + 1).reduce((a, b) => a + b, 0);
          segs.push([xb, y, xb, y + gapB, below], [xa, y + gapB, xa, y, below]);
        }
      }
      segs.push([xa, By, Lx, By, I]);
    }
    segs.push([Lx, By, Lx, Ty, I], [Lx, Ty, bx1, Ty, I]);
    segs.forEach(([a, b, cc, d]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(cc, d); ctx.stroke(); });
    // junction dots in parallel
    if (S.par) { ctx.fillStyle = P.wire; [[xa, By], [xb, By]].forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y, 3.5, 0, Math.PI * 2); ctx.fill(); }); }
    // moving charge dots: spacing 16 px, speed ∝ current
    if (I > 0) {
      ctx.fillStyle = P.dot;
      segs.forEach(([a, b, cc, d, Ik]) => {
        if (Ik <= 0) return;
        const len = Math.hypot(cc - a, d - b), off = (S.phase * 90 * Ik / 0.3) % 16;
        for (let s = off; s < len; s += 16) { const f = s / len; ctx.beginPath(); ctx.arc(a + (cc - a) * f, b + (d - b) * f, 2.4, 0, Math.PI * 2); ctx.fill(); }
      });
    }
    // components drawn over the wires
    cells(bx1, Ty, P);
    sw(sx, Ty, P);
    ammeter(Rx, (Ty + By) / 2, P);
    resistor(Lx, (Ty + By) / 2, P);
    if (!S.par) bulbXs(xa, xb, n).forEach((x, i) => bulb(x, By, i, P));
    else for (let k = 0; k < n; k++) bulb((xa + xb) / 2, By + k * gapB, k, P);
  }
  const bulbXs = (xa, xb, n) => n === 1 ? [(xa + xb) / 2] : Array.from({ length: n }, (_, i) => xa + (xb - xa) * i / (n - 1));
  function clear(x, y, w, h) { ctx.fillStyle = c.stage; ctx.fillRect(x, y, w, h); }
  function cells(x, y, P) {
    clear(x - 2, y - 18, S.cells * 22 + 4, 36);
    ctx.strokeStyle = P.wire;
    for (let i = 0; i < S.cells; i++) {
      const cx = x + i * 22 + 11;
      ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx - 3, y - 7); ctx.lineTo(cx - 3, y + 7); ctx.stroke();   // short thick: −
      ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx + 4, y - 15); ctx.lineTo(cx + 4, y + 15); ctx.stroke(); // long thin: +
      if (i < S.cells - 1) { ctx.beginPath(); ctx.moveTo(cx + 4, y); ctx.lineTo(cx + 19, y); ctx.stroke(); }
    }
    ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 2, y); ctx.lineTo(x + 8, y); ctx.stroke();
    text(ctx, '−', x + 2, y - 20, { size: 14, align: 'center', color: c.text2 });
    text(ctx, '+', x + S.cells * 22 - 4, y - 20, { size: 14, align: 'center', color: c.text2 });
    text(ctx, num(S.cells * VC, 1) + ' V', x + S.cells * 11, y + 32, { size: 12, mono: true, align: 'center', color: c.text3 });
  }
  function sw(x, y, P) {
    clear(x - 18, y - 22, 36, 30);
    ctx.strokeStyle = P.wire; ctx.lineWidth = 2; ctx.fillStyle = P.wire;
    [x - 16, x + 16].forEach(px => { ctx.beginPath(); ctx.arc(px, y, 3, 0, Math.PI * 2); ctx.fill(); });
    ctx.beginPath(); ctx.moveTo(x - 16, y);
    if (S.closed) ctx.lineTo(x + 16, y); else ctx.lineTo(x + 12, y - 16);
    ctx.stroke();
    text(ctx, T.sw, x, y + 22, { size: 12, align: 'center', color: c.text3 });
  }
  function ammeter(x, y, P) {
    clear(x - 15, y - 15, 30, 30);
    ctx.strokeStyle = P.wire; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2); ctx.stroke();
    text(ctx, 'A', x, y + 5, { size: 14, weight: 700, align: 'center', color: c.ink });
    text(ctx, num(sol.I, 2) + ' A', x - 20, y + 5, { size: 12, mono: true, align: 'right', color: c.text2 });
  }
  function resistor(x, y, P) {
    clear(x - 9, y - 22, 18, 44);
    ctx.strokeStyle = P.wire; ctx.lineWidth = 2; ctx.strokeRect(x - 8, y - 20, 16, 40);
    ctx.beginPath(); ctx.moveTo(x - 16, y + 16); ctx.lineTo(x + 14, y - 16); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 14, y - 16); ctx.lineTo(x + 6, y - 14); ctx.moveTo(x + 14, y - 16); ctx.lineTo(x + 12, y - 8); ctx.stroke();
    text(ctx, S.R + ' Ω', x + 16, y + 5, { size: 12, mono: true, color: c.text2 });
  }
  function bulb(x, y, i, P) {
    const gone = S.broken && i === 0, p = sol.P[i];
    clear(x - 14, y - 14, 28, 28);
    if (!gone && p > 0.001) {
      const r = 14 + 26 * Math.sqrt(Math.min(4, p)) / 2;
      const g = ctx.createRadialGradient(x, y, 2, x, y, r);
      g.addColorStop(0, `rgba(${P.glow},${Math.min(0.95, 0.25 + 0.5 * Math.sqrt(p))})`); g.addColorStop(1, `rgba(${P.glow},0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = gone ? c.text3 : P.wire; ctx.lineWidth = 2; ctx.setLineDash(gone ? [3, 3] : []);
    ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.stroke();
    if (!gone) { const d = 12 * Math.SQRT1_2; ctx.beginPath(); ctx.moveTo(x - d, y - d); ctx.lineTo(x + d, y + d); ctx.moveTo(x + d, y - d); ctx.lineTo(x - d, y + d); ctx.stroke(); }
    ctx.setLineDash([]);
    text(ctx, String(i + 1), x, y - 18, { size: 12, mono: true, align: 'center', color: c.text3 });
  }

  function bars(x0, y0, w, h) {
    const P = pal(), pad = 20;
    text(ctx, T.br, x0 + pad, y0 + 26, { size: 12, color: c.text2 });
    text(ctx, T.one, x0 + pad, y0 + 44, { size: 12, color: c.text3 });
    const top = y0 + 64, bot = y0 + h - 34, n = S.n, bw = Math.min(46, (w - 2 * pad) / (n * 1.6));
    // scale: the smallest of 100%, 200%, 400%, 1000% that fits the brightest bulb
    const max = [1, 2, 4, 10].find(m => m >= Math.max(...sol.P) * 1.1) || 10;
    const Y = (v) => bot - Math.min(1, v / max) * (bot - top);
    ctx.strokeStyle = c.lineSoft; ctx.lineWidth = 1;
    [0.25, 0.5, 0.75, 1].map(f => f * max).forEach(v => { ctx.beginPath(); ctx.moveTo(x0 + pad + 30, Y(v)); ctx.lineTo(x0 + w - pad, Y(v)); ctx.stroke(); text(ctx, num(v * 100, 0) + '%', x0 + pad + 26, Y(v) + 4, { size: 12, mono: true, align: 'right', color: c.text3 }); });
    ctx.strokeStyle = c.lineHard; ctx.beginPath(); ctx.moveTo(x0 + pad + 30, bot); ctx.lineTo(x0 + w - pad, bot); ctx.stroke();
    const span = w - 2 * pad - 40;
    for (let i = 0; i < n; i++) {
      const bx = x0 + pad + 40 + span * (i + 0.5) / n - bw / 2, v = sol.P[i];
      ctx.fillStyle = `rgba(${P.glow},0.85)`; ctx.fillRect(bx, Y(v), bw, bot - Y(v));
      text(ctx, S.broken && i === 0 ? L(T.gone) : v < 0.001 ? L(T.off) : num(100 * v, 0) + '%', bx + bw / 2, Math.min(Y(v), bot) - 6, { size: 12, mono: true, align: 'center', color: c.text });
      text(ctx, (MLX.af ? 'lamp ' : 'bulb ') + (i + 1), bx + bw / 2, bot + 18, { size: 12, align: 'center', color: c.text3 });
    }
  }

  function update() {
    sol = solve();
    prim.set(num(sol.I, 2));
    ro.set('v', num(sol.V, 1) + ' V');
    ro.set('r', isFinite(sol.Rt) ? num(sol.Rt, 1) + ' Ω' : '—');
    ro.set('b', sol.P.map((p, i) => S.broken && i === 0 ? '—' : num(100 * p, 0) + '%').join(' · '));
    bSw.textContent = L(S.closed ? T.opened : T.closed);
    bBr.textContent = L(S.broken ? T.screw : T.unscrew);
    let cap;
    if (!S.closed) cap = T.capOpen;
    else if (S.broken) cap = S.par ? T.capParBroken : T.capSerBroken;
    else if (S.R > 0 && performance.now() - S.lastR < 4000) cap = T.capR;
    else cap = S.par ? T.capPar : T.capSer;
    ui.setCaption(cap);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + S.cells + ' × 1.5 V, ' + S.n + ' ' + L(S.par ? T.par : T.ser) + ', ' + S.R + ' Ω: ' + num(sol.I, 2) + ' A.');
    ui.cv.draw();
  }
  update();
  window.BulbCircuit = { set: (o) => { Object.assign(S, o); update(); }, solve, state: S };
});
