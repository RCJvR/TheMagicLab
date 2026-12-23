/* Gr10 Cell structure — movement across the cell membrane (particle model, not to scale).
 *  Left of the membrane is outside the cell, right is inside.
 *  Diffusion: small molecules such as O₂ pass through the phospholipid bilayer; net movement from high to low
 *    concentration until the concentrations are equal (dynamic equilibrium: they keep crossing both ways).
 *  Facilitated diffusion: larger or charged particles such as glucose cross only through channel proteins,
 *    still from high to low concentration, with no energy needed.
 *  Osmosis: water moves through the partially permeable membrane from a dilute solution (high water
 *    concentration, here outside) to a concentrated one (inside); the solute cannot cross. The side gaining water
 *    rises until the pressure of the extra water balances the flow.
 *  Active transport: carrier proteins use energy from ATP to move particles from low to high concentration,
 *    against the gradient. With no ATP the pumping stops.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, text } = MLX;
  const T = {
    aria: { en: 'Particles moving across a cell membrane', af: 'Deeltjies wat oor ’n selmembraan beweeg' },
    mode: { en: 'Process', af: 'Proses' }, dif: { en: 'Diffusion', af: 'Diffusie' }, fac: { en: 'Facilitated diffusion', af: 'Gefasiliteerde diffusie' }, osm: { en: 'Osmosis', af: 'Osmose' }, act: { en: 'Active transport', af: 'Aktiewe vervoer' },
    out: { en: 'Outside the cell', af: 'Buite die sel' }, in: { en: 'Inside the cell', af: 'Binne die sel' },
    pOut: { en: 'Particles outside', af: 'Deeltjies buite' }, pIn: { en: 'Particles inside', af: 'Deeltjies binne' }, wOut: { en: 'Water outside', af: 'Water buite' }, wIn: { en: 'Water inside', af: 'Water binne' }, atp: { en: 'ATP left', af: 'ATP oor' },
    net: { en: 'Net movement', af: 'Netto beweging' }, inward: { en: 'into the cell', af: 'die sel in' }, none: { en: 'none (equilibrium)', af: 'geen (ewewig)' }, stop: { en: 'stopped (no ATP)', af: 'gestop (geen ATP nie)' },
    run: { en: 'Run', af: 'Laat loop' }, pause: { en: 'Pause', af: 'Pouse' }, reset: { en: 'Reset', af: 'Herstel' }, addAtp: { en: 'Add ATP', af: 'Voeg ATP by' }, noAtp: { en: 'Use up the ATP', af: 'Gebruik die ATP op' },
    key: { o2: { en: 'O₂', af: 'O₂' }, glu: { en: 'glucose', af: 'glukose' }, w: { en: 'water', af: 'water' }, sol: { en: 'solute (sugar)', af: 'opgeloste stof (suiker)' }, ion: { en: 'ions', af: 'ione' }, pr: { en: 'channel protein', af: 'kanaalproteïen' }, car: { en: 'carrier protein', af: 'draerproteïen' } },
    cap: {
      dif: { en: 'O₂ molecules are small enough to slip through the phospholipid bilayer. They move both ways, but more cross from the side with more particles, so the net movement is from high to low concentration until the two sides are equal.', af: 'O₂-molekules is klein genoeg om deur die fosfolipied-dubbellaag te glip. Hulle beweeg albei kante toe, maar meer kom van die kant met meer deeltjies, dus is die netto beweging van hoë na lae konsentrasie totdat die twee kante gelyk is.' },
      fac: { en: 'Glucose cannot cross the bilayer itself: it passes only through channel proteins. It still moves from high to low concentration and needs no energy.', af: 'Glukose kan nie self deur die dubbellaag beweeg nie: dit gaan net deur kanaalproteïene. Dit beweeg steeds van hoë na lae konsentrasie en het geen energie nodig nie.' },
      osm: { en: 'Only water can cross. Outside is pure water (a dilute, hypotonic solution); inside has more solute. Water moves into the cell, from high to low water concentration, and the level inside rises until the pressure balances the flow.', af: 'Net water kan deurgaan. Buite is suiwer water (’n verdunde, hipotoniese oplossing); binne is meer opgeloste stof. Water beweeg die sel in, van hoë na lae waterkonsentrasie, en die vlak binne styg totdat die druk die vloei balanseer.' },
      act: { en: 'Carrier proteins use ATP to pump ions into the cell, where there are already more of them: against the concentration gradient. Each pump uses one ATP.', af: 'Draerproteïene gebruik ATP om ione die sel in te pomp, waar daar reeds meer is: teen die konsentrasiegradiënt in. Elke pomp gebruik een ATP.' },
      actOff: { en: 'The ATP is used up, so the carrier proteins stop and the ions can no longer be moved against the gradient.', af: 'Die ATP is opgebruik, dus stop die draerproteïene en die ione kan nie meer teen die gradiënt in beweeg word nie.' },
    },
  };
  const S = { mode: 'dif', run: true, atp: 30, t: 0, ps: [], glow: [] };
  const SPEC = {
    dif: { col: '#ef4444', r: 4, kind: 'o2', n: [36, 4] },
    fac: { col: '#f5b23d', r: 5, kind: 'glu', n: [36, 4] },
    act: { col: '#30a46c', r: 4.5, kind: 'ion', n: [18, 18] },
  };
  let seed = 3; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  let box = { x: 0, y: 0, w: 600, h: 260, mx: 300 };
  const CH = [0.22, 0.5, 0.78];   // channel or carrier positions along the membrane

  function add(kind, side, n, r, col) {
    for (let i = 0; i < n; i++) {
      const a = rnd() * Math.PI * 2, v = 50 + rnd() * 40;
      S.ps.push({ kind, r, col, side, fx: side ? 0.55 + rnd() * 0.4 : 0.05 + rnd() * 0.4, fy: 0.08 + rnd() * 0.84, vx: Math.cos(a) * v, vy: Math.sin(a) * v, cd: 0 });
    }
  }
  function reset() {
    seed = 3; S.ps = []; S.t = 0; S.atp = 30; S.glow = []; S.hist = [];
    if (typeof atpRow !== 'undefined') atpRow.style.display = S.mode === 'act' ? '' : 'none';
    if (S.mode === 'osm') { add('w', 0, 60, 3, '#60a5fa'); add('w', 1, 40, 3, '#60a5fa'); add('sol', 1, 20, 7, '#f5b23d'); }
    else { const s = SPEC[S.mode]; add(s.kind, 0, s.n[0], s.r, s.col); add(s.kind, 1, s.n[1], s.r, s.col); }
    update(); ui.cv.draw();
  }

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 320 : Math.max(320, Math.min(380, Math.round(w * 0.44))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.net, unit: '' });
  prim.el.querySelector('.mlx-primary-val').style.fontSize = '22px';
  const ro = MLX.readout(prim.el, [['a', T.pOut], ['b', T.pIn], ['c', T.atp]]);
  const rowEls = prim.el.querySelectorAll('.mlx-row'), rowLab = prim.el.querySelectorAll('.mlx-row > span:first-child');
  const c1 = MLX.card(ui.side, null);
  MLX.seg(c1, { label: T.mode, options: [['dif', T.dif], ['fac', T.fac], ['osm', T.osm], ['act', T.act]], value: S.mode, onChange: (v) => { S.mode = v; reset(); } });
  const bR = MLX.h('div', { class: 'mlx-btns' }); c1.appendChild(bR);
  const runB = MLX.button(bR, T.pause, () => { S.run = !S.run; runB.textContent = L(S.run ? T.pause : T.run); if (S.run) anim.start(); }, 'primary');
  MLX.button(bR, T.reset, () => reset());
  const atpRow = MLX.h('div', { class: 'mlx-btns' }); c1.appendChild(atpRow); atpRow.style.display = 'none';
  MLX.button(atpRow, T.noAtp, () => { S.atp = 0; update(); });
  MLX.button(atpRow, T.addAtp, () => { S.atp += 30; update(); });

  const cnt = (kind, side) => S.ps.filter(p => p.kind === kind && p.side === side).length;
  function level(side) { // fraction of the box height filled with liquid
    if (S.mode !== 'osm') return 1;
    const tot = S.ps.length, mine = S.ps.filter(p => p.side === side).length;
    return Math.max(0.35, Math.min(1, 0.72 + (mine / tot - 0.5) * 1.6));
  }
  function step(dt) {
    S.t += dt;
    const lv = [level(0), level(1)], totSide = [0, 1].map(s => S.ps.filter(p => p.side === s).length);
    const wfrac = [0, 1].map(s => { const w = cnt('w', s), all = totSide[s]; return all ? w / all : 1; });
    S.ps.forEach(p => {
      p.vx += (rnd() - 0.5) * 60 * dt * 10; p.vy += (rnd() - 0.5) * 60 * dt * 10;
      const sp = Math.hypot(p.vx, p.vy), want = 70; p.vx *= want / sp; p.vy *= want / sp;
      p.cd = Math.max(0, p.cd - dt);
      let x = p.fx * box.w + p.vx * dt, y = p.fy * box.h + p.vy * dt;
      const top = box.h * (1 - lv[p.side]) + p.r + 2, bot = box.h - p.r - 2;
      if (y < top) { y = top; p.vy = Math.abs(p.vy); } if (y > bot) { y = bot; p.vy = -Math.abs(p.vy); }
      const mx = box.mx, half = 7;
      if (p.side === 0) {
        if (x < p.r + 2) { x = p.r + 2; p.vx = Math.abs(p.vx); }
        if (x > mx - half - p.r) {
          if (crosses(p, y / box.h, 0, wfrac, totSide)) { p.side = 1; x = mx + half + p.r + 1; }
          else { x = mx - half - p.r; p.vx = -Math.abs(p.vx); }
        }
      } else {
        if (x > box.w - p.r - 2) { x = box.w - p.r - 2; p.vx = -Math.abs(p.vx); }
        if (x < mx + half + p.r) {
          if (crosses(p, y / box.h, 1, wfrac, totSide)) { p.side = 0; x = mx - half - p.r - 1; }
          else { x = mx + half + p.r; p.vx = Math.abs(p.vx); }
        }
      }
      p.fx = x / box.w; p.fy = y / box.h;
    });
    // active transport: a carrier takes an ion from outside and releases it inside, using one ATP
    if (S.mode === 'act' && S.atp > 0) {
      S.ps.forEach(p => {
        if (p.side || p.cd > 0 || S.atp <= 0) return;
        const near = CH.findIndex(cy => Math.abs(p.fy - cy) < 0.07 && p.fx * box.w > box.mx - 22);
        if (near >= 0 && rnd() < 0.5) { p.side = 1; p.fx = (box.mx + 14) / box.w; p.fy = CH[near]; p.vx = 70; p.cd = 0.6; S.atp--; S.glow.push({ k: near, t: S.t }); }
      });
    }
    S.glow = S.glow.filter(g => S.t - g.t < 0.5);
  }
  function crosses(p, fy, from, wfrac, totSide) {
    const m = S.mode;
    if (m === 'dif') return rnd() < 0.5;
    if (m === 'fac') return CH.some(cy => Math.abs(fy - cy) < 0.06);
    if (m === 'act') return false;
    if (p.kind === 'sol') return false;
    // osmosis: water crosses more easily from the side with more water per volume; the extra height pushes back
    const d = totSide[from] - totSide[1 - from];
    return rnd() < Math.max(0.03, Math.min(1, Math.pow(wfrac[from], 3) * (1 + 0.002 * d)) * 0.8);
  }
  const anim = MLX.loop(ui.cv.el, (dt) => {
    if (!S.run) { anim.stop(); return; }
    const n = MLX.reducedMotion ? 1 : 2; for (let i = 0; i < n; i++) step(Math.min(dt, 0.05) / n * 1.4);
    if (Math.floor(S.t * 4) !== S.tick) { S.tick = Math.floor(S.t * 4); update(); }
    ui.cv.draw();
  });

  function update() {
    const osm = S.mode === 'osm', k = osm ? 'w' : SPEC[S.mode].kind, a = cnt(k, 0), b = cnt(k, 1);
    rowLab[0].textContent = L(osm ? T.wOut : T.pOut); rowLab[1].textContent = L(osm ? T.wIn : T.pIn);
    ro.set('a', String(a)); ro.set('b', String(b));
    rowEls[2].style.display = S.mode === 'act' ? '' : 'none'; ro.set('c', String(S.atp));
    // net direction from the last few seconds
    S.hist = (S.hist || []).concat([[S.t, b]]).filter(h => S.t - h[0] < 3);
    const dIn = S.hist.length > 1 ? b - S.hist[0][1] : 0;
    let net = dIn > 0 ? L(T.inward) : L(T.none);
    if (S.mode === 'act' && S.atp <= 0) net = L(T.stop);
    prim.set(net);
    ui.setCaption(S.mode === 'act' && S.atp <= 0 ? T.cap.actOff : T.cap[S.mode]);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + ': ' + L(T[S.mode]) + '. ' + rowLab[0].textContent + ' ' + a + ', ' + rowLab[1].textContent + ' ' + b + '.');
  }
  MLX.onTheme(() => ui.cv.draw());

  let c, ctx;
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    const small = W < 640;
    box = { x: 10, y: 30, w: W - 20, h: H - 70, mx: (W - 20) / 2 };
    const bx = box.x, by = box.y;
    text(ctx, L(T.out), bx + box.w * 0.25, 18, { size: 12, weight: 700, align: 'center', color: c.text2 });
    text(ctx, L(T.in), bx + box.w * 0.75, 18, { size: 12, weight: 700, align: 'center', color: c.text2 });
    // liquid
    [0, 1].forEach(s => {
      const lv = level(s), x = s ? bx + box.mx : bx, w = box.mx;
      ctx.fillStyle = c.light ? 'rgba(96,165,250,0.12)' : 'rgba(96,165,250,0.10)';
      ctx.fillRect(x, by + box.h * (1 - lv), w, box.h * lv);
      if (S.mode === 'osm') { ctx.strokeStyle = 'rgba(96,165,250,0.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, by + box.h * (1 - lv)); ctx.lineTo(x + w, by + box.h * (1 - lv)); ctx.stroke(); }
    });
    ctx.strokeStyle = c.lineHard; ctx.lineWidth = 1.5; ctx.strokeRect(bx, by, box.w, box.h);
    // the phospholipid bilayer: round heads outside, two tails each pointing inwards
    const mx = bx + box.mx, step = 10, HD = c.light ? '#e08a4a' : '#d9833f', TL = c.light ? '#b98a4e' : '#e2bd7c';
    ctx.fillStyle = c.light ? '#fff3dc' : '#2b2113'; ctx.fillRect(mx - 14, by + 1, 28, box.h - 2);
    for (let y = by + 6; y < by + box.h - 3; y += step) {
      const fy = (y - by) / box.h, prot = (S.mode === 'fac' || S.mode === 'act') && CH.some(cy => Math.abs(fy - cy) < 0.07);
      if (prot) continue;
      ctx.strokeStyle = TL; ctx.lineWidth = 1.5; ctx.beginPath(); [-1, 1].forEach(d => [-2.2, 2.2].forEach(o => { ctx.moveTo(mx + d * 11, y + o); ctx.quadraticCurveTo(mx + d * 7, y + o * 1.9, mx + d * 4, y + o); ctx.lineTo(mx + d * 1, y + o * 1.3); })); ctx.stroke();
      MLX.art.ball(ctx, mx - 13, y, 4.7, HD); MLX.art.ball(ctx, mx + 13, y, 4.7, HD);
    }
    if (S.mode === 'fac' || S.mode === 'act') CH.forEach((cy, k) => {
      const y = by + cy * box.h, on = S.glow.some(g => g.k === k), hh = box.h * 0.068, col = S.mode === 'act' ? (on ? '#b57bf5' : '#7c3aed') : '#1f8fc9';
      [-1, 1].forEach(d => { ctx.beginPath(); ctx.moveTo(mx - 21, y + d * hh * 0.42); ctx.quadraticCurveTo(mx, y + d * hh * 0.16, mx + 21, y + d * hh * 0.42); ctx.quadraticCurveTo(mx + 24, y + d * hh * 1.12, mx + 10, y + d * hh * 1.1); ctx.lineTo(mx - 10, y + d * hh * 1.1); ctx.quadraticCurveTo(mx - 24, y + d * hh * 1.12, mx - 21, y + d * hh * 0.42); ctx.closePath(); const g = ctx.createLinearGradient(0, y - hh, 0, y + hh); g.addColorStop(0, MLX.art.pale(col, 0.4)); g.addColorStop(1, MLX.art.dark(col, 0.25)); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = MLX.art.dark(col, 0.5); ctx.lineWidth = 1; ctx.stroke(); });
      if (on) text(ctx, 'ATP → ADP', mx + 28, y + 4, { size: 11, weight: 800, color: c.light ? '#7c3aed' : '#c9a2ff' });
    });
    // particles
    S.ps.forEach(p => { if (/^#[0-9a-f]{6}$/i.test(p.col)) MLX.art.ball(ctx, bx + p.fx * box.w, by + p.fy * box.h, p.r + 0.6, p.col); else { ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(bx + p.fx * box.w, by + p.fy * box.h, p.r, 0, Math.PI * 2); ctx.fill(); } });
    // key
    const ky = H - 14, items = S.mode === 'osm' ? [['#60a5fa', T.key.w], ['#f5b23d', T.key.sol]] : [[SPEC[S.mode].col, T.key[SPEC[S.mode].kind]]];
    if (S.mode === 'fac') items.push(['#0ea5e9', T.key.pr]); if (S.mode === 'act') items.push(['#7c3aed', T.key.car]);
    let kx = 14;
    items.forEach(([col, lab]) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(kx + 5, ky - 4, 5, 0, Math.PI * 2); ctx.fill(); text(ctx, L(lab), kx + 15, ky, { size: small ? 10 : 11, color: c.text2 }); ctx.font = (small ? 10 : 11) + 'px system-ui'; kx += 30 + ctx.measureText(L(lab)).width; });
  }

  window.Membrane = { S, reset, step, cnt, set(o) { Object.assign(S, o); if (o.mode) reset(); update(); ui.cv.draw(); } };
  reset();
});
