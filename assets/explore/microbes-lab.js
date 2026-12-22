/* Gr8 Micro-organisms — three views in one module.
 *  Bacteria growth: binary fission. The count doubles once every doubling time, so it is exactly
 *    1, 2, 4, 8 … at each mark: N = 2^floor(t / td). Doubling times (typical of gut bacteria in food):
 *    37 °C about 20 min, 25 °C about 60 min, 4 °C almost none (about 12 h), above 70 °C they die.
 *    The clock pauses at 2 hours (6 divisions of 20 minutes: 64) so the prediction can be checked.
 *  Virus: the five stages of a virus copying itself inside a host cell (attach, inject, copy,
 *    assemble, release). It cannot make copies on its own: it needs a living cell.
 *  Decomposers: dead leaves on the soil. Mass left = e^(−k·t), with k set by the decomposers
 *    (none 0, a few 0,03, many 0,08 per day) and the conditions (warm and moist ×1, cold and dry ×0,3).
 *    What is broken down goes back to the soil as nutrients, and a seedling grows with them.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, text } = MLX;
  const num = (v, d) => v >= 1000 ? MLX.big(Math.round(v)) : MLX.num(v, d);
  const T = {
    aria: { en: 'Micro-organisms simulator: bacteria growth, a virus copying itself and decomposers', af: 'Mikro-organismesimulator: bakteriegroei, ’n virus wat homself kopieer en ontbinders' },
    view: { en: 'View', af: 'Aansig' }, vGrow: { en: 'Bacteria', af: 'Bakterieë' }, vVir: { en: 'Virus', af: 'Virus' }, vDec: { en: 'Decomposers', af: 'Ontbinders' },
    kept: { en: 'Where the food is kept', af: 'Waar die kos gehou word' },
    t37: { en: 'Warm 37 °C', af: 'Warm 37 °C' }, t25: { en: 'Room 25 °C', af: 'Kamer 25 °C' }, t4: { en: 'Fridge 4 °C', af: 'Yskas 4 °C' }, t75: { en: 'Cooked 75 °C', af: 'Gaar 75 °C' },
    nBac: { en: 'Number of bacteria', af: 'Aantal bakterieë' }, time: { en: 'Time', af: 'Tyd' }, divs: { en: 'Divisions so far', af: 'Verdelings tot dusver' }, every: { en: 'Divides every', af: 'Verdeel elke' },
    never: { en: 'dies', af: 'gaan dood' }, hardly: { en: 'about 12 h', af: 'ongeveer 12 h' },
    run: { en: 'Run', af: 'Speel' }, pause: { en: 'Pause', af: 'Pouseer' }, cont: { en: 'Continue', af: 'Gaan voort' }, reset: { en: 'Start again', af: 'Begin weer' },
    dish: { en: 'food under a microscope', af: 'kos onder ’n mikroskoop' }, tooMany: { en: 'too many to draw', af: 'te veel om te teken' },
    hours: { en: 'time (hours)', af: 'tyd (uur)' }, count: { en: 'number of bacteria', af: 'aantal bakterieë' }, countK: { en: 'bacteria (thousands)', af: 'bakterieë (duisende)' }, dead: { en: 'killed by the heat', af: 'deur die hitte doodgemaak' },
    cap37: { en: 'In warm food (37 °C) a bacterium can divide every 20 minutes. Each division doubles the number: 1, 2, 4, 8 … This is binary fission.', af: 'In warm kos (37 °C) kan ’n bakterie elke 20 minute verdeel. Elke verdeling verdubbel die getal: 1, 2, 4, 8 … Dit is binêre splitsing.' },
    cap2h: { en: 'Two hours is six divisions of 20 minutes: 2 × 2 × 2 × 2 × 2 × 2 = 64 bacteria. Press Continue to see 4 hours.', af: 'Twee uur is ses verdelings van 20 minute: 2 × 2 × 2 × 2 × 2 × 2 = 64 bakterieë. Druk Gaan voort om 4 uur te sien.' },
    cap25: { en: 'At room temperature (25 °C) they divide more slowly, about once an hour. Food left out for a day still spoils.', af: 'By kamertemperatuur (25 °C) verdeel hulle stadiger, omtrent een keer per uur. Kos wat ’n dag lank uitstaan, bederf steeds.' },
    cap4: { en: 'In a fridge (4 °C) most bacteria hardly divide at all. Cold does not kill them, it slows them down, so food keeps longer.', af: 'In ’n yskas (4 °C) verdeel die meeste bakterieë skaars. Koue maak hulle nie dood nie, dit vertraag hulle, dus hou kos langer.' },
    cap75: { en: 'Cooking food above about 70 °C kills most bacteria. That is why meat is cooked through and milk is pasteurised.', af: 'Kos wat bo ongeveer 70 °C gaargemaak word, maak die meeste bakterieë dood. Daarom word vleis deurgaar gemaak en melk gepasteuriseer.' },
    step: { en: 'Stage', af: 'Stadium' }, of5: { en: 'of 5', af: 'van 5' }, nVir: { en: 'Viruses', af: 'Virusse' }, host: { en: 'Host cell', af: 'Gasheersel' },
    parts: { en: 'parts being made', af: 'dele word gemaak' }, prev: { en: 'Back', af: 'Terug' }, next: { en: 'Next', af: 'Volgende' }, again: { en: 'Again', af: 'Weer' },
    stages: [
      [{ en: 'Attach', af: 'Heg vas' }, { en: 'The virus lands on a living cell and sticks to the cell membrane.', af: 'Die virus land op ’n lewende sel en kleef aan die selmembraan vas.' }, { en: 'healthy', af: 'gesond' }],
      [{ en: 'Get in', af: 'Gaan in' }, { en: 'The virus puts its genetic material (its instructions) into the cell. The empty coat stays outside.', af: 'Die virus sit sy genetiese materiaal (sy instruksies) in die sel. Die leë omhulsel bly buite.' }, { en: 'infected', af: 'besmet' }],
      [{ en: 'Copy', af: 'Kopieer' }, { en: 'The instructions take over the cell. Instead of its own work, the cell now makes copies of virus parts.', af: 'Die instruksies neem die sel oor. In plaas van sy eie werk maak die sel nou kopieë van virusdele.' }, { en: 'taken over', af: 'oorgeneem' }],
      [{ en: 'Build', af: 'Bou' }, { en: 'The parts are put together into many new viruses inside the cell.', af: 'Die dele word binne die sel tot baie nuwe virusse saamgestel.' }, { en: 'full of viruses', af: 'vol virusse' }],
      [{ en: 'Burst out', af: 'Bars uit' }, { en: 'The cell bursts and dies. The new viruses spread to infect other cells. A virus can only make copies inside a living cell.', af: 'Die sel bars en gaan dood. Die nuwe virusse versprei om ander selle te besmet. ’n Virus kan net binne ’n lewende sel kopieë maak.' }, { en: 'burst, dead', af: 'gebars, dood' }],
    ],
    dec: { en: 'Decomposers in the soil', af: 'Ontbinders in die grond' }, none: { en: 'None', af: 'Geen' }, few: { en: 'A few', af: '’n Paar' }, many: { en: 'Many', af: 'Baie' },
    cond: { en: 'Conditions', af: 'Toestande' }, wet: { en: 'Warm and moist', af: 'Warm en klam' }, dry: { en: 'Cold and dry', af: 'Koud en droog' },
    left: { en: 'Dead leaves left', af: 'Dooie blare oor' }, day: { en: 'Day', af: 'Dag' }, nutr: { en: 'Nutrients back in the soil', af: 'Voedingstowwe terug in die grond' },
    run60: { en: 'Run 60 days', af: 'Speel 60 dae' }, soil: { en: 'soil', af: 'grond' }, fungus: { en: 'fungus threads', af: 'swamdrade' }, bact: { en: 'bacteria', af: 'bakterieë' }, seedling: { en: 'seedling', af: 'saailing' },
    capNone: { en: 'With no decomposers the dead leaves hardly change: the nutrients stay locked in them and the seedling stays small.', af: 'Sonder ontbinders verander die dooie blare skaars: die voedingstowwe bly daarin vasgevang en die saailing bly klein.' },
    capDec: { en: 'Bacteria and fungi feed on the dead leaves and break them down. The nutrients go back into the soil, where plants take them up again.', af: 'Bakterieë en swamme voed op die dooie blare en breek hulle af. Die voedingstowwe gaan terug in die grond, waar plante hulle weer opneem.' },
    capDry: { en: 'Decomposers are living things: in cold, dry soil they work slowly, so the leaves break down much more slowly.', af: 'Ontbinders is lewende dinge: in koue, droë grond werk hulle stadig, dus breek die blare baie stadiger af.' },
  };
  const TEMPS = { t37: 20, t25: 60, t4: 720, t75: 0 };
  const S = { view: 'grow', temp: 't37', t: 0, run: false, hold: false, stage: 0, p: 1, dec: 'few', cond: 'wet', day: 0, drun: false };
  const MAX_T = 240, MAX_DRAW = 256;

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 470 : Math.max(360, Math.min(430, Math.round(w * 0.45))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.nBac, unit: '' });
  const ro = MLX.readout(prim.el, [['a', T.time], ['b', T.divs]]);
  const cv = MLX.card(ui.side, T.view);
  MLX.seg(cv, { options: [['grow', T.vGrow], ['vir', T.vVir], ['dec', T.vDec]], value: 'grow', onChange: (v) => { S.view = v; S.run = S.drun = false; show(); } });

  const cG = MLX.card(ui.side, null);
  const sT = MLX.seg(cG, { label: T.kept, options: [['t37', T.t37], ['t25', T.t25], ['t4', T.t4], ['t75', T.t75]], value: S.temp, onChange: (v) => { S.temp = v; S.t = 0; S.run = false; S.hold = false; update(); } });
  sT.el.querySelector('.mlx-seg').style.flexWrap = 'wrap';
  const bG = MLX.h('div', { class: 'mlx-btns' }); cG.appendChild(bG);
  const bRun = MLX.button(bG, T.run, () => {
    if (S.hold) { S.hold = false; S.run = true; } else { if (S.t >= MAX_T) S.t = 0; S.run = !S.run; }
    update();
  }, 'primary');
  MLX.button(bG, T.reset, () => { S.t = 0; S.run = false; S.hold = false; update(); });

  const cV = MLX.card(ui.side, null);
  const bV = MLX.h('div', { class: 'mlx-btns' }); cV.appendChild(bV);
  const bPrev = MLX.button(bV, T.prev, () => { if (S.stage > 0) { S.stage--; S.p = 1; update(); } });
  const bNext = MLX.button(bV, T.next, () => { if (S.stage < 4) { S.stage++; S.p = MLX.reducedMotion ? 1 : 0; } else { S.stage = 0; S.p = MLX.reducedMotion ? 1 : 0; } update(); }, 'primary');

  const cD = MLX.card(ui.side, null);
  MLX.seg(cD, { label: T.dec, options: [['none', T.none], ['few', T.few], ['many', T.many]], value: S.dec, onChange: (v) => { S.dec = v; update(); } });
  MLX.seg(cD, { label: T.cond, options: [['wet', T.wet], ['dry', T.dry]], value: S.cond, onChange: (v) => { S.cond = v; update(); } });
  const sDay = MLX.slider(cD, { label: T.day, min: 0, max: 60, step: 1, value: 0, fmt: (v) => String(v), onInput: (v) => { S.day = v; S.drun = false; update(); } });
  const bD = MLX.h('div', { class: 'mlx-btns' }); cD.appendChild(bD);
  const bDRun = MLX.button(bD, T.run60, () => { if (S.day >= 60) S.day = 0; S.drun = !S.drun; update(); }, 'primary');

  function show() { cG.style.display = S.view === 'grow' ? '' : 'none'; cV.style.display = S.view === 'vir' ? '' : 'none'; cD.style.display = S.view === 'dec' ? '' : 'none'; update(); }

  // ── models ──
  const td = () => TEMPS[S.temp];
  const gens = (t) => td() ? Math.floor(t / td() + 1e-9) : 0;
  const count = (t) => S.temp === 't75' ? (t >= 5 ? 0 : 1) : Math.pow(2, gens(t));
  const fmtT = (m) => { m = Math.floor(m + 1e-9); const h = Math.floor(m / 60), r = m % 60; return (h ? h + ' h ' : '') + (r || !h ? r + ' min' : '').trim(); };
  const kDec = () => ({ none: 0, few: 0.03, many: 0.08 })[S.dec] * (S.cond === 'wet' ? 1 : 0.3);
  const leafLeft = (d) => Math.exp(-kDec() * d);
  const VIR = [1, 1, 0, 12, 12];

  function update() {
    const head = prim.el.querySelector('.mlx-card-title'), unit = prim.el.querySelector('.mlx-primary-unit');
    const rows = prim.el.querySelectorAll('.mlx-row > span:first-child');
    let cap, aria;
    if (S.view === 'grow') {
      const n = count(S.t);
      head.textContent = L(T.nBac); unit.textContent = ''; prim.set(num(n, 0));
      rows[0].textContent = L(T.time); rows[1].textContent = L(T.every);
      ro.set('a', fmtT(S.t)); ro.set('b', S.temp === 't75' ? L(T.never) : S.temp === 't4' ? L(T.hardly) : td() + ' min');
      bRun.textContent = L(S.hold ? T.cont : S.run ? T.pause : T.run);
      cap = S.hold ? T.cap2h : T['cap' + S.temp.slice(1)];
      aria = fmtT(S.t) + ': ' + num(n, 0);
    } else if (S.view === 'vir') {
      const st = T.stages[S.stage];
      head.textContent = L(T.step); unit.textContent = L(T.of5); prim.set(String(S.stage + 1));
      rows[0].textContent = L(T.nVir); rows[1].textContent = L(T.host);
      ro.set('a', S.stage === 2 ? L(T.parts) : String(VIR[S.stage]));
      ro.set('b', L(st[2]));
      bPrev.disabled = S.stage === 0; bNext.textContent = L(S.stage < 4 ? T.next : T.again);
      cap = st[1]; aria = L(T.step) + ' ' + (S.stage + 1) + ': ' + L(st[0]);
    } else {
      const left = leafLeft(S.day) * 100;
      head.textContent = L(T.left); unit.textContent = '%'; prim.set(num(left, 0));
      rows[0].textContent = L(T.day); rows[1].textContent = L(T.nutr);
      ro.set('a', String(Math.floor(S.day))); ro.set('b', num(100 - left, 0) + '%');
      bDRun.textContent = L(S.drun ? T.pause : T.run60); sDay.set(Math.floor(S.day));
      cap = S.dec === 'none' ? T.capNone : S.cond === 'dry' ? T.capDry : T.capDec;
      aria = L(T.day) + ' ' + Math.floor(S.day) + ': ' + num(left, 0) + '%';
    }
    ui.setCaption(cap);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + aria + '.');
    ui.cv.draw();
  }

  // 20 simulated minutes take 2 seconds
  let anim = 0;
  function tick(dt) {
    anim += dt;
    if (S.view === 'grow' && S.run) {
      const before = S.t;
      S.t = Math.min(MAX_T, S.t + dt * 10);
      if (S.temp === 't37' && before < 120 && S.t >= 120) { S.t = 120; S.run = false; S.hold = true; }
      if (S.t >= MAX_T) S.run = false;
      update();
    } else if (S.view === 'vir' && S.p < 1) { S.p = Math.min(1, S.p + dt / 1.6); ui.cv.draw(); }
    else if (S.view === 'dec' && S.drun) { S.day = Math.min(60, S.day + dt * 6); if (S.day >= 60) S.drun = false; update(); }
    else if (S.view === 'grow' && !MLX.reducedMotion) ui.cv.draw();
  }
  MLX.loop(ui.cv.el, tick).start();
  MLX.onTheme(() => ui.cv.draw());

  // colony layout: cell i sits on a sunflower spiral, so the colony grows outwards from the middle;
  // the daughter i (i ≥ half) is born at its parent i − half and slides to its own place
  const SPOT = Array.from({ length: MAX_DRAW }, (_, i) => {
    const a = i * 2.39996, r = Math.sqrt((i + 0.5) / MAX_DRAW);
    return { x: r * Math.cos(a), y: r * Math.sin(a), rot: (i * 1.7) % Math.PI };
  });

  let c, ctx;
  const pal = () => c.light ? { cell: '#1f8a3e', cellIn: '#bbf7d0', dead: '#9ca3af', virus: '#c2410c', dna: '#7c3aed', host: '#dbeafe', hostEdge: '#2563eb', nuc: '#93c5fd', soil: '#8b5e34', soil2: '#a0703f', leaf: '#4d7c0f', leafOld: '#a16207', fungus: '#f8fafc', nutr: '#2563eb', plant: '#15803d' }
    : { cell: '#4acf6b', cellIn: '#14532d', dead: '#6b7280', virus: '#f5a524', dna: '#c084fc', host: '#13233d', hostEdge: '#60a5fa', nuc: '#1e3a8a', soil: '#4a3220', soil2: '#5c3e27', leaf: '#65a30d', leafOld: '#a16207', fungus: '#e5e7eb', nutr: '#60a5fa', plant: '#4ade80' };
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    if (S.view === 'grow') drawGrow(W, H); else if (S.view === 'vir') drawVir(W, H); else drawDec(W, H);
  }

  function rod(x, y, len, rot, fill, edge) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    const w = len * 0.42;
    ctx.fillStyle = fill; ctx.strokeStyle = edge; ctx.lineWidth = 1.3;
    MLX.roundRect(ctx, -len / 2, -w / 2, len, w, w / 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function drawGrow(W, H) {
    const P = pal(), phone = W < 640;
    const R = phone ? Math.min(W * 0.36, H * 0.22) : Math.min(W * 0.2, H * 0.4);
    const dx = phone ? W / 2 : 24 + R, dy = phone ? 18 + R : H / 2 - 6;
    // dish
    ctx.fillStyle = c.light ? '#f8fafc' : '#11161c'; ctx.strokeStyle = c.lineHard; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(dx, dy, R + 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const n = count(S.t), g = gens(S.t), len = R * 0.11;
    const shown = Math.min(n, MAX_DRAW), half = shown / 2;
    // how far into the current division the newest cells are (they slide out over the first ~0.25 of it)
    const frac = td() ? (S.t / td()) - g : 1, slide = Math.min(1, frac / 0.25);
    const dead = S.temp === 't75' && S.t >= 5;
    for (let i = 0; i < Math.max(1, shown); i++) {
      const s = SPOT[i]; let x = dx + s.x * R * 0.92, y = dy + s.y * R * 0.92;
      if (n <= MAX_DRAW && i >= half && half >= 1 && slide < 1) {
        const p = SPOT[i - half]; const px = dx + p.x * R * 0.92, py = dy + p.y * R * 0.92;
        x = px + (x - px) * slide; y = py + (y - py) * slide;
      }
      const wob = MLX.reducedMotion || dead ? 0 : Math.sin(anim * 2 + i) * 0.08;
      rod(x, y, len, s.rot + wob, dead ? P.dead : P.cellIn, dead ? P.dead : P.cell);
    }
    text(ctx, n > MAX_DRAW ? L(T.tooMany) + ': ' + num(n, 0) : dead ? T.dead : T.dish, dx, dy + R + 26, { size: 12, align: 'center', color: n > MAX_DRAW ? c.warn : c.text3 });
    // graph
    const gx = phone ? 4 : dx + R + 30, gy = phone ? dy + R + 34 : 12, gw = phone ? W - 8 : W - gx - 8, gh = phone ? H - gy - 6 : H - 24;
    const yMax = S.t > 120 ? 4096 : 64;
    const k = yMax > 1000;
    const { X, Y } = MLX.axes(ctx, { x0: gx, y0: gy, w: gw, h: gh, xMin: 0, xMax: 4, yMin: 0, yMax, xTitle: L(T.hours), yTitle: L(k ? T.countK : T.count), xTicks: 4, fmtY: (v) => num(k ? v / 1000 : v, 0) });
    ctx.strokeStyle = c.accent; ctx.lineWidth = 2.2; ctx.beginPath();
    let prev = null;
    for (let m = 0; m <= S.t + 1e-9; m += 1) {
      const v = Math.min(count(m), yMax), x = X(m / 60), y = Y(v);
      if (!prev) ctx.moveTo(x, y); else { ctx.lineTo(x, prev); ctx.lineTo(x, y); }
      prev = y;
    }
    ctx.stroke();
    if (count(S.t) <= yMax) { ctx.fillStyle = c.accent; ctx.beginPath(); ctx.arc(X(S.t / 60), Y(count(S.t)), 4, 0, Math.PI * 2); ctx.fill(); }
  }

  // a virus: a many-sided head with short spikes
  function virus(x, y, r, P, alpha) {
    ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.translate(x, y);
    ctx.strokeStyle = P.virus; ctx.lineWidth = 1.6;
    for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); ctx.lineTo(Math.cos(a) * r * 1.45, Math.sin(a) * r * 1.45); ctx.stroke(); ctx.beginPath(); ctx.arc(Math.cos(a) * r * 1.5, Math.sin(a) * r * 1.5, r * 0.14, 0, Math.PI * 2); ctx.fillStyle = P.virus; ctx.fill(); }
    ctx.fillStyle = c.light ? '#fed7aa' : '#4a2a06'; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  function dna(x, y, s, P) {
    ctx.strokeStyle = P.dna; ctx.lineWidth = 2; ctx.beginPath();
    for (let k = 0; k <= 16; k++) { const xx = x - s + k * s / 8, yy = y + Math.sin(k * 0.9) * s * 0.25; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
    ctx.stroke();
  }

  function drawVir(W, H) {
    const P = pal(), phone = W < 640, st = S.stage, p = ease(S.p);
    const cx = W / 2, cy = H * 0.56, R = Math.min(W * (phone ? 0.36 : 0.24), H * 0.34), vr = Math.max(9, R * 0.1);
    // stage strip along the top
    const sw = (W - 20) / 5;
    T.stages.forEach((sg, i) => {
      const x = 10 + i * sw;
      ctx.fillStyle = i === st ? c.accentSoft : 'transparent'; ctx.strokeStyle = i === st ? c.accent : c.line; ctx.lineWidth = 1;
      MLX.roundRect(ctx, x + 2, 8, sw - 4, 26, 6); ctx.fill(); ctx.stroke();
      text(ctx, (i + 1) + (phone ? '' : '. ' + L(sg[0])), x + sw / 2, 25, { size: phone ? 12 : 12, weight: i === st ? 700 : 500, align: 'center', color: i === st ? c.ink : c.text3 });
    });
    if (phone) text(ctx, T.stages[st][0], W / 2, 52, { size: 14, weight: 700, align: 'center', color: c.ink });
    // host cell
    const burst = st === 4;
    ctx.save();
    if (burst) { ctx.setLineDash([6, 8]); ctx.globalAlpha = 1 - 0.6 * p; }
    ctx.fillStyle = P.host; ctx.strokeStyle = P.hostEdge; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(cx, cy, R * 1.15, R, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = P.nuc; ctx.beginPath(); ctx.arc(cx - R * 0.35, cy + R * 0.1, R * 0.28, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    text(ctx, T.host, cx + R * 1.15, cy + R + 16, { size: 12, align: 'right', color: c.text3 });
    const top = { x: cx + R * 0.2, y: cy - R * 0.99 };
    if (st === 0) { // virus drifts down onto the membrane
      virus(top.x + (1 - p) * R * 0.6, top.y - vr * 1.5 - (1 - p) * R * 0.5, vr, P);
    } else if (st === 1) { // genetic material goes in, coat stays outside
      virus(top.x, top.y - vr * 1.5, vr, P, 0.55);
      dna(top.x, top.y + p * R * 0.45, vr * 1.3, P);
    } else if (st === 2) { // the cell makes virus parts
      dna(cx + R * 0.25, cy, vr * 1.3, P);
      const nParts = Math.round(p * 14);
      for (let k = 0; k < nParts; k++) {
        const a = k * 2.4, r = R * (0.3 + 0.45 * ((k * 37) % 10) / 10);
        const x = cx + R * 0.15 + Math.cos(a) * r * 0.9, y = cy + Math.sin(a) * r * 0.75;
        k % 2 ? dna(x, y, vr * 0.6, P) : (ctx.fillStyle = P.virus, ctx.beginPath(), ctx.arc(x, y, vr * 0.35, 0, Math.PI * 2), ctx.fill());
      }
      virus(top.x, top.y - vr * 1.5, vr, P, 0.3);
    }
    if (st >= 3) {
      for (let k = 0; k < 12; k++) {
        const a = k * Math.PI / 6 + 0.3, r = R * (k % 2 ? 0.55 : 0.75);
        let x = cx + R * 0.12 + Math.cos(a) * r * 0.85, y = cy + Math.sin(a) * r * 0.7;
        if (st === 3) { const s = Math.min(1, p * 1.4); virus(x, y, vr * 0.75 * s + 0.01, P); }
        else { x += Math.cos(a) * p * R * 0.9; y += Math.sin(a) * p * R * 0.9; virus(x, y, vr * 0.75, P); }
      }
    }
  }
  // the same scatter every frame
  const rnd = (i) => { const v = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return v - Math.floor(v); };
  const ease = (x) => x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;

  function drawDec(W, H) {
    const P = pal(), phone = W < 640, ground = H * 0.5, left = leafLeft(S.day), nut = 1 - left;
    // sky / air is the stage; soil below
    ctx.fillStyle = P.soil; ctx.fillRect(0, ground, W, H - ground);
    ctx.fillStyle = P.soil2; for (let k = 0; k < 70; k++) { const x = (k * 97) % W, y = ground + 10 + ((k * 53) % (H - ground - 14)); ctx.fillRect(x, y, 3, 2); }
    text(ctx, T.soil, 10, H - 10, { size: 12, color: '#f2f5f9' });
    // nutrients: blue dots that build up in the soil near the top
    const nDots = Math.round(nut * 90);
    ctx.fillStyle = P.nutr;
    for (let k = 0; k < nDots; k++) { const x = 8 + rnd(k + 1300) * (W - 16), y = ground + 8 + rnd(k + 1700) * 60; ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2); ctx.fill(); }
    // decomposers in the soil
    const nF = { none: 0, few: 3, many: 7 }[S.dec];
    ctx.strokeStyle = P.fungus; ctx.lineWidth = 1.2; ctx.globalAlpha = 0.8;
    for (let f = 0; f < nF; f++) {
      const x0 = W * (0.12 + f * 0.11) % W; ctx.beginPath(); ctx.moveTo(x0, ground + 2);
      for (let s = 1; s <= 6; s++) ctx.lineTo(x0 + Math.sin(f * 3 + s) * 14, ground + 2 + s * 9);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    const nB = { none: 0, few: 12, many: 30 }[S.dec];
    for (let b = 0; b < nB; b++) { const x = 12 + rnd(b) * (W - 24), y = ground + 70 + rnd(b + 500) * Math.max(10, H - ground - 96); rod(x, y, 9, rnd(b + 900) * 3, '#d9f99d', '#365314'); }
    if (nF && !phone) {
      text(ctx, T.fungus, W * 0.12 + 18, ground + 60, { size: 11, color: '#f2f5f9' });
    }
    if (nB) text(ctx, T.bact, W - 10, H - 10, { size: 11, align: 'right', color: '#f2f5f9' });
    // the leaf litter: leaves that shrink, darken and lose pieces
    const nLeaves = phone ? 7 : 11;
    for (let k = 0; k < nLeaves; k++) {
      const x = W * (0.08 + k * (0.84 / (nLeaves - 1))), y = ground - 4 - (k % 3) * 5, sz = (phone ? 22 : 28) * (0.35 + 0.65 * left);
      const rot = (k * 0.9) % 3 - 1.5;
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      ctx.globalAlpha = 0.25 + 0.75 * left;
      ctx.fillStyle = left > 0.6 ? P.leaf : P.leafOld; ctx.strokeStyle = c.light ? '#365314' : '#1a2e05'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(-sz, 0); ctx.quadraticCurveTo(0, -sz * 0.6, sz, 0); ctx.quadraticCurveTo(0, sz * 0.6, -sz, 0); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-sz, 0); ctx.lineTo(sz, 0); ctx.stroke();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    // a seedling that grows with the nutrients
    const px = phone ? W * 0.82 : W * 0.86, ph = 20 + nut * (ground - 80);
    ctx.strokeStyle = P.plant; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px, ground - 2); ctx.lineTo(px, ground - ph); ctx.stroke();
    const lf = 8 + nut * 18;
    [[-1, 0.45], [1, 0.7], [-1, 0.95]].forEach(([sgn, f]) => {
      if (f * ph < 14) return;
      ctx.fillStyle = P.plant; ctx.beginPath(); ctx.ellipse(px + sgn * lf * 0.7, ground - f * ph, lf * 0.75, lf * 0.32, sgn * -0.5, 0, Math.PI * 2); ctx.fill();
    });
    text(ctx, T.seedling, px, ground - ph - 10, { size: 11, align: 'center', color: c.text3 });
    // day counter
    text(ctx, L(T.day) + ' ' + Math.floor(S.day), 12, 24, { size: 15, weight: 700, mono: true, color: c.ink });
  }

  window.MicrobesLab = {
    S, update, count, leafLeft,
    frames(n) { for (let i = 0; i < (n || 1); i++) tick(1 / 60); },
    set(o) { Object.assign(S, o); show(); },
  };
  show();
});
