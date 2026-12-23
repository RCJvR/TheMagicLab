/* Gr9 Magnetism — three views.
 *  Bar magnets: one magnet, or two magnets facing N–S (attract), N–N or S–S (repel), with a gap slider. Each pole is a
 *    point source of field B = Σ q·r̂/r² (N = +1, S = −1), which is how the field outside a bar magnet looks. Field lines
 *    are traced from the N poles and end on S poles; "iron filings" draws short marks along the field instead. Tap or
 *    drag to move a compass: its N end points along the field. Between like poles there is a neutral point (B ≈ 0).
 *  Electromagnet: a coil on a cardboard tube or an iron core. Strength ∝ turns × current, and an iron core makes it
 *    many times stronger (here ×10, a simplified figure; real iron multiplies it by hundreds). Paper clips lifted grow
 *    with strength. Reversing the current swaps the poles (right-hand grip rule).
 *  Earth: Earth behaves as if a bar magnet sits inside it, tilted about 11° to the spin axis, with its S pole under the
 *    Arctic. That is why the N end of a compass needle points to geographic north.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text } = MLX;
  const T = {
    aria: { en: 'Magnetism simulator: field lines around bar magnets, an electromagnet, and Earth as a magnet', af: 'Magnetismesimulator: veldlyne om staafmagnete, ’n elektromagneet, en die Aarde as ’n magneet' },
    view: { en: 'View', af: 'Aansig' }, vBar: { en: 'Bar magnets', af: 'Staafmagnete' }, vEm: { en: 'Electromagnet', af: 'Elektromagneet' }, vEarth: { en: 'Earth', af: 'Aarde' },
    set: { en: 'Magnets', af: 'Magnete' }, one: { en: 'One', af: 'Een' }, ns: { en: 'N–S', af: 'N–S' }, nn: { en: 'N–N', af: 'N–N' }, ss: { en: 'S–S', af: 'S–S' },
    gap: { en: 'Gap between the magnets', af: 'Gaping tussen die magnete' }, show: { en: 'Show the field as', af: 'Wys die veld as' },
    lines: { en: 'Field lines', af: 'Veldlyne' }, fil: { en: 'Iron filings', af: 'Ystervylsel' },
    force: { en: 'Force between them', af: 'Krag tussen hulle' }, attract: { en: 'Attract', af: 'Trek aan' }, repel: { en: 'Repel', af: 'Stoot af' }, noF: { en: 'Only one magnet', af: 'Net een magneet' },
    atC: { en: 'Field at the compass', af: 'Veld by die kompas' }, strong: { en: 'strong', af: 'sterk' }, med: { en: 'medium', af: 'medium' }, weak: { en: 'weak', af: 'swak' }, vweak: { en: 'very weak', af: 'baie swak' },
    neutral: { en: 'neutral point', af: 'neutrale punt' }, tap: { en: 'tap or drag to move the compass', af: 'tik of sleep om die kompas te skuif' },
    turns: { en: 'Turns of wire', af: 'Windings draad' }, cur: { en: 'Current', af: 'Stroom' }, core: { en: 'Iron core inside the coil', af: 'Ysterkern binne die spoel' },
    rev: { en: 'Reverse the current', af: 'Keer die stroom om' }, str: { en: 'Strength', af: 'Sterkte' }, clips: { en: 'Paper clips lifted', af: 'Skuifspelde opgetel' },
    rightEnd: { en: 'Right-hand end', af: 'Regterkantste punt' }, nPole: { en: 'N pole', af: 'N-pool' }, sPole: { en: 'S pole', af: 'S-pool' },
    lat: { en: 'Compass position (latitude)', af: 'Kompasposisie (breedtegraad)' }, points: { en: 'Needle’s N end points', af: 'Naald se N-punt wys' },
    north: { en: 'north', af: 'noord' }, gN: { en: 'Geographic North Pole', af: 'Geografiese Noordpool' }, gS: { en: 'Geographic South Pole', af: 'Geografiese Suidpool' },
    mS: { en: 'magnetic S pole of Earth’s magnet', af: 'magnetiese S-pool van die Aarde se magneet' }, mN: { en: 'magnetic N pole', af: 'magnetiese N-pool' }, axis: { en: 'spin axis', af: 'rotasie-as' },
    capOne: { en: 'Field lines leave the N pole and enter the S pole. They are closest together, so the field is strongest, at the poles. They never cross.', af: 'Veldlyne verlaat die N-pool en gaan die S-pool binne. Hulle is die naaste aan mekaar, dus is die veld die sterkste, by die pole. Hulle kruis nooit.' },
    capNS: { en: 'Unlike poles attract: field lines run straight across the gap from N to S. The smaller the gap, the stronger the pull.', af: 'Ongelyke pole trek mekaar aan: veldlyne loop reguit oor die gaping van N na S. Hoe kleiner die gaping, hoe sterker die aantrekking.' },
    capLike: { en: 'Like poles repel: the field lines bend away from each other, and halfway between the poles there is a neutral point where the fields cancel.', af: 'Gelyke pole stoot mekaar af: die veldlyne buig weg van mekaar, en halfpad tussen die pole is daar ’n neutrale punt waar die velde mekaar kanselleer.' },
    capEm: { en: 'A current in a coil makes a magnetic field like a bar magnet’s. More turns, more current or an iron core make it stronger; switch the current off and the magnetism disappears.', af: '’n Stroom in ’n spoel maak ’n magneetveld soos dié van ’n staafmagneet. Meer windings, meer stroom of ’n ysterkern maak dit sterker; skakel die stroom af en die magnetisme verdwyn.' },
    capEarth: { en: 'Earth acts like a giant bar magnet. Its S pole lies near the geographic North Pole, so it pulls the N end of every compass needle towards the north.', af: 'Die Aarde tree op soos ’n reuse staafmagneet. Sy S-pool lê naby die geografiese Noordpool, dus trek dit die N-punt van elke kompasnaald na die noorde.' },
  };
  const S = { view: 'bar', set: 'ns', gap: 0.5, show: 'lines', cp: null, turns: 30, I: 2, core: true, dir: 1, lat: 30 };
  const RED = '#e5484d', BLUE = '#3b82f6';

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 340 : Math.max(340, Math.min(430, Math.round(w * 0.5))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.force, unit: '' });
  const ro = MLX.readout(prim.el, [['a', T.atC], ['b', T.clips], ['c', T.rightEnd]]);
  const rowEls = prim.el.querySelectorAll('.mlx-row'), rowLab = prim.el.querySelectorAll('.mlx-row > span:first-child');
  const head = prim.el.querySelector('.mlx-card-title'), unitEl = prim.el.querySelector('.mlx-primary-unit');
  const setRows = (labs) => labs.forEach((l, i) => { rowEls[i].style.display = l ? '' : 'none'; if (l) rowLab[i].textContent = L(l); });

  const cv = MLX.card(ui.side, T.view);
  const segV = MLX.seg(cv, { options: [['bar', T.vBar], ['em', T.vEm], ['earth', T.vEarth]], value: S.view, onChange: (v) => { S.view = v; S.cp = null; show(); } });
  const cB = MLX.card(ui.side, null);
  const segSet = MLX.seg(cB, { label: T.set, options: [['one', T.one], ['ns', T.ns], ['nn', T.nn], ['ss', T.ss]], value: S.set, onChange: (v) => { S.set = v; S.cp = null; gapWrap.style.display = v === 'one' ? 'none' : ''; update(); } });
  const gapWrap = MLX.h('div'); cB.appendChild(gapWrap);
  const slGap = MLX.slider(gapWrap, { label: T.gap, min: 0.15, max: 1, step: 0.05, value: S.gap, fmt: (v) => num(v * 8, 1) + ' cm', onInput: (v) => { S.gap = v; S.cp = null; update(); } });
  const segShow = MLX.seg(cB, { label: T.show, options: [['lines', T.lines], ['fil', T.fil]], value: S.show, onChange: (v) => { S.show = v; update(); } });
  const cE = MLX.card(ui.side, null);
  MLX.slider(cE, { label: T.turns, min: 0, max: 50, step: 5, value: S.turns, fmt: (v) => String(v), onInput: (v) => { S.turns = v; update(); } });
  MLX.slider(cE, { label: T.cur, min: 0, max: 5, step: 0.5, value: S.I, fmt: (v) => num(v, 1) + ' A', onInput: (v) => { S.I = v; update(); } });
  const chCore = MLX.check(cE, { label: T.core, value: S.core, onChange: (v) => { S.core = v; update(); } });
  const bE = MLX.h('div', { class: 'mlx-btns' }); cE.appendChild(bE);
  MLX.button(bE, T.rev, () => { S.dir = -S.dir; update(); });
  const cA = MLX.card(ui.side, null);
  const slLat = MLX.slider(cA, { label: T.lat, min: -80, max: 80, step: 5, value: S.lat, fmt: (v) => Math.abs(v) + '° ' + (v >= 0 ? 'N' : 'S'), onInput: (v) => { S.lat = v; update(); } });

  function show() { cB.style.display = S.view === 'bar' ? '' : 'none'; cE.style.display = S.view === 'em' ? '' : 'none'; cA.style.display = S.view === 'earth' ? '' : 'none'; update(); }

  // ---- field helpers ----
  const field = (P, x, y) => { let bx = 0, by = 0; for (const p of P) { const dx = x - p.x, dy = y - p.y, r2 = dx * dx + dy * dy + 4, r = Math.sqrt(r2); bx += p.q * dx / (r2 * r); by += p.q * dy / (r2 * r); } return [bx, by]; };
  function trace(P, x, y, W, H, inside) {
    const pts = [[x, y]];
    for (let k = 0; k < 1600; k++) {
      const [bx, by] = field(P, x, y), m = Math.hypot(bx, by); if (m < 1e-9) break;
      // midpoint step for smooth lines
      const hx = x + bx / m * 1.5, hy = y + by / m * 1.5, [cx2, cy2] = field(P, hx, hy), m2 = Math.hypot(cx2, cy2) || 1;
      x += cx2 / m2 * 3; y += cy2 / m2 * 3; pts.push([x, y]);
      if (x < -60 || x > W + 60 || y < -60 || y > H + 60) break;
      if (P.some(p => p.q < 0 && Math.hypot(x - p.x, y - p.y) < 5)) break;
      if (inside && k > 3 && inside(x, y)) break;
    }
    return pts;
  }
  function drawLines(P, W, H, mags, nPer, col, inside) {
    ctx.strokeStyle = col; ctx.lineWidth = 1.3; ctx.fillStyle = col;
    P.filter(p => p.q > 0).forEach(p => {
      const n = Math.max(0, Math.round(nPer * p.q / Math.max(...P.map(z => Math.abs(z.q)))));
      const rr = mags.length ? (mags[0].y1 - mags[0].y0) / 2 + 3 : 7, nA = mags.length ? n * 2 : n;
      for (let i = 0; i < nA; i++) {
        const a = (i + 0.5) / nA * Math.PI * 2, sx = p.x + Math.cos(a) * rr, sy = p.y + Math.sin(a) * rr;
        if (mags.some(m => inRect(m, sx, sy))) continue;
        const pts = trace(P, sx, sy, W, H, inside || (mags.length ? (x, y) => mags.some(m => inRect(m, x, y)) : null)); if (pts.length < 4) continue;
        ctx.beginPath(); pts.forEach(([x, y], j) => j ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
        // arrow halfway along the visible part
        const vis = pts.filter(([x, y]) => x > 0 && x < W && y > 0 && y < H), j = Math.floor(vis.length / 2);
        if (vis.length > 12) { const [x0, y0] = vis[j - 2], [x1, y1] = vis[j + 2]; arrow(x1, y1, Math.atan2(y1 - y0, x1 - x0)); }
      }
    });
  }
  const arrow = (x, y, a) => { ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 5, y + Math.sin(a) * 5); ctx.lineTo(x + Math.cos(a + 2.5) * 5, y + Math.sin(a + 2.5) * 5); ctx.lineTo(x + Math.cos(a - 2.5) * 5, y + Math.sin(a - 2.5) * 5); ctx.closePath(); ctx.fill(); };
  const inRect = (m, x, y) => x > m.x0 && x < m.x1 && y > m.y0 && y < m.y1;
  function drawFilings(P, W, H, mags, ref) {
    const step = 12;
    for (let y = step / 2; y < H; y += step) for (let x = step / 2; x < W; x += step) {
      const jx = x + ((x * 7 + y * 13) % 5) - 2, jy = y + ((x * 11 + y * 3) % 5) - 2;
      if (mags.some(m => inRect(m, jx, jy))) continue;
      const [bx, by] = field(P, jx, jy), mm = Math.hypot(bx, by); if (!mm) continue;
      const a = Math.min(1, Math.sqrt(mm / ref)); if (a < 0.08) continue;
      ctx.strokeStyle = c.light ? 'rgba(30,41,59,' + a + ')' : 'rgba(226,232,240,' + a + ')'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(jx - bx / mm * 4, jy - by / mm * 4); ctx.lineTo(jx + bx / mm * 4, jy + by / mm * 4); ctx.stroke();
    }
  }
  function drawMagnet(m) { // m: x0,x1,y0,y1, nLeft (true = N on the left)
    const xm = (m.x0 + m.x1) / 2, h = m.y1 - m.y0;
    ctx.fillStyle = m.nLeft ? RED : BLUE; ctx.fillRect(m.x0, m.y0, xm - m.x0, h);
    ctx.fillStyle = m.nLeft ? BLUE : RED; ctx.fillRect(xm, m.y0, m.x1 - xm, h);
    ctx.strokeStyle = c.light ? '#1e293b' : '#0b0f14'; ctx.lineWidth = 1.5; ctx.strokeRect(m.x0, m.y0, m.x1 - m.x0, h);
    text(ctx, m.nLeft ? 'N' : 'S', m.x0 + 12, m.y0 + h / 2 + 5, { size: 15, weight: 800, align: 'center', color: '#fff' });
    text(ctx, m.nLeft ? 'S' : 'N', m.x1 - 12, m.y0 + h / 2 + 5, { size: 15, weight: 800, align: 'center', color: '#fff' });
  }
  const magPoles = (m, q = 1) => [{ x: m.x0 + 7, y: (m.y0 + m.y1) / 2, q: m.nLeft ? q : -q }, { x: m.x1 - 7, y: (m.y0 + m.y1) / 2, q: m.nLeft ? -q : q }];
  function drawCompass(P, x, y, r = 14) {
    const [bx, by] = field(P, x, y), a = Math.atan2(by, bx);
    ctx.fillStyle = c.light ? '#ffffff' : '#1f2630'; ctx.strokeStyle = c.ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const tip = (s, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * s * (r - 3), y + Math.sin(a) * s * (r - 3)); ctx.lineTo(x + Math.cos(a + Math.PI / 2) * 3.5, y + Math.sin(a + Math.PI / 2) * 3.5); ctx.lineTo(x + Math.cos(a - Math.PI / 2) * 3.5, y + Math.sin(a - Math.PI / 2) * 3.5); ctx.closePath(); ctx.fill(); };
    tip(1, RED); tip(-1, c.light ? '#94a3b8' : '#cbd5e1');
    return Math.hypot(bx, by);
  }

  // ---- geometry for the bar-magnet view (shared by draw and the readouts) ----
  let geo = null;
  function barGeo(W, H) {
    const small = W < 640, h = small ? 26 : 32, cy = H / 2;
    if (S.set === 'one') { const Lm = Math.min(W * 0.36, 200); return [{ x0: W / 2 - Lm / 2, x1: W / 2 + Lm / 2, y0: cy - h / 2, y1: cy + h / 2, nLeft: false }]; }
    const Lm = Math.min(W * 0.26, 170), g = 20 + S.gap * (W - 2 * Lm - 40) * 0.9;
    const A = { x0: W / 2 - g / 2 - Lm, x1: W / 2 - g / 2, y0: cy - h / 2, y1: cy + h / 2 }, B = { x0: W / 2 + g / 2, x1: W / 2 + g / 2 + Lm, y0: cy - h / 2, y1: cy + h / 2 };
    if (S.set === 'ns') { A.nLeft = false; B.nLeft = false; } else if (S.set === 'nn') { A.nLeft = false; B.nLeft = true; } else { A.nLeft = true; B.nLeft = false; }
    return [A, B];
  }
  const emStrength = () => S.turns * S.I * (S.core ? 1 : 0.1) / 250;   // 0 … 1

  function strengthWord(m, ref) { const k = m / ref; return k > 1 ? T.strong : k > 0.25 ? T.med : k > 0.05 ? T.weak : T.vweak; }
  let lastB = 0, lastRef = 1;
  function update() {
    let cap;
    if (S.view === 'bar') {
      head.textContent = L(T.force); prim.set(L(S.set === 'one' ? T.noF : S.set === 'ns' ? T.attract : T.repel)); unitEl.textContent = '';
      setRows([T.atC, null, null]);
      cap = S.set === 'one' ? T.capOne : S.set === 'ns' ? T.capNS : T.capLike;
    } else if (S.view === 'em') {
      const s = emStrength();
      head.textContent = L(T.str); prim.set(Math.round(s * 100) + ''); unitEl.textContent = '%';
      setRows([null, T.clips, T.rightEnd]);
      ro.set('b', String(Math.floor(s * 12))); ro.set('c', s > 0 ? L(S.dir > 0 ? T.nPole : T.sPole) : '—');
      cap = T.capEm;
    } else {
      head.textContent = L(T.points); prim.set(L(T.north)); unitEl.textContent = '';
      setRows([null, null, null]);
      cap = T.capEarth;
    }
    ui.setCaption(cap);
    ui.cv.draw();
    if (S.view === 'bar') ro.set('a', L(strengthWord(lastB, lastRef)));
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + prim.el.innerText.replace(/\n+/g, ', ') + '.');
  }

  let c, ctx, cache = { key: '', img: null };
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    if (S.view === 'bar') drawBar(W, H); else if (S.view === 'em') drawEm(W, H); else drawEarth(W, H);
  }
  const lineCol = () => c.light ? 'rgba(71,85,105,0.85)' : 'rgba(203,213,225,0.75)';

  function drawBar(W, H) {
    const mags = barGeo(W, H); geo = mags;
    const P = mags.flatMap(m => magPoles(m));
    if (S.show === 'lines') drawLines(P, W, H, mags, W < 640 ? 12 : 16, lineCol());
    else drawFilings(P, W, H, mags, 1 / 900);
    mags.forEach(drawMagnet);
    // neutral point between like poles
    if (S.set === 'nn' || S.set === 'ss') {
      const x = W / 2, y = H / 2;
      ctx.strokeStyle = c.warn; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.stroke();
      text(ctx, T.neutral, x, y - 26, { size: 11, weight: 700, align: 'center', color: c.warn });
    }
    if (!S.cp) S.cp = { x: 0.5, y: 0.2 };
    lastRef = 1 / 900; lastB = drawCompass(P, S.cp.x * W, S.cp.y * H);
    text(ctx, T.tap, W / 2, H - 10, { size: 11, align: 'center', color: c.text3 });
  }

  function drawEm(W, H) {
    const s = emStrength(), small = W < 640, Lc = Math.min(W * 0.46, 260), hc = small ? 30 : 38, cx0 = W / 2 - Lc / 2, cy = H * 0.4;
    const m = { x0: cx0, x1: cx0 + Lc, y0: cy - hc / 2, y1: cy + hc / 2, nLeft: S.dir < 0 };
    const P = s > 0 ? magPoles(m, s) : [];
    if (s > 0.01) drawLines(P, W, H, [m], Math.round(4 + 12 * s), lineCol());
    // core or tube
    ctx.fillStyle = S.core ? (c.light ? '#9ca3af' : '#6b7280') : (c.light ? '#e7d3a8' : '#8a6d3b'); ctx.fillRect(m.x0, m.y0, Lc, hc);
    text(ctx, S.core ? { en: 'iron core', af: 'ysterkern' } : { en: 'cardboard tube', af: 'kartonbuis' }, W / 2, m.y0 - 8, { size: 11, align: 'center', color: c.text2 });
    // coil turns (drawn count capped for clarity)
    const nDraw = Math.min(S.turns, small ? 14 : 22);
    ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2.2;
    for (let i = 0; i < nDraw; i++) { const x = m.x0 + 10 + (Lc - 20) * (nDraw === 1 ? 0.5 : i / (nDraw - 1)); ctx.beginPath(); ctx.ellipse(x, cy, 4, hc / 2 + 5, 0, 0, Math.PI * 2); ctx.stroke(); }
    // current arrows on the front of the coil (down on the front when the right-hand end is N)
    if (S.I > 0 && S.turns > 0) { ctx.fillStyle = c.accent; [0.25, 0.5, 0.75].forEach(f => arrow(m.x0 + Lc * f + 6, cy, S.dir > 0 ? Math.PI / 2 : -Math.PI / 2)); }
    // poles
    if (s > 0) {
      text(ctx, S.dir > 0 ? 'S' : 'N', m.x0 - 14, cy + 5, { size: 16, weight: 800, align: 'center', color: S.dir > 0 ? BLUE : RED });
      text(ctx, S.dir > 0 ? 'N' : 'S', m.x1 + 14, cy + 5, { size: 16, weight: 800, align: 'center', color: S.dir > 0 ? RED : BLUE });
    }
    // battery and wires
    const by = H - 34, bx = W / 2;
    ctx.strokeStyle = c.ink; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(m.x0 + 10, cy + hc / 2 + 5); ctx.lineTo(m.x0 + 10, by); ctx.lineTo(bx - 12, by); ctx.moveTo(bx + 12, by); ctx.lineTo(m.x1 - 10, by); ctx.lineTo(m.x1 - 10, cy + hc / 2 + 5); ctx.stroke();
    ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx - 4, by - 14); ctx.lineTo(bx - 4, by + 14); ctx.stroke(); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(bx + 5, by - 8); ctx.lineTo(bx + 5, by + 8); ctx.stroke();
    // long thin plate = +; place + on the side the current leaves from
    text(ctx, S.dir > 0 ? '+ −' : '− +', bx, by - 20, { size: 12, weight: 700, align: 'center', color: c.text2 });
    text(ctx, num(S.I, 1) + ' A', bx, by + 28, { size: 11, mono: true, align: 'center', color: c.text2 });
    // paper clips under the N/S end on the right
    const n = Math.floor(s * 12);
    ctx.strokeStyle = c.light ? '#64748b' : '#cbd5e1'; ctx.lineWidth = 1.5;
    for (let i = 0; i < n; i++) { const x = m.x1 - 6 + (i % 2) * 6, y = m.y1 + 8 + i * 9; if (y > by - 22) break; MLX.roundRect(ctx, x - 3, y, 6, 10, 3); ctx.stroke(); }
  }

  function drawEarth(W, H) {
    const R = Math.min(W * 0.3, H * 0.33), cx = W / 2, cy = H / 2 + 4, tilt = 11 * Math.PI / 180;
    const ux = Math.sin(tilt), uy = -Math.cos(tilt), d = R * 0.35;   // unit vector towards the Arctic end of the inner magnet
    const P = [{ x: cx + ux * d, y: cy + uy * d, q: -1 }, { x: cx - ux * d, y: cy - uy * d, q: 1 }];   // S pole under the Arctic, N under Antarctica
    drawLines(P, W, H, [], W < 640 ? 14 : 18, lineCol());
    ctx.fillStyle = c.light ? 'rgba(59,130,246,0.85)' : 'rgba(37,99,235,0.85)'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c.light ? 'rgba(34,197,94,0.8)' : 'rgba(22,163,74,0.8)';
    [[-0.3, -0.35, 0.32, 0.25], [0.25, 0.1, 0.22, 0.4], [-0.25, 0.35, 0.18, 0.28]].forEach(([dx, dy, rx, ry]) => { ctx.beginPath(); ctx.ellipse(cx + dx * R, cy + dy * R, rx * R, ry * R, 0.4, 0, Math.PI * 2); ctx.fill(); });
    // the imaginary bar magnet
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(tilt); const bw = 12, bl = d + 8;
    ctx.fillStyle = BLUE; ctx.fillRect(-bw / 2, -bl, bw, bl); ctx.fillStyle = RED; ctx.fillRect(-bw / 2, 0, bw, bl);
    text(ctx, 'S', 0, -bl + 12, { size: 10, weight: 800, align: 'center', color: '#fff' }); text(ctx, 'N', 0, bl - 3, { size: 10, weight: 800, align: 'center', color: '#fff' }); ctx.restore();
    // spin axis
    ctx.strokeStyle = c.text2; ctx.setLineDash([4, 4]); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx, cy - R - 22); ctx.lineTo(cx, cy + R + 22); ctx.stroke(); ctx.setLineDash([]);
    text(ctx, T.gN, cx, cy - R - 28, { size: 12, weight: 700, align: 'center', color: c.ink });
    text(ctx, T.gS, cx, cy + R + 38, { size: 12, weight: 700, align: 'center', color: c.ink });
    if (W >= 640) text(ctx, T.mS, cx + ux * d + 16, cy + uy * d - 4, { size: 11, color: '#fff' });
    // compass on the surface, right-hand side at the chosen latitude
    const la = S.lat * Math.PI / 180, px = cx + Math.cos(la) * (R + 18), py = cy - Math.sin(la) * (R + 18);
    drawCompass(P, px, py, 12);
  }

  // tap or drag to move the compass (bar view)
  let dragging = false;
  const toCanvas = (e) => { const r = ui.cv.el.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height }; };
const toFrac = (p) => ({ x: p.x / p.w, y: p.y / p.h });
  ui.cv.el.addEventListener('pointerdown', (e) => { if (S.view !== 'bar') return; const p = toCanvas(e); const r0 = ui.cv.el.getBoundingClientRect(); if (S.cp && Math.hypot(p.x - S.cp.x * r0.width, p.y - S.cp.y * r0.height) < 26 && e.pointerType === 'mouse') { dragging = true; ui.cv.el.setPointerCapture(e.pointerId); } });
  ui.cv.el.addEventListener('pointermove', (e) => { if (!dragging) return; S.cp = toFrac(toCanvas(e)); update(); });
  ui.cv.el.addEventListener('pointerup', () => { dragging = false; });
  ui.cv.el.addEventListener('click', (e) => { if (S.view !== 'bar') return; S.cp = toFrac(toCanvas(e)); update(); });
  MLX.onTheme(() => update());

  window.Magnetism = { S, update, field, set(o) { Object.assign(S, o); if (o.view) segV.set(o.view); if (o.set) { segSet.set(o.set); gapWrap.style.display = o.set === 'one' ? 'none' : ''; } if (o.gap) slGap.set(o.gap); if (o.show) segShow.set(o.show); if ('core' in o) chCore.set(o.core); if ('lat' in o) slLat.set(o.lat); show(); } };
  show();
});
