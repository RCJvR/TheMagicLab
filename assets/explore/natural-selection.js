/* Gr12 Darwinism and natural selection — the peppered moth (Biston betularia).
 *  Moths come in a light and a dark (melanic) form; the colour is inherited and no moth changes colour.
 *  Birds find moths that stand out against the bark more often. Bark brightness goes from 0,8 (clean, pale
 *  lichen) to 0,15 (soot); light moths are 0,85, dark moths 0,15. Chance of surviving the birds:
 *    s = 1 − 0,7 × |moth − bark|   for each form.
 *  Survivors breed, so next generation's share of dark moths is p' = p·s_dark / (p·s_dark + (1 − p)·s_light),
 *  with a little chance variation (a population of 400 moths). Over generations the better-camouflaged form
 *  becomes more common: natural selection. In Manchester dark moths went from about 2% (1848) to about 95%
 *  (1895); after clean-air laws the light form came back.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text } = MLX;
  const T = {
    aria: { en: 'Peppered moths resting on tree bark, and a graph of the share of dark moths over the generations', af: 'Peperskabmotte wat op boombas rus, en ’n grafiek van die deel donker motte oor die generasies' },
    pct: { en: 'Dark moths', af: 'Donker motte' }, pol: { en: 'Pollution (soot on the bark)', af: 'Besoedeling (roet op die bas)' }, start: { en: 'Dark moths at the start', af: 'Donker motte aan die begin' },
    next: { en: 'Next generation', af: 'Volgende generasie' }, run: { en: 'Run 20 generations', af: 'Loop 20 generasies' }, stop: { en: 'Stop', af: 'Stop' }, reset: { en: 'Reset', af: 'Herstel' },
    gen: { en: 'Generation', af: 'Generasie' }, light: { en: 'Light moths', af: 'Ligte motte' }, sD: { en: 'Survival chance: dark', af: 'Oorlewingskans: donker' }, sL: { en: 'Survival chance: light', af: 'Oorlewingskans: lig' },
    clean: { en: 'clean', af: 'skoon' }, sooty: { en: 'sooty', af: 'roetig' }, eaten: { en: '✕ eaten by birds', af: '✕ deur voëls gevreet' },
    gAx: { en: 'Generation', af: 'Generasie' }, yAx: { en: 'Dark moths (%)', af: 'Donker motte (%)' },
    cap0: { en: 'Each moth is light or dark from birth: no moth can change its colour. Press Next generation to let the birds hunt.', af: 'Elke mot is van geboorte af lig of donker: geen mot kan sy kleur verander nie. Druk Volgende generasie sodat die voëls kan jag.' },
    capD: { en: 'On dark, sooty bark the light moths stand out, so birds eat more of them. More dark moths survive to breed and pass on the dark colour, so each generation has a larger share of dark moths.', af: 'Op donker, roetige bas staan die ligte motte uit, dus vreet voëls meer van hulle. Meer donker motte oorleef om voort te plant en die donker kleur oor te dra, dus het elke generasie ’n groter deel donker motte.' },
    capL: { en: 'On clean, pale bark the dark moths stand out, so birds eat more of them. The light form survives better and becomes more common over the generations.', af: 'Op skoon, ligte bas staan die donker motte uit, dus vreet voëls meer van hulle. Die ligte vorm oorleef beter en word oor die generasies meer algemeen.' },
    capE: { en: 'Both forms are about equally hard to see, so neither has an advantage and the share changes only by chance.', af: 'Albei vorme is omtrent ewe moeilik om te sien, dus het nie een ’n voordeel nie en die deel verander net toevallig.' },
  };
  const S = { pol: 80, start: 5, gen: 0, hist: [], seed: 1, eaten: [], run: false, acc: 0 };
  let rnd = mulberry(7);
  function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 440 : Math.max(360, Math.min(420, Math.round(w * 0.5))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.pct, unit: '%' });
  const ro = MLX.readout(prim.el, [['g', T.gen], ['l', T.light], ['d', T.sD], ['s', T.sL]]);
  const c1 = MLX.card(ui.side, null);
  const slP = MLX.slider(c1, { label: T.pol, min: 0, max: 100, step: 5, value: S.pol, fmt: (v) => v + '%', minLabel: T.clean, maxLabel: T.sooty, onInput: (v) => { S.pol = v; S.eaten = []; update(); } });
  const slS = MLX.slider(c1, { label: T.start, min: 2, max: 98, value: S.start, fmt: (v) => v + '%', onInput: (v) => { S.start = v; reset(); } });
  const bRow = MLX.h('div', { class: 'mlx-btns' }); c1.appendChild(bRow);
  MLX.button(bRow, T.next, () => { stop(); if (S.pendingMoths) { S.moths = sample(); S.pendingMoths = false; } nextGen(); update(); }, 'primary');
  const runB = MLX.button(bRow, T.run, () => { if (S.run) stop(); else { S.run = true; S.left = 20; runB.textContent = L(T.stop); anim.start(); } });
  MLX.button(bRow, T.reset, () => reset());
  function stop() { S.run = false; runB.textContent = L(T.run); }
  function reset() { stop(); S.gen = 0; S.hist = [S.start / 100]; S.eaten = []; rnd = mulberry(7); S.moths = sample(); update(); }

  const bark = () => 0.8 - 0.65 * S.pol / 100;
  const surv = () => { const b = bark(); return { d: 1 - 0.7 * Math.abs(0.15 - b), l: 1 - 0.7 * Math.abs(0.85 - b) }; };
  const p = () => S.hist[S.hist.length - 1];
  // 36 moths shown on the bark: a sample of the population
  function sample() {
    const n = 36, nd = Math.round(p() * n), out = [];
    for (let k = 0; k < n; k++) out.push({ x: rnd(), y: rnd(), a: (rnd() - 0.5) * 0.8, dark: k < nd });
    return out;
  }
  function nextGen() {
    const s = surv(), q = p(), N = 400;
    // the birds hunt the moths that are shown
    S.eaten = S.moths.filter(m => rnd() > (m.dark ? s.d : s.l));
    let np = q * s.d / (q * s.d + (1 - q) * s.l);
    // chance variation in a population of N moths (normal approximation of the binomial)
    const sd = Math.sqrt(Math.max(1e-6, np * (1 - np) / N)), z = Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd());
    np = Math.min(0.999, Math.max(0.001, np + sd * z));
    S.hist.push(np); S.gen++;
    S.pendingMoths = true;
  }
  const anim = MLX.loop(ui.cv.el, (dt) => {
    if (!S.run) { anim.stop(); return; }
    S.acc += dt; if (S.acc < (MLX.reducedMotion ? 0.15 : 0.45)) return; S.acc = 0;
    if (S.pendingMoths) { S.moths = sample(); S.eaten = []; S.pendingMoths = false; }
    nextGen(); S.left--; if (S.left <= 0 || S.gen >= 60) stop();
    update();
  });

  function update() {
    const q = p(), s = surv();
    prim.set(num(q * 100, 0));
    ro.set('g', String(S.gen)); ro.set('l', num((1 - q) * 100, 0) + '%');
    ro.set('d', num(s.d * 100, 0) + '%'); ro.set('s', num(s.l * 100, 0) + '%');
    ui.setCaption(S.gen === 0 ? T.cap0 : Math.abs(s.d - s.l) < 0.06 ? T.capE : s.d > s.l ? T.capD : T.capL);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + L(T.gen) + ' ' + S.gen + ': ' + num(q * 100, 0) + '% ' + L(T.pct).toLowerCase() + '.');
    ui.cv.draw();
  }
  MLX.onTheme(() => ui.cv.draw());

  let c, ctx;
  function moth(x, y, a, dark, sz) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    const wing = dark ? '#262321' : '#e8e2d4', speck = dark ? '#3a3632' : '#7c766a';
    ctx.fillStyle = wing; ctx.beginPath(); ctx.moveTo(0, -sz * 0.3); ctx.lineTo(-sz, sz * 0.25); ctx.lineTo(-sz * 0.55, sz * 0.55); ctx.lineTo(0, sz * 0.25); ctx.lineTo(sz * 0.55, sz * 0.55); ctx.lineTo(sz, sz * 0.25); ctx.closePath(); ctx.fill();
    ctx.fillStyle = speck; [[-0.5, 0.2], [0.45, 0.25], [-0.3, 0.35], [0.25, 0.1]].forEach(([u, v]) => ctx.fillRect(u * sz, v * sz, 2, 2));
    ctx.fillStyle = dark ? '#151311' : '#5d574c'; ctx.fillRect(-1.5, -sz * 0.35, 3, sz * 0.7);
    ctx.restore();
  }
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    const small = W < 640, bw = small ? W - 16 : Math.round(W * 0.46), bh = small ? Math.round(H * 0.46) : H - 34, bx = 8, by = 8;
    // bark: brightness from the pollution level, with vertical grain
    const b = bark(), g0 = Math.round(255 * b), g = (d) => { const v = Math.max(0, Math.min(255, g0 + d)); return 'rgb(' + v + ',' + Math.round(v * 0.96) + ',' + Math.round(v * 0.88) + ')'; };
    ctx.fillStyle = g(0); MLX.roundRect(ctx, bx, by, bw, bh, 10); ctx.fill();
    ctx.save(); MLX.roundRect(ctx, bx, by, bw, bh, 10); ctx.clip();
    const gr = mulberry(3);
    for (let k = 0; k < 70; k++) { ctx.strokeStyle = g(gr() < 0.5 ? -28 : 18); ctx.lineWidth = 1 + gr() * 3; const x = bx + gr() * bw; ctx.beginPath(); ctx.moveTo(x, by); ctx.bezierCurveTo(x + 8, by + bh * 0.3, x - 8, by + bh * 0.7, x + 3, by + bh); ctx.stroke(); }
    if (S.pol < 40) for (let k = 0; k < 26; k++) { ctx.fillStyle = 'rgba(150,170,120,' + (0.25 * (1 - S.pol / 40)) + ')'; ctx.beginPath(); ctx.arc(bx + gr() * bw, by + gr() * bh, 6 + gr() * 12, 0, Math.PI * 2); ctx.fill(); }
    const sz = small ? 9 : 11;
    (S.moths || []).forEach(m => {
      const x = bx + 14 + m.x * (bw - 28), y = by + 14 + m.y * (bh - 28), gone = S.eaten.includes(m);
      ctx.globalAlpha = gone ? 0.35 : 1; moth(x, y, m.a, m.dark, sz); ctx.globalAlpha = 1;
      if (gone) { ctx.strokeStyle = '#e5484d'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(x - 7, y - 7); ctx.lineTo(x + 7, y + 7); ctx.moveTo(x + 7, y - 7); ctx.lineTo(x - 7, y + 7); ctx.stroke(); }
    });
    ctx.restore();
    if (S.eaten.length) text(ctx, L(T.eaten), bx + 6, by + bh + 16, { size: 11, color: c.text2 });
    // graph of % dark moths
    const gx = small ? 0 : bw + 16, gy = small ? by + bh + 22 : 0, gw = small ? W : W - gx, gh = small ? H - gy : H;
    const maxG = Math.max(20, Math.ceil(S.gen / 10) * 10);
    const ax = MLX.axes(ctx, { x0: gx, y0: gy, w: gw, h: gh, xMin: 0, xMax: maxG, yMin: 0, yMax: 100, xTitle: L(T.gAx), yTitle: L(T.yAx), xTicks: 5, yTicks: 4 });
    ctx.strokeStyle = c.accent; ctx.lineWidth = 2.2; ctx.beginPath();
    S.hist.forEach((v, k) => { const X = ax.X(k), Y = ax.Y(v * 100); k ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
    ctx.fillStyle = c.accent; S.hist.forEach((v, k) => { ctx.beginPath(); ctx.arc(ax.X(k), ax.Y(v * 100), 2.6, 0, Math.PI * 2); ctx.fill(); });
  }

  window.NaturalSelection = { S, update, surv, p, nextGen() { stop(); if (S.pendingMoths) { S.moths = sample(); S.pendingMoths = false; } nextGen(); update(); }, reset, set(o) { Object.assign(S, o); if ('pol' in o) slP.set(o.pol); if ('start' in o) { slS.set(o.start); reset(); } update(); } };
  reset();
});
