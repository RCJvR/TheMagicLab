/* Gr8 Beyond the solar system — three views.
 *  How far?: objects from the Moon to the Andromeda Galaxy on one LOG scale of light-travel time
 *    (each step along the axis is 10 or more times further). "Send a flash of light" races a pulse out from
 *    Earth with a clock, so learners see that light reaches the Moon in 1,3 s but the nearest star in 4,3 years.
 *    Travel times also for the Voyager 1 probe (17 km/s) and a car at 120 km/h.
 *  Milky Way: a barred spiral seen from above (Sun 26 000 ly from the centre, disc 100 000 ly across) or
 *    from the side (why the Milky Way is a band across our night sky). The picture turns as one piece, with the
 *    Sun's trip round the centre taking about 230 million years (simplified: real galaxies do not turn rigidly).
 *  Galaxy types: spiral, elliptical, irregular, with an example of each; "Test me" shows a random galaxy to name.
 *  Distances: lesson table (Moon 1,3 light seconds, Sun 8,3 light minutes, Alpha Centauri 4,3 ly …).
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, text } = MLX;
  const T = {
    aria: { en: 'Beyond the solar system: distances in light years, the Milky Way and the types of galaxies', af: 'Buite die sonnestelsel: afstande in ligjare, die Melkweg en die soorte sterrestelsels' },
    view: { en: 'View', af: 'Aansig' }, vFar: { en: 'How far?', af: 'Hoe ver?' }, vMw: { en: 'Milky Way', af: 'Melkweg' }, vGal: { en: 'Galaxy types', af: 'Soorte sterrestelsels' },
    pick: { en: 'Object', af: 'Voorwerp' },
    lightT: { en: 'Light from here takes', af: 'Lig van hier af neem' },
    km: { en: 'Distance', af: 'Afstand' }, travel: { en: 'Travel by', af: 'Reis per' },
    tLight: { en: 'Light', af: 'Lig' }, tProbe: { en: 'Space probe', af: 'Ruimtetuig' }, tCar: { en: 'Car', af: 'Motor' },
    takes: { en: 'The trip takes', af: 'Die reis duur' },
    probeNote: { en: 'Voyager 1, the furthest probe, flies at 17 km/s', af: 'Voyager 1, die verste ruimtetuig, vlieg teen 17 km/s' },
    carNote: { en: 'a car at 120 km/h, never stopping', af: '’n motor teen 120 km/h wat nooit stilhou nie' },
    lightNote: { en: 'light, the fastest thing there is: 300 000 km/s', af: 'lig, die vinnigste ding wat bestaan: 300 000 km/s' },
    flash: { en: 'Send a flash of light', af: 'Stuur ’n ligflits' }, again: { en: 'Send another flash', af: 'Stuur nog ’n flits' },
    clock: { en: 'Flash has travelled for', af: 'Die flits reis al' },
    logNote: { en: 'log scale: each step is 10 or more times further', af: 'logskaal: elke stap is 10 of meer keer verder' },
    earth: { en: 'Earth', af: 'Aarde' },
    stars: { en: 'Stars in the Milky Way', af: 'Sterre in die Melkweg' }, bil: { en: 'billion', af: 'miljard' },
    diam: { en: 'Across the disc', af: 'Oor die skyf' }, sunC: { en: 'Sun to the centre', af: 'Son tot die middelpunt' },
    gYear: { en: 'One trip round the centre', af: 'Een rondte om die middelpunt' }, passed: { en: 'Time passed', af: 'Tyd verby' },
    side: { en: 'See it from', af: 'Sien dit van' }, top: { en: 'Above', af: 'Bo' }, edge: { en: 'The side', af: 'Die kant' },
    run: { en: 'Run', af: 'Speel' }, pause: { en: 'Pause', af: 'Pouseer' }, reset: { en: 'Start again', af: 'Begin weer' },
    perS: { en: '10 million years every second', af: '10 miljoen jaar elke sekonde' },
    you: { en: 'Sun (you are here)', af: 'Son (jy is hier)' }, centre: { en: 'centre (bar of old stars)', af: 'middelpunt (balk van ou sterre)' },
    arm: { en: 'spiral arm', af: 'spiraalarm' }, bulge: { en: 'bulge', af: 'bult' }, disc: { en: 'thin disc of stars, gas and dust', af: 'dun skyf van sterre, gas en stof' },
    look: { en: 'we look along the disc and see a band of stars', af: 'ons kyk langs die skyf en sien ’n band sterre' },
    lookUp: { en: 'looking up or down: few stars', af: 'kyk op of af: min sterre' },
    shape: { en: 'Shape', af: 'Vorm' }, starsT: { en: 'Stars and gas', af: 'Sterre en gas' }, eg: { en: 'Example', af: 'Voorbeeld' }, egD: { en: 'Its distance', af: 'Sy afstand' },
    type: { en: 'Type', af: 'Soort' }, spiral: { en: 'Spiral', af: 'Spiraal' }, ellip: { en: 'Elliptical', af: 'Ellipties' }, irreg: { en: 'Irregular', af: 'Onreëlmatig' },
    test: { en: 'Test me', af: 'Toets my' }, next: { en: 'Next galaxy', af: 'Volgende sterrestelsel' }, stop: { en: 'Stop the test', af: 'Stop die toets' },
    which: { en: 'Which type is this galaxy?', af: 'Watter soort sterrestelsel is dit?' }, score: { en: 'Score', af: 'Telling' },
    right: { en: 'Correct!', af: 'Reg!' }, wrong: { en: 'Not quite: this one is', af: 'Nie heeltemal nie: hierdie een is' },
    lyS: { en: 'ly', af: 'lj' }, mlyS: { en: 'million ly', af: 'miljoen lj' }, ly: { en: 'light years', af: 'ligjare' }, ly1: { en: 'light year', af: 'ligjaar' }, mly: { en: 'million light years', af: 'miljoen ligjare' },
    capFar: { en: 'Light is the fastest thing in the universe, yet it takes 4.3 years to reach the nearest star. When you look at a star you see light that left it long ago, so you are looking into the past.', af: 'Lig is die vinnigste ding in die heelal, tog neem dit 4,3 jaar om die naaste ster te bereik. As jy na ’n ster kyk, sien jy lig wat dit lank gelede verlaat het, dus kyk jy na die verlede.' },
    capTop: { en: 'Our Sun is one of 200 to 400 billion stars in the Milky Way, a barred spiral galaxy. The Sun sits in a spiral arm about 26 000 light years from the centre and has gone round it about 20 times.', af: 'Ons Son is een van 200 tot 400 miljard sterre in die Melkweg, ’n gebalkte spiraalsterrestelsel. Die Son lê in ’n spiraalarm sowat 26 000 ligjaar van die middelpunt af en het al sowat 20 keer om dit gegaan.' },
    capEdge: { en: 'From the side the Milky Way is a thin disc with a bulge in the middle. We live inside the disc, so on a dark night we see it as a bright band of stars across the sky.', af: 'Van die kant af is die Melkweg ’n dun skyf met ’n bult in die middel. Ons woon binne-in die skyf, dus sien ons dit op ’n donker nag as ’n helder band sterre oor die lug.' },
    capGal: { en: 'Galaxies are sorted by their shape. From South Africa you can see two irregular galaxies with your own eyes: the Large and Small Magellanic Clouds.', af: 'Sterrestelsels word volgens hul vorm gesorteer. Vanuit Suid-Afrika kan jy twee onreëlmatige sterrestelsels met die blote oog sien: die Groot en Klein Magelhaanse Wolk.' },
    capTest: { en: 'Look at the shape: a flat disc with arms, a smooth round or egg shape, or no clear shape at all?', af: 'Kyk na die vorm: ’n plat skyf met arms, ’n gladde ronde of eiervorm, of glad geen duidelike vorm nie?' },
    u: {
      s: [{ en: 'second', af: 'sekonde' }, { en: 'seconds', af: 'sekondes' }], min: [{ en: 'minute', af: 'minuut' }, { en: 'minutes', af: 'minute' }],
      h: [{ en: 'hour', af: 'uur' }, { en: 'hours', af: 'uur' }], d: [{ en: 'day', af: 'dag' }, { en: 'days', af: 'dae' }],
      y: [{ en: 'year', af: 'jaar' }, { en: 'years', af: 'jaar' }], ky: [{ en: 'thousand years', af: 'duisend jaar' }, { en: 'thousand years', af: 'duisend jaar' }],
      My: [{ en: 'million years', af: 'miljoen jaar' }, { en: 'million years', af: 'miljoen jaar' }], By: [{ en: 'billion years', af: 'miljard jaar' }, { en: 'billion years', af: 'miljard jaar' }],
    },
  };
  const YR = 365.25 * 86400, C = 299792.458, LY = C * YR;   // seconds per year; km/s; km per light year
  // key, name, distance (km), colour, radius
  const O = [
    ['moon', { en: 'Moon', af: 'Maan' }, 384400, '#cbd5e1', 4],
    ['sun', { en: 'Sun', af: 'Son' }, 149.6e6, '#fbbf24', 7],
    ['neptune', { en: 'Neptune (edge of the planets)', af: 'Neptunus (rand van die planete)' }, 4495e6, '#6d8cf5', 4],
    ['alpha', { en: 'Alpha Centauri (nearest star)', af: 'Alpha Centauri (naaste ster)' }, 4.3 * LY, '#fde68a', 5],
    ['sirius', { en: 'Sirius (brightest star at night)', af: 'Sirius (helderste ster in die nag)' }, 8.6 * LY, '#dbeafe', 5],
    ['centre', { en: 'Centre of the Milky Way', af: 'Middelpunt van die Melkweg' }, 26000 * LY, '#f5d0a9', 7],
    ['lmc', { en: 'Large Magellanic Cloud', af: 'Groot Magelhaanse Wolk' }, 160000 * LY, '#7dd3fc', 6],
    ['andromeda', { en: 'Andromeda Galaxy', af: 'Andromeda-sterrestelsel' }, 2.5e6 * LY, '#c4b5fd', 7],
  ];
  const byK = Object.fromEntries(O.map(o => [o[0], o]));
  const SPEED = { light: C, probe: 17, car: 120 / 3600 };   // km/s
  const G = [ // galaxy types: key, label, shape, stars, example, distance
    ['spiral', T.spiral,
      { en: 'flat spinning disc with spiral arms round a bright bulge', af: 'plat draaiende skyf met spiraalarms om ’n helder bult' },
      { en: 'old and young stars; gas and dust where new stars form', af: 'ou en jong sterre; gas en stof waar nuwe sterre vorm' },
      { en: 'Milky Way, Andromeda', af: 'Melkweg, Andromeda' }, { en: 'Andromeda: 2.5 million ly', af: 'Andromeda: 2,5 miljoen lj' }],
    ['ellip', T.ellip,
      { en: 'smooth ball or egg shape, no arms', af: 'gladde bal- of eiervorm, geen arms nie' },
      { en: 'mostly old yellow-red stars, little gas', af: 'meestal ou geel-rooi sterre, min gas' },
      { en: 'M87 (Messier 87)', af: 'M87 (Messier 87)' }, { en: 'about 53 million ly', af: 'sowat 53 miljoen lj' }],
    ['irreg', T.irreg,
      { en: 'no clear shape, often small', af: 'geen duidelike vorm nie, dikwels klein' },
      { en: 'lots of gas and many young blue stars', af: 'baie gas en baie jong blou sterre' },
      { en: 'Large and Small Magellanic Clouds', af: 'Groot en Klein Magelhaanse Wolk' }, { en: '160 000 and 200 000 ly', af: '160 000 en 200 000 lj' }],
  ];
  const S = { view: 'far', sel: 'alpha', by: 'light', flash: -1, mwSide: 'top', run: true, t: 0, gal: 'spiral', quiz: null, score: [0, 0] };

  // ── number formats ──
  const n3 = (v) => v >= 100 ? MLX.big(v) : MLX.num(v, v >= 10 ? (v % 1 ? 1 : 0) : (v % 1 ? 1 : 0));
  const unitW = (u, v) => L(T.u[u][Math.abs(v - 1) < 1e-9 ? 0 : 1]);
  function fmtDur(sec) {
    const y = sec / YR;
    if (sec < 60) return MLX.num(sec, sec < 10 ? 1 : 0) + ' ' + unitW('s', +sec.toFixed(1));
    if (sec < 3600) return MLX.num(sec / 60, sec < 600 ? 1 : 0) + ' ' + unitW('min', +(sec / 60).toFixed(1));
    if (sec < 86400 * 2) return MLX.num(sec / 3600, sec < 36000 ? 1 : 0) + ' ' + unitW('h', +(sec / 3600).toFixed(1));
    if (y < 1) return MLX.num(sec / 86400, 0) + ' ' + unitW('d', Math.round(sec / 86400));
    if (y < 1000) return MLX.num(y, y < 10 ? 1 : 0) + ' ' + unitW('y', +y.toFixed(1));
    if (y < 1e6) return (y < 1e4 ? MLX.num(y / 1e3, 1) : MLX.big(y / 1e3)) + ' ' + unitW('ky', 2);
    if (y < 1e9) return (y < 1e7 ? MLX.num(y / 1e6, 1) : MLX.big(y / 1e6)) + ' ' + unitW('My', 2);
    return (y < 1e10 ? MLX.num(y / 1e9, 1) : MLX.big(y / 1e9)) + ' ' + unitW('By', 2);
  }
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  function fmtKm(km) {
    if (km < 1e10) return MLX.big(km < 1e6 ? km : Math.round(km / 1e5) * 1e5) + ' km';
    const e = Math.floor(Math.log10(km)), m = km / Math.pow(10, e);
    return MLX.num(m, 1) + ' × 10' + String(e).split('').map(d => SUP[+d]).join('') + ' km';
  }
  function fmtLy(km) {
    const ly = km / LY;
    if (ly >= 1e6) return MLX.num(ly / 1e6, 1) + ' ' + L(T.mlyS);
    return n3(ly) + ' ' + L(T.lyS);
  }

  // ── layout ──
  const ui = MLX.layout(root, { height: (w) => w < 640 ? 380 : Math.max(360, Math.min(440, Math.round(w * 0.5))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky');
  const prim = MLX.primary(ui.side, { label: T.lightT, unit: '' });
  const ro = MLX.readout(prim.el, [['a', T.km], ['b', T.takes], ['c', T.passed], ['d', T.egD]]);
  const rowEls = prim.el.querySelectorAll('.mlx-row'), rowLab = prim.el.querySelectorAll('.mlx-row > span:first-child');
  const head = prim.el.querySelector('.mlx-card-title'), unitEl = prim.el.querySelector('.mlx-primary-unit');

  const cv = MLX.card(ui.side, T.view);
  const segView = MLX.seg(cv, { options: [['far', T.vFar], ['mw', T.vMw], ['gal', T.vGal]], value: S.view, onChange: (v) => { S.view = v; show(); } });

  // How far?
  const cF = MLX.card(ui.side, null);
  const fld = MLX.h('div', { class: 'mlx-field' }); cF.appendChild(fld);
  fld.appendChild(MLX.h('div', { class: 'mlx-field-head' }, [MLX.h('span', { text: L(T.pick) })]));
  const sel = MLX.h('select', { class: 'mlx-select', 'aria-label': L(T.pick) }); fld.appendChild(sel);
  O.forEach(o => sel.appendChild(MLX.h('option', { value: o[0], text: L(o[1]) })));
  sel.value = S.sel; sel.addEventListener('change', () => { S.sel = sel.value; update(); });
  const segBy = MLX.seg(cF, { label: T.travel, options: [['light', T.tLight], ['probe', T.tProbe], ['car', T.tCar]], value: S.by, onChange: (v) => { S.by = v; update(); } });
  const byNote = MLX.h('p', { class: 'mlx-note' }); byNote.style.cssText = 'margin:6px 0 0;font-size:13px;line-height:1.45;opacity:.78'; cF.appendChild(byNote);
  const bF = MLX.h('div', { class: 'mlx-btns' }); cF.appendChild(bF);
  const bFlash = MLX.button(bF, T.flash, () => { S.flash = 0; update(); loop.start(); }, 'primary');

  // Milky Way
  const cM = MLX.card(ui.side, null);
  const segSide = MLX.seg(cM, { label: T.side, options: [['top', T.top], ['edge', T.edge]], value: S.mwSide, onChange: (v) => { S.mwSide = v; update(); } });
  const bM = MLX.h('div', { class: 'mlx-btns' }); cM.appendChild(bM);
  const bRun = MLX.button(bM, T.pause, () => { S.run = !S.run; update(); }, 'primary');
  MLX.button(bM, T.reset, () => { S.t = 0; update(); });
  const mwNote = MLX.h('p', { text: L(T.perS) }); mwNote.style.cssText = 'margin:6px 0 0;font-size:13px;opacity:.78'; cM.appendChild(mwNote);

  // Galaxy types
  const cG = MLX.card(ui.side, null);
  const segGal = MLX.seg(cG, { label: T.type, options: G.map(g => [g[0], g[1]]), value: S.gal, onChange: (v) => pickGal(v) });
  const qMsg = MLX.h('p', { 'aria-live': 'polite' }); qMsg.style.cssText = 'margin:8px 0 0;font-size:14px;line-height:1.45;min-height:1.4em'; cG.appendChild(qMsg);
  const bG = MLX.h('div', { class: 'mlx-btns' }); cG.appendChild(bG);
  const bTest = MLX.button(bG, T.test, () => { if (S.quiz && !S.quiz.done) { S.quiz = null; qMsg.textContent = ''; } else newQuiz(); update(); }, 'primary');

  function pickGal(v) {
    if (S.quiz && !S.quiz.done) {
      const ok = v === S.quiz.type; S.quiz.done = true; S.quiz.pick = v; S.score[1]++; if (ok) S.score[0]++;
      const g = G.find(x => x[0] === S.quiz.type);
      qMsg.textContent = (ok ? L(T.right) : L(T.wrong) + ' ' + L(g[1]).toLowerCase() + '.') + '  ' + L(T.score) + ': ' + S.score[0] + '/' + S.score[1];
      qMsg.style.color = ok ? (MLX.colors().light ? '#1f8a3e' : '#4acf6b') : (MLX.colors().light ? '#a86a00' : '#f5b23d');
      S.gal = S.quiz.type; segGal.set(S.gal);
    } else { S.gal = v; S.quiz = null; qMsg.textContent = ''; }
    update();
  }
  function newQuiz() {
    let type; do { type = G[Math.floor(Math.random() * 3)][0]; } while (S.quiz && type === S.quiz.type && Math.random() < 0.6);
    S.quiz = { type, seed: Math.floor(Math.random() * 1e6), tilt: 0.35 + Math.random() * 0.6, rot: Math.random() * Math.PI, done: false };
    segGal.set(null); qMsg.textContent = L(T.which); qMsg.style.color = '';
  }

  function show() {
    cF.style.display = S.view === 'far' ? '' : 'none';
    cM.style.display = S.view === 'mw' ? '' : 'none';
    cG.style.display = S.view === 'gal' ? '' : 'none';
    update();
  }

  function setRows(labels) { labels.forEach((lab, i) => { rowEls[i].style.display = lab ? '' : 'none'; if (lab) rowLab[i].textContent = L(lab); }); }

  function update() {
    let cap;
    if (S.view === 'far') {
      const o = byK[S.sel], sec = o[2] / C;
      head.textContent = L(T.lightT);
      const parts = fmtDur(sec).split(' '); prim.set(parts[0]); unitEl.textContent = parts.slice(1).join(' ');
      setRows([T.km, T.takes, S.flash >= 0 ? T.clock : null, null]);
      ro.set('a', o[2] >= LY ? fmtLy(o[2]) : fmtKm(o[2]));
      ro.set('b', fmtDur(o[2] / SPEED[S.by]));
      if (S.flash >= 0) ro.set('c', fmtDur(Math.pow(10, S.flash)));
      byNote.textContent = L(S.by === 'light' ? T.lightNote : S.by === 'probe' ? T.probeNote : T.carNote);
      bFlash.textContent = L(S.flash >= 0 ? T.again : T.flash);
      cap = T.capFar;
    } else if (S.view === 'mw') {
      head.textContent = L(T.stars); prim.set(MLX.af ? '200–400' : '200–400'); unitEl.textContent = L(T.bil);
      setRows([T.diam, T.sunC, T.gYear, T.passed]);
      ro.set('a', '100 000 ' + L(T.lyS)); ro.set('b', '26 000 ' + L(T.lyS)); ro.set('c', fmtDur(230e6 * YR)); ro.set('d', fmtDur(S.t * YR));
      bRun.textContent = L(S.run ? T.pause : T.run);
      cap = S.mwSide === 'top' ? T.capTop : T.capEdge;
    } else {
      const quizOn = S.quiz && !S.quiz.done, g = G.find(x => x[0] === S.gal);
      head.textContent = L(T.type);
      if (quizOn) { prim.set('?'); unitEl.textContent = ''; setRows([null, null, null, null]); }
      else {
        prim.set(L(g[1])); unitEl.textContent = '';
        setRows([T.shape, T.starsT, T.eg, T.egD]);
        ro.set('a', L(g[2])); ro.set('b', L(g[3])); ro.set('c', L(g[4])); ro.set('d', L(g[5]));
      }
      bTest.textContent = L(quizOn ? T.stop : S.quiz ? T.next : T.test);
      cap = S.quiz ? T.capTest : T.capGal;
    }
    ui.setCaption(cap);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + ui.caption.textContent);
    ui.cv.draw();
  }

  // ── animation ──
  const FLASH_END = Math.log10(2.5e6 * YR) + 0.4;
  function tick(dt) {
    let redraw = false;
    if (S.view === 'far' && S.flash >= 0 && S.flash < FLASH_END) { S.flash = Math.min(FLASH_END, S.flash + dt * 1.4); redraw = true; }
    if (S.view === 'mw' && S.run && !MLX.reducedMotion) { S.t += dt * 1e7; redraw = true; }
    if (redraw) update();
  }
  const loop = MLX.loop(ui.cv.el, tick); loop.start();
  if (MLX.reducedMotion) S.run = false;
  MLX.onTheme(() => update());

  // click an object to choose it
  let hits = [];
  ui.cv.el.addEventListener('click', (e) => {
    const r = ui.cv.el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    let best = null, bd = 1e9;
    hits.forEach(h => { const d = Math.hypot(h.x - x, h.y - y); if (d < Math.max(16, h.r + 8) && d < bd) { bd = d; best = h; } });
    if (best) { S.sel = best.k; sel.value = best.k; update(); }
  });

  // ── drawing (always a night sky: this is a picture of space) ──
  let ctx;
  const ink = '#f2f5f9', t2 = 'rgba(226,232,240,0.74)', t3 = 'rgba(226,232,240,0.56)', hl = '#93c5fd';
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function sky(W, H, n, a) { const r = rng(7); ctx.fillStyle = 'rgba(255,255,255,' + a + ')'; for (let i = 0; i < n; i++) { const s = r() * 1.3 + 0.3; ctx.fillRect(r() * W, r() * H, s, s); } }
  function draw(cx, W, H) {
    ctx = cx; hits = [];
    ctx.fillStyle = '#05070c'; ctx.fillRect(0, 0, W, H);
    if (S.view === 'far') drawFar(W, H); else if (S.view === 'mw') (S.mwSide === 'top' ? drawTop : drawEdge)(W, H); else drawGal(W, H);
  }
  function dot(x, y, r, col, glow) {
    if (glow) { const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3); g.addColorStop(0, col + '66'); g.addColorStop(1, col + '00'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 3, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }

  function drawFar(W, H) {
    sky(W, H, 120, 0.35);
    const small = W < 640, x0 = small ? 46 : 70, x1 = W - (small ? 18 : 30), y = H * 0.5;
    const lo = 0, hi = Math.log10(2.5e6 * YR) + 0.3, X = (lg) => x0 + 14 + (lg - lo) / (hi - lo) * (x1 - x0 - 14);
    // axis with time ticks
    ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
    const TK = [[1, T.u.s[0]], [60, T.u.min[0]], [3600, T.u.h[0]], [86400, T.u.d[0]], [YR, T.u.y[0]], [1e3 * YR, { en: '1000 years', af: '1000 jaar' }], [1e6 * YR, { en: '1 million years', af: '1 miljoen jaar' }]];
    TK.forEach(([s, lab], i) => {
      const x = X(Math.log10(s));
      ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(x, 28); ctx.lineTo(x, H - 44); ctx.stroke(); ctx.setLineDash([]);
      const l = (i < 5 ? '1 ' : '') + L(lab);
      if (!small || i % 2 === 0 || i === 6) text(ctx, l, x, H - 28, { size: small ? 10 : 11, align: 'center', color: t3 });
    });
    text(ctx, L({ en: 'time for light to arrive', af: 'tyd vir lig om aan te kom' }), W / 2, H - 10, { size: 11, align: 'center', color: t3 });
    text(ctx, T.logNote, x1, 18, { size: 11, align: 'right', color: t3 });
    // Earth at the start
    dot(x0, y, 6, '#3b82f6'); text(ctx, T.earth, x0, y + 22, { size: 11, weight: 700, align: 'center', color: ink });
    const reach = S.flash >= 0 ? S.flash : -1;
    // flash
    if (reach >= 0) {
      const fx = reach <= 0 ? x0 : Math.min(x1, X(reach));
      ctx.strokeStyle = 'rgba(253,224,71,0.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(fx, y); ctx.stroke();
      dot(fx, y, 4, '#fde047', true);
    }
    O.forEach((o, i) => {
      const lg = Math.log10(o[2] / C), x = X(lg), on = o[0] === S.sel, lit = reach >= lg;
      dot(x, y, o[4] * (small ? 0.85 : 1), o[3], lit || on);
      if (on) { ctx.strokeStyle = hl; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, o[4] + 5, 0, Math.PI * 2); ctx.stroke(); }
      hits.push({ k: o[0], x, y, r: o[4] });
      const up = i % 2 === 0, lift = i >= 6 ? 20 : 0, nm = L(o[1]).replace(/ \(.*\)$/, '');
      const ly = up ? y - 22 - lift : y + 30 + lift;
      if (W >= 520 || on || lit) {
        ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y + (up ? -o[4] - 2 : o[4] + 2)); ctx.lineTo(x, up ? ly + 4 : ly - 12); ctx.stroke();
        text(ctx, nm, x, ly, { size: on ? 13 : small ? 10 : 11, weight: on ? 700 : 500, align: x > W - 70 ? 'right' : x < 70 ? 'left' : 'center', color: on || lit ? ink : t2 });
      }
    });
  }

  function arms(W, H, cx, cy, R, rot, flat, mode) {
    // barred spiral from seeded points; mode 'mw' or a quiz/type picture
    const r = rng(11);
    const put = (px, py, s, col) => { const a = Math.atan2(py, px) + rot, d = Math.hypot(px, py); ctx.fillStyle = col; ctx.fillRect(cx + Math.cos(a) * d * R - s / 2, cy + Math.sin(a) * d * R * flat - s / 2, s, s); };
    for (let i = 0; i < 1600; i++) {           // two main arms from the ends of the bar
      const arm = i % 2, u = r(), d = 0.17 + u * 0.83, th = arm * Math.PI + Math.log(d / 0.17) * 2.1 + (r() - 0.5) * 0.6;
      const col = r() < 0.25 ? 'rgba(186,215,255,0.9)' : 'rgba(235,235,245,0.6)';
      put(Math.cos(th) * d, Math.sin(th) * d, r() < 0.1 ? 2 : 1.3, col);
    }
    for (let i = 0; i < 500; i++) {            // disc haze
      const d = Math.sqrt(r()), th = r() * Math.PI * 2;
      put(Math.cos(th) * d, Math.sin(th) * d, 1, 'rgba(210,210,230,0.25)');
    }
    for (let i = 0; i < 300; i++) {            // the bar of old stars
      const bx = (r() - 0.5) * 0.36, by = (r() - 0.5) * 0.09;
      put(bx, by, 1.4, 'rgba(255,214,160,0.8)');
    }
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.16); g.addColorStop(0, 'rgba(255,236,200,0.95)'); g.addColorStop(1, 'rgba(255,200,140,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, cy, R * 0.16, R * 0.16 * flat, 0, 0, Math.PI * 2); ctx.fill();
  }

  function drawTop(W, H) {
    sky(W, H, 80, 0.3);
    const small = W < 640, cx = W / 2, cy = H / 2 + 4, R = Math.min(W * 0.46, H * 0.46);
    const rot = -2 * Math.PI * S.t / 230e6;
    arms(W, H, cx, cy, R, rot, 1, 'mw');
    // Sun: 26 000 / 50 000 of the radius, on an arm
    const sa = Math.PI * 0.62 + rot, sr = R * 0.52, sx = cx + Math.cos(sa) * sr, sy = cy + Math.sin(sa) * sr;
    ctx.strokeStyle = 'rgba(147,197,253,0.35)'; ctx.setLineDash([3, 5]); ctx.beginPath(); ctx.arc(cx, cy, sr, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    dot(sx, sy, 4, '#fde047', true); ctx.strokeStyle = hl; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(sx, sy, 9, 0, Math.PI * 2); ctx.stroke();
    text(ctx, T.you, sx + (sx < cx ? -14 : 14), sy + 4, { size: 12, weight: 700, align: sx < cx ? 'right' : 'left', color: ink });
    text(ctx, T.centre, cx, cy + R * 0.2 + 18, { size: 11, align: 'center', color: t2 });
    // scale bar 100 000 ly across
    const yb = H - 14; ctx.strokeStyle = t2; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx - R, yb - 6); ctx.lineTo(cx - R, yb); ctx.lineTo(cx + R, yb); ctx.lineTo(cx + R, yb - 6); ctx.stroke();
    ctx.fillStyle = '#05070c'; ctx.fillRect(cx - 80, yb - 8, 160, 14);
    text(ctx, '100 000 ' + L(T.ly), cx, yb + 3, { size: 11, mono: true, align: 'center', color: t2 });
    if (!small) text(ctx, T.arm, cx + R * 0.78, cy - R * 0.78, { size: 11, color: t3 });
  }

  function drawEdge(W, H) {
    sky(W, H, 60, 0.25);
    const cx = W / 2, cy = H * 0.46, R = W * 0.44, r = rng(5);
    // thin disc + bulge
    for (let i = 0; i < 2600; i++) {
      const d = (r() - 0.5) * 2, z = (r() + r() + r() - 1.5) * 0.03 * (1 - Math.abs(d) * 0.5);
      ctx.fillStyle = r() < 0.2 ? 'rgba(186,215,255,0.8)' : 'rgba(235,235,245,0.55)'; ctx.fillRect(cx + d * R, cy + z * R, 1.3, 1.3);
    }
    for (let i = 0; i < 700; i++) {
      const a = r() * Math.PI * 2, d = Math.pow(r(), 0.7) * 0.14;
      ctx.fillStyle = 'rgba(255,214,160,0.75)'; ctx.fillRect(cx + Math.cos(a) * d * R, cy + Math.sin(a) * d * R * 0.6, 1.4, 1.4);
    }
    ctx.fillStyle = 'rgba(40,24,16,0.55)'; ctx.fillRect(cx - R, cy - 1, 2 * R, 2);    // dust lane
    // the Sun and two sight lines
    const sx = cx - R * 0.52, sy = cy;
    dot(sx, sy, 4, '#fde047', true);
    ctx.strokeStyle = 'rgba(253,224,71,0.6)'; ctx.lineWidth = 1.5;
    const arrow = (x2, y2) => { ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(x2, y2); ctx.stroke(); const a = Math.atan2(y2 - sy, x2 - sx); ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - 8 * Math.cos(a - 0.4), y2 - 8 * Math.sin(a - 0.4)); ctx.moveTo(x2, y2); ctx.lineTo(x2 - 8 * Math.cos(a + 0.4), y2 - 8 * Math.sin(a + 0.4)); ctx.stroke(); };
    arrow(cx + R * 0.15, sy); arrow(sx, cy - H * 0.28);
    text(ctx, T.you, sx, sy + 26, { size: 12, weight: 700, align: 'center', color: ink });
    const lines = (s, x, y, al) => { ctx.font = '500 12px "Cabinet Grotesk", sans-serif'; MLX.wrap(ctx, s, W * 0.36).forEach((l, i) => text(ctx, l, x, y + i * 15, { size: 12, align: al, color: t2 })); };
    lines(T.look, cx + R * 0.18, sy + 30, 'left');
    lines(T.lookUp, sx + 10, cy - H * 0.3, 'left');
    text(ctx, T.bulge, cx, cy - R * 0.12 - 6, { size: 11, align: 'center', color: t3 });
    text(ctx, T.disc, cx, H - 40, { size: 11, align: 'center', color: t3 });
    const yb = H - 14; ctx.strokeStyle = t2; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx - R, yb - 6); ctx.lineTo(cx - R, yb); ctx.lineTo(cx + R, yb); ctx.lineTo(cx + R, yb - 6); ctx.stroke();
    ctx.fillStyle = '#05070c'; ctx.fillRect(cx - 80, yb - 8, 160, 14);
    text(ctx, '100 000 ' + L(T.ly), cx, yb + 3, { size: 11, mono: true, align: 'center', color: t2 });
  }

  function drawGal(W, H) {
    sky(W, H, 90, 0.3);
    const q = S.quiz, type = q ? q.type : S.gal, cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.4;
    const seed = q ? q.seed : 3, r = rng(seed);
    if (type === 'spiral') {
      const flat = q ? q.tilt : 0.62, rot = q ? q.rot : 0.3;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(q ? q.rot * 0.6 : -0.25); ctx.translate(-cx, -cy);
      arms(W, H, cx, cy, R, rot, flat);
      ctx.restore();
    } else if (type === 'ellip') {
      const e = q ? 0.55 + (seed % 40) / 100 : 0.72, a = q ? q.rot : 0.4;
      for (let i = 0; i < 2400; i++) {
        const d = Math.pow(r(), 1.9), th = r() * Math.PI * 2, x = Math.cos(th) * d * R * 0.85, y = Math.sin(th) * d * R * 0.85 * e;
        ctx.fillStyle = 'rgba(255,' + Math.round(200 + 30 * (1 - d)) + ',150,' + (0.75 - d * 0.45) + ')';
        ctx.fillRect(cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a), 1.3, 1.3);
      }
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.3); g.addColorStop(0, 'rgba(255,232,190,0.85)'); g.addColorStop(1, 'rgba(255,200,140,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 0.3, 0, Math.PI * 2); ctx.fill();
    } else {
      // ragged clumps of young blue stars and glowing gas, no clear shape
      const gauss = () => (r() + r() + r() - 1.5) / 1.5;
      const k0 = 4 + Math.floor(r() * 4), cl = [];
      for (let k = 0; k < k0; k++) cl.push([gauss() * R * 1.0, gauss() * R * 0.65, R * (0.1 + r() * 0.22), r() * Math.PI, 0.3 + r() * 0.7]);
      for (let i = 0; i < 900; i++) {            // faint scattered stars over the whole body
        const x = gauss() * R * 1.05, y = gauss() * R * 0.7;
        ctx.fillStyle = 'rgba(220,226,245,0.35)'; ctx.fillRect(cx + x, cy + y, 1.1, 1.1);
      }
      cl.forEach(([bx, by, br, ang, el]) => {
        const g = ctx.createRadialGradient(cx + bx, cy + by, 0, cx + bx, cy + by, br * 1.3); g.addColorStop(0, 'rgba(150,190,255,0.22)'); g.addColorStop(1, 'rgba(150,190,255,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx + bx, cy + by, br * 1.3, 0, Math.PI * 2); ctx.fill();
        for (let i = 0; i < 260; i++) {
          const u = gauss() * br, v = gauss() * br * el, x = u * Math.cos(ang) - v * Math.sin(ang), y = u * Math.sin(ang) + v * Math.cos(ang), p = r();
          ctx.fillStyle = p < 0.55 ? 'rgba(170,205,255,0.9)' : p < 0.65 ? 'rgba(255,150,190,0.8)' : 'rgba(235,235,245,0.6)';
          ctx.fillRect(cx + bx + x, cy + by + y, p < 0.08 ? 2 : 1.3, p < 0.08 ? 2 : 1.3);
        }
      });
    }
    if (!q || q.done) text(ctx, L(G.find(g => g[0] === type)[1]), 14, 24, { size: 14, weight: 700, color: ink });
    else text(ctx, T.which, 14, 24, { size: 14, weight: 700, color: ink });
  }

  window.BeyondSolarSystem = {
    S, update, fmtDur, fmtKm,
    frames(n) { for (let i = 0; i < (n || 1); i++) tick(1 / 60); },
    set(o) { Object.assign(S, o); if (o.sel) sel.value = o.sel; if (o.mwSide) segSide.set(o.mwSide); if (o.gal) segGal.set(o.gal); if (o.by) segBy.set(o.by); if (o.view) segView.set(o.view); show(); },
    pickGal, newQuiz,
  };
  show();
});
