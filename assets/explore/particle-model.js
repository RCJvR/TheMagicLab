/* Gr8 The particle model of matter — three views.
 *  Heat it: add energy steadily to 1 g of ice at −30 °C. The heating curve uses real values for water:
 *    c(ice) = 2,1 J/(g·°C), c(water) = 4,2 J/(g·°C), c(steam) = 2,0 J/(g·°C), melting 334 J/g, boiling 2 260 J/g.
 *    While it melts or boils the temperature stays put: the energy pulls particles apart instead of speeding them
 *    up. Particle speed follows temperature (v_rms = √(3RT/M), M = 18 g/mol), so it also stays put on a plateau.
 *  Diffusion: a drop of dye in still water. Each dye particle takes random steps; the diffusion coefficient grows
 *    with temperature, D ∝ T/η, and the viscosity of water η falls as it warms (Vogel equation), so warm water mixes
 *    about three times faster at 80 °C than at 20 °C.
 *  Gas pressure: gas particles in a cylinder with a piston. Pressure comes from particles hitting the walls;
 *    p ∝ nT/V (100 kPa at 30 particles, 20 °C, 60% of the cylinder). With a free piston the pressure stays the same and the
 *    gas expands as it is heated (V ∝ T).
 * Particles never change size: only their speed and spacing change.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text, big } = MLX;
  const T = {
    aria: { en: 'Particles of a substance in a container, with a graph', af: 'Deeltjies van \'n stof in \'n houer, met \'n grafiek' },
    view: { en: 'View', af: 'Aansig' }, vHeat: { en: 'Heat it', af: 'Verhit dit' }, vDif: { en: 'Diffusion', af: 'Diffusie' }, vGas: { en: 'Gas pressure', af: 'Gasdruk' },
    play: { en: 'Heat', af: 'Verhit' }, pause: { en: 'Pause', af: 'Pouseer' }, reset: { en: 'Reset', af: 'Herstel' }, run: { en: 'Add the drop', af: 'Voeg die druppel by' },
    temp: { en: 'Temperature', af: 'Temperatuur' }, E: { en: 'Energy added to 1 g of ice', af: 'Energie bygevoeg tot 1 g ys' },
    state: { en: 'State', af: 'Toestand' }, speed: { en: 'Average particle speed', af: 'Gemiddelde deeltjiespoed' },
    spacing: { en: 'Spacing', af: 'Spasiëring' }, force: { en: 'Attraction between particles', af: 'Aantrekking tussen deeltjies' },
    solid: { en: 'solid (ice)', af: 'vaste stof (ys)' }, liquid: { en: 'liquid (water)', af: 'vloeistof (water)' }, gas: { en: 'gas (steam)', af: 'gas (stoom)' },
    melting: { en: 'melting: solid + liquid', af: 'smelt: vaste stof + vloeistof' }, boiling: { en: 'boiling: liquid + gas', af: 'kook: vloeistof + gas' },
    close: { en: 'very close, in fixed places', af: 'baie naby, op vaste plekke' }, closeM: { en: 'close, but moving past each other', af: 'naby, maar beweeg verby mekaar' }, far: { en: 'far apart', af: 'ver uitmekaar' },
    strong: { en: 'strong', af: 'sterk' }, weaker: { en: 'weaker', af: 'swakker' }, vweak: { en: 'very weak', af: 'baie swak' },
    gx: { en: 'energy added (J)', af: 'energie bygevoeg (J)' }, gy: { en: 'temperature (°C)', af: 'temperatuur (°C)' },
    mp: { en: 'melting at 0 °C', af: 'smelt by 0 °C' }, bp: { en: 'boiling at 100 °C', af: 'kook by 100 °C' },
    capS: { en: 'Solid: the particles vibrate in fixed places. Adding energy makes them vibrate faster, so the temperature rises.', af: 'Vaste stof: die deeltjies vibreer op vaste plekke. Energie laat hulle vinniger vibreer, dus styg die temperatuur.' },
    capM: { en: 'Melting: the temperature stays at 0 °C. The energy now breaks particles out of their fixed places instead of making them faster.', af: 'Smelt: die temperatuur bly 0 °C. Die energie breek nou deeltjies los uit hul vaste plekke in plaas daarvan om hulle vinniger te maak.' },
    capL: { en: 'Liquid: the particles stay close together but slide past each other. More energy, faster particles, higher temperature.', af: 'Vloeistof: die deeltjies bly naby mekaar maar gly verby mekaar. Meer energie, vinniger deeltjies, hoër temperatuur.' },
    capB: { en: 'Boiling: the temperature stays at 100 °C while particles escape from the liquid. Boiling needs almost seven times as much energy as melting.', af: 'Kook: die temperatuur bly 100 °C terwyl deeltjies uit die vloeistof ontsnap. Kook het amper sewe keer soveel energie nodig as smelt.' },
    capG: { en: 'Gas: the particles are far apart and move fast in all directions, filling the whole container.', af: 'Gas: die deeltjies is ver uitmekaar en beweeg vinnig in alle rigtings, en vul die hele houer.' },
    size: { en: 'Particles never get bigger: only their speed and spacing change.', af: 'Deeltjies word nooit groter nie: net spoed en spasiëring verander.' },
    wt: { en: 'Water temperature', af: 'Watertemperatuur' }, mixed: { en: 'How evenly mixed', af: 'Hoe eweredig gemeng' }, time: { en: 'Time', af: 'Tyd' },
    D: { en: 'Mixing speed (vs 20 °C)', af: 'Mengspoed (teenoor 20 °C)' },
    dx: { en: 'time (s)', af: 'tyd (s)' }, dy: { en: 'evenly mixed (%)', af: 'eweredig gemeng (%)' }, last: { en: 'previous run', af: 'vorige lopie' }, now: { en: 'this run', af: 'hierdie lopie' },
    capD0: { en: 'Press "Add the drop". The water particles are always moving, and they bump the dye particles in random directions.', af: 'Druk "Voeg die druppel by". Die waterdeeltjies beweeg altyd, en hulle stamp die kleurstofdeeltjies in willekeurige rigtings.' },
    capD: { en: 'Diffusion: the dye spreads from where it is crowded to where there is less of it, with nobody stirring.', af: 'Diffusie: die kleurstof versprei van waar dit baie is na waar daar minder is, sonder dat iemand roer.' },
    capD1: { en: 'Evenly mixed. Now change the temperature and run it again: the previous run stays on the graph.', af: 'Eweredig gemeng. Verander nou die temperatuur en doen dit weer: die vorige lopie bly op die grafiek.' },
    gT: { en: 'Gas temperature', af: 'Gastemperatuur' }, gV: { en: 'Volume (piston)', af: 'Volume (suier)' }, gN: { en: 'Number of particles', af: 'Aantal deeltjies' },
    free: { en: 'Free piston: it moves until the pressure inside equals the pressure outside', af: 'Vry suier: dit beweeg totdat die druk binne gelyk is aan die druk buite' },
    press: { en: 'Pressure', af: 'Druk' }, hits: { en: 'Wall hits per second (in the model)', af: 'Wandbotsings per sekonde (in die model)' }, vol: { en: 'Volume', af: 'Volume' },
    capG1: { en: 'Each hit pushes on the wall. Faster particles hit harder and more often, so the pressure rises when the gas is heated.', af: 'Elke botsing druk op die wand. Vinniger deeltjies bots harder en meer dikwels, dus styg die druk wanneer die gas verhit word.' },
    capG2: { en: 'Squash the gas into a smaller volume and the particles reach the walls more often: the pressure goes up.', af: 'Druk die gas in \'n kleiner volume en die deeltjies bereik die wande meer dikwels: die druk styg.' },
    capG3: { en: 'Free piston: when the gas is heated the faster particles push the piston out until the pressure is back to 100 kPa. The gas expands; the particles do not grow.', af: 'Vry suier: wanneer die gas verhit word, druk die vinniger deeltjies die suier uit totdat die druk weer 100 kPa is. Die gas sit uit; die deeltjies word nie groter nie.' },
    capGmax: { en: 'The piston is at the end of the cylinder, so the gas cannot expand further: now its pressure rises.', af: 'Die suier is aan die einde van die silinder, dus kan die gas nie verder uitsit nie: nou styg sy druk.' },
    dial: { en: 'pressure gauge', af: 'drukmeter' },
  };

  // ── water heating curve, per gram ──
  const C_ICE = 2.1, C_W = 4.2, C_ST = 2.0, LF = 334, LV = 2260, T0 = -30, T1 = 130;
  const E1 = C_ICE * (0 - T0), E2 = E1 + LF, E3 = E2 + C_W * 100, E4 = E3 + LV, EMAX = E4 + C_ST * (T1 - 100);
  function curve(E) {   // → {t, melt fraction, boil fraction}
    if (E <= E1) return { t: T0 + E / C_ICE, fm: 0, fb: 0 };
    if (E <= E2) return { t: 0, fm: (E - E1) / LF, fb: 0 };
    if (E <= E3) return { t: (E - E2) / C_W, fm: 1, fb: 0 };
    if (E <= E4) return { t: 100, fm: 1, fb: (E - E3) / LV };
    return { t: 100 + (E - E4) / C_ST, fm: 1, fb: 1 };
  }
  const vrms = (tC, M) => Math.sqrt(3 * 8.314 * (tC + 273.15) / M);
  // viscosity of water (mPa·s), Vogel equation
  const eta = (tC) => 0.02939 * Math.exp(507.88 / (tC + 273.15 - 149.3));
  const Drel = (tC) => ((tC + 273.15) / eta(tC)) / (293.15 / eta(20));

  const S = { view: 'heat', E: 0, heating: false, t: 0, dT: 20, dRun: false, dTime: 0, dPrev: null, dNow: [], gT: 20, gV: 60, gN: 30, free: false, hits: [], hitRate: 0, simT: 0 };

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 640 : Math.max(400, Math.min(460, Math.round(w * 0.5))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.temp, unit: '°C' });
  const primLab = prim.el.querySelector('.mlx-card-title'), primUnit = prim.el.querySelector('.mlx-primary-unit');
  const ro = MLX.readout(prim.el, [['a', T.state], ['b', T.speed], ['c', T.spacing], ['d', T.force]]);
  const roLab = [...prim.el.querySelectorAll('.mlx-row > span:first-child')];
  const cv0 = MLX.card(ui.side, T.view);
  MLX.seg(cv0, { options: [['heat', T.vHeat], ['dif', T.vDif], ['gas', T.vGas]], value: S.view, onChange: (v) => { S.view = v; setView(); } });

  // heat controls
  const cH = MLX.card(ui.side, T.vHeat);
  const bH = MLX.h('div', { class: 'mlx-btns' }); cH.appendChild(bH);
  const bHeat = MLX.button(bH, T.play, () => { if (S.E >= EMAX) setE(0); S.heating = !S.heating; bHeat.textContent = L(S.heating ? T.pause : T.play); }, 'primary');
  MLX.button(bH, T.reset, () => { S.heating = false; bHeat.textContent = L(T.play); setE(0); });
  const sE = MLX.slider(cH, { label: T.E, min: 0, max: Math.round(EMAX), step: 1, value: 0, fmt: (v) => big(v) + ' J', onInput: (v) => { S.heating = false; bHeat.textContent = L(T.play); setE(v); } });
  // diffusion controls
  const cD = MLX.card(ui.side, T.vDif);
  const bD = MLX.h('div', { class: 'mlx-btns' }); cD.appendChild(bD);
  MLX.button(bD, T.run, () => startDrop(), 'primary');
  MLX.slider(cD, { label: T.wt, min: 5, max: 80, step: 5, value: S.dT, fmt: (v) => v + ' °C', onInput: (v) => { S.dT = v; update(); } });
  // gas controls
  const cG = MLX.card(ui.side, T.vGas);
  MLX.slider(cG, { label: T.gT, min: -50, max: 200, step: 10, value: S.gT, fmt: (v) => num(v) + ' °C', onInput: (v) => { S.gT = v; gasScale(); update(); } });
  const sV = MLX.slider(cG, { label: T.gV, min: 30, max: 100, step: 5, value: S.gV, fmt: (v) => v + '%', onInput: (v) => { S.gV = v; update(); } });
  MLX.slider(cG, { label: T.gN, min: 10, max: 50, step: 5, value: S.gN, onInput: (v) => { S.gN = v; gasInit(); update(); } });
  MLX.check(cG, { label: T.free, value: false, onChange: (v) => { S.free = v; sV.input.disabled = v; update(); } });

  // ── particles ──
  const N = 30, COLS = 6;
  let P = [];
  function heatInit() {
    P = [];
    for (let i = 0; i < N; i++) P.push({ lx: i % COLS, ly: Math.floor(i / COLS), x: 0, y: 0, vx: 0, vy: 0, ph: Math.random() * 6.28, w: 9 + Math.random() * 4, ready: false });
  }
  let D = [], Wp = [];
  function startDrop() {
    if (S.dNow.length > 2) S.dPrev = S.dNow;
    S.dNow = []; S.dTime = 0; S.dRun = true;
    D = []; for (let i = 0; i < 60; i++) { const a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * 0.05; D.push({ x: 0.5 + r * Math.cos(a), y: 0.5 + r * Math.sin(a) }); }
    update();
  }
  function difInit() { Wp = []; for (let i = 0; i < 90; i++) Wp.push({ x: Math.random(), y: Math.random(), ph: Math.random() * 6.28 }); }
  let G = [];
  function gasInit() {
    G = []; const sp = gasSpeed();
    for (let i = 0; i < S.gN; i++) { const a = Math.random() * 6.28; G.push({ x: 0.1 + Math.random() * 0.25, y: 0.1 + Math.random() * 0.8, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp }); }
  }
  // visual speed in box-widths per second, ∝ √T
  const gasSpeed = () => 0.55 * Math.sqrt((S.gT + 273.15) / 293.15);
  function gasScale() { const sp = gasSpeed(); G.forEach(g => { const v = Math.hypot(g.vx, g.vy) || 1; g.vx *= sp / v; g.vy *= sp / v; }); }
  // p = 100 kPa for 30 particles at 20 °C in 60% of the cylinder; p ∝ nT/V. A free piston settles where p = 100 kPa.
  const freeV = () => 60 * (S.gN / 30) * ((S.gT + 273.15) / 293.15);
  const gasV = () => S.free ? Math.max(30, Math.min(100, freeV())) : S.gV;
  const gasP = () => 100 * (S.gN / 30) * ((S.gT + 273.15) / 293.15) * (60 / gasV());

  function setE(v) { S.E = Math.max(0, Math.min(EMAX, v)); sE.set(Math.round(S.E)); update(); }

  function setView() {
    cH.style.display = S.view === 'heat' ? '' : 'none';
    cD.style.display = S.view === 'dif' ? '' : 'none';
    cG.style.display = S.view === 'gas' ? '' : 'none';
    const labs = S.view === 'heat' ? [T.temp, T.state, T.speed, T.spacing, T.force] : S.view === 'dif' ? [T.mixed, T.time, T.wt, T.D, null] : [T.press, T.vol, T.speed, T.hits, null];
    primLab.textContent = L(labs[0]);
    roLab.forEach((el, i) => { el.textContent = labs[i + 1] ? L(labs[i + 1]) : ''; el.parentNode.style.display = labs[i + 1] ? '' : 'none'; });
    if (S.view === 'gas' && !G.length) gasInit();
    if (S.view === 'dif' && !Wp.length) difInit();
    update();
  }

  // ── animation ──
  function tick(dt) {
    S.simT += dt;
    if (S.view === 'heat' && S.heating) { setE(S.E + dt * 100); if (S.E >= EMAX) { S.heating = false; bHeat.textContent = L(T.play); } }
    if (S.view === 'dif' && S.dRun) stepDif(dt);
    if (S.view === 'gas') stepGas(dt);
    if (S.view !== 'heat' || S.heating || !MLX.reducedMotion) ui.cv.draw();
    if (S.view !== 'heat') update(true);
  }
  MLX.loop(ui.cv.el, tick).start();
  MLX.onTheme(() => ui.cv.draw());

  function stepDif(dt) {
    const k = Math.sqrt(2 * 0.0011 * Drel(S.dT) * dt);   // random-step size (box fraction) for D at this temperature
    D.forEach(p => {
      p.x += k * gauss(); p.y += k * gauss();
      if (p.x < 0) p.x = -p.x; if (p.x > 1) p.x = 2 - p.x; if (p.y < 0) p.y = -p.y; if (p.y > 1) p.y = 2 - p.y;
    });
    S.dTime += dt;
    const m = mixed();
    if (!S.dNow.length || S.dTime - S.dNow[S.dNow.length - 1][0] > 0.25) S.dNow.push([S.dTime, m]);
    if (m >= 95 || S.dTime >= 60) S.dRun = false;
  }
  function gauss() { return Math.sqrt(-2 * Math.log(Math.random() + 1e-12)) * Math.cos(6.283 * Math.random()); }
  // how evenly mixed: spread of the dye (rms distance from the centre) compared with an evenly filled box
  function mixed() {
    if (!D.length) return 0;
    let s = 0; D.forEach(p => { s += (p.x - 0.5) ** 2 + (p.y - 0.5) ** 2; });
    return Math.min(100, 100 * Math.sqrt(s / D.length) / Math.sqrt(1 / 6));
  }

  function stepGas(dt) {
    const v = gasV() / 100;   // piston position as a fraction of the cylinder
    G.forEach(g => {
      g.x += g.vx * dt; g.y += g.vy * dt * 1.6;
      if (g.x < 0.02) { g.x = 0.04 - g.x; g.vx = Math.abs(g.vx); S.hits.push(S.simT); }
      if (g.x > v - 0.02) { g.x = Math.min(v - 0.02, 2 * (v - 0.02) - g.x); g.vx = -Math.abs(g.vx); S.hits.push(S.simT); }
      if (g.y < 0.03) { g.y = 0.06 - g.y; g.vy = Math.abs(g.vy); S.hits.push(S.simT); }
      if (g.y > 0.97) { g.y = 1.94 - g.y; g.vy = -Math.abs(g.vy); S.hits.push(S.simT); }
    });
    while (S.hits.length && S.hits[0] < S.simT - 2) S.hits.shift();
    S.hitRate = S.hits.length / Math.min(2, Math.max(0.5, S.simT));
  }

  // ── drawing ──
  let c, ctx;
  const pal = () => c.light ? { p: '#1f6fd1', pf: 'rgba(31,111,209,0.16)', dye: '#c0392b', w: 'rgba(31,111,209,0.22)', curve: '#1f6fd1' }
    : { p: '#6aa9ff', pf: 'rgba(106,169,255,0.18)', dye: '#f0776c', w: 'rgba(106,169,255,0.25)', curve: '#6aa9ff' };
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    const phone = W < 640, split = phone ? null : Math.round(W * 0.47);
    const box = phone ? { x: 16, y: 34, w: W - 32, h: 300 } : { x: 18, y: 34, w: split - 34, h: H - 70 };
    const right = phone ? { x: 0, y: 350, w: W, h: H - 352 } : { x: split, y: 0, w: W - split, h: H };
    if (!phone) { ctx.strokeStyle = c.line; ctx.beginPath(); ctx.moveTo(split + 0.5, 14); ctx.lineTo(split + 0.5, H - 14); ctx.stroke(); }
    if (S.view === 'heat') { drawHeatBox(box); drawCurve(right); }
    else if (S.view === 'dif') { drawDifBox(box); drawDifGraph(right); }
    else { drawGasBox(box); drawGauge(right); }
  }

  function drawHeatBox(b0) {
    const col = pal(), st = curve(S.E), TK = st.t + 273.15;
    text(ctx, T.size, b0.x, b0.y - 14, { within: b0.x + b0.w + 10, size: 12, color: c.text3 });
    // container: about twice as wide as the block of ice, so the liquid visibly spreads to fill its floor
    const r = Math.min(b0.w / 26, b0.h / 24), gap = 2.08 * r, cw = Math.min(b0.w, 13 * gap);
    const b = { x: b0.x + (b0.w - cw) / 2, y: b0.y, w: cw, h: b0.h };
    ctx.strokeStyle = c.lineHard; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x, b.y + b.h); ctx.lineTo(b.x + b.w, b.y + b.h); ctx.lineTo(b.x + b.w, b.y); ctx.stroke();
    ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(b.x - 6, b.y); ctx.lineTo(b.x + b.w + 6, b.y); ctx.stroke();
    const nGas = Math.round(st.fb * N), nLat = Math.round((1 - st.fm) * N);
    const x0 = b.x + b.w / 2 - (COLS - 1) * gap / 2, yb = b.y + b.h - r - 3;
    const cols = Math.max(COLS, Math.floor((b.w - 4) / gap));
    const surf = yb - (Math.ceil((N - nGas) / cols) - 1) * gap - r * 0.3;   // top of the liquid
    const vis = 0.9 * Math.sqrt(TK / 273.15);                                // visual speed scale
    const dt = 1 / 60;
    P.forEach((p, i) => {
      const lx = x0 + p.lx * gap, ly = yb - p.ly * gap;
      const kind = i < nLat ? 's' : i >= N - nGas ? 'g' : 'l';
      if (kind === 's') {
        const A = r * 0.16 * Math.sqrt(TK / 243);
        p.x = lx + A * Math.sin(S.simT * p.w + p.ph); p.y = ly + A * Math.cos(S.simT * p.w * 1.3 + p.ph);
        p.ready = false;
      } else {
        if (!p.ready) { p.x = lx; p.y = ly; const a = Math.random() * 6.28; p.vx = Math.cos(a); p.vy = Math.sin(a); p.ready = true; }
        const sp = (kind === 'g' ? 9 : 1.6) * vis * r;
        // liquid particles wander: small random turns
        if (kind === 'l') { const a = Math.atan2(p.vy, p.vx) + (Math.random() - 0.5) * 0.9; p.vx = Math.cos(a); p.vy = Math.sin(a); }
        if (!MLX.reducedMotion || S.heating) { p.x += p.vx * sp * dt; p.y += p.vy * sp * dt; }
        const top = kind === 'g' ? b.y + r + 2 : surf;
        if (p.x < b.x + r + 2) { p.x = b.x + r + 2; p.vx = Math.abs(p.vx); }
        if (p.x > b.x + b.w - r - 2) { p.x = b.x + b.w - r - 2; p.vx = -Math.abs(p.vx); }
        if (p.y > yb) { p.y = yb; p.vy = -Math.abs(p.vy); }
        if (p.y < top) { p.y = top; p.vy = Math.abs(p.vy); }
      }
      p.kind = kind;
    });
    // keep liquid and gas particles from overlapping (solid ones stay where they are)
    for (let k = 0; k < 2; k++) for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const a = P[i], q = P[j]; if (a.kind === 's' && q.kind === 's') continue;
      const dx = q.x - a.x, dy = q.y - a.y, d = Math.hypot(dx, dy), m = 2 * r;
      if (d > 0 && d < m) {
        const push = (m - d) / 2, ux = dx / d, uy = dy / d;
        if (a.kind === 's') { q.x += ux * push * 2; q.y += uy * push * 2; }
        else if (q.kind === 's') { a.x -= ux * push * 2; a.y -= uy * push * 2; }
        else { a.x -= ux * push; a.y -= uy * push; q.x += ux * push; q.y += uy * push; }
      }
    }
    P.forEach(p => {
      ctx.fillStyle = p.kind === 's' ? col.p : col.pf; ctx.strokeStyle = col.p; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    // thermometer reading on the container
    text(ctx, num(st.t, 0) + ' °C', b.x + b.w - 8, b.y + 18, { size: 13, mono: true, weight: 600, align: 'right', color: c.ink });
  }

  function drawCurve(R) {
    const col = pal();
    text(ctx, { en: 'Heating curve of water', af: 'Verhittingskurwe van water' }, R.x + 20, R.y + 24, { size: 12, color: c.text2 });
    const ax = MLX.axes(ctx, { x0: R.x + 8, y0: R.y + 32, w: R.w - 16, h: R.h - 40, xMin: 0, xMax: 3200, yMin: -40, yMax: 140, xTitle: T.gx, yTitle: T.gy, xTicks: 4, yTicks: 4, fmtX: (v) => big(v) });
    const pts = [[0, T0], [E1, 0], [E2, 0], [E3, 100], [E4, 100], [EMAX, T1]];
    ctx.strokeStyle = c.lineHard; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]); ctx.beginPath();
    pts.forEach(([e, t], i) => i ? ctx.lineTo(ax.X(e), ax.Y(t)) : ctx.moveTo(ax.X(e), ax.Y(t))); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = col.curve; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(ax.X(0), ax.Y(T0));
    pts.slice(1).forEach(([e, t]) => { if (e <= S.E) ctx.lineTo(ax.X(e), ax.Y(t)); });
    const st = curve(S.E); ctx.lineTo(ax.X(S.E), ax.Y(st.t)); ctx.stroke();
    ctx.fillStyle = col.curve; ctx.beginPath(); ctx.arc(ax.X(S.E), ax.Y(st.t), 5, 0, Math.PI * 2); ctx.fill();
    text(ctx, T.mp, ax.X(E1) + 4, ax.Y(0) + 16, { size: 12, color: c.text2 });
    text(ctx, T.bp, ax.X((E3 + E4) / 2), ax.Y(100) - 8, { size: 12, align: 'center', color: c.text2 });
  }

  function drawDifBox(b) {
    const col = pal();
    text(ctx, { en: 'Still water, seen through a microscope (not to scale)', af: 'Stil water, deur \'n mikroskoop gesien (nie volgens skaal nie)' }, b.x, b.y - 14, { size: 12, color: c.text3 });
    ctx.fillStyle = c.water; ctx.fillRect(b.x, b.y, b.w, b.h);
    ctx.strokeStyle = c.lineHard; ctx.lineWidth = 2; ctx.strokeRect(b.x, b.y, b.w, b.h);
    const jig = 0.006 * Math.sqrt((S.dT + 273.15) / 293.15);
    ctx.fillStyle = col.w;
    Wp.forEach(p => { const x = b.x + (p.x + jig * Math.sin(S.simT * 11 + p.ph)) * b.w, y = b.y + (p.y + jig * Math.cos(S.simT * 13 + p.ph)) * b.h; ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill(); });
    ctx.fillStyle = col.dye;
    D.forEach(p => { ctx.beginPath(); ctx.arc(b.x + 6 + p.x * (b.w - 12), b.y + 6 + p.y * (b.h - 12), 4.5, 0, Math.PI * 2); ctx.fill(); });
  }
  function drawDifGraph(R) {
    const col = pal();
    const ax = MLX.axes(ctx, { x0: R.x + 8, y0: R.y + 32, w: R.w - 16, h: R.h - 40, xMin: 0, xMax: 60, yMin: 0, yMax: 100, xTitle: T.dx, yTitle: T.dy, xTicks: 6, yTicks: 5 });
    const line = (arr, color, dash) => { if (arr.length < 2) return; ctx.strokeStyle = color; ctx.lineWidth = 2.2; ctx.setLineDash(dash); ctx.beginPath(); arr.forEach(([t, m], i) => i ? ctx.lineTo(ax.X(t), ax.Y(m)) : ctx.moveTo(ax.X(t), ax.Y(m))); ctx.stroke(); ctx.setLineDash([]); };
    if (S.dPrev) line(S.dPrev, c.lineHard, [5, 4]);
    line(S.dNow, col.dye, []);
    let ly = R.y + 22;
    [[T.now, col.dye, []], S.dPrev ? [T.last, c.lineHard, [5, 4]] : null].forEach(e => {
      if (!e) return; ctx.strokeStyle = e[1]; ctx.lineWidth = 2; ctx.setLineDash(e[2]); ctx.beginPath(); ctx.moveTo(R.x + R.w - 120, ly - 4); ctx.lineTo(R.x + R.w - 96, ly - 4); ctx.stroke(); ctx.setLineDash([]);
      text(ctx, e[0], R.x + R.w - 90, ly, { size: 12, color: c.text2 }); ly += 16;
    });
  }

  function drawGasBox(b) {
    const col = pal(), v = gasV() / 100;
    text(ctx, { en: 'Gas in a cylinder with a piston', af: 'Gas in \'n silinder met \'n suier' }, b.x, b.y - 14, { size: 12, color: c.text3 });
    const bh = Math.min(b.h, b.w * 0.75), by = b.y + (b.h - bh) / 2;
    ctx.strokeStyle = c.lineHard; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(b.x + b.w, by); ctx.lineTo(b.x, by); ctx.lineTo(b.x, by + bh); ctx.lineTo(b.x + b.w, by + bh); ctx.stroke();
    const px = b.x + v * b.w;
    ctx.fillStyle = c.light ? '#d9d6cf' : '#2a3038'; ctx.fillRect(px, by + 2, 10, bh - 4);
    ctx.fillRect(px + 10, by + bh / 2 - 4, b.x + b.w + 6 - px - 10, 8);
    ctx.fillStyle = col.p;
    G.forEach(g => { ctx.beginPath(); ctx.arc(b.x + g.x * b.w, by + g.y * bh, 4.5, 0, Math.PI * 2); ctx.fill(); });
  }
  function drawGauge(R) {
    const p = gasP(), cx = R.x + R.w / 2, cy = R.y + R.h * 0.55, rad = Math.min(R.w * 0.36, R.h * 0.38);
    text(ctx, T.dial, cx, cy - rad - 18, { size: 12, align: 'center', color: c.text2 });
    const a0 = Math.PI * 0.8, a1 = Math.PI * 2.2, A = (v) => a0 + Math.min(1, v / 400) * (a1 - a0);
    ctx.strokeStyle = c.lineHard; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, rad, a0, a1); ctx.stroke();
    for (let v = 0; v <= 400; v += 50) {
      const a = A(v), r1 = rad - (v % 100 ? 6 : 11);
      ctx.beginPath(); ctx.moveTo(cx + rad * Math.cos(a), cy + rad * Math.sin(a)); ctx.lineTo(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a)); ctx.stroke();
      if (!(v % 100)) text(ctx, String(v), cx + (rad - 26) * Math.cos(a), cy + (rad - 26) * Math.sin(a) + 4, { size: 12, mono: true, align: 'center', color: c.text3 });
    }
    const a = A(p);
    ctx.strokeStyle = c.accent; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + (rad - 14) * Math.cos(a), cy + (rad - 14) * Math.sin(a)); ctx.stroke();
    ctx.fillStyle = c.ink; ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill();
    text(ctx, num(p, 0) + ' kPa', cx, cy + rad * 0.55, { size: 18, mono: true, weight: 600, align: 'center', color: c.ink });
  }

  // ── readouts ──
  function update(quiet) {
    if (S.view === 'heat') {
      const st = curve(S.E);
      prim.set(num(st.t, 0)); primUnit.textContent = '°C';
      const ph = st.fm < 1 ? (st.fm > 0 ? 'm' : 's') : st.fb > 0 ? (st.fb < 1 ? 'b' : 'g') : 'l';
      ro.set('a', L({ s: T.solid, m: T.melting, l: T.liquid, b: T.boiling, g: T.gas }[ph]));
      ro.set('b', big(vrms(st.t, 0.018)) + ' m/s');
      ro.set('c', L({ s: T.close, m: T.close, l: T.closeM, b: T.closeM, g: T.far }[ph]));
      ro.set('d', L({ s: T.strong, m: T.strong, l: T.weaker, b: T.weaker, g: T.vweak }[ph]));
      ui.setCaption({ s: T.capS, m: T.capM, l: T.capL, b: T.capB, g: T.capG }[ph]);
      ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + big(S.E) + ' J, ' + num(st.t, 0) + ' °C, ' + L({ s: T.solid, m: T.melting, l: T.liquid, b: T.boiling, g: T.gas }[ph]));
      if (!S.heating) ui.cv.draw();
    } else if (S.view === 'dif') {
      const m = mixed();
      prim.set(num(m, 0)); primUnit.textContent = '%';
      ro.set('a', num(S.dTime, 1) + ' s'); ro.set('b', S.dT + ' °C'); ro.set('c', '× ' + num(Drel(S.dT), 1));
      ui.setCaption(!D.length ? T.capD0 : S.dRun ? T.capD : T.capD1);
    } else {
      const p = gasP(), V = gasV();
      prim.set(num(p, 0)); primUnit.textContent = 'kPa';
      ro.set('a', num(V, 0) + '%'); ro.set('b', big(vrms(S.gT, 0.029)) + ' m/s'); ro.set('c', num(S.hitRate, 0));
      ui.setCaption(S.free ? (freeV() > 100 ? T.capGmax : T.capG3) : S.gV < 60 ? T.capG2 : T.capG1);
    }
  }

  heatInit();
  setView();
  // test hooks: set state, and run n frames by hand (the preview pane may pause animation frames)
  window.ParticleModel = { set: (o) => { Object.assign(S, o); sE.set(Math.round(S.E)); setView(); }, frames: (n) => { for (let i = 0; i < n; i++) tick(1 / 60); }, curve, Drel, gasP, state: S };
});
