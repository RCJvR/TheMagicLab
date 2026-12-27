/* Gr8 The solar system — three views of the eight planets, one planet chosen at a time.
 *  Orbits: seen from above the Sun, all anticlockwise. Each planet's year is its real orbital period
 *    (Mercury 88 days … Neptune 164,8 years), so the inner planets go round many times while the outer
 *    ones barely move. The spacing is NOT to scale (it would not fit); the Distances view is.
 *  Sizes: the planets drawn to one scale, with part of the Sun behind them. Surface gravity (N/kg) gives
 *    the weight of a 50 kg learner there (W = m × g).
 *  Distances: the planets on a true distance scale (AU, 1 AU = 149,6 million km), all eight or the inner
 *    four. Sunlight takes distance ÷ 300 000 km/s to arrive (8,3 minutes to Earth).
 *  Data: NASA planetary fact sheets (moons as in the lesson table).
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, text } = MLX;
  const num = (v, d) => v >= 1000 ? MLX.big(Math.round(v)) : MLX.num(v, d);
  const T = {
    aria: { en: 'Solar system simulator: orbits, sizes and distances of the eight planets', af: 'Sonnestelselsimulator: wentelbane, groottes en afstande van die agt planete' },
    view: { en: 'View', af: 'Aansig' }, vOrb: { en: 'Orbits', af: 'Wentelbane' }, vSize: { en: 'Sizes', af: 'Groottes' }, vDist: { en: 'Distances', af: 'Afstande' },
    pick: { en: 'Planet', af: 'Planeet' },
    year: { en: 'One year on this planet', af: 'Een jaar op hierdie planeet' }, days: { en: 'Earth days', af: 'aarddae' }, years: { en: 'Earth years', af: 'aardjare' },
    dist: { en: 'Distance from the Sun', af: 'Afstand van die Son' }, distS: { en: 'From the Sun', af: 'Van die Son af' }, mkm: { en: 'million km', af: 'miljoen km' },
    orbits: { en: 'Orbits done', af: 'Wentelinge voltooi' }, passed: { en: 'Time passed', af: 'Tyd verby' },
    speed: { en: 'Each second', af: 'Elke sekonde' },
    run: { en: 'Run', af: 'Speel' }, pause: { en: 'Pause', af: 'Pouseer' }, reset: { en: 'Start again', af: 'Begin weer' },
    notScale: { en: 'distances not to scale', af: 'afstande nie volgens skaal nie' }, belt: { en: 'asteroid belt', af: 'asteroïdegordel' }, sun: { en: 'Sun', af: 'Son' },
    diam: { en: 'Diameter', af: 'Deursnee' }, xEarth: { en: 'Size compared to Earth', af: 'Grootte vergeleke met die Aarde' }, grav: { en: 'Weight of a 50 kg learner', af: 'Gewig van ’n 50 kg-leerder' },
    scaleNote: { en: 'planets drawn to one scale', af: 'planete volgens een skaal geteken' },
    show: { en: 'Show', af: 'Wys' }, all: { en: 'All planets', af: 'Alle planete' }, inner: { en: 'Inner planets', af: 'Binneplanete' },
    au: { en: 'In astronomical units', af: 'In astronomiese eenhede' }, light: { en: 'Sunlight takes', af: 'Sonlig neem' },
    trueScale: { en: 'true distance scale', af: 'ware afstandskaal' }, innerG: { en: 'the 4 inner planets', af: 'die 4 binneplanete' },
    min: { en: 'min', af: 'min' }, h: { en: 'h', af: 'h' },
    terr: { en: 'rocky (terrestrial) planet', af: 'rotsagtige (aardse) planeet' }, gas: { en: 'gas giant', af: 'gasreus' }, ice: { en: 'ice giant', af: 'ysreus' },
    moons: { en: 'moons', af: 'mane' }, moon1: { en: 'moon', af: 'maan' },
    capOrb: { en: 'Every planet orbits the Sun in the same direction. The closer it is, the faster it moves and the shorter its year: Mercury goes round more than 4 times in one Earth year.', af: 'Elke planeet wentel in dieselfde rigting om die Son. Hoe nader dit is, hoe vinniger beweeg dit en hoe korter is sy jaar: Mercurius gaan meer as 4 keer om in een aardjaar.' },
    capSize: { en: 'The four inner planets are small and rocky; the four outer planets are giants made mostly of gas and ice. Even Jupiter is tiny next to the Sun.', af: 'Die vier binneplanete is klein en rotsagtig; die vier buiteplanete is reuse wat meestal uit gas en ys bestaan. Selfs Jupiter is klein langs die Son.' },
    capDist: { en: 'Space is mostly empty. On a true scale the inner planets crowd close to the Sun, and Neptune is 30 times as far from the Sun as Earth.', af: 'Die ruimte is meestal leeg. Op ’n ware skaal is die binneplanete naby die Son saamgedrom, en Neptunus is 30 keer so ver van die Son as die Aarde.' },
  };
  // key, name, type (0 rocky, 1 gas, 2 ice), AU, million km, period (days), diameter (km), moons, g (N/kg), colour
  const P = [
    ['mercury', { en: 'Mercury', af: 'Mercurius' }, 0, 0.387, 57.9, 88, 4879, 0, 3.7, '#a8a29e'],
    ['venus', { en: 'Venus', af: 'Venus' }, 0, 0.723, 108.2, 224.7, 12104, 0, 8.9, '#e7c27a'],
    ['earth', { en: 'Earth', af: 'Aarde' }, 0, 1, 149.6, 365.25, 12756, 1, 9.8, '#3b82f6'],
    ['mars', { en: 'Mars', af: 'Mars' }, 0, 1.524, 227.9, 687, 6792, 2, 3.7, '#dc5a32'],
    ['jupiter', { en: 'Jupiter', af: 'Jupiter' }, 1, 5.20, 778.5, 4331, 142984, '100+', 23.1, '#d4a373'],
    ['saturn', { en: 'Saturn', af: 'Saturnus' }, 1, 9.58, 1432, 10747, 120536, '290+', 9.0, '#e9c46a'],
    ['uranus', { en: 'Uranus', af: 'Uranus' }, 2, 19.2, 2867, 30589, 51118, 28, 8.7, '#7dd3fc'],
    ['neptune', { en: 'Neptune', af: 'Neptunus' }, 2, 30.1, 4515, 59800, 49528, 16, 11.0, '#4f6ff0'],
  ];
  const SUN_D = 1392700, LIGHT = 299792;
  const S = { view: 'orb', sel: 'earth', t: 0, run: true, sp: 40, zoom: 'all' };
  const byK = Object.fromEntries(P.map(p => [p[0], p]));
  const phase = P.map((p, i) => (i * 2.1) % (Math.PI * 2));
  // speed slider 0..100 → 2 days … 20 years per second (logarithmic)
  const daysPerS = (v) => 2 * Math.pow(3650, v / 100);
  const fmtDays = (d) => d < 365.25 * 1.5 ? num(d, d < 10 ? 1 : 0) + ' ' + L(T.days) : num(d / 365.25, d < 3652 ? 1 : 0) + ' ' + L(T.years);

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 400 : Math.max(360, Math.min(440, Math.round(w * 0.48))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.year, unit: '' });
  const ro = MLX.readout(prim.el, [['a', T.dist], ['b', T.orbits], ['c', T.passed]]);
  const cv = MLX.card(ui.side, T.view);
  MLX.seg(cv, { options: [['orb', T.vOrb], ['size', T.vSize], ['dist', T.vDist]], value: 'orb', onChange: (v) => { S.view = v; show(); } });
  const fld = MLX.h('div', { class: 'mlx-field' }); cv.appendChild(fld);
  fld.appendChild(MLX.h('div', { class: 'mlx-field-head' }, [MLX.h('span', { text: L(T.pick) })]));
  const sel = MLX.h('select', { class: 'mlx-select', 'aria-label': L(T.pick) }); fld.appendChild(sel);
  P.forEach(p => sel.appendChild(MLX.h('option', { value: p[0], text: L(p[1]) })));
  sel.value = S.sel; sel.addEventListener('change', () => { S.sel = sel.value; update(); });

  const cO = MLX.card(ui.side, null);
  MLX.slider(cO, { label: T.speed, min: 0, max: 100, step: 1, value: S.sp, fmt: (v) => fmtDays(daysPerS(v)), ends: false, onInput: (v) => { S.sp = v; update(); } });
  const bO = MLX.h('div', { class: 'mlx-btns' }); cO.appendChild(bO);
  const bRun = MLX.button(bO, T.pause, () => { S.run = !S.run; update(); }, 'primary');
  MLX.button(bO, T.reset, () => { S.t = 0; update(); });

  const cD = MLX.card(ui.side, null);
  MLX.seg(cD, { label: T.show, options: [['all', T.all], ['inner', T.inner]], value: S.zoom, onChange: (v) => { S.zoom = v; update(); } });

  function show() { cO.style.display = S.view === 'orb' ? '' : 'none'; cD.style.display = S.view === 'dist' ? '' : 'none'; update(); }

  const typeName = (p) => L([T.terr, T.gas, T.ice][p[2]]);
  const lightTime = (p) => { const s = p[4] * 1e6 / LIGHT; return s < 3600 ? num(s / 60, 1) + ' ' + L(T.min) : num(s / 3600, 1) + ' ' + L(T.h); };

  function update() {
    const p = byK[S.sel];
    const head = prim.el.querySelector('.mlx-card-title'), unit = prim.el.querySelector('.mlx-primary-unit');
    const rowsEl = prim.el.querySelectorAll('.mlx-row'), rows = prim.el.querySelectorAll('.mlx-row > span:first-child');
    rowsEl[2].style.display = S.view === 'orb' ? '' : 'none';
    let cap;
    if (S.view === 'orb') {
      head.textContent = L(T.year);
      const d = p[5];
      if (d < 365.25 * 1.5) { prim.set(num(d, d < 10 ? 1 : 0)); unit.textContent = L(T.days); }
      else { prim.set(num(d / 365.25, 1)); unit.textContent = L(T.years); }
      rows[0].textContent = L(T.distS); rows[1].textContent = L(T.orbits); rows[2].textContent = L(T.passed);
      ro.set('a', num(p[4], p[4] < 1000 ? 1 : 0) + ' ' + L(T.mkm));
      ro.set('b', num(Math.floor(S.t / p[5] + 1e-9), 0));
      ro.set('c', fmtDays(S.t));
      bRun.textContent = L(S.run ? T.pause : T.run);
      cap = T.capOrb;
    } else if (S.view === 'size') {
      head.textContent = L(T.diam); prim.set(num(p[6], 0)); unit.textContent = 'km';
      rows[0].textContent = L(T.xEarth); rows[1].textContent = L(T.grav);
      ro.set('a', num(p[6] / 12756, p[6] < 12756 ? 2 : 1) + ' ×');
      ro.set('b', num(50 * p[8], 0) + ' N');
      cap = T.capSize;
    } else {
      head.textContent = L(T.dist); prim.set(num(p[4], p[4] < 1000 ? 1 : 0)); unit.textContent = L(T.mkm);
      rows[0].textContent = L(T.au); rows[1].textContent = L(T.light);
      ro.set('a', num(p[3], p[3] < 2 ? 2 : 1) + ' AU');
      ro.set('b', lightTime(p));
      cap = T.capDist;
    }
    ui.setCaption(cap);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + L(p[1]) + ': ' + typeName(p) + ', ' + p[7] + ' ' + L(p[7] === 1 ? T.moon1 : T.moons) + '.');
    ui.cv.draw();
  }

  function tick(dt) {
    if (S.view === 'orb' && S.run && !MLX.reducedMotion) { S.t += dt * daysPerS(S.sp); update(); }
  }
  MLX.loop(ui.cv.el, tick).start();
  MLX.onTheme(() => ui.cv.draw());
  if (MLX.reducedMotion) S.run = false;

  // click a planet to choose it
  let hits = [];
  ui.cv.el.addEventListener('click', (e) => {
    const r = ui.cv.el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    let best = null, bd = 1e9;
    hits.forEach(h => { const d = Math.hypot(h.x - x, h.y - y); if (d < Math.max(16, h.r + 8) && d < bd) { bd = d; best = h; } });
    if (best) { S.sel = best.k; sel.value = best.k; update(); }
  });

  let c, ctx;
  const selCol = () => c.light ? '#2563eb' : '#93c5fd';
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.light ? '#ffffff' : '#07090d'; ctx.fillRect(0, 0, W, H);
    hits = [];
    if (S.view === 'orb') drawOrb(W, H); else if (S.view === 'size') drawSize(W, H); else drawDist(W, H);
  }
  function ball(x, y, r, col) {
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = c.light ? 'rgba(0,0,0,0.25)' : 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1; ctx.stroke();
  }
  function ring(x, y, r) { ctx.strokeStyle = selCol(); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r + 5, 0, Math.PI * 2); ctx.stroke(); }

  function drawOrb(W, H) {
    const cx = W / 2, cy = H / 2, R = Math.min(W, H) / 2 - 14, r0 = R * 0.13;
    const rad = (i) => r0 + (R - r0) * Math.pow((i + 1) / 8, 0.9);
    // Sun
    const sg = ctx.createRadialGradient(cx, cy, 0, cx, cy, r0 * 0.8);
    sg.addColorStop(0, '#fff7cc'); sg.addColorStop(1, '#f59e0b');
    ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(cx, cy, r0 * 0.7, 0, Math.PI * 2); ctx.fill();
    // asteroid belt between Mars and Jupiter
    const rb = (rad(3) + rad(4)) / 2;
    ctx.fillStyle = c.light ? 'rgba(22,24,29,0.35)' : 'rgba(226,232,240,0.35)';
    for (let k = 0; k < 140; k++) { const a = k * 2.399, rr = rb + Math.sin(k * 7.1) * (rad(4) - rad(3)) * 0.18; ctx.fillRect(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 1.5, 1.5); }
    P.forEach((p, i) => {
      const r = rad(i), sel = p[0] === S.sel;
      ctx.strokeStyle = sel ? selCol() : c.line; ctx.lineWidth = sel ? 1.5 : 1;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
      const a = phase[i] - 2 * Math.PI * S.t / p[5];   // anticlockwise on screen
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r, pr = [3, 4.5, 4.5, 3.5, 9, 8, 6, 6][i] * (W < 640 ? 0.85 : 1);
      if (p[0] === 'saturn') { ctx.strokeStyle = '#d6b56a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(x, y, pr * 1.8, pr * 0.55, -0.4, 0, Math.PI * 2); ctx.stroke(); }
      ball(x, y, pr, p[9]);
      if (sel) ring(x, y, pr);
      hits.push({ k: p[0], x, y, r: pr });
      if (sel || W >= 640) text(ctx, p[1], x, y - pr - 7, { size: sel ? 13 : 11, weight: sel ? 700 : 500, align: 'center', color: sel ? c.ink : c.text2 });
    });
    text(ctx, T.notScale, W - 10, H - 10, { size: 11, align: 'right', color: c.text3 });
    if (W >= 640) text(ctx, T.belt, cx, cy + rb + 4, { size: 10, align: 'center', color: c.text3 });
  }

  function drawSize(W, H) {
    const gap = W < 640 ? 6 : 12, sunShow = W * 0.1;
    const total = P.reduce((s, p) => s + p[6], 0) + 0.7 * 120536;   // + room for Saturn's rings
    const scale = Math.min((W - sunShow - 20 - gap * 8) / total, (H * 0.55) / 142984);
    const cy = H * 0.5, sunR = SUN_D / 2 * scale;
    // the Sun's edge, far bigger than the page
    ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(sunShow - sunR, cy, sunR, -Math.PI / 2, Math.PI / 2); ctx.fill();
    text(ctx, T.sun, 8, 22, { size: 12, weight: 700, color: c.light ? '#92400e' : '#fcd34d' });
    let x = sunShow + gap + 8;
    P.forEach((p) => {
      const r = Math.max(1.2, p[6] / 2 * scale), sel = p[0] === S.sel;
      if (p[0] === 'saturn') { x += r * 0.7; ctx.strokeStyle = '#d6b56a'; ctx.lineWidth = Math.max(1, r * 0.12); ctx.beginPath(); ctx.ellipse(x + r, cy, r * 1.65, r * 0.45, -0.25, 0, Math.PI * 2); ctx.stroke(); }
      ball(x + r, cy, r, p[9]);
      if (sel) ring(x + r, cy, r);
      hits.push({ k: p[0], x: x + r, y: cy, r });
      const lx = x + r, ly = p[2] ? cy + r + 18 + (W < 640 && p[0] === 'neptune' ? 15 : 0) : cy - Math.max(r, 6) - 10;
      if (sel || W >= 640 || p[2]) text(ctx, p[1], lx, ly, { size: W < 640 ? 10 : 12, weight: sel ? 700 : 500, align: 'center', color: sel ? c.ink : c.text2 });
      x += 2 * r + gap + (p[0] === 'saturn' ? r * 0.7 : 0);
    });
    text(ctx, T.scaleNote, W - 10, H - 10, { size: 11, align: 'right', color: c.text3 });
  }

  function drawDist(W, H) {
    const maxAU = S.zoom === 'all' ? 31 : 1.7, x0 = 30, x1 = W - 20, y = H * 0.52, X = (au) => x0 + au / maxAU * (x1 - x0);
    const all = S.zoom === 'all';
    ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(x0, y, all ? 6 : 12, 0, Math.PI * 2); ctx.fill();
    text(ctx, T.sun, x0, y + 30, { size: 12, weight: 700, align: 'center', color: c.light ? '#92400e' : '#fcd34d' });
    ctx.strokeStyle = c.lineHard; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
    // AU ticks
    const step = S.zoom === 'all' ? 5 : 0.5;
    for (let a = 0; a <= maxAU + 1e-9; a += step) {
      const x = X(a); ctx.beginPath(); ctx.moveTo(x, H - 40); ctx.lineTo(x, H - 34); ctx.stroke();
      text(ctx, MLX.num(a, step < 1 ? 1 : 0), x, H - 20, { size: 11, mono: true, align: 'center', color: c.text3 });
    }
    text(ctx, 'AU', x1, H - 6, { size: 11, align: 'right', color: c.text3 });
    ctx.strokeStyle = c.line; ctx.beginPath(); ctx.moveTo(x0, H - 37); ctx.lineTo(x1, H - 37); ctx.stroke();
    let lastX = -1e9, alt = 0;
    P.forEach((p) => {
      if (p[3] > maxAU) return;
      const x = X(p[3]), sel = p[0] === S.sel, r = 5;
      ball(x, y, r, p[9]);
      if (sel) ring(x, y, r);
      hits.push({ k: p[0], x, y, r });
      if (all && p[3] < 2) { if (sel) text(ctx, p[1], x - 4, y + 66, { size: 13, weight: 700, align: 'left', color: c.ink }); return; }
      alt = x - lastX < 60 ? alt + 1 : 0; lastX = x;
      const ly = y - 16 - (alt % 3) * 16;
      text(ctx, p[1], x, ly, { size: sel ? 13 : 11, weight: sel ? 700 : 500, align: 'center', color: sel ? c.ink : c.text2 });
    });
    if (all) {
      const gx = X(0.387);
      text(ctx, '↑ ' + L(T.innerG), gx - 8, y + 48, { size: 11, color: c.text2 });
    }
    text(ctx, T.trueScale, x1, 22, { size: 11, align: 'right', color: c.text3 });
  }

  window.SolarSystem = {
    S, update,
    frames(n) { for (let i = 0; i < (n || 1); i++) tick(1 / 60); },
    set(o) { Object.assign(S, o); if (o.sel) sel.value = o.sel; show(); },
  };
  show();
});
