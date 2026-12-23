/* Gr11 Excretion — the nephron and water balance (ADH).
 * A day's water budget: water in (drinks + food + respiration) minus water out
 * through lungs, faeces and sweat. The kidneys excrete the rest as urine, but
 * never less than about 0.5 L (needed to remove the day's urea). Concentration
 * = solute load (~600 mOsm/day) ÷ urine volume, from ~50 up to ~1200 mOsm/L.
 * The kidneys filter ~180 L a day and reabsorb all but the urine; ADH sets how
 * much water the collecting ducts take back.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text } = MLX;
  const T = {
    aria: { en: 'A nephron with the glomerulus, tubule, loop of Henle and collecting duct', af: '\'n Nefron met die glomerulus, buisie, lus van Henle en versamelbuis' },
    day: { en: 'Your day', af: 'Jou dag' }, drink: { en: 'Water drunk', af: 'Water gedrink' },
    sweat: { en: 'Sweating', af: 'Sweet' }, cool: { en: 'Cool day', af: 'Koel dag' }, hot: { en: 'Hot day', af: 'Warm dag' }, sport: { en: 'Hot + exercise', af: 'Warm + oefening' },
    kid: { en: 'Kidneys', af: 'Niere' }, filt: { en: 'Filtrate formed', af: 'Filtraat gevorm' }, reab: { en: 'Water reabsorbed', af: 'Water geherabsorbeer' },
    adh: { en: 'ADH released', af: 'ADH vrygestel' }, urine: { en: 'Urine', af: 'Urine' }, conc: { en: 'Urine concentration', af: 'Urinekonsentrasie' },
    body: { en: 'Body water', af: 'Liggaamswater' }, ok: { en: 'balanced', af: 'in balans' }, dry: { en: 'dehydrated', af: 'gedehidreer' },
    low: { en: 'low', af: 'laag' }, med: { en: 'medium', af: 'medium' }, high: { en: 'high', af: 'hoog' }, max: { en: 'maximum', af: 'maksimum' },
    cortex: { en: 'CORTEX', af: 'KORTEKS' }, medulla: { en: 'MEDULLA', af: 'MEDULLA' }, pct: { en: 'Proximal tubule', af: 'Proksimale buisie' }, dct: { en: 'Distal tubule', af: 'Distale buisie' },
    glom: { en: 'Glomerulus', af: 'Glomerulus' }, bow: { en: "Bowman's capsule", af: 'Bowman-kapsel' }, henle: { en: 'Loop of Henle', af: 'Lus van Henle' },
    duct: { en: 'Collecting duct', af: 'Versamelbuis' }, toBlood: { en: 'water back to the blood', af: 'water terug na die bloed' }, perDay: { en: '/day', af: '/dag' },
  };
  const SWEAT = { cool: 0.5, hot: 1.5, sport: 3.0 };
  let drink = 1.5, sweat = 'cool', flow = 0;
  const ui = MLX.layout(root, { height: (w) => Math.max(290, Math.min(420, Math.round(w * 0.54))), ariaLabel: T.aria, draw });
  ui.cv.el.classList.add('mlx-themed'); MLX.onTheme(() => ui.cv.draw());
  const c1 = MLX.card(ui.side, T.day);
  MLX.slider(c1, { label: T.drink, min: 0.5, max: 5, step: 0.25, value: drink, fmt: (v) => num(v, 2) + ' L', onInput: (v) => { drink = v; update(); } });
  MLX.seg(c1, { label: T.sweat, options: [['cool', T.cool], ['hot', T.hot], ['sport', T.sport]], value: sweat, onChange: (v) => { sweat = v; update(); } });
  const c2 = MLX.card(ui.side, T.kid);
  const ro = MLX.readout(c2, [['filt', T.filt], ['reab', T.reab], ['adh', T.adh], ['urine', T.urine], ['conc', T.conc], ['body', T.body]]);

  function model() {
    const inW = drink + 0.7 + 0.3;                 // drinks + food + water made by respiration
    const outOther = 0.4 + 0.1 + SWEAT[sweat];     // breath, faeces, skin/sweat
    const spare = inW - outOther;
    const urine = Math.max(0.5, spare);
    const deficit = Math.max(0, 0.5 - spare);      // water the body is short of
    const conc = Math.min(1200, Math.max(50, 600 / urine));
    const adh = Math.max(0, Math.min(1, (conc - 100) / 1000));
    return { urine, deficit, conc, adh, reab: 1 - urine / 180 };
  }
  function update() {
    const m = model();
    ro.set('filt', '180 L' + L(T.perDay));
    ro.set('reab', num(m.reab * 100, 2) + '%');
    ro.set('adh', L(m.adh > 0.85 ? T.max : m.adh > 0.45 ? T.high : m.adh > 0.15 ? T.med : T.low), m.adh > 0.45 ? '#fde68a' : '');
    ro.set('urine', num(m.urine, 1) + ' L' + L(T.perDay));
    ro.set('conc', Math.round(m.conc) + ' mOsm/L');
    ro.set('body', m.deficit > 0 ? L(T.dry) + ' (−' + num(m.deficit, 1) + ' L)' : L(T.ok), m.deficit > 0 ? '#fca5a5' : '#86efac');
    ui.setCaption(m.deficit > 0
      ? { en: 'Not enough water in: ADH is at its maximum, the collecting ducts take back all they can, and the urine is small and dark — but the body is still short of water. Drink more.', af: 'Te min water in: ADH is op sy maksimum, die versamelbuise neem alles terug wat hulle kan, en die urine is min en donker — maar die liggaam kort steeds water. Drink meer.' }
      : m.adh > 0.45
        ? { en: 'Water is scarce, so the pituitary releases more ADH: the collecting ducts reabsorb more water, giving a small volume of concentrated urine.', af: 'Water is skaars, so die pituïtêre klier stel meer ADH vry: die versamelbuise herabsorbeer meer water, wat \'n klein volume gekonsentreerde urine gee.' }
        : { en: 'Plenty of water: little ADH is released, the collecting ducts reabsorb less, and a large volume of dilute, pale urine is made.', af: 'Baie water: min ADH word vrygestel, die versamelbuise herabsorbeer minder, en \'n groot volume verdunde, ligte urine word gemaak.' });
    ui.cv.draw();
  }

  function urineCol(conc) {      // pale straw → dark amber
    const t = Math.min(1, (conc - 50) / 1150);
    return `rgb(${Math.round(253 - 40 * t)},${Math.round(240 - 120 * t)},${Math.round(170 - 150 * t)})`;
  }
  function draw(ctx, W, H) {
    const m = model(), c = MLX.colors(), A = MLX.art, wide = W >= 560;
    ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    const s = Math.min(W / 640, (H - 24) / 336);
    const oy = W < 480 ? 34 : 14, X = (x) => W * 0.03 + x * s, Y = (y) => oy + y * s, P = (a) => a.map(([x, y]) => [X(x), Y(y)]);
    // the two zones of the kidney: cortex (outer) and medulla (inner)
    ctx.fillStyle = c.light ? '#fbeeea' : '#1d1315'; ctx.fillRect(0, 0, W, Y(152)); ctx.fillStyle = c.light ? '#f5ddd6' : '#291719'; ctx.fillRect(0, Y(152), W, H - Y(152));
    ctx.strokeStyle = c.lineHard; ctx.setLineDash([5, 5]); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, Y(152)); ctx.lineTo(W, Y(152)); ctx.stroke(); ctx.setLineDash([]);
    if (wide) { text(ctx, T.cortex, X(4), Y(18), { size: 12, weight: 700, color: c.text3 }); text(ctx, T.medulla, X(4), Y(172), { size: 12, weight: 700, color: c.text3 }); }
    const RED = '#d6453f', BLUE = '#4574cf', TUB = c.light ? '#e3b04b' : '#c99a3c';
    const line = (pts) => (k) => A.spline(k, P(pts));
    // blood: arteriole in, arteriole out, then capillaries round the tubule and a vein alongside the collecting duct
    A.tube(ctx, line([[96, 112], [120, 138], [160, 140], [206, 136], [238, 142], [270, 160], [271, 220], [272, 262]]), 6 * s, RED);
    A.tube(ctx, line([[272, 262], [283, 262], [284, 220], [285, 168], [320, 140], [372, 142], [410, 170]]), 6 * s, BLUE);
    A.tube(ctx, line([[488, 40], [490, 120], [488, 210], [490, 326]]), 15 * s, BLUE);
    A.tube(ctx, line([[410, 170], [440, 176], [470, 158], [488, 150]]), 6 * s, BLUE);
    // the tubule
    const path = [[112, 80], [134, 74], [150, 52], [174, 44], [190, 62], [176, 82], [160, 98], [174, 118], [200, 112], [212, 90], [232, 80], [248, 98], [250, 150], [250, 268], [262, 292], [277, 298], [292, 292], [304, 268], [304, 150], [304, 104], [312, 72], [332, 56], [350, 70], [340, 92], [346, 116], [370, 112], [382, 90], [402, 78], [430, 86]];
    const duct = [[430, 40], [430, 86], [430, 180], [430, 300]];
    A.tube(ctx, line(duct), 24 * s, A.mix(TUB, '#b5642c', 0.35));
    A.tube(ctx, line(path), 16 * s, TUB);
    // Bowman's capsule: a cup round the glomerulus
    const gx = X(80), gy = Y(80);
    ctx.fillStyle = A.dark(TUB, 0.3); ctx.beginPath(); ctx.arc(gx, gy, 38 * s, 0, 7); ctx.fill();
    ctx.fillStyle = TUB; ctx.beginPath(); ctx.arc(gx, gy, 35.5 * s, 0, 7); ctx.fill();
    ctx.fillStyle = c.light ? '#fff6df' : '#3a2f1c'; ctx.beginPath(); ctx.arc(gx, gy, 31 * s, 0, 7); ctx.fill();
    A.tube(ctx, line([[4, 58], [28, 62], [62, 72]]), 11 * s, RED);
    A.tube(ctx, line([[62, 90], [44, 106], [66, 124], [96, 112]]), 7 * s, RED);
    A.tube(ctx, (k) => { k.beginPath(); for (let i = 0; i <= 160; i++) { const a = i / 160 * Math.PI * 2, r = (13 + 9.5 * Math.cos(5 * a)) * s; k[i ? 'lineTo' : 'moveTo'](gx + r * Math.cos(2 * a), gy + r * Math.sin(2 * a)); } }, 6.5 * s, RED);
    // filtrate moving along the tubule and down the collecting duct
    const pts = A.sample(path.concat([[430, 180], [430, 300]]), 10), seg = [0]; for (let i = 1; i < pts.length; i++) seg.push(seg[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const tot = seg[seg.length - 1];
    for (let k = 0; k < 34; k++) {
      const u = (k / 34 + flow * 0.05) % 1, d = u * tot; let j = 1; while (j < seg.length - 1 && seg[j] < d) j++;
      const f = (d - seg[j - 1]) / (seg[j] - seg[j - 1] || 1), x = pts[j - 1][0] + (pts[j][0] - pts[j - 1][0]) * f, y = pts[j - 1][1] + (pts[j][1] - pts[j - 1][1]) * f;
      ctx.fillStyle = u > 0.8 ? urineCol(m.conc) : '#e8f6ff'; ctx.strokeStyle = 'rgba(60,40,10,0.55)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(X(x), Y(y), 3 * s, 0, 7); ctx.fill(); ctx.stroke();
    }
    // water going back into the blood
    const WA = c.light ? '#1669c9' : '#7cc0ff';
    const arrow = (x, y, dx, dy) => { const l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, x1 = X(x + dx), y1 = Y(y + dy); ctx.strokeStyle = ctx.fillStyle = WA; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(X(x), Y(y)); ctx.lineTo(x1 - ux * 5, y1 - uy * 5); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - ux * 7 - uy * 4, y1 - uy * 7 + ux * 4); ctx.lineTo(x1 - ux * 7 + uy * 4, y1 - uy * 7 - ux * 4); ctx.closePath(); ctx.fill(); };
    arrow(172, 128, 0, 24); arrow(200, 122, 0, 28); arrow(240, 190, -26, 0); arrow(240, 235, -26, 0);
    const nDuct = 1 + Math.round(m.adh * 6);
    for (let k = 0; k < nDuct; k++) arrow(446, 122 + k * 26, 34, 0);
    MLX.wrap(ctx, (ctx.font = '600 12px "Cabinet Grotesk", sans-serif', L(T.toBlood)), W - 6 - X(504)).forEach((ln, i) => text(ctx, ln, X(504), Y(150) + i * 15, { size: 12, weight: 600, color: WA }));
    // ADH from the pituitary acts on the collecting duct
    const a0 = 0.25 + 0.75 * m.adh, V = '#7c5cd6';
    ctx.globalAlpha = a0; ctx.strokeStyle = V; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(X(528), Y(38)); ctx.quadraticCurveTo(X(470), Y(64), X(444), Y(100)); ctx.stroke(); ctx.setLineDash([]);
    A.ball(ctx, X(544), Y(34), 18 * s + 3, V); ctx.globalAlpha = 1;
    text(ctx, 'ADH', X(544), Y(34) + 4, { size: 11, weight: 800, align: 'center', color: m.adh < 0.3 ? c.ink : '#fff' });
    // urine collects below
    const bx = X(402), bw = 56 * s, by = Y(334), bh = 28 * s, fill = Math.min(1, m.urine / 4);
    ctx.fillStyle = urineCol(m.conc); ctx.fillRect(bx, by - bh * fill, bw, bh * fill);
    ctx.strokeStyle = c.glass; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx - 3, by - bh); ctx.lineTo(bx, by - bh); ctx.lineTo(bx, by); ctx.lineTo(bx + bw, by); ctx.lineTo(bx + bw, by - bh); ctx.lineTo(bx + bw + 3, by - bh); ctx.stroke();
    text(ctx, num(m.urine, 1) + ' L', W < 480 ? bx + bw / 2 : bx - 8, W < 480 ? by + 18 : by - 4, { size: 13, mono: true, weight: 700, align: W < 480 ? 'center' : 'right', color: c.ink });
    // labels
    const lab = (t, x, y, a) => text(ctx, t, X(x), Y(y), { size: W < 480 ? 11 : 12.5, weight: 700, align: a || 'center', color: c.text, within: W });
    lab(T.bow, 80, 32); ctx.strokeStyle = c.text2; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(X(72), Y(92)); ctx.lineTo(X(40), Y(126)); ctx.stroke(); lab(T.glom, 4, 137, 'left'); lab(T.henle, 277, 326); if (W < 480) { lab(T.duct, 250, 368); ctx.beginPath(); ctx.moveTo(X(330), Y(354)); ctx.lineTo(X(398), Y(298)); ctx.stroke(); } else lab(T.duct, 414, 222, 'right');
    if (wide) { lab(T.pct, 205, 34); lab(T.dct, 348, 38); }
  }

  update();
  MLX.loop(ui.stage, (dt) => { flow += dt; ui.cv.draw(); }).start();
});
