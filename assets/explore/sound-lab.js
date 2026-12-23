/* Gr8 Sound — three views in one module.
 *  Sound wave: air (or water or steel) particles pushed back and forth along the direction the wave travels,
 *    making compressions and rarefactions. Speed v depends on the medium (air 340, water 1 500, steel 5 000 m/s);
 *    λ = v / f and T = 1 / f. The picture shows 5 m of the medium and runs very much slower than real sound.
 *    The graph under the particles is the air pressure along the wave (high at a compression, low at a
 *    rarefaction). Higher frequency = higher pitch; bigger amplitude = louder. "Play" makes the tone (Web Audio).
 *  Echo: a clap travels to a wall and back. t = 2d / v; d = v t / 2. People hear a separate echo when it comes
 *    back at least 0,1 s after the clap (17 m or more away in air).
 *  Who hears it: hearing ranges on a log scale (Wikipedia "Hearing range"): human 20–20 000 Hz, elephant 16–12 000,
 *    dog 67–45 000, cat 45–64 000, bat 2 000–110 000, dolphin 75–150 000. Below 20 Hz = infrasound,
 *    above 20 000 Hz = ultrasound.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text } = MLX;
  const T = {
    aria: { en: 'Sound simulator: particles in a sound wave, an echo from a wall, and the hearing ranges of people and animals', af: 'Klanksimulator: deeltjies in \'n klankgolf, \'n eggo van \'n muur af, en die gehoorgrense van mense en diere' },
    view: { en: 'View', af: 'Aansig' }, vWave: { en: 'Sound wave', af: 'Klankgolf' }, vEcho: { en: 'Echo', af: 'Eggo' }, vHear: { en: 'Who hears it?', af: 'Wie hoor dit?' },
    medium: { en: 'Medium', af: 'Medium' }, air: { en: 'Air', af: 'Lug' }, water: { en: 'Water', af: 'Water' }, steel: { en: 'Steel', af: 'Staal' },
    freq: { en: 'Frequency f', af: 'Frekwensie f' }, amp: { en: 'Amplitude (loudness)', af: 'Amplitude (luidheid)' },
    play: { en: 'Play the sound', af: 'Speel die klank' }, stop: { en: 'Stop the sound', af: 'Stop die klank' },
    lam: { en: 'Wavelength λ = v ÷ f', af: 'Golflengte λ = v ÷ f' }, per: { en: 'Period T = 1 ÷ f', af: 'Periode T = 1 ÷ f' }, v: { en: 'Speed of sound v', af: 'Spoed van klank v' },
    pitch: { en: 'Pitch', af: 'Toonhoogte' }, loud: { en: 'Loudness', af: 'Luidheid' },
    low: { en: 'low', af: 'laag' }, mid: { en: 'medium', af: 'medium' }, high: { en: 'high', af: 'hoog' },
    soft: { en: 'soft', af: 'sag' }, medL: { en: 'medium', af: 'medium' }, loudL: { en: 'loud', af: 'hard' },
    comp: { en: 'compression', af: 'verdigting' }, rare: { en: 'rarefaction', af: 'verdunning' },
    press: { en: 'Pressure along the wave', af: 'Druk langs die golf' }, hiP: { en: 'high', af: 'hoog' }, loP: { en: 'low', af: 'laag' },
    dirW: { en: 'the wave travels this way', af: 'die golf beweeg hierheen' }, src: { en: 'speaker', af: 'luidspreker' },
    scale5: { en: '5 m of the medium, shown very much slower than real sound', af: '5 m van die medium, baie stadiger as regte klank gewys' },
    oneP: { en: 'one particle: it only moves back and forth', af: 'een deeltjie: dit beweeg net heen en weer' },
    // echo
    dist: { en: 'Distance to the wall d', af: 'Afstand na die muur d' }, clap: { en: 'Clap', af: 'Klap' },
    tBack: { en: 'Time for the echo t = 2d ÷ v', af: 'Tyd vir die eggo t = 2d ÷ v' }, sep: { en: 'Heard as a separate echo?', af: 'As \'n aparte eggo gehoor?' },
    yes: { en: 'yes (0,1 s or more)', af: 'ja (0,1 s of meer)' }, no: { en: 'no: it blends with the clap', af: 'nee: dit smelt saam met die klap' },
    wall: { en: 'wall', af: 'muur' }, you: { en: 'you', af: 'jy' }, out: { en: 'out', af: 'heen' }, back: { en: 'back', af: 'terug' },
    shipW: { en: 'seabed', af: 'seebodem' }, ship: { en: 'ship (sonar)', af: 'skip (sonar)' },
    // hearing
    fHear: { en: 'Frequency', af: 'Frekwensie' }, who: { en: 'Who can hear it', af: 'Wie kan dit hoor' }, kind: { en: 'Kind of sound', af: 'Soort klank' },
    infra: { en: 'infrasound', af: 'infraklank' }, audible: { en: 'audible to people', af: 'hoorbaar vir mense' }, ultra: { en: 'ultrasound', af: 'ultraklank' },
    nobody: { en: 'none of these', af: 'nie een van hierdie nie' },
    human: { en: 'Humans', af: 'Mense' }, elephant: { en: 'Elephants', af: 'Olifante' }, dog: { en: 'Dogs', af: 'Honde' }, cat: { en: 'Cats', af: 'Katte' }, bat: { en: 'Bats', af: 'Vlermuise' }, dolphin: { en: 'Dolphins', af: 'Dolfyne' },
    // captions
    capWave: { en: 'Sound is a longitudinal wave: the particles move back and forth in the same direction as the wave. Where they bunch up is a compression; where they spread out is a rarefaction.', af: 'Klank is \'n longitudinale golf: die deeltjies beweeg heen en weer in dieselfde rigting as die golf. Waar hulle saamdruk is \'n verdigting; waar hulle uitsprei is \'n verdunning.' },
    capF: { en: 'Higher frequency: more compressions every second, so a higher pitch. The compressions are closer together (shorter wavelength).', af: 'Hoër frekwensie: meer verdigtings elke sekonde, dus \'n hoër toonhoogte. Die verdigtings is nader aan mekaar (korter golflengte).' },
    capA: { en: 'Bigger amplitude: the particles move further and the compressions are squeezed tighter, so the sound is louder. The pitch stays the same.', af: 'Groter amplitude: die deeltjies beweeg verder en die verdigtings word stywer saamgedruk, dus is die klank harder. Die toonhoogte bly dieselfde.' },
    capM: { en: 'Sound travels faster in liquids and fastest in solids, because the particles are closer together. At the same frequency the wavelength is longer.', af: 'Klank beweeg vinniger in vloeistowwe en die vinnigste in vaste stowwe, omdat die deeltjies nader aan mekaar is. By dieselfde frekwensie is die golflengte langer.' },
    capEcho: { en: 'An echo is sound reflected from a hard surface. Measure the time t and you can work out the distance: d = v × t ÷ 2 (the sound goes there and back).', af: '\'n Eggo is klank wat van \'n harde oppervlak af weerkaats. Meet die tyd t en jy kan die afstand bereken: d = v × t ÷ 2 (die klank gaan heen en terug).' },
    capSonar: { en: 'Ships use sonar: they send ultrasound pulses down and time the echo from the seabed. In sea water sound travels at about 1 500 m/s.', af: 'Skepe gebruik sonar: hulle stuur ultraklankpulse af en meet die tyd van die eggo van die seebodem af. In seewater beweeg klank teen ongeveer 1 500 m/s.' },
    capHear: { en: 'People hear from about 20 Hz to 20 000 Hz. Sound below that is infrasound (elephants use it); sound above it is ultrasound (bats and dolphins use it to find their way).', af: 'Mense hoor van ongeveer 20 Hz tot 20 000 Hz. Klank laer as dit is infraklank (olifante gebruik dit); klank hoër as dit is ultraklank (vlermuise en dolfyne gebruik dit om hul pad te vind).' },
  };
  const MED = { air: 340, water: 1500, steel: 5000 };
  const ANIMALS = [['human', 20, 20000], ['elephant', 16, 12000], ['dog', 67, 45000], ['cat', 45, 64000], ['bat', 2000, 110000], ['dolphin', 75, 150000]];
  const S = { view: 'wave', med: 'air', f: 440, A: 7, cap: 'wave', phase: 0, d: 85, emed: 'air', clapT: -1, hf: 440 };

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 460 : Math.max(360, Math.min(420, Math.round(w * 0.44))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.lam, unit: 'm' });
  const ro = MLX.readout(prim.el, [['a', T.per], ['b', T.v], ['c', T.pitch]]);
  const cv = MLX.card(ui.side, T.view);
  MLX.seg(cv, { options: [['wave', T.vWave], ['echo', T.vEcho], ['hear', T.vHear]], value: 'wave', onChange: (v) => { S.view = v; if (v !== 'wave') tone(false); show(); } });

  const cW = MLX.card(ui.side, null);
  MLX.seg(cW, { label: T.medium, options: [['air', T.air], ['water', T.water], ['steel', T.steel]], value: 'air', onChange: (v) => { S.med = v; S.cap = 'm'; update(); } });
  MLX.slider(cW, { label: T.freq, min: 100, max: 2000, step: 10, value: S.f, fmt: (v) => MLX.big(v) + ' Hz', onInput: (v) => { S.f = v; S.cap = 'f'; update(); } });
  MLX.slider(cW, { label: T.amp, min: 1, max: 10, step: 1, value: S.A, onInput: (v) => { S.A = v; S.cap = 'a'; update(); } });
  const bW = MLX.h('div', { class: 'mlx-btns' }); cW.appendChild(bW);
  const bPlay = MLX.button(bW, T.play, () => tone(!osc));

  const cE = MLX.card(ui.side, null);
  MLX.seg(cE, { label: T.medium, options: [['air', T.air], ['water', T.water]], value: 'air', onChange: (v) => { S.emed = v; S.clapT = -1; update(); } });
  MLX.slider(cE, { label: T.dist, min: 5, max: 500, step: 5, value: S.d, fmt: (v) => v + ' m', onInput: (v) => { S.d = v; S.clapT = -1; update(); } });
  const bE = MLX.h('div', { class: 'mlx-btns' }); cE.appendChild(bE);
  MLX.button(bE, T.clap, () => { S.clapT = 0; update(); }, 'primary');

  const cH = MLX.card(ui.side, null);
  // log slider: position 0..1000 → 5 Hz .. 200 000 Hz
  const LO = Math.log10(5), HI = Math.log10(200000);
  const toF = (p) => { const f = Math.pow(10, LO + (HI - LO) * p / 1000); return f < 100 ? Math.round(f) : f < 1000 ? Math.round(f / 5) * 5 : f < 10000 ? Math.round(f / 50) * 50 : Math.round(f / 500) * 500; };
  const toP = (f) => Math.round(1000 * (Math.log10(f) - LO) / (HI - LO));
  MLX.slider(cH, { label: T.fHear, min: 0, max: 1000, step: 1, value: toP(S.hf), fmt: (p) => MLX.big(toF(p)) + ' Hz', onInput: (p) => { S.hf = toF(p); update(); } });

  // ---- tone (Web Audio) ----
  let actx = null, osc = null, gain = null;
  function tone(on) {
    if (on && !osc) {
      try {
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        osc = actx.createOscillator(); gain = actx.createGain();
        osc.type = 'sine'; osc.frequency.value = S.f; gain.gain.value = 0;
        osc.connect(gain); gain.connect(actx.destination); osc.start();
        gain.gain.setTargetAtTime(0.012 * S.A, actx.currentTime, 0.03);
      } catch (e) { osc = null; }
    } else if (!on && osc) {
      const o = osc; gain.gain.setTargetAtTime(0, actx.currentTime, 0.03); setTimeout(() => { try { o.stop(); } catch (e) {} }, 200); osc = null;
    }
    bPlay.textContent = L(osc ? T.stop : T.play);
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) tone(false); });

  function show() {
    cW.style.display = S.view === 'wave' ? '' : 'none';
    cE.style.display = S.view === 'echo' ? '' : 'none';
    cH.style.display = S.view === 'hear' ? '' : 'none';
    update();
  }

  const echoT = () => 2 * S.d / MED[S.emed];
  const hearers = (f) => ANIMALS.filter(a => f >= a[1] && f <= a[2]).map(a => a[0]);
  const kind = (f) => f < 20 ? 'infra' : f > 20000 ? 'ultra' : 'audible';

  function update() {
    const head = prim.el.querySelector('.mlx-card-title'), unit = prim.el.querySelector('.mlx-primary-unit');
    const rows = prim.el.querySelectorAll('.mlx-row > span:first-child');
    prim.el.querySelectorAll('.mlx-row')[2].style.display = S.view === 'hear' ? 'none' : '';
    if (S.view === 'wave') {
      const v = MED[S.med], lam = v / S.f;
      head.textContent = L(T.lam); unit.textContent = 'm';
      rows[0].textContent = L(T.per); rows[1].textContent = L(T.v); rows[2].textContent = L(T.pitch) + ' · ' + L(T.loud);
      prim.set(num(lam, lam < 1 ? 2 : lam < 10 ? 2 : 1));
      ro.set('a', num(1000 / S.f, 2) + ' ms'); ro.set('b', MLX.big(v) + ' m/s');
      ro.set('c', L(S.f < 300 ? T.low : S.f <= 1000 ? T.mid : T.high) + ' · ' + L(S.A <= 3 ? T.soft : S.A <= 7 ? T.medL : T.loudL));
      ui.setCaption(S.cap === 'f' ? T.capF : S.cap === 'a' ? T.capA : S.cap === 'm' ? T.capM : T.capWave);
      if (osc) { osc.frequency.setTargetAtTime(S.f, actx.currentTime, 0.02); gain.gain.setTargetAtTime(0.012 * S.A, actx.currentTime, 0.03); }
      ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + L(T[S.med]) + ', ' + S.f + ' Hz: λ = ' + num(lam, 2) + ' m.');
    } else if (S.view === 'echo') {
      const t = echoT();
      head.textContent = L(T.tBack); unit.textContent = 's';
      rows[0].textContent = L(T.dist); rows[1].textContent = L(T.v); rows[2].textContent = L(T.sep);
      prim.set(num(t, t < 0.1 ? 3 : 2));
      ro.set('a', S.d + ' m'); ro.set('b', MLX.big(MED[S.emed]) + ' m/s'); ro.set('c', L(t >= 0.1 ? T.yes : T.no));
      ui.setCaption(S.emed === 'water' ? T.capSonar : T.capEcho);
      ui.cv.el.setAttribute('aria-label', L(T.aria) + '. d = ' + S.d + ' m, t = ' + num(t, 3) + ' s.');
    } else {
      const who = hearers(S.hf);
      head.textContent = L(T.fHear); unit.textContent = 'Hz';
      rows[0].textContent = L(T.kind); rows[1].textContent = L(T.who); rows[2].textContent = '';
      prim.set(MLX.big(S.hf));
      ro.set('a', L(T[kind(S.hf)])); ro.set('b', who.length ? who.map(k => L(T[k])).join(', ') : L(T.nobody)); ro.set('c', '');
      ui.setCaption(T.capHear);
      ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + MLX.big(S.hf) + ' Hz: ' + (who.length ? who.map(k => L(T[k])).join(', ') : L(T.nobody)) + '.');
    }
    ui.cv.draw();
  }

  function tick(dt) {
    if (MLX.reducedMotion && S.view === 'wave') return;
    if (S.view === 'wave') { S.phase += dt * 0.7; ui.cv.draw(); }
    else if (S.view === 'echo' && S.clapT >= 0) { S.clapT += dt; if (S.clapT > 4.2) S.clapT = -2; ui.cv.draw(); }
  }
  MLX.loop(ui.cv.el, tick).start();
  MLX.onTheme(() => ui.cv.draw());

  let c, ctx;
  const pal = () => c.light ? { p: '#2563eb', mark: '#c2410c', wave: '#1f8a3e', wall: '#6b7280' } : { p: '#7cb3ff', mark: '#f5a524', wave: '#4acf6b', wall: '#9aa3af' };
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    if (S.view === 'wave') drawWave(W, H); else if (S.view === 'echo') drawEcho(W, H); else drawHear(W, H);
  }

  // ---- wave view ----
  function drawWave(W, H) {
    const P = pal(), x0 = 62, x1 = W - 18, len = 5; // metres shown
    const ppm = (x1 - x0) / len, lam = MED[S.med] / S.f, k = 2 * Math.PI / lam;
    const top = 44, bh = Math.min(170, H * 0.42), bot = top + bh;
    // speaker
    ctx.fillStyle = c.lineHard; MLX.roundRect(ctx, 14, top + bh / 2 - 30, 22, 60, 4); ctx.fill();
    ctx.beginPath(); ctx.moveTo(36, top + bh / 2 - 16); ctx.lineTo(50 + 3 * Math.sin(2 * Math.PI * S.phase) * S.A / 5, top + bh / 2 - 36); ctx.lineTo(50 + 3 * Math.sin(2 * Math.PI * S.phase) * S.A / 5, top + bh / 2 + 36); ctx.lineTo(36, top + bh / 2 + 16); ctx.closePath(); ctx.fill();
    text(ctx, T.src, 25, top + bh / 2 + 54, { within: W, size: W < 480 ? 11 : 12, align: 'center', color: c.text3 });
    ctx.strokeStyle = c.line; ctx.strokeRect(x0 - 6.5, top - 6.5, x1 - x0 + 12, bh + 12);
    // particles: equilibrium grid; displacement s = A sin(kx − ωt)
    const cols = Math.round((x1 - x0) / 9), rows = 9, dy = bh / (rows - 1);
    const spacing = (x1 - x0) / cols;
    const Apx = lam * ppm / (2 * Math.PI) * 0.85 * S.A / 10; // k·A up to 0,85: compressions clearly bunched
    const ph = 2 * Math.PI * S.phase;
    // faint shading where the particles are bunched (high pressure)
    for (let x = x0; x < x1; x += 3) { const p = -Math.cos(k * (x - x0) / ppm - ph); if (p > 0) { ctx.fillStyle = c.light ? `rgba(37,99,235,${0.10 * p * S.A / 10})` : `rgba(124,179,255,${0.12 * p * S.A / 10})`; ctx.fillRect(x, top - 4, 3, bh + 8); } }
    ctx.fillStyle = P.p;
    const mark = Math.round(cols * 0.42);
    for (let i = 0; i <= cols; i++) {
      const xe = x0 + i * spacing, s = Apx * Math.sin(k * (xe - x0) / ppm - ph);
      for (let j = 0; j < rows; j++) {
        const jit = ((i * 7 + j * 13) % 5 - 2) * 0.3;
        ctx.globalAlpha = 0.85;
        ctx.beginPath(); ctx.arc(xe + s + jit, top + j * dy + jit, 2.6, 0, Math.PI * 2); ctx.fill();
      }
      if (i === mark) {
        ctx.globalAlpha = 1; ctx.fillStyle = P.mark;
        ctx.beginPath(); ctx.arc(xe + s, top + 4 * dy, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = P.mark; ctx.lineWidth = 1; ctx.setLineDash([2, 3]);
        ctx.beginPath(); ctx.moveTo(xe - Apx, top + 4 * dy + 10); ctx.lineTo(xe + Apx, top + 4 * dy + 10); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = P.p;
      }
    }
    ctx.globalAlpha = 1;
    text(ctx, T.oneP, x0, top - 14, { size: 12, color: P.mark });
    text(ctx, L(T.dirW) + ' →', x1, W < 640 ? top - 30 : top - 14, { size: 12, align: 'right', color: c.text3 });
    // pressure graph: p ∝ −ds/dx ∝ −cos(kx − ωt)
    const gTop = bot + 74, gBot = H - (W < 640 ? 62 : 44), gMid = (gTop + gBot) / 2, gA = (gBot - gTop) / 2 * (0.25 + 0.75 * S.A / 10);
    text(ctx, T.press, x0, gTop - 10, { size: 12, color: c.text2 });
    ctx.strokeStyle = c.lineSoft; ctx.beginPath(); ctx.moveTo(x0, gMid); ctx.lineTo(x1, gMid); ctx.stroke();
    text(ctx, T.hiP, x0 - 8, gTop + 6, { size: 12, align: 'right', color: c.text3 });
    text(ctx, T.loP, x0 - 8, gBot, { size: 12, align: 'right', color: c.text3 });
    ctx.strokeStyle = P.wave; ctx.lineWidth = 2; ctx.beginPath();
    for (let x = x0; x <= x1; x += 2) { const y = gMid + gA * Math.cos(k * (x - x0) / ppm - ph); x === x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
    ctx.stroke();
    // label the first full compression and rarefaction on screen: compression where cos(kx − ωt) = −1 (graph top)
    const lpx = lam * ppm;
    let xc = x0 + ((((Math.PI + ph) / k) * ppm) % lpx + lpx) % lpx;
    if (xc < x0 + 30) xc += lpx;
    let xr = xc + lpx / 2; if (xr > x1 - 30) xr -= lpx;
    if (xc < x1 - 30) { lbl(xc, bot + 24, T.comp, P.wave); }
    if (xr > x0 + 30 && xr < x1 - 30) { lbl(xr, bot + 40, T.rare, c.text2, 28); }
    // λ marker
    if (lpx < (x1 - x0) * 0.95) {
      const a = Math.max(x0, Math.min(xc, x1 - lpx)), y = gBot + 16;
      ctx.strokeStyle = c.text2; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a, y); ctx.lineTo(a + lpx, y); ctx.moveTo(a, y - 5); ctx.lineTo(a, y + 5); ctx.moveTo(a + lpx, y - 5); ctx.lineTo(a + lpx, y + 5); ctx.stroke();
      text(ctx, 'λ = ' + num(lam, 2) + ' m', a + lpx / 2, y + 18, { size: 12, mono: true, align: 'center', color: c.text2 });
    } else text(ctx, 'λ = ' + num(lam, 1) + ' m > 5 m', x0, gBot + 30, { size: 12, mono: true, color: c.text2 });
    text(ctx, T.scale5, x1, H - 8, { size: 12, align: 'right', color: c.text3 });
  }
  function lbl(x, y, s, col, stem) {
    ctx.strokeStyle = col; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y - (stem || 12)); ctx.lineTo(x, y - 4); ctx.stroke();
    text(ctx, s, x, y + 8, { size: 12, align: 'center', color: col });
  }

  // ---- echo view ----
  function drawEcho(W, H) {
    const P = pal(), sea = S.emed === 'water';
    const t = echoT(), trip = 3.6; // the animation always takes 3,6 s for the round trip
    if (!sea) {
      const gy = H - 70, px = 60, wx = W - 70;
      ctx.fillStyle = c.lineSoft; ctx.fillRect(0, gy, W, H - gy);
      ctx.strokeStyle = c.lineHard; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, gy + 0.5); ctx.lineTo(W, gy + 0.5); ctx.stroke();
      person(px, gy);
      ctx.fillStyle = P.wall; ctx.fillRect(wx, 40, 30, gy - 40);
      text(ctx, T.wall, wx + 15, 32, { size: 12, align: 'center', color: c.text3 });
      text(ctx, T.you, px, gy + 20, { size: 12, align: 'center', color: c.text3 });
      dim(px, wx, gy + 40);
      pulse(px + 14, wx, gy - 60, trip, false);
    } else {
      const sy = 70, by = H - 50, sx = W / 2;
      ctx.fillStyle = c.water; ctx.fillRect(0, sy, W, by - sy);
      ctx.fillStyle = P.wall; ctx.fillRect(0, by, W, H - by);
      text(ctx, T.shipW, 16, by + 22, { size: 12, color: c.light ? '#fff' : c.ink });
      ctx.fillStyle = c.lineHard; ctx.beginPath(); ctx.moveTo(sx - 70, sy - 22); ctx.lineTo(sx + 70, sy - 22); ctx.lineTo(sx + 50, sy + 4); ctx.lineTo(sx - 50, sy + 4); ctx.closePath(); ctx.fill();
      text(ctx, T.ship, sx + 80, sy - 6, { size: 12, color: c.text3 });
      // vertical pulse
      if (S.clapT >= 0) {
        const f = Math.min(1, S.clapT / trip), down = f < 0.5, frac = down ? f * 2 : 2 - f * 2;
        const y = sy + 6 + frac * (by - sy - 10);
        ctx.strokeStyle = down ? P.wave : P.mark; ctx.lineWidth = 2;
        for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(sx, y + (down ? -i * 8 : i * 8), 26 - i * 4, down ? 0.15 * Math.PI : 1.15 * Math.PI, down ? 0.85 * Math.PI : 1.85 * Math.PI); ctx.stroke(); }
        text(ctx, L(down ? T.out : T.back), sx + 36, y + 4, { size: 12, color: down ? P.wave : P.mark });
        timer(f >= 1 ? t : f * t, W - 16, 30);
      }
      ctx.strokeStyle = c.text2; ctx.lineWidth = 1; const ax = 40;
      ctx.beginPath(); ctx.moveTo(ax, sy + 8); ctx.lineTo(ax, by - 4); ctx.moveTo(ax - 5, sy + 8); ctx.lineTo(ax + 5, sy + 8); ctx.moveTo(ax - 5, by - 4); ctx.lineTo(ax + 5, by - 4); ctx.stroke();
      text(ctx, 'd = ' + S.d + ' m', ax + 8, (sy + by) / 2, { size: 12, mono: true, color: c.text2 });
    }
  }
  function person(x, gy) {
    ctx.strokeStyle = c.text; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(x, gy - 62, 8, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, gy - 54); ctx.lineTo(x, gy - 26); ctx.lineTo(x - 9, gy); ctx.moveTo(x, gy - 26); ctx.lineTo(x + 9, gy);
    ctx.moveTo(x, gy - 46); ctx.lineTo(x + 14, gy - 58); ctx.moveTo(x, gy - 46); ctx.lineTo(x + 14, gy - 50); ctx.stroke(); ctx.lineCap = 'butt';
  }
  function dim(a, b, y) {
    ctx.strokeStyle = c.text2; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(a, y); ctx.lineTo(b, y); ctx.moveTo(a, y - 5); ctx.lineTo(a, y + 5); ctx.moveTo(b, y - 5); ctx.lineTo(b, y + 5); ctx.stroke();
    ctx.fillStyle = c.stage; ctx.fillRect((a + b) / 2 - 44, y - 9, 88, 18);
    text(ctx, 'd = ' + S.d + ' m', (a + b) / 2, y + 4, { size: 12, mono: true, align: 'center', color: c.text2 });
  }
  function pulse(a, b, y, trip, _) {
    const P = pal(), t = echoT();
    if (S.clapT < 0) return;
    const f = Math.min(1, S.clapT / trip), out = f < 0.5, frac = out ? f * 2 : 2 - f * 2, x = a + frac * (b - a);
    ctx.strokeStyle = out ? P.wave : P.mark; ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      const r = 30 - i * 6, xx = x + (out ? -i * 8 : i * 8);
      ctx.beginPath(); ctx.arc(xx - (out ? r : -r), y, r, out ? -0.35 * Math.PI : 0.65 * Math.PI, out ? 0.35 * Math.PI : 1.35 * Math.PI); ctx.stroke();
    }
    text(ctx, L(out ? T.out : T.back) + (out ? ' →' : ''), x, y - 40, { size: 12, align: 'center', color: out ? P.wave : P.mark });
    if (!out) text(ctx, '←', x, y - 40, { size: 12, align: 'right', color: P.mark });
    timer(f >= 1 ? t : f * t, b - 16, 30);
  }
  function timer(v, x, y) {
    text(ctx, 't = ' + num(v, v < 0.1 ? 3 : 2) + ' s', x, y, { size: 14, mono: true, weight: 700, align: 'right', color: c.ink });
  }

  // ---- hearing view ----
  function drawHear(W, H) {
    const P = pal(), x0 = W < 640 ? 82 : 100, x1 = W - 20;
    const X = (f) => x0 + (Math.log10(f) - LO) / (HI - LO) * (x1 - x0);
    const top = 48, rh = Math.min(52, (H - 120) / ANIMALS.length), bot = top + rh * ANIMALS.length;
    // bands
    ctx.fillStyle = c.lineSoft; ctx.fillRect(x0, top - 26, X(20) - x0, bot - top + 26); ctx.fillRect(X(20000), top - 26, x1 - X(20000), bot - top + 26);
    text(ctx, T.infra, (x0 + X(20)) / 2, top - 10, { size: 12, align: 'center', color: c.text3 });
    text(ctx, T.audible, (X(20) + X(20000)) / 2, top - 10, { size: 12, align: 'center', color: c.text3 });
    text(ctx, T.ultra, (X(20000) + x1) / 2, top - 10, { size: 12, align: 'center', color: c.text3 });
    ANIMALS.forEach((a, i) => {
      const y = top + i * rh + rh / 2, on = S.hf >= a[1] && S.hf <= a[2];
      text(ctx, T[a[0]], x0 - 10, y + 4, { size: 12, align: 'right', color: on ? c.ink : c.text3, weight: on ? 700 : 500 });
      ctx.fillStyle = on ? P.wave : c.line; MLX.roundRect(ctx, X(a[1]), y - rh * 0.28, X(a[2]) - X(a[1]), rh * 0.56, 4); ctx.fill();
    });
    // axis
    ctx.strokeStyle = c.lineHard; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, bot + 6.5); ctx.lineTo(x1, bot + 6.5); ctx.stroke();
    [10, 100, 1000, 10000, 100000].forEach(f => {
      ctx.beginPath(); ctx.moveTo(X(f), bot + 6); ctx.lineTo(X(f), bot + 12); ctx.stroke();
      text(ctx, MLX.big(f), X(f), bot + 26, { size: 12, mono: true, align: 'center', color: c.text3 });
    });
    text(ctx, 'Hz', x1, bot + 44, { size: 12, align: 'right', color: c.text3 });
    // marker
    const mx = X(S.hf);
    ctx.strokeStyle = P.mark; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(mx, top - 4); ctx.lineTo(mx, bot + 6); ctx.stroke();
    text(ctx, MLX.big(S.hf) + ' Hz', Math.min(x1 - 40, Math.max(x0 + 40, mx)), bot + 62, { size: 13, mono: true, weight: 700, align: 'center', color: P.mark });
  }

  show();
  window.SoundLab = { set: (o) => { Object.assign(S, o); show(); }, frames: (n) => { for (let i = 0; i < n; i++) tick(1 / 60); }, echoT, hearers, state: S };
});
