/* Gr11 Biodiversity of Plants — from water to dry land.
 * Add features one at a time (vascular tissue → seeds → flowers and fruit) and
 * move the plant to drier habitats. Without seeds, sperm must swim to the egg
 * through a film of water; without vascular tissue, water cannot be carried
 * up, so the plant stays small and needs damp places.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, text } = MLX;
  const G = {
    bryo: { n: { en: 'Bryophytes (mosses)', af: 'Briofiete (mosse)' }, h: { en: 'a few cm', af: '\'n paar cm' }, water: { en: 'absorbed over the surface', af: 'deur die oppervlak geabsorbeer' }, fert: { en: 'sperm swim through water', af: 'sperme swem deur water' } },
    pter: { n: { en: 'Pteridophytes (ferns)', af: 'Pteridofiete (varings)' }, h: { en: 'up to a few metres', af: 'tot \'n paar meter' }, water: { en: 'xylem and phloem', af: 'xileem en floëem' }, fert: { en: 'sperm swim through water', af: 'sperme swem deur water' } },
    gymn: { n: { en: 'Gymnosperms (conifers)', af: 'Gimnosperme (naaldbome)' }, h: { en: 'up to 100 m', af: 'tot 100 m' }, water: { en: 'xylem and phloem', af: 'xileem en floëem' }, fert: { en: 'wind carries pollen to the ovule (pollination); a pollen tube then delivers the sperm', af: 'wind dra stuifmeel na die saadknop (bestuiwing); \'n stuifmeelbuis lewer dan die sperme af' } },
    angi: { n: { en: 'Angiosperms (flowering plants)', af: 'Angiosperme (blomplante)' }, h: { en: 'up to 100 m', af: 'tot 100 m' }, water: { en: 'xylem and phloem', af: 'xileem en floëem' }, fert: { en: 'wind or animals carry pollen to the stigma (pollination); a pollen tube grows to the ovule', af: 'wind of diere dra stuifmeel na die stempel (bestuiwing); \'n stuifmeelbuis groei na die saadknop' } },
  };
  const HAB = [{ en: 'Swamp', af: 'Moeras' }, { en: 'Damp forest floor', af: 'Klam woudvloer' }, { en: 'Grassland', af: 'Grasveld' }, { en: 'Semi-desert', af: 'Halfwoestyn' }];
  const T = {
    aria: { en: 'A plant in its habitat, showing how it reproduces', af: '\'n Plant in sy habitat, wat wys hoe dit voortplant' },
    feat: { en: 'Features', af: 'Kenmerke' }, vasc: { en: 'Vascular tissue (xylem, phloem)', af: 'Vaatweefsel (xileem, floëem)' },
    seeds: { en: 'Seeds and pollen', af: 'Sade en stuifmeel' }, flowers: { en: 'Flowers and fruit', af: 'Blomme en vrugte' },
    hab: { en: 'Habitat', af: 'Habitat' }, res: { en: 'Your plant', af: 'Jou plant' }, group: { en: 'Group', af: 'Groep' },
    height: { en: 'Can grow', af: 'Kan groei' }, water: { en: 'Water transport', af: 'Watervervoer' }, fert: { en: 'How sperm reach the egg', af: 'Hoe sperme die eiersel bereik' },
    here: { en: 'In this habitat', af: 'In hierdie habitat' }, thrives: { en: 'grows and reproduces', af: 'groei en plant voort' },
    noRepro: { en: 'grows, cannot reproduce', af: 'groei, kan nie voortplant nie' }, dies: { en: 'dries out', af: 'droog uit' },
  };
  let vasc = false, seeds = false, flowers = false, hab = 0, t0 = 0;
  const group = () => !vasc ? 'bryo' : !seeds ? 'pter' : !flowers ? 'gymn' : 'angi';
  function verdict() {
    const g = group(), dry = hab;                  // 0 swamp … 3 semi-desert
    if (g === 'bryo' && dry >= 2) return 'dies';
    if ((g === 'bryo' || g === 'pter') && dry >= 2) return 'noRepro';
    if (g === 'pter' && dry === 3) return 'noRepro';
    return 'thrives';
  }

  const ui = MLX.layout(root, { height: (w) => Math.max(260, Math.min(340, Math.round(w * 0.42))), ariaLabel: T.aria, draw });
  const c1 = MLX.card(ui.side, T.feat);
  const cv = MLX.check(c1, { label: T.vasc, value: vasc, onChange: (v) => { vasc = v; if (!v) { seeds = flowers = false; cs.set(false); cf.set(false); } update(); } });
  const cs = MLX.check(c1, { label: T.seeds, value: seeds, onChange: (v) => { seeds = v; if (v) { vasc = true; cv.set(true); } else { flowers = false; cf.set(false); } update(); } });
  const cf = MLX.check(c1, { label: T.flowers, value: flowers, onChange: (v) => { flowers = v; if (v) { vasc = seeds = true; cv.set(true); cs.set(true); } update(); } });
  MLX.slider(c1, { label: T.hab, min: 0, max: 3, value: hab, fmt: (i) => L(HAB[i]), onInput: (i) => { hab = i; update(); } });
  const c2 = MLX.card(ui.side, T.res);
  const ro = MLX.readout(c2, [['group', T.group], ['height', T.height], ['water', T.water], ['fert', T.fert], ['here', T.here]]);

  function update() {
    const g = G[group()], v = verdict();
    ro.set('group', L(g.n)); ro.set('height', L(g.h)); ro.set('water', L(g.water)); ro.set('fert', L(g.fert));
    ro.set('here', L(T[v]), v === 'thrives' ? '#86efac' : v === 'noRepro' ? '#fde68a' : '#fca5a5');
    const gg = group();
    let c;
    if (v === 'dies') c = { en: 'Without vascular tissue, water is only absorbed over the surface, so mosses need constantly damp places and dry out here.', af: 'Sonder vaatweefsel word water net deur die oppervlak geabsorbeer, so mosse het voortdurend klam plekke nodig en droog hier uit.' };
    else if (v === 'noRepro') c = { en: 'Xylem lets the fern reach water deep in the soil, but its sperm still need a film of water to swim to the egg — it cannot reproduce here.', af: 'Xileem laat die varing water diep in die grond bereik, maar sy sperme het steeds \'n waterlagie nodig om na die eiersel te swem — dit kan nie hier voortplant nie.' };
    else if (gg === 'bryo' || gg === 'pter') c = { en: 'Water is everywhere, so sperm can swim to the egg: fertilisation works.', af: 'Daar is oral water, so sperme kan na die eiersel swem: bevrugting werk.' };
    else if (gg === 'gymn') c = { en: 'Pollen is carried by the wind, so no water is needed for fertilisation; seeds protect the embryo in dry places.', af: 'Stuifmeel word deur die wind gedra, so geen water is nodig vir bevrugting nie; sade beskerm die embrio op droë plekke.' };
    else c = { en: 'Flowers attract animals that carry pollen, and fruits help spread the seeds: angiosperms can live almost anywhere on land.', af: 'Blomme lok diere wat stuifmeel dra, en vrugte help om die sade te versprei: angiosperme kan byna oral op land leef.' };
    ui.setCaption(c);
    ui.cv.draw();
  }

  function draw(ctx, W, H) {
    const gy = H * 0.74, g = group(), v = verdict();
    // sky and ground, drier to the right of the slider
    const dryT = hab / 3;
    ctx.fillStyle = `rgb(${Math.round(12 + 30 * dryT)},${Math.round(24 + 10 * dryT)},${Math.round(44 - 10 * dryT)})`; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = `rgb(${Math.round(55 + 90 * dryT)},${Math.round(65 + 50 * dryT)},${Math.round(40 + 10 * dryT)})`; ctx.fillRect(0, gy, W, H - gy);
    if (hab === 0) { ctx.fillStyle = 'rgba(56,189,248,0.45)'; ctx.fillRect(0, gy - 6, W, 10); }
    if (hab === 1) { ctx.fillStyle = 'rgba(56,189,248,0.3)'; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.ellipse(W * (0.12 + k * 0.15), gy + 2, 26, 4, 0, 0, Math.PI * 2); ctx.fill(); } }
    if (hab === 3) { ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 1; for (let k = 0; k < 12; k++) { const x = W * k / 12; ctx.beginPath(); ctx.moveTo(x, gy + 4); ctx.lineTo(x + 14, gy + 16); ctx.lineTo(x + 6, gy + 30); ctx.stroke(); } }
    const cx = W * (W < 640 ? 0.3 : 0.42), wilt = v === 'dies';
    // the plant
    const A = MLX.art, G = wilt ? '#a5803a' : '#4f9f3f', stem = (tr, w, col) => A.tube(ctx, tr, w, col);
    const zoom = Math.min(1, W / 640, (gy - 8) / 206); ctx.save(); ctx.translate(cx, gy); ctx.scale(zoom, zoom); ctx.translate(-cx, -gy);
    if (g === 'bryo') {   // moss: short leafy shoots without roots, two with a spore capsule
      for (let k = 0; k < 17; k++) { const x = cx - 84 + k * 10.5, hgt = 20 + (k * 7 % 5) * 4, lean = wilt ? 7 : (k % 3 - 1) * 3; ctx.strokeStyle = A.dark(G, 0.3); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, gy + 2); ctx.lineTo(x + lean, gy - hgt); ctx.stroke(); for (let q = 0.12; q <= 1; q += 0.16) [-1, 1].forEach((s) => A.leaf(ctx, x + lean * q, gy - hgt * q, 11, 5, s > 0 ? -0.75 : Math.PI + 0.75, k % 2 ? G : A.dark(G, 0.12))); }
      [[-32, 62], [40, 70]].forEach(([dx, hh]) => { const x = cx + dx; ctx.strokeStyle = wilt ? '#78350f' : '#b5733a'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(x, gy - 24); ctx.quadraticCurveTo(x - 2, gy - hh + 8, x + 5, gy - hh); ctx.stroke(); ctx.save(); ctx.translate(x + 7, gy - hh - 5); ctx.rotate(0.35); ctx.scale(0.62, 1); A.ball(ctx, 0, 0, 9, '#c98a3c'); ctx.restore(); });
    } else if (g === 'pter') {   // fern: divided fronds from an underground stem, one still curled
      stem((q) => { q.beginPath(); q.moveTo(cx - 42, gy + 14); q.lineTo(cx + 36, gy + 12); }, 11, '#7a5433'); ctx.strokeStyle = '#a98258'; ctx.lineWidth = 1.4; for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.moveTo(cx - 36 + k * 9, gy + 16); ctx.lineTo(cx - 40 + k * 10, gy + 32); ctx.stroke(); }
      [-1.15, 1.1, -0.75, 0.7, -0.28, 0.26].forEach((lean, k) => { const len = 150 - Math.abs(lean) * 18, P = (t) => [cx + (k - 2.5) * 3 + Math.sin(lean) * len * t * (0.45 + 0.6 * t), gy - Math.cos(lean * 0.62) * len * t * (1.18 - 0.3 * t * Math.abs(lean))], col = k % 2 ? '#3f9243' : '#53a94c';
        for (let i = 4; i < 25; i++) { const t = i / 25, p = P(t), n = P(t + 0.03), a = Math.atan2(n[1] - p[1], n[0] - p[0]), ln = 30 * Math.sin(Math.PI * Math.min(1, (1 - t) * 0.86 + 0.06)) + 3; [-1, 1].forEach((s) => A.leaf(ctx, p[0], p[1], ln, Math.min(8, ln * 0.34), a + s * 1.15, col)); }
        ctx.strokeStyle = '#8a6b35'; ctx.lineWidth = 2.2; ctx.beginPath(); for (let t = 0; t <= 1; t += 0.05) ctx.lineTo(...P(t)); ctx.stroke(); });
      stem((q) => { q.beginPath(); q.moveTo(cx + 26, gy + 8); q.lineTo(cx + 34, gy - 34); for (let a = 0; a < 9; a += 0.3) q.lineTo(cx + 26 + (9 - a) * Math.cos(a), gy - 36 - (9 - a) * Math.sin(a)); }, 4, '#7fae4c');
    } else if (g === 'gymn') {   // conifer: needle branches in tiers and hanging cones
      ctx.fillStyle = A.cyl(ctx, cx - 9, cx + 9, '#6d4727', true); ctx.beginPath(); ctx.moveTo(cx - 9, gy); ctx.lineTo(cx - 3, gy - 180); ctx.lineTo(cx + 3, gy - 180); ctx.lineTo(cx + 9, gy); ctx.fill();
      for (let k = 0; k < 9; k++) { const y = gy - 38 - k * 19, w2 = 84 - k * 8.4; [-1, 1].forEach((s) => { for (let i = 0; i < 26; i++) { const t = i / 25, x = cx + s * w2 * t, yy = y - 12 + 22 * t * t; ctx.strokeStyle = ['#1f5e36', '#2c7a45', '#3f945a'][(i + k) % 3]; ctx.lineWidth = 1.7; [1.25, 0.7, -0.5].forEach((q) => { ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + s * Math.cos(q) * 13, yy + Math.sin(q) * 13); ctx.stroke(); }); } }); }
      for (let i = 0; i < 12; i++) { ctx.strokeStyle = '#3f945a'; ctx.beginPath(); ctx.moveTo(cx, gy - 200 + i * 3); ctx.lineTo(cx + (i % 2 ? 1 : -1) * (3 + i), gy - 196 + i * 4); ctx.stroke(); }
      [[-44, -36], [36, -58], [-26, -96]].forEach(([dx, dy]) => { const x = cx + dx, y = gy + dy; for (let r = 5; r >= 0; r--) { const w = 8.5 * Math.sin(Math.PI * (r + 1.2) / 7.4); for (let q = -1; q <= 1; q++) { ctx.fillStyle = A.mix('#9a6334', '#5f3a1c', (r % 2) * 0.4 + 0.1 * (q + 1)); ctx.beginPath(); ctx.ellipse(x + q * w * 0.62, y + 21 - r * 4, w * 0.5, 4, 0, 0, Math.PI * 2); ctx.fill(); } } });
    } else {   // flowering plant with a flower, a fruit and roots
      ctx.strokeStyle = '#c4a779'; ctx.lineWidth = 2; [-26, -12, 0, 13, 28].forEach((dx) => { ctx.beginPath(); ctx.moveTo(cx, gy); ctx.quadraticCurveTo(cx + dx * 0.4, gy + 16, cx + dx, gy + 36); ctx.stroke(); });
      stem((q) => { q.beginPath(); q.moveTo(cx, gy + 2); q.quadraticCurveTo(cx - 5, gy - 70, cx, gy - 138); }, 6, '#4b9446'); stem((q) => { q.beginPath(); q.moveTo(cx - 3, gy - 66); q.quadraticCurveTo(cx + 16, gy - 74, cx + 34, gy - 92); }, 4, '#4b9446');
      [[-24, 60, 1, 0.35], [-40, 64, -1, 0.3], [-62, 54, -1, 0.5], [-92, 46, 1, 0.45], [-104, 42, -1, 0.55]].forEach(([dy, ln, s, a]) => A.leaf(ctx, cx - 3, gy + dy, ln, ln * 0.42, s > 0 ? -a : Math.PI + a, '#4ba346'));
      for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + 0.3; ctx.save(); ctx.translate(cx, gy - 146); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(3, 0); ctx.bezierCurveTo(12, -15, 30, -13, 31, 0); ctx.bezierCurveTo(30, 13, 12, 15, 3, 0); const p = ctx.createLinearGradient(3, 0, 31, 0); p.addColorStop(0, '#c23a7e'); p.addColorStop(1, '#f7a3cb'); ctx.fillStyle = p; ctx.fill(); ctx.strokeStyle = '#96265d'; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }
      A.ball(ctx, cx, gy - 146, 8.5, '#f2c12e'); A.ball(ctx, cx + 37, gy - 94, 11, '#d83a31'); ctx.strokeStyle = '#3f7a35'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx + 34, gy - 104); ctx.lineTo(cx + 40, gy - 108); ctx.stroke();
    }
    ctx.restore();
    // fertilisation, animated on the right
    const fx0 = W * 0.62, fx1 = W * 0.92, fy = gy - 24;
    text(ctx, seeds ? { en: 'Pollination, then fertilisation', af: 'Bestuiwing, dan bevrugting' } : { en: 'Fertilisation', af: 'Bevrugting' }, fx0, 26, { within: W, size: 12, weight: 700, color: 'rgba(226,232,240,0.6)' });
    ctx.fillStyle = '#fca5a5'; ctx.beginPath(); ctx.arc(fx1, fy, 12, 0, Math.PI * 2); ctx.fill();
    text(ctx, seeds ? { en: 'ovule (egg inside)', af: 'saadknop (eiersel binne)' } : { en: 'egg', af: 'eiersel' }, fx1, fy + 28, { within: W, size: 11, align: 'center', color: '#fecaca' });
    const p = (t0 * 0.35) % 1;
    if (g === 'bryo' || g === 'pter') {
      const wetOk = hab <= 1;
      ctx.fillStyle = wetOk ? 'rgba(56,189,248,0.45)' : 'rgba(56,189,248,0.12)';
      ctx.fillRect(fx0, fy + 8, (fx1 - fx0) * (wetOk ? 1 : 0.3), 6);
      for (let k = 0; k < 5; k++) {
        const prog = wetOk ? (p + k * 0.15) % 1 : Math.min(0.28, (p + k * 0.05) % 0.3);
        const x = fx0 + prog * (fx1 - fx0 - 12), y = fy + 4 + Math.sin(t0 * 8 + k) * 3;
        ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.moveTo(x - 3, y); ctx.quadraticCurveTo(x - 8, y + Math.sin(t0 * 14 + k) * 4, x - 12, y); ctx.stroke();
      }
      text(ctx, wetOk ? { en: 'sperm swim through water', af: 'sperme swem deur water' } : { en: 'too dry: sperm cannot reach the egg', af: 'te droog: sperme kan nie die eiersel bereik nie' }, fx0, fy + 50, { within: W, size: 11, color: wetOk ? '#bae6fd' : '#fca5a5' });
    } else {
      const bee = g === 'angi';
      for (let k = 0; k < 6; k++) {
        const prog = (p + k * 0.17) % 1, x = fx0 + prog * (fx1 - fx0 - 12), y = fy - 50 + Math.sin(prog * Math.PI) * -20 + k * 6;
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(x, y + 40 * prog, 2.5, 0, Math.PI * 2); ctx.fill();
      }
      if (bee) { const x = fx0 + p * (fx1 - fx0 - 20), y = fy - 40 + Math.sin(t0 * 6) * 6; ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.ellipse(x, y, 8, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#111'; ctx.fillRect(x - 2, y - 5, 2, 10); ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.ellipse(x - 2, y - 7, 5, 3, -0.5, 0, Math.PI * 2); ctx.fill(); }
      text(ctx, bee ? { en: 'pollen carried by insects and wind', af: 'stuifmeel deur insekte en wind gedra' } : { en: 'pollen carried by the wind', af: 'stuifmeel deur die wind gedra' }, fx0, fy + 50, { within: W, size: 11, color: '#fde68a' });
    }
    text(ctx, L(HAB[hab]), 14, H - 12, { size: 12, weight: 700, color: 'rgba(226,232,240,0.75)' });
  }

  update();
  MLX.loop(ui.stage, (dt) => { t0 += dt; ui.cv.draw(); }).start();
});
