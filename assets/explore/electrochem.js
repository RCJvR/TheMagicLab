/* Gr12 Electrochemical reactions — galvanic and electrolytic cells.
 *  Galvanic: two half-cells under standard conditions (1 mol·dm⁻³, 25 °C) joined by a wire and a salt bridge.
 *    Standard reduction potentials (CAPS data table): Mg −2,36; Al −1,66; Zn −0,76; Fe −0,44; Ni −0,27;
 *    Pb −0,13; Cu +0,34; Ag +0,80 V. The half-cell with the more positive E° is the cathode (reduction);
 *    the other is the anode (oxidation, its metal dissolves). E°cell = E°cathode − E°anode. Electrons flow
 *    through the wire from anode to cathode; in the salt bridge anions move to the anode, cations to the cathode.
 *  Electrolytic: a power supply forces a non-spontaneous reaction. CuCl₂(aq) with carbon electrodes:
 *    cathode (−) Cu²⁺ + 2e⁻ → Cu, anode (+) 2Cl⁻ → Cl₂ + 2e⁻ (the blue colour fades).
 *    Refining copper: impure copper anode (+) Cu → Cu²⁺ + 2e⁻, pure copper cathode (−) Cu²⁺ + 2e⁻ → Cu;
 *    less reactive impurities (Ag, Au, Pt) fall as anode sludge.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text } = MLX;
  const M = {
    Mg: { E: -2.36, ion: 'Mg²⁺', n: 2, col: null, metal: '#b8bcc4' }, Al: { E: -1.66, ion: 'Al³⁺', n: 3, col: null, metal: '#c9ccd2' },
    Zn: { E: -0.76, ion: 'Zn²⁺', n: 2, col: null, metal: '#9aa3ad' }, Fe: { E: -0.44, ion: 'Fe²⁺', n: 2, col: 'rgba(150,200,120,0.28)', metal: '#7d7f85' },
    Ni: { E: -0.27, ion: 'Ni²⁺', n: 2, col: 'rgba(80,200,120,0.32)', metal: '#a8a294' }, Pb: { E: -0.13, ion: 'Pb²⁺', n: 2, col: null, metal: '#6b7280' },
    Cu: { E: 0.34, ion: 'Cu²⁺', n: 2, col: 'rgba(40,120,240,0.38)', metal: '#c87533' }, Ag: { E: 0.80, ion: 'Ag⁺', n: 1, col: null, metal: '#d8dde3' },
  };
  const T = {
    aria: { en: 'An electrochemical cell with electrodes, solutions and the flow of electrons and ions', af: '’n Elektrochemiese sel met elektrodes, oplossings en die vloei van elektrone en ione' },
    view: { en: 'Cell', af: 'Sel' }, gal: { en: 'Galvanic', af: 'Galvanies' }, ele: { en: 'Electrolytic', af: 'Elektrolities' },
    h1: { en: 'Left half-cell', af: 'Linker halfsel' }, h2: { en: 'Right half-cell', af: 'Regter halfsel' },
    setup: { en: 'Set-up', af: 'Opstelling' }, cucl: { en: 'CuCl₂ with carbon electrodes', af: 'CuCl₂ met koolstofelektrodes' }, refine: { en: 'Refining copper', af: 'Suiwering van koper' },
    run: { en: 'Run', af: 'Laat loop' }, pause: { en: 'Pause', af: 'Pouse' }, reset: { en: 'Reset', af: 'Herstel' },
    ecell: { en: 'E°cell', af: 'E°sel' }, spont: { en: 'Spontaneous?', af: 'Spontaan?' }, yes: { en: 'Yes', af: 'Ja' }, no: { en: 'No, needs a power supply', af: 'Nee, het ’n kragbron nodig' },
    anode: { en: 'Anode (oxidation)', af: 'Anode (oksidasie)' }, cathode: { en: 'Cathode (reduction)', af: 'Katode (reduksie)' }, overall: { en: 'Overall', af: 'Algeheel' }, notation: { en: 'Cell notation', af: 'Selnotasie' },
    energy: { en: 'Energy change', af: 'Energie-omskakeling' }, chemEl: { en: 'chemical → electrical', af: 'chemies → elektries' }, elChem: { en: 'electrical → chemical', af: 'elektries → chemies' },
    same: { en: 'Choose two different metals.', af: 'Kies twee verskillende metale.' },
    bridge: { en: 'salt bridge', af: 'soutbrug' }, supply: { en: 'power supply', af: 'kragbron' }, sludge: { en: 'anode sludge', af: 'anodeslyk' }, impure: { en: 'impure Cu', af: 'onsuiwer Cu' }, pure: { en: 'pure Cu', af: 'suiwer Cu' }, carbon: { en: 'C', af: 'C' },
    capG: { en: '{a} has the lower reduction potential, so it is oxidised: the {a} anode dissolves and loses mass. {c} ions are reduced at the cathode, which gains mass. Electrons flow through the wire from the anode to the cathode.', af: '{a} het die laer reduksiepotensiaal, dus word dit geoksideer: die {a}-anode los op en verloor massa. {c}-ione word by die katode gereduseer, wat massa wen. Elektrone vloei deur die draad van die anode na die katode.' },
    capC: { en: 'The power supply pushes electrons onto the cathode, where Cu²⁺ ions are reduced to copper. At the anode Cl⁻ ions are oxidised to chlorine gas. The blue colour fades as Cu²⁺ is used up.', af: 'Die kragbron druk elektrone op die katode, waar Cu²⁺-ione na koper gereduseer word. By die anode word Cl⁻-ione na chloorgas geoksideer. Die blou kleur verdof soos Cu²⁺ opgebruik word.' },
    capR: { en: 'Copper from the impure anode dissolves as Cu²⁺ and is deposited as pure copper on the cathode, so the solution stays blue. Less reactive metals do not dissolve: they fall as anode sludge.', af: 'Koper van die onsuiwer anode los op as Cu²⁺ en word as suiwer koper op die katode neergelê, dus bly die oplossing blou. Minder reaktiewe metale los nie op nie: hulle val as anodeslyk.' },
  };
  const S = { view: 'gal', a: 'Zn', b: 'Cu', set: 'cucl', t: 0, run: true };

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 360 : Math.max(340, Math.min(420, Math.round(w * 0.5))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.ecell, unit: 'V' });
  const ro = MLX.readout(prim.el, [['s', T.spont], ['an', T.anode], ['ca', T.cathode], ['ov', T.overall], ['no', T.notation], ['en', T.energy]]);
  const rowEls = prim.el.querySelectorAll('.mlx-row');
  const cv0 = MLX.card(ui.side, T.view);
  MLX.seg(cv0, { options: [['gal', T.gal], ['ele', T.ele]], value: S.view, onChange: (v) => { S.view = v; S.t = 0; show(); } });
  const cG = MLX.card(ui.side, null), metals = Object.keys(M).map(k => [k, k]);
  const segA = MLX.seg(cG, { label: T.h1, options: metals, value: S.a, onChange: (v) => { S.a = v; S.t = 0; update(); } });
  const segB = MLX.seg(cG, { label: T.h2, options: metals, value: S.b, onChange: (v) => { S.b = v; S.t = 0; update(); } });
  const cE = MLX.card(ui.side, null);
  MLX.seg(cE, { label: T.setup, options: [['cucl', T.cucl], ['refine', T.refine]], value: S.set, onChange: (v) => { S.set = v; S.t = 0; update(); } });
  const cB = MLX.card(ui.side, null), bR = MLX.h('div', { class: 'mlx-btns' }); cB.appendChild(bR);
  const runB = MLX.button(bR, T.pause, () => { S.run = !S.run; runB.textContent = L(S.run ? T.pause : T.run); if (S.run) anim.start(); }, 'primary');
  MLX.button(bR, T.reset, () => { S.t = 0; update(); });
  function show() { cG.style.display = S.view === 'gal' ? '' : 'none'; cE.style.display = S.view === 'ele' ? '' : 'none'; update(); if (S.run) anim.start(); }

  const anim = MLX.loop(ui.cv.el, (dt) => { if (!S.run) { anim.stop(); return; } S.t += dt; ui.cv.draw(); });

  const lcm = (x, y) => { const g = (a, b) => b ? g(b, a % b) : a; return x * y / g(x, y); };
  const co = (k) => k === 1 ? '' : String(k);
  function galv() {
    const A = M[S.a], B = M[S.b];
    if (S.a === S.b) return null;
    const an = A.E < B.E ? S.a : S.b, ca = an === S.a ? S.b : S.a, An = M[an], Ca = M[ca], E = Ca.E - An.E, l = lcm(An.n, Ca.n);
    const e = (n) => co(n) + 'e⁻';
    return {
      an, ca, E,
      anR: an + ' → ' + An.ion + ' + ' + e(An.n), caR: Ca.ion + ' + ' + e(Ca.n) + ' → ' + ca,
      ov: co(l / An.n) + an + ' + ' + co(l / Ca.n) + Ca.ion + ' → ' + co(l / An.n) + An.ion + ' + ' + co(l / Ca.n) + ca,
      no: an + ' | ' + An.ion + ' || ' + Ca.ion + ' | ' + ca,
    };
  }
  function update() {
    rowEls.forEach(r => { r.style.display = ''; });
    if (S.view === 'gal') {
      const g = galv();
      if (!g) { prim.set('0.00'.replace('.', MLX.af ? ',' : '.')); ['s', 'an', 'ca', 'ov', 'no', 'en'].forEach(k => ro.set(k, '—')); ui.setCaption(T.same); ui.cv.draw(); return; }
      prim.set((g.E >= 0 ? '+' : '') + num(g.E, 2));
      ro.set('s', L(T.yes)); ro.set('an', g.anR); ro.set('ca', g.caR); ro.set('ov', g.ov); ro.set('no', g.no); ro.set('en', L(T.chemEl));
      ui.setCaption(L(T.capG).replace(/\{a\}/g, g.an).replace('{c}', M[g.ca].ion));
    } else {
      const cu = S.set === 'cucl';
      prim.set(cu ? '−1.02'.replace('.', MLX.af ? ',' : '.') : '0.00'.replace('.', MLX.af ? ',' : '.'));
      ro.set('s', L(T.no)); ro.set('an', cu ? '2Cl⁻ → Cl₂ + 2e⁻' : 'Cu → Cu²⁺ + 2e⁻'); ro.set('ca', 'Cu²⁺ + 2e⁻ → Cu');
      ro.set('ov', cu ? 'CuCl₂ → Cu + Cl₂' : 'Cu (' + L(T.impure) + ') → Cu (' + L(T.pure) + ')'); rowEls[4].style.display = 'none'; ro.set('en', L(T.elChem));
      ui.setCaption(cu ? T.capC : T.capR);
    }
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + ui.caption.textContent);
    ui.cv.draw();
  }
  MLX.onTheme(() => ui.cv.draw());

  let c, ctx;
  function beaker(x, y, w, h, sol) {
    ctx.fillStyle = sol || (c.light ? 'rgba(53,166,240,0.10)' : 'rgba(53,166,240,0.10)'); ctx.fillRect(x, y + h * 0.25, w, h * 0.75);
    ctx.strokeStyle = c.glass; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y); ctx.stroke();
  }
  function electrode(x, y, w, h, col, lab) {
    ctx.fillStyle = col; ctx.fillRect(x - w / 2, y, w, h); ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 1; ctx.strokeRect(x - w / 2, y, w, h);
    if (lab) text(ctx, lab, x, y - 6, { size: 12, weight: 800, align: 'center', color: c.ink });
  }
  // dots moving along a polyline, direction given by the order of points
  function flow(pts, n, speed, col, r, label) {
    const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
    for (let k = 0; k < n; k++) {
      ctx.fillStyle = col;
      let s = ((S.t * speed + k * tot / n) % tot + tot) % tot, i = 0; while (i < seg.length - 1 && s > seg[i]) { s -= seg[i]; i++; }
      const f = s / seg[i], x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      if (label) text(ctx, label, x, y + 3.5, { size: 9, weight: 800, align: 'center', color: '#fff' });
    }
  }
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    if (S.view === 'gal') drawGal(W, H); else drawEle(W, H);
  }
  function drawGal(W, H) {
    const g = galv(), small = W < 640, bw = Math.min(W * 0.32, 220), bh = Math.min(H * 0.48, 170), by = H - bh - 26;
    const lx = W * 0.27 - bw / 2, rx = W * 0.73 - bw / 2, ew = 22, eh = bh * 0.85, ey = by - 30;
    const prog = Math.min(1, S.t / 30);
    const L1 = M[S.a], R1 = M[S.b];
    // the cathode's coloured ions (such as blue Cu²⁺) are used up, so that solution fades
    const sol = (m, k) => M[m].col ? (g && g.ca === m ? fade(M[m].col, 1 - 0.5 * prog) : M[m].col) : null;
    beaker(lx, by, bw, bh, sol(S.a)); beaker(rx, by, bw, bh, sol(S.b));
    const lxe = lx + bw / 2, rxe = rx + bw / 2;
    const thin = (isAn) => isAn ? ew * (1 - 0.45 * prog) : ew * (1 + 0.35 * prog);
    electrode(lxe, ey, g ? thin(g.an === S.a) : ew, eh, L1.metal, S.a);
    electrode(rxe, ey, g ? thin(g.an === S.b) : ew, eh, R1.metal, S.b);
    text(ctx, L1.ion + '(aq)', lxe, by + bh - 10, { size: 11, align: 'center', color: c.text2 }); text(ctx, R1.ion + '(aq)', rxe, by + bh - 10, { size: 11, align: 'center', color: c.text2 });
    // salt bridge
    ctx.strokeStyle = c.light ? 'rgba(120,120,120,0.55)' : 'rgba(220,220,220,0.35)'; ctx.lineWidth = 14; ctx.lineJoin = 'round';
    const sb = [[lx + bw - 22, by + bh * 0.6], [lx + bw - 22, by - 6], [rx + 22, by - 6], [rx + 22, by + bh * 0.6]];
    ctx.beginPath(); sb.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); ctx.lineWidth = 1;
    text(ctx, L(T.bridge), W / 2, by + 12, { size: 11, align: 'center', color: c.text3 });
    // wire and voltmeter
    const wy = 32, vx = W / 2;
    ctx.strokeStyle = c.lineHard; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(lxe, ey); ctx.lineTo(lxe, wy); ctx.lineTo(rxe, wy); ctx.lineTo(rxe, ey); ctx.stroke();
    const meter = () => { ctx.fillStyle = c.stage; ctx.strokeStyle = c.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(vx, wy, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); text(ctx, g ? num(g.E, 2) + ' V' : 'V', vx, wy + 4, { size: 10, weight: 800, mono: true, align: 'center', color: c.ink }); };
    if (!g) { meter(); return; }
    const anX = g.an === S.a ? lxe : rxe, caX = g.an === S.a ? rxe : lxe, dir = Math.sign(caX - anX);
    // electrons anode → cathode through the wire
    flow([[anX, ey], [anX, wy], [vx - dir * 24, wy]], 4, 40, '#f5b23d', 4.5, 'e');
    flow([[vx + dir * 24, wy], [caX, wy], [caX, ey]], 4, 40, '#f5b23d', 4.5, 'e');
    // salt bridge: anions to the anode, cations to the cathode
    const bl = sb, bridgeAn = g.an === S.a ? bl : bl.slice().reverse();
    flow(bridgeAn.slice().reverse(), 3, 18, '#3b82f6', 5, '−');
    flow(bridgeAn, 3, 18, '#e5484d', 5, '+');
    meter();
    text(ctx, 'anode (−)', anX, by + bh + 16, { size: 11, weight: 700, align: 'center', color: c.text });
    text(ctx, (MLX.af ? 'katode (+)' : 'cathode (+)'), caX, by + bh + 16, { size: 11, weight: 700, align: 'center', color: c.text });
  }
  function fade(rgba, k) { return rgba.replace(/[\d.]+\)$/, (m) => (parseFloat(m) * Math.max(0.05, k)).toFixed(3) + ')'); }
  function drawEle(W, H) {
    const cu = S.set === 'cucl', bw = Math.min(W * 0.56, 340), bh = Math.min(H * 0.52, 190), bx = W / 2 - bw / 2, by = H - bh - 26, prog = Math.min(1, S.t / 30);
    const sol = cu ? 'rgba(40,120,240,' + (0.38 * (1 - 0.8 * prog)).toFixed(3) + ')' : 'rgba(40,120,240,0.38)';
    beaker(bx, by, bw, bh, sol);
    const ax = bx + bw * 0.28, kx = bx + bw * 0.72, ey = by - 30, eh = bh * 0.85, ew = 22;
    // anode (+) left, cathode (−) right
    electrode(ax, ey, cu ? ew : ew * (1 - 0.45 * prog), eh, cu ? '#3a3a3a' : '#a8683a', cu ? 'C' : L(T.impure));
    electrode(kx, ey, cu ? ew : ew * (1 + 0.35 * prog), eh, cu ? '#3a3a3a' : '#c87533', cu ? 'C' : L(T.pure));
    if (cu) { ctx.fillStyle = '#c87533'; ctx.fillRect(kx - ew / 2 - 3 * prog, by + bh * 0.25, ew + 6 * prog, eh - (by + bh * 0.25 - ey)); }
    // the power supply
    const wy = 30, sx = W / 2;
    ctx.strokeStyle = c.lineHard; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ax, ey); ctx.lineTo(ax, wy); ctx.lineTo(sx - 14, wy); ctx.moveTo(sx + 14, wy); ctx.lineTo(kx, wy); ctx.lineTo(kx, ey); ctx.stroke();
    ctx.strokeStyle = c.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sx - 6, wy - 14); ctx.lineTo(sx - 6, wy + 14); ctx.stroke(); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(sx + 6, wy - 8); ctx.lineTo(sx + 6, wy + 8); ctx.stroke();
    text(ctx, '+', sx - 16, wy - 14, { size: 13, weight: 800, align: 'center', color: c.ink }); text(ctx, '−', sx + 18, wy - 14, { size: 13, weight: 800, align: 'center', color: c.ink });
    text(ctx, L(T.supply), sx, wy + 30, { size: 11, align: 'center', color: c.text3 });
    // electrons leave the anode and are pushed onto the cathode
    flow([[ax, ey], [ax, wy], [sx - 16, wy]], 4, 40, '#f5b23d', 4.5, 'e');
    flow([[sx + 16, wy], [kx, wy], [kx, ey]], 4, 40, '#f5b23d', 4.5, 'e');
    // ions in the solution
    flow([[ax + 18, by + bh * 0.7], [kx - 18, by + bh * 0.7]], 4, 14, '#e5484d', 6, '+');
    if (cu) {
      flow([[kx - 18, by + bh * 0.5], [ax + 18, by + bh * 0.5]], 4, 14, '#3b82f6', 6, '−');
      ctx.fillStyle = 'rgba(190,230,140,0.8)';
      for (let k = 0; k < 8; k++) { const yy = by + bh - ((S.t * 40 + k * 23) % (bh * 0.8)), xx = ax + (k % 2 ? 14 : -14); ctx.beginPath(); ctx.arc(xx, yy, 3, 0, Math.PI * 2); ctx.fill(); }
      text(ctx, 'Cl₂(g)', ax - 26, by + 16, { size: 11, align: 'right', color: c.text2 });
    } else {
      ctx.fillStyle = c.light ? '#8a7a5a' : '#6b5d42'; ctx.beginPath(); ctx.ellipse(ax, by + bh - 6, 24 * (0.3 + prog), 5, 0, 0, Math.PI * 2); ctx.fill();
      text(ctx, L(T.sludge), ax, by + bh + 30, { size: 11, align: 'center', color: c.text3 });
    }
    text(ctx, 'anode (+)', ax, by + bh + 16, { size: 11, weight: 700, align: 'center', color: c.text });
    text(ctx, MLX.af ? 'katode (−)' : 'cathode (−)', kx, by + bh + 16, { size: 11, weight: 700, align: 'center', color: c.text });
  }

  window.Electrochem = { S, update, galv, set(o) { Object.assign(S, o); if (o.a) segA.set(o.a); if (o.b) segB.set(o.b); show(); } };
  show();
});
