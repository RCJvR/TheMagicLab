/* Gr12 Doppler effect — two views.
 *  Sound: a siren moves at vₛ through still air (v = 340 m·s⁻¹) past two listeners at rest. Each wavefront is a
 *    circle centred where the source was when it sent it out, so the fronts bunch up ahead and spread out behind.
 *    f_L = v / (v − vₛ) · fₛ ahead (approaching) and v / (v + vₛ) · fₛ behind (moving away) — the CAPS formula
 *    f_L = (v ± v_L)/(v ± vₛ) · fₛ with v_L = 0. The picture runs in slow motion; the wavefronts are drawn to scale
 *    relative to each other. "Hear it" plays the pitch a listener hears as the siren passes (Web Audio).
 *  Light: hydrogen absorption lines (410, 434, 486 and 656 nm) from a laboratory lamp and from a galaxy moving at
 *    v. For speeds much smaller than c, λ_observed = λ(1 + v/c). Moving away → longer wavelengths (redshift);
 *    moving closer → blueshift. Most galaxies are redshifted: the universe is expanding.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text } = MLX;
  const V = 340, C = 3e5; // m·s⁻¹ for sound, km·s⁻¹ for light
  const T = {
    aria: { en: 'Doppler effect: wavefronts from a moving source, and the spectrum of a moving galaxy', af: 'Doppler-effek: golffronte van ’n bewegende bron, en die spektrum van ’n bewegende sterrestelsel' },
    view: { en: 'View', af: 'Aansig' }, vS: { en: 'Sound', af: 'Klank' }, vL: { en: 'Light', af: 'Lig' },
    vs: { en: 'Source speed', af: 'Bronspoed' }, fs: { en: 'Source frequency', af: 'Bronfrekwensie' },
    play: { en: 'Play', af: 'Speel' }, pause: { en: 'Pause', af: 'Pouse' }, hear: { en: 'Hear it pass', af: 'Hoor dit verbygaan' }, reset: { en: 'Reset', af: 'Herstel' },
    fA: { en: 'Frequency heard ahead', af: 'Frekwensie voor gehoor' }, fB: { en: 'Frequency heard behind', af: 'Frekwensie agter gehoor' },
    lA: { en: 'Wavelength ahead', af: 'Golflengte voor' }, lB: { en: 'Wavelength behind', af: 'Golflengte agter' }, lS: { en: 'Wavelength at rest', af: 'Golflengte in rus' },
    gv: { en: 'Galaxy velocity', af: 'Snelheid van sterrestelsel' }, away: { en: 'away', af: 'weg' }, closer: { en: 'closer', af: 'nader' },
    shift: { en: 'Shift of the red hydrogen line', af: 'Verskuiwing van die rooi waterstoflyn' }, ha: { en: 'Red line observed at', af: 'Rooi lyn waargeneem by' },
    red: { en: 'redshift', af: 'rooiverskuiwing' }, blue: { en: 'blueshift', af: 'blouverskuiwing' }, none: { en: 'no shift', af: 'geen verskuiwing' },
    lab: { en: 'Laboratory lamp (at rest)', af: 'Laboratoriumlamp (in rus)' }, gal: { en: 'Galaxy', af: 'Sterrestelsel' },
    A: { en: 'listener A (ahead)', af: 'luisteraar A (voor)' }, B: { en: 'listener B (behind)', af: 'luisteraar B (agter)' }, src: { en: 'source', af: 'bron' },
    capS: { en: 'Ahead of the moving source the wavefronts are squashed together: shorter wavelength, higher frequency. Behind it they are stretched: lower frequency.', af: 'Voor die bewegende bron word die golffronte saamgedruk: korter golflengte, hoër frekwensie. Agter dit word hulle uitgerek: laer frekwensie.' },
    cap0: { en: 'A source at rest sends out wavefronts evenly in all directions, so both listeners hear the source frequency.', af: '’n Bron in rus stuur golffronte eweredig in alle rigtings uit, dus hoor albei luisteraars die bronfrekwensie.' },
    capR: { en: 'The galaxy is moving away, so every line moves to a longer wavelength (towards red): a redshift. Most galaxies show this, which tells us the universe is expanding.', af: 'Die sterrestelsel beweeg weg, dus skuif elke lyn na ’n langer golflengte (na rooi): ’n rooiverskuiwing. Die meeste sterrestelsels wys dit, wat ons vertel dat die heelal uitbrei.' },
    capB: { en: 'The galaxy is moving closer, so every line moves to a shorter wavelength (towards blue): a blueshift.', af: 'Die sterrestelsel beweeg nader, dus skuif elke lyn na ’n korter golflengte (na blou): ’n blouverskuiwing.' },
    capL0: { en: 'A galaxy at rest relative to us shows its hydrogen lines at the same wavelengths as the laboratory lamp.', af: '’n Sterrestelsel wat relatief tot ons in rus is, wys sy waterstoflyne by dieselfde golflengtes as die laboratoriumlamp.' },
  };
  const LINES = [410.2, 434.0, 486.1, 656.3];
  const S = { view: 'snd', vs: 80, fs: 400, run: true, t: 0, fronts: [], lastEmit: -1, x0: 0, gv: 15000 };

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 330 : Math.max(320, Math.min(400, Math.round(w * 0.46))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.fA, unit: 'Hz' });
  const ro = MLX.readout(prim.el, [['a', T.fB], ['b', T.lA], ['c', T.lB], ['d', T.lS]]);
  const head = prim.el.querySelector('.mlx-card-title'), unitEl = prim.el.querySelector('.mlx-primary-unit');
  const rowEls = prim.el.querySelectorAll('.mlx-row'), rowLab = prim.el.querySelectorAll('.mlx-row > span:first-child');
  const cv0 = MLX.card(ui.side, T.view);
  const segV = MLX.seg(cv0, { options: [['snd', T.vS], ['lit', T.vL]], value: S.view, onChange: (v) => { S.view = v; show(); } });
  const cS = MLX.card(ui.side, null);
  const slVs = MLX.slider(cS, { label: T.vs, min: 0, max: 300, step: 10, value: S.vs, fmt: (v) => v + ' m·s⁻¹', onInput: (v) => { S.vs = v; restart(); } });
  const slFs = MLX.slider(cS, { label: T.fs, min: 200, max: 1000, step: 50, value: S.fs, fmt: (v) => v + ' Hz', onInput: (v) => { S.fs = v; restart(); } });
  const bS = MLX.h('div', { class: 'mlx-btns' }); cS.appendChild(bS);
  const playB = MLX.button(bS, T.pause, () => { S.run = !S.run; playB.textContent = L(S.run ? T.pause : T.play); if (S.run) anim.start(); });
  MLX.button(bS, T.hear, hear, 'primary');
  MLX.button(bS, T.reset, () => restart());
  const cL = MLX.card(ui.side, null);
  const slG = MLX.slider(cL, { label: T.gv, min: -30000, max: 30000, step: 1000, value: S.gv, fmt: (v) => MLX.big(Math.abs(v)) + ' km·s⁻¹' + (v ? ' ' + L(v > 0 ? T.away : T.closer) : ''), onInput: (v) => { S.gv = v; update(); } });

  const fAhead = () => V / (V - S.vs) * S.fs, fBehind = () => V / (V + S.vs) * S.fs;
  function restart() { S.t = 0; S.fronts = []; S.lastEmit = -1; update(); }
  function show() { cS.style.display = S.view === 'snd' ? '' : 'none'; cL.style.display = S.view === 'lit' ? '' : 'none'; if (S.view === 'snd' && S.run) anim.start(); update(); }

  // slow motion: sound moves 120 px per second on screen; one wave period lasts 0,35 s × (400 / f)
  const PX = 120;
  const anim = MLX.loop(ui.cv.el, (dt) => {
    if (S.view !== 'snd' || !S.run) { anim.stop(); return; }
    step(dt); ui.cv.draw();
  });
  function step(dt) {
    const W = ui.cv.W || 600, period = 0.35 * 400 / S.fs, vsPx = S.vs / V * PX;
    S.t += dt;
    const span = W * 0.7, x = W * 0.15 + ((vsPx * S.t) % span);
    if (vsPx > 0 && S.lastX != null && x < S.lastX) { S.fronts = []; S.lastEmit = S.t - period; }
    S.lastX = x;
    if (S.t - S.lastEmit >= period) { S.fronts.push({ x, t: S.t }); S.lastEmit = S.t; }
    S.fronts = S.fronts.filter(f => (S.t - f.t) * PX < W * 1.2);
    S.x = x;
  }

  let audio = null;
  function hear() {
    try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    const t0 = audio.currentTime + 0.05, o = audio.createOscillator(), g = audio.createGain();
    o.type = 'triangle'; o.frequency.setValueAtTime(fAhead(), t0); o.frequency.setValueAtTime(fAhead(), t0 + 1.1);
    o.frequency.linearRampToValueAtTime(fBehind(), t0 + 1.35);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(0.06, t0 + 0.1); g.gain.linearRampToValueAtTime(0.12, t0 + 1.2); g.gain.linearRampToValueAtTime(0.0001, t0 + 2.6);
    o.connect(g).connect(audio.destination); o.start(t0); o.stop(t0 + 2.7);
  }

  function update() {
    const lab = (i, l) => { rowEls[i].style.display = l ? '' : 'none'; if (l) rowLab[i].textContent = L(l); };
    if (S.view === 'snd') {
      head.textContent = L(T.fA); unitEl.textContent = 'Hz'; prim.set(num(fAhead(), 0));
      lab(0, T.fB); lab(1, T.lA); lab(2, T.lB); lab(3, T.lS);
      ro.set('a', num(fBehind(), 0) + ' Hz'); ro.set('b', num((V - S.vs) / S.fs, 3) + ' m'); ro.set('c', num((V + S.vs) / S.fs, 3) + ' m'); ro.set('d', num(V / S.fs, 3) + ' m');
      ui.setCaption(S.vs ? T.capS : T.cap0);
    } else {
      const obs = 656.3 * (1 + S.gv / C), d = obs - 656.3;
      head.textContent = L(T.ha); unitEl.textContent = 'nm'; prim.set(num(obs, 1));
      lab(0, T.shift); lab(1, null); lab(2, null); lab(3, null);
      ro.set('a', (d > 0 ? '+' : d < 0 ? '−' : '') + num(Math.abs(d), 1) + ' nm (' + L(S.gv > 0 ? T.red : S.gv < 0 ? T.blue : T.none) + ')');
      ui.setCaption(S.gv > 0 ? T.capR : S.gv < 0 ? T.capB : T.capL0);
    }
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + prim.el.innerText.replace(/\n+/g, ', ') + '.');
    ui.cv.draw();
  }
  MLX.onTheme(() => ui.cv.draw());

  let c, ctx;
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    if (S.view === 'snd') drawSound(W, H); else drawLight(W, H);
  }
  function drawSound(W, H) {
    if (S.x == null) step(0);
    const cy = H * 0.5, small = W < 640;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
    S.fronts.forEach(f => {
      const r = (S.t - f.t) * PX; if (r <= 0) return;
      ctx.globalAlpha = Math.max(0.12, 1 - r / (W * 0.9)); ctx.strokeStyle = c.accent; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(f.x, cy, r, 0, Math.PI * 2); ctx.stroke();
    });
    ctx.globalAlpha = 1; ctx.restore();
    // road line
    ctx.strokeStyle = c.line; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(W, cy); ctx.stroke(); ctx.setLineDash([]);
    // source
    const sx = S.x;
    ctx.fillStyle = '#e5484d'; MLX.roundRect(ctx, sx - 13, cy - 9, 26, 18, 4); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillRect(sx - 2, cy - 6, 4, 12); ctx.fillRect(sx - 6, cy - 2, 12, 4);
    if (S.vs) { ctx.strokeStyle = c.ink; ctx.fillStyle = c.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx + 16, cy - 16); ctx.lineTo(sx + 34, cy - 16); ctx.stroke(); ctx.beginPath(); ctx.moveTo(sx + 38, cy - 16); ctx.lineTo(sx + 32, cy - 20); ctx.lineTo(sx + 32, cy - 12); ctx.closePath(); ctx.fill(); }
    text(ctx, L(T.src), sx, cy + 26, { size: 11, align: 'center', color: c.text2 });
    // listeners
    const ear = (x, lab, f, al) => {
      ctx.fillStyle = c.ink; ctx.beginPath(); ctx.arc(x, cy, 7, 0, Math.PI * 2); ctx.fill();
      text(ctx, small ? lab.split(' ')[0] + ' ' + lab.split(' ')[1] : lab, x, cy - 46, { size: 11, align: al, color: c.text2 });
      text(ctx, num(f, 0) + ' Hz', x, cy - 30, { size: 13, weight: 700, mono: true, align: al, color: c.ink });
    };
    ear(W - 14, L(T.A), fAhead(), 'right'); ear(14, L(T.B), fBehind(), 'left');
    text(ctx, 'v = 340 m·s⁻¹', W / 2, H - 10, { size: 11, align: 'center', color: c.text3 });
  }
  // visible spectrum colour for a wavelength in nm (approximate)
  function wl(l) {
    let r = 0, g = 0, b = 0;
    if (l < 440) { r = -(l - 440) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = -(l - 510) / 20; }
    else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = -(l - 645) / 65; } else r = 1;
    const f = l < 420 ? 0.3 + 0.7 * (l - 380) / 40 : l > 700 ? 0.3 + 0.7 * (780 - l) / 80 : 1;
    return 'rgb(' + [r, g, b].map(v => Math.round(255 * Math.max(0, v) * f)).join(',') + ')';
  }
  function drawLight(W, H) {
    const x0 = 24, x1 = W - 24, X = (l) => x0 + (l - 380) / (780 - 380) * (x1 - x0), bh = Math.min(54, H * 0.17);
    const band = (y, lines, title) => {
      for (let l = 380; l < 780; l += 1) { ctx.fillStyle = wl(l); ctx.fillRect(X(l), y, X(l + 1) - X(l) + 0.6, bh); }
      ctx.fillStyle = '#000'; lines.forEach(l => { if (l > 380 && l < 780) ctx.fillRect(X(l) - 1.5, y, 3, bh); });
      text(ctx, title, x0, y - 8, { size: 12, weight: 700, color: c.ink });
    };
    const y1 = H * 0.16, y2 = H * 0.52, z = 1 + S.gv / C;
    band(y1, LINES, L(T.lab)); band(y2, LINES.map(l => l * z), L(T.gal) + (S.gv ? ' (' + MLX.big(Math.abs(S.gv)) + ' km·s⁻¹ ' + L(S.gv > 0 ? T.away : T.closer) + ')' : ''));
    // guide lines from the lab lines to the galaxy lines
    ctx.strokeStyle = c.text3; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
    LINES.forEach(l => { ctx.beginPath(); ctx.moveTo(X(l), y1 + bh + 2); ctx.lineTo(X(l * z), y2 - 2); ctx.stroke(); });
    ctx.setLineDash([]);
    [400, 500, 600, 700].forEach(l => text(ctx, l + ' nm', X(l), y2 + bh + 16, { size: 11, mono: true, align: 'center', color: c.text3 }));
    if (S.gv) text(ctx, S.gv > 0 ? L(T.red) + ' →' : '← ' + L(T.blue), S.gv > 0 ? x1 : x0, H - 14, { size: 13, weight: 700, align: S.gv > 0 ? 'right' : 'left', color: S.gv > 0 ? '#e5484d' : '#3b82f6' });
  }

  window.Doppler = { S, update, fAhead, fBehind, set(o) { Object.assign(S, o); if (o.view) segV.set(o.view); if ('vs' in o) slVs.set(o.vs); if ('fs' in o) slFs.set(o.fs); if ('gv' in o) slG.set(o.gv); show(); }, frames(n) { for (let k = 0; k < n; k++) step(1 / 60); ui.cv.draw(); } };
  show();
});
