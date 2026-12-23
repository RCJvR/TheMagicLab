/* Gr9 Climate change — three views.
 *  Evidence: carbon dioxide (ppm) against one other measurement, 1880–2024, drawn up to the chosen year (Play runs it).
 *    Values are rounded and smoothed from public records: CO₂ from ice cores, then the Mauna Loa observatory (NOAA);
 *    temperature = global average compared with 1880–1900 (NASA GISTEMP, about +1,2 °C by 2020); sea level rise
 *    since 1900 (about 21 cm by 2020, as the lesson says); Arctic sea ice in September (satellites from 1979, about
 *    40% less by 2012–2024). A graph that rises together shows a link; the physics of the greenhouse effect explains it.
 *  The future: warming by 2081–2100 for three emission paths, IPCC (2021) best estimates: very low emissions about
 *    1,4 °C, middle path 2,7 °C, very high 4,4 °C, with typical consequences for each.
 *  Sort it: decide whether each card is a cause, a piece of evidence, a consequence or a solution.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text } = MLX;
  const T = {
    aria: { en: 'Climate change simulator: graphs of the evidence since 1880, warming for three futures, and a sorting game', af: 'Klimaatsveranderingsimulator: grafieke van die bewyse sedert 1880, verwarming vir drie toekomste, en ’n sorteerspeletjie' },
    view: { en: 'View', af: 'Aansig' }, vEv: { en: 'Evidence', af: 'Bewyse' }, vFut: { en: 'The future', af: 'Die toekoms' }, vSort: { en: 'Sort it', af: 'Sorteer dit' },
    year: { en: 'Year', af: 'Jaar' }, play: { en: 'Play', af: 'Speel' }, pause: { en: 'Pause', af: 'Pouseer' },
    co2: { en: 'Carbon dioxide', af: 'Koolstofdioksied' }, ppm: { en: 'ppm', af: 'dpm' },
    with: { en: 'Compare CO₂ with', af: 'Vergelyk CO₂ met' }, tmp: { en: 'Temperature', af: 'Temperatuur' }, sea: { en: 'Sea level', af: 'Seevlak' }, ice: { en: 'Arctic ice', af: 'Arktiese ys' },
    tmpL: { en: 'Warming since 1880–1900', af: 'Verwarming sedert 1880–1900' }, seaL: { en: 'Sea level rise since 1900', af: 'Seevlakstyging sedert 1900' }, iceL: { en: 'Arctic sea ice in September', af: 'Arktiese see-ys in September' },
    noIce: { en: 'no satellite data before 1979', af: 'geen satellietdata voor 1979 nie' }, mkm2: { en: 'million km²', af: 'miljoen km²' },
    pre: { en: 'Pre-industrial CO₂', af: 'Voor-industriële CO₂' }, rise: { en: 'CO₂ increase since 1880', af: 'CO₂-toename sedert 1880' },
    path: { en: 'Emissions from now on', af: 'Vrystellings van nou af' }, low: { en: 'Cut fast', af: 'Sny vinnig' }, mid: { en: 'Middle path', af: 'Middelpad' }, high: { en: 'Keep rising', af: 'Hou aan styg' },
    by2100: { en: 'Warming by 2081–2100', af: 'Verwarming teen 2081–2100' }, what: { en: 'What it means', af: 'Wat dit beteken' },
    sNow: { en: 'today', af: 'vandag' }, xYear: { en: 'Year', af: 'Jaar' }, yTmp: { en: 'Warming (°C)', af: 'Verwarming (°C)' },
    cause: { en: 'Cause', af: 'Oorsaak' }, evid: { en: 'Evidence', af: 'Bewys' }, cons: { en: 'Consequence', af: 'Gevolg' }, sol: { en: 'Solution', af: 'Oplossing' },
    card: { en: 'Card', af: 'Kaart' }, of: { en: 'of', af: 'van' }, score: { en: 'Correct so far', af: 'Tot dusver reg' }, again: { en: 'Start again', af: 'Begin weer' },
    right: { en: 'Correct!', af: 'Reg!' }, wrong: { en: 'Not quite: this is a', af: 'Nie heeltemal nie: dit is ’n' }, done: { en: 'All sorted!', af: 'Alles gesorteer!' },
    capEv: { en: 'Since about 1950 carbon dioxide and the global temperature have risen together, while sea level rose and Arctic ice shrank. The greenhouse effect explains why more CO₂ means more trapped heat.', af: 'Sedert sowat 1950 het koolstofdioksied en die globale temperatuur saam gestyg, terwyl die seevlak gestyg en die Arktiese ys gekrimp het. Die kweekhuiseffek verduidelik waarom meer CO₂ meer vasgevange hitte beteken.' },
    capFut: { en: 'How warm the world gets depends on how much greenhouse gas we still release. Every tenth of a degree avoided means fewer heatwaves, droughts and floods.', af: 'Hoe warm die wêreld word, hang af van hoeveel kweekhuisgas ons nog vrystel. Elke tiende van ’n graad wat vermy word, beteken minder hittegolwe, droogtes en oorstromings.' },
    capSort: { en: 'Causes add greenhouse gases, evidence shows the climate is changing, consequences are what happens as a result, and solutions reduce the warming.', af: 'Oorsake voeg kweekhuisgasse by, bewyse wys dat die klimaat verander, gevolge is wat as gevolg daarvan gebeur, en oplossings verminder die verwarming.' },
  };
  // [year, CO₂ ppm, warming °C vs 1880–1900, sea level cm vs 1900, Arctic Sept ice million km² (null before 1979)]
  const D = [[1880, 291, 0.0, -2, null], [1890, 294, -0.1, -1, null], [1900, 296, 0.0, 0, null], [1910, 300, -0.2, 2, null], [1920, 303, -0.05, 3, null],
    [1930, 307, 0.05, 5, null], [1940, 311, 0.25, 7, null], [1950, 311, 0.1, 8, null], [1960, 317, 0.17, 10, null], [1970, 326, 0.2, 11, null],
    [1979, 337, 0.3, 12, 7.1], [1985, 346, 0.35, 13, 6.9], [1990, 354, 0.55, 14, 6.2], [1995, 361, 0.6, 15, 6.1], [2000, 370, 0.65, 16, 6.3],
    [2005, 380, 0.85, 17, 5.5], [2007, 384, 0.85, 18, 4.3], [2010, 390, 0.9, 18, 4.9], [2012, 394, 0.9, 19, 3.6], [2015, 401, 1.1, 20, 4.6],
    [2020, 414, 1.2, 21, 4.0], [2024, 424, 1.45, 23, 4.3]];
  const at = (y, k) => { let a = D[0], b = D[D.length - 1]; for (let i = 1; i < D.length; i++) if (D[i][0] >= y) { a = D[i - 1]; b = D[i]; break; } if (a[k] == null || b[k] == null) return b[k] != null && y >= b[0] ? b[k] : null; return a[k] + (b[k] - a[k]) * (y - a[0]) / (b[0] - a[0] || 1); };
  const SER = { tmp: [2, T.tmpL, -0.4, 1.6, '°C', '#f87171'], sea: [3, T.seaL, -5, 25, 'cm', '#38bdf8'], ice: [4, T.iceL, 0, 8, '', '#e2e8f0'] };
  const FUT = {
    low: [1.4, { en: 'Warming stops near 1.5 °C. Heatwaves are more common than today, but most coral reefs and ice sheets can still be saved.', af: 'Verwarming stop naby 1,5 °C. Hittegolwe is meer algemeen as vandag, maar die meeste koraalriwwe en ysplate kan nog gered word.' }, '#4ade80'],
    mid: [2.7, { en: 'Extreme heat days become several times more common, most coral reefs die and sea level keeps rising for centuries. Southern Africa gets hotter and drier.', af: 'Uiterste hittedae word etlike kere meer algemeen, die meeste koraalriwwe sterf en die seevlak styg vir eeue. Suider-Afrika word warmer en droër.' }, '#fbbf24'],
    high: [4.4, { en: 'Severe droughts and heat make some regions very hard to live in, many species die out and sea level could rise by about a metre by 2100.', af: 'Erge droogtes en hitte maak sommige streke baie moeilik om in te woon, baie spesies sterf uit en die seevlak kan teen 2100 met sowat ’n meter styg.' }, '#f87171'],
  };
  const CARDS = [
    [{ en: 'Burning coal in power stations', af: 'Steenkool verbrand in kragstasies' }, 'cause'],
    [{ en: 'Cutting down and burning forests', af: 'Woude afkap en verbrand' }, 'cause'],
    [{ en: 'Methane from cattle and landfills', af: 'Metaan van beeste en stortingsterreine' }, 'cause'],
    [{ en: 'Arctic sea ice has shrunk by about 40% since 1979', af: 'Arktiese see-ys het sedert 1979 met sowat 40% gekrimp' }, 'evid'],
    [{ en: 'Sea level is about 21 cm higher than in 1900', af: 'Die seevlak is sowat 21 cm hoër as in 1900' }, 'evid'],
    [{ en: 'Glaciers around the world are retreating', af: 'Gletsers regoor die wêreld trek terug' }, 'evid'],
    [{ en: 'Coral reefs bleach and die', af: 'Koraalriwwe verbleik en sterf' }, 'cons'],
    [{ en: 'Longer droughts hit farms and water supplies', af: 'Langer droogtes tref plase en watervoorrade' }, 'cons'],
    [{ en: 'Low-lying coastal towns flood more often', af: 'Laagliggende kusdorpe oorstroom meer gereeld' }, 'cons'],
    [{ en: 'Building solar and wind farms', af: 'Son- en windplase bou' }, 'sol'],
    [{ en: 'Planting trees and protecting forests', af: 'Bome plant en woude beskerm' }, 'sol'],
    [{ en: 'Using public transport instead of cars', af: 'Openbare vervoer in plaas van motors gebruik' }, 'sol'],
  ];
  const S = { view: 'ev', y: 2024, ser: 'tmp', play: false, fut: 'mid', order: [], i: 0, ok: 0, msg: null, bad: false, last: null };

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 360 : Math.max(340, Math.min(420, Math.round(w * 0.5))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.co2, unit: '' });
  const ro = MLX.readout(prim.el, [['a', T.tmpL], ['b', T.seaL], ['c', T.iceL], ['d', T.rise]]);
  const rowEls = prim.el.querySelectorAll('.mlx-row'), rowLab = prim.el.querySelectorAll('.mlx-row > span:first-child');
  const head = prim.el.querySelector('.mlx-card-title'), unitEl = prim.el.querySelector('.mlx-primary-unit');
  const setRows = (labs) => labs.forEach((l, i) => { rowEls[i].style.display = l ? '' : 'none'; if (l) rowLab[i].textContent = L(l); });

  const cv = MLX.card(ui.side, T.view);
  const segV = MLX.seg(cv, { options: [['ev', T.vEv], ['fut', T.vFut], ['sort', T.vSort]], value: S.view, onChange: (v) => { S.view = v; S.play = false; show(); } });
  const cE = MLX.card(ui.side, null);
  const slY = MLX.slider(cE, { label: T.year, min: 1880, max: 2024, step: 1, value: S.y, fmt: (v) => String(v), onInput: (v) => { S.y = v; S.play = false; update(); } });
  const segS = MLX.seg(cE, { label: T.with, options: [['tmp', T.tmp], ['sea', T.sea], ['ice', T.ice]], value: S.ser, onChange: (v) => { S.ser = v; update(); } });
  const bE = MLX.h('div', { class: 'mlx-btns' }); cE.appendChild(bE);
  const bPlay = MLX.button(bE, T.play, () => { if (!S.play && S.y >= 2024) S.y = 1880; S.play = !S.play; update(); }, 'primary');
  const cF = MLX.card(ui.side, null);
  const segF = MLX.seg(cF, { label: T.path, options: [['low', T.low], ['mid', T.mid], ['high', T.high]], value: S.fut, onChange: (v) => { S.fut = v; update(); } });
  const cS = MLX.card(ui.side, null);
  const sMsg = MLX.h('p', { 'aria-live': 'polite' }); sMsg.style.cssText = 'margin:0 0 10px;font-size:14px;line-height:1.45;min-height:1.4em'; cS.appendChild(sMsg);
  const bS = MLX.h('div', { class: 'mlx-btns', style: 'flex-wrap:wrap' }); cS.appendChild(bS);
  const KINDS = [['cause', T.cause], ['evid', T.evid], ['cons', T.cons], ['sol', T.sol]];
  KINDS.forEach(([k, lab]) => MLX.button(bS, lab, () => sortTap(k)));
  const bS2 = MLX.h('div', { class: 'mlx-btns' }); cS.appendChild(bS2);
  MLX.button(bS2, T.again, () => { newSort(); update(); });

  function newSort() { S.order = CARDS.map((_, i) => i).sort(() => Math.random() - 0.5); S.i = 0; S.ok = 0; S.res = []; S.msg = null; S.bad = false; S.last = null; }
  function sortTap(k) {
    if (S.i >= CARDS.length) return;
    const cd = CARDS[S.order[S.i]], ok = cd[1] === k;
    if (ok) S.ok++; S.res[S.i] = ok;
    S.last = { card: cd, ok }; S.msg = ok ? L(T.right) : L(T.wrong) + ' ' + L(KINDS.find(x => x[0] === cd[1])[1]).toLowerCase() + '.'; S.bad = !ok; S.i++;
    if (S.i >= CARDS.length) S.msg += '  ' + L(T.done);
    update();
  }
  newSort();

  function show() {
    cE.style.display = S.view === 'ev' ? '' : 'none'; cF.style.display = S.view === 'fut' ? '' : 'none'; cS.style.display = S.view === 'sort' ? '' : 'none';
    update();
  }
  const fmtV = (k, v) => v == null ? '—' : k === 'tmp' ? (v >= 0 ? '+' : '−') + num(Math.abs(v), 1) + ' °C' : k === 'sea' ? (v >= 0 ? '+' : '−') + num(Math.abs(v), 0) + ' cm' : num(v, 1) + ' ' + L(T.mkm2);

  function update() {
    let cap;
    if (S.view === 'ev') {
      head.textContent = L(T.co2) + ' (' + S.y + ')'; prim.set(num(at(S.y, 1), 0)); unitEl.textContent = L(T.ppm);
      setRows([T.tmpL, T.seaL, T.iceL, T.rise]);
      ro.set('a', fmtV('tmp', at(S.y, 2))); ro.set('b', fmtV('sea', at(S.y, 3)));
      ro.set('c', S.y < 1979 ? L(T.noIce) : fmtV('ice', at(S.y, 4)));
      ro.set('d', '+' + num((at(S.y, 1) / 291 - 1) * 100, 0) + '%');
      bPlay.textContent = L(S.play ? T.pause : T.play);
      cap = T.capEv;
    } else if (S.view === 'fut') {
      const f = FUT[S.fut];
      head.textContent = L(T.by2100); prim.set('+' + num(f[0], 1)); unitEl.textContent = '°C';
      setRows([T.what, null, null, null]); ro.set('a', L(f[1]));
      cap = T.capFut;
    } else {
      const done = S.i >= CARDS.length;
      head.textContent = L(T.card) + ' ' + Math.min(S.i + 1, CARDS.length) + ' ' + L(T.of) + ' ' + CARDS.length;
      prim.set(S.ok + '/' + S.i); unitEl.textContent = '';
      setRows([null, null, null, null]);
      sMsg.textContent = S.msg || L({ en: 'Is this card a cause, evidence, a consequence or a solution?', af: 'Is hierdie kaart ’n oorsaak, ’n bewys, ’n gevolg of ’n oplossing?' });
      sMsg.style.color = S.msg ? (S.bad ? (MLX.colors().light ? '#a86a00' : '#f5b23d') : (MLX.colors().light ? '#1f8a3e' : '#4acf6b')) : '';
      [...bS.children].forEach(b => { b.disabled = done; });
      cap = T.capSort;
    }
    ui.setCaption(cap);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + prim.el.innerText.replace(/\n+/g, ', ') + '.');
    ui.cv.draw();
  }

  let acc = 0;
  MLX.loop(ui.cv.el, (dt) => {
    if (S.view !== 'ev' || !S.play) return;
    acc += dt * 12; if (acc < 1) return;
    S.y = Math.min(2024, S.y + Math.floor(acc)); acc %= 1; slY.set(S.y);
    if (S.y >= 2024) S.play = false;
    update();
  }).start();
  MLX.onTheme(() => update());

  let c, ctx;
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    if (S.view === 'ev') drawEv(W, H); else if (S.view === 'fut') drawFut(W, H); else drawSort(W, H);
  }

  function drawEv(W, H) {
    const s = SER[S.ser], small = W < 640, padR = small ? 40 : 52;
    const ax = MLX.axes(ctx, { x0: 4, y0: 14, w: W - padR, h: H - 20, xMin: 1880, xMax: 2024, yMin: 280, yMax: 430, xTitle: T.xYear, yTitle: { en: 'CO₂ (ppm)', af: 'CO₂ (dpm)' }, xTicks: small ? 3 : 6, yTicks: 5, fmtX: (v) => String(Math.round(v)) });
    const { X, Y, box } = ax;
    // right axis for the second series
    const Y2 = (v) => box.y1 - (v - s[2]) / (s[3] - s[2]) * (box.y1 - box.y0);
    const tk = MLX.ticks(s[2], s[3], 4).values;
    tk.forEach(v => text(ctx, (S.ser === 'ice' ? num(v, 0) : (v > 0 ? '+' : v < 0 ? '−' : '') + num(Math.abs(v), S.ser === 'tmp' ? 1 : 0)), box.x1 + 6, Y2(v) + 4, { size: 11, mono: true, color: s[5] === '#e2e8f0' ? c.text2 : s[5] }));
    ctx.save(); ctx.translate(W - 6, (box.y0 + box.y1) / 2); ctx.rotate(-Math.PI / 2);
    text(ctx, L(s[1]) + (s[4] ? ' (' + s[4] + ')' : ' (' + L(T.mkm2) + ')'), 0, 0, { size: 11, align: 'center', color: c.text2 }); ctx.restore();
    // pre-industrial CO₂ line
    ctx.strokeStyle = c.lineHard; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(box.x0, Y(280)); ctx.lineTo(box.x1, Y(280)); ctx.stroke(); ctx.setLineDash([]);
    // lines up to the chosen year
    const line = (k, col, Yf) => {
      ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.beginPath(); let started = false;
      for (let y = 1880; y <= S.y; y++) { const v = at(y, k); if (v == null) { started = false; continue; } const px = X(y), py = Yf(v); if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py); }
      ctx.stroke();
    };
    const iceCol = c.light ? '#475569' : '#e2e8f0';
    line(s[0], S.ser === 'ice' ? iceCol : s[5], Y2);
    line(1, c.light ? '#16a34a' : '#4ade80', Y);
    // now marker
    ctx.strokeStyle = c.lineHard; ctx.beginPath(); ctx.moveTo(X(S.y), box.y0); ctx.lineTo(X(S.y), box.y1); ctx.stroke();
    text(ctx, '● CO₂', box.x0 + 8, box.y0 + 12, { size: 12, weight: 700, color: c.light ? '#16a34a' : '#4ade80' });
    text(ctx, '● ' + L(s[1]), box.x0 + 8, box.y0 + 28, { size: 12, weight: 700, color: S.ser === 'ice' ? iceCol : s[5] });
  }

  function drawFut(W, H) {
    const ax = MLX.axes(ctx, { x0: 4, y0: 14, w: W - 14, h: H - 20, xMin: 1880, xMax: 2100, yMin: -0.5, yMax: 5, xTitle: T.xYear, yTitle: T.yTmp, xTicks: W < 640 ? 4 : 6, yTicks: 5, fmtX: (v) => String(Math.round(v)) });
    const { X, Y, box } = ax;
    // 1.5 and 2 °C lines
    [[1.5, '1,5 °C'], [2, '2 °C']].forEach(([v, lab]) => { ctx.strokeStyle = c.lineHard; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(box.x0, Y(v)); ctx.lineTo(box.x1, Y(v)); ctx.stroke(); ctx.setLineDash([]); text(ctx, MLX.af ? lab : lab.replace(',', '.'), box.x0 + 6, Y(v) - 4, { size: 11, color: c.text3 }); });
    // past
    ctx.strokeStyle = c.ink; ctx.lineWidth = 2.2; ctx.beginPath(); for (let y = 1880; y <= 2024; y++) { const px = X(y), py = Y(at(y, 2)); y === 1880 ? ctx.moveTo(px, py) : ctx.lineTo(px, py); } ctx.stroke();
    text(ctx, T.sNow, X(2024), Y(at(2024, 2)) - 10, { size: 11, align: 'center', color: c.text2 });
    // three futures; the chosen one bold
    Object.keys(FUT).forEach(k => {
      const f = FUT[k], on = k === S.fut, v0 = at(2024, 2);
      ctx.strokeStyle = f[2]; ctx.globalAlpha = on ? 1 : 0.35; ctx.lineWidth = on ? 3 : 1.5; ctx.beginPath();
      for (let y = 2024; y <= 2090; y++) { const p = (y - 2024) / 66, v = k === 'low' ? v0 + (f[0] - v0) * Math.sin(Math.min(1, p * 1.6) * Math.PI / 2) : v0 + (f[0] - v0) * Math.pow(p, k === 'high' ? 1.3 : 1.1); y === 2024 ? ctx.moveTo(X(y), Y(v)) : ctx.lineTo(X(y), Y(v)); }
      ctx.stroke(); ctx.globalAlpha = 1;
      text(ctx, '+' + num(f[0], 1) + ' °C', X(2090) + 4, Y(f[0]) + 4, { size: 12, weight: on ? 700 : 500, color: on ? c.ink : c.text3 });
    });
  }

  function drawSort(W, H) {
    const done = S.i >= CARDS.length;
    // the current card
    const cw = Math.min(W - 40, 420), ch = 90, x = (W - cw) / 2, y = 26;
    if (!done) {
      const cd = CARDS[S.order[S.i]];
      ctx.fillStyle = c.light ? '#f8fafc' : '#151a21'; MLX.roundRect(ctx, x, y, cw, ch, 12); ctx.fill(); ctx.strokeStyle = c.lineHard; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.font = '700 16px "Cabinet Grotesk", sans-serif';
      const lines = MLX.wrap(ctx, cd[0], cw - 30);
      lines.forEach((l, i) => text(ctx, l, W / 2, y + ch / 2 + 6 - (lines.length - 1) * 10 + i * 20, { size: 16, weight: 700, align: 'center', color: c.ink }));
    } else text(ctx, L(T.done) + '  ' + S.ok + '/' + CARDS.length, W / 2, y + ch / 2, { size: 18, weight: 700, align: 'center', color: c.ink });
    // four bins with the cards sorted so far
    const n = 4, gap = 8, bw = (W - 20 - gap * 3) / n, by = y + ch + 24, bh = H - by - 10;
    KINDS.forEach(([k, lab], i) => {
      const bx = 10 + i * (bw + gap);
      ctx.strokeStyle = c.line; ctx.lineWidth = 1; MLX.roundRect(ctx, bx, by, bw, bh, 10); ctx.stroke();
      if (i === 0) text(ctx, { en: 'green = you sorted it right, amber = it belonged here', af: 'groen = jy het dit reg gesorteer, amber = dit het hier hoort' }, W / 2, by - 8, { size: 11, align: 'center', color: c.text3 });
      text(ctx, lab, bx + bw / 2, by + 18, { size: W < 640 ? 11 : 13, weight: 700, align: 'center', color: c.text });
      let row = 0;
      for (let j = 0; j < S.i; j++) {
        const cd = CARDS[S.order[j]]; if (cd[1] !== k) continue;
        const yy = by + 30 + row * 16; row++;
        if (yy > by + bh - 6) continue;
        ctx.fillStyle = S.res[j] ? (c.light ? '#1f8a3e' : '#4acf6b') : c.warn; ctx.fillRect(bx + 8, yy, bw - 16, 10);
      }
    });
  }

  window.ClimateChange = { S, update, at, set(o) { Object.assign(S, o); if (o.view) segV.set(o.view); if (o.y) slY.set(o.y); if (o.ser) segS.set(o.ser); if (o.fut) segF.set(o.fut); show(); }, sortTap, newSort };
  show();
});
