/* Gr12 Sampling — capture–mark–recapture, with the Lincoln–Petersen index N ≈ (M × C) ÷ R.
 *  The learner does the sampling: catch and mark M animals, let them mix, catch C, count the marked ones R.
 *  The true population is hidden until revealed. Each animal has a real chance of being caught; the "problem" setting changes
 *  that: trap-shy marked animals are caught 0,4 × as often, trap-happy 2 × as often; lost marks: 30% of marks fall off;
 *  immigration: 30% more unmarked animals arrive before the second sample.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root'); if (!root) return;
  const { L, num, text, h } = MLX;
  const T = {
    aria: { en: 'Tortoises in a reserve, some of them marked', af: 'Skilpaaie in ’n reservaat, sommige gemerk' }, M: { en: 'Catch and mark, M', af: 'Vang en merk, M' }, C: { en: 'Second sample, C', af: 'Tweede steekproef, C' }, pr: { en: 'Problem in the study', af: 'Probleem in die studie' }, none: { en: 'None', af: 'Geen' }, shy: { en: 'Trap-shy', af: 'Vermy lokvalle' }, hap: { en: 'Trap-happy', af: 'Hou van lokvalle' }, lost: { en: 'Marks fall off', af: 'Merke val af' }, imm: { en: 'Immigration', af: 'Immigrasie' },
    b: [{ en: '1. Catch and mark', af: '1. Vang en merk' }, { en: '2. Release and let them mix', af: '2. Laat los en laat meng' }, { en: '3. Catch the second sample', af: '3. Vang die tweede steekproef' }, { en: 'Sample again', af: 'Neem weer ’n steekproef' }], est: { en: 'Estimated population', af: 'Geskatte populasie' }, R: { en: 'Marked in the sample, R', af: 'Gemerk in die steekproef, R' }, av: { en: 'Mean of your estimates', af: 'Gemiddeld van jou skattings' }, tr: { en: 'True population', af: 'Ware populasie' }, rev: { en: 'Show the true number', af: 'Wys die ware getal' }, nw: { en: 'New population', af: 'Nuwe populasie' }, animals: { en: 'tortoises', af: 'skilpaaie' },
    c: [{ en: 'You cannot count them all. Start by catching a first sample and marking it.', af: 'Jy kan nie almal tel nie. Begin deur ’n eerste steekproef te vang en te merk.' }, { en: 'The marked animals have a yellow spot. They must mix with the rest before you sample again.', af: 'Die gemerkte diere het ’n geel kol. Hulle moet met die res meng voordat jy weer ’n steekproef neem.' }, { en: 'They have mixed. Now catch the second sample and count how many are marked.', af: 'Hulle het gemeng. Vang nou die tweede steekproef en tel hoeveel gemerk is.' }],
    r0: { en: 'No marked animals were caught, so the index cannot be used. Take a larger sample.', af: 'Geen gemerkte diere is gevang nie, dus kan die indeks nie gebruik word nie. Neem ’n groter steekproef.' },
    why: { shy: { en: 'Marked animals avoid the traps, so R is too small and N is overestimated.', af: 'Gemerkte diere vermy die lokvalle, dus is R te klein en word N oorskat.' }, hap: { en: 'Marked animals return to the traps, so R is too large and N is underestimated.', af: 'Gemerkte diere keer na die lokvalle terug, dus is R te groot en word N onderskat.' }, lost: { en: 'Some marks fell off, so R is too small and N is overestimated.', af: 'Sommige merke het afgeval, dus is R te klein en word N oorskat.' }, imm: { en: 'Unmarked animals moved in, so N is overestimated for the original population.', af: 'Ongemerkte diere het ingetrek, dus word N vir die oorspronklike populasie oorskat.' }, none: { en: 'Chance changes R each time. Repeat, or use larger samples, for a more reliable estimate.', af: 'Toeval verander R elke keer. Herhaal, of gebruik groter steekproewe, vir ’n betroubaarder skatting.' } },
  };
  const S = { M: 60, C: 50, pr: 'none', st: 0, est: [], R: 0, show: false, mix: 0, N: 0, A: [] };
  const rnd = (a, b) => a + Math.random() * (b - a);
  function fresh() { S.N = 10 * Math.round(rnd(16, 36)); S.A = Array.from({ length: S.N }, () => ({ x: Math.random(), y: Math.random(), a: rnd(0, 7), m: false, c: false })); S.st = 0; S.est = []; S.show = false; }
  function restart() { S.A = S.A.slice(0, S.N); S.A.forEach(q => { q.m = q.c = false; }); S.st = 0; S.est = []; }
  function pick(n, w) { const pool = S.A.map((q, i) => [Math.random() ** (1 / w(q)), i]).sort((a, b) => b[0] - a[0]).slice(0, n); return pool.map(p => S.A[p[1]]); }
  function step() {
    if (S.st === 0) { pick(S.M, () => 1).forEach(q => { q.m = true; }); S.st = 1; }
    else if (S.st === 1) { if (S.pr === 'lost') S.A.forEach(q => { if (q.m && Math.random() < 0.3) q.m = false; }); if (S.pr === 'imm') for (let i = 0; i < Math.round(S.N * 0.3); i++) S.A.push({ x: Math.random(), y: Math.random(), a: rnd(0, 7), m: false, c: false }); S.st = 2; S.mix = MLX.reducedMotion ? 0 : 2.2; if (S.mix) lp.start(); else S.A.forEach(q => { q.x = Math.random(); q.y = Math.random(); }); }
    else { S.A.forEach(q => { q.c = false; }); const s = pick(Math.min(S.C, S.A.length), q => q.m ? (S.pr === 'shy' ? 0.4 : S.pr === 'hap' ? 2 : 1) : 1); s.forEach(q => { q.c = true; }); S.R = s.filter(q => q.m).length; if (S.R) S.est.push(S.M * S.C / S.R); S.st = 3; }
    update();
  }
  const ui = MLX.layout(root, { height: w => w < 640 ? 300 : 400, ariaLabel: T.aria, draw }); ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.est, unit: L(T.animals) }), ro = MLX.readout(prim.el, [['R', T.R], ['a', T.av], ['t', T.tr]]), c = MLX.card(ui.side), btn = MLX.button(c, T.b[0], step, 'primary');
  const c1 = MLX.card(ui.side), re = () => { restart(); update(); }; const sM = MLX.slider(c1, { label: T.M, min: 10, max: 100, step: 5, value: S.M, onInput: v => { S.M = v; re(); } }), sC = MLX.slider(c1, { label: T.C, min: 10, max: 100, step: 5, value: S.C, onInput: v => { S.C = v; if (S.st === 3) S.st = 2; S.est = []; S.A.forEach(q => { q.c = false; }); update(); } });
  const sp = MLX.seg(c1, { label: T.pr, options: ['none', 'shy', 'hap', 'lost', 'imm'].map(k => [k, T[k]]), value: S.pr, onChange: v => { S.pr = v; re(); } }), b = h('div', { class: 'mlx-btns' }); c1.appendChild(b); MLX.button(b, T.rev, () => { S.show = true; update(); }); MLX.button(b, T.nw, () => { fresh(); update(); });
  const lp = MLX.loop(ui.cv.el, dt => { S.mix -= dt; S.A.forEach(q => { q.a += rnd(-0.5, 0.5); q.x += Math.cos(q.a) * dt * 0.3; q.y += Math.sin(q.a) * dt * 0.3; if (q.x < 0 || q.x > 1) { q.a = Math.PI - q.a; q.x = Math.min(1, Math.max(0, q.x)); } if (q.y < 0 || q.y > 1) { q.a = -q.a; q.y = Math.min(1, Math.max(0, q.y)); } }); if (S.mix <= 0) lp.stop(); ui.cv.draw(); });
  function update() {
    const e = S.est[S.est.length - 1]; prim.set(S.st === 3 && S.R ? num(e, 0) : '–'); ro.set('R', S.st === 3 ? S.R + ' / ' + S.C : '–'); ro.set('a', S.est.length ? num(S.est.reduce((p, q) => p + q, 0) / S.est.length, 0) + ' (' + S.est.length + ')' : '–'); ro.set('t', S.show ? String(S.N) : '?'); btn.textContent = L(T.b[S.st]);
    ui.setCaption(S.st < 3 ? T.c[S.st] : !S.R ? T.r0 : 'N ≈ (' + S.M + ' × ' + S.C + ') ÷ ' + S.R + ' = ' + num(e, 0) + '. ' + L(T.why[S.pr])); ui.cv.draw();
  }
  MLX.onTheme(() => ui.cv.draw());
  function draw(x, W, H) {
    const c = MLX.colors(); x.fillStyle = c.light ? '#e9e3cf' : '#1d2118'; x.fillRect(0, 0, W, H); const r = W < 640 ? 5 : 7.5;
    S.A.forEach(q => { const X = 14 + q.x * (W - 28), Y = 14 + q.y * (H - 28), dim = S.st === 3 && !q.c; x.globalAlpha = dim ? 0.28 : 1; x.fillStyle = c.light ? '#5d7a3a' : '#8fae63'; x.beginPath(); x.ellipse(X, Y, r, r * 0.8, q.a, 0, 7); x.fill(); x.beginPath(); x.arc(X + Math.cos(q.a) * r * 1.15, Y + Math.sin(q.a) * r * 1.15, r * 0.34, 0, 7); x.fill(); if (q.m) { x.fillStyle = '#ffd42a'; x.strokeStyle = '#3a2c00'; x.lineWidth = 1; x.beginPath(); x.arc(X, Y, r * 0.48, 0, 7); x.fill(); x.stroke(); } if (q.c) { x.strokeStyle = c.ink; x.lineWidth = 1.8; x.beginPath(); x.arc(X, Y, r * 1.75, 0, 7); x.stroke(); } x.globalAlpha = 1; });
  }
  window.MarkRecap = { S, step, fresh, set(o) { Object.assign(S, o); sp.set(S.pr); sM.set(S.M); sC.set(S.C); restart(); update(); } };
  fresh(); update();
});
