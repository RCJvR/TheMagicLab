/* Gr12 Organic reactions — a reaction map between homologous series (CAPS Gr 12).
 *  Addition: hydrogenation (H₂, Pt/Pd/Ni), halogenation of alkenes is left out, hydrohalogenation (HX, no
 *    water), hydration (H₂O with H₂SO₄ or H₃PO₄ catalyst).
 *  Substitution: halogenation of alkanes (X₂, light or heat), hydrolysis of haloalkanes (dilute NaOH/KOH or
 *    water, gentle heat), alcohol + HX → haloalkane.
 *  Elimination: dehydrohalogenation (concentrated NaOH/KOH in ethanol, strong heat), dehydration of alcohols
 *    (concentrated H₂SO₄ or H₃PO₄, strong heat), cracking (high temperature/pressure or a catalyst).
 *  Esterification: alcohol + carboxylic acid ⇌ ester + water (concentrated H₂SO₄ catalyst, gentle heat).
 *  Combustion: alkane + O₂ → CO₂ + H₂O.
 *  Propene (3 C): by Markovnikov's rule the H adds to the carbon that already has more H atoms, so the major
 *  products are 2-bromopropane and propan-2-ol.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, text } = MLX;
  const NODE = {
    ane: { en: 'Alkane', af: 'Alkaan', x: 0.14, y: 0.16 }, ene: { en: 'Alkene', af: 'Alkeen', x: 0.5, y: 0.16 }, est: { en: 'Ester', af: 'Ester', x: 0.87, y: 0.16 },
    co2: { en: 'CO₂ + H₂O', af: 'CO₂ + H₂O', x: 0.14, y: 0.66 }, hal: { en: 'Haloalkane', af: 'Haloalkaan', x: 0.4, y: 0.66 }, ol: { en: 'Alcohol', af: 'Alkohol', x: 0.66, y: 0.66 }, acid: { en: 'Carboxylic acid', af: 'Karboksielsuur', x: 0.87, y: 0.66 },
  };
  const TY = { add: { en: 'Addition', af: 'Addisie' }, sub: { en: 'Substitution', af: 'Substitusie' }, eli: { en: 'Elimination', af: 'Eliminasie' }, est: { en: 'Esterification (condensation)', af: 'Esterifikasie (kondensasie)' }, com: { en: 'Combustion (oxidation)', af: 'Verbranding (oksidasie)' } };
  // each reaction: [from, to, pair offset], short name, type, conditions, equation for 2 C and 3 C, names
  const R = {
    hyd: { e: ['ene', 'ane', 1], nm: { en: 'Hydrogenation', af: 'Hidrogenering' }, ty: 'add', cond: { en: 'H₂ gas with a Pt, Pd or Ni catalyst', af: 'H₂-gas met ’n Pt-, Pd- of Ni-katalisator' },
      eq: ['CH₂=CH₂ + H₂ → CH₃CH₃', 'CH₂=CHCH₃ + H₂ → CH₃CH₂CH₃'], pr: [{ en: 'ethene → ethane', af: 'eteen → etaan' }, { en: 'propene → propane', af: 'propeen → propaan' }] },
    crk: { e: ['ane', 'ene', -1], nm: { en: 'Cracking', af: 'Kraking' }, ty: 'eli', cond: { en: 'high temperature and pressure (thermal), or a catalyst at a lower temperature (catalytic)', af: 'hoë temperatuur en druk (termies), of ’n katalisator by ’n laer temperatuur (katalities)' },
      eq: ['C₈H₁₈ → C₆H₁₄ + C₂H₄', 'C₁₀H₂₂ → C₇H₁₆ + C₃H₆'], pr: [{ en: 'octane → hexane + ethene', af: 'oktaan → heksaan + eteen' }, { en: 'decane → heptane + propene', af: 'dekaan → heptaan + propeen' }],
      note: { en: 'A long-chain alkane breaks into a shorter alkane and an alkene.', af: '’n Langketting-alkaan breek op in ’n korter alkaan en ’n alkeen.' } },
    hal: { e: ['ane', 'hal', 0], nm: { en: 'Halogenation', af: 'Halogenering' }, ty: 'sub', cond: { en: 'Br₂ or Cl₂ in sunlight (UV light) or with heat', af: 'Br₂ of Cl₂ in sonlig (UV-lig) of met hitte' },
      eq: ['CH₃CH₃ + Br₂ → CH₃CH₂Br + HBr', 'CH₃CH₂CH₃ + Br₂ → CH₃CHBrCH₃ + HBr'], pr: [{ en: 'ethane → bromoethane', af: 'etaan → broometaan' }, { en: 'propane → 2-bromopropane', af: 'propaan → 2-broompropaan' }],
      note3: { en: 'A mixture of 1-bromopropane and 2-bromopropane forms.', af: '’n Mengsel van 1-broompropaan en 2-broompropaan vorm.' } },
    hx: { e: ['ene', 'hal', 1], nm: { en: 'Hydrohalogenation', af: 'Hidrohalogenering' }, ty: 'add', cond: { en: 'HBr (or HCl) with no water present', af: 'HBr (of HCl) met geen water teenwoordig nie' },
      eq: ['CH₂=CH₂ + HBr → CH₃CH₂Br', 'CH₂=CHCH₃ + HBr → CH₃CHBrCH₃'], pr: [{ en: 'ethene → bromoethane', af: 'eteen → broometaan' }, { en: 'propene → 2-bromopropane (major product)', af: 'propeen → 2-broompropaan (hoofproduk)' }] },
    dhx: { e: ['hal', 'ene', 1], nm: { en: 'Dehydrohalogenation', af: 'Dehidrohalogenering' }, ty: 'eli', cond: { en: 'concentrated NaOH or KOH in ethanol, strong heating', af: 'gekonsentreerde NaOH of KOH in etanol, sterk verhitting' },
      eq: ['CH₃CH₂Br + KOH → CH₂=CH₂ + KBr + H₂O', 'CH₃CHBrCH₃ + KOH → CH₂=CHCH₃ + KBr + H₂O'], pr: [{ en: 'bromoethane → ethene', af: 'broometaan → eteen' }, { en: '2-bromopropane → propene', af: '2-broompropaan → propeen' }] },
    h2o: { e: ['ene', 'ol', 1], nm: { en: 'Hydration', af: 'Hidrasie' }, ty: 'add', cond: { en: 'excess H₂O with H₂SO₄ or H₃PO₄ as catalyst, heat', af: 'oormaat H₂O met H₂SO₄ of H₃PO₄ as katalisator, hitte' },
      eq: ['CH₂=CH₂ + H₂O → CH₃CH₂OH', 'CH₂=CHCH₃ + H₂O → CH₃CH(OH)CH₃'], pr: [{ en: 'ethene → ethanol', af: 'eteen → etanol' }, { en: 'propene → propan-2-ol (major product)', af: 'propeen → propan-2-ol (hoofproduk)' }] },
    deh: { e: ['ol', 'ene', 1], nm: { en: 'Dehydration', af: 'Dehidrasie' }, ty: 'eli', cond: { en: 'concentrated H₂SO₄ or H₃PO₄, strong heating', af: 'gekonsentreerde H₂SO₄ of H₃PO₄, sterk verhitting' },
      eq: ['CH₃CH₂OH → CH₂=CH₂ + H₂O', 'CH₃CH(OH)CH₃ → CH₂=CHCH₃ + H₂O'], pr: [{ en: 'ethanol → ethene', af: 'etanol → eteen' }, { en: 'propan-2-ol → propene', af: 'propan-2-ol → propeen' }] },
    hyl: { e: ['hal', 'ol', 1], nm: { en: 'Hydrolysis', af: 'Hidrolise' }, ty: 'sub', cond: { en: 'dilute NaOH or KOH (aq), or water; heat gently', af: 'verdunde NaOH of KOH (aq), of water; verhit effens' },
      eq: ['CH₃CH₂Br + NaOH → CH₃CH₂OH + NaBr', 'CH₃CHBrCH₃ + NaOH → CH₃CH(OH)CH₃ + NaBr'], pr: [{ en: 'bromoethane → ethanol', af: 'broometaan → etanol' }, { en: '2-bromopropane → propan-2-ol', af: '2-broompropaan → propan-2-ol' }] },
    ohx: { e: ['ol', 'hal', 1], nm: { en: 'Alcohol + HX', af: 'Alkohol + HX' }, ty: 'sub', cond: { en: 'HBr; tertiary alcohols react at room temperature, primary and secondary alcohols need heat', af: 'HBr; tersiêre alkohole reageer by kamertemperatuur, primêre en sekondêre alkohole het hitte nodig' },
      eq: ['CH₃CH₂OH + HBr → CH₃CH₂Br + H₂O', 'CH₃CH(OH)CH₃ + HBr → CH₃CHBrCH₃ + H₂O'], pr: [{ en: 'ethanol → bromoethane', af: 'etanol → broometaan' }, { en: 'propan-2-ol → 2-bromopropane', af: 'propan-2-ol → 2-broompropaan' }] },
    est: { e: ['ol', 'est', 0], nm: { en: 'Esterification', af: 'Esterifikasie' }, ty: 'est', cond: { en: 'a carboxylic acid with concentrated H₂SO₄ as catalyst, heat gently (water bath)', af: '’n karboksielsuur met gekonsentreerde H₂SO₄ as katalisator, verhit saggies (waterbad)' },
      eq: ['CH₃CH₂OH + CH₃COOH ⇌ CH₃COOCH₂CH₃ + H₂O', 'CH₃CH₂CH₂OH + CH₃COOH ⇌ CH₃COOCH₂CH₂CH₃ + H₂O'], pr: [{ en: 'ethanol + ethanoic acid → ethyl ethanoate', af: 'etanol + etanoësuur → etieletanoaat' }, { en: 'propan-1-ol + ethanoic acid → propyl ethanoate', af: 'propan-1-ol + etanoësuur → propieletanoaat' }],
      note: { en: 'The ester is named after the alcohol first (the -yl part) and the acid second (the -oate part).', af: 'Die ester word eers na die alkohol (die -iel-deel) en dan na die suur (die -oaat-deel) genoem.' } },
    com: { e: ['ane', 'co2', 0], nm: { en: 'Combustion', af: 'Verbranding' }, ty: 'com', cond: { en: 'excess oxygen; the reaction is exothermic', af: 'oormaat suurstof; die reaksie is eksotermies' },
      eq: ['2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O', 'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O'], pr: [{ en: 'ethane burns', af: 'etaan brand' }, { en: 'propane burns', af: 'propaan brand' }] },
  };
  const T = {
    aria: { en: 'A reaction map of organic compounds', af: '’n Reaksiekaart van organiese verbindings' },
    rx: { en: 'Reaction', af: 'Reaksie' }, len: { en: 'Carbon chain', af: 'Koolstofketting' }, c2: { en: '2 C', af: '2 C' }, c3: { en: '3 C', af: '3 C' },
    type: { en: 'Reaction type', af: 'Reaksiesoort' }, cond: { en: 'Conditions', af: 'Toestande' }, pr: { en: 'Compounds', af: 'Verbindings' },
    tap: { en: 'Tap an arrow on the map, or choose a reaction.', af: 'Tik op ’n pyl op die kaart, of kies ’n reaksie.' },
    mark: { en: 'Markovnikov’s rule: the H atom adds to the carbon that already has more H atoms, so the major product has the {g} on the middle carbon.', af: 'Markovnikov se reël: die H-atoom heg aan die koolstof wat reeds meer H-atome het, dus het die hoofproduk die {g} op die middelste koolstof.' },
  };
  const S = { r: 'h2o', n: 2 };

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 340 : Math.max(340, Math.min(400, Math.round(w * 0.46))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.type, unit: '' });
  prim.el.querySelector('.mlx-primary-val').style.fontSize = '22px';
  const ro = MLX.readout(prim.el, [['c', T.cond], ['p', T.pr]]);
  const c1 = MLX.card(ui.side, null);
  const segR = MLX.seg(c1, { label: T.rx, options: Object.keys(R).map(k => [k, R[k].nm]), value: S.r, onChange: (v) => { S.r = v; update(); } });
  MLX.seg(c1, { label: T.len, options: [[2, T.c2], [3, T.c3]], value: S.n, onChange: (v) => { S.n = +v; update(); } });

  function update() {
    const r = R[S.r], k = S.n - 2;
    prim.set(L(TY[r.ty]));
    ro.set('c', L(r.cond)); ro.set('p', L(r.pr[k]));
    let cap = L(r.nm) + ': ' + r.eq[k] + '.';
    if (r.note) cap += ' ' + L(r.note);
    if (k && r.note3) cap += ' ' + L(r.note3);
    if (k && (S.r === 'hx' || S.r === 'h2o')) cap += ' ' + L(T.mark).replace('{g}', S.r === 'hx' ? 'Br' : '–OH');
    ui.setCaption(cap);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + cap);
    ui.cv.draw();
  }
  MLX.onTheme(() => ui.cv.draw());

  // geometry shared by drawing and tapping
  let geo = null;
  function edges(W, H) {
    const mapH = H - 64, bw = Math.min(150, W * 0.2), bh = W < 640 ? 34 : 38;
    const sx = { ol: 0.62, acid: 0.88, hal: 0.38 };   // phones: spread the bottom row so the boxes do not touch
    const P = (id) => ({ x: (W < 640 && sx[id] ? sx[id] : NODE[id].x) * W, y: 14 + NODE[id].y * mapH + bh / 2, w: bw, h: W < 640 && id === 'acid' ? bh + 12 : bh });
    const out = {};
    Object.keys(R).forEach(id => {
      const [a, b, off] = R[id].e, A = P(a), B = P(b);
      const dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, px = -uy * off * 8, py = ux * off * 8;
      // clip to the box edges
      const clip = (N, s) => { const tx = N.w / 2 / Math.max(1e-6, Math.abs(ux)), ty = N.h / 2 / Math.max(1e-6, Math.abs(uy)); return Math.min(tx, ty) + 6; };
      const sA = clip(A), sB = clip(B);
      out[id] = { x1: A.x + ux * sA + px, y1: A.y + uy * sA + py, x2: B.x - ux * sB + px, y2: B.y - uy * sB + py };
    });
    return { P, out, mapH };
  }
  ui.cv.el.style.cursor = 'pointer';
  ui.cv.el.addEventListener('click', (e) => {
    if (!geo) return;
    const rc = ui.cv.el.getBoundingClientRect(), x = e.clientX - rc.left, y = e.clientY - rc.top;
    let best = null, bd = 16;
    Object.entries(geo.out).forEach(([id, s]) => {
      const vx = s.x2 - s.x1, vy = s.y2 - s.y1, t = Math.max(0, Math.min(1, ((x - s.x1) * vx + (y - s.y1) * vy) / (vx * vx + vy * vy)));
      const d = Math.hypot(x - (s.x1 + vx * t), y - (s.y1 + vy * t)); if (d < bd) { bd = d; best = id; }
    });
    if (best) { S.r = best; segR.set(best); update(); }
  });

  let c, ctx;
  function arrow(s, col, wdt) {
    const a = Math.atan2(s.y2 - s.y1, s.x2 - s.x1);
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = wdt;
    ctx.beginPath(); ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x2 - Math.cos(a) * 6, s.y2 - Math.sin(a) * 6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s.x2, s.y2); ctx.lineTo(s.x2 - 10 * Math.cos(a - 0.4), s.y2 - 10 * Math.sin(a - 0.4)); ctx.lineTo(s.x2 - 10 * Math.cos(a + 0.4), s.y2 - 10 * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill();
  }
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    geo = edges(W, H);
    const small = W < 640, sel = R[S.r];
    // the acid joins the esterification arrow
    const es = geo.out.est, A = geo.P('acid'), mx = (es.x1 + es.x2) / 2, my = (es.y1 + es.y2) / 2;
    ctx.setLineDash([4, 4]); ctx.strokeStyle = S.r === 'est' ? c.accent : c.lineHard; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(A.x, A.y - A.h / 2); ctx.lineTo(mx, my); ctx.stroke(); ctx.setLineDash([]);
    Object.entries(geo.out).forEach(([id, s]) => { if (id !== S.r) arrow(s, c.lineHard, 1.5); });
    arrow(geo.out[S.r], c.accent, 3.5);
    Object.keys(NODE).forEach(id => {
      const N = geo.P(id), on = sel.e[0] === id || sel.e[1] === id || (S.r === 'est' && id === 'acid');
      ctx.fillStyle = on ? (c.light ? 'rgba(53,166,240,0.16)' : 'rgba(53,166,240,0.22)') : c.stage;
      MLX.roundRect(ctx, N.x - N.w / 2, N.y - N.h / 2, N.w, N.h, 9); ctx.fill();
      ctx.strokeStyle = on ? c.accent : c.lineHard; ctx.lineWidth = on ? 2 : 1.2; ctx.stroke();
      const nm = L(NODE[id]); let fz = small ? 10 : 12; ctx.font = '700 ' + fz + 'px system-ui, sans-serif';
      if (!nm.includes(' ')) while (ctx.measureText(nm).width > N.w - 8 && fz > 8) { fz--; ctx.font = '700 ' + fz + 'px system-ui, sans-serif'; }
      if (ctx.measureText(nm).width > N.w - 8 && nm.includes(' ')) { const k = nm.indexOf(' '); text(ctx, nm.slice(0, k), N.x, N.y - 2, { size: fz, weight: 700, align: 'center', color: c.ink }); text(ctx, nm.slice(k + 1), N.x, N.y + fz + 1, { size: fz, weight: 700, align: 'center', color: c.ink }); }
      else text(ctx, nm, N.x, N.y + 4, { size: fz, weight: 700, align: 'center', color: c.ink });
    });
    // label on the chosen arrow
    const s = geo.out[S.r], lx = (s.x1 + s.x2) / 2, ly = (s.y1 + s.y2) / 2;
    const lab = L(sel.nm), lw = Math.min(W * 0.4, lab.length * (small ? 6 : 7) + 14);
    ctx.fillStyle = c.accent; MLX.roundRect(ctx, lx - lw / 2, ly - 11, lw, 22, 11); ctx.fill();
    text(ctx, lab, lx, ly + 4, { size: small ? 10 : 11, weight: 800, align: 'center', color: c.light ? '#fff' : '#0b0e15' });
    // the equation along the bottom
    const eq = sel.eq[S.n - 2];
    let fs = small ? 13 : 17; ctx.font = '700 ' + fs + 'px ui-monospace, monospace'; while (ctx.measureText(eq).width > W - 24 && fs > 9) { fs--; ctx.font = '700 ' + fs + 'px ui-monospace, monospace'; }
    ctx.strokeStyle = c.lineSoft; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(12, H - 50); ctx.lineTo(W - 12, H - 50); ctx.stroke();
    text(ctx, eq, W / 2, H - 20, { size: fs, weight: 700, mono: true, align: 'center', color: c.ink });
  }

  window.OrganicReactions = { S, R, update, set(o) { Object.assign(S, o); if (o.r) segR.set(o.r); update(); } };
  update();
});
