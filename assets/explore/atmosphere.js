/* Gr9 The atmosphere — three views.
 *  Layers: an altitude probe from the ground to 700 km. The bottom 100 km fill most of the picture; above that the
 *    thermosphere is squeezed (a break in the scale). Temperature follows the lesson's table: 15 °C at the ground →
 *    −56 °C at 12 km (troposphere) → about 0 °C at 50 km (stratosphere, warmed by ozone absorbing UV) → −90 °C at
 *    80 km (mesosphere) → rising to about 2 000 °C high in the thermosphere. Air pressure p = 101,3 kPa × e^(−h/7,2 km),
 *    so 19% of sea level at 12 km and under 0,1% at 50 km, as the lesson says.
 *  Air: 100 particles of dry air (78 N₂, 21 O₂, 1 Ar); "Zoom into the last 1%" shows argon 0,93%, CO₂ 0,04% and the rest.
 *  Greenhouse: sunlight (short-wave) in, infrared (long-wave) out. More greenhouse gas sends more of the outgoing
 *    infrared back down. Average surface temperature: no greenhouse gases −18 °C, natural amount +15 °C, and about
 *    +1 °C more for each extra 50% of CO₂ (a simplified round figure for the enhanced greenhouse effect).
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text } = MLX;
  const T = {
    aria: { en: 'Atmosphere simulator: the layers and temperature with altitude, the gases in air, and the greenhouse effect', af: 'Atmosfeersimulator: die lae en temperatuur met hoogte, die gasse in lug, en die kweekhuiseffek' },
    view: { en: 'View', af: 'Aansig' }, vLay: { en: 'Layers', af: 'Lae' }, vAir: { en: 'Gases in air', af: 'Gasse in lug' }, vGh: { en: 'Greenhouse effect', af: 'Kweekhuiseffek' },
    alt: { en: 'Altitude', af: 'Hoogte' }, layer: { en: 'Layer', af: 'Laag' }, temp: { en: 'Temperature', af: 'Temperatuur' }, pres: { en: 'Air pressure', af: 'Lugdruk' },
    ofSea: { en: 'of sea level', af: 'van seevlak' }, probe: { en: 'Move the probe up', af: 'Skuif die sonde op' }, here: { en: 'Found here', af: 'Hier gevind' },
    tTrend: { en: 'Temperature going up', af: 'Temperatuur hoe hoër' }, falls: { en: 'falls', af: 'daal' }, rises: { en: 'rises', af: 'styg' },
    xT: { en: 'Temperature (°C)', af: 'Temperatuur (°C)' }, km: { en: 'km', af: 'km' }, brk: { en: 'scale squeezed above 100 km', af: 'skaal saamgedruk bo 100 km' },
    ozone: { en: 'ozone layer', af: 'osoonlaag' }, gas: { en: 'Gas', af: 'Gas' }, zoom: { en: 'Zoom into the last 1%', af: 'Zoem in op die laaste 1%' },
    in100: { en: 'Particles in every 100', af: 'Deeltjies in elke 100' }, share: { en: 'Share of dry air', af: 'Deel van droë lug' }, role: { en: 'Why it matters', af: 'Waarom dit saak maak' },
    ghg: { en: 'Greenhouse gases', af: 'Kweekhuisgasse' }, none: { en: 'None', af: 'Geen' }, nat: { en: 'Natural', af: 'Natuurlik' }, more: { en: 'Extra CO₂', af: 'Ekstra CO₂' },
    co2: { en: 'CO₂ compared with before 1800', af: 'CO₂ vergeleke met voor 1800' }, surf: { en: 'Average surface temperature', af: 'Gemiddelde oppervlaktemperatuur' },
    back: { en: 'Infrared sent back down', af: 'Infrarooi teruggestuur' }, sun: { en: 'sunlight (short-wave) passes through', af: 'sonlig (kortgolf) gaan deur' },
    ir: { en: 'Earth gives off infrared (long-wave) heat', af: 'die Aarde straal infrarooi (langgolf) hitte uit' }, trap: { en: 'greenhouse gases send some back', af: 'kweekhuisgasse stuur ’n deel terug' },
    space: { en: 'escapes to space', af: 'ontsnap na die ruimte' },
    capLay: { en: 'Temperature does not just fall as you go up: it falls, rises, falls and rises again. That pattern is how the four layers are told apart.', af: 'Temperatuur daal nie net hoe hoër jy gaan nie: dit daal, styg, daal en styg weer. Dié patroon is hoe die vier lae van mekaar onderskei word.' },
    capAir: { en: 'Air is a mixture. Nitrogen and oxygen make up 99% of it; carbon dioxide is only 4 particles in every 10 000, yet it is the main greenhouse gas.', af: 'Lug is ’n mengsel. Stikstof en suurstof maak 99% daarvan uit; koolstofdioksied is net 4 deeltjies in elke 10 000, tog is dit die belangrikste kweekhuisgas.' },
    capGh0: { en: 'With no greenhouse gases all the infrared escapes, and Earth would average −18 °C: frozen.', af: 'Sonder kweekhuisgasse ontsnap al die infrarooi, en die Aarde sou gemiddeld −18 °C wees: gevries.' },
    capGh1: { en: 'The natural greenhouse effect keeps Earth at about +15 °C, warm enough for liquid water and life.', af: 'Die natuurlike kweekhuiseffek hou die Aarde op sowat +15 °C, warm genoeg vir vloeibare water en lewe.' },
    capGh2: { en: 'Burning fossil fuels and clearing forests add CO₂, so more heat is sent back down and the average temperature rises: the enhanced greenhouse effect (global warming).', af: 'Die verbranding van fossielbrandstowwe en ontbossing voeg CO₂ by, dus word meer hitte teruggestuur en die gemiddelde temperatuur styg: die versterkte kweekhuiseffek (aardverwarming).' },
  };
  const LAY = [ // key, name, bottom, top (km), feature text, colour
    ['tro', { en: 'Troposphere', af: 'Troposfeer' }, 0, 12, { en: 'all weather and clouds; about 75% of the air’s mass; we live here', af: 'alle weer en wolke; sowat 75% van die lug se massa; ons woon hier' }, '#38bdf8'],
    ['str', { en: 'Stratosphere', af: 'Stratosfeer' }, 12, 50, { en: 'the ozone layer (20–35 km) absorbs UV; jets cruise near its base', af: 'die osoonlaag (20–35 km) absorbeer UV; straalvliegtuie vlieg naby sy basis' }, '#818cf8'],
    ['mes', { en: 'Mesosphere', af: 'Mesosfeer' }, 50, 80, { en: 'the coldest layer; most meteors burn up here', af: 'die koudste laag; die meeste meteore brand hier uit' }, '#a78bfa'],
    ['the', { en: 'Thermosphere', af: 'Termosfeer' }, 80, 700, { en: 'very thin air; auroras; the International Space Station orbits at about 400 km', af: 'baie dun lug; aurora’s; die Internasionale Ruimtestasie wentel op sowat 400 km' }, '#f472b6'],
  ];
  const PROF = [[0, 15], [12, -56], [20, -56], [50, 0], [80, -90], [90, -88], [100, -75], [120, 20], [150, 500], [200, 900], [300, 1400], [450, 1800], [700, 2000]];
  const tempAt = (h) => { for (let i = 1; i < PROF.length; i++) if (h <= PROF[i][0]) { const [h0, t0] = PROF[i - 1], [h1, t1] = PROF[i]; return t0 + (t1 - t0) * (h - h0) / (h1 - h0); } return 2000; };
  const presAt = (h) => 100 * Math.exp(-h / 7.2);    // % of sea level
  const layerAt = (h) => LAY.find(l => h < l[3]) || LAY[3];
  const GAS = [
    ['N2', 'N₂', { en: 'Nitrogen', af: 'Stikstof' }, 78.08, '#60a5fa', { en: 'unreactive; dilutes the oxygen', af: 'onreaktief; verdun die suurstof' }],
    ['O2', 'O₂', { en: 'Oxygen', af: 'Suurstof' }, 20.95, '#f87171', { en: 'needed for respiration and burning', af: 'nodig vir respirasie en verbranding' }],
    ['Ar', 'Ar', { en: 'Argon', af: 'Argon' }, 0.93, '#facc15', { en: 'an inert noble gas', af: '’n onreaktiewe edelgas' }],
    ['CO2', 'CO₂', { en: 'Carbon dioxide', af: 'Koolstofdioksied' }, 0.04, '#4ade80', { en: 'used in photosynthesis; the main greenhouse gas', af: 'word in fotosintese gebruik; die belangrikste kweekhuisgas' }],
    ['oth', '…', { en: 'Neon, helium, methane and others', af: 'Neon, helium, metaan en ander' }, 0.002, '#cbd5e1', { en: 'trace gases (water vapour varies, 0–4%)', af: 'spoorgasse (waterdamp wissel, 0–4%)' }],
  ];
  const S = { view: 'lay', h: 8, gas: 'N2', zoom: false, g: 1, co2: 100, t: 0 };

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 420 : Math.max(380, Math.min(460, Math.round(w * 0.55))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.layer, unit: '' });
  const ro = MLX.readout(prim.el, [['a', T.alt], ['b', T.temp], ['c', T.pres], ['d', T.here]]);
  const rowEls = prim.el.querySelectorAll('.mlx-row'), rowLab = prim.el.querySelectorAll('.mlx-row > span:first-child');
  const head = prim.el.querySelector('.mlx-card-title'), unitEl = prim.el.querySelector('.mlx-primary-unit');
  const setRows = (labs) => labs.forEach((l, i) => { rowEls[i].style.display = l ? '' : 'none'; if (l) rowLab[i].textContent = L(l); });

  const cv = MLX.card(ui.side, T.view);
  const segV = MLX.seg(cv, { options: [['lay', T.vLay], ['air', T.vAir], ['gh', T.vGh]], value: S.view, onChange: (v) => { S.view = v; show(); } });
  // layers
  const hFromV = (v) => v <= 100 ? v : 100 + (v - 100) * 6;   // slider 0..200 → 0..700 km
  const vFromH = (h) => h <= 100 ? h : 100 + (h - 100) / 6;
  const cL = MLX.card(ui.side, null);
  const slH = MLX.slider(cL, { label: T.probe, min: 0, max: 200, step: 1, value: vFromH(S.h), fmt: (v) => MLX.big(hFromV(v)) + ' km', minLabel: '0 km', maxLabel: '700 km', onInput: (v) => { S.h = hFromV(v); update(); } });
  const bL = MLX.h('div', { class: 'mlx-btns', style: 'flex-wrap:wrap' }); cL.appendChild(bL);
  LAY.forEach(l => MLX.button(bL, l[1], () => { S.h = l[0] === 'the' ? 400 : (l[2] + l[3]) / 2; slH.set(vFromH(S.h)); update(); }));
  // air
  const cA = MLX.card(ui.side, null);
  const fA = MLX.h('div', { class: 'mlx-btns', style: 'flex-wrap:wrap' }); cA.appendChild(fA);
  GAS.forEach(g => MLX.button(fA, g[1] === '…' ? { en: 'Others', af: 'Ander' } : g[1], () => { S.gas = g[0]; if (g[3] < 1) { S.zoom = true; chZ.set(true); } update(); }));
  const chZ = MLX.check(cA, { label: T.zoom, value: S.zoom, onChange: (v) => { S.zoom = v; update(); } });
  // greenhouse
  const cG = MLX.card(ui.side, null);
  const segG = MLX.seg(cG, { label: T.ghg, options: [[0, T.none], [1, T.nat], [2, T.more]], value: S.g, onChange: (v) => { S.g = v; cCo.style.display = v === 2 ? '' : 'none'; update(); } });
  const cCo = MLX.h('div'); cG.appendChild(cCo); cCo.style.display = 'none';
  MLX.slider(cCo, { label: T.co2, min: 100, max: 250, step: 5, value: S.co2, fmt: (v) => v + '%', onInput: (v) => { S.co2 = v; update(); } });

  function show() {
    cL.style.display = S.view === 'lay' ? '' : 'none'; cA.style.display = S.view === 'air' ? '' : 'none'; cG.style.display = S.view === 'gh' ? '' : 'none';
    update();
  }
  const surfT = () => S.g === 0 ? -18 : S.g === 1 ? 15 : 15 + (Math.max(S.co2, 100) - 100) / 50;
  const backFrac = () => S.g === 0 ? 0 : S.g === 1 ? 0.6 : Math.min(0.8, 0.6 + (S.co2 - 100) / 750);

  function update() {
    let cap;
    if (S.view === 'lay') {
      const l = layerAt(S.h), t = tempAt(S.h), p = presAt(S.h);
      head.textContent = L(T.layer); prim.set(L(l[1])); unitEl.textContent = '';
      setRows([T.alt, T.temp, T.pres, T.here]);
      ro.set('a', MLX.big(S.h) + ' km'); ro.set('b', (t < 0 ? '−' : '') + MLX.big(Math.abs(t)) + ' °C');
      ro.set('c', (p >= 10 ? MLX.num(p, 0) : p >= 0.1 ? MLX.num(p, 1) : p >= 0.001 ? MLX.num(p, 3) : '< 0' + (MLX.af ? ',' : '.') + '001') + '% ' + L(T.ofSea));
      ro.set('d', L(l[4]));
      cap = T.capLay;
    } else if (S.view === 'air') {
      const g = GAS.find(x => x[0] === S.gas);
      head.textContent = L(T.gas); prim.set(L(g[2])); unitEl.textContent = g[1] === '…' ? '' : g[1];
      setRows([T.share, T.in100, T.role, null]);
      ro.set('a', (g[3] >= 1 ? MLX.num(g[3], 0) : g[3] >= 0.01 ? MLX.num(g[3], 2) : MLX.num(g[3], 3)) + '%');
      ro.set('b', g[3] >= 0.5 ? MLX.num(Math.round(g[3]), 0) : L({ en: 'less than 1', af: 'minder as 1' }) + (g[0] === 'CO2' ? ' (' + L({ en: '4 in 10 000', af: '4 in 10 000' }) + ')' : ''));
      ro.set('c', L(g[5]));
      cap = T.capAir;
    } else {
      head.textContent = L(T.surf); const st = surfT(); prim.set((st < 0 ? '−' : '+') + MLX.num(Math.abs(st), S.g === 2 && st % 1 ? 1 : 0)); unitEl.textContent = '°C';
      setRows([T.back, S.g === 2 ? T.co2 : null, null, null]);
      ro.set('a', Math.round(backFrac() * 100) + '%'); ro.set('b', S.co2 + '%');
      cap = S.g === 0 ? T.capGh0 : S.g === 1 ? T.capGh1 : T.capGh2;
    }
    ui.setCaption(cap);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + prim.el.innerText.replace(/\n+/g, ', ') + '.');
    ui.cv.draw();
  }

  MLX.loop(ui.cv.el, (dt) => { if (MLX.reducedMotion || S.view === 'air') return; S.t += dt; ui.cv.draw(); }).start();
  MLX.onTheme(() => ui.cv.draw());
  ui.cv.el.addEventListener('click', (e) => {
    if (S.view !== 'lay') return;
    const r = ui.cv.el.getBoundingClientRect(), y = e.clientY - r.top;
    const h = Y2h(y); if (h != null) { S.h = Math.round(h); slH.set(vFromH(S.h)); update(); }
  });

  let c, ctx, Y2h = () => null;
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    if (S.view === 'lay') drawLay(W, H); else if (S.view === 'air') drawAir(W, H); else drawGh(W, H);
  }

  function drawLay(W, H) {
    const y0 = H - 28, y1 = 14, yB = y1 + (y0 - y1) * 0.2;   // y for 0 km, 700 km and 100 km
    const Y = (h) => h <= 100 ? y0 - (y0 - yB) * h / 100 : yB - (yB - y1) * (h - 100) / 600;
    Y2h = (y) => y > y0 || y < y1 ? null : y >= yB ? (y0 - y) / (y0 - yB) * 100 : 100 + (yB - y) / (yB - y1) * 600;
    const xL = 0, xR = W < 640 ? W * 0.5 : W * 0.55, gx0 = xR + 44, gx1 = W - 14;
    LAY.forEach((l, i) => {
      const ya = Y(l[3]), yb = Y(l[2]), on = layerAt(S.h) === l;
      ctx.fillStyle = l[5]; ctx.globalAlpha = on ? 0.26 : 0.12; ctx.fillRect(xL, ya, xR - xL, yb - ya); ctx.globalAlpha = 1;
      text(ctx, l[1], 10, l[0] === 'the' ? Y(560) : (ya + yb) / 2 + 4, { size: W < 640 ? 11 : 13, weight: on ? 700 : 600, color: on ? c.ink : c.text2 });
    });
    // ozone band 20–35 km
    ctx.fillStyle = c.light ? 'rgba(99,102,241,0.18)' : 'rgba(129,140,248,0.22)'; ctx.fillRect(xL, Y(35), xR - xL, Y(20) - Y(35));
    text(ctx, T.ozone, xR - 6, Y(27.5) + 4, { size: 11, align: 'right', color: c.light ? '#4338ca' : '#c7d2fe' });
    // break in the scale
    ctx.strokeStyle = c.lineHard; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(0, yB); ctx.lineTo(W, yB); ctx.stroke(); ctx.setLineDash([]);
    if (W >= 640) text(ctx, T.brk, xR - 6, yB - 5, { size: 10, align: 'right', color: c.text3 });
    // ground, clouds, plane, meteor, aurora, ISS
    ctx.fillStyle = c.light ? '#86efac' : '#14532d'; ctx.fillRect(0, y0, W, H - y0);
    const cloud = (x, y, s) => { ctx.fillStyle = c.light ? 'rgba(100,116,139,0.45)' : 'rgba(226,232,240,0.55)'; [[0, 0, 1], [0.9, -0.3, 0.8], [1.7, 0, 0.9]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); ctx.fill(); }); };
    cloud(xR * 0.55, Y(3), 7); cloud(xR * 0.75, Y(6), 6);
    text(ctx, '✈', xR * 0.4, Y(11) + 4, { size: 14, color: c.text });
    const mt = (S.t % 4) / 4, mx = xR * (0.85 - mt * 0.25), my = Y(95 - mt * 25);
    ctx.strokeStyle = 'rgba(251,191,36,' + (1 - mt) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(mx + 14, my - 10); ctx.lineTo(mx, my); ctx.stroke();
    ctx.strokeStyle = 'rgba(74,222,128,' + (0.4 + 0.25 * Math.sin(S.t * 1.5)) + ')'; ctx.lineWidth = 3;
    for (let k = 0; k < 3; k++) { ctx.beginPath(); for (let x = xR * 0.4; x <= xR * 0.95; x += 4) { const y = Y(130 + k * 40) + Math.sin(x / 14 + S.t + k) * 4; x === xR * 0.4 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
    text(ctx, 'ISS', xR * 0.7, Y(400) + 4, { size: 11, weight: 700, color: c.text });
    // probe
    const yp = Y(S.h);
    ctx.strokeStyle = c.accent; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, yp); ctx.lineTo(gx1, yp); ctx.stroke();
    ctx.fillStyle = c.accent; ctx.beginPath(); ctx.arc(xR - 18, yp, 5, 0, Math.PI * 2); ctx.fill();
    // altitude ticks
    [0, 12, 50, 80, 100, 300, 700].forEach(h => text(ctx, h + '', xR + 4, Y(h) + 4, { size: 10, mono: true, color: c.text3 }));
    text(ctx, 'km', xR + 4, y1 + 2, { size: 10, color: c.text3 });
    // temperature graph
    const tMin = -100, tMax = W < 640 ? 100 : 100, X = (t) => gx0 + (Math.max(tMin, Math.min(t, 2000)) - tMin) / (tMax - tMin) * (gx1 - gx0);
    // the graph uses −100 … +100 °C for the bottom 100 km; above the break, a squeezed 0 … 2 000 °C scale
    const Xhi = (t) => gx0 + (t + 100) / 2100 * (gx1 - gx0);
    ctx.strokeStyle = c.line; ctx.lineWidth = 1;
    [-100, -50, 0, 50, 100].forEach(t => { const x = X(t); ctx.beginPath(); ctx.moveTo(x, yB); ctx.lineTo(x, y0); ctx.stroke(); if (W >= 640 || t % 100 === 0) text(ctx, (t < 0 ? '−' : '') + Math.abs(t), x, y0 + 14, { size: 10, mono: true, align: 'center', color: c.text3 }); });
    text(ctx, T.xT, (gx0 + gx1) / 2, H - 2, { size: 11, align: 'center', color: c.text2 });
    ctx.strokeStyle = c.light ? '#dc2626' : '#f87171'; ctx.lineWidth = 2.2; ctx.beginPath();
    for (let h = 0; h <= 100; h += 1) { const x = X(tempAt(h)), y = Y(h); h ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke();
    ctx.beginPath(); for (let h = 100; h <= 700; h += 5) { const x = Xhi(tempAt(h)), y = Y(h); h === 100 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
    text(ctx, '2 000 °C', gx1, y1 + 10, { size: 10, mono: true, align: 'right', color: c.text3 });
    const tp = tempAt(S.h), xp = S.h <= 100 ? X(tp) : Xhi(tp);
    ctx.fillStyle = c.ink; ctx.beginPath(); ctx.arc(xp, yp, 5, 0, Math.PI * 2); ctx.fill();
  }

  function drawAir(W, H) {
    const g = GAS.find(x => x[0] === S.gas);
    if (!S.zoom) {
      const n = 10, size = Math.min((W - 40) / n, (H - 60) / n), x0 = (W - size * n) / 2, y0 = 34;
      let k = 0;
      [['N2', 78], ['O2', 21], ['Ar', 1]].forEach(([key, cnt]) => {
        const gg = GAS.find(x => x[0] === key);
        for (let i = 0; i < cnt; i++, k++) {
          const x = x0 + (k % n + 0.5) * size, y = y0 + (Math.floor(k / n) + 0.5) * size, on = key === S.gas, r = size * 0.32;
          ctx.globalAlpha = on ? 1 : 0.35; ctx.fillStyle = gg[4];
          if (key === 'Ar') { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
          else { ctx.beginPath(); ctx.arc(x - r * 0.45, y, r * 0.7, 0, Math.PI * 2); ctx.arc(x + r * 0.45, y, r * 0.7, 0, Math.PI * 2); ctx.fill(); }
          ctx.globalAlpha = 1;
        }
      });
      text(ctx, { en: '100 particles of dry air', af: '100 deeltjies droë lug' }, W / 2, 20, { size: 13, weight: 700, align: 'center', color: c.ink });
    } else {
      // bar of the last 1%
      const rest = GAS.slice(2), tot = rest.reduce((s, x) => s + x[3], 0), x0 = 30, x1 = W - 30, yb = H * 0.42, bh = 46;
      text(ctx, { en: 'The last 1% of the air, enlarged', af: 'Die laaste 1% van die lug, vergroot' }, W / 2, 26, { size: 13, weight: 700, align: 'center', color: c.ink });
      let x = x0;
      rest.forEach((gg, i) => {
        const w = Math.max(gg[3] / tot * (x1 - x0), 3), on = gg[0] === S.gas;
        ctx.fillStyle = gg[4]; ctx.globalAlpha = on ? 1 : 0.45; ctx.fillRect(x, yb, w, bh); ctx.globalAlpha = 1;
        if (on) { ctx.strokeStyle = c.ink; ctx.lineWidth = 2; ctx.strokeRect(x, yb, w, bh); }
        const lx = i === 0 ? x + w / 2 : x + w + 6 + (i - 1) * 0, ly = i === 0 ? yb + bh + 20 : yb - 10 - (i - 1) * 16;
        text(ctx, gg[1] + '  ' + (gg[3] >= 0.01 ? MLX.num(gg[3], 2) : MLX.num(gg[3], 3)) + '%', i === 0 ? lx : x1, ly, { size: 12, weight: on ? 700 : 500, align: i === 0 ? 'center' : 'right', color: on ? c.ink : c.text2 });
        x += w;
      });
      text(ctx, { en: 'CO₂: about 4 particles in every 10 000', af: 'CO₂: sowat 4 deeltjies in elke 10 000' }, W / 2, H - 24, { size: 12, align: 'center', color: c.text2 });
    }
  }

  function drawGh(W, H) {
    const yG = H - 46, yA = H * 0.3, back = backFrac();
    // sky and atmosphere band
    ctx.fillStyle = c.light ? 'rgba(56,189,248,0.10)' : 'rgba(56,189,248,0.07)'; ctx.fillRect(0, yA, W, yG - yA);
    const gasA = S.g === 0 ? 0 : S.g === 1 ? 0.22 : 0.22 + (S.co2 - 100) / 600;
    ctx.fillStyle = 'rgba(148,163,184,' + gasA + ')'; ctx.fillRect(0, yA, W, 26);
    if (S.g > 0) text(ctx, T.trap, W - 10, yA + 17, { size: 11, align: 'right', color: c.text });
    ctx.fillStyle = c.light ? '#86efac' : '#166534'; ctx.fillRect(0, yG, W, H - yG);
    const tC = surfT(); ctx.fillStyle = tC < 0 ? (c.light ? '#e0f2fe' : '#bae6fd') : 'transparent'; if (tC < 0) ctx.fillRect(0, yG, W, 8);
    // sun
    ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(34, 30, 18, 0, Math.PI * 2); ctx.fill();
    text(ctx, T.sun, 60, 26, { size: 11, color: c.text2 });
    text(ctx, T.ir, W - 10, yG + 28, { size: 11, align: 'right', color: c.light ? '#14532d' : '#dcfce7' });
    // photons: sunlight straight down (yellow), infrared up (red, wavy); some reflected back down by the gas layer
    const n = 6;
    for (let i = 0; i < n; i++) {
      const p = ((S.t * 0.35 + i / n) % 1), x = W * (0.18 + 0.12 * i);
      // sunlight
      const ys = 10 + p * (yG - 10);
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, ys - 16); ctx.lineTo(x, ys); ctx.stroke();
      ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.moveTo(x, ys + 5); ctx.lineTo(x - 4, ys - 2); ctx.lineTo(x + 4, ys - 2); ctx.fill();
      // infrared going up from the ground (offset phase), turning back at the gas layer if this one is "trapped"
      const q = ((S.t * 0.3 + i / n + 0.5) % 1), xi = x + 26, trapped = i < Math.round(back * n);
      let yi, dir;
      if (!trapped) { yi = yG - q * (yG - 4); dir = -1; }
      else if (q < 0.5) { yi = yG - q * 2 * (yG - yA - 26); dir = -1; }
      else { yi = yA + 26 + (q - 0.5) * 2 * (yG - yA - 26); dir = 1; }
      ctx.strokeStyle = c.light ? '#dc2626' : '#f87171'; ctx.lineWidth = 2; ctx.beginPath();
      for (let k = 0; k <= 16; k++) { const yy = yi - dir * k, xx = xi + Math.sin((yy) / 3) * 3; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
      ctx.stroke();
    }
    if (back < 1) text(ctx, '↑ ' + L(T.space), W - 10, yA - 12, { size: 11, align: 'right', color: c.text3 });
    // thermometer
    const tx = W - 30, tTop = yA + 40, tBot = yG - 12, frac = (tC + 25) / 50;
    ctx.strokeStyle = c.lineHard; ctx.lineWidth = 1.5; MLX.roundRect(ctx, tx - 6, tTop, 12, tBot - tTop, 6); ctx.stroke();
    ctx.fillStyle = tC < 0 ? '#38bdf8' : '#ef4444'; const yT = tBot - frac * (tBot - tTop); ctx.fillRect(tx - 3, yT, 6, tBot - yT);
    text(ctx, (tC < 0 ? '−' : '+') + MLX.num(Math.abs(tC), tC % 1 ? 1 : 0) + ' °C', tx - 12, yT + 4, { size: 12, weight: 700, mono: true, align: 'right', color: c.ink });
  }

  window.Atmosphere = { S, update, tempAt, presAt, set(o) { Object.assign(S, o); if (o.view) segV.set(o.view); if ('h' in o) slH.set(vFromH(o.h)); if ('g' in o) { segG.set(o.g); cCo.style.display = o.g === 2 ? '' : 'none'; } if ('zoom' in o) chZ.set(o.zoom); show(); } };
  show();
});
