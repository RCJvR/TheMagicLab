/* Gr8 Ecosystems — three views in one module.
 *  Food web: a South African savanna web. Arrows point from the food to the eater (the way energy flows).
 *    Remove a species and the first effects show: its prey increase (fewer predators), its predators decline
 *    (less food) or starve if it was their only food.
 *  Energy pyramid: about 10% of the energy at one trophic level passes to the next; the rest is used for
 *    life processes or lost as heat. The learner can change the producer energy and the % passed on.
 *  Predator and prey: impala and cheetahs, Lotka–Volterra model (dx/dt = a·x − b·x·y, dy/dt = d·b·x·y − c·y),
 *    a = 0,6, b = 0,04, c = 0,5, d = 0,25, solved with RK4. The predator peaks follow the prey peaks.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, text } = MLX;
  const num = (v, d) => v >= 1000 ? MLX.big(v) : MLX.num(v, d);
  const T = {
    aria: { en: 'Ecosystem simulator: a savanna food web, an energy pyramid and a predator–prey graph', af: 'Ekosisteemsimulator: ’n savanne-voedselweb, ’n energiepiramide en ’n roofdier–prooi-grafiek' },
    view: { en: 'View', af: 'Aansig' }, vWeb: { en: 'Food web', af: 'Voedselweb' }, vPyr: { en: 'Energy pyramid', af: 'Energiepiramide' }, vPP: { en: 'Predator and prey', af: 'Roofdier en prooi' },
    pick: { en: 'Choose a species', af: 'Kies ’n spesie' }, remove: { en: 'Remove it', af: 'Verwyder dit' }, back: { en: 'Put it back', af: 'Sit dit terug' }, all: { en: 'Put all back', af: 'Sit almal terug' },
    level: { en: 'Trophic level', af: 'Trofiese vlak' }, role: { en: 'Role', af: 'Rol' }, eats: { en: 'Eats', af: 'Eet' }, eatenBy: { en: 'Eaten by', af: 'Geëet deur' },
    nothingE: { en: 'nothing: makes its own food', af: 'niks: maak sy eie kos' }, nobody: { en: 'nothing in this web', af: 'niks in hierdie web nie' },
    lv: [{ en: 'producer', af: 'produsent' }, { en: 'primary consumer (herbivore)', af: 'primêre verbruiker (herbivoor)' }, { en: 'secondary consumer (carnivore)', af: 'sekondêre verbruiker (karnivoor)' }, { en: 'tertiary consumer', af: 'tersiêre verbruiker' }],
    up: { en: 'more', af: 'meer' }, down: { en: 'fewer', af: 'minder' }, gone: { en: 'no food left', af: 'geen kos oor nie' }, removed: { en: 'removed', af: 'verwyder' },
    sun: { en: 'Sun', af: 'Son' }, arrow: { en: 'arrows show the way energy flows: from the food to the eater', af: 'pyle wys hoe energie vloei: van die kos na die eter' },
    E0: { en: 'Energy in the producers', af: 'Energie in die produsente' }, pct: { en: 'Energy passed on to the next level', af: 'Energie wat na die volgende vlak oorgedra word' },
    topE: { en: 'Energy reaching the top level', af: 'Energie wat die boonste vlak bereik' }, lost: { en: 'Used or lost as heat at each step', af: 'Gebruik of as hitte verloor by elke stap' },
    notScale: { en: 'not drawn to scale', af: 'nie volgens skaal geteken nie' },
    pl: [{ en: 'Producers (grass)', af: 'Produsente (gras)' }, { en: 'Primary consumers (impala)', af: 'Primêre verbruikers (rooibokke)' }, { en: 'Secondary consumers (cheetahs)', af: 'Sekondêre verbruikers (jagluiperds)' }, { en: 'Tertiary consumers', af: 'Tersiêre verbruikers' }],
    prey0: { en: 'Impala at the start', af: 'Rooibokke aan die begin' }, pred0: { en: 'Cheetahs at the start', af: 'Jagluiperds aan die begin' },
    play: { en: 'Run 40 years', af: 'Speel 40 jaar' }, pause: { en: 'Pause', af: 'Pouseer' }, reset: { en: 'Start again', af: 'Begin weer' },
    year: { en: 'Year', af: 'Jaar' }, preyN: { en: 'Impala', af: 'Rooibokke' }, predN: { en: 'Cheetahs', af: 'Jagluiperds' }, years: { en: 'years', af: 'jaar' }, number: { en: 'number of animals', af: 'aantal diere' },
    capWeb: { en: 'Choose a species to see what it eats and what eats it, then remove it to see what happens to the rest of the web.', af: 'Kies ’n spesie om te sien wat dit eet en deur wat dit geëet word, en verwyder dit dan om te sien wat met die res van die web gebeur.' },
    capRem: { en: 'Removing one species affects the others: its prey increase because fewer are eaten, and the animals that eat it have less food.', af: 'As een spesie verwyder word, raak dit die ander: sy prooi neem toe omdat minder geëet word, en die diere wat dit eet, het minder kos.' },
    capPyr: { en: 'Only about 10% of the energy at one level passes to the next. The rest is used for moving, growing and keeping warm, and is lost as heat. That is why food chains are short.', af: 'Net ongeveer 10% van die energie op een vlak gaan na die volgende. Die res word gebruik om te beweeg, te groei en warm te bly, en gaan as hitte verlore. Daarom is voedselkettings kort.' },
    capPP: { en: 'When there are many impala, cheetahs have plenty of food and increase. More cheetahs eat more impala, so the impala decrease, and then the cheetahs decrease too. The cycle repeats.', af: 'Wanneer daar baie rooibokke is, het jagluiperds genoeg kos en neem toe. Meer jagluiperds eet meer rooibokke, dus neem die rooibokke af, en dan neem die jagluiperds ook af. Die siklus herhaal.' },
  };
  // species: key, name, level, x, y (0..1), eats
  const SP = [
    ['grass', { en: 'Grass', af: 'Gras' }, 0, 0.3, 0.88, []],
    ['acacia', { en: 'Acacia tree', af: 'Doringboom' }, 0, 0.72, 0.88, []],
    ['hopper', { en: 'Grasshopper', af: 'Sprinkaan' }, 1, 0, 0.6, ['grass']],
    ['zebra', { en: 'Zebra', af: 'Sebra' }, 1, 0.333, 0.6, ['grass']],
    ['impala', { en: 'Impala', af: 'Rooibok' }, 1, 0.667, 0.6, ['grass', 'acacia']],
    ['giraffe', { en: 'Giraffe', af: 'Kameelperd' }, 1, 1, 0.6, ['acacia']],
    ['roller', { en: 'Roller (bird)', af: 'Troupant (voël)' }, 2, 0, 0.3, ['hopper']],
    ['cheetah', { en: 'Cheetah', af: 'Jagluiperd' }, 2, 0.5, 0.3, ['impala']],
    ['lion', { en: 'Lion', af: 'Leeu' }, 2, 1, 0.3, ['zebra', 'impala', 'giraffe']],
    ['eagle', { en: 'Martial eagle', af: 'Breëkoparend' }, 3, 0.3, 0.08, ['roller', 'hopper']],
  ];
  const byK = Object.fromEntries(SP.map(s => [s[0], s]));
  // data-view="pyr" on #mlx-root opens another view first (Gr 10 uses the energy pyramid)
  const S = { view: ['web', 'pyr', 'pp'].includes(root.dataset.view) ? root.dataset.view : 'web', sel: 'impala', removed: new Set(), E0: 10000, pct: 10, x0: 80, y0: 10, t: 0, run: false };

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 430 : Math.max(360, Math.min(430, Math.round(w * 0.45))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.level, unit: '' });
  const ro = MLX.readout(prim.el, [['c', T.role], ['a', T.eats], ['b', T.eatenBy]]);
  const cv = MLX.card(ui.side, T.view);
  MLX.seg(cv, { options: [['web', T.vWeb], ['pyr', T.vPyr], ['pp', T.vPP]], value: S.view, onChange: (v) => { S.view = v; S.run = false; show(); } });

  const cW = MLX.card(ui.side, null);
  const fld = MLX.h('div', { class: 'mlx-field' }); cW.appendChild(fld);
  fld.appendChild(MLX.h('div', { class: 'mlx-field-head' }, [MLX.h('span', { text: L(T.pick) })]));
  const sel = MLX.h('select', { class: 'mlx-select', 'aria-label': L(T.pick) }); fld.appendChild(sel);
  SP.forEach(s => { const o = MLX.h('option', { value: s[0], text: L(s[1]) }); sel.appendChild(o); });
  sel.value = S.sel; sel.addEventListener('change', () => { S.sel = sel.value; update(); });
  const bW = MLX.h('div', { class: 'mlx-btns' }); cW.appendChild(bW);
  const bRem = MLX.button(bW, T.remove, () => { S.removed.has(S.sel) ? S.removed.delete(S.sel) : S.removed.add(S.sel); update(); }, 'primary');
  MLX.button(bW, T.all, () => { S.removed.clear(); update(); });

  const cP = MLX.card(ui.side, null);
  MLX.slider(cP, { label: T.E0, min: 1000, max: 100000, step: 1000, value: S.E0, fmt: (v) => MLX.big(v) + ' kJ', onInput: (v) => { S.E0 = v; update(); } });
  MLX.slider(cP, { label: T.pct, min: 5, max: 20, step: 1, value: S.pct, fmt: (v) => v + '%', onInput: (v) => { S.pct = v; update(); } });

  const cQ = MLX.card(ui.side, null);
  MLX.slider(cQ, { label: T.prey0, min: 20, max: 150, step: 5, value: S.x0, onInput: (v) => { S.x0 = v; S.t = 0; update(); } });
  MLX.slider(cQ, { label: T.pred0, min: 2, max: 40, step: 1, value: S.y0, onInput: (v) => { S.y0 = v; S.t = 0; update(); } });
  const bQ = MLX.h('div', { class: 'mlx-btns' }); cQ.appendChild(bQ);
  const bPlay = MLX.button(bQ, T.play, () => { if (S.t >= 40) S.t = 0; S.run = !S.run; update(); }, 'primary');
  MLX.button(bQ, T.reset, () => { S.t = 0; S.run = false; update(); });

  function show() { cW.style.display = S.view === 'web' ? '' : 'none'; cP.style.display = S.view === 'pyr' ? '' : 'none'; cQ.style.display = S.view === 'pp' ? '' : 'none'; update(); }

  // ---- food web logic ----
  const eaters = (k) => SP.filter(s => s[5].includes(k)).map(s => s[0]);
  function effects() {
    const out = {};
    SP.forEach(([k, , , , , eats]) => {
      if (S.removed.has(k)) { out[k] = 'removed'; return; }
      const food = eats.filter(f => !S.removed.has(f));
      const lostFood = eats.some(f => S.removed.has(f)) || eats.some(f => out[f] === 'gone');
      const lostPred = eaters(k).some(e => S.removed.has(e));
      if (eats.length && !food.length) out[k] = 'gone';
      else if (lostFood) out[k] = 'down';
      else if (lostPred) out[k] = 'up';
    });
    // more of an animal means more of its food is eaten
    SP.forEach(([k, , , , , eats]) => { if (out[k] === 'up') eats.forEach(f => { if (!out[f]) out[f] = 'down'; }); });
    // a second pass: animals whose only remaining food has no food left
    SP.forEach(([k, , , , , eats]) => { if (!out[k] && eats.length && eats.every(f => out[f] === 'gone' || S.removed.has(f))) out[k] = 'gone'; else if (!out[k] && eats.some(f => out[f] === 'gone')) out[k] = 'down'; });
    return out;
  }

  // ---- energy pyramid ----
  const levels = () => [0, 1, 2, 3].map(i => S.E0 * Math.pow(S.pct / 100, i));

  // ---- predator–prey (RK4) ----
  const A = 0.6, B = 0.04, C = 0.5, D = 0.25, DT = 0.02;
  let series = null, key = '';
  function solve() {
    const k = S.x0 + ',' + S.y0; if (k === key) return series; key = k;
    let x = S.x0, y = S.y0; const pts = [[0, x, y]];
    const f = (x, y) => [A * x - B * x * y, D * B * x * y - C * y];
    for (let i = 1; i <= 40 / DT; i++) {
      const [a1, b1] = f(x, y), [a2, b2] = f(x + a1 * DT / 2, y + b1 * DT / 2), [a3, b3] = f(x + a2 * DT / 2, y + b2 * DT / 2), [a4, b4] = f(x + a3 * DT, y + b3 * DT);
      x += DT / 6 * (a1 + 2 * a2 + 2 * a3 + a4); y += DT / 6 * (b1 + 2 * b2 + 2 * b3 + b4);
      if (i % 5 === 0) pts.push([i * DT, x, y]);
    }
    return (series = pts);
  }
  const at = (t) => { const p = solve(); return p[Math.min(p.length - 1, Math.round(t / (DT * 5)))]; };

  function update() {
    const head = prim.el.querySelector('.mlx-card-title'), unit = prim.el.querySelector('.mlx-primary-unit');
    const rowsEl = prim.el.querySelectorAll('.mlx-row'), rows0 = prim.el.querySelectorAll('.mlx-row > span:first-child');
    rowsEl[0].style.display = S.view === 'web' ? '' : 'none';
    const rows = [rows0[1], rows0[2]];
    let cap, aria;
    if (S.view === 'web') {
      const s = byK[S.sel], eats = s[5], by = eaters(S.sel);
      head.textContent = L(T.level); unit.textContent = ''; prim.set(String(s[2] + 1)); ro.set('c', L(T.lv[s[2]]));
      rows[0].textContent = L(T.eats); rows[1].textContent = L(T.eatenBy);
      ro.set('a', eats.length ? eats.map(k => L(byK[k][1])).join(', ') : L(T.nothingE));
      ro.set('b', by.length ? by.map(k => L(byK[k][1])).join(', ') : L(T.nobody));
      bRem.textContent = L(S.removed.has(S.sel) ? T.back : T.remove);
      cap = S.removed.size ? T.capRem : T.capWeb;
      aria = L(s[1]) + ': ' + L(T.lv[s[2]]);
    } else if (S.view === 'pyr') {
      const lv = levels();
      head.textContent = L(T.topE); unit.textContent = 'kJ'; prim.set(num(lv[3], lv[3] < 10 ? 1 : 0));
      rows[0].textContent = L(T.pct); rows[1].textContent = L(T.lost);
      ro.set('a', S.pct + '%'); ro.set('b', (100 - S.pct) + '%');
      cap = T.capPyr; aria = lv.map(v => num(v, 1) + ' kJ').join(', ');
    } else {
      const p = at(S.t);
      head.textContent = L(T.year); unit.textContent = ''; prim.set(num(S.t, 0));
      rows[0].textContent = L(T.preyN); rows[1].textContent = L(T.predN);
      ro.set('a', num(p[1], 0)); ro.set('b', num(p[2], 0));
      bPlay.textContent = L(S.run ? T.pause : T.play);
      cap = T.capPP; aria = L(T.year) + ' ' + num(S.t, 0) + ': ' + num(p[1], 0) + ' / ' + num(p[2], 0);
    }
    ui.setCaption(cap);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + aria + '.');
    ui.cv.draw();
  }

  function tick(dt) { if (S.view === 'pp' && S.run) { S.t = Math.min(40, S.t + dt * 4); if (S.t >= 40) S.run = false; update(); } }
  MLX.loop(ui.cv.el, tick).start();
  MLX.onTheme(() => ui.cv.draw());

  let c, ctx, boxes = [];
  ui.cv.el.addEventListener('click', (e) => {
    if (S.view !== 'web') return;
    const r = ui.cv.el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const b = boxes.find(b => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
    if (b) { S.sel = b.k; sel.value = b.k; update(); }
  });
  const pal = () => c.light ? { up: '#1f8a3e', down: '#b45309', gone: '#b91c1c', sel: '#2563eb', prey: '#1f8a3e', pred: '#c2410c' } : { up: '#4acf6b', down: '#f5b23d', gone: '#f87171', sel: '#7cb3ff', prey: '#4acf6b', pred: '#f5a524' };
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    if (S.view === 'web') drawWeb(W, H); else if (S.view === 'pyr') drawPyr(W, H); else drawPP(W, H);
  }

  function drawWeb(W, H) {
    const P = pal(), ef = effects(), phone = W < 640;
    const bw = phone ? Math.min(78, (W - 28) / 4.25) : 112, bh = 30, padY = 26;
    const pos = (s) => ({ x: 14 + s[3] * (W - 28 - bw) , y: padY + s[4] * (H - 2 * padY - bh) });
    boxes = SP.map(s => Object.assign(pos(s), { w: bw, h: bh, k: s[0] }));
    const P2 = Object.fromEntries(boxes.map(b => [b.k, b]));
    // arrows: food → eater
    SP.forEach(s => s[5].forEach(f => {
      const a = P2[f], b = P2[s[0]], off = S.removed.has(f) || S.removed.has(s[0]);
      const x1 = a.x + bw / 2, y1 = a.y, x2 = b.x + bw / 2, y2 = b.y + bh;
      const hl = S.sel === f || S.sel === s[0];
      ctx.strokeStyle = off ? c.lineSoft : hl ? P.sel : c.lineHard; ctx.fillStyle = ctx.strokeStyle; ctx.lineWidth = hl ? 2 : 1.2;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      const ang = Math.atan2(y2 - y1, x2 - x1);
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - 8 * Math.cos(ang - 0.4), y2 - 8 * Math.sin(ang - 0.4)); ctx.lineTo(x2 - 8 * Math.cos(ang + 0.4), y2 - 8 * Math.sin(ang + 0.4)); ctx.closePath(); ctx.fill();
    }));
    SP.forEach(s => {
      const b = P2[s[0]], e = ef[s[0]], rem = e === 'removed';
      ctx.fillStyle = rem ? c.stage : s[2] === 0 ? c.accentSoft : c.lineSoft;
      ctx.strokeStyle = S.sel === s[0] ? P.sel : rem ? c.lineSoft : c.lineHard; ctx.lineWidth = S.sel === s[0] ? 2.5 : 1;
      if (rem) ctx.setLineDash([4, 3]);
      MLX.roundRect(ctx, b.x, b.y, bw, bh, 7); ctx.fill(); ctx.stroke(); ctx.setLineDash([]);
      text(ctx, s[1], b.x + bw / 2, b.y + 19, { size: phone ? 10 : 12, weight: 600, align: 'center', color: rem ? c.text3 : c.ink });
      if (e) {
        const col = e === 'up' ? P.up : e === 'down' ? P.down : e === 'gone' ? P.gone : c.text3;
        const lab = L(T[e]) + (e === 'up' ? ' ↑' : e === 'down' ? ' ↓' : '');
        text(ctx, lab, b.x + bw / 2, b.y + bh + 13, { size: 11, weight: 700, align: 'center', color: col });
      }
    });
    text(ctx, T.arrow, 10, H - 6, { size: 11, color: c.text3 });
  }

  function drawPyr(W, H) {
    const lv = levels(), cx = W / 2, top = 24, bot = H - 30, n = 4, lh = (bot - top) / n;
    const cols = c.light ? ['#86efac', '#fde68a', '#fdba74', '#fca5a5'] : ['#166534', '#854d0e', '#9a3412', '#991b1b'];
    const maxW = Math.min(W - 30, 560);
    for (let i = 0; i < n; i++) {
      const w = maxW * (1 - i * 0.22), y = bot - (i + 1) * lh;
      ctx.fillStyle = cols[i]; ctx.fillRect(cx - w / 2, y + 2, w, lh - 4);
      text(ctx, T.pl[i], cx, y + lh / 2 - 2, { size: W < 640 ? 11 : 13, weight: 600, align: 'center', color: c.light ? '#16181d' : '#f2f5f9' });
      text(ctx, num(lv[i], lv[i] < 10 ? 1 : 0) + ' kJ', cx, y + lh / 2 + 15, { size: 12, mono: true, weight: 700, align: 'center', color: c.light ? '#16181d' : '#f2f5f9' });
      if (i < n - 1 && W >= 520) {
        const xr = cx + w / 2 - 4;
        text(ctx, '→ ' + num(lv[i] - lv[i + 1], lv[i] < 100 ? 1 : 0) + ' kJ ' + (MLX.af ? 'hitte' : 'heat'), Math.min(W - 6, xr + 6 + 0), y + 4, { size: 11, align: 'right', color: c.text3 });
      }
    }
    text(ctx, L(T.sun) + ' → ', cx - maxW / 2, bot + 18, { size: 12, color: c.warn });
    text(ctx, T.notScale, W - 10, bot + 18, { size: 11, align: 'right', color: c.text3 });
  }

  function drawPP(W, H) {
    const P = pal(), pts = solve(), maxN = Math.ceil(Math.max(...pts.map(p => Math.max(p[1], p[2]))) * 1.1 / 10) * 10;
    const { X, Y, box } = MLX.axes(ctx, { x0: 8, y0: 8, w: W - 16, h: H - 16, xMin: 0, xMax: 40, yMin: 0, yMax: maxN, xTitle: L(T.years), yTitle: L(T.number) });
    const x1 = box.x1, y0 = box.y0;
    [[1, P.prey, T.preyN], [2, P.pred, T.predN]].forEach(([k, col, lab], j) => {
      ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.beginPath();
      pts.forEach((p, i) => { if (p[0] > S.t + 1e-9) return; i ? ctx.lineTo(X(p[0]), Y(p[k])) : ctx.moveTo(X(p[0]), Y(p[k])); });
      ctx.stroke();
      const p = at(S.t); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(X(p[0]), Y(p[k]), 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(x1 - 120, y0 + 4 + j * 18, 14, 3); text(ctx, lab, x1 - 100, y0 + 10 + j * 18, { size: 12, color: c.text2 });
    });
  }

  show();
  window.FoodWeb = { set: (o) => { Object.assign(S, o); show(); }, effects, levels, at, frames: (n) => { for (let i = 0; i < n; i++) tick(1 / 60); }, state: S };
});
