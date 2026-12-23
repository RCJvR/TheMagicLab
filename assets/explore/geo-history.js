/* Gr9 History of life on Earth — three views.
 *  Time scale: Earth's 4 600 million years on one bar (eons/eras from the lesson table), with key events. The
 *    "24-hour day" option squeezes it into one day (1 hour = 191,7 million years), so modern humans arrive about
 *    6 seconds before midnight. The dinosaurs (230–66 Ma) lasted 164 million years: longer than the 66 million
 *    years since they died out.
 *  Fossil: the five steps of fossil formation from the lesson, drawn as a cross-section: death and rapid burial,
 *    soft parts decay, permineralisation, more layers on top (deeper = older, the law of superposition), uplift
 *    and erosion expose the fossil.
 *  Dating: radiometric (absolute) dating. Each half-life, half of the radioactive parent atoms that are left decay.
 *    age = half-life × log₂(100 / % parent left). Carbon-14: half-life 5 730 years (up to ~50 000 years);
 *    uranium-238 → lead: half-life 4,47 billion years (old rocks).
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text } = MLX;
  const T = {
    aria: { en: 'History of life simulator: the geological time scale, how a fossil forms, and radiometric dating', af: 'Geskiedenis-van-lewe-simulator: die geologiese tydskaal, hoe ’n fossiel vorm, en radiometriese datering' },
    view: { en: 'View', af: 'Aansig' }, vTime: { en: 'Time scale', af: 'Tydskaal' }, vFos: { en: 'Fossil', af: 'Fossiel' }, vDate: { en: 'Dating', af: 'Datering' },
    event: { en: 'Event', af: 'Gebeurtenis' }, when: { en: 'When', af: 'Wanneer' }, era: { en: 'Time span', af: 'Tydperk' }, clock: { en: 'On a 24-hour clock', af: 'Op ’n 24-uur-horlosie' },
    ma: { en: 'million years ago', af: 'miljoen jaar gelede' }, ya: { en: 'years ago', af: 'jaar gelede' },
    day: { en: 'Squeeze it into one day', af: 'Druk dit in een dag saam' }, prev: { en: 'Previous', af: 'Vorige' }, next: { en: 'Next', af: 'Volgende' },
    step: { en: 'Step', af: 'Stap' }, of: { en: 'of', af: 'van' },
    iso: { en: 'Radioactive clock', af: 'Radioaktiewe horlosie' }, c14: { en: 'Carbon-14', af: 'Koolstof-14' }, u: { en: 'Uranium-238', af: 'Uraan-238' },
    left: { en: 'Parent atoms left', af: 'Oorblywende moederatome' }, age: { en: 'Age of the sample', af: 'Ouderdom van die monster' }, hl: { en: 'Half-life', af: 'Halfleeftyd' },
    hls: { en: 'Half-lives passed', af: 'Halfleeftye verby' }, good: { en: 'Good for', af: 'Goed vir' },
    parent: { en: 'parent (radioactive)', af: 'moeder (radioaktief)' }, daughter: { en: 'daughter (made by decay)', af: 'dogter (deur verval gevorm)' },
    capTime: { en: 'Earth is about 4.6 billion years old. For most of that time life was only single cells; animals, plants on land, dinosaurs and humans all fit into the last eighth.', af: 'Die Aarde is sowat 4,6 miljard jaar oud. Vir die grootste deel van daardie tyd was lewe net enkelselle; diere, plante op land, dinosourusse en mense pas almal in die laaste agtste.' },
    capDate: { en: 'Radioactive atoms decay at a steady rate, so the share that is left works like a clock. Carbon-14 dates things that were once alive, up to about 50 000 years; uranium dates the oldest rocks.', af: 'Radioaktiewe atome verval teen ’n bestendige tempo, dus werk die deel wat oorbly soos ’n horlosie. Koolstof-14 dateer dinge wat eens gelewe het, tot sowat 50 000 jaar; uraan dateer die oudste rotse.' },
  };
  const ERA = [ // name, start, end (Ma), colour
    [{ en: 'Hadean', af: 'Hadeïkum' }, 4600, 4000, '#9a3412'], [{ en: 'Archean', af: 'Argeïkum' }, 4000, 2500, '#b45309'], [{ en: 'Proterozoic', af: 'Proterosoïkum' }, 2500, 541, '#a16207'],
    [{ en: 'Palaeozoic', af: 'Paleosoïkum' }, 541, 252, '#2563eb'], [{ en: 'Mesozoic', af: 'Mesosoïkum' }, 252, 66, '#16a34a'], [{ en: 'Cenozoic', af: 'Kenosoïkum' }, 66, 0, '#0d9488'],
  ];
  const EV = [ // Ma, name
    [4600, { en: 'Earth forms', af: 'Die Aarde vorm' }], [3800, { en: 'First life: single-celled bacteria', af: 'Eerste lewe: eensellige bakterieë' }],
    [600, { en: 'First many-celled organisms', af: 'Eerste veelsellige organismes' }], [541, { en: 'Cambrian explosion of animal life', af: 'Kambriese ontploffing van dierelewe' }],
    [500, { en: 'First fish', af: 'Eerste visse' }], [470, { en: 'First land plants', af: 'Eerste landplante' }], [375, { en: 'First amphibians', af: 'Eerste amfibieë' }],
    [310, { en: 'First reptiles', af: 'Eerste reptiele' }], [252, { en: 'The Great Dying: 96% of species die out', af: 'Die Groot Uitsterwing: 96% van spesies sterf uit' }],
    [230, { en: 'First dinosaurs', af: 'Eerste dinosourusse' }], [150, { en: 'Archaeopteryx, an early bird', af: 'Archaeopteryx, ’n vroeë voël' }],
    [66, { en: 'Dinosaurs die out', af: 'Dinosourusse sterf uit' }], [7, { en: 'First human ancestors', af: 'Eerste menslike voorouers' }], [0.3, { en: 'Modern humans (Homo sapiens)', af: 'Moderne mense (Homo sapiens)' }],
  ];
  const STEP = [
    [{ en: 'Death and rapid burial', af: 'Dood en vinnige begrawing' }, { en: 'An animal dies and is quickly covered by mud or sand, so scavengers and decay cannot destroy it.', af: '’n Dier sterf en word vinnig met modder of sand bedek, dus kan aasdiere en verrotting dit nie vernietig nie.' }],
    [{ en: 'Soft parts decay', af: 'Sagte dele verrot' }, { en: 'Skin, muscles and organs rot away. Only the hard parts (bones, teeth, shells) are left.', af: 'Vel, spiere en organe verrot. Net die harde dele (bene, tande, skulpe) bly oor.' }],
    [{ en: 'Permineralisation', af: 'Permineralisasie' }, { en: 'Groundwater seeps through. Minerals fill the spaces in the bones and replace them slowly: the fossil turns to stone.', af: 'Grondwater syfer deur. Minerale vul die spasies in die bene en vervang dit stadig: die fossiel word klip.' }],
    [{ en: 'More layers on top', af: 'Meer lae bo-op' }, { en: 'More sediment piles up over millions of years and is pressed into sedimentary rock. Deeper layers are older (superposition).', af: 'Meer sediment hoop oor miljoene jare op en word in sedimentêre gesteente saamgepers. Dieper lae is ouer (superposisie).' }],
    [{ en: 'Uplift and erosion', af: 'Opheffing en erosie' }, { en: 'Movements of the crust push the rock up, and wind, water and ice wear the top away until the fossil is exposed.', af: 'Bewegings van die kors stoot die rots op, en wind, water en ys slyt die bokant weg tot die fossiel blootgelê word.' }],
  ];
  const ISO = { c14: [5730, { en: 'bones, wood, shells: once-living things up to ~50 000 years', af: 'bene, hout, skulpe: eens lewende dinge tot ~50 000 jaar' }], u: [4.47e9, { en: 'the oldest igneous rocks, billions of years old', af: 'die oudste stollingsgesteentes, miljarde jare oud' }] };
  const S = { view: 'time', ev: 11, day: false, st: 0, t: 0, iso: 'c14', p: 25 };

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 340 : Math.max(330, Math.min(400, Math.round(w * 0.46))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.event, unit: '' });
  const ro = MLX.readout(prim.el, [['a', T.when], ['b', T.era], ['c', T.clock]]);
  const rowEls = prim.el.querySelectorAll('.mlx-row'), rowLab = prim.el.querySelectorAll('.mlx-row > span:first-child');
  const head = prim.el.querySelector('.mlx-card-title'), unitEl = prim.el.querySelector('.mlx-primary-unit');
  const setRows = (labs) => labs.forEach((l, i) => { rowEls[i].style.display = l ? '' : 'none'; if (l) rowLab[i].textContent = L(l); });
  const desc = MLX.h('p'); desc.style.cssText = 'margin:10px 0 0;font-size:14px;line-height:1.5;opacity:.85'; prim.el.appendChild(desc);

  const cv = MLX.card(ui.side, T.view);
  const segV = MLX.seg(cv, { options: [['time', T.vTime], ['fos', T.vFos], ['date', T.vDate]], value: S.view, onChange: (v) => { S.view = v; S.t = 0; show(); } });
  const cT = MLX.card(ui.side, null);
  const bT = MLX.h('div', { class: 'mlx-btns' }); cT.appendChild(bT);
  MLX.button(bT, T.prev, () => { S.ev = Math.max(0, S.ev - 1); update(); });
  MLX.button(bT, T.next, () => { S.ev = Math.min(EV.length - 1, S.ev + 1); update(); }, 'primary');
  const chD = MLX.check(cT, { label: T.day, value: S.day, onChange: (v) => { S.day = v; update(); } });
  const cF = MLX.card(ui.side, null);
  const bF = MLX.h('div', { class: 'mlx-btns' }); cF.appendChild(bF);
  const bFp = MLX.button(bF, T.prev, () => { S.st = Math.max(0, S.st - 1); S.t = 0; update(); });
  const bFn = MLX.button(bF, T.next, () => { S.st = Math.min(4, S.st + 1); S.t = 0; update(); }, 'primary');
  const cD = MLX.card(ui.side, null);
  const segI = MLX.seg(cD, { label: T.iso, options: [['c14', T.c14], ['u', T.u]], value: S.iso, onChange: (v) => { S.iso = v; update(); } });
  const slP = MLX.slider(cD, { label: T.left, min: 1, max: 100, step: 1, value: S.p, fmt: (v) => v + '%', onInput: (v) => { S.p = v; update(); } });

  function show() { cT.style.display = S.view === 'time' ? '' : 'none'; cF.style.display = S.view === 'fos' ? '' : 'none'; cD.style.display = S.view === 'date' ? '' : 'none'; update(); }
  const eraOf = (ma) => ERA.find(e => ma <= e[1] && ma > e[2]) || ERA[5];
  function clockOf(ma) {
    const s = (4600 - ma) / 4600 * 86400, h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = Math.floor(s % 60);
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(sec).padStart(2, '0');
  }
  const fmtMa = (ma) => ma >= 1 ? MLX.big(ma) + ' ' + L(T.ma) : MLX.big(ma * 1e6) + ' ' + L(T.ya);
  const fmtAge = (y) => y >= 1e9 ? num(y / 1e9, 2) + ' ' + L({ en: 'billion years', af: 'miljard jaar' }) : y >= 1e6 ? num(y / 1e6, 0) + ' ' + L({ en: 'million years', af: 'miljoen jaar' }) : MLX.big(Math.round(y / 10) * 10) + ' ' + L({ en: 'years', af: 'jaar' });

  function update() {
    let cap;
    desc.style.display = 'none';
    if (S.view === 'time') {
      const e = EV[S.ev];
      head.textContent = L(T.event); prim.set(L(e[1])); unitEl.textContent = '';
      setRows([T.when, T.era, S.day ? T.clock : null]);
      ro.set('a', fmtMa(e[0])); ro.set('b', L(eraOf(e[0])[0])); ro.set('c', clockOf(e[0]));
      cap = T.capTime;
    } else if (S.view === 'fos') {
      head.textContent = L(T.step) + ' ' + (S.st + 1) + ' ' + L(T.of) + ' 5'; prim.set(L(STEP[S.st][0])); unitEl.textContent = '';
      setRows([null, null, null]); desc.style.display = ''; desc.textContent = L(STEP[S.st][1]);
      bFp.disabled = S.st === 0; bFn.disabled = S.st === 4;
      cap = { en: 'Fossils form only in sedimentary rock, and only when an organism is buried quickly. That is why fossils are rare.', af: 'Fossiele vorm net in sedimentêre gesteente, en net wanneer ’n organisme vinnig begrawe word. Daarom is fossiele skaars.' };
    } else {
      const hl = ISO[S.iso][0], n = Math.log2(100 / S.p), age = hl * n;
      head.textContent = L(T.age); const parts = fmtAge(age).split(' '); prim.set(parts[0]); unitEl.textContent = parts.slice(1).join(' ');
      setRows([T.hl, T.hls, T.good]);
      ro.set('a', S.iso === 'c14' ? MLX.big(hl) + ' ' + L({ en: 'years', af: 'jaar' }) : num(4.47, 2) + ' ' + L({ en: 'billion years', af: 'miljard jaar' }));
      ro.set('b', num(n, 2)); ro.set('c', L(ISO[S.iso][1]));
      cap = T.capDate;
    }
    ui.setCaption(cap);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + prim.el.innerText.replace(/\n+/g, ', ') + '.');
    ui.cv.draw();
  }
  MLX.loop(ui.cv.el, (dt) => { if (S.view !== 'fos' || MLX.reducedMotion) return; if (S.t < 3) { S.t += dt; ui.cv.draw(); } }).start();
  MLX.onTheme(() => ui.cv.draw());
  let hits = [];
  ui.cv.el.addEventListener('click', (e) => {
    if (S.view !== 'time') return; const r = ui.cv.el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    let best = -1, bd = 1e9; hits.forEach(h => { const d = Math.hypot(h.x - x, h.y - y); if (d < 18 && d < bd) { bd = d; best = h.i; } });
    if (best >= 0) { S.ev = best; update(); }
  });

  let c, ctx;
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H); hits = [];
    if (S.view === 'time') drawTime(W, H); else if (S.view === 'fos') drawFos(W, H); else drawDate(W, H);
  }

  function drawTime(W, H) {
    const small = W < 640, x0 = 14, x1 = W - 14, X = (ma) => x0 + (4600 - ma) / 4600 * (x1 - x0), yb = H * 0.5, bh = 34;
    ERA.forEach((e, i) => {
      const xa = X(e[1]), xb = X(e[2]), on = eraOf(EV[S.ev][0]) === e;
      ctx.fillStyle = e[3]; ctx.globalAlpha = on ? 0.9 : 0.55; ctx.fillRect(xa, yb, xb - xa, bh); ctx.globalAlpha = 1;
      if (xb - xa > 60) text(ctx, e[0], (xa + xb) / 2, yb + bh / 2 + 4, { size: small ? 10 : 12, weight: 700, align: 'center', color: '#fff' });
    });
    // last 541 Ma enlarged below
    const zx0 = X(541), zy = yb + bh + 34, zbh = 22, Z = (ma) => x0 + (541 - ma) / 541 * (x1 - x0);
    ctx.strokeStyle = c.lineHard; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(zx0, yb + bh); ctx.lineTo(x0, zy); ctx.moveTo(x1, yb + bh); ctx.lineTo(x1, zy); ctx.stroke();
    ERA.slice(3).forEach(e => { ctx.fillStyle = e[3]; ctx.globalAlpha = 0.7; ctx.fillRect(Z(e[1]), zy, Z(e[2]) - Z(e[1]), zbh); ctx.globalAlpha = 1; text(ctx, e[0], (Z(e[1]) + Z(e[2])) / 2, zy + 15, { size: small ? 9 : 11, weight: 700, align: 'center', color: '#fff' }); });
    text(ctx, { en: 'the last 541 million years, enlarged', af: 'die laaste 541 miljoen jaar, vergroot' }, W / 2, zy + zbh + 16, { size: 11, align: 'center', color: c.text3 });
    // dinosaurs vs since
    if (EV[S.ev][0] <= 230 && EV[S.ev][0] >= 66) {
      const ya = zy - 6; ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(Z(230), ya); ctx.lineTo(Z(66), ya); ctx.stroke();
      ctx.strokeStyle = '#0d9488'; ctx.beginPath(); ctx.moveTo(Z(66), ya); ctx.lineTo(Z(0), ya); ctx.stroke();
    }
    // events: markers above the main bar (and in the enlarged bar if recent)
    EV.forEach((e, i) => {
      const on = i === S.ev, x = e[0] <= 541 ? Z(e[0]) : X(e[0]), y = e[0] <= 541 ? zy + zbh / 2 : yb - 10;
      ctx.fillStyle = on ? c.ink : c.text3; ctx.beginPath(); ctx.arc(x, e[0] <= 541 ? zy - 0 : y, on ? 5 : 3, 0, Math.PI * 2); ctx.fill();
      hits.push({ i, x, y: e[0] <= 541 ? zy : y });
    });
    // label of the chosen event
    const e = EV[S.ev], ex = e[0] <= 541 ? Z(e[0]) : X(e[0]), ey = e[0] <= 541 ? zy : yb - 10;
    ctx.strokeStyle = c.ink; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex, 52); ctx.stroke();
    const al = ex > W * 0.7 ? 'right' : ex < W * 0.3 ? 'left' : 'center';
    text(ctx, e[1], ex, 30, { size: 13, weight: 700, align: al, color: c.ink });
    text(ctx, fmtMa(e[0]) + (S.day ? '  ·  ' + clockOf(e[0]) : ''), ex, 46, { size: 11, mono: true, align: al, color: c.text2 });
    text(ctx, { en: '4 600 Ma', af: '4 600 Ma' }, x0, yb + bh + 14, { size: 10, mono: true, color: c.text3 });
    text(ctx, { en: 'now', af: 'nou' }, x1, yb + bh + 14, { size: 10, align: 'right', color: c.text3 });
    if (S.day) { text(ctx, '00:00', x0, yb - 22, { size: 10, mono: true, color: c.text3 }); text(ctx, '24:00', x1, yb - 22, { size: 10, mono: true, align: 'right', color: c.text3 }); }
  }

  function drawFos(W, H) {
    const st = S.st, k = Math.min(1, S.t / 2), cx = W / 2, small = W < 640;
    // water at the top for the first steps, land later
    const seaTop = 24, ground = st < 4 ? H * 0.42 : H * 0.3;
    if (st < 4) { ctx.fillStyle = c.light ? 'rgba(56,189,248,0.18)' : 'rgba(56,189,248,0.12)'; ctx.fillRect(0, seaTop, W, ground - seaTop); text(ctx, { en: 'water', af: 'water' }, 12, seaTop + 16, { size: 11, color: c.text3 }); }
    else { ctx.fillStyle = c.light ? 'rgba(234,179,8,0.10)' : 'rgba(234,179,8,0.06)'; ctx.fillRect(0, 0, W, ground); text(ctx, { en: 'today’s land surface', af: 'vandag se landoppervlak' }, 12, ground - 8, { size: 11, color: c.text3 }); }
    // sediment layers (more of them from step 4)
    const nL = st >= 3 ? 6 : 2, lh = (H - ground) / nL, cols = c.light ? ['#d6c29a', '#c9b17f', '#bfa36f', '#b39565', '#a8885a', '#9c7c50'] : ['#5b4a32', '#54442e', '#4d3e2a', '#463826', '#3f3222', '#382c1e'];
    for (let i = 0; i < nL; i++) {
      const y = ground + i * lh; ctx.fillStyle = cols[(nL - 1 - i) % 6]; ctx.fillRect(0, y, W, lh + 1);
      if (st >= 3 && (!small || i % 2 === 0)) text(ctx, i === nL - 1 ? { en: 'oldest', af: 'oudste' } : i === 0 && st === 3 ? { en: 'youngest', af: 'jongste' } : '', W - 10, y + lh / 2 + 4, { size: 11, align: 'right', color: c.light ? '#3f2d14' : '#e7dcc5' });
    }
    if (st === 4) { ctx.fillStyle = c.stage; ctx.beginPath(); ctx.moveTo(0, ground); ctx.quadraticCurveTo(cx, ground + lh * 2.3, W, ground); ctx.lineTo(W, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = c.light ? 'rgba(234,179,8,0.10)' : 'rgba(234,179,8,0.06)'; ctx.fill(); }
    // the animal: a fish skeleton lying in the bottom layer
    const fy = st >= 3 ? ground + lh * (nL - 1.5) : ground + lh * 0.55, fx = cx, s = small ? 0.8 : 1;
    const fy2 = st === 4 ? ground + lh * 1.15 + 2 : fy;
    if (st === 0) {
      // whole fish sinking, mud covering it
      ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.ellipse(fx, fy2, 46 * s, 16 * s, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(fx + 44 * s, fy2); ctx.lineTo(fx + 66 * s, fy2 - 14 * s); ctx.lineTo(fx + 66 * s, fy2 + 14 * s); ctx.fill();
      ctx.fillStyle = cols[0]; ctx.globalAlpha = 0.85; ctx.fillRect(0, fy2 - 20 * s * k - 2, W, 40 * s * k); ctx.globalAlpha = 1;
    } else {
      const bone = st === 1 ? (c.light ? '#78716c' : '#f5f5f4') : (c.light ? '#57534e' : '#a8a29e');
      ctx.strokeStyle = bone; ctx.lineWidth = 3 * s;
      ctx.beginPath(); ctx.moveTo(fx - 44 * s, fy2); ctx.lineTo(fx + 44 * s, fy2); ctx.stroke();
      for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(fx + i * 11 * s, fy2 - 13 * s); ctx.lineTo(fx + i * 11 * s, fy2 + 13 * s); ctx.stroke(); }
      ctx.beginPath(); ctx.arc(fx - 50 * s, fy2, 8 * s, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(fx + 44 * s, fy2); ctx.lineTo(fx + 62 * s, fy2 - 12 * s); ctx.moveTo(fx + 44 * s, fy2); ctx.lineTo(fx + 62 * s, fy2 + 12 * s); ctx.stroke();
      if (st === 1) { ctx.fillStyle = 'rgba(245,158,11,' + (0.6 * (1 - k)) + ')'; ctx.beginPath(); ctx.ellipse(fx, fy2, 46 * s, 16 * s, 0, 0, Math.PI * 2); ctx.fill(); }
      if (st === 2) for (let i = 0; i < 14; i++) { const p = ((S.t * 0.4 + i / 14) % 1); ctx.fillStyle = 'rgba(96,165,250,0.8)'; ctx.beginPath(); ctx.arc(fx - 70 * s + (i % 7) * 23 * s, ground + p * (fy2 - ground), 2.5, 0, Math.PI * 2); ctx.fill(); }
      if (st === 2) text(ctx, { en: 'minerals in groundwater', af: 'minerale in grondwater' }, W - 10, ground + 20, { size: 11, align: 'right', color: c.light ? '#1d4ed8' : '#93c5fd' });
    }
    if (st === 4) { ctx.strokeStyle = c.text2; ctx.lineWidth = 1.5; [[0.2, 0.18], [0.8, 0.16]].forEach(([px, py]) => { for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.moveTo(W * px - 20, H * py + j * 6); ctx.lineTo(W * px + 20, H * py + j * 6 + 4); ctx.stroke(); } }); text(ctx, { en: 'the fossil is exposed', af: 'die fossiel word blootgelê' }, fx, fy2 - 22 * s, { size: 11, weight: 700, align: 'center', color: c.ink });
      text(ctx, { en: 'wind and rain wear the rock away', af: 'wind en reën slyt die rots weg' }, W / 2, 20, { size: 11, align: 'center', color: c.text2 }); }
    text(ctx, { en: 'sedimentary rock', af: 'sedimentêre gesteente' }, 12, H - 10, { size: 11, color: c.light ? '#3f2d14' : '#e7dcc5' });
  }

  function drawDate(W, H) {
    const p = S.p / 100, hl = ISO[S.iso][0], n = Math.log2(1 / p);
    // decay curve
    const gx0 = 50, gx1 = W < 640 ? W - 16 : W * 0.62, gy0 = 26, gy1 = H - 44, maxN = 7;
    const ax = MLX.axes(ctx, { x0: 4, y0: 14, w: gx1 - 4, h: H - 20, xMin: 0, xMax: maxN, yMin: 0, yMax: 100, xTitle: { en: 'Half-lives passed', af: 'Halfleeftye verby' }, yTitle: { en: 'Parent atoms left (%)', af: 'Moederatome oor (%)' }, xTicks: 7, yTicks: 4 });
    const { X, Y, box } = ax;
    ctx.strokeStyle = c.accent; ctx.lineWidth = 2.2; ctx.beginPath(); for (let i = 0; i <= 140; i++) { const x = i / 20; const y = 100 * Math.pow(0.5, x); i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y)); } ctx.stroke();
    [1, 2, 3].forEach(k => { ctx.fillStyle = c.text3; ctx.beginPath(); ctx.arc(X(k), Y(100 / Math.pow(2, k)), 3, 0, Math.PI * 2); ctx.fill(); });
    const xp = X(Math.min(n, maxN)), yp = Y(S.p);
    ctx.strokeStyle = c.lineHard; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(box.x0, yp); ctx.lineTo(xp, yp); ctx.lineTo(xp, box.y1); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = c.ink; ctx.beginPath(); ctx.arc(xp, yp, 5, 0, Math.PI * 2); ctx.fill();
    // atom grid: 100 atoms, parent vs daughter
    if (W >= 640) {
      const gx = gx1 + 30, size = Math.min((W - gx - 14) / 10, (H - 80) / 10), gy = 40;
      for (let i = 0; i < 100; i++) { const isP = i < S.p; ctx.fillStyle = isP ? (c.light ? '#16a34a' : '#4ade80') : (c.light ? '#a1a1aa' : '#52525b'); ctx.beginPath(); ctx.arc(gx + (i % 10 + 0.5) * size, gy + (Math.floor(i / 10) + 0.5) * size, size * 0.36, 0, Math.PI * 2); ctx.fill(); }
      text(ctx, '● ' + L(T.parent), gx, gy + size * 10 + 18, { size: 11, color: c.light ? '#16a34a' : '#4ade80' });
      text(ctx, '● ' + L(T.daughter), gx, gy + size * 10 + 34, { size: 11, color: c.text2 });
    }
  }

  window.GeoHistory = { S, update, clockOf, set(o) { Object.assign(S, o); if (o.view) segV.set(o.view); if ('day' in o) chD.set(o.day); if (o.iso) segI.set(o.iso); if (o.p) slP.set(o.p); show(); } };
  show();
});
