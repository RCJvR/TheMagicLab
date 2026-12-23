/* Gr12 Genetic engineering and DNA profiling — gel electrophoresis.
 *  Three short tandem repeat (STR) regions are copied from each sample. People have two copies of each region
 *  (one from each parent), and the number of repeats differs from person to person, so the fragments differ in
 *  length. Fragment size here: locus A 100 + 4n bp, B 200 + 4n, C 300 + 4n (n = number of repeats).
 *  DNA is negatively charged, so in the gel it moves towards the positive electrode; short fragments move further.
 *  Distance travelled ∝ log(500) − log(size) (the usual straight line on a semi-log plot), and a size marker
 *  (ladder) of 100 to 450 bp runs beside the samples.
 *  Paternity: the child has one band from the mother and one from the father at every region. Every band the
 *  child did not get from the mother must be in the man's profile, or he is excluded.
 *  Crime scene: a sample from the scene matches a suspect only if every band is the same.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, text } = MLX;
  const T = {
    aria: { en: 'A gel electrophoresis of DNA samples with a size ladder', af: '’n Gel-elektroforese van DNS-monsters met ’n grootteleer' },
    result: { en: 'Your answer', af: 'Jou antwoord' }, kind: { en: 'Case', af: 'Saak' }, pat: { en: 'Paternity', af: 'Vaderskap' }, crime: { en: 'Crime scene', af: 'Misdaadtoneel' },
    run: { en: 'Run gel', af: 'Laat die gel loop' }, newC: { en: 'New case', af: 'Nuwe saak' },
    could: { en: 'Could be the father', af: 'Kan die pa wees' }, cannot: { en: 'Cannot be the father', af: 'Kan nie die pa wees nie' },
    who: { en: 'Whose DNA was at the scene?', af: 'Wie se DNS was op die toneel?' }, none: { en: 'None of them', af: 'Nie een nie' },
    ladder: { en: 'ladder', af: 'leer' }, mother: { en: 'mother', af: 'ma' }, child: { en: 'child', af: 'kind' }, man: { en: 'man', af: 'man' }, scene: { en: 'scene', af: 'toneel' }, sus: { en: 'suspect', af: 'verdagte' },
    rM: { en: 'Child’s bands from the mother', af: 'Kind se bande van die ma' }, rF: { en: 'Regions where the man has the child’s other band', af: 'Streke waar die man die kind se ander band het' }, rS: { en: 'Bands that match the scene', af: 'Bande wat by die toneel pas' },
    well: { en: 'wells', af: 'putte' }, minus: { en: '− negative electrode', af: '− negatiewe elektrode' }, plus: { en: '+ positive electrode', af: '+ positiewe elektrode' },
    right: { en: '✓ Correct', af: '✓ Reg' }, wrong: { en: '✗ Not quite', af: '✗ Nie heeltemal nie' },
    cap0: { en: 'Press Run gel. DNA fragments are negatively charged, so they move down towards the positive electrode; the shorter the fragment, the further it moves.', af: 'Druk Laat die gel loop. DNS-fragmente is negatief gelaai, dus beweeg hulle af na die positiewe elektrode; hoe korter die fragment, hoe verder beweeg dit.' },
    capRun: { en: 'Each person has two copies of each region, so up to two bands per region. Compare the child’s bands with the mother’s first.', af: 'Elke persoon het twee kopieë van elke streek, dus tot twee bande per streek. Vergelyk eers die kind se bande met die ma s’n.' },
    capRunC: { en: 'Compare the scene sample band by band with each suspect. Only a profile with every band the same is a match.', af: 'Vergelyk die toneelmonster band vir band met elke verdagte. Net ’n profiel met elke band dieselfde pas.' },
    capYes: { en: 'Every band the child did not get from the mother is also in the man’s profile, so he could be the father (DNA profiling cannot rule it out).', af: 'Elke band wat die kind nie van die ma gekry het nie, is ook in die man se profiel, dus kan hy die pa wees (DNS-profilering kan dit nie uitsluit nie).' },
    capNo: { en: 'At least one band the child did not get from the mother is missing from the man’s profile, so he cannot be the biological father.', af: 'Ten minste een band wat die kind nie van die ma gekry het nie, ontbreek in die man se profiel, dus kan hy nie die biologiese pa wees nie.' },
    capMatch: { en: 'Suspect {n}’s bands are all in the same places as the scene sample: a match. The others differ in at least one band.', af: 'Verdagte {n} se bande is almal op dieselfde plekke as die toneelmonster: ’n passing. Die ander verskil in ten minste een band.' },
    capNoMatch: { en: 'No suspect has all the same bands as the scene sample, so none of them left this DNA.', af: 'Geen verdagte het al dieselfde bande as die toneelmonster nie, dus het nie een van hulle hierdie DNS gelaat nie.' },
  };
  const LOCI = [[100, 6, 18], [200, 8, 22], [300, 5, 16]];
  const S = { kind: 'pat', run: 0, running: false, ans: null, case: null };
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const person = () => LOCI.map(([, a, b]) => { const x = ri(a, b); let y = ri(a, b); return [x, y]; });
  const has = (prof, k, n) => prof[k].includes(n);
  // regions where one of the child's bands is the mother's and the other is the man's
  const explained = (cs) => cs.child.filter((g, k) => (has(cs.mom, k, g[0]) && has(cs.man, k, g[1])) || (has(cs.mom, k, g[1]) && has(cs.man, k, g[0]))).length;
  function makeCase() {
    if (S.kind === 'pat') {
      const mom = person(), dad = person(), other = person(), isDad = rnd() < 0.5;
      const child = LOCI.map((_, k) => [mom[k][ri(0, 1)], dad[k][ri(0, 1)]]);
      let man = isDad ? dad : other;
      // a random man could share a band by chance; make the "not the father" case show a clear exclusion
      if (!isDad) { const k = ri(0, 2), need = child[k][1]; man = man.map((g, j) => j === k ? g.map(n => n === need ? n + 2 : n) : g); }
      const cs = { lanes: [['mother', mom], ['child', child], ['man', man]], mom, child, man };
      cs.answer = explained(cs) === 3 ? 'yes' : 'no';
      if (!isDad && cs.answer === 'yes') return makeCase();   // the other man matched by chance: draw again
      S.case = cs;
    } else {
      const sus = [person(), person(), person()], pick = ri(0, 3); // 3 = none
      const scene = pick < 3 ? sus[pick].map(g => g.slice()) : person();
      S.case = { lanes: [['scene', scene], ['s1', sus[0]], ['s2', sus[1]], ['s3', sus[2]]], answer: pick < 3 ? 's' + (pick + 1) : 'none', scene, sus };
    }
    S.run = 0; S.running = false; S.ans = null;
  }

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 400 : Math.max(380, Math.min(440, Math.round(w * 0.56))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.result, unit: '' });
  prim.el.querySelector('.mlx-primary-val').style.fontSize = '24px';
  const ro = MLX.readout(prim.el, [['a', T.rM], ['b', T.rF]]);
  const rowEls = prim.el.querySelectorAll('.mlx-row'), rowLab = prim.el.querySelectorAll('.mlx-row > span:first-child');
  const c1 = MLX.card(ui.side, null);
  MLX.seg(c1, { label: T.kind, options: [['pat', T.pat], ['crime', T.crime]], value: S.kind, onChange: (v) => { S.kind = v; makeCase(); answers(); update(); } });
  const bRow = MLX.h('div', { class: 'mlx-btns' }); c1.appendChild(bRow);
  const runB = MLX.button(bRow, T.run, () => { if (S.run >= 1) return; S.running = true; anim.start(); }, 'primary');
  MLX.button(bRow, T.newC, () => { makeCase(); update(); });
  const c2 = MLX.card(ui.side, null);
  function answers() {
    c2.innerHTML = '';
    const r = MLX.h('div', { class: 'mlx-btns' });
    if (S.kind === 'pat') { c2.appendChild(r); MLX.button(r, T.could, () => answer('yes')); MLX.button(r, T.cannot, () => answer('no')); }
    else {
      const p = MLX.h('p'); p.style.cssText = 'margin:0 0 8px;font-size:14px'; p.textContent = L(T.who); c2.appendChild(p); c2.appendChild(r);
      [1, 2, 3].forEach(n => MLX.button(r, L(T.sus) + ' ' + n, () => answer('s' + n))); MLX.button(r, T.none, () => answer('none'));
    }
  }
  function answer(a) { if (S.run < 1) { S.run = 1; } S.ans = a; update(); }

  const anim = MLX.loop(ui.cv.el, (dt) => {
    if (!S.running) { anim.stop(); return; }
    S.run = Math.min(1, S.run + dt * (MLX.reducedMotion ? 2 : 0.4));
    if (S.run >= 1) S.running = false;
    update();
  });


  function update() {
    const cs = S.case, lab = (i, l) => { rowEls[i].style.display = l ? '' : 'none'; if (l) rowLab[i].textContent = L(l); };
    runB.disabled = S.run >= 1;
    if (S.ans == null) { prim.set('?'); lab(0, null); lab(1, null); }
    else {
      const ok = S.ans === cs.answer; prim.set(L(ok ? T.right : T.wrong));
      if (S.kind === 'pat') {
        lab(0, T.rM); lab(1, T.rF);
        ro.set('a', cs.child.filter((g, k) => g.some(n => has(cs.mom, k, n))).length + ' / 3'); ro.set('b', explained(cs) + ' / 3');
      } else {
        lab(0, T.rS); lab(1, null);
        ro.set('a', cs.sus.map((s, i) => L(T.sus) + ' ' + (i + 1) + ': ' + s.reduce((t, g, k) => t + g.filter(n => cs.scene[k].includes(n)).length, 0) + '/6').join(', '));
      }
    }
    let cap = S.run <= 0 ? T.cap0 : S.kind === 'pat' ? T.capRun : T.capRunC;
    if (S.ans != null) cap = S.kind === 'pat' ? (cs.answer === 'yes' ? T.capYes : T.capNo) : (cs.answer === 'none' ? T.capNoMatch : L(T.capMatch).replace('{n}', cs.answer.slice(1)));
    ui.setCaption(cap);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + ui.caption.textContent);
    ui.cv.draw();
  }
  MLX.onTheme(() => ui.cv.draw());

  let c, ctx;
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    const cs = S.case, small = W < 640, lanes = [['ladder', null]].concat(cs.lanes), n = lanes.length;
    const gx = small ? 30 : 70, gw = W - gx - (small ? 8 : 40), gy = 40, gh = H - gy - 34;
    // the gel and electrodes
    ctx.fillStyle = c.light ? '#2a3140' : '#1a2030'; MLX.roundRect(ctx, gx, gy, gw, gh, 8); ctx.fill();
    text(ctx, L(T.minus), gx, gy - 24, { size: 11, color: c.text2 }); text(ctx, L(T.plus), gx, H - 10, { size: 11, color: c.text2 });
    const lw = gw / n, wellY = gy + 14, travel = gh - 40;
    const yOf = (bp) => wellY + 8 + S.run * travel * (Math.log(500) - Math.log(bp)) / (Math.log(500) - Math.log(90));
    lanes.forEach(([who, prof], i) => {
      const x = gx + lw * i + lw * 0.18, w = lw * 0.64;
      ctx.fillStyle = '#0b0e15'; ctx.fillRect(x, wellY, w, 7);
      const nm = who === 'ladder' ? L(T.ladder) : who[0] === 's' && who.length === 2 ? (small ? 'S' : L(T.sus) + ' ') + who[1] : L(T[who]);
      text(ctx, nm, x + w / 2, gy - 6, { size: small ? 10 : 11, weight: 700, align: 'center', color: c.ink });
      if (S.run <= 0) return;
      const bands = who === 'ladder' ? [100, 150, 200, 250, 300, 350, 400, 450] : prof.flatMap((g, k) => g.map(r => LOCI[k][0] + 4 * r));
      ctx.fillStyle = who === 'ladder' ? 'rgba(200,210,230,0.7)' : 'rgba(120,200,255,0.92)';
      [...new Set(bands)].forEach(bp => { const y = yOf(bp); ctx.fillRect(x, y, w, 4); });
      if (who === 'ladder' && S.run >= 1 && !small) [100, 200, 300, 400].forEach(bp => text(ctx, bp + ' bp', gx - 6, yOf(bp) + 5, { size: 10, mono: true, align: 'right', color: c.text3 }));
    });
    text(ctx, L(T.well), gx - 6, wellY + 7, { size: 10, align: 'right', color: c.text3 });
  }

  window.DnaProfile = { S, update, makeCase, answer, set(o) { Object.assign(S, o); update(); } };
  makeCase(); answers(); update();
});
