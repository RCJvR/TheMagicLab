/* Gr8 Static electricity — three views in one module.
 *  Rubbing: friction moves electrons (only electrons, never protons) from one material to the other.
 *    Plastic ruler + wool: the ruler gains electrons (−), the wool loses them (+). Glass rod + silk: the glass
 *    loses electrons (+), the silk gains them (−). Balloon + hair: the balloon gains electrons (−).
 *    Each rub moves 2 electrons here; the total charge of the two objects together stays zero.
 *  Forces: two light objects hanging on threads. Like charges repel, opposite charges attract, a charged object
 *    attracts a neutral one by pulling its charges slightly apart (polarisation); two neutral objects do nothing.
 *  Lightning: charge separates in a storm cloud (negative at the bottom); the ground under it becomes positive.
 *    When the charge is big enough the air breaks down and a spark (lightning) jumps to the tallest point.
 *    A lightning conductor on the house gives it a safe path to the ground.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text } = MLX;
  const T = {
    aria: { en: 'Static electricity simulator: rubbing two materials, forces between charged objects, and lightning', af: 'Statiese-elektrisiteit-simulator: twee materiale wat gevryf word, kragte tussen gelaaide voorwerpe, en weerlig' },
    view: { en: 'View', af: 'Aansig' }, vRub: { en: 'Rubbing', af: 'Vryf' }, vF: { en: 'Forces', af: 'Kragte' }, vL: { en: 'Lightning', af: 'Weerlig' },
    pair: { en: 'Materials', af: 'Materiale' }, ruler: { en: 'Plastic ruler + wool', af: 'Plastiekliniaal + wol' }, glass: { en: 'Glass rod + silk', af: 'Glasstaaf + sy' }, balloon: { en: 'Balloon + hair', af: 'Ballon + hare' },
    rub: { en: 'Rub them together', af: 'Vryf hulle teen mekaar' }, again: { en: 'Start again', af: 'Begin weer' },
    q1: { en: 'Charge on the', af: 'Lading op die' }, moved: { en: 'Electrons moved', af: 'Elektrone verskuif' }, tot: { en: 'Total charge of both', af: 'Totale lading van albei' },
    o_ruler: { en: 'ruler', af: 'liniaal' }, o_wool: { en: 'wool', af: 'wol' }, o_glass: { en: 'glass rod', af: 'glasstaaf' }, o_silk: { en: 'silk', af: 'sy' }, o_balloon: { en: 'balloon', af: 'ballon' }, o_hair: { en: 'hair', af: 'hare' },
    neutral: { en: 'neutral', af: 'neutraal' }, pos: { en: 'positive', af: 'positief' }, neg: { en: 'negative', af: 'negatief' },
    a: { en: 'Balloon A', af: 'Ballon A' }, b: { en: 'Object B', af: 'Voorwerp B' }, paper: { en: 'Paper (neutral)', af: 'Papier (neutraal)' },
    force: { en: 'Force between them', af: 'Krag tussen hulle' }, attract: { en: 'attract', af: 'trek aan' }, repel: { en: 'repel', af: 'stoot af' }, none: { en: 'no force', af: 'geen krag' },
    storm: { en: 'Start the storm', af: 'Begin die storm' }, calm: { en: 'Stop the storm', af: 'Stop die storm' },
    rod: { en: 'Lightning conductor on the house', af: 'Weerligafleier op die huis' }, cloudQ: { en: 'Charge in the cloud', af: 'Lading in die wolk' }, strikes: { en: 'Lightning strikes', af: 'Weerligstrale' }, hitL: { en: 'Last strike hit', af: 'Laaste straal het getref' },
    house: { en: 'the house', af: 'die huis' }, tree: { en: 'the tree', af: 'die boom' }, cond: { en: 'the conductor', af: 'die afleier' }, nothingY: { en: 'nothing yet', af: 'nog niks' },
    ground: { en: 'ground', af: 'grond' },
    capRub0: { en: 'Every material has equal numbers of protons (+) and electrons (−), so it starts neutral. Rub them together and watch which way the electrons go.', af: 'Elke materiaal het ewe veel protone (+) en elektrone (−), dus begin dit neutraal. Vryf hulle teen mekaar en kyk in watter rigting die elektrone gaan.' },
    capRubG: { en: 'Electrons moved onto the {x}, so it is now negative. The {y} lost the same number of electrons, so it is positive. Only electrons move; the protons stay where they are.', af: 'Elektrone het na die {x} beweeg, dus is dit nou negatief. Die {y} het ewe veel elektrone verloor, dus is dit positief. Net elektrone beweeg; die protone bly waar hulle is.' },
    capRep: { en: 'Like charges repel: the two objects push each other apart.', af: 'Gelyke ladings stoot mekaar af: die twee voorwerpe druk mekaar weg.' },
    capAtt: { en: 'Opposite charges attract: the two objects pull towards each other.', af: 'Teenoorgestelde ladings trek mekaar aan: die twee voorwerpe trek na mekaar toe.' },
    capPol: { en: 'A charged object attracts a neutral one: its charge pulls the opposite charges in the neutral object slightly closer, so the attraction wins.', af: '\'n Gelaaide voorwerp trek \'n neutrale een aan: sy lading trek die teenoorgestelde ladings in die neutrale voorwerp effens nader, dus wen die aantrekking.' },
    capNone: { en: 'Two neutral objects do not attract or repel each other.', af: 'Twee neutrale voorwerpe trek mekaar nie aan of stoot mekaar af nie.' },
    capL0: { en: 'In a storm cloud, ice and water drops rub past each other. The bottom of the cloud becomes negative and the ground below becomes positive.', af: 'In \'n stormwolk vryf ys en waterdruppels teen mekaar. Die onderkant van die wolk word negatief en die grond onder dit word positief.' },
    capL1: { en: 'Lightning is a giant spark: the charge jumps through the air to the tallest point. Indoors is safe; stay away from tall trees, open fields, water and metal fences.', af: 'Weerlig is \'n reuse vonk: die lading spring deur die lug na die hoogste punt. Binnenshuis is veilig; bly weg van hoë bome, oop velde, water en metaalheinings.' },
    capLR: { en: 'The lightning conductor is the tallest point, so the strike hits it and the charge flows safely down a thick copper strip into the ground.', af: 'Die weerligafleier is die hoogste punt, dus tref die straal dit en die lading vloei veilig langs \'n dik koperstrook die grond in.' },
  };
  const PAIRS = { ruler: ['o_ruler', 'o_wool', 1], glass: ['o_glass', 'o_silk', -1], balloon: ['o_balloon', 'o_hair', 1] }; // 1 = first object gains electrons
  const S = { view: 'rub', pair: 'ruler', moved: 0, rubT: 0, qa: -1, qb: 0, storm: false, cloud: 0, strikes: 0, hit: null, flash: 0, rod: false, swing: 0 };
  const MAXE = 8;

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 400 : Math.max(340, Math.min(400, Math.round(w * 0.42))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.moved, unit: '' });
  const ro = MLX.readout(prim.el, [['a', T.q1], ['b', T.q1], ['c', T.tot]]);
  const cv = MLX.card(ui.side, T.view);
  MLX.seg(cv, { options: [['rub', T.vRub], ['force', T.vF], ['light', T.vL]], value: 'rub', onChange: (v) => { S.view = v; show(); } });

  const cR = MLX.card(ui.side, null);
  MLX.seg(cR, { label: T.pair, options: [['ruler', T.ruler], ['glass', T.glass], ['balloon', T.balloon]], value: 'ruler', onChange: (v) => { S.pair = v; S.moved = 0; update(); } });
  const bR = MLX.h('div', { class: 'mlx-btns' }); cR.appendChild(bR);
  MLX.button(bR, T.rub, rub, 'primary');
  MLX.button(bR, T.again, () => { S.moved = 0; update(); });
  function rub() { if (S.moved < MAXE) S.moved = Math.min(MAXE, S.moved + 2); S.rubT = 0.6; update(); }

  const cF = MLX.card(ui.side, null);
  MLX.seg(cF, { label: T.a, options: [['1', '+'], ['0', T.neutral], ['-1', '−']], value: '-1', onChange: (v) => { S.qa = +v; update(); } });
  MLX.seg(cF, { label: T.b, options: [['1', '+'], ['0', T.paper], ['-1', '−']], value: '0', onChange: (v) => { S.qb = +v; update(); } });

  const cL = MLX.card(ui.side, null);
  const bL = MLX.h('div', { class: 'mlx-btns' }); cL.appendChild(bL);
  const bStorm = MLX.button(bL, T.storm, () => { S.storm = !S.storm; update(); }, 'primary');
  MLX.check(cL, { label: T.rod, value: false, onChange: (v) => { S.rod = v; update(); } });

  function show() { cR.style.display = S.view === 'rub' ? '' : 'none'; cF.style.display = S.view === 'force' ? '' : 'none'; cL.style.display = S.view === 'light' ? '' : 'none'; if (S.view !== 'light') S.storm = false; update(); }

  const sign = (q) => q > 0 ? '+' + q : q < 0 ? '−' + (-q) : '0';
  const word = (q) => L(q > 0 ? T.pos : q < 0 ? T.neg : T.neutral);
  function charges() { const p = PAIRS[S.pair], q1 = -p[2] * S.moved; return { q1, q2: -q1, n1: p[0], n2: p[1] }; }
  function forceKind(a, b) { if (!a && !b) return 'none'; if (!a || !b) return 'pol'; return a === b ? 'rep' : 'att'; }

  function update() {
    const head = prim.el.querySelector('.mlx-card-title'), unit = prim.el.querySelector('.mlx-primary-unit');
    const rowsEl = prim.el.querySelectorAll('.mlx-row'), rows = prim.el.querySelectorAll('.mlx-row > span:first-child');
    rowsEl.forEach(r => r.style.display = '');
    let cap, aria;
    if (S.view === 'rub') {
      const q = charges();
      head.textContent = L(T.moved); unit.textContent = ''; prim.set(String(S.moved));
      rows[0].textContent = L(T.q1) + ' ' + L(T[q.n1]); rows[1].textContent = L(T.q1) + ' ' + L(T[q.n2]); rows[2].textContent = L(T.tot);
      ro.set('a', sign(q.q1) + ' (' + word(q.q1) + ')'); ro.set('b', sign(q.q2) + ' (' + word(q.q2) + ')'); ro.set('c', '0');
      if (!S.moved) cap = T.capRub0;
      else { const gain = q.q1 < 0 ? q.n1 : q.n2, lose = q.q1 < 0 ? q.n2 : q.n1; cap = L(T.capRubG).replace('{x}', L(T[gain])).replace('{y}', L(T[lose])); }
      aria = L(T[q.n1]) + ' ' + sign(q.q1) + ', ' + L(T[q.n2]) + ' ' + sign(q.q2);
    } else if (S.view === 'force') {
      const k = forceKind(S.qa, S.qb);
      head.textContent = L(T.force); unit.textContent = ''; prim.set(L(k === 'rep' ? T.repel : k === 'none' ? T.none : T.attract));
      rows[0].textContent = L(T.a); rows[1].textContent = L(T.b); rowsEl[2].style.display = 'none';
      ro.set('a', word(S.qa)); ro.set('b', word(S.qb));
      cap = { rep: T.capRep, att: T.capAtt, pol: T.capPol, none: T.capNone }[k];
      aria = L(T.a) + ' ' + word(S.qa) + ', ' + L(T.b) + ' ' + word(S.qb) + ': ' + prim.el.querySelector('.mlx-primary-val').textContent;
    } else {
      head.textContent = L(T.cloudQ); unit.textContent = '%'; prim.set(String(Math.round(S.cloud * 100)));
      rows[0].textContent = L(T.strikes); rows[1].textContent = L(T.hitL); rowsEl[2].style.display = 'none';
      ro.set('a', String(S.strikes)); ro.set('b', L(S.hit ? T[S.hit] : T.nothingY));
      cap = S.strikes && S.rod ? T.capLR : S.strikes ? T.capL1 : T.capL0;
      bStorm.textContent = L(S.storm ? T.calm : T.storm);
      aria = Math.round(S.cloud * 100) + '%, ' + S.strikes;
    }
    ui.setCaption(cap);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + aria + '.');
    ui.cv.draw();
  }

  function strike() { S.strikes++; S.hit = S.rod ? 'cond' : 'tree'; S.cloud = 0.05; S.flash = 0.5; update(); }
  function tick(dt) {
    let redraw = false;
    if (S.rubT > 0) { S.rubT = Math.max(0, S.rubT - dt); redraw = true; }
    if (S.view === 'force') { const k = forceKind(S.qa, S.qb), goal = k === 'rep' ? 1 : k === 'att' ? -1 : k === 'pol' ? -0.6 : 0; const ns = S.swing + (goal - S.swing) * Math.min(1, dt * 4); if (Math.abs(ns - S.swing) > 1e-4) { S.swing = ns; redraw = true; } }
    if (S.view === 'light') {
      if (S.storm) { S.cloud = Math.min(1, S.cloud + dt * 0.22); if (S.cloud >= 1) strike(); else if (Math.round(S.cloud * 100) !== Math.round((S.cloud - dt * 0.22) * 100)) update(); redraw = true; }
      if (S.flash > 0) { S.flash = Math.max(0, S.flash - dt); redraw = true; }
    }
    if (redraw) ui.cv.draw();
  }
  MLX.loop(ui.cv.el, tick).start();
  MLX.onTheme(() => ui.cv.draw());
  ui.cv.el.addEventListener('click', () => { if (S.view === 'rub') rub(); });

  let c, ctx;
  const pal = () => c.light ? { pos: '#dc2626', neg: '#2563eb', bolt: '#a16207' } : { pos: '#f87171', neg: '#7cb3ff', bolt: '#fde047' };
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    if (S.view === 'rub') drawRub(W, H); else if (S.view === 'force') drawForce(W, H); else drawLight(W, H);
  }
  function sym(x, y, s, col, r) { ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x + r, y); if (s > 0) { ctx.moveTo(x, y - r); ctx.lineTo(x, y + r); } ctx.stroke(); }

  // ---- rubbing ----
  function drawRub(W, H) {
    const P = pal(), q = charges(), p = PAIRS[S.pair];
    const N = 8; // protons in each object
    const wob = S.rubT > 0 ? Math.sin(S.rubT * 40) * 10 : 0;
    const ax = W * 0.1, aw = W * 0.8, ay = H * 0.28, ah = 56;
    const by = H * 0.6, bh = 60, bx = W * 0.24 + wob, bw = W * 0.52;
    // object 1 (rod / ruler / balloon)
    const fill1 = S.pair === 'ruler' ? (c.light ? '#fde68a' : '#7a6420') : S.pair === 'glass' ? (c.light ? 'rgba(53,166,240,0.18)' : 'rgba(150,200,255,0.16)') : (c.light ? '#fecaca' : '#7f1d1d');
    ctx.fillStyle = fill1; ctx.strokeStyle = c.glass; ctx.lineWidth = 1.5;
    if (S.pair === 'balloon') { ctx.beginPath(); ctx.ellipse(W / 2, ay + ah / 2, aw * 0.32, ah * 0.95, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    else { MLX.roundRect(ctx, ax, ay, aw, ah, 8); ctx.fill(); ctx.stroke(); }
    // object 2 (cloth / hair)
    ctx.fillStyle = c.light ? '#e5e7eb' : '#3a3f48'; MLX.roundRect(ctx, bx, by, bw, bh, 14); ctx.fill();
    ctx.strokeStyle = c.lineHard; ctx.lineWidth = 1;
    for (let i = 0; i < 14; i++) { const x = bx + 10 + i * (bw - 20) / 13; ctx.beginPath(); ctx.moveTo(x, by + 6); ctx.quadraticCurveTo(x + 6, by + bh / 2, x, by + bh - 6); ctx.stroke(); }
    text(ctx, T[p[0]], W / 2, ay - 12, { size: 13, weight: 700, align: 'center', color: c.ink });
    text(ctx, T[p[1]], W / 2, by + bh + 22, { size: 13, weight: 700, align: 'center', color: c.ink });
    // charges: protons fixed; electrons N − q
    const draw2 = (x0, w, y, h, nE) => {
      for (let i = 0; i < N; i++) { const x = x0 + w * (i + 0.5) / N; sym(x, y + h * 0.32, 1, P.pos, 5); }
      for (let i = 0; i < nE; i++) { const x = x0 + w * (i + 0.5) / Math.max(N, nE); sym(x, y + h * 0.72, -1, P.neg, 5); }
    };
    const e1 = N - q.q1, e2 = N - q.q2;
    const pad1 = S.pair === 'balloon' ? aw * 0.18 : 16;
    draw2(ax + pad1, aw - 2 * pad1, ay, ah, e1);
    draw2(bx + 16, bw - 32, by, bh, e2);
    // electrons on their way during a rub
    if (S.rubT > 0 && S.moved) {
      const down = q.q1 > 0; // object 1 loses electrons → they go down to the cloth
      const f = 1 - S.rubT / 0.6;
      for (let k = 0; k < 2; k++) {
        const x = W * (0.45 + k * 0.1), y0 = down ? ay + ah : by, y1 = down ? by : ay + ah, y = y0 + (y1 - y0) * f;
        sym(x, y, -1, P.neg, 5);
      }
    }
  }

  // ---- forces ----
  function drawForce(W, H) {
    const P = pal(), top = 30, Lt = H * 0.55, r = Math.min(40, H * 0.11);
    const gap = W * 0.28; // + = apart; attracting objects stop just short of touching
    const ang = S.swing >= 0 ? S.swing * 0.32 : -Math.min(-S.swing * 0.32, Math.asin(Math.max(0, gap - 2 * r * 0.85 - 12) / (2 * Lt)));
    ctx.strokeStyle = c.lineHard; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(W * 0.2, top); ctx.lineTo(W * 0.8, top); ctx.stroke();
    const piv = [{ x: W / 2 - gap / 2, y: top }, { x: W / 2 + gap / 2, y: top }];
    const pos = [{ x: piv[0].x - Math.sin(ang) * Lt, y: top + Math.cos(ang) * Lt }, { x: piv[1].x + Math.sin(ang) * Lt, y: top + Math.cos(ang) * Lt }];
    const qs = [S.qa, S.qb];
    pos.forEach((p, i) => {
      ctx.strokeStyle = c.text3; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(piv[i].x, piv[i].y); ctx.lineTo(p.x, p.y - r); ctx.stroke();
      const isPaper = i === 1 && qs[1] === 0;
      ctx.fillStyle = isPaper ? (c.light ? '#f3f4f6' : '#d1d5db') : i === 0 ? (c.light ? '#fecaca' : '#7f1d1d') : (c.light ? '#bfdbfe' : '#1e3a8a');
      ctx.strokeStyle = c.glass; ctx.lineWidth = 1.5;
      if (isPaper) { ctx.fillRect(p.x - r * 0.6, p.y - r, r * 1.2, r * 1.6); ctx.strokeRect(p.x - r * 0.6, p.y - r, r * 1.2, r * 1.6); }
      else { ctx.beginPath(); ctx.ellipse(p.x, p.y, r * 0.85, r, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
      const q = qs[i], other = qs[1 - i], toward = i === 0 ? 1 : -1;
      if (q) { for (let k = 0; k < 4; k++) sym(p.x + (k % 2 ? 9 : -9), p.y + (k < 2 ? -10 : 10), q, q > 0 ? P.pos : P.neg, 5); }
      else if (other) { // polarised: charges opposite to the other object's on the near side
        const near = -other;
        for (let k = 0; k < 3; k++) { sym(p.x + toward * r * 0.35, p.y - 14 + k * 14, near, near > 0 ? P.pos : P.neg, 4); sym(p.x - toward * r * 0.35, p.y - 14 + k * 14, -near, -near > 0 ? P.pos : P.neg, 4); }
      } else { for (let k = 0; k < 2; k++) { sym(p.x - 8, p.y - 8 + k * 16, 1, P.pos, 4); sym(p.x + 8, p.y - 8 + k * 16, -1, P.neg, 4); } }
      text(ctx, i === 0 ? 'A' : 'B', p.x, p.y + r + 20, { size: 13, weight: 700, align: 'center', color: c.ink });
    });
    // force arrows
    const k = forceKind(S.qa, S.qb);
    if (k !== 'none') {
      // one arrow above each object, pointing the way the force pushes it
      const col = c.light ? '#1f8a3e' : '#4acf6b', apart = k === 'rep';
      [[pos[0], apart ? -1 : 1], [pos[1], apart ? 1 : -1]].forEach(([p, d]) => {
        const y = p.y - r - 18, xs = p.x - d * 18, xe = p.x + d * 18;
        ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(xs, y); ctx.lineTo(xe, y); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(xe + d * 8, y); ctx.lineTo(xe - d * 2, y - 6); ctx.lineTo(xe - d * 2, y + 6); ctx.closePath(); ctx.fill();
      });
    }
  }

  // ---- lightning ----
  function drawLight(W, H) {
    const P = pal(), gy = H - 50;
    // sky + ground
    ctx.fillStyle = c.lineSoft; ctx.fillRect(0, gy, W, H - gy);
    ctx.strokeStyle = c.lineHard; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, gy + 0.5); ctx.lineTo(W, gy + 0.5); ctx.stroke();
    text(ctx, T.ground, 12, H - 14, { size: 12, color: c.text3 });
    // cloud
    const cy = 64, cxL = W * 0.18, cxR = W * 0.82;
    ctx.fillStyle = c.light ? '#9ca3af' : '#4b5563';
    for (let i = 0; i < 7; i++) { const x = cxL + (cxR - cxL) * i / 6; ctx.beginPath(); ctx.arc(x, cy + (i % 2 ? 6 : -4), 34, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillRect(cxL, cy, cxR - cxL, 34);
    const nq = Math.round(S.cloud * 10);
    for (let i = 0; i < nq; i++) { const x = cxL + (cxR - cxL) * (i + 0.5) / 10; sym(x, cy + 24, -1, P.neg, 5); sym(x, cy - 18, 1, P.pos, 5); }
    for (let i = 0; i < nq; i++) { const x = W * 0.08 + W * 0.84 * (i + 0.5) / 10; sym(x, gy + 18, 1, P.pos, 5); }
    // tree, house (+ conductor)
    const tx = W * 0.28, hx = W * 0.64, hw = W * 0.18, hh = 70;
    ctx.fillStyle = c.light ? '#7c5a3a' : '#6b4a2e'; ctx.fillRect(tx - 6, gy - 70, 12, 70);
    ctx.fillStyle = c.light ? '#16a34a' : '#166534'; ctx.beginPath(); ctx.arc(tx, gy - 96, 34, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c.light ? '#e5e7eb' : '#374151'; ctx.fillRect(hx - hw / 2, gy - hh, hw, hh);
    ctx.fillStyle = c.light ? '#b91c1c' : '#7f1d1d'; ctx.beginPath(); ctx.moveTo(hx - hw / 2 - 10, gy - hh); ctx.lineTo(hx, gy - hh - 46); ctx.lineTo(hx + hw / 2 + 10, gy - hh); ctx.closePath(); ctx.fill();
    const rodTop = gy - hh - 46 - 60;
    if (S.rod) {
      ctx.strokeStyle = c.light ? '#b45309' : '#f59e0b'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(hx, rodTop); ctx.lineTo(hx, gy - hh - 46); ctx.lineTo(hx + hw / 2 + 4, gy - hh); ctx.lineTo(hx + hw / 2 + 4, gy + 14); ctx.stroke();
    }
    // bolt
    if (S.flash > 0) {
      const target = S.hit === 'cond' ? { x: hx, y: rodTop } : { x: tx, y: gy - 128 };
      ctx.globalAlpha = Math.min(1, S.flash * 3);
      ctx.strokeStyle = P.bolt; ctx.lineWidth = 4; ctx.beginPath();
      let x = target.x + 40, y = cy + 34; ctx.moveTo(x, y);
      const steps = 7;
      for (let i = 1; i <= steps; i++) { const f = i / steps; x = target.x + 40 * (1 - f) + (i < steps ? (i % 2 ? 18 : -14) : 0); y = cy + 34 + (target.y - cy - 34) * f; ctx.lineTo(x, y); }
      ctx.stroke(); ctx.globalAlpha = 1;
      if (S.hit === 'cond') { ctx.strokeStyle = P.bolt; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hx + hw / 2 + 4, gy - hh); ctx.lineTo(hx + hw / 2 + 4, gy + 14); ctx.stroke(); }
    }
    text(ctx, L(T.cloudQ) + ': ' + Math.round(S.cloud * 100) + '%', W - 12, H - 14, { size: 12, mono: true, align: 'right', color: c.text2 });
  }

  show();
  window.StaticLab = { set: (o) => { Object.assign(S, o); show(); }, frames: (n) => { for (let i = 0; i < n; i++) tick(1 / 60); }, charges, forceKind, state: S };
});
