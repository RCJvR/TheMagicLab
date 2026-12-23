/* Gr9 The birth, life and death of stars — three views, all driven by one star mass (0,5 to 40 solar masses).
 *  Life story: the five CAPS stages for that mass (nebula → main sequence → red giant or red supergiant →
 *    planetary nebula or supernova → white dwarf, neutron star or black hole), step by step or played through.
 *    "Show the forces" draws gravity pulling in and fusion pressure pushing out: balanced on the main sequence.
 *  Mass and lifetime: main-sequence lifetime against mass on log–log axes, through the four values in the
 *    workbook table (0,5 → 56 billion years, 1 → 10 billion, 10 → 20 million, 25 → 7 million).
 *  Put in order: tap the stages of the chosen star's life in order.
 *  Simplified thresholds: below 8 solar masses → white dwarf; 8 to 25 → neutron star; above 25 → black hole.
 *  Sizes and temperatures are typical round values (red giant ~100 × the Sun, white dwarf ~ the size of Earth,
 *  neutron star ~20 km across).
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, text } = MLX;
  const T = {
    aria: { en: 'Star life cycle simulator: the stages of a star’s life, how mass sets its lifetime, and putting the stages in order', af: 'Sterlewensiklussimulator: die stadiums van ’n ster se lewe, hoe massa sy leeftyd bepaal, en die stadiums in volgorde plaas' },
    view: { en: 'View', af: 'Aansig' }, vLife: { en: 'Life story', af: 'Lewensverhaal' }, vGraph: { en: 'Mass and lifetime', af: 'Massa en leeftyd' }, vOrder: { en: 'Put in order', af: 'Plaas in volgorde' },
    mass: { en: 'Star mass', af: 'Stermassa' }, sm: { en: 'solar masses', af: 'sonmassas' }, sm1: { en: 'solar mass', af: 'sonmassa' },
    sunlike: { en: 'Sun-like', af: 'Soos die Son' }, massive: { en: 'Massive', af: 'Massief' },
    stage: { en: 'Stage', af: 'Stadium' }, of: { en: 'of', af: 'van' },
    size: { en: 'Size', af: 'Grootte' }, temp: { en: 'Surface temperature', af: 'Oppervlaktemperatuur' }, age: { en: 'Age of the star', af: 'Ouderdom van die ster' },
    ends: { en: 'Ends as', af: 'Eindig as' }, msLife: { en: 'Main-sequence lifetime', af: 'Hoofreeksleeftyd' },
    prev: { en: 'Previous', af: 'Vorige' }, next: { en: 'Next', af: 'Volgende' }, play: { en: 'Play its whole life', af: 'Speel sy hele lewe' }, stop: { en: 'Stop', af: 'Stop' },
    forces: { en: 'Show the forces', af: 'Wys die kragte' }, gravity: { en: 'gravity pulls in', af: 'swaartekrag trek in' }, press: { en: 'fusion pressure pushes out', af: 'fusiedruk stoot uit' },
    balanced: { en: 'balanced: the star stays the same size', af: 'in ewewig: die ster bly dieselfde grootte' },
    noFusion: { en: 'no fusion yet: gravity wins and the cloud collapses', af: 'nog geen fusie nie: swaartekrag wen en die wolk stort ineen' },
    outer: { en: 'core fuel used up: the core shrinks, the outer layers swell', af: 'kernbrandstof opgebruik: die kern krimp, die buitenste lae swel' },
    gone: { en: 'no fusion: nothing holds gravity back', af: 'geen fusie nie: niks hou swaartekrag terug nie' },
    notScale: { en: 'sizes not to scale', af: 'groottes nie volgens skaal nie' }, sunNow: { en: 'our Sun is here now', af: 'ons Son is nou hier' },
    lifeT: { en: 'Main-sequence lifetime', af: 'Hoofreeksleeftyd' }, years: { en: 'years', af: 'jaar' },
    xT: { en: 'Star mass (solar masses)', af: 'Stermassa (sonmassas)' }, yT: { en: 'Lifetime (years)', af: 'Leeftyd (jaar)' },
    table: { en: 'values from the workbook table', af: 'waardes uit die werkboektabel' }, sn: { en: 'more than 8: ends in a supernova', af: 'meer as 8: eindig in ’n supernova' },
    tapFirst: { en: 'Tap the first stage of this star’s life.', af: 'Tik die eerste stadium van hierdie ster se lewe.' },
    tapNext: { en: 'Good. Now the next stage.', af: 'Goed. Nou die volgende stadium.' },
    tapWrong: { en: 'Not yet: think about what happens before that.', af: 'Nog nie: dink oor wat voor dit gebeur.' },
    done: { en: 'All five in order!', af: 'Al vyf in volgorde!' }, mistakes: { en: 'wrong taps', af: 'verkeerde tikke' }, shuffle: { en: 'Try again', af: 'Probeer weer' },
    which: { en: 'Order the life of', af: 'Orden die lewe van' },
    capLife: { en: 'A star’s mass decides how long it lives and how it dies. Stars up to about 8 solar masses end gently as white dwarfs; heavier stars explode as supernovae.', af: '’n Ster se massa bepaal hoe lank dit leef en hoe dit sterf. Sterre tot sowat 8 sonmassas eindig rustig as witdwerge; swaarder sterre ontplof as supernovas.' },
    capGraph: { en: 'Heavier stars have more fuel but burn it much faster, so they live far shorter lives. A star 10 times the Sun’s mass lasts only about 20 million years; the Sun lasts about 10 billion.', af: 'Swaarder sterre het meer brandstof, maar verbrand dit baie vinniger, dus leef hulle baie korter. ’n Ster met 10 keer die Son se massa hou net sowat 20 miljoen jaar; die Son hou sowat 10 miljard jaar.' },
    capOrder: { en: 'Both paths start with a nebula and a main-sequence star. They split when the fuel in the core runs out.', af: 'Albei paaie begin met ’n newel en ’n hoofreeksster. Hulle skei wanneer die brandstof in die kern opraak.' },
    mil: { en: 'million', af: 'miljoen' }, bil: { en: 'billion', af: 'miljard' },
  };
  // stage definitions: key, name, description
  const ST = {
    neb: [{ en: 'Nebula', af: 'Newel' }, { en: 'A huge cloud of gas (mostly hydrogen) and dust. Gravity pulls a denser part together into a hot, spinning protostar.', af: '’n Reusagtige wolk gas (meestal waterstof) en stof. Swaartekrag trek ’n digter deel saam tot ’n warm, draaiende protoster.' }],
    ms: [{ en: 'Main-sequence star', af: 'Hoofreeksster' }, { en: 'Nuclear fusion turns hydrogen into helium in the core. Fusion pressure out balances gravity in, so the star shines steadily: the longest stage.', af: 'Kernfusie verander waterstof in die kern in helium. Fusiedruk na buite balanseer swaartekrag na binne, dus skyn die ster bestendig: die langste stadium.' }],
    rg: [{ en: 'Red giant', af: 'Rooi reus' }, { en: 'The hydrogen in the core runs out. The core shrinks and heats up while the outer layers swell and cool, so the star glows red.', af: 'Die waterstof in die kern raak op. Die kern krimp en word warmer terwyl die buitenste lae swel en afkoel, dus gloei die ster rooi.' }],
    pn: [{ en: 'Planetary nebula', af: 'Planetêre newel' }, { en: 'The outer layers drift off into space as a glowing shell of gas around the hot core.', af: 'Die buitenste lae dryf die ruimte in as ’n gloeiende dop gas om die warm kern.' }],
    wd: [{ en: 'White dwarf', af: 'Witdwerg' }, { en: 'The leftover core: about the size of Earth but extremely dense. No fusion happens, so it slowly cools and dims.', af: 'Die oorblywende kern: sowat so groot soos die Aarde, maar uiters dig. Geen fusie vind plaas nie, dus koel dit stadig af en verdof.' }],
    rsg: [{ en: 'Red supergiant', af: 'Rooi superreus' }, { en: 'The core runs out of hydrogen and fuses heavier elements, up to iron. The star swells to hundreds of times the Sun’s size.', af: 'Die kern se waterstof raak op en dit smelt swaarder elemente saam, tot by yster. Die ster swel tot honderde kere die Son se grootte.' }],
    sn: [{ en: 'Supernova', af: 'Supernova' }, { en: 'Fusion can no longer hold the core up. It collapses in a second and the star explodes, briefly outshining a whole galaxy and scattering new elements.', af: 'Fusie kan die kern nie meer ophou nie. Dit stort in ’n sekonde ineen en die ster ontplof, skyn kortliks helderder as ’n hele sterrestelsel en strooi nuwe elemente rond.' }],
    ns: [{ en: 'Neutron star', af: 'Neutronster' }, { en: 'The collapsed core: about 20 km across, yet heavier than the Sun. A teaspoon of it would weigh about a billion tonnes.', af: 'Die ineengestorte kern: sowat 20 km breed, tog swaarder as die Son. ’n Teelepel daarvan sou sowat ’n miljard ton weeg.' }],
    bh: [{ en: 'Black hole', af: 'Swart gat' }, { en: 'The heaviest cores collapse completely. Gravity is so strong that not even light can escape.', af: 'Die swaarste kerne stort heeltemal ineen. Swaartekrag is so sterk dat selfs lig nie kan ontsnap nie.' }],
  };
  const pathFor = (m) => m < 8 ? ['neb', 'ms', 'rg', 'pn', 'wd'] : ['neb', 'ms', 'rsg', 'sn', m > 25 ? 'bh' : 'ns'];
  // main-sequence lifetime: log–log interpolation through the workbook table
  const TAB = [[0.5, 56e9], [1, 10e9], [10, 20e6], [25, 7e6]];
  function life(m) {
    let i = m <= 1 ? 0 : m <= 10 ? 1 : 2;
    const [m0, t0] = TAB[i], [m1, t1] = TAB[i + 1];
    const k = Math.log(t1 / t0) / Math.log(m1 / m0);
    return t0 * Math.pow(m / m0, k);
  }
  const mFromV = (v) => 0.5 * Math.pow(80, v / 100);    // slider 0..100 → 0,5 … 40 solar masses
  const vFromM = (m) => 100 * Math.log(m / 0.5) / Math.log(80);
  const S = { view: 'life', v: vFromM(1), i: 1, play: false, pt: 0, forces: false, t: 0, ord: null };
  const Mv = (v) => { const m = mFromV(v); return m < 2 ? Math.round(m * 10) / 10 : Math.round(m); };
  const M = () => { const m = mFromV(S.v); return m < 2 ? Math.round(m * 10) / 10 : Math.round(m); };

  const fmtY = (y) => y >= 1e9 ? MLX.num(y / 1e9, y < 1e10 ? 1 : 0) + ' ' + L(T.bil) + ' ' + L(T.years)
    : y >= 1e6 ? MLX.num(y / 1e6, y < 1e7 ? 1 : 0) + ' ' + L(T.mil) + ' ' + L(T.years) : MLX.big(y) + ' ' + L(T.years);
  const tempK = (k) => MLX.big(Math.round(k / 100) * 100) + ' °C';
  function facts(key, m) {
    const tl = life(m);
    const R = Math.pow(m, 0.8), Tms = 5500 * Math.pow(m, 0.55);
    const D = {
      neb: [{ en: 'light years across', af: 'ligjare breed' }, { en: 'about −260 °C', af: 'sowat −260 °C' }, { en: 'not born yet', af: 'nog nie gebore nie' }],
      ms: [MLX.num(R, R < 10 ? 1 : 0) + ' × ' + L({ en: 'the Sun', af: 'die Son' }), tempK(Tms), { en: '0 to ', af: '0 tot ' }],
      rg: [{ en: 'about 100 × the Sun', af: 'sowat 100 × die Son' }, { en: 'about 3 000 °C', af: 'sowat 3 000 °C' }, null],
      rsg: [{ en: 'about 500–1 000 × the Sun', af: 'sowat 500–1 000 × die Son' }, { en: 'about 3 300 °C', af: 'sowat 3 300 °C' }, null],
      pn: [{ en: 'about 1 light year across', af: 'sowat 1 ligjaar breed' }, { en: 'core about 100 000 °C', af: 'kern sowat 100 000 °C' }, null],
      sn: [{ en: 'blasts out at 10 000 km/s', af: 'skiet uit teen 10 000 km/s' }, { en: 'billions of °C inside', af: 'miljarde °C binne' }, null],
      wd: [{ en: 'about the size of Earth', af: 'sowat so groot soos die Aarde' }, { en: 'about 25 000 °C, slowly cooling', af: 'sowat 25 000 °C, koel stadig af' }, null],
      ns: [{ en: 'about 20 km across', af: 'sowat 20 km breed' }, { en: 'about 1 million °C', af: 'sowat 1 miljoen °C' }, null],
      bh: [{ en: 'a few tens of km', af: '’n paar tiene km' }, { en: 'gives off no light', af: 'gee geen lig af nie' }, null],
    }[key];
    let age;
    if (key === 'neb') age = L(D[2]);
    else if (key === 'ms') age = L(D[2]) + fmtY(tl);
    else if (key === 'rg' || key === 'rsg') age = L({ en: 'about ', af: 'sowat ' }) + fmtY(tl);
    else age = L({ en: 'about ', af: 'sowat ' }) + fmtY(tl * 1.1);
    return [L(D[0]), L(D[1]), age];
  }

  // ── layout ──
  const ui = MLX.layout(root, { height: (w) => w < 640 ? 360 : Math.max(360, Math.min(430, Math.round(w * 0.5))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky');
  const prim = MLX.primary(ui.side, { label: T.stage, unit: '' });
  const ro = MLX.readout(prim.el, [['a', T.size], ['b', T.temp], ['c', T.age], ['d', T.ends]]);
  const rowEls = prim.el.querySelectorAll('.mlx-row'), rowLab = prim.el.querySelectorAll('.mlx-row > span:first-child');
  const head = prim.el.querySelector('.mlx-card-title'), unitEl = prim.el.querySelector('.mlx-primary-unit');
  const desc = MLX.h('p'); desc.style.cssText = 'margin:10px 0 0;font-size:14px;line-height:1.5;opacity:.85'; prim.el.appendChild(desc);

  const cv = MLX.card(ui.side, T.view);
  const segView = MLX.seg(cv, { options: [['life', T.vLife], ['graph', T.vGraph], ['order', T.vOrder]], value: S.view, onChange: (v) => { S.view = v; if (v === 'order') newOrder(); show(); } });

  const cM = MLX.card(ui.side, null);
  const sl = MLX.slider(cM, { label: T.mass, min: 0, max: 100, step: 1, value: S.v, fmt: (v) => { const m = Mv(v); return MLX.num(m, m < 2 ? 1 : 0) + ' ' + L(m === 1 ? T.sm1 : T.sm); }, ends: false,
    onInput: (v) => { S.v = v; if (S.view === 'order') newOrder(); update(); } });
  const bQ = MLX.h('div', { class: 'mlx-btns' }); cM.appendChild(bQ);
  MLX.button(bQ, T.sunlike, () => setMass(1));
  MLX.button(bQ, T.massive, () => setMass(15));
  function setMass(m) { S.v = vFromM(m); sl.set(S.v); if (S.view === 'order') newOrder(); update(); }

  const cL = MLX.card(ui.side, null);
  const bL = MLX.h('div', { class: 'mlx-btns' }); cL.appendChild(bL);
  const bPrev = MLX.button(bL, T.prev, () => { stopPlay(); S.i = Math.max(0, S.i - 1); S.t = 0; update(); });
  const bNext = MLX.button(bL, T.next, () => { stopPlay(); S.i = Math.min(4, S.i + 1); S.t = 0; update(); }, 'primary');
  const bL2 = MLX.h('div', { class: 'mlx-btns' }); cL.appendChild(bL2);
  const bPlay = MLX.button(bL2, T.play, () => { if (S.play) stopPlay(); else { S.play = true; S.i = 0; S.pt = 0; S.t = 0; } update(); });
  const chF = MLX.check(cL, { label: T.forces, value: S.forces, onChange: (v) => { S.forces = v; update(); } });
  function stopPlay() { S.play = false; }

  const cO = MLX.card(ui.side, null);
  const oMsg = MLX.h('p', { 'aria-live': 'polite' }); oMsg.style.cssText = 'margin:0 0 10px;font-size:14px;line-height:1.45'; cO.appendChild(oMsg);
  const oBtns = MLX.h('div', { class: 'mlx-btns' }); oBtns.style.flexWrap = 'wrap'; cO.appendChild(oBtns);
  const oAgain = MLX.h('div', { class: 'mlx-btns' }); cO.appendChild(oAgain);
  MLX.button(oAgain, T.shuffle, () => { newOrder(); update(); });

  function newOrder() {
    const p = pathFor(M()), sh = p.slice();
    do { for (let i = sh.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [sh[i], sh[j]] = [sh[j], sh[i]]; } } while (sh.join() === p.join());
    S.ord = { path: p, shuffled: sh, got: 0, wrong: 0, msg: T.tapFirst, bad: false };
    oBtns.innerHTML = '';
    sh.forEach(k => {
      const b = MLX.button(oBtns, ST[k][0], () => tapOrder(k, b));
      b.dataset.k = k;
    });
  }
  function tapOrder(k, b) {
    const o = S.ord; if (!o || o.got >= 5) return;
    if (o.path[o.got] === k) { o.got++; b.disabled = true; b.setAttribute('aria-pressed', 'true'); o.msg = o.got >= 5 ? T.done : T.tapNext; o.bad = false; }
    else { o.wrong++; o.msg = T.tapWrong; o.bad = true; }
    update();
  }

  function show() {
    cL.style.display = S.view === 'life' ? '' : 'none';
    cO.style.display = S.view === 'order' ? '' : 'none';
    update();
  }

  function setRows(labels) { labels.forEach((lab, i) => { rowEls[i].style.display = lab ? '' : 'none'; if (lab) rowLab[i].textContent = L(lab); }); }

  function update() {
    const m = M(), p = pathFor(m), key = p[S.i], end = ST[p[4]][0];
    let cap;
    if (S.view === 'life') {
      head.textContent = L(T.stage) + ' ' + (S.i + 1) + ' ' + L(T.of) + ' 5';
      prim.set(L(ST[key][0])); unitEl.textContent = '';
      const f = facts(key, m);
      setRows([T.size, T.temp, T.age, T.ends]);
      ro.set('a', f[0]); ro.set('b', f[1]); ro.set('c', f[2]); ro.set('d', L(end));
      desc.style.display = ''; desc.textContent = L(ST[key][1]);
      bPrev.disabled = S.i === 0; bNext.disabled = S.i === 4;
      bPlay.textContent = L(S.play ? T.stop : T.play);
      cap = T.capLife;
    } else if (S.view === 'graph') {
      head.textContent = L(T.lifeT);
      const parts = fmtY(life(m)).split(' '); prim.set(parts[0]); unitEl.textContent = parts.slice(1).join(' ');
      setRows([T.ends, null, null, null]); ro.set('a', L(end));
      desc.style.display = 'none';
      cap = T.capGraph;
    } else {
      if (!S.ord || S.ord.path.join() !== p.join()) newOrder();
      const o = S.ord;
      head.textContent = L(T.which);
      prim.set(MLX.num(m, m < 2 ? 1 : 0)); unitEl.textContent = L(m === 1 ? T.sm1 : T.sm);
      setRows([T.mistakes, null, null, null]); ro.set('a', String(o.wrong));
      desc.style.display = 'none';
      oMsg.textContent = L(o.msg);
      oMsg.style.color = o.got >= 5 ? (MLX.colors().light ? '#1f8a3e' : '#4acf6b') : o.bad ? (MLX.colors().light ? '#a86a00' : '#f5b23d') : '';
      cap = T.capOrder;
    }
    ui.setCaption(cap);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + (S.view === 'life' ? L(ST[key][0]) + ': ' + L(ST[key][1]) : ui.caption.textContent));
    ui.cv.draw();
  }

  // ── animation ──
  function tick(dt) {
    if (S.view !== 'life') return;
    S.t += dt;
    if (S.play) { S.pt += dt; if (S.pt > 3.2) { S.pt = 0; S.t = 0; if (S.i < 4) S.i++; else S.play = false; update(); return; } }
    if (!MLX.reducedMotion) ui.cv.draw();
  }
  MLX.loop(ui.cv.el, tick).start();
  MLX.onTheme(() => update());

  // click a stage on the timeline strip
  let hits = [];
  ui.cv.el.addEventListener('click', (e) => {
    const r = ui.cv.el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const h = hits.find(h => Math.abs(h.x - x) < h.w / 2 && Math.abs(h.y - y) < 22);
    if (h) { stopPlay(); S.i = h.i; S.t = 0; update(); }
  });

  // ── drawing: always a night sky ──
  let ctx;
  const ink = '#f2f5f9', t2 = 'rgba(226,232,240,0.74)', t3 = 'rgba(226,232,240,0.56)', hl = '#93c5fd';
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function sky(W, H) { const r = rng(9); ctx.fillStyle = 'rgba(255,255,255,0.3)'; for (let i = 0; i < 110; i++) { const s = r() * 1.3 + 0.3; ctx.fillRect(r() * W, r() * H, s, s); } }
  function glow(x, y, r, inner, outer) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, inner); g.addColorStop(1, outer); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
  // colour of a main-sequence star by mass: red-orange (small) → yellow (Sun) → blue-white (massive)
  function msCol(m) { return m < 0.8 ? '#ffb070' : m < 1.5 ? '#ffe9a8' : m < 3 ? '#f4f6ff' : '#bcd2ff'; }

  function draw(cx, W, H) {
    ctx = cx; hits = [];
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, W, H);
    sky(W, H);
    if (S.view === 'life') drawLife(W, H); else if (S.view === 'graph') drawGraph(W, H); else drawOrder(W, H);
  }

  function arrowsIn(x, y, r, len, col) {
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2.5;
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4 + Math.PI / 8, x1 = x + Math.cos(a) * (r + len), y1 = y + Math.sin(a) * (r + len), x2 = x + Math.cos(a) * (r + 4), y2 = y + Math.sin(a) * (r + 4);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 + Math.cos(a - 0.45) * 8, y2 + Math.sin(a - 0.45) * 8); ctx.lineTo(x2 + Math.cos(a + 0.45) * 8, y2 + Math.sin(a + 0.45) * 8); ctx.fill();
    }
  }
  function arrowsOut(x, y, r0, r1, col) {
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2.5;
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4, x1 = x + Math.cos(a) * r0, y1 = y + Math.sin(a) * r0, x2 = x + Math.cos(a) * r1, y2 = y + Math.sin(a) * r1;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - Math.cos(a - 0.45) * 8, y2 - Math.sin(a - 0.45) * 8); ctx.lineTo(x2 - Math.cos(a + 0.45) * 8, y2 - Math.sin(a + 0.45) * 8); ctx.fill();
    }
  }

  function drawLife(W, H) {
    const m = M(), p = pathFor(m), key = p[S.i], small = W < 640;
    const stripH = small ? 58 : 64, cx = W / 2, cy = (H - stripH) / 2 + 6, U = Math.min(W, H - stripH) / 2 - 18, t = S.t;
    let R = 0, st = 'none';   // R = visible radius for the forces overlay; st = force state
    const rr = rng(21);
    if (key === 'neb') {
      const shrink = Math.min(1, t / 3) * 0.35;
      for (let i = 0; i < 900; i++) {
        const a = rr() * Math.PI * 2, d = Math.pow(rr(), 0.6) * U * (1 - shrink * rr()), sw = a + t * 0.15 * (1 - d / U);
        ctx.fillStyle = rr() < 0.5 ? 'rgba(120,170,255,0.32)' : rr() < 0.5 ? 'rgba(255,140,180,0.26)' : 'rgba(180,150,120,0.3)';
        ctx.fillRect(cx + Math.cos(sw) * d * 1.25, cy + Math.sin(sw) * d * 0.8, 2, 2);
      }
      glow(cx, cy, U * 0.18 + shrink * 20, 'rgba(255,200,150,' + (0.25 + shrink) + ')', 'rgba(255,200,150,0)');
      R = U * 0.5; st = 'collapse';
    } else if (key === 'ms') {
      R = U * (0.16 + 0.12 * Math.min(1, Math.log10(m / 0.5 + 1)));
      const col = msCol(m), pul = 1 + Math.sin(t * 2) * 0.01;
      glow(cx, cy, R * 2.4, col + '55', col + '00');
      glow(cx, cy, R * pul, '#ffffff', col);
      st = 'balance';
    } else if (key === 'rg' || key === 'rsg') {
      const grow = Math.min(1, t / 1.5), big = key === 'rsg' ? 0.85 : 0.62;
      R = U * (0.25 + (big - 0.25) * grow);
      glow(cx, cy, R * 1.25, 'rgba(255,120,80,0.35)', 'rgba(255,90,60,0)');
      glow(cx, cy, R, 'rgba(255,170,110,0.95)', 'rgba(220,60,40,0.85)');
      glow(cx, cy, R * 0.1, '#ffffff', 'rgba(255,240,200,0.6)');
      st = 'giant';
    } else if (key === 'pn') {
      const e = Math.min(1, 0.4 + t / 4);
      for (let k = 0; k < 3; k++) {
        ctx.strokeStyle = ['rgba(120,220,200,0.55)', 'rgba(190,140,255,0.45)', 'rgba(255,120,140,0.35)'][k]; ctx.lineWidth = U * 0.06;
        ctx.beginPath(); ctx.ellipse(cx, cy, U * (0.45 + k * 0.12) * e, U * (0.36 + k * 0.1) * e, 0.3, 0, Math.PI * 2); ctx.stroke();
      }
      glow(cx, cy, 14, '#ffffff', 'rgba(200,220,255,0)'); R = 6; st = 'off';
    } else if (key === 'sn') {
      const e = (t % 3.2) / 3.2, rad = U * (0.15 + 0.9 * e);
      glow(cx, cy, rad, 'rgba(255,255,230,' + (1 - e * 0.6) + ')', 'rgba(255,170,60,0)');
      for (let i = 0; i < 260; i++) { const a = rr() * Math.PI * 2, d = rad * (0.6 + rr() * 0.5); ctx.fillStyle = rr() < 0.5 ? 'rgba(255,200,120,0.8)' : 'rgba(150,200,255,0.7)'; ctx.fillRect(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 2, 2); }
      R = 0; st = 'off';
    } else if (key === 'wd') {
      for (let k = 0; k < 2; k++) { ctx.strokeStyle = 'rgba(190,140,255,' + (0.12 - k * 0.05) + ')'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(cx, cy, U * (0.75 + k * 0.12), 0, Math.PI * 2); ctx.stroke(); }
      const dim = Math.max(0.55, 1 - t / 30);
      glow(cx, cy, 34, 'rgba(220,230,255,' + 0.5 * dim + ')', 'rgba(220,230,255,0)'); glow(cx, cy, 9, '#ffffff', 'rgba(210,225,255,' + dim + ')'); R = 9; st = 'off';
    } else if (key === 'ns') {
      const a = t * 3;
      ctx.strokeStyle = 'rgba(150,200,255,0.5)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - Math.cos(a) * U * 0.8, cy - Math.sin(a) * U * 0.3); ctx.lineTo(cx + Math.cos(a) * U * 0.8, cy + Math.sin(a) * U * 0.3); ctx.stroke();
      glow(cx, cy, 26, 'rgba(180,210,255,0.7)', 'rgba(180,210,255,0)'); glow(cx, cy, 6, '#ffffff', '#cfe0ff'); R = 6; st = 'off';
    } else if (key === 'bh') {
      ctx.save(); ctx.translate(cx, cy); ctx.scale(1, 0.32);
      for (let k = 0; k < 4; k++) { ctx.strokeStyle = ['rgba(255,190,110,0.8)', 'rgba(255,140,70,0.6)', 'rgba(255,110,60,0.4)', 'rgba(255,90,60,0.25)'][k]; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, U * (0.32 + k * 0.1), 0, Math.PI * 2); ctx.stroke(); }
      ctx.restore();
      ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(cx, cy, U * 0.22, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,200,130,0.85)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, U * 0.23, 0, Math.PI * 2); ctx.stroke();
      R = U * 0.22; st = 'off';
    }
    if (key === 'ms' && Math.abs(m - 1) < 0.05) text(ctx, T.sunNow, cx, cy + R + 34, { size: 12, weight: 700, align: 'center', color: '#fde047' });
    // forces overlay
    if (S.forces && R > 0) {
      const g = '#fca5a5', pr = '#fde047';
      if (st === 'balance') { arrowsIn(cx, cy, R, 34, g); arrowsOut(cx, cy, R * 0.3, R * 0.85, pr); }
      else if (st === 'collapse') arrowsIn(cx, cy, R * 0.6, 40, g);
      else if (st === 'giant') { arrowsIn(cx, cy, R * 0.12, 18, g); arrowsOut(cx, cy, R * 0.35, R * 0.9, 'rgba(255,200,120,0.85)'); }
      else arrowsIn(cx, cy, Math.max(R, 10), 30, g);
      const msg = st === 'balance' ? T.balanced : st === 'collapse' ? T.noFusion : st === 'giant' ? T.outer : T.gone;
      text(ctx, msg, 12, 22, { size: 12, weight: 700, color: ink });
      text(ctx, '■ ' + L(T.gravity), 12, 40, { size: 11, color: g });
      if (st === 'balance' || st === 'giant') text(ctx, '■ ' + L(T.press), 12, 56, { size: 11, color: pr });
    } else text(ctx, T.notScale, W - 10, 18, { size: 11, align: 'right', color: t3 });
    // stage strip
    const y = H - stripH / 2, w = (W - 20) / 5;
    ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(10 + w / 2, y - 8); ctx.lineTo(W - 10 - w / 2, y - 8); ctx.stroke();
    p.forEach((k, i) => {
      const x = 10 + w * (i + 0.5), on = i === S.i, past = i < S.i;
      ctx.fillStyle = on ? hl : past ? 'rgba(147,197,253,0.6)' : 'rgba(255,255,255,0.25)';
      ctx.beginPath(); ctx.arc(x, y - 8, on ? 6 : 4, 0, Math.PI * 2); ctx.fill();
      ctx.font = (on ? 700 : 500) + ' ' + (small ? 10 : 12) + 'px "Cabinet Grotesk", sans-serif';
      if (small && !on) return hits.push({ i, x, y: y + 4, w });
      const lines = small ? [L(ST[k][0])] : MLX.wrap(ctx, ST[k][0], w - 6);
      const lx = small ? Math.min(W - 60, Math.max(60, x)) : x;
      lines.forEach((l, j) => text(ctx, l, lx, y + 12 + j * 13, { size: small ? 12 : 12, weight: on ? 700 : 500, align: 'center', color: on ? ink : t2 }));
      hits.push({ i, x, y: y + 4, w });
    });
  }

  function drawGraph(W, H) {
    ctx.fillStyle = 'rgba(5,7,12,0.7)'; ctx.fillRect(0, 0, W, H);
    const lg = Math.log10, xMin = lg(0.5), xMax = lg(40), yMin = 6, yMax = 11;
    const ax = MLX.axes(ctx, { x0: 14, y0: 8, w: W - 22, h: H - 14, xMin, xMax, yMin, yMax, xTitle: T.xT, yTitle: T.yT, xTicks: 5, yTicks: 5,
      fmtX: () => '', fmtY: () => '' });
    const { X, Y, box } = ax;
    // tick labels: masses and powers of ten
    const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
    for (let e = 6; e <= 11; e++) text(ctx, '10' + String(e).split('').map(d => SUP[+d]).join(''), box.x0 - 6, Y(e) + 4, { size: 12, mono: true, align: 'right', color: t3 });
    [0.5, 1, 2, 5, 10, 20, 40].forEach(mm => { const x = X(lg(mm)); text(ctx, MLX.num(mm, mm < 1 ? 1 : 0), x, box.y1 + 16, { size: 12, mono: true, align: 'center', color: t3 }); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.beginPath(); ctx.moveTo(x, box.y0); ctx.lineTo(x, box.y1); ctx.stroke(); });
    // supernova zone
    const x8 = X(lg(8));
    ctx.fillStyle = 'rgba(248,113,113,0.08)'; ctx.fillRect(x8, box.y0, box.x1 - x8, box.y1 - box.y0);
    ctx.strokeStyle = 'rgba(248,113,113,0.5)'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(x8, box.y0); ctx.lineTo(x8, box.y1); ctx.stroke(); ctx.setLineDash([]);
    text(ctx, W < 640 ? { en: 'supernova', af: 'supernova' } : T.sn, W < 640 ? box.x1 - 4 : x8 + 6, box.y1 - 8, { size: 11, align: W < 640 ? 'right' : 'left', color: '#fca5a5' });
    // curve
    ctx.strokeStyle = hl; ctx.lineWidth = 2; ctx.beginPath();
    for (let i = 0; i <= 120; i++) { const m = 0.5 * Math.pow(80, i / 120), x = X(lg(m)), y = Y(lg(life(m))); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke();
    TAB.forEach(([mm, tt]) => { ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(X(lg(mm)), Y(lg(tt)), 4.5, 0, Math.PI * 2); ctx.fill(); });
    text(ctx, '● ' + L(T.table), box.x1 - 6, box.y0 + (W < 640 ? 30 : 14) + (W < 640 ? 0 : 16), { size: 11, align: 'right', color: '#fde047' });
    // chosen mass
    const m = M(), x = X(lg(m)), y = Y(lg(life(m)));
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(x, box.y1); ctx.lineTo(x, y); ctx.lineTo(box.x0, y); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = msCol(m); ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
    text(ctx, fmtY(life(m)), x + (x > W * 0.6 ? -12 : 12), y - 10, { size: 12, weight: 700, align: x > W * 0.6 ? 'right' : 'left', color: ink });
  }

  function drawOrder(W, H) {
    const o = S.ord; if (!o) return;
    const n = 5, gap = W < 640 ? 6 : 12, w = (W - 20 - gap * (n - 1)) / n, y = H * 0.38, hh = Math.min(120, H * 0.36);
    for (let i = 0; i < n; i++) {
      const x = 10 + i * (w + gap), filled = i < o.got;
      ctx.strokeStyle = filled ? hl : 'rgba(255,255,255,0.25)'; ctx.lineWidth = filled ? 2 : 1; ctx.setLineDash(filled ? [] : [4, 4]);
      MLX.roundRect(ctx, x, y - hh / 2, w, hh, 10); ctx.stroke(); ctx.setLineDash([]);
      text(ctx, String(i + 1), x + 10, y - hh / 2 + 18, { size: 12, mono: true, color: t3 });
      if (filled) {
        const k = o.path[i];
        const col = { neb: '#93c5fd', ms: msCol(M()), rg: '#f87171', rsg: '#ef4444', pn: '#c4b5fd', wd: '#e0e7ff', sn: '#fef08a', ns: '#a5b4fc', bh: '#000' }[k];
        if (k === 'bh') { ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(x + w / 2, y - 8, 12, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#fdba74'; ctx.lineWidth = 2; ctx.stroke(); }
        else glow(x + w / 2, y - 8, k === 'rg' || k === 'rsg' ? 22 : 14, '#ffffff', col);
        ctx.font = '700 ' + (W < 640 ? 10 : 12) + 'px "Cabinet Grotesk", sans-serif';
        MLX.wrap(ctx, ST[k][0], w - 8).forEach((l, j) => text(ctx, l, x + w / 2, y + 28 + j * 13, { size: W < 640 ? 10 : 12, weight: 700, align: 'center', color: ink }));
      }
      if (i < n - 1) text(ctx, '→', x + w + gap / 2, y + 4, { size: 12, align: 'center', color: t3 });
    }
    text(ctx, L(T.which) + ' ' + MLX.num(M(), M() < 2 ? 1 : 0) + ' ' + L(M() === 1 ? T.sm1 : T.sm), W / 2, 30, { size: 14, weight: 700, align: 'center', color: ink });
  }

  window.StarLife = {
    S, update, life, M,
    frames(n) { for (let i = 0; i < (n || 1); i++) tick(1 / 60); },
    set(o) { Object.assign(S, o); if (o.m) { S.v = vFromM(o.m); sl.set(S.v); } if (o.view) segView.set(o.view); if ('forces' in o) chF.set(o.forces); if (o.view === 'order') newOrder(); show(); },
    tap(k) { const b = [...oBtns.children].find(b => b.dataset.k === k); if (b) b.click(); },
  };
  show();
});
