/* Gr10 Mitosis and Gr12 Meiosis — one cell (2n = 4: a long and a short pair; red from the mother, blue from the
 * father) divides while the learner scrubs or plays through the phases.
 *  data-mode="mitosis" (default): interphase (DNA copied, so every chromosome becomes two sister chromatids),
 *    prophase, metaphase (chromosomes on the equator), anaphase (sister chromatids pulled to the poles),
 *    telophase (two nuclei), cytokinesis (two identical diploid cells). Animal cells pinch in (cleavage furrow,
 *    centrioles); plant cells build a cell plate inside the cell wall (no centrioles).
 *  data-mode="meiosis": interphase, prophase I (homologous chromosomes pair up; crossing over swaps the tips of
 *    two non-sister chromatids), metaphase I (pairs on the equator, each pair facing the poles at random:
 *    independent assortment), anaphase I (homologues separate), telophase I (two haploid cells, chromosomes
 *    still double), then meiosis II in each cell like mitosis, ending in four haploid cells that all differ.
 *  The strip at the bottom graphs the amount of DNA in each cell (one set of unreplicated chromosomes = 1).
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, text } = MLX;
  const MEI = root.dataset.mode === 'meiosis';
  const T = {
    aria: { en: MEI ? 'A diploid cell going through meiosis' : 'A cell going through the cell cycle and mitosis', af: MEI ? '’n Diploïede sel wat deur meiose gaan' : '’n Sel wat deur die selsiklus en mitose gaan' },
    phase: { en: 'Phase', af: 'Fase' }, stage: { en: 'Stage', af: 'Stadium' },
    play: { en: 'Play', af: 'Speel' }, pause: { en: 'Pause', af: 'Pouse' }, back: { en: '‹ Back', af: '‹ Terug' }, next: { en: 'Next ›', af: 'Volgende ›' },
    cell: { en: 'Cell', af: 'Sel' }, animal: { en: 'Animal', af: 'Dier' }, plant: { en: 'Plant', af: 'Plant' },
    cross: { en: 'Crossing over', af: 'Oorkruising' }, shuffle: { en: 'New line-up', af: 'Nuwe rangskikking' },
    cells: { en: 'Cells', af: 'Selle' }, chrom: { en: 'Chromosomes per cell', af: 'Chromosome per sel' }, chrd: { en: 'Chromatids per chromosome', af: 'Chromatiede per chromosoom' },
    dna: { en: 'DNA per cell', af: 'DNS per sel' }, dnaAx: { en: 'DNA per cell', af: 'DNS per sel' },
    equator: { en: 'equator', af: 'ewenaar' }, pole: { en: 'pole', af: 'pool' }, spindle: { en: 'spindle fibres', af: 'spoeldrade' },
    nm: { en: 'nuclear membrane', af: 'kernmembraan' }, plate: { en: 'cell plate', af: 'selplaat' }, furrow: { en: 'cleavage furrow', af: 'insnoering' },
    wall: { en: 'cell wall', af: 'selwand' }, centriole: { en: 'centrioles', af: 'sentriole' }, chiasma: { en: 'chiasma', af: 'chiasma' },
    key: { en: 'red: from the mother · blue: from the father', af: 'rooi: van die ma · blou: van die pa' },
  };
  const PH = MEI ? [
    ['inter', { en: 'Interphase', af: 'Interfase' }, { en: 'The DNA is copied, so each chromosome is now two identical sister chromatids. It is still uncoiled chromatin, not yet visible as separate chromosomes.', af: 'Die DNS word gekopieer, dus bestaan elke chromosoom nou uit twee identiese susterchromatiede. Dit is nog ontrolde chromatien, nog nie sigbaar as aparte chromosome nie.' }],
    ['pro', { en: 'Prophase I', af: 'Profase I' }, { en: 'Chromosomes condense and homologous chromosomes pair up (synapsis). Non-sister chromatids exchange segments at a chiasma: crossing over creates new combinations of alleles.', af: 'Chromosome kondenseer en homoloë chromosome pas saam (sinapsis). Nie-susterchromatiede ruil segmente uit by ’n chiasma: oorkruising skep nuwe allelkombinasies.' }],
    ['meta', { en: 'Metaphase I', af: 'Metafase I' }, { en: 'Homologous pairs line up on the equator. Each pair faces the poles independently of the others (independent assortment).', af: 'Homoloë pare rangskik op die ewenaar. Elke paar is onafhanklik van die ander na die pole gerig (onafhanklike assortering).' }],
    ['ana', { en: 'Anaphase I', af: 'Anafase I' }, { en: 'Homologous chromosomes separate and move to opposite poles. Each chromosome still has two chromatids.', af: 'Homoloë chromosome skei en beweeg na teenoorgestelde pole. Elke chromosoom het steeds twee chromatiede.' }],
    ['telo', { en: 'Telophase I', af: 'Telofase I' }, { en: 'Two haploid cells form, each with one chromosome from every pair (half the chromosome number).', af: 'Twee haploïede selle vorm, elkeen met een chromosoom van elke paar (die helfte van die chromosoomgetal).' }],
    ['pro', { en: 'Prophase II', af: 'Profase II' }, { en: 'In each haploid cell the nuclear membrane breaks down again and a new spindle forms. There is no pairing and no crossing over.', af: 'In elke haploïede sel breek die kernmembraan weer af en ’n nuwe spoel vorm. Daar is geen paring en geen oorkruising nie.' }],
    ['meta', { en: 'Metaphase II', af: 'Metafase II' }, { en: 'Chromosomes line up singly on the equator of each cell, as in mitosis.', af: 'Chromosome rangskik enkel op die ewenaar van elke sel, soos in mitose.' }],
    ['ana', { en: 'Anaphase II', af: 'Anafase II' }, { en: 'Sister chromatids separate and move to opposite poles of each cell.', af: 'Susterchromatiede skei en beweeg na teenoorgestelde pole van elke sel.' }],
    ['telo', { en: 'Telophase II', af: 'Telofase II' }, { en: 'Four haploid cells form. Because of crossing over and independent assortment, no two are genetically the same.', af: 'Vier haploïede selle vorm. As gevolg van oorkruising en onafhanklike assortering is geen twee geneties dieselfde nie.' }],
  ] : [
    ['inter', { en: 'Interphase', af: 'Interfase' }, { en: 'The cell grows and copies its DNA, preparing to divide. Each chromosome becomes two identical sister chromatids, still uncoiled as chromatin.', af: 'Die sel groei en kopieer sy DNS, en berei voor om te deel. Elke chromosoom word twee identiese susterchromatiedes, nog ontrol as chromatien.' }],
    ['pro', { en: 'Prophase', af: 'Profase' }, { en: 'Chromosomes condense and become visible; the nuclear membrane starts to break down and the spindle forms.', af: 'Chromosome kondenseer en word sigbaar; die kernmembraan begin afbreek en die spoel vorm.' }],
    ['meta', { en: 'Metaphase', af: 'Metafase' }, { en: 'Chromosomes line up along the equator of the cell, each attached to spindle fibres at its centromere.', af: 'Chromosome lyn op langs die ewenaar van die sel, elkeen by sy sentromeer aan spoeldrade geheg.' }],
    ['ana', { en: 'Anaphase', af: 'Anafase' }, { en: 'Sister chromatids separate and move to opposite poles. Each chromatid is now a chromosome of its own.', af: 'Susterchromatiedes skei en beweeg na teenoorgestelde pole. Elke chromatied is nou ’n chromosoom op sy eie.' }],
    ['telo', { en: 'Telophase', af: 'Telofase' }, { en: 'A new nuclear membrane forms around each set of chromosomes, and the chromosomes uncoil again.', af: '’n Nuwe kernmembraan vorm rondom elke stel chromosome, en die chromosome ontrol weer.' }],
    ['cyto', { en: 'Cytokinesis', af: 'Sitokinese' }, { en: 'The cytoplasm divides, forming two identical daughter cells, each with the same chromosomes as the parent cell.', af: 'Die sitoplasma verdeel, wat twee identiese dogterselle vorm, elkeen met dieselfde chromosome as die ouersel.' }],
  ];
  const N = PH.length, RED = '#e5484d', BLUE = '#3b82f6';
  const S = { u: 0, play: false, plant: false, cross: true, flip: [false, false] };

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 400 : Math.max(380, Math.min(460, Math.round(w * 0.56))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.phase, unit: '' });
  prim.el.querySelector('.mlx-primary-val').style.fontSize = '26px';
  const ro = MLX.readout(prim.el, [['c', T.cells], ['n', T.chrom], ['t', T.chrd], ['d', T.dna]]);
  const c1 = MLX.card(ui.side, null);
  const sl = MLX.slider(c1, { label: T.stage, min: 0, max: N * 100 - 1, value: 0, fmt: (v) => L(PH[Math.min(N - 1, Math.floor(v / 100))][1]), ends: false, onInput: (v) => { S.u = v / 100; S.play = false; playB.textContent = L(T.play); update(); } });
  const bRow = MLX.h('div', { class: 'mlx-btns' }); c1.appendChild(bRow);
  MLX.button(bRow, T.back, () => jump(-1));
  const playB = MLX.button(bRow, T.play, () => { if (S.u >= N - 0.01) S.u = 0; S.play = !S.play; playB.textContent = L(S.play ? T.pause : T.play); if (S.play) anim.start(); }, 'primary');
  MLX.button(bRow, T.next, () => jump(1));
  const c2 = MLX.card(ui.side, null);
  if (MEI) {
    MLX.check(c2, { label: T.cross, value: S.cross, onChange: (v) => { S.cross = v; update(); } });
    const r2 = MLX.h('div', { class: 'mlx-btns' }); c2.appendChild(r2);
    MLX.button(r2, T.shuffle, () => { S.flip = [Math.random() < 0.5, Math.random() < 0.5]; update(); });
  } else {
    MLX.seg(c2, { label: T.cell, options: [[false, T.animal], [true, T.plant]], value: false, onChange: (v) => { S.plant = v; update(); } });
  }
  function jump(d) { const i = Math.floor(S.u + 1e-6); S.u = Math.max(0, Math.min(N - 1, i + d)) + (d > 0 || i > 0 ? 0.5 : 0); S.u = Math.min(S.u, N - 0.01); S.play = false; playB.textContent = L(T.play); update(); }

  const anim = MLX.loop(ui.cv.el, (dt) => {
    if (!S.play) { anim.stop(); return; }
    S.u += dt * (MLX.reducedMotion ? 1.2 : 0.22);
    if (S.u >= N - 0.01) { S.u = N - 0.01; S.play = false; playB.textContent = L(T.play); }
    update();
  });

  // DNA per cell (1 = one set of unreplicated chromosomes, so 2n before copying = 2)
  const ease = (x) => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
  function dnaAt(u) {
    const i = Math.floor(u), p = u - i, rep = 2 + 2 * ease((Math.min(u, 1) - 0.3) / 0.4);
    if (u < 1) return rep;
    if (!MEI) return i < 5 ? 4 : (p < 0.5 ? 4 : 2);
    if (i < 4 || (i === 4 && p < 0.55)) return 4;
    if (i < 8 || (i === 8 && p < 0.55)) return 2;
    return 1;
  }
  function counts() {
    const i = Math.min(N - 1, Math.floor(S.u)), p = S.u - i;
    if (!MEI) {
      const split = i === 5 && p >= 0.5, sep = i >= 3 && !split;
      return { cells: split ? 2 : 1, chrom: sep ? 8 : 4, chrd: i === 0 ? (S.u < 0.5 ? 1 : 2) : (i >= 3 ? 1 : 2) };
    }
    const cellsN = (i === 8 && p >= 0.55) ? 4 : (i > 4 || (i === 4 && p >= 0.55)) ? 2 : 1;
    if (i < 5) return { cells: cellsN, chrom: cellsN === 2 ? 2 : 4, chrd: i === 0 && S.u < 0.5 ? 1 : 2 };
    if (i < 7) return { cells: 2, chrom: 2, chrd: 2 };
    return { cells: cellsN, chrom: cellsN === 4 ? 2 : 4, chrd: 1 };
  }

  function update() {
    const i = Math.min(N - 1, Math.floor(S.u)), ph = PH[i], k = counts();
    sl.set(Math.round(S.u * 100));
    prim.set(L(ph[1]));
    ro.set('c', String(k.cells));
    const ploidy = MEI ? (k.chrom === 4 && i < 4 ? ' (2n)' : k.chrom === 2 ? ' (n)' : '') : ' (2n)';
    ro.set('n', k.chrom + (MEI ? ploidy : (k.chrom === 8 ? '' : ploidy)));
    ro.set('t', String(k.chrd));
    ro.set('d', String(Math.round(dnaAt(S.u) * 10) / 10).replace('.', MLX.af ? ',' : '.'));
    ui.setCaption(ph[2]);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + L(ph[1]) + ': ' + L(ph[2]));
    ui.cv.draw();
  }
  MLX.onTheme(() => ui.cv.draw());

  // ── chromosomes ──
  // a chromatid: { len (1 long, 0.6 short), col, tip (colour of a crossed-over tip, or null) }
  function chromosomes() {
    const cx = MEI && S.cross;
    return [
      { pair: 0, chr: [{ len: 1, col: RED, tip: null }, { len: 1, col: RED, tip: cx ? BLUE : null }] },
      { pair: 0, chr: [{ len: 1, col: BLUE, tip: cx ? RED : null }, { len: 1, col: BLUE, tip: null }] },
      { pair: 1, chr: [{ len: 0.6, col: RED, tip: null }, { len: 0.6, col: RED, tip: cx ? BLUE : null }] },
      { pair: 1, chr: [{ len: 0.6, col: BLUE, tip: cx ? RED : null }, { len: 0.6, col: BLUE, tip: null }] },
    ];
  }
  // "items" line up on the equator; each has two halves that go to opposite poles. A half is a list of chromatids.
  function mitosisItems(list) { return list.map(c => ({ halves: [[c.chr[0]], [c.chr[1]]] })); }
  function bivalents(list, showTips) {
    const out = [];
    [0, 1].forEach(pr => {
      const pair = list.filter(c => c.pair === pr).map(c => showTips ? c.chr : c.chr.map(t => ({ ...t, tip: null })));
      out.push({ halves: S.flip[pr] ? [pair[1], pair[0]] : [pair[0], pair[1]], chiasma: showTips && S.cross });
    });
    return out;
  }

  let c, ctx, unit, cw;
  function chromatid(t, x, y, alpha) {
    const hgt = t.len * unit, top = y - hgt / 2;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = t.col; MLX.roundRect(ctx, x - cw / 2, top, cw, hgt, cw / 2); ctx.fill();
    if (t.tip) { ctx.save(); ctx.beginPath(); MLX.roundRect(ctx, x - cw / 2, top, cw, hgt, cw / 2); ctx.clip(); ctx.fillStyle = t.tip; ctx.fillRect(x - cw / 2, top, cw, hgt * 0.32); ctx.restore(); }
    ctx.globalAlpha = 1;
  }
  // a half drawn upright at (x, y): its chromatids side by side, joined at the centromere
  function half(h, x, y, alpha) {
    const n = h.length, w0 = x - (n - 1) * cw * 0.52;
    h.forEach((t, j) => chromatid(t, w0 + j * cw * 1.04, y, alpha));
    if (alpha > 0.05) { ctx.globalAlpha = alpha; ctx.fillStyle = c.light ? '#2b2f36' : '#f2f5f9'; ctx.beginPath(); ctx.arc(x, y, Math.max(2.2, cw * 0.42), 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1; }
  }
  // uncoiled chromatin inside a nucleus: thin wavy threads spread through it (doubled after the DNA is copied)
  function chromatin(x, y, r, cols, alpha, doubled) {
    if (alpha < 0.03) return;
    ctx.globalAlpha = alpha * 0.8; ctx.lineWidth = 1.4; ctx.lineCap = 'round';
    cols.forEach((col, k) => {
      for (let t = 0; t < 2; t++) {
        const q = k * 2 + t, ang = q * 2.399, rad = r * (0.25 + 0.45 * ((q * 0.618) % 1));
        const sx = x + Math.cos(ang) * rad * 0.8, sy = y + Math.sin(ang) * rad * 0.8, dir = ang + 1.9, len = r * 0.7;
        for (let d = 0; d < (doubled ? 2 : 1); d++) {
          ctx.strokeStyle = col; ctx.beginPath();
          for (let s = 0; s <= 20; s++) {
            const f = s / 20 - 0.5, w = Math.sin(s * 1.1 + q) * r * 0.07;
            const px = sx + Math.cos(dir) * f * len - Math.sin(dir) * w + (d ? 2.2 : 0), py = sy + Math.sin(dir) * f * len + Math.cos(dir) * w + (d ? 2.2 : 0);
            const dx = px - x, dy = py - y, m = Math.hypot(dx, dy), lim = r * 0.92, k2 = m > lim ? lim / m : 1;
            s ? ctx.lineTo(x + dx * k2, y + dy * k2) : ctx.moveTo(x + dx * k2, y + dy * k2);
          }
          ctx.stroke();
        }
      }
    });
    ctx.globalAlpha = 1; ctx.lineCap = 'butt';
  }
  function nucleus(x, y, r, alpha, dashed) {
    if (alpha < 0.03) return;
    ctx.globalAlpha = alpha; ctx.strokeStyle = c.lineHard; ctx.lineWidth = 1.6; if (dashed) ctx.setLineDash([5, 4]);
    ctx.fillStyle = c.light ? 'rgba(120,90,200,0.07)' : 'rgba(160,130,255,0.08)';
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  }

  // One cell dividing along its spindle axis. Coordinates: a along the spindle, b across it.
  // cell: {x, y, r, vert, items, step ('inter'|'pro'|'meta'|'ana'|'telo'|'cyto'), p, cond (0 chromatin … 1 condensed),
  //   split (0 one cell … 1 two cells), nuc (nuclear membrane 0…1), poleNuc, pairing (0…1, meiosis I prophase), cols}
  function divide(cl) {
    const { x, y, r } = cl, fill = c.light ? 'rgba(53,166,240,0.08)' : 'rgba(53,166,240,0.07)';
    ctx.save(); ctx.translate(x, y); if (cl.vert) ctx.rotate(Math.PI / 2);
    const s = cl.split, d = s * 0.74 * r, rr = r * (1 - 0.3 * s);
    // membrane / wall
    ctx.lineWidth = 2; ctx.strokeStyle = c.lineHard; ctx.fillStyle = fill;
    if (S.plant && !MEI) {
      const w = r * 1.95, hh = r * 1.6;
      ctx.beginPath(); MLX.roundRect(ctx, -w / 2, -hh / 2, w, hh, 10); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = c.light ? '#3f8f4e' : '#5fbf6f'; ctx.stroke();
      if (s > 0) { ctx.strokeStyle = c.light ? '#3f8f4e' : '#5fbf6f'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -hh / 2 * Math.min(1, s)); ctx.lineTo(0, hh / 2 * Math.min(1, s)); ctx.stroke(); }
    } else if (s <= 0.001) {
      ctx.beginPath(); ctx.ellipse(0, 0, r * (1 + 0.12 * (cl.stretch || 0)), r * (1 - 0.06 * (cl.stretch || 0)), 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else {
      [-1, 1].forEach(sg => { ctx.beginPath(); ctx.arc(sg * d, 0, rr, 0, Math.PI * 2); ctx.fill(); });
      const a = d < rr ? Math.acos(Math.min(1, d / rr)) : 0;
      ctx.beginPath(); ctx.arc(d, 0, rr, -(Math.PI - a), Math.PI - a); ctx.stroke();
      ctx.beginPath(); ctx.arc(-d, 0, rr, a, 2 * Math.PI - a); ctx.stroke();
    }
    const pole = Math.max(0.56 * r, d), condA = ease(cl.cond);
    // nucleus and chromatin (interphase / early prophase)
    nucleus(0, 0, r * 0.5, cl.nuc, cl.step === 'pro');
    if (cl.step === 'inter' || cl.step === 'pro') chromatin(0, 0, r * 0.45, cl.cols, 1 - condA, cl.dbl);
    // centrioles and spindle
    const animal = !(S.plant && !MEI), spA = cl.spindle || 0;
    if (animal && spA > 0) {
      ctx.fillStyle = c.warn; ctx.globalAlpha = Math.min(1, spA * 2);
      [-1, 1].forEach(sg => { const px = sg * r * 0.86; ctx.fillRect(px - 5, -2, 10, 4); ctx.fillRect(px - 2, -5, 4, 10); });
      ctx.globalAlpha = 1;
    }
    const n = cl.items.length, maxLen = Math.max(...cl.items.map(it => it.halves[0][0].len)) * unit;
    const gap = Math.min((r * 1.6) / Math.max(1, n), Math.max(r * 0.42, maxLen * 1.25)), slot = (k) => (k - (n - 1) / 2) * gap;
    const pos = [];
    cl.items.forEach((it, k) => {
      const sc = SCAT[k % SCAT.length];
      let a0 = 0, b0 = slot(k), sepA = 0;
      if (cl.step === 'pro') { const q = ease(cl.p); a0 = sc[0] * r * (1 - 0.0 * q); b0 = sc[1] * r; }
      if (cl.step === 'meta') { const q = ease(cl.p * 1.6); a0 = sc[0] * r * (1 - q); b0 = sc[1] * r * (1 - q) + slot(k) * q; }
      if (cl.step === 'ana') { sepA = ease(cl.p) * pole; b0 = slot(k) * (1 - 0.35 * ease(cl.p)); }
      if (cl.step === 'telo' || cl.step === 'cyto') { sepA = pole; b0 = slot(k) * 0.8; }
      const pairGap = cl.pairing != null ? (1 - ease(cl.pairing)) * r * 0.2 : 0;
      pos.push({ it, a0, b0, sepA, pairGap });
    });
    if (spA > 0 && (cl.step === 'meta' || cl.step === 'ana' || cl.step === 'pro')) {
      ctx.strokeStyle = c.text3; ctx.lineWidth = 1; ctx.globalAlpha = spA * 0.9;
      pos.forEach(P => [-1, 1].forEach((sg, hi) => {
        const ha = P.a0 + sg * (P.sepA + halfOff(P.it, hi));
        ctx.beginPath(); ctx.moveTo(sg * r * 0.86, 0); ctx.lineTo(ha, P.b0); ctx.stroke();
      }));
      ctx.globalAlpha = 1;
    }
    // chromosomes
    pos.forEach(P => {
      [0, 1].forEach(hi => {
        const sg = hi ? 1 : -1, ha = P.a0 + sg * (P.sepA + halfOff(P.it, hi) + P.pairGap);
        ctx.save(); ctx.translate(ha, P.b0); half(P.it.halves[hi], 0, 0, condA); ctx.restore();
      });
      if (P.it.chiasma && cl.step === 'pro' && cl.p > 0.55 && condA > 0.6) {
        ctx.strokeStyle = c.ink; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(P.a0, P.b0 - P.it.halves[0][0].len * unit * 0.32, cw * 1.4, 0, Math.PI * 2); ctx.stroke();
      }
    });
    // nuclei forming at the poles
    if (cl.poleNuc > 0) [-1, 1].forEach(sg => { nucleus(sg * pole, 0, r * 0.4, cl.poleNuc, false); chromatin(sg * pole, 0, r * 0.34, cl.cols, cl.poleNuc * (1 - condA), false); });
    ctx.restore();
    return { pole, d };
  }
  function halfOff(it, hi) { const h = it.halves[hi]; return (h.length * cw * 0.52) + cw * 0.08; }
  const SCAT = [[-0.18, -0.22], [0.2, -0.05], [-0.1, 0.22], [0.16, 0.26]];

  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    const small = W < 640, gH = 74, top = small ? 24 : 26, areaH = H - gH - top - 8;
    const i = Math.min(N - 1, Math.floor(S.u)), p = S.u - i, step = PH[i][0];
    const R = MEI ? Math.min(W * (small ? 0.26 : 0.2), areaH * 0.36) : Math.min(W * (small ? 0.3 : 0.22), areaH * 0.42);
    unit = R * (MEI ? 0.36 : 0.24); cw = Math.max(4.5, R * (MEI ? 0.085 : 0.065));
    const CX = W / 2, CY = top + areaH / 2;
    const list = chromosomes(), cols = [RED, BLUE, RED, BLUE];
    text(ctx, L(T.key), 12, 16, { size: 11, color: c.text3 });

    if (!MEI) {
      const st = { inter: 0, pro: 1, meta: 2, ana: 3, telo: 4, cyto: 5 }[step];
      const cond = st === 0 ? 0 : st === 1 ? p : st <= 3 ? 1 : st === 4 ? 1 - 0.6 * p : 0.4 * (1 - p);
      const split = st === 4 ? 0.25 * ease(p) : st === 5 ? 0.25 + 0.75 * ease(p) : 0;
      const spindle = st === 1 ? ease(p) : st === 2 || st === 3 ? 1 : st === 4 ? 1 - p : 0;
      divide({ x: CX, y: CY, r: R, vert: false, items: mitosisItems(list), step, p, cond, split, spindle,
        nuc: st === 0 ? 1 : st === 1 ? 1 - ease(p) : 0, poleNuc: st === 4 ? ease(p) : st === 5 ? 1 : 0,
        stretch: st === 3 ? ease(p) : st >= 4 ? 1 : 0, cols, dbl: S.u > 0.55 });
      labels(step, p, CX, CY, R, W);
    } else {
      // meiosis I on the whole cell, then meiosis II in each daughter
      if (i <= 4) {
        const cond = i === 0 ? 0 : i === 1 ? p : i <= 3 ? 1 : 1 - 0.3 * p;
        const items = bivalents(list, i >= 1 && (i > 1 || p > 0.55));
        divide({ x: CX, y: CY, r: R, vert: false, items, step: i === 4 ? 'telo' : step, p, cond, split: i === 4 ? ease(p) : 0,
          spindle: i === 1 ? ease(p) : i === 2 || i === 3 ? 1 : i === 4 ? 1 - p : 0, nuc: i === 0 ? 1 : i === 1 ? 1 - ease(p) : 0,
          poleNuc: i === 4 ? 0.5 * ease(p) : 0, pairing: i === 1 ? Math.min(1, p * 1.8) : null, stretch: i === 3 ? ease(p) : i === 4 ? 1 : 0, cols, dbl: S.u > 0.55 });
        labels(step, p, CX, CY, R, W);
      } else {
        const items1 = bivalents(list, true), dI = 0.74 * R, r2 = R * 0.7;
        [0, 1].forEach(side => {
          const group = items1.map(it => it.halves[side]);       // doubled chromosomes that went to this pole
          const items = group.map(h => ({ halves: [[h[0]], [h[1]]] }));
          const j = i - 5, st = ['pro', 'meta', 'ana', 'telo'][j];
          const cond = j === 0 ? 0.7 + 0.3 * p : j <= 2 ? 1 : 1 - 0.3 * p; // stay visible at the end, so the four cells can be compared
          divide({ x: CX + (side ? 1 : -1) * dI * 1.12, y: CY, r: r2, vert: true, items, step: st, p, cond, split: j === 3 ? ease(p) : 0,
            spindle: j === 0 ? ease(p) : j === 1 || j === 2 ? 1 : 1 - p, nuc: j === 0 ? 0.5 * (1 - ease(p)) : 0, poleNuc: j === 3 ? ease(p) : 0,
            stretch: j === 2 ? ease(p) : j === 3 ? 1 : 0, cols: group.map(h => h[0].col), dbl: false });
        });
        if (step === 'meta') { ctx.strokeStyle = c.text3; ctx.setLineDash([4, 4]); ctx.lineWidth = 1; [-1, 1].forEach(sg => { const x = CX + sg * dI * 1.12; ctx.beginPath(); ctx.moveTo(x - r2 * 0.9, CY); ctx.lineTo(x + r2 * 0.9, CY); ctx.stroke(); }); ctx.setLineDash([]); text(ctx, L(T.equator), CX, CY + 4, { size: 11, align: 'center', color: c.text2 }); }
      }
    }
    graph(W, H - gH, gH);
  }

  function labels(step, p, CX, CY, R, W) {
    const lab = (s, x, y, al) => text(ctx, s, x, y, { size: 11, align: al || 'center', color: c.text2 });
    if (step === 'meta') {
      ctx.strokeStyle = c.text3; ctx.setLineDash([4, 4]); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(CX, CY - R * 0.95); ctx.lineTo(CX, CY + R * 0.95); ctx.stroke(); ctx.setLineDash([]);
      lab(L(T.equator), CX, CY - R - 6); lab(L(T.spindle), CX + R * 0.55, CY + R + 16);
    }
    if (step === 'ana') { lab(L(T.pole), CX - R * 0.86, CY - 14); lab(L(T.pole), CX + R * 0.86, CY - 14); }
    if ((step === 'inter' || step === 'pro') && !(S.plant && !MEI)) lab(L(T.nm), CX, CY + R * 0.5 + 16);
    if (S.plant && !MEI) { if (step === 'cyto' || (step === 'telo' && p > 0.3)) lab(L(T.plate), CX, CY + R * 0.8 + 16); else lab(L(T.wall), CX, CY + R * 0.8 + 16); }
    else if (step === 'cyto' || (step === 'telo' && MEI && p > 0.2)) lab(L(T.furrow), CX, CY + R + 16);
    if (!(S.plant && !MEI) && (step === 'pro' || step === 'meta')) lab(L(T.centriole), CX - R * 0.86, CY + 22);
    if (MEI && step === 'pro' && S.cross && p > 0.55) lab(L(T.chiasma), CX, CY - R * 0.62);
  }

  // DNA per cell across the whole process, with the current point
  function graph(W, y0, h) {
    const x0 = W < 640 ? 40 : 56, x1 = W - 14, gy0 = y0 + 8, gy1 = y0 + h - 22, max = 4;
    const X = (u) => x0 + (u / N) * (x1 - x0), Y = (v) => gy1 - (v / max) * (gy1 - gy0);
    ctx.strokeStyle = c.line; ctx.lineWidth = 1;
    [1, 2, 4].forEach(v => { ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x1, Y(v)); ctx.stroke(); text(ctx, String(v), x0 - 6, Y(v) + 4, { size: 11, mono: true, align: 'right', color: c.text3 }); });
    ctx.strokeStyle = c.lineHard; ctx.beginPath(); ctx.moveTo(x0, gy0); ctx.lineTo(x0, gy1); ctx.lineTo(x1, gy1); ctx.stroke();
    for (let k = 1; k < N; k++) { ctx.strokeStyle = c.lineSoft; ctx.beginPath(); ctx.moveTo(X(k), gy0); ctx.lineTo(X(k), gy1); ctx.stroke(); }
    ctx.strokeStyle = c.accent; ctx.lineWidth = 2; ctx.beginPath();
    for (let u = 0; u <= N; u += 0.02) { const v = dnaAt(Math.min(u, N - 0.001)); u ? ctx.lineTo(X(u), Y(v)) : ctx.moveTo(X(u), Y(v)); }
    ctx.stroke();
    ctx.fillStyle = c.accent; ctx.beginPath(); ctx.arc(X(S.u), Y(dnaAt(S.u)), 4.5, 0, Math.PI * 2); ctx.fill();
    const short = W < 640;
    PH.forEach((ph, k) => { const nm = L(ph[1]); text(ctx, short ? nm.replace(/fase|phase/i, '').slice(0, 4) + (/ II$/.test(nm) ? ' II' : / I$/.test(nm) ? ' I' : '') : nm, X(k + 0.5), gy1 + 14, { size: short ? 9 : 10, align: 'center', color: k === Math.floor(S.u) ? c.ink : c.text3 }); });
    ctx.save(); ctx.translate(12, (gy0 + gy1) / 2); ctx.rotate(-Math.PI / 2); text(ctx, L(T.dnaAx), 0, 0, { size: 10, align: 'center', color: c.text3 }); ctx.restore();
  }

  window.CellDivision = { S, update, counts, dnaAt, set(o) { Object.assign(S, o); update(); }, frames(n) { for (let k = 0; k < n; k++) { if (!S.play) break; S.u = Math.min(N - 0.01, S.u + 0.22 / 60); } update(); } };
  update();
});
