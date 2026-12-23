/* Gr9 The national electricity supply system — three views.
 *  A day on the grid: national demand over 24 hours (winter or summer) against the supply from each kind of power
 *    station. Rounded, simplified South African figures: night demand about 22 000 MW, winter evening peak about
 *    32 000 MW (summer about 27 500 MW); Koeberg nuclear 1 860 MW; coal fleet 30 000 MW minus breakdowns; solar and
 *    wind follow the sun and the weather; pumped storage and hydro up to 2 700 MW and diesel gas turbines up to
 *    3 000 MW are used for peaks. When demand is more than everything available, supply must be cut in turns:
 *    load shedding, roughly one stage per 1 000 MW short (Eskom's rule of thumb).
 *  From station to home: generation (~22 kV) → step-up transformer (400 kV) → transmission lines → substation
 *    (down to 132 kV, then 11 kV) → distribution by the municipality → pole transformer → 230 V at the plug.
 *  Save at peak time: the power one home uses at 18:00. Multiplying by a million homes turns watts into megawatts,
 *    so 1 kW saved in a million homes is 1 000 MW: about one stage of load shedding.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, big, text } = MLX;
  const T = {
    aria: { en: 'Electricity supply simulator: supply and demand over a day, the path from power station to home, and saving electricity', af: 'Elektrisiteitsvoorsieningsimulator: aanbod en vraag oor ’n dag, die pad van kragstasie tot huis, en elektrisiteit spaar' },
    view: { en: 'View', af: 'Aansig' }, vDay: { en: 'A day on the grid', af: '’n Dag op die netwerk' }, vPath: { en: 'Station to home', af: 'Kragstasie tot huis' }, vSave: { en: 'Save at peak time', af: 'Spaar in spitstyd' },
    season: { en: 'Season', af: 'Seisoen' }, win: { en: 'Winter', af: 'Winter' }, sum: { en: 'Summer', af: 'Somer' },
    hour: { en: 'Time of day', af: 'Tyd van die dag' }, brk: { en: 'Coal units broken down', af: 'Steenkooleenhede onklaar' }, sol: { en: 'Solar capacity', af: 'Sonkragkapasiteit' },
    dsl: { en: 'Run the diesel gas turbines', af: 'Laat die diesel-gasturbines loop' }, play: { en: 'Play the day', af: 'Speel die dag' }, pause: { en: 'Pause', af: 'Pouseer' },
    stage: { en: 'Load shedding', af: 'Beurtkrag' }, none: { en: 'None', af: 'Geen' }, st: { en: 'Stage', af: 'Fase' },
    dem: { en: 'Demand', af: 'Vraag' }, avail: { en: 'Available supply', af: 'Beskikbare aanbod' }, gap: { en: 'Spare or short', af: 'Oorskot of tekort' }, spare: { en: 'spare', af: 'oorskot' }, short: { en: 'short', af: 'tekort' },
    src: { nuc: { en: 'Nuclear', af: 'Kern' }, sol: { en: 'Solar', af: 'Son' }, wind: { en: 'Wind', af: 'Wind' }, coal: { en: 'Coal', af: 'Steenkool' }, hyd: { en: 'Hydro & pumped storage', af: 'Hidro en pompberging' }, dsl: { en: 'Diesel', af: 'Diesel' } },
    yT: { en: 'Power (GW)', af: 'Drywing (GW)' }, xT: { en: 'Hour', af: 'Uur' }, shortL: { en: 'shortfall', af: 'tekort' },
    step: { en: 'Stage', af: 'Stap' }, volt: { en: 'Voltage', af: 'Spanning' }, what: { en: 'What happens', af: 'Wat gebeur' }, prev: { en: 'Previous', af: 'Vorige' }, next: { en: 'Next', af: 'Volgende' },
    home: { en: 'Your home at 18:00', af: 'Jou huis om 18:00' }, mil: { en: 'If a million homes did the same', af: 'As ’n miljoen huise dieselfde doen' }, saved: { en: 'Saved compared with everything on', af: 'Gespaar vergeleke met alles aan' },
    lights: { en: 'Lights', af: 'Ligte' }, old: { en: 'Old bulbs', af: 'Ou gloeilampe' }, led: { en: 'LED', af: 'LED' },
    capDay: { en: 'Electricity cannot easily be stored, so supply must match demand every second. Peaks come in the morning and especially on winter evenings, when the sun has set and solar gives nothing.', af: 'Elektrisiteit kan nie maklik gestoor word nie, dus moet aanbod elke sekonde by vraag pas. Spitstye is soggens en veral op winteraande, wanneer die son ondergegaan het en sonkrag niks lewer nie.' },
    capPath: { en: 'High voltage means a small current, and a small current loses less energy as heat in the long transmission lines. Transformers step the voltage up for the journey and down again for safe use.', af: 'Hoë spanning beteken ’n klein stroom, en ’n klein stroom verloor minder energie as hitte in die lang transmissielyne. Transformators verhoog die spanning vir die reis en verlaag dit weer vir veilige gebruik.' },
    capSave: { en: 'Switching off the geyser and heater and using LED lights at peak time saves a few kilowatts in one home, but across a million homes that is thousands of megawatts: several stages of load shedding.', af: 'Om die geiser en verwarmer af te skakel en LED-ligte te gebruik in spitstyd spaar ’n paar kilowatt in een huis, maar oor ’n miljoen huise is dit duisende megawatt: etlike fases beurtkrag.' },
  };
  const COL = { nuc: '#a78bfa', sol: '#facc15', wind: '#2dd4bf', coal: '#78716c', hyd: '#38bdf8', dsl: '#fb923c' };
  const PATH = [
    [{ en: 'Power station', af: 'Kragstasie' }, '22 kV', { en: 'A turbine spins a generator, which makes alternating current at about 22 000 V.', af: '’n Turbine draai ’n generator, wat wisselstroom teen sowat 22 000 V opwek.' }],
    [{ en: 'Step-up transformer', af: 'Optransformator' }, '400 kV', { en: 'The voltage is raised to 400 000 V (some lines use 275 or 765 kV). The current drops by the same factor.', af: 'Die spanning word tot 400 000 V verhoog (sommige lyne gebruik 275 of 765 kV). Die stroom daal met dieselfde faktor.' }],
    [{ en: 'Transmission lines', af: 'Transmissielyne' }, '400 kV', { en: 'Pylons carry the national grid hundreds of kilometres from Mpumalanga to the cities. A small current means little energy is lost as heat.', af: 'Kragmaste dra die nasionale netwerk honderde kilometer van Mpumalanga na die stede. ’n Klein stroom beteken min energie gaan as hitte verlore.' }],
    [{ en: 'Substation', af: 'Substasie' }, '132 → 11 kV', { en: 'Near a town, transformers at a substation step the voltage down, first to 132 kV and then to 11 kV.', af: 'Naby ’n dorp verlaag transformators by ’n substasie die spanning, eers na 132 kV en dan na 11 kV.' }],
    [{ en: 'Distribution', af: 'Distribusie' }, '11 kV → 230 V', { en: 'The municipality’s lines carry 11 kV through the streets. A transformer on a pole or in a green box steps it down to 230 V.', af: 'Die munisipaliteit se lyne dra 11 kV deur die strate. ’n Transformator op ’n paal of in ’n groen kas verlaag dit na 230 V.' }],
    [{ en: 'Your home', af: 'Jou huis' }, '230 V', { en: 'The meter measures the energy used in kilowatt-hours, and the plugs supply 230 V AC.', af: 'Die meter meet die energie wat gebruik word in kilowatt-uur, en die proppe lewer 230 V WS.' }],
  ];
  const APP = [ // key, name, watts
    ['gey', { en: 'Geyser', af: 'Geiser' }, 3000], ['stv', { en: 'Stove (two plates)', af: 'Stoof (twee plate)' }, 2000], ['ket', { en: 'Kettle', af: 'Ketel' }, 2000],
    ['heat', { en: 'Heater', af: 'Verwarmer' }, 2000], ['tv', { en: 'TV', af: 'TV' }, 100], ['fr', { en: 'Fridge', af: 'Yskas' }, 150],
  ];
  const S = { view: 'day', win: true, h: 19, brk: 9000, sol: 6000, dsl: true, play: false, p: 0, on: { gey: true, stv: true, ket: true, heat: true, tv: true, fr: true }, led: false, t: 0 };

  const gauss = (h, m, s) => Math.exp(-((h - m) ** 2) / (2 * s * s));
  const smooth = (h, a, b) => 1 / (1 + Math.exp(-(h - a) * 2)) - 1 / (1 + Math.exp(-(h - b) * 2));
  const demand = (h) => S.win ? 22000 + 4000 * smooth(h, 6, 21.5) + 3000 * gauss(h, 7.5, 1.2) + 6000 * gauss(h, 19, 1.5)
    : 20000 + 4000 * smooth(h, 5.5, 21.5) + 1500 * gauss(h, 7, 1.2) + 3500 * gauss(h, 19.5, 1.5);
  const solarAt = (h) => { const [a, b] = S.win ? [6.8, 17.4] : [5.6, 19]; return h <= a || h >= b ? 0 : S.sol * Math.pow(Math.sin(Math.PI * (h - a) / (b - a)), 1.3) * (S.win ? 0.8 : 1); };
  const windAt = (h) => 3400 * (0.3 + 0.08 * Math.sin((h + 3) / 24 * Math.PI * 2));
  function mix(h) {
    const D = demand(h), nuc = 1860, sol = solarAt(h), wind = windAt(h), coalA = 30000 - S.brk, hydA = 2700, dslA = S.dsl ? 3000 : 0;
    const avail = nuc + sol + wind + coalA + hydA + dslA;
    let left = D; const take = (a) => { const v = Math.max(0, Math.min(a, left)); left -= v; return v; };
    return { D, avail, nuc: take(nuc), sol: take(sol), wind: take(wind), coal: take(coalA), hyd: take(hydA), dsl: take(dslA), short: Math.max(0, D - avail) };
  }
  const stageOf = (sh) => sh <= 0 ? 0 : Math.min(8, Math.ceil(sh / 1000));
  const homeW = () => APP.reduce((s, a) => s + (S.on[a[0]] ? a[2] : 0), 0) + (S.led ? 90 : 600);
  const allW = APP.reduce((s, a) => s + a[2], 0) + 600;

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 340 : Math.max(330, Math.min(420, Math.round(w * 0.48))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.stage, unit: '' });
  const ro = MLX.readout(prim.el, [['a', T.dem], ['b', T.avail], ['c', T.gap]]);
  const rowEls = prim.el.querySelectorAll('.mlx-row'), rowLab = prim.el.querySelectorAll('.mlx-row > span:first-child');
  const head = prim.el.querySelector('.mlx-card-title'), unitEl = prim.el.querySelector('.mlx-primary-unit');
  const setRows = (labs) => labs.forEach((l, i) => { rowEls[i].style.display = l ? '' : 'none'; if (l) rowLab[i].textContent = L(l); });

  const cv = MLX.card(ui.side, T.view);
  const segV = MLX.seg(cv, { options: [['day', T.vDay], ['path', T.vPath], ['save', T.vSave]], value: S.view, onChange: (v) => { S.view = v; S.play = false; show(); } });
  const cD = MLX.card(ui.side, null);
  const slH = MLX.slider(cD, { label: T.hour, min: 0, max: 23.5, step: 0.5, value: S.h, fmt: (v) => hh(v), onInput: (v) => { S.h = v; S.play = false; update(); } });
  const bD = MLX.h('div', { class: 'mlx-btns' }); cD.appendChild(bD);
  const bPlay = MLX.button(bD, T.play, () => { S.play = !S.play; update(); }, 'primary');
  const segS = MLX.seg(cD, { label: T.season, options: [[true, T.win], [false, T.sum]], value: S.win, onChange: (v) => { S.win = v; update(); } });
  MLX.slider(cD, { label: T.brk, min: 0, max: 14000, step: 1000, value: S.brk, fmt: (v) => big(v) + ' MW', onInput: (v) => { S.brk = v; update(); } });
  MLX.slider(cD, { label: T.sol, min: 0, max: 12000, step: 1000, value: S.sol, fmt: (v) => big(v) + ' MW', onInput: (v) => { S.sol = v; update(); } });
  const chD = MLX.check(cD, { label: T.dsl, value: S.dsl, onChange: (v) => { S.dsl = v; update(); } });
  const cP = MLX.card(ui.side, null);
  const bP = MLX.h('div', { class: 'mlx-btns' }); cP.appendChild(bP);
  const bPp = MLX.button(bP, T.prev, () => { S.p = Math.max(0, S.p - 1); update(); });
  const bPn = MLX.button(bP, T.next, () => { S.p = Math.min(PATH.length - 1, S.p + 1); update(); }, 'primary');
  const cS = MLX.card(ui.side, null);
  APP.forEach(a => MLX.check(cS, { label: { en: a[1].en + ' (' + big(a[2]) + ' W)', af: a[1].af + ' (' + big(a[2]) + ' W)' }, value: true, onChange: (v) => { S.on[a[0]] = v; update(); } }));
  MLX.seg(cS, { label: T.lights, options: [[false, { en: 'Old bulbs (10 × 60 W)', af: 'Ou gloeilampe (10 × 60 W)' }], [true, { en: 'LED (10 × 9 W)', af: 'LED (10 × 9 W)' }]], value: S.led, onChange: (v) => { S.led = v; update(); } });

  function hh(v) { const h = Math.floor(v), m = Math.round((v - h) * 60); return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0'); }
  function show() { cD.style.display = S.view === 'day' ? '' : 'none'; cP.style.display = S.view === 'path' ? '' : 'none'; cS.style.display = S.view === 'save' ? '' : 'none'; update(); }

  function update() {
    let cap;
    if (S.view === 'day') {
      const m = mix(S.h), st = stageOf(m.short);
      head.textContent = L(T.stage) + ' (' + hh(S.h) + ')'; prim.set(st ? L(T.st) + ' ' + st : L(T.none)); unitEl.textContent = '';
      setRows([T.dem, T.avail, T.gap]);
      ro.set('a', big(Math.round(m.D / 100) * 100) + ' MW'); ro.set('b', big(Math.round(m.avail / 100) * 100) + ' MW');
      ro.set('c', big(Math.round(Math.abs(m.avail - m.D) / 100) * 100) + ' MW ' + L(m.avail >= m.D ? T.spare : T.short));
      bPlay.textContent = L(S.play ? T.pause : T.play);
      cap = st ? { en: 'At ' + hh(S.h) + ' demand is ' + big(Math.round(m.short / 100) * 100) + ' MW more than all the power stations can supply, so areas are switched off in turns: stage ' + st + ' load shedding. Try fixing the breakdowns or adding solar.', af: 'Om ' + hh(S.h) + ' is die vraag ' + big(Math.round(m.short / 100) * 100) + ' MW meer as wat al die kragstasies kan lewer, dus word gebiede om die beurt afgeskakel: fase ' + st + '-beurtkrag. Probeer die onklaar eenhede regmaak of sonkrag byvoeg.' } : T.capDay;
    } else if (S.view === 'path') {
      const p = PATH[S.p];
      head.textContent = L(T.step) + ' ' + (S.p + 1) + ' / ' + PATH.length; prim.set(L(p[0])); unitEl.textContent = '';
      setRows([T.volt, T.what, null]); ro.set('a', p[1]); ro.set('b', L(p[2]));
      bPp.disabled = S.p === 0; bPn.disabled = S.p === PATH.length - 1;
      cap = T.capPath;
    } else {
      const w = homeW(), saved = allW - w;
      head.textContent = L(T.home); prim.set(big(w)); unitEl.textContent = 'W';
      setRows([T.mil, T.saved, null]);
      ro.set('a', big(w) + ' MW'); ro.set('b', big(saved) + ' MW ≈ ' + num(saved / 1000, 1) + ' ' + L({ en: 'stages', af: 'fases' }));
      cap = T.capSave;
    }
    ui.setCaption(cap);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + prim.el.innerText.replace(/\n+/g, ', ') + '.');
    ui.cv.draw();
  }

  let acc = 0;
  MLX.loop(ui.cv.el, (dt) => {
    S.t += dt;
    if (S.view === 'day' && S.play) { acc += dt * 3; if (acc >= 0.5) { acc = 0; S.h = (S.h + 0.5) % 24; slH.set(S.h); update(); } return; }
    if (S.view === 'path' && !MLX.reducedMotion) ui.cv.draw();
  }).start();
  MLX.onTheme(() => update());
  let hits = [];
  ui.cv.el.addEventListener('click', (e) => {
    const r = ui.cv.el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (S.view === 'path') { const h = hits.find(h => Math.abs(h.x - x) < h.w / 2 + 4); if (h) { S.p = h.i; update(); } }
  });

  let c, ctx;
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H); hits = [];
    if (S.view === 'day') drawDay(W, H); else if (S.view === 'path') drawPath(W, H); else drawSave(W, H);
  }

  function drawDay(W, H) {
    const small = W < 640, legH = small ? 34 : 20;
    const ax = MLX.axes(ctx, { x0: 4, y0: 10, w: W - 12, h: H - 14 - legH, xMin: 0, xMax: 24, yMin: 0, yMax: 40, xTitle: T.xT, yTitle: T.yT, xTicks: small ? 4 : 8, yTicks: 4, fmtX: (v) => String(Math.round(v)) });
    const { X, Y, box } = ax, keys = ['nuc', 'sol', 'wind', 'coal', 'hyd', 'dsl'], N = 96;
    const rows = []; for (let i = 0; i <= N; i++) { const h = i / N * 24; rows.push([h, mix(h)]); }
    let base = rows.map(() => 0);
    keys.forEach(k => {
      const top = rows.map((r, i) => base[i] + r[1][k]);
      ctx.fillStyle = COL[k]; ctx.globalAlpha = 0.75; ctx.beginPath();
      rows.forEach((r, i) => { const x = X(r[0]), y = Y(top[i] / 1000); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
      for (let i = N; i >= 0; i--) ctx.lineTo(X(rows[i][0]), Y(base[i] / 1000));
      ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1; base = top;
    });
    // shortfall between supply and demand
    ctx.fillStyle = 'rgba(229,72,77,0.55)';
    for (let i = 0; i < N; i++) { const a = rows[i][1], b = rows[i + 1][1]; if (a.short <= 0 && b.short <= 0) continue; ctx.beginPath(); ctx.moveTo(X(rows[i][0]), Y(a.avail / 1000)); ctx.lineTo(X(rows[i + 1][0]), Y(Math.min(b.avail, b.D) / 1000)); ctx.lineTo(X(rows[i + 1][0]), Y(b.D / 1000)); ctx.lineTo(X(rows[i][0]), Y(a.D / 1000)); ctx.closePath(); ctx.fill(); }
    // demand line
    ctx.strokeStyle = c.ink; ctx.lineWidth = 2.2; ctx.beginPath(); rows.forEach((r, i) => { const x = X(r[0]), y = Y(r[1].D / 1000); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke();
    text(ctx, T.dem, X(12), Y(demand(12) / 1000) - 8, { size: 12, weight: 700, align: 'center', color: c.ink });
    // current hour
    ctx.strokeStyle = c.accent; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(X(S.h), box.y0); ctx.lineTo(X(S.h), box.y1); ctx.stroke(); ctx.setLineDash([]);
    // legend
    let lx = 6, ly = H - legH + 12;
    keys.forEach(k => { const lab = L(T.src[k]), w = lab.length * 6.2 + 22; if (lx + w > W) { lx = 6; ly += 15; } ctx.fillStyle = COL[k]; ctx.fillRect(lx, ly - 8, 10, 10); text(ctx, lab, lx + 14, ly + 1, { size: 11, color: c.text2 }); lx += w; });
    const lab = L(T.shortL), w = lab.length * 6.2 + 22; if (lx + w > W) { lx = 6; ly += 15; } ctx.fillStyle = 'rgba(229,72,77,0.7)'; ctx.fillRect(lx, ly - 8, 10, 10); text(ctx, lab, lx + 14, ly + 1, { size: 11, color: c.text2 });
  }

  function drawPath(W, H) {
    const n = PATH.length, small = W < 640, pad = 24, gx = (W - 2 * pad) / (n - 1), y = H * 0.48;
    // wires: thick dashes where the voltage is high (thin current), with moving dots
    const hv = (i) => i >= 1 && i <= 2;
    for (let i = 0; i < n - 1; i++) {
      const x0 = pad + i * gx, x1 = x0 + gx;
      ctx.strokeStyle = hv(i) ? '#f59e0b' : c.lineHard; ctx.lineWidth = hv(i) ? 2 : 5; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
      for (let k = 0; k < 3; k++) { const f = ((S.t * 0.5 + k / 3) % 1); ctx.fillStyle = c.accent; ctx.beginPath(); ctx.arc(x0 + f * gx, y, hv(i) ? 2.5 : 4.5, 0, Math.PI * 2); ctx.fill(); }
    }
    PATH.forEach((p, i) => {
      const x = pad + i * gx, on = i === S.p, r = small ? 14 : 20;
      hits.push({ i, x, w: gx });
      ctx.fillStyle = on ? c.accent : (c.light ? '#e2e8f0' : '#1f2630'); ctx.strokeStyle = on ? c.ink : c.lineHard; ctx.lineWidth = on ? 2 : 1.2;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = on ? (c.light ? '#fff' : '#0b0f14') : c.text; ctx.fillStyle = ctx.strokeStyle; ctx.lineWidth = 1.6;
      icon(i, x, y, r * 0.6);
      const up = i % 2 === 0;
      if (small) return;
      text(ctx, p[1], x, up ? y - r - 10 : y + r + 18, { size: small ? 10 : 12, weight: 700, mono: true, align: 'center', color: on ? c.ink : c.text2 });
      text(ctx, p[0], x, up ? y + r + 18 : y - r - 10, { size: small ? 10 : 12, weight: on ? 700 : 500, align: i === 0 ? 'left' : i === n - 1 ? 'right' : 'center', color: on ? c.ink : c.text3 });
    });
    if (small) { const p = PATH[S.p]; text(ctx, p[0], W / 2, y + 52, { size: 14, weight: 700, align: 'center', color: c.ink }); text(ctx, p[1], W / 2, y + 72, { size: 13, weight: 700, mono: true, align: 'center', color: c.text2 }); }
    text(ctx, { en: 'thin orange line = high voltage, small current', af: 'dun oranje lyn = hoë spanning, klein stroom' }, W / 2, H - 12, { size: 11, align: 'center', color: c.text3 });
  }
  function icon(i, x, y, s) {
    ctx.beginPath();
    if (i === 0) { ctx.rect(x - s, y - s * 0.2, s * 1.2, s); ctx.moveTo(x + s * 0.4, y + s * 0.8); ctx.lineTo(x + s * 0.4, y - s); ctx.lineTo(x + s * 0.8, y - s); ctx.lineTo(x + s * 0.8, y + s * 0.8); }
    else if (i === 1 || i === 3) { ctx.arc(x - s * 0.35, y, s * 0.55, 0, Math.PI * 2); ctx.moveTo(x + s * 0.9, y); ctx.arc(x + s * 0.35, y, s * 0.55, 0, Math.PI * 2); }
    else if (i === 2) { ctx.moveTo(x - s * 0.7, y + s); ctx.lineTo(x, y - s); ctx.lineTo(x + s * 0.7, y + s); ctx.moveTo(x - s, y - s * 0.4); ctx.lineTo(x + s, y - s * 0.4); ctx.moveTo(x - s * 0.45, y + s * 0.2); ctx.lineTo(x + s * 0.45, y + s * 0.2); }
    else if (i === 4) { ctx.moveTo(x, y + s); ctx.lineTo(x, y - s); ctx.moveTo(x - s * 0.7, y - s * 0.6); ctx.lineTo(x + s * 0.7, y - s * 0.6); ctx.rect(x + s * 0.1, y - s * 0.2, s * 0.6, s * 0.6); }
    else { ctx.moveTo(x - s, y); ctx.lineTo(x, y - s); ctx.lineTo(x + s, y); ctx.moveTo(x - s * 0.7, y); ctx.lineTo(x - s * 0.7, y + s * 0.8); ctx.lineTo(x + s * 0.7, y + s * 0.8); ctx.lineTo(x + s * 0.7, y); }
    ctx.stroke();
  }

  function drawSave(W, H) {
    const items = APP.map(a => [a[1], a[2], S.on[a[0]]]).concat([[{ en: 'Lights', af: 'Ligte' }, S.led ? 90 : 600, true]]);
    const top = 30, rowH = Math.min(34, (H - top - 30) / items.length), labW = W < 640 ? 96 : 150, x0 = labW + 14, x1 = W - 70, max = 3000;
    text(ctx, { en: 'Power used by one home at 18:00 (watts)', af: 'Drywing wat een huis om 18:00 gebruik (watt)' }, 10, 18, { size: 12, weight: 700, color: c.ink });
    items.forEach(([name, w, on], i) => {
      const y = top + i * rowH, bw = (x1 - x0) * w / max;
      text(ctx, name, labW + 4, y + rowH / 2 + 4, { size: 12, align: 'right', color: on ? c.text : c.text3 });
      ctx.fillStyle = on ? (w >= 2000 ? '#e5484d' : c.accent) : (c.light ? '#e2e8f0' : '#252c36'); ctx.fillRect(x0, y + 5, Math.max(bw, 2), rowH - 10);
      text(ctx, on ? big(w) + ' W' : L({ en: 'off', af: 'af' }), x0 + Math.max(bw, 2) + 6, y + rowH / 2 + 4, { size: 11, mono: true, color: on ? c.text2 : c.text3 });
    });
    text(ctx, L({ en: 'Total', af: 'Totaal' }) + ': ' + big(homeW()) + ' W', W - 10, H - 10, { size: 13, weight: 700, align: 'right', color: c.ink });
  }

  window.ElectricitySupply = { S, update, mix, demand, stageOf, set(o) { Object.assign(S, o); if (o.view) segV.set(o.view); if ('h' in o) slH.set(o.h); if ('win' in o) segS.set(o.win); if ('dsl' in o) chD.set(o.dsl); show(); } };
  show();
});
