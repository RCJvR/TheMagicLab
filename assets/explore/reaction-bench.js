/* Gr8 Chemical reactions — a reaction bench with a balance.
 * Pick a reaction, choose an open or a sealed container, start it and watch the signs and the balance.
 * Amounts (real, small classroom amounts):
 *   vinegar + eggshell: 2,00 g calcium carbonate (0,020 mol) in 50 g vinegar (excess acid) → 0,88 g carbon dioxide
 *   magnesium + oxygen: 0,24 g Mg (0,010 mol) → 0,40 g magnesium oxide, so 0,16 g oxygen joins from the air
 *   zinc + hydrochloric acid: 0,65 g Zn (0,010 mol) in excess dilute acid → 0,02 g hydrogen
 *   iron + sulfur: 0,56 g Fe + 0,32 g S → 0,88 g iron sulfide (no gas, so the mass stays the same)
 *   sugar dissolving in water: a physical change, no new substance, the mass stays the same
 * Mass is conserved in every reaction: atoms are rearranged, never made or destroyed. In an open container a gas
 * that is made escapes (the balance reading drops) and a gas from the air that joins in adds mass (it rises).
 * Tests: carbon dioxide turns clear lime water milky; hydrogen burns with a squeaky pop; iron is magnetic but
 * iron sulfide is not; evaporating the water gives the sugar back.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text } = MLX;
  const T = {
    aria: { en: 'A reaction in a container on a balance, with its word equation and the signs of a chemical reaction', af: '\'n Reaksie in \'n houer op \'n skaal, met sy woordvergelyking en die tekens van \'n chemiese reaksie' },
    mass: { en: 'Mass on the balance', af: 'Massa op die skaal' }, before: { en: 'Mass before', af: 'Massa voor' }, change: { en: 'Change', af: 'Verandering' },
    newS: { en: 'New substance formed?', af: 'Nuwe stof gevorm?' }, kind: { en: 'Type of change', af: 'Soort verandering' },
    chem: { en: 'chemical', af: 'chemies' }, phys: { en: 'physical', af: 'fisies' }, yes: { en: 'yes', af: 'ja' }, no: { en: 'no', af: 'nee' },
    rx: { en: 'Reaction', af: 'Reaksie' }, cont: { en: 'Container', af: 'Houer' }, open: { en: 'Open', af: 'Oop' }, sealed: { en: 'Sealed', af: 'Verseël' },
    start: { en: 'Start', af: 'Begin' }, again: { en: 'Reset', af: 'Herstel' }, eq: { en: 'Word equation', af: 'Woordvergelyking' },
    signs: { en: 'Signs of a chemical reaction', af: 'Tekens van \'n chemiese reaksie' },
    sGas: { en: 'a gas is given off (bubbles)', af: '\'n gas word afgegee (borrels)' }, sPpt: { en: 'a precipitate forms', af: '\'n neerslag vorm' },
    sCol: { en: 'a colour change', af: '\'n kleurverandering' }, sHeat: { en: 'heat or light is given off', af: 'hitte of lig word afgegee' }, sNew: { en: 'a new substance with new properties', af: '\'n nuwe stof met nuwe eienskappe' },
    test: { en: 'Test result', af: 'Toetsresultaat' }, reactants: { en: 'reactants', af: 'reaktante' }, products: { en: 'products', af: 'produkte' },
    balloon: { en: 'balloon', af: 'ballon' },
  };
  const R = {
    egg: {
      label: { en: 'Vinegar + eggshell', af: 'Asyn + eierdop' }, m0: 152.00, dOpen: -0.88, dSealed: 0, gas: true, kind: 'chem', vessel: 'flask', signs: ['sGas', 'sNew'],
      eqL: { en: 'acetic acid (vinegar) + calcium carbonate (eggshell)', af: 'asynsuur (asyn) + kalsiumkarbonaat (eierdop)' },
      eqR: { en: 'calcium acetate + water + carbon dioxide', af: 'kalsiumasetaat + water + koolstofdioksied' },
      testBtn: { en: 'Bubble the gas through lime water', af: 'Borrel die gas deur kalkwater' },
      testRes: { en: 'The clear lime water turns milky: the gas is carbon dioxide.', af: 'Die helder kalkwater word melkerig: die gas is koolstofdioksied.' },
      cap: { en: 'Bubbles of carbon dioxide form and the eggshell slowly disappears.', af: 'Borrels koolstofdioksied vorm en die eierdop verdwyn stadig.' },
    },
    mg: {
      label: { en: 'Burning magnesium', af: 'Brandende magnesium' }, m0: 20.24, dOpen: +0.16, dSealed: 0, gas: false, kind: 'chem', vessel: 'crucible', signs: ['sHeat', 'sCol', 'sNew'],
      eqL: { en: 'magnesium + oxygen', af: 'magnesium + suurstof' }, eqR: { en: 'magnesium oxide', af: 'magnesiumoksied' },
      cap: { en: 'A blinding white flame: the shiny grey metal becomes a white powder.', af: '\'n Verblindende wit vlam: die blink grys metaal word \'n wit poeier.' },
    },
    zn: {
      label: { en: 'Zinc + hydrochloric acid', af: 'Sink + soutsuur' }, m0: 150.65, dOpen: -0.02, dSealed: 0, gas: true, kind: 'chem', vessel: 'flask', signs: ['sGas', 'sHeat', 'sNew'],
      eqL: { en: 'zinc + hydrochloric acid', af: 'sink + soutsuur' }, eqR: { en: 'zinc chloride + hydrogen', af: 'sinkchloried + waterstof' },
      testBtn: { en: 'Hold a burning splint at the mouth', af: 'Hou \'n brandende splinter by die opening' },
      testRes: { en: 'A squeaky pop: the gas is hydrogen.', af: '\'n Piepende plofgeluid: die gas is waterstof.' },
      cap: { en: 'Fizzing, and the flask gets warm. Hydrogen is so light that only 0,02 g escapes.', af: 'Bruising, en die fles word warm. Waterstof is so lig dat net 0,02 g ontsnap.' },
    },
    fes: {
      label: { en: 'Iron + sulfur (heated)', af: 'Yster + swael (verhit)' }, m0: 15.88, dOpen: 0, dSealed: 0, gas: false, kind: 'chem', vessel: 'tube', signs: ['sHeat', 'sCol', 'sNew'],
      eqL: { en: 'iron + sulfur', af: 'yster + swael' }, eqR: { en: 'iron sulfide', af: 'ystersulfied' },
      testBtn: { en: 'Test with a magnet', af: 'Toets met \'n magneet' },
      testResBefore: { en: 'The magnet pulls the grey iron out of the yellow sulfur: it is only a mixture.', af: 'Die magneet trek die grys yster uit die geel swael: dit is net \'n mengsel.' },
      testRes: { en: 'The black iron sulfide is not pulled by the magnet: it is a new substance, a compound.', af: 'Die swart ystersulfied word nie deur die magneet getrek nie: dit is \'n nuwe stof, \'n verbinding.' },
      cap: { en: 'A red glow spreads through the mixture, even after the flame is removed. The grey and yellow powder becomes a black solid.', af: '\'n Rooi gloed versprei deur die mengsel, selfs nadat die vlam verwyder is. Die grys en geel poeier word \'n swart vaste stof.' },
    },
    sug: {
      label: { en: 'Sugar dissolving (compare)', af: 'Suiker los op (vergelyk)' }, m0: 155.00, dOpen: 0, dSealed: 0, gas: false, kind: 'phys', vessel: 'beaker', signs: [],
      eqL: { en: 'sugar + water', af: 'suiker + water' }, eqR: { en: 'sugar solution (still sugar and water)', af: 'suikeroplossing (steeds suiker en water)' },
      testBtn: { en: 'Evaporate the water', af: 'Verdamp die water' },
      testRes: { en: 'The sugar crystals come back: dissolving is a physical change that can be reversed.', af: 'Die suikerkristalle kom terug: oplos is \'n fisiese verandering wat omgekeer kan word.' },
      cap: { en: 'The sugar disappears into the water, but no new substance forms: no gas, no colour change, no heat.', af: 'Die suiker verdwyn in die water, maar geen nuwe stof vorm nie: geen gas, geen kleurverandering, geen hitte nie.' },
    },
  };
  const S = { rx: 'egg', sealed: false, k: 0, running: false, tested: false, t: 0, bub: [] };
  const rx = () => R[S.rx];
  const DUR = 5;

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 660 : Math.max(400, Math.min(450, Math.round(w * 0.5))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.mass, unit: 'g' });
  const ro = MLX.readout(prim.el, [['b', T.before], ['c', T.change], ['n', T.newS], ['k', T.kind]]);
  const c1 = MLX.card(ui.side, T.rx);
  const sel = MLX.h('select', { class: 'mlx-select', 'aria-label': L(T.rx) });
  Object.keys(R).forEach(k => sel.appendChild(MLX.h('option', { value: k, text: L(R[k].label) })));
  sel.addEventListener('change', () => { S.rx = sel.value; reset(); });
  c1.appendChild(sel);
  MLX.seg(c1, { label: T.cont, options: [['open', T.open], ['sealed', T.sealed]], value: 'open', onChange: (v) => { S.sealed = v === 'sealed'; reset(); } });
  const bt = MLX.h('div', { class: 'mlx-btns' }); c1.appendChild(bt);
  const bStart = MLX.button(bt, T.start, () => { if (S.k >= 1) reset(); S.running = true; if (MLX.reducedMotion) { S.k = 1; S.running = false; } update(); }, 'primary');
  MLX.button(bt, T.again, reset);
  const bTest = MLX.button(c1, '', () => { S.tested = true; update(); });
  bTest.style.width = '100%'; bTest.style.marginTop = '8px';

  function reset() { S.k = 0; S.running = false; S.tested = false; S.bub = []; update(); }
  const massNow = () => {
    const r = rx(), d = S.sealed ? r.dSealed : r.dOpen;
    // gas escapes (or oxygen joins) as the reaction goes; the curve is fast at first, like a real reaction
    const f = 1 - Math.pow(1 - S.k, 2);
    return r.m0 + d * f;
  };

  function tick(dt) {
    S.t += dt;
    if (S.running) { S.k = Math.min(1, S.k + dt / DUR); if (S.k >= 1) S.running = false; update(); }
    const r = rx();
    if (r.gas && S.k > 0 && S.k < 1 && !MLX.reducedMotion) {
      if (Math.random() < dt * 40 * (1 - S.k)) S.bub.push({ x: Math.random(), y: 0, s: 2 + Math.random() * 3 });
    }
    S.bub.forEach(b => { b.y += dt * 0.7; }); S.bub = S.bub.filter(b => b.y < 1);
    ui.cv.draw();
  }
  MLX.loop(ui.cv.el, tick).start();
  MLX.onTheme(() => ui.cv.draw());

  let c, ctx;
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    const phone = W < 640;
    if (phone) { bench(0, 0, W, 330); ctx.strokeStyle = c.line; ctx.beginPath(); ctx.moveTo(14, 330.5); ctx.lineTo(W - 14, 330.5); ctx.stroke(); info(0, 336, W, H - 336); }
    else { const sw = Math.round(W * 0.5); bench(0, 0, sw, H); ctx.strokeStyle = c.line; ctx.beginPath(); ctx.moveTo(sw + 0.5, 14); ctx.lineTo(sw + 0.5, H - 14); ctx.stroke(); info(sw, 0, W - sw, H); }
  }

  function bench(x0, y0, w, h) {
    const r = rx(), cx = x0 + w / 2, base = y0 + h - 70;
    // balance
    const bw = Math.min(w - 40, 240);
    ctx.fillStyle = c.light ? '#e9e7e2' : '#1a1e24'; MLX.roundRect(ctx, cx - bw / 2, base, bw, 44, 6); ctx.fill();
    ctx.strokeStyle = c.lineHard; ctx.lineWidth = 1.2; MLX.roundRect(ctx, cx - bw / 2, base, bw, 44, 6); ctx.stroke();
    ctx.fillStyle = c.light ? '#16181d' : '#05070a'; ctx.fillRect(cx - 62, base + 10, 124, 26);
    text(ctx, num(massNow(), 2) + ' g', cx + 56, base + 29, { size: 16, mono: true, weight: 600, align: 'right', color: '#7CFC9A' });
    ctx.fillStyle = c.lineHard; ctx.fillRect(cx - bw / 2 + 16, base - 4, bw - 32, 4);
    const top = base - 4;
    if (r.vessel === 'flask') flask(cx, top, r);
    else if (r.vessel === 'crucible') crucible(cx, top, r);
    else if (r.vessel === 'tube') tube(cx, top, r);
    else beaker(cx, top, r);
    text(ctx, L(S.sealed ? T.sealed : T.open), x0 + 16, y0 + 24, { size: 12, color: c.text3 });
  }
  const liquidCol = () => c.light ? 'rgba(53,166,240,0.22)' : 'rgba(53,166,240,0.20)';
  function flask(cx, top, r) {
    const fh = 150, fw = 120, neck = 22;
    ctx.beginPath(); ctx.moveTo(cx - neck / 2, top - fh); ctx.lineTo(cx - neck / 2, top - fh + 45); ctx.lineTo(cx - fw / 2, top - 4); ctx.lineTo(cx + fw / 2, top - 4); ctx.lineTo(cx + neck / 2, top - fh + 45); ctx.lineTo(cx + neck / 2, top - fh);
    const path = new Path2D(); path.moveTo(cx - neck / 2, top - fh + 45); path.lineTo(cx - fw / 2, top - 4); path.lineTo(cx + fw / 2, top - 4); path.lineTo(cx + neck / 2, top - fh + 45); path.closePath();
    // liquid to 55% height
    ctx.save(); ctx.clip(path); ctx.fillStyle = liquidCol(); ctx.fillRect(cx - fw / 2, top - 4 - 58, fw, 58);
    // solid piece shrinking (eggshell / zinc)
    const sz = 16 * (1 - (S.rx === 'egg' ? 0.85 : 0.7) * S.k);
    ctx.fillStyle = S.rx === 'egg' ? (c.light ? '#d9cbb0' : '#e8dcc3') : (c.light ? '#8a929c' : '#aab2bd');
    ctx.fillRect(cx - sz / 2, top - 6 - sz * 0.5, sz, sz * 0.5);
    ctx.fillStyle = c.light ? 'rgba(22,24,29,0.35)' : 'rgba(255,255,255,0.6)';
    S.bub.forEach(b => { ctx.beginPath(); ctx.arc(cx - 40 + b.x * 80, top - 8 - b.y * 56, b.s, 0, Math.PI * 2); ctx.fill(); });
    ctx.restore();
    ctx.strokeStyle = c.glass; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(cx - neck / 2, top - fh); ctx.lineTo(cx - neck / 2, top - fh + 45); ctx.lineTo(cx - fw / 2, top - 4); ctx.lineTo(cx + fw / 2, top - 4); ctx.lineTo(cx + neck / 2, top - fh + 45); ctx.lineTo(cx + neck / 2, top - fh); ctx.stroke();
    // sealed: a balloon over the neck collects the gas
    if (S.sealed) {
      const g = r.gas ? 1 - Math.pow(1 - S.k, 2) : 0, br = 10 + 26 * g;
      ctx.fillStyle = c.light ? 'rgba(192,57,43,0.25)' : 'rgba(240,119,108,0.3)'; ctx.strokeStyle = c.light ? '#c0392b' : '#f0776c'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(cx, top - fh - br * 0.9, br * 0.85, br, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      text(ctx, T.balloon, cx + br + 8, top - fh - br, { size: 12, color: c.text3 });
    } else if (r.gas && S.k > 0 && S.k < 1 && !MLX.reducedMotion) {
      // gas leaving the open flask
      ctx.strokeStyle = c.text3; ctx.lineWidth = 1.2;
      for (let i = 0; i < 3; i++) { const yy = top - fh - 10 - ((S.t * 40 + i * 18) % 50); ctx.beginPath(); ctx.moveTo(cx - 8 + i * 8, yy + 10); ctx.quadraticCurveTo(cx - 14 + i * 8, yy + 5, cx - 8 + i * 8, yy); ctx.stroke(); }
    }
    if (S.tested) testPicture(cx, top - fh, r);
  }
  function crucible(cx, top, r) {
    const cw = 90, ch = 50;
    // flame under it while burning
    if (S.k > 0 && S.k < 1) {
      const gl = ctx.createRadialGradient(cx, top - ch / 2, 2, cx, top - ch / 2, 90);
      gl.addColorStop(0, 'rgba(255,255,255,0.95)'); gl.addColorStop(0.3, 'rgba(255,255,255,0.35)'); gl.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = gl; ctx.fillRect(cx - 100, top - ch - 100, 200, 200);
    }
    ctx.fillStyle = c.light ? '#d9d6cf' : '#3a3f47';
    ctx.beginPath(); ctx.moveTo(cx - cw / 2, top - ch); ctx.lineTo(cx - cw / 2 + 14, top - 2); ctx.lineTo(cx + cw / 2 - 14, top - 2); ctx.lineTo(cx + cw / 2, top - ch); ctx.closePath(); ctx.fill();
    // ribbon (grey) becoming white powder
    const k = S.k;
    ctx.strokeStyle = c.light ? `rgba(110,118,128,${1 - k})` : `rgba(180,188,198,${1 - k})`; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 24, top - ch + 18); for (let i = 0; i <= 8; i++) ctx.lineTo(cx - 24 + i * 6, top - ch + 18 + (i % 2 ? 6 : -2)); ctx.stroke();
    ctx.fillStyle = `rgba(250,250,250,${k})`; ctx.beginPath(); ctx.ellipse(cx, top - 12, 26, 7, 0, 0, Math.PI * 2); ctx.fill();
    if (S.sealed) { ctx.strokeStyle = c.glass; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, top - 40, 78, Math.PI * 1.02, Math.PI * 1.98); ctx.lineTo(cx + 78, top - 2); ctx.moveTo(cx - 78, top - 40); ctx.lineTo(cx - 78, top - 2); ctx.stroke(); text(ctx, { en: 'sealed jar of air', af: 'verseëlde fles lug' }, cx, top - 126, { size: 12, align: 'center', color: c.text3 }); }
  }
  function tube(cx, top, r) {
    const tw = 34, th = 140, k = S.k;
    ctx.save();
    ctx.beginPath(); ctx.moveTo(cx - tw / 2, top - th); ctx.lineTo(cx - tw / 2, top - 22); ctx.arc(cx, top - 22, tw / 2, Math.PI, 0, true); ctx.lineTo(cx + tw / 2, top - th);
    ctx.clip();
    // mixture: grey + yellow speckles turning black from the bottom up
    for (let i = 0; i < 70; i++) {
      const px = cx - tw / 2 + ((i * 37) % 100) / 100 * tw, py = top - 6 - ((i * 53) % 100) / 100 * 44;
      const done = (top - 6 - py) / 44 < k * 1.2;
      ctx.fillStyle = done ? (c.light ? '#222' : '#0b0b0b') : i % 2 ? '#e8c547' : '#8a929c';
      ctx.fillRect(px, py, 4, 4);
    }
    if (k > 0 && k < 1) { ctx.fillStyle = 'rgba(255,80,30,0.45)'; const gy = top - 6 - k * 44; ctx.fillRect(cx - tw / 2, gy - 6, tw, 12); }
    ctx.restore();
    ctx.strokeStyle = c.glass; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - tw / 2, top - th); ctx.lineTo(cx - tw / 2, top - 22); ctx.arc(cx, top - 22, tw / 2, Math.PI, 0, true); ctx.lineTo(cx + tw / 2, top - th); ctx.stroke();
    if (S.sealed) { ctx.fillStyle = c.lineHard; ctx.fillRect(cx - tw / 2 - 3, top - th - 10, tw + 6, 12); }
    if (S.tested) testPicture(cx, top - th, r);
  }
  function beaker(cx, top, r) {
    const bw = 110, bh = 120, k = S.k;
    ctx.fillStyle = liquidCol(); ctx.fillRect(cx - bw / 2 + 2, top - 70, bw - 4, 68);
    ctx.fillStyle = c.light ? '#fafaf8' : '#f2f5f9';
    const n = Math.round(24 * (1 - k));
    for (let i = 0; i < n; i++) ctx.fillRect(cx - 20 + (i * 13) % 40, top - 10 - Math.floor(i / 6) * 5, 4, 4);
    ctx.strokeStyle = c.glass; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - bw / 2, top - bh); ctx.lineTo(cx - bw / 2, top - 2); ctx.lineTo(cx + bw / 2, top - 2); ctx.lineTo(cx + bw / 2, top - bh); ctx.stroke();
    if (S.sealed) { ctx.fillStyle = c.lineHard; ctx.fillRect(cx - bw / 2 - 4, top - bh - 6, bw + 8, 6); }
    if (S.tested) testPicture(cx, top - bh, r);
  }
  // small picture of the test beside the vessel
  function testPicture(cx, y, r) {
    const x = cx + 92;
    if (S.rx === 'egg') {
      ctx.strokeStyle = c.glass; ctx.lineWidth = 1.5; ctx.strokeRect(x - 12, y + 40, 24, 60);
      ctx.fillStyle = S.k > 0.2 ? (c.light ? 'rgba(200,200,200,0.9)' : 'rgba(235,235,235,0.85)') : liquidCol(); ctx.fillRect(x - 11, y + 62, 22, 37);
      text(ctx, { en: 'lime water', af: 'kalkwater' }, x, y + 116, { size: 12, align: 'center', color: c.text3 });
    } else if (S.rx === 'zn') {
      if (S.k > 0.1) text(ctx, 'POP!', cx, y - 18, { size: 16, weight: 700, align: 'center', color: c.warn });
    } else if (S.rx === 'fes') {
      ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y + 50, 14, Math.PI, 0); ctx.stroke();
      ctx.fillStyle = c.text3; ctx.fillRect(x - 20, y + 48, 12, 8); ctx.fillRect(x + 8, y + 48, 12, 8);
    } else if (S.rx === 'sug' && S.k >= 1) {
      text(ctx, { en: 'sugar crystals again', af: 'weer suikerkristalle' }, cx, y - 10, { size: 12, align: 'center', color: c.text2 });
    }
  }

  function info(x0, y0, w, h) {
    const r = rx(), pad = 20; let y = y0 + 26;
    text(ctx, T.eq, x0 + pad, y, { size: 12, color: c.text2 }); y += 22;
    ctx.font = '600 14px "Cabinet Grotesk", sans-serif';
    MLX.wrap(ctx, r.eqL, w - 2 * pad).forEach(s => { text(ctx, s, x0 + pad, y, { size: 14, weight: 600, color: c.ink }); y += 19; });
    text(ctx, '→', x0 + pad, y + 2, { size: 18, weight: 700, color: c.accent }); y += 22;
    ctx.font = '600 14px "Cabinet Grotesk", sans-serif';
    MLX.wrap(ctx, r.eqR, w - 2 * pad).forEach(s => { text(ctx, s, x0 + pad, y, { size: 14, weight: 600, color: S.k > 0 ? c.ink : c.text3 }); y += 19; });
    text(ctx, L(T.reactants) + ' → ' + L(T.products), x0 + pad, y + 2, { size: 12, color: c.text3 }); y += 30;
    text(ctx, T.signs, x0 + pad, y, { size: 12, color: c.text2 }); y += 20;
    const seen = S.k > 0.15 ? r.signs : [];
    ['sGas', 'sPpt', 'sCol', 'sHeat', 'sNew'].forEach(k => {
      const on = seen.includes(k) || (k === 'sPpt' && S.rx === 'egg' && S.tested);
      ctx.strokeStyle = on ? c.accent : c.lineHard; ctx.lineWidth = 1.5; ctx.strokeRect(x0 + pad + 0.5, y - 11.5, 12, 12);
      if (on) { ctx.strokeStyle = c.accent; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 + pad + 3, y - 5); ctx.lineTo(x0 + pad + 6, y - 2); ctx.lineTo(x0 + pad + 11, y - 9); ctx.stroke(); }
      text(ctx, T[k], x0 + pad + 20, y, { size: 13, color: on ? c.text : c.text3 }); y += 20;
    });
  }

  function update() {
    const r = rx(), m = massNow(), d = m - r.m0;
    prim.set(num(m, 2));
    ro.set('b', num(r.m0, 2) + ' g');
    ro.set('c', (d > 0.004 ? '+' : d < -0.004 ? '' : '') + num(Math.abs(d) < 0.004 ? 0 : d, 2) + ' g');
    ro.set('n', S.k > 0.15 ? L(r.kind === 'chem' ? T.yes : T.no) : '—');
    ro.set('k', S.k > 0.15 ? L(r.kind === 'chem' ? T.chem : T.phys) : '—');
    bStart.disabled = S.running;
    // the test button: only for reactions with a test; before the reaction only the magnet test makes sense
    const tb = r.testBtn;
    bTest.style.display = tb ? '' : 'none';
    if (tb) { bTest.textContent = L(tb); bTest.disabled = S.rx === 'fes' ? false : S.k < 0.15; }
    let cap;
    if (S.tested) cap = S.rx === 'fes' && S.k < 0.15 ? r.testResBefore : r.testRes;
    else if (S.k === 0) cap = { en: 'Note the mass on the balance, then press Start.', af: 'Let op die massa op die skaal en druk dan Begin.' };
    else if (S.k < 1) cap = r.cap;
    else {
      const dd = S.sealed ? r.dSealed : r.dOpen;
      cap = dd < 0 ? { en: `The mass dropped by ${num(-dd, 2)} g because the gas escaped from the open container. Seal it and try again.`, af: `Die massa het met ${num(-dd, 2)} g gedaal omdat die gas uit die oop houer ontsnap het. Verseël dit en probeer weer.` }
        : dd > 0 ? { en: `The mass went up by ${num(dd, 2)} g: oxygen from the air joined the magnesium. No mass was created.`, af: `Die massa het met ${num(dd, 2)} g gestyg: suurstof uit die lug het by die magnesium aangesluit. Geen massa is geskep nie.` }
          : r.kind === 'phys' ? { en: 'The mass stays the same and no new substance formed: this is a physical change.', af: 'Die massa bly dieselfde en geen nuwe stof het gevorm nie: dit is \'n fisiese verandering.' }
            : { en: 'The mass stays the same: the atoms were only rearranged into new substances. Mass is conserved.', af: 'Die massa bly dieselfde: die atome is net herrangskik in nuwe stowwe. Massa bly behoue.' };
    }
    if (S.tested && S.rx === 'fes' && S.k > 0 && S.k < 1) cap = r.cap;
    ui.setCaption(cap);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + L(r.label) + ', ' + L(S.sealed ? T.sealed : T.open) + ': ' + num(m, 2) + ' g.');
    ui.cv.draw();
  }
  reset();
  window.ReactionBench = { set: (o) => { Object.assign(S, o); if (o.rx) sel.value = o.rx; update(); }, frames: (n) => { for (let i = 0; i < n; i++) tick(1 / 60); }, state: S, massNow };
});
