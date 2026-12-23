/* Gr12 Fertilisers — reading an NPK label, and % N in a compound.
 *  Label a : b : c (p): nutrients make up p% of the bag, split in the ratio a : b : c; the rest is filler.
 *  % N = (number of N atoms × 14) ÷ M × 100. M: NH₄NO₃ 80, (NH₄)₂SO₄ 132, CO(NH₂)₂ 60, KNO₃ 101 g·mol⁻¹.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root'); if (!root) return;
  const { L, num, text, h } = MLX;
  const C = { an: ['NH₄NO₃', { en: 'ammonium nitrate', af: 'ammoniumnitraat' }, 2, 80], as: ['(NH₄)₂SO₄', { en: 'ammonium sulfate', af: 'ammoniumsulfaat' }, 2, 132], ur: ['CO(NH₂)₂', { en: 'urea', af: 'ureum' }, 2, 60], kn: ['KNO₃', { en: 'potassium nitrate', af: 'kaliumnitraat' }, 1, 101] };
  const T = {
    aria: { en: 'What is inside a bag of fertiliser', af: 'Wat in ’n sak kunsmis is' }, v: { en: 'View', af: 'Aansig' }, bag: { en: 'NPK bag', af: 'NPK-sak' }, comp: { en: '% N in a compound', af: '% N in ’n verbinding' }, n: { en: 'N, nitrogen', af: 'N, stikstof' }, p: { en: 'P, phosphorus', af: 'P, fosfor' }, k: { en: 'K, potassium', af: 'K, kalium' }, pc: { en: 'Nutrients in the bag', af: 'Voedingstowwe in die sak' }, mb: { en: 'Mass of the bag', af: 'Massa van die sak' }, tot: { en: 'Total nutrients', af: 'Totale voedingstowwe' }, fil: { en: 'Filler', af: 'Vulstof' },
    role: [{ en: 'leaves and stems', af: 'blare en stingels' }, { en: 'roots and flowers', af: 'wortels en blomme' }, { en: 'flowers and fruit', af: 'blomme en vrugte' }], lab: { en: 'Label', af: 'Etiket' }, cm: { en: 'Compound', af: 'Verbinding' }, pn: { en: 'Nitrogen by mass', af: 'Stikstof volgens massa' }, M: { en: 'Molar mass', af: 'Molêre massa' }, mN: { en: 'Mass of N in 1 mol', af: 'Massa N in 1 mol' }, kg: { en: 'N in a 50 kg bag', af: 'N in ’n sak van 50 kg' }, none: { en: 'Set at least one part of the ratio above 0.', af: 'Stel ten minste een deel van die verhouding hoër as 0.' },
    cC: { en: 'Two compounds can each have two N atoms and still differ in % N, because the rest of the formula has a different mass.', af: 'Twee verbindings kan elk twee N-atome hê en steeds in % N verskil, omdat die res van die formule ’n ander massa het.' },
  };
  const S = { v: 'bag', r: [3, 2, 1], pc: 25, m: 50, c: 'an' };
  const calc = () => { const s = S.r[0] + S.r[1] + S.r[2], t = S.m * S.pc / 100; return { s, t: s ? t : 0, x: S.r.map(q => s ? q / s * t : 0), f: s ? S.m - t : S.m }; };
  const pct = k => C[k][2] * 14 / C[k][3] * 100;
  const COL = () => MLX.colors().light ? ['#15803d', '#c2410c', '#7e22ce', '#c9c4b8'] : ['#4acf6b', '#f59e5b', '#b98af5', '#4b5058'];
  const ui = MLX.layout(root, { height: w => w < 640 ? 320 : 380, ariaLabel: T.aria, draw }); ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const c0 = MLX.card(ui.side); const sv = MLX.seg(c0, { label: T.v, options: [['bag', T.bag], ['comp', T.comp]], value: S.v, onChange: v => { S.v = v; build(); update(); } }); const box = h('div', { style: 'display:contents' }); ui.side.appendChild(box); let prim, ro;
  function build() {
    box.innerHTML = '';
    if (S.v === 'bag') {
      prim = MLX.primary(box, { label: T.lab, unit: '' }); ro = MLX.readout(prim.el, [['t', T.tot], ['0', T.n], ['1', T.p], ['2', T.k], ['f', T.fil]]); const c = MLX.card(box);
      [T.n, T.p, T.k].forEach((l, i) => MLX.slider(c, { label: l, min: 0, max: 6, value: S.r[i], onInput: v => { S.r[i] = v; update(); } }));
      MLX.slider(c, { label: T.pc, min: 10, max: 50, step: 1, value: S.pc, fmt: v => v + '%', onInput: v => { S.pc = v; update(); } }); MLX.slider(c, { label: T.mb, min: 10, max: 50, step: 5, value: S.m, fmt: v => v + ' kg', onInput: v => { S.m = v; update(); } });
    } else {
      prim = MLX.primary(box, { label: T.pn, unit: '%' }); ro = MLX.readout(prim.el, [['M', T.M], ['n', T.mN], ['k', T.kg]]); const c = MLX.card(box); MLX.seg(c, { label: T.cm, options: Object.keys(C).map(k => [k, C[k][0]]), value: S.c, onChange: v => { S.c = v; update(); } });
    }
  }
  function update() {
    if (S.v === 'bag') {
      const r = calc(); prim.set(S.r.join(' : ') + ' (' + S.pc + ')'); ro.set('t', num(r.t, 2) + ' kg'); r.x.forEach((v, i) => ro.set(i, num(v, 2) + ' kg')); ro.set('f', num(r.f, 2) + ' kg');
      ui.setCaption(!r.s ? T.none : MLX.af ? S.pc + '% van ' + S.m + ' kg = ' + num(r.t, 2) + ' kg voedingstowwe. Die verhouding het ' + r.s + ' dele, dus is N = ' + S.r[0] + '/' + r.s + ' × ' + num(r.t, 2) + ' = ' + num(r.x[0], 2) + ' kg.' : S.pc + '% of ' + S.m + ' kg = ' + num(r.t, 2) + ' kg of nutrients. The ratio has ' + r.s + ' parts, so N = ' + S.r[0] + '/' + r.s + ' × ' + num(r.t, 2) + ' = ' + num(r.x[0], 2) + ' kg.');
    } else { const q = C[S.c]; prim.set(num(pct(S.c), 1)); ro.set('M', q[3] + ' g·mol⁻¹'); ro.set('n', q[2] + ' × 14 = ' + q[2] * 14 + ' g'); ro.set('k', num(pct(S.c) / 2, 1) + ' kg'); ui.setCaption(T.cC); }
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + prim.el.innerText.replace(/\n+/g, ', ')); ui.cv.draw();
  }
  MLX.onTheme(() => ui.cv.draw());
  function draw(x, W, H) {
    const c = MLX.colors(), cl = COL(); x.fillStyle = c.stage; x.fillRect(0, 0, W, H);
    if (S.v === 'comp') {
      const ks = Object.keys(C), rh = (H - 20) / 4, x0 = 16, w = W - 32 - 62;
      ks.forEach((k, i) => { const y = 14 + i * rh, p = pct(k), on = k === S.c; text(x, C[k][0] + '  ' + L(C[k][1]), x0, y + 16, { size: 14, weight: on ? 800 : 500, color: on ? c.ink : c.text2 }); x.fillStyle = c.line; x.fillRect(x0, y + 26, w, 22); x.fillStyle = cl[0]; x.globalAlpha = on ? 1 : 0.45; x.fillRect(x0, y + 26, w * p / 100, 22); x.globalAlpha = 1; text(x, num(p, 1) + '%', x0 + w + 10, y + 42, { size: 14, mono: true, weight: 700, color: c.text }); });
      return;
    }
    const r = calc(), bw = Math.min(190, W * 0.4), bh = (H - 60) * (0.55 + 0.45 * S.m / 50), bx = W < 640 ? 18 : W * 0.16, by = H - 18 - bh, parts = [r.f, r.x[2], r.x[1], r.x[0]], ci = [3, 2, 1, 0], ln = [T.fil, T.k, T.p, T.n];
    x.save(); MLX.roundRect(x, bx, by, bw, bh, 14); x.clip(); let y = by + bh; const mids = []; parts.forEach((v, i) => { const hh = v / S.m * bh; y -= hh; x.fillStyle = cl[ci[i]]; x.fillRect(bx, y, bw, hh + 0.5); mids.push(y + hh / 2); }); x.restore();
    x.strokeStyle = c.lineHard; x.lineWidth = 2; MLX.roundRect(x, bx, by, bw, bh, 14); x.stroke(); x.beginPath(); x.moveTo(bx + 14, by - 8); x.lineTo(bx + bw - 14, by - 8); x.moveTo(bx + 14, by); x.lineTo(bx + 14, by - 8); x.moveTo(bx + bw - 14, by); x.lineTo(bx + bw - 14, by - 8); x.stroke();
    let next = 1e9; parts.forEach((v, i) => { if (v <= 0) return; const ly = Math.min(mids[i], next - 40); next = ly; const lx = bx + bw + 34; x.strokeStyle = c.text3; x.lineWidth = 1; x.beginPath(); x.moveTo(bx + bw, mids[i]); x.lineTo(lx - 6, ly); x.stroke(); text(x, L(ln[i]) + '  ' + num(v, 2) + ' kg', lx, ly + 1, { size: 13.5, weight: 700, color: c.text }); if (i) text(x, L(T.role[3 - i]), lx, ly + 17, { size: 12, color: c.text2 }); });
  }
  window.Npk = { S, calc, pct, set(o) { Object.assign(S, o); sv.set(S.v); build(); update(); } };
  build(); update();
});
