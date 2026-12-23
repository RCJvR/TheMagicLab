/* Gr9 Genetics and inheritance — three views.
 *  Punnett square: one gene with a dominant and a recessive allele (the lesson's examples: eye colour B/b, tongue
 *    rolling T/t, earlobes F/f). Each parent gives one allele to each child, each with a chance of ½, so the four
 *    squares are equally likely. "Have 20 children" draws 20 random children to show that real families only come
 *    close to the predicted ratio. (Eye colour really depends on several genes; the single-gene model is the one used
 *    at school.)
 *  Boy or girl: mother XX × father XY. Every egg carries X; half the sperm carry X and half Y, so each child has a
 *    50% chance of being a boy, whatever happened before.
 *  DNA pairs: complete the partner strand using the base-pairing rule A–T, G–C.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text } = MLX;
  const T = {
    aria: { en: 'Genetics simulator: Punnett squares, boy or girl, and DNA base pairing', af: 'Genetikasimulator: Punnett-vierkante, seun of dogter, en DNS-basisparing' },
    view: { en: 'View', af: 'Aansig' }, vP: { en: 'Punnett square', af: 'Punnett-vierkant' }, vSex: { en: 'Boy or girl', af: 'Seun of dogter' }, vDna: { en: 'DNA pairs', af: 'DNS-pare' },
    trait: { en: 'Trait', af: 'Eienskap' }, p1: { en: 'Parent 1 (mother)', af: 'Ouer 1 (ma)' }, p2: { en: 'Parent 2 (father)', af: 'Ouer 2 (pa)' },
    kids: { en: 'Have 20 children', af: 'Kry 20 kinders' }, clear: { en: 'Clear', af: 'Maak skoon' }, baby: { en: 'Have a baby', af: 'Kry ’n baba' }, babies: { en: 'Have 20 babies', af: 'Kry 20 babas' },
    geno: { en: 'Genotype ratio', af: 'Genotipe-verhouding' }, pheno: { en: 'Phenotype ratio', af: 'Fenotipe-verhouding' }, chance: { en: 'Chance per child', af: 'Kans per kind' },
    got: { en: 'In your children', af: 'In jou kinders' }, boy: { en: 'Boy', af: 'Seun' }, girl: { en: 'Girl', af: 'Dogter' }, boys: { en: 'boys', af: 'seuns' }, girls: { en: 'girls', af: 'dogters' },
    egg: { en: 'eggs', af: 'eierselle' }, sperm: { en: 'sperm', af: 'sperme' }, mother: { en: 'mother', af: 'ma' }, father: { en: 'father', af: 'pa' },
    hom: { en: 'homozygous', af: 'homosigoties' }, het: { en: 'heterozygous', af: 'heterosigoties' },
    pick: { en: 'Tap a base to fill the next gap', af: 'Tik ’n basis om die volgende gaping te vul' }, check: { en: 'Check', af: 'Kontroleer' }, newS: { en: 'New strand', af: 'Nuwe string' }, undo: { en: 'Undo', af: 'Ontdoen' },
    right: { en: 'Pairs correct', af: 'Pare reg' }, rule: { en: 'Rule', af: 'Reël' },
    capP: { en: 'Each parent passes on one of their two alleles. A dominant allele (capital letter) hides a recessive one, so the recessive trait shows only when a child gets two recessive alleles.', af: 'Elke ouer gee een van hul twee allele oor. ’n Dominante alleel (hoofletter) verberg ’n resessiewe een, dus wys die resessiewe eienskap net wanneer ’n kind twee resessiewe allele kry.' },
    capKids: { en: 'The Punnett square gives the chance for each child, not an exact count. With only 20 children the numbers come out close to the ratio, but seldom exactly on it.', af: 'Die Punnett-vierkant gee die kans vir elke kind, nie ’n presiese getal nie. Met net 20 kinders kom die getalle naby die verhouding uit, maar selde presies daarop.' },
    capSex: { en: 'The mother can only give an X chromosome. The father’s sperm carry either X or Y, so it is the father’s sperm that decides: half the children are expected to be boys (XY) and half girls (XX).', af: 'Die ma kan net ’n X-chromosoom gee. Die pa se sperme dra óf X óf Y, dus besluit die pa se sperm: die helfte van die kinders word verwag om seuns (XY) te wees en die helfte dogters (XX).' },
    capDna: { en: 'The two strands of DNA are held together by base pairs. Adenine always pairs with thymine, and guanine always pairs with cytosine, so one strand tells you exactly what the other must be.', af: 'Die twee stringe van DNS word deur basispare bymekaar gehou. Adenien paar altyd met timien, en guanien paar altyd met sitosien, dus vertel een string jou presies wat die ander moet wees.' },
  };
  const TRAITS = {
    eye: ['B', { en: 'brown eyes', af: 'bruin oë' }, { en: 'blue eyes', af: 'blou oë' }, '#8b5a2b', '#3b82f6', { en: 'Eye colour', af: 'Oogkleur' }],
    tongue: ['T', { en: 'tongue roller', af: 'tongroller' }, { en: 'non-roller', af: 'nie-roller' }, '#ec4899', '#a1a1aa', { en: 'Tongue rolling', af: 'Tongrol' }],
    ear: ['F', { en: 'free earlobes', af: 'los oorlelle' }, { en: 'attached earlobes', af: 'vas oorlelle' }, '#f59e0b', '#14b8a6', { en: 'Earlobes', af: 'Oorlelle' }],
  };
  const BASE = { A: '#e5484d', T: '#f5b23d', G: '#30a46c', C: '#3b82f6' }, PAIR = { A: 'T', T: 'A', G: 'C', C: 'G' };
  const S = { view: 'p', tr: 'eye', g1: 1, g2: 1, kids: [], sex: [], strand: '', ans: [], checked: false };
  const newStrand = () => { S.strand = Array.from({ length: 8 }, () => 'ATGC'[Math.floor(Math.random() * 4)]).join(''); S.ans = []; S.checked = false; };
  newStrand();

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 360 : Math.max(340, Math.min(420, Math.round(w * 0.48))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.chance, unit: '' });
  const ro = MLX.readout(prim.el, [['a', T.geno], ['b', T.pheno], ['c', T.got]]);
  const rowEls = prim.el.querySelectorAll('.mlx-row'), rowLab = prim.el.querySelectorAll('.mlx-row > span:first-child');
  const head = prim.el.querySelector('.mlx-card-title'), unitEl = prim.el.querySelector('.mlx-primary-unit');
  const setRows = (labs) => labs.forEach((l, i) => { rowEls[i].style.display = l ? '' : 'none'; if (l) rowLab[i].textContent = L(l); });

  const cv = MLX.card(ui.side, T.view);
  const segV = MLX.seg(cv, { options: [['p', T.vP], ['sex', T.vSex], ['dna', T.vDna]], value: S.view, onChange: (v) => { S.view = v; show(); } });
  const cP = MLX.card(ui.side, null);
  const segT = MLX.seg(cP, { label: T.trait, options: Object.keys(TRAITS).map(k => [k, TRAITS[k][5]]), value: S.tr, onChange: (v) => { S.tr = v; S.kids = []; relabel(); update(); } });
  const gOpts = () => { const a = TRAITS[S.tr][0]; return [[0, a + a], [1, a + a.toLowerCase()], [2, a.toLowerCase() + a.toLowerCase()]]; };
  const segWrap1 = MLX.h('div'), segWrap2 = MLX.h('div'); cP.appendChild(segWrap1); cP.appendChild(segWrap2);
  let seg1, seg2;
  function relabel() {
    segWrap1.innerHTML = ''; segWrap2.innerHTML = '';
    seg1 = MLX.seg(segWrap1, { label: T.p1, options: gOpts(), value: S.g1, onChange: (v) => { S.g1 = v; S.kids = []; update(); } });
    seg2 = MLX.seg(segWrap2, { label: T.p2, options: gOpts(), value: S.g2, onChange: (v) => { S.g2 = v; S.kids = []; update(); } });
  }
  relabel();
  const bP = MLX.h('div', { class: 'mlx-btns' }); cP.appendChild(bP);
  MLX.button(bP, T.kids, () => { S.kids = Array.from({ length: 20 }, () => child()); update(); }, 'primary');
  MLX.button(bP, T.clear, () => { S.kids = []; update(); });
  const cS = MLX.card(ui.side, null);
  const bS = MLX.h('div', { class: 'mlx-btns' }); cS.appendChild(bS);
  MLX.button(bS, T.baby, () => { S.sex.push(Math.random() < 0.5 ? 'XY' : 'XX'); if (S.sex.length > 40) S.sex = S.sex.slice(-40); update(); }, 'primary');
  MLX.button(bS, T.babies, () => { for (let i = 0; i < 20; i++) S.sex.push(Math.random() < 0.5 ? 'XY' : 'XX'); S.sex = S.sex.slice(-40); update(); });
  MLX.button(bS, T.clear, () => { S.sex = []; update(); });
  const cD = MLX.card(ui.side, null);
  const pickP = MLX.h('p'); pickP.style.cssText = 'margin:0 0 8px;font-size:14px;opacity:.85'; pickP.textContent = L(T.pick); cD.appendChild(pickP);
  const bD = MLX.h('div', { class: 'mlx-btns' }); cD.appendChild(bD);
  'ATGC'.split('').forEach(b => MLX.button(bD, b, () => { if (S.ans.length < 8 && !S.checked) { S.ans.push(b); update(); } }));
  const bD2 = MLX.h('div', { class: 'mlx-btns' }); cD.appendChild(bD2);
  MLX.button(bD2, T.undo, () => { if (!S.checked) { S.ans.pop(); update(); } });
  MLX.button(bD2, T.check, () => { if (S.ans.length === 8) { S.checked = true; update(); } }, 'primary');
  MLX.button(bD2, T.newS, () => { newStrand(); update(); });

  const alle = (g) => { const a = TRAITS[S.tr][0], b = a.toLowerCase(); return g === 0 ? [a, a] : g === 1 ? [a, b] : [b, b]; };
  const sortG = (x, y) => (x === x.toUpperCase() ? x + y : y + x);
  function child() { const a = alle(S.g1)[Math.random() < 0.5 ? 0 : 1], b = alle(S.g2)[Math.random() < 0.5 ? 0 : 1]; return sortG(a, b); }
  const isDom = (g) => g[0] === g[0].toUpperCase();
  function cells() { const A = alle(S.g1), B = alle(S.g2), out = []; for (const b of B) for (const a of A) out.push(sortG(a, b)); return out; }
  function show() { cP.style.display = S.view === 'p' ? '' : 'none'; cS.style.display = S.view === 'sex' ? '' : 'none'; cD.style.display = S.view === 'dna' ? '' : 'none'; update(); }

  function update() {
    let cap;
    if (S.view === 'p') {
      const tr = TRAITS[S.tr], cs = cells(), a = tr[0], b = a.toLowerCase();
      const nAA = cs.filter(g => g === a + a).length, nAa = cs.filter(g => g === a + b).length, naa = cs.filter(g => g === b + b).length, nD = nAA + nAa;
      head.textContent = L(T.chance) + ': ' + L(tr[2]); prim.set(String(naa * 25)); unitEl.textContent = '%';
      setRows([T.geno, T.pheno, S.kids.length ? T.got : null]);
      ro.set('a', [[nAA, a + a], [nAa, a + b], [naa, b + b]].filter(x => x[0]).map(x => x[0] + ' ' + x[1]).join(' : '));
      ro.set('b', [[nD, L(tr[1])], [naa, L(tr[2])]].filter(x => x[0]).map(x => x[0] + ' ' + x[1]).join(' : '));
      if (S.kids.length) { const d = S.kids.filter(isDom).length; ro.set('c', d + ' ' + L(tr[1]) + ', ' + (S.kids.length - d) + ' ' + L(tr[2])); }
      cap = S.kids.length ? T.capKids : T.capP;
    } else if (S.view === 'sex') {
      const nb = S.sex.filter(x => x === 'XY').length;
      head.textContent = L(T.chance) + ': ' + L(T.boy).toLowerCase(); prim.set('50'); unitEl.textContent = '%';
      setRows([S.sex.length ? T.got : null, null, null]);
      ro.set('a', nb + ' ' + L(T.boys) + ', ' + (S.sex.length - nb) + ' ' + L(T.girls));
      cap = T.capSex;
    } else {
      const ok = S.ans.filter((b, i) => b === PAIR[S.strand[i]]).length;
      head.textContent = L(T.right); prim.set(S.checked ? ok + '/8' : S.ans.length + '/8'); unitEl.textContent = '';
      setRows([T.rule, null, null]); ro.set('a', 'A–T, G–C');
      cap = T.capDna;
    }
    ui.setCaption(cap);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + prim.el.innerText.replace(/\n+/g, ', ') + '.');
    ui.cv.draw();
  }
  MLX.onTheme(() => ui.cv.draw());

  let c, ctx;
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    if (S.view === 'p') drawP(W, H); else if (S.view === 'sex') drawSex(W, H); else drawDna(W, H);
  }

  function square(W, H, top, left, A, B, cellTxt, cellCol, labTop, labLeft) {
    const small = W < 640, side = Math.min(small ? W - 80 : W * 0.42, H - top - (small ? 110 : 40)), cs = side / 2, x0 = left, y0 = top + 28;
    text(ctx, labTop, x0 + side / 2, top + 4, { size: 12, align: 'center', color: c.text2 });
    ctx.save(); ctx.translate(x0 - 38, y0 + side / 2); ctx.rotate(-Math.PI / 2); text(ctx, labLeft, 0, 0, { size: 12, align: 'center', color: c.text2 }); ctx.restore();
    A.forEach((a, i) => text(ctx, a, x0 + cs * (i + 0.5), y0 - 6, { size: 18, weight: 800, align: 'center', color: c.ink }));
    B.forEach((b, j) => text(ctx, b, x0 - 16, y0 + cs * (j + 0.5) + 6, { size: 18, weight: 800, align: 'center', color: c.ink }));
    for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
      const x = x0 + i * cs, y = y0 + j * cs, t = cellTxt(A[i], B[j]);
      ctx.fillStyle = cellCol(t); ctx.globalAlpha = 0.22; ctx.fillRect(x, y, cs, cs); ctx.globalAlpha = 1;
      ctx.strokeStyle = c.lineHard; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, cs, cs);
      ctx.fillStyle = cellCol(t); ctx.beginPath(); ctx.arc(x + cs / 2, y + cs / 2 - 10, Math.min(12, cs * 0.12), 0, Math.PI * 2); ctx.fill();
      text(ctx, t, x + cs / 2, y + cs / 2 + 22, { size: 18, weight: 800, align: 'center', color: c.ink });
    }
    return { x0, y0, side };
  }

  function drawP(W, H) {
    const tr = TRAITS[S.tr], small = W < 640, A = alle(S.g1), B = alle(S.g2);
    const g = square(W, H, 6, small ? 56 : W * 0.1 + 40, A, B, sortG, (t) => isDom(t) ? tr[3] : tr[4], L(T.p1), L(T.p2));
    // key
    const kx = small ? 16 : g.x0 + g.side + 40, ky = small ? g.y0 + g.side + 22 : g.y0 + 10;
    [[tr[3], tr[1]], [tr[4], tr[2]]].forEach(([col, lab], i) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(kx + 7, ky + i * 20, 6, 0, Math.PI * 2); ctx.fill(); text(ctx, lab, kx + 20, ky + i * 20 + 4, { size: 12, color: c.text }); });
    // 20 children
    if (S.kids.length) {
      const cx0 = small ? 16 : g.x0 + g.side + 40, cy0 = small ? ky + 46 : ky + 54, per = small ? 10 : 5, r = 8;
      text(ctx, { en: 'Your 20 children', af: 'Jou 20 kinders' }, cx0, cy0, { size: 12, weight: 700, color: c.ink });
      S.kids.forEach((k, i) => { ctx.fillStyle = isDom(k) ? tr[3] : tr[4]; ctx.beginPath(); ctx.arc(cx0 + 9 + (i % per) * (r * 2 + 6), cy0 + 16 + Math.floor(i / per) * (r * 2 + 6), r, 0, Math.PI * 2); ctx.fill(); });
    }
  }

  function drawSex(W, H) {
    const small = W < 640, pink = '#ec4899', blue = '#3b82f6';
    const g = square(W, H, 6, small ? 56 : W * 0.1 + 40, ['X', 'X'], ['X', 'Y'], (a, b) => a + b, (t) => t === 'XY' ? blue : pink, L(T.egg) + ' (' + L(T.mother) + ')', L(T.sperm) + ' (' + L(T.father) + ')');
    const kx = small ? 16 : g.x0 + g.side + 40, ky = small ? g.y0 + g.side + 22 : g.y0 + 10;
    [[pink, 'XX = ' + L(T.girl)], [blue, 'XY = ' + L(T.boy)]].forEach(([col, lab], i) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(kx + 7, ky + i * 20, 6, 0, Math.PI * 2); ctx.fill(); text(ctx, lab, kx + 20, ky + i * 20 + 4, { size: 12, color: c.text }); });
    if (S.sex.length) {
      const cx0 = kx, cy0 = small ? ky + 46 : ky + 54, per = small ? 10 : 8, r = 7;
      S.sex.forEach((k, i) => { ctx.fillStyle = k === 'XY' ? blue : pink; ctx.beginPath(); ctx.arc(cx0 + 9 + (i % per) * (r * 2 + 5), cy0 + Math.floor(i / per) * (r * 2 + 5), r, 0, Math.PI * 2); ctx.fill(); });
    }
  }

  function drawDna(W, H) {
    const n = 8, small = W < 640, gx = Math.min((W - 40) / n, 70), x0 = (W - gx * n) / 2, yA = H * 0.3, yB = H * 0.62, mid = (yA + yB) / 2;
    ctx.strokeStyle = c.lineHard; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x0, yA - 26); ctx.lineTo(x0 + gx * n, yA - 26); ctx.moveTo(x0, yB + 26); ctx.lineTo(x0 + gx * n, yB + 26); ctx.stroke(); ctx.lineCap = 'butt';
    text(ctx, { en: 'sugar–phosphate backbone', af: 'suiker-fosfaat-ruggraat' }, W / 2, yA - 36, { size: 11, align: 'center', color: c.text3 });
    for (let i = 0; i < n; i++) {
      const x = x0 + gx * (i + 0.5), b = S.strand[i], a = S.ans[i];
      ctx.fillStyle = BASE[b]; MLX.roundRect(ctx, x - gx * 0.3, yA - 24, gx * 0.6, mid - yA + 20, 6); ctx.fill();
      text(ctx, b, x, yA + 4, { size: small ? 16 : 20, weight: 800, align: 'center', color: '#fff' });
      if (a) {
        ctx.fillStyle = BASE[a]; MLX.roundRect(ctx, x - gx * 0.3, mid + 4, gx * 0.6, yB - mid + 20, 6); ctx.fill();
        text(ctx, a, x, yB + 6, { size: small ? 16 : 20, weight: 800, align: 'center', color: '#fff' });
        if (S.checked) { const ok = a === PAIR[b]; text(ctx, ok ? '✓' : '✗', x, yB + 52, { size: 16, weight: 800, align: 'center', color: ok ? (c.light ? '#1f8a3e' : '#4acf6b') : '#e5484d' }); if (!ok) text(ctx, PAIR[b], x, yB + 70, { size: 12, weight: 700, align: 'center', color: c.text2 }); }
      } else {
        ctx.strokeStyle = i === S.ans.length ? c.accent : c.line; ctx.setLineDash([4, 3]); ctx.lineWidth = i === S.ans.length ? 2 : 1;
        MLX.roundRect(ctx, x - gx * 0.3, mid + 4, gx * 0.6, yB - mid + 20, 6); ctx.stroke(); ctx.setLineDash([]);
        text(ctx, '?', x, yB + 6, { size: 16, align: 'center', color: c.text3 });
      }
    }
    const names = small ? 'A · T · G · C' : L({ en: 'A adenine · T thymine · G guanine · C cytosine', af: 'A adenien · T timien · G guanien · C sitosien' });
    text(ctx, names, W / 2, H - 10, { size: 11, align: 'center', color: c.text3 });
  }

  window.Genetics = { S, update, cells, newStrand, set(o) { Object.assign(S, o); if ('tr' in o || 'g1' in o || 'g2' in o) S.kids = o.kids || []; if (o.view) segV.set(o.view); if (o.tr) { segT.set(o.tr); relabel(); } if ('g1' in o) seg1.set(o.g1); if ('g2' in o) seg2.set(o.g2); show(); } };
  show();
});
