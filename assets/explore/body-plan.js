/* Gr11 Biodiversity of Animals — build a body plan, find the phylum.
 * Choose tissue layers, symmetry, gut, coelom and one special feature. The
 * cross-section and the top view update, and the plan is matched to the six
 * phyla in the CAPS syllabus (or the closest one, with what differs).
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, text } = MLX;
  const O = {
    layers: [['0', { en: 'None', af: 'Geen' }], ['2', { en: 'Two', af: 'Twee' }], ['3', { en: 'Three', af: 'Drie' }]],
    sym: [['none', { en: 'None', af: 'Geen' }], ['radial', { en: 'Radial', af: 'Radiaal' }], ['bilateral', { en: 'Bilateral', af: 'Bilateraal' }]],
    gut: [['0', { en: 'No gut', af: 'Geen derm' }], ['1', { en: 'One opening', af: 'Een opening' }], ['2', { en: 'Mouth + anus', af: 'Mond + anus' }]],
    coel: [['no', { en: 'No coelom', af: 'Geen seloom' }], ['yes', { en: 'True coelom', af: 'Ware seloom' }]],
    feat: [['none', { en: 'None', af: 'Geen' }], ['seg', { en: 'Segments', af: 'Segmente' }], ['legs', { en: 'Exoskeleton + jointed legs', af: 'Eksoskelet + gelede pote' }], ['noto', { en: 'Notochord / backbone', af: 'Notochord / ruggraat' }]],
  };
  const LAB = { layers: { en: 'Tissue layers', af: 'Weefsellae' }, sym: { en: 'Symmetry', af: 'Simmetrie' }, gut: { en: 'Gut', af: 'Derm' }, coel: { en: 'Body cavity', af: 'Liggaamsholte' }, feat: { en: 'Special feature', af: 'Spesiale kenmerk' } };
  const PHYLA = [
    { n: 'Porifera', ex: { en: 'sea sponge', af: 'seespons' }, p: { layers: '0', sym: 'none', gut: '0', coel: 'no', feat: 'none' } },
    { n: 'Cnidaria', ex: { en: 'sea anemone, jellyfish', af: 'see-anemoon, jellievis' }, p: { layers: '2', sym: 'radial', gut: '1', coel: 'no', feat: 'none' } },
    { n: 'Platyhelminthes', ex: { en: 'flatworm, tapeworm', af: 'platwurm, lintwurm' }, p: { layers: '3', sym: 'bilateral', gut: '1', coel: 'no', feat: 'none' } },
    { n: 'Annelida', ex: { en: 'earthworm', af: 'erdwurm' }, p: { layers: '3', sym: 'bilateral', gut: '2', coel: 'yes', feat: 'seg' } },
    { n: 'Arthropoda', ex: { en: 'insect, spider, crab', af: 'insek, spinnekop, krap' }, p: { layers: '3', sym: 'bilateral', gut: '2', coel: 'yes', feat: 'legs' } },
    { n: 'Chordata', ex: { en: 'fish, frog, human', af: 'vis, padda, mens' }, p: { layers: '3', sym: 'bilateral', gut: '2', coel: 'yes', feat: 'noto' } },
  ];
  const T = {
    aria: { en: 'Cross-section and top view of the body plan you built', af: 'Deursnee en bo-aansig van die liggaamsplan wat jy gebou het' },
    build: { en: 'Build a body plan', af: 'Bou \'n liggaamsplan' }, result: { en: 'Which phylum?', af: 'Watter filum?' },
    cross: { en: 'Cross-section', af: 'Deursnee' }, top: { en: 'Top view', af: 'Bo-aansig' },
    ecto: { en: 'ectoderm', af: 'ektoderm' }, meso: { en: 'mesoderm', af: 'mesoderm' }, endo: { en: 'endoderm', af: 'endoderm' },
    coelom: { en: 'coelom', af: 'seloom' }, gutL: { en: 'gut', af: 'derm' }, mouth: { en: 'mouth', af: 'mond' }, anus: { en: 'anus', af: 'anus' },
    match: { en: 'Match', af: 'Pas by' }, close: { en: 'Closest', af: 'Naaste' }, differs: { en: 'differs in', af: 'verskil in' },
    eg: { en: 'e.g.', af: 'bv.' },
    noCoelom: { en: 'A coelom forms inside the mesoderm, so it needs three tissue layers.', af: '\'n Seloom vorm binne die mesoderm, so dit benodig drie weefsellae.' },
    noGut: { en: 'Without true tissue layers there is no gut lining (endoderm).', af: 'Sonder ware weefsellae is daar geen dermvoering (endoderm) nie.' },
  };
  const pick = { layers: '3', sym: 'bilateral', gut: '1', coel: 'no', feat: 'none' };
  const ui = MLX.layout(root, { height: (w) => Math.max(260, Math.min(340, Math.round(w * 0.42))), ariaLabel: T.aria, draw });
  const c1 = MLX.card(ui.side, T.build);
  const segs = {};
  Object.keys(O).forEach(k => { segs[k] = MLX.seg(c1, { label: LAB[k], options: O[k], value: pick[k], onChange: (v) => { pick[k] = v; update(); } }); });
  const c2 = MLX.card(ui.side, T.result);
  const res = MLX.h('div', { style: 'font-size:15px;font-weight:800;margin-bottom:6px' }); c2.appendChild(res);
  const why = MLX.h('p', { class: 'mlx-note' }); c2.appendChild(why);

  function match() {
    let best = null, bestN = -1;
    PHYLA.forEach(ph => { const n = Object.keys(pick).filter(k => ph.p[k] === pick[k]).length; if (n > bestN) { bestN = n; best = ph; } });
    return { ph: best, exact: bestN === 5, diff: Object.keys(pick).filter(k => best.p[k] !== pick[k]) };
  }
  function update() {
    const m = match();
    const opt = (k, v) => L(O[k].find(o => o[0] === v)[1]);
    if (m.exact) {
      res.textContent = L(T.match) + ': ' + m.ph.n; res.style.color = '#86efac';
      why.textContent = L(T.eg) + ' ' + L(m.ph.ex) + '.';
    } else {
      res.textContent = L(T.close) + ': ' + m.ph.n; res.style.color = '#fde68a';
      let t = L(T.differs) + ': ' + m.diff.map(k => L(LAB[k]).toLowerCase() + ' (' + opt(k, m.ph.p[k]) + ')').join(', ') + '.';
      if (pick.coel === 'yes' && pick.layers !== '3') t += ' ' + L(T.noCoelom);
      if (pick.gut !== '0' && pick.layers === '0') t += ' ' + L(T.noGut);
      why.textContent = t;
    }
    ui.setCaption(m.exact ? { en: `${m.ph.n}: ${opt('layers', pick.layers).toLowerCase().replace('none', 'no')} tissue layers, ${opt('sym', pick.sym).toLowerCase().replace('none', 'no')} symmetry, ${opt('gut', pick.gut).toLowerCase()}, ${opt('coel', pick.coel).toLowerCase()}.`, af: `${m.ph.n}: ${opt('layers', pick.layers).toLowerCase()} weefsellae, ${opt('sym', pick.sym).toLowerCase()} simmetrie, ${opt('gut', pick.gut).toLowerCase()}, ${opt('coel', pick.coel).toLowerCase()}.` }
      : { en: 'No phylum in the syllabus has exactly this body plan. Change the features that differ.', af: 'Geen filum in die sillabus het presies hierdie liggaamsplan nie. Verander die kenmerke wat verskil.' });
    ui.cv.draw();
  }

  const EC = '#4f86c6', ME = '#c8667f', EN = '#dda43a', SOFT = 'rgba(226,232,240,0.72)';
  function draw(ctx, W, H) {
    const A = MLX.art; ctx.fillStyle = '#060a14'; ctx.fillRect(0, 0, W, H);
    const half = W / 2;
    text(ctx, T.cross, 14, 22, { size: 12, weight: 700, color: SOFT });
    text(ctx, T.top, half + 14, 22, { size: 12, weight: 700, color: SOFT });
    ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.beginPath(); ctx.moveTo(half, 12); ctx.lineTo(half, H - 12); ctx.stroke();
    // ── cross-section: rings of cells from outside in; every label has a line to its layer
    const small = W < 560, R = Math.min(half * (small ? 0.27 : 0.33), H * 0.35), cx = small ? R + 10 : half * 0.38, cy = H / 2 + 10, lx = cx + R + 14;
    const lab = (s, y, ang, r, c) => { const px = cx + Math.cos(ang) * r, py = cy + Math.sin(ang) * r; ctx.strokeStyle = c; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(lx - 4, y - 4); ctx.stroke(); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(px, py, 2.4, 0, 2 * Math.PI); ctx.fill(); ctx.font = '700 12px "Cabinet Grotesk", sans-serif'; MLX.wrap(ctx, s, half - lx - 4).forEach((q, k) => text(ctx, q, lx, y + k * 14, { size: 12, weight: 700, color: c })); };
    if (pick.layers === '0') {
      // sponge: loose cells round a water channel, no true tissues
      const g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.4, R * 0.1, cx, cy, R); g.addColorStop(0, '#e9b27c'); g.addColorStop(1, '#8d5a34'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.arc(cx, cy, R * 0.36, 0, 2 * Math.PI, true); ctx.fill('evenodd');
      ctx.fillStyle = '#143049'; ctx.beginPath(); ctx.arc(cx, cy, R * 0.36, 0, 2 * Math.PI); ctx.fill(); ctx.strokeStyle = '#143049'; ctx.lineWidth = R * 0.07; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + 0.2; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * R * 0.3, cy + Math.sin(a) * R * 0.3); ctx.lineTo(cx + Math.cos(a + 0.1) * R * 1.02, cy + Math.sin(a + 0.1) * R * 1.02); ctx.stroke(); }
      for (let k = 0; k < 90; k++) { const a = k * 2.4, r = R * (0.45 + 0.48 * ((k * 0.37) % 1)), d = ((a - 0.2) % (Math.PI / 4) + Math.PI / 4) % (Math.PI / 4); if (d < 0.14 || d > 0.7) continue; A.ball(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r, R * 0.045, '#d98a5a'); }
      lab(L({ en: 'cells, no tissues', af: 'selle, geen weefsels' }), cy - R * 0.4, -0.5, R * 0.72, '#ffc59b'); lab(L({ en: 'water channel', af: 'waterkanaal' }), cy + R * 0.35, 0.2, R * 0.2, '#a9d3f7');
    } else {
      const three = pick.layers === '3', coel = pick.coel === 'yes' && three;
      if (three) { flesh(ctx, cx, cy, R * 0.87, coel ? R * 0.7 : R * 0.36, ME); if (coel) { const g = ctx.createRadialGradient(cx, cy, R * 0.45, cx, cy, R * 0.72); g.addColorStop(0, '#16324a'); g.addColorStop(1, '#0a1522'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 0.7, 0, 2 * Math.PI); ctx.fill(); flesh(ctx, cx, cy, R * 0.48, R * 0.36, ME); } }
      else { ctx.fillStyle = 'rgba(190,210,235,0.28)'; ctx.beginPath(); ctx.arc(cx, cy, R * 0.87, 0, 2 * Math.PI); ctx.arc(cx, cy, R * 0.36, 0, 2 * Math.PI, true); ctx.fill('evenodd'); ctx.fillStyle = 'rgba(255,255,255,0.3)'; for (let k = 0; k < 30; k++) { const a = k * 2.4, r = R * (0.44 + 0.36 * ((k * 0.61) % 1)); ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 1.4, 0, 2 * Math.PI); ctx.fill(); } }
      cells(ctx, cx, cy, R, R * 0.86, 44, EC);
      if (pick.gut !== '0') { cells(ctx, cx, cy, R * 0.37, R * 0.24, 20, EN); ctx.fillStyle = '#120c08'; ctx.beginPath(); ctx.arc(cx, cy, R * 0.24, 0, 2 * Math.PI); ctx.fill(); }
      if (pick.feat === 'noto' && three) A.ball(ctx, cx, cy - R * 0.6, R * 0.09, '#b48be0');
      if (pick.feat === 'legs') { ctx.strokeStyle = '#7d5a34'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, cy, R + 4, 0, 2 * Math.PI); ctx.stroke(); ctx.strokeStyle = 'rgba(255,225,180,0.5)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(cx, cy, R + 5, 2.6, 5.2); ctx.stroke(); }
      const rows = [[L(T.ecto), R * 0.93, '#9cc6f5', -0.95], [three ? L(T.meso) : L({ en: 'jelly (mesoglea)', af: 'jellie (mesoglea)' }), three ? R * (coel ? 0.79 : 0.62) : R * 0.62, three ? '#f3a3b8' : '#cfdcec', -0.5]];
      if (coel) rows.push([L(T.coelom), R * 0.59, '#a9d3f7', -0.12]); if (pick.gut !== '0') rows.push([L(T.endo), R * 0.31, '#f3c871', 0.25], [L(T.gutL), R * 0.12, '#e2e8f0', 0.6]);
      rows.forEach((q, k) => lab(q[0], cy - R * 0.72 + k * Math.max(24, R * 0.4), q[3], q[1], q[2]));
    }
    // ── top view: an animal with the chosen features, its planes of symmetry, mouth and anus
    ctx.save(); ctx.translate(half + half * 0.5, H / 2 + 10); animal(ctx, Math.min(half * 0.32, H * 0.34)); ctx.restore();
  }
  // layer of box-shaped cells with nuclei
  function cells(ctx, x, y, r1, r2, n, col) {
    const A = MLX.art; for (let k = 0; k < n; k++) { const a = k / n * 2 * Math.PI, b = (k + 1) / n * 2 * Math.PI, m = (a + b) / 2, lit = 0.5 - 0.5 * Math.cos(m + 2.2 + Math.PI); ctx.beginPath(); ctx.arc(x, y, r1, a, b); ctx.arc(x, y, r2, b, a, true); ctx.closePath(); ctx.fillStyle = A.mix(A.dark(col, 0.3), A.pale(col, 0.25), lit); ctx.fill(); ctx.strokeStyle = A.dark(col, 0.55); ctx.lineWidth = 0.9; ctx.stroke(); ctx.fillStyle = A.dark(col, 0.62); ctx.beginPath(); ctx.arc(x + Math.cos(m) * (r1 + r2) / 2, y + Math.sin(m) * (r1 + r2) / 2, Math.max(1, (r1 - r2) * 0.16), 0, 2 * Math.PI); ctx.fill(); }
  }
  function flesh(ctx, x, y, r1, r2, col) {
    const A = MLX.art, g = ctx.createRadialGradient(x - r1 * 0.35, y - r1 * 0.4, r1 * 0.1, x, y, r1); g.addColorStop(0, A.pale(col, 0.28)); g.addColorStop(0.6, col); g.addColorStop(1, A.dark(col, 0.35)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r1, 0, 2 * Math.PI); ctx.arc(x, y, r2, 0, 2 * Math.PI, true); ctx.fill('evenodd');
    ctx.strokeStyle = 'rgba(80,15,35,0.3)'; ctx.lineWidth = 1; for (let k = 0; k < 40; k++) { const a = k / 40 * 6.283, d = (r1 - r2); ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * (r2 + d * 0.15), y + Math.sin(a) * (r2 + d * 0.15)); ctx.lineTo(x + Math.cos(a + 0.05) * (r1 - d * 0.12), y + Math.sin(a + 0.05) * (r1 - d * 0.12)); ctx.stroke(); }
  }
  function animal(ctx, S) {
    const A = MLX.art, bi = pick.sym === 'bilateral', legs = pick.feat === 'legs', seg = pick.feat === 'seg', noto = pick.feat === 'noto';
    const fillShape = (trace, col) => { const g = ctx.createRadialGradient(-S * 0.25, -S * 0.4, S * 0.05, 0, 0, S * 1.15); g.addColorStop(0, A.pale(col, 0.4)); g.addColorStop(0.5, col); g.addColorStop(1, A.dark(col, 0.45)); trace(); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = A.dark(col, 0.6); ctx.lineWidth = 1.4; ctx.stroke(); };
    const eye = (x, y, r) => { ctx.fillStyle = '#f5f2ea'; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); ctx.fillStyle = '#14161b'; ctx.beginPath(); ctx.arc(x, y, r * 0.55, 0, 2 * Math.PI); ctx.fill(); };
    if (pick.sym === 'none') { // sponge
      const pts = []; for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283, r = S * (0.78 + 0.2 * Math.sin(a * 3 + 1) * Math.cos(a * 2)); pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
      fillShape(() => A.spline(ctx, pts, true), '#d9964f'); for (let k = 0; k < 60; k++) { const a = k * 2.4, r = S * 0.68 * Math.sqrt(k / 60), q = 1.6 + (k % 4); ctx.fillStyle = 'rgba(70,35,10,0.65)'; ctx.beginPath(); ctx.ellipse(Math.cos(a) * r, Math.sin(a) * r, q * 1.2, q, a, 0, 2 * Math.PI); ctx.fill(); } A.ball(ctx, S * 0.1, -S * 0.12, S * 0.14, '#4a2510');
    } else if (!bi) { // sea anemone from above
      for (let ring2 = 0; ring2 < 2; ring2++) for (let k = 0; k < 16; k++) { const a = (k + ring2 / 2) / 16 * 6.283, r = S * (ring2 ? 0.8 : 1), x = Math.cos(a), y = Math.sin(a); A.tube(ctx, (c) => { c.beginPath(); c.moveTo(x * S * 0.42, y * S * 0.42); c.quadraticCurveTo(x * r * 0.8 - y * S * 0.05, y * r * 0.8 + x * S * 0.05, x * r, y * r); }, S * 0.1, ring2 ? '#e58aa6' : '#c9607f'); }
      A.ball(ctx, 0, 0, S * 0.44, '#d9728f'); ctx.strokeStyle = 'rgba(90,20,45,0.5)'; ctx.lineWidth = 1.2; for (let k = 0; k < 16; k++) { const a = k / 16 * 6.283; ctx.beginPath(); ctx.moveTo(Math.cos(a) * S * 0.16, Math.sin(a) * S * 0.16); ctx.lineTo(Math.cos(a) * S * 0.38, Math.sin(a) * S * 0.38); ctx.stroke(); }
    } else if (legs) { // insect
      for (let k = -1; k <= 1; k++) [-1, 1].forEach((q) => A.tube(ctx, (c) => { c.beginPath(); c.moveTo(q * S * 0.2, -S * 0.3 + k * S * 0.16); c.lineTo(q * S * 0.56, -S * 0.36 + k * S * 0.36); c.lineTo(q * S * 0.78, -S * 0.06 + k * S * 0.5); }, S * 0.055, '#7d5a34'));
      [-1, 1].forEach((q) => { ctx.strokeStyle = '#a77b49'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(q * S * 0.08, -S * 0.86); ctx.quadraticCurveTo(q * S * 0.25, -S * 1.15, q * S * 0.46, -S * 1.12); ctx.stroke(); });
      fillShape(() => { ctx.beginPath(); ctx.ellipse(0, S * 0.42, S * 0.29, S * 0.58, 0, 0, 2 * Math.PI); }, '#a4703a'); ctx.strokeStyle = 'rgba(50,25,5,0.6)'; ctx.lineWidth = 1.6; for (let k = 0; k < 6; k++) { const y = S * (0.08 + k * 0.14), w = S * 0.29 * Math.sqrt(Math.max(0, 1 - ((y / S - 0.42) / 0.58) ** 2)); ctx.beginPath(); ctx.moveTo(-w, y); ctx.quadraticCurveTo(0, y + S * 0.05, w, y); ctx.stroke(); }
      fillShape(() => { ctx.beginPath(); ctx.ellipse(0, -S * 0.32, S * 0.26, S * 0.26, 0, 0, 2 * Math.PI); }, '#8a5a2c'); fillShape(() => { ctx.beginPath(); ctx.ellipse(0, -S * 0.72, S * 0.19, S * 0.18, 0, 0, 2 * Math.PI); }, '#6d4520'); [-1, 1].forEach((q) => A.ball(ctx, q * S * 0.15, -S * 0.77, S * 0.075, '#8f1f1c'));
    } else if (noto) { // fish
      const col = '#5e8fb5'; ctx.fillStyle = A.dark(col, 0.2); [-1, 1].forEach((q) => { ctx.beginPath(); ctx.moveTo(q * S * 0.24, -S * 0.35); ctx.quadraticCurveTo(q * S * 0.62, -S * 0.3, q * S * 0.6, S * 0.02); ctx.quadraticCurveTo(q * S * 0.4, -S * 0.08, q * S * 0.22, -S * 0.1); ctx.fill(); ctx.beginPath(); ctx.moveTo(0, S * 0.8); ctx.quadraticCurveTo(q * S * 0.06, S * 0.95, 0, S * 1.2); ctx.fill(); });
      fillShape(() => A.spline(ctx, [[0, -S * 1.02], [S * 0.2, -S * 0.82], [S * 0.29, -S * 0.4], [S * 0.22, S * 0.15], [S * 0.09, S * 0.65], [0, S * 0.92], [-S * 0.09, S * 0.65], [-S * 0.22, S * 0.15], [-S * 0.29, -S * 0.4], [-S * 0.2, -S * 0.82]], true), col); [-1, 1].forEach((q) => eye(q * S * 0.19, -S * 0.74, S * 0.055));
      A.tube(ctx, (c) => { c.beginPath(); c.moveTo(0, -S * 0.6); c.lineTo(0, S * 0.84); }, S * 0.075, '#b48be0');   // notochord, seen through the body
    } else { // flatworm, roundworm or segmented worm
      const worm = seg || pick.coel === 'yes' || pick.gut === '2', col = seg ? '#c4785e' : worm ? '#d6b596' : '#a57a4c', w = worm ? 0.2 : 0.36;
      fillShape(() => A.spline(ctx, worm ? [[0, -S * 1.05], [S * w * 0.8, -S * 0.82], [S * w, -S * 0.3], [S * w, S * 0.5], [S * w * 0.7, S * 0.88], [0, S * 1.05], [-S * w * 0.7, S * 0.88], [-S * w, S * 0.5], [-S * w, -S * 0.3], [-S * w * 0.8, -S * 0.82]] : [[0, -S * 1.04], [S * 0.2, -S * 0.9], [S * 0.4, -S * 0.72], [S * 0.26, -S * 0.56], [S * w, -S * 0.1], [S * w * 0.8, S * 0.55], [0, S * 1.05], [-S * w * 0.8, S * 0.55], [-S * w, -S * 0.1], [-S * 0.26, -S * 0.56], [-S * 0.4, -S * 0.72], [-S * 0.2, -S * 0.9]], true), col);
      if (seg) { ctx.strokeStyle = 'rgba(90,30,15,0.55)'; ctx.lineWidth = 1.3; for (let k = -13; k <= 13; k++) { const y = k * S * 0.072, f = S * w * Math.min(1, Math.sqrt(Math.max(0, 1.06 - Math.abs(y / S))) * 1.5) * 0.98; ctx.beginPath(); ctx.moveTo(-f, y); ctx.quadraticCurveTo(0, y + 3, f, y); ctx.stroke(); } ctx.fillStyle = 'rgba(235,165,135,0.75)'; MLX.roundRect(ctx, -S * w * 1.06, -S * 0.42, S * w * 2.12, S * 0.2, 4); ctx.fill(); }
      if (!worm) [-1, 1].forEach((q) => eye(q * S * 0.12, -S * 0.76, S * 0.055));
    }
    // planes of symmetry
    ctx.strokeStyle = 'rgba(253,224,71,0.9)'; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
    if (pick.sym === 'radial') for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4; ctx.beginPath(); ctx.moveTo(-Math.cos(a) * S * 1.14, -Math.sin(a) * S * 1.14); ctx.lineTo(Math.cos(a) * S * 1.14, Math.sin(a) * S * 1.14); ctx.stroke(); }
    if (bi) { ctx.beginPath(); ctx.moveTo(0, -S * 1.24); ctx.lineTo(0, S * 1.24); ctx.stroke(); }
    ctx.setLineDash([]);
    // mouth / anus, labelled beside the animal
    const X = S * (legs ? 0.88 : bi ? 0.62 : 1.02), dot = (y, c, s, ly) => { ctx.fillStyle = c; ctx.strokeStyle = '#1b1206'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(0, y, 5, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); ctx.strokeStyle = c; ctx.beginPath(); ctx.moveTo(5, y); ctx.lineTo(X - 4, ly - 4); ctx.stroke(); s.forEach((q, k) => text(ctx, q, X, ly + k * 14, { size: 12, weight: 700, color: c })); };
    if (pick.gut === '1') { const y = bi ? (legs || seg || noto ? -S * 0.92 : S * 0.1) : 0; dot(y, '#ffce63', [L(T.mouth) + ' =', L(T.anus)], bi ? y : -S * 0.86); }
    if (pick.gut === '2') { const y1 = bi ? -S * 0.94 : -S * 0.14, y2 = bi ? S * 0.9 : S * 0.14; dot(y1, '#ffce63', [L(T.mouth)], bi ? y1 : -S * 0.8); dot(y2, '#ff9b5c', [L(T.anus)], bi ? y2 : S * 0.86); }
  }

  update();
});
