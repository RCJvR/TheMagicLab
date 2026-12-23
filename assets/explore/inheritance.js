/* Gr12 Genetics and inheritance — monohybrid crosses in a Punnett square, three kinds.
 *  One gene: complete dominance (pea plants, tall T over short t: Tt is tall), incomplete dominance (flowers,
 *    red R and white W: RW is pink, a blend), co-dominance (cattle, red R and white W: RW is roan, both
 *    colours show).
 *  Blood groups: multiple alleles Iᴬ, Iᴮ and i. Iᴬ and Iᴮ are co-dominant, both are dominant over i:
 *    IᴬIᴬ, Iᴬi → A; IᴮIᴮ, Iᴮi → B; IᴬIᴮ → AB; ii → O.
 *  Sex-linked: haemophilia, a recessive allele on the X chromosome (Xʰ). The Y carries no copy, so a son with
 *    Xʰ is affected; a daughter needs two copies (XʰXʰ); XᴴXʰ is a carrier.
 *  Every square of the Punnett square has the same chance (¼).
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, text } = MLX;
  const sA = 'Iᴬ', sB = 'Iᴮ', XH = 'Xᴴ', Xh = 'Xʰ';
  const T = {
    aria: { en: 'Punnett square for a monohybrid cross', af: 'Punnett-vierkant vir ’n monohibriede kruising' },
    cross: { en: 'Cross', af: 'Kruising' }, cMono: { en: 'One gene', af: 'Een geen' }, cBlood: { en: 'Blood groups', af: 'Bloedgroepe' }, cSex: { en: 'Sex-linked', af: 'Geslagsgekoppel' },
    dom: { en: 'Dominance', af: 'Dominansie' }, dC: { en: 'Complete', af: 'Volledig' }, dI: { en: 'Incomplete', af: 'Onvolledig' }, dCo: { en: 'Co-dominance', af: 'Kodominansie' },
    p1: { en: 'Parent 1', af: 'Ouer 1' }, p2: { en: 'Parent 2', af: 'Ouer 2' }, mom: { en: 'Mother', af: 'Ma' }, dad: { en: 'Father', af: 'Pa' },
    pr: { en: 'Phenotype ratio', af: 'Fenotipe-verhouding' }, gr: { en: 'Genotype ratio', af: 'Genotipe-verhouding' }, ph: { en: 'Phenotypes', af: 'Fenotipes' },
    sons: { en: 'Sons affected', af: 'Seuns geaffekteer' }, daus: { en: 'Daughters carriers', af: 'Dogters draers' },
    gam: { en: 'gametes', af: 'gamete' },
    tall: { en: 'tall', af: 'lank' }, short: { en: 'short', af: 'kort' }, red: { en: 'red', af: 'rooi' }, white: { en: 'white', af: 'wit' }, pink: { en: 'pink', af: 'pienk' }, roan: { en: 'roan (red and white)', af: 'skimmel (rooi en wit)' },
    normalF: { en: 'girl, normal', af: 'dogter, normaal' }, carrier: { en: 'girl, carrier', af: 'dogter, draer' }, affF: { en: 'girl, haemophilia', af: 'dogter, hemofilie' },
    normalM: { en: 'boy, normal', af: 'seun, normaal' }, affM: { en: 'boy, haemophilia', af: 'seun, hemofilie' },
    capC: { en: 'Complete dominance: one dominant allele is enough to show the dominant trait, so Tt looks the same as TT.', af: 'Volledige dominansie: een dominante alleel is genoeg om die dominante eienskap te wys, dus lyk Tt dieselfde as TT.' },
    capI: { en: 'Incomplete dominance: neither allele is dominant, so the heterozygote (RW) shows a blend: pink flowers.', af: 'Onvolledige dominansie: nie een alleel is dominant nie, dus wys die heterosigoot (RW) ’n mengsel: pienk blomme.' },
    capCo: { en: 'Co-dominance: both alleles are expressed fully in the heterozygote, so an RW animal has red and white hairs (roan).', af: 'Kodominansie: albei allele word ten volle in die heterosigoot uitgedruk, dus het ’n RW-dier rooi en wit hare (skimmel).' },
    capB: { en: 'Iᴬ and Iᴮ are co-dominant (IᴬIᴮ is group AB), and both are dominant over i, so group O needs ii.', af: 'Iᴬ en Iᴮ is kodominant (IᴬIᴮ is groep AB), en albei is dominant oor i, dus het groep O ii nodig.' },
    capS: { en: 'The allele is on the X chromosome and the Y has none. A son gets his X from his mother, so a carrier mother passes haemophilia to half her sons on average.', af: 'Die alleel is op die X-chromosoom en die Y het geen nie. ’n Seun kry sy X van sy ma, dus gee ’n draer-ma hemofilie gemiddeld aan die helfte van haar seuns oor.' },
  };
  const BLOOD = [[sA + sA, [sA, sA]], [sA + 'i', [sA, 'i']], [sB + sB, [sB, sB]], [sB + 'i', [sB, 'i']], [sA + sB, [sA, sB]], ['ii', ['i', 'i']]];
  const S = { cross: 'mono', dom: 'c', g1: 1, g2: 1, b1: 1, b2: 3, m: 1, f: 0 };

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 400 : Math.max(360, Math.min(420, Math.round(w * 0.5))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.pr, unit: '' });
  const ro = MLX.readout(prim.el, [['a', T.ph], ['b', T.gr], ['c', T.sons], ['d', T.daus]]);
  const rowEls = prim.el.querySelectorAll('.mlx-row');
  const c0 = MLX.card(ui.side, null);
  const segX = MLX.seg(c0, { label: T.cross, options: [['mono', T.cMono], ['blood', T.cBlood], ['sex', T.cSex]], value: S.cross, onChange: (v) => { S.cross = v; build(); update(); } });
  const c1 = MLX.card(ui.side, null);
  function build() {
    c1.innerHTML = '';
    if (S.cross === 'mono') {
      MLX.seg(c1, { label: T.dom, options: [['c', T.dC], ['i', T.dI], ['co', T.dCo]], value: S.dom, onChange: (v) => { S.dom = v; build(); update(); } });
      const a = alle();
      const opts = [[0, a[0] + a[0]], [1, a[0] + a[1]], [2, a[1] + a[1]]];
      MLX.seg(c1, { label: T.p1, options: opts, value: S.g1, onChange: (v) => { S.g1 = v; update(); } });
      MLX.seg(c1, { label: T.p2, options: opts, value: S.g2, onChange: (v) => { S.g2 = v; update(); } });
    } else if (S.cross === 'blood') {
      const opts = BLOOD.map((b, i) => [i, b[0]]);
      MLX.seg(c1, { label: T.p1, options: opts, value: S.b1, onChange: (v) => { S.b1 = v; update(); } });
      MLX.seg(c1, { label: T.p2, options: opts, value: S.b2, onChange: (v) => { S.b2 = v; update(); } });
    } else {
      MLX.seg(c1, { label: T.mom, options: [[0, XH + XH], [1, XH + Xh], [2, Xh + Xh]], value: S.m, onChange: (v) => { S.m = v; update(); } });
      MLX.seg(c1, { label: T.dad, options: [[0, XH + 'Y'], [1, Xh + 'Y']], value: S.f, onChange: (v) => { S.f = v; update(); } });
    }
  }
  const alle = () => S.dom === 'c' ? ['T', 't'] : ['R', 'W'];

  // the cross: gametes of each parent and a phenotype for each pair
  function cross() {
    if (S.cross === 'mono') {
      const a = alle(), gen = (g) => g === 0 ? [a[0], a[0]] : g === 1 ? [a[0], a[1]] : [a[1], a[1]];
      const order = (x, y) => a.indexOf(x) <= a.indexOf(y) ? x + y : y + x;
      const phen = (g) => {
        const nd = [...g].filter(ch => ch === a[0]).length;
        if (S.dom === 'c') return nd ? ['tall', '#30a46c'] : ['short', '#f5b23d'];
        if (nd === 2) return ['red', '#e5484d']; if (nd === 0) return ['white', '#e8e8e8'];
        return S.dom === 'i' ? ['pink', '#f49ac2'] : ['roan', 'roan'];
      };
      return { top: gen(S.g1), left: gen(S.g2), comb: order, phen, cap: S.dom === 'c' ? T.capC : S.dom === 'i' ? T.capI : T.capCo };
    }
    if (S.cross === 'blood') {
      const rank = { [sA]: 0, [sB]: 1, i: 2 };
      const comb = (x, y) => rank[x] <= rank[y] ? x + y : y + x;
      const phen = (g) => { const hasA = g.includes(sA), hasB = g.includes(sB); return hasA && hasB ? ['AB', '#a855f7'] : hasA ? ['A', '#e5484d'] : hasB ? ['B', '#3b82f6'] : ['O', '#f5b23d']; };
      return { top: BLOOD[S.b1][1], left: BLOOD[S.b2][1], comb, phen, cap: T.capB, raw: true };
    }
    const mom = S.m === 0 ? [XH, XH] : S.m === 1 ? [XH, Xh] : [Xh, Xh], dad = [S.f ? Xh : XH, 'Y'];
    const comb = (x, y) => y === 'Y' ? x + 'Y' : (x === XH || y !== XH ? x + y : y + x);
    const phen = (g) => {
      if (g.includes('Y')) return g.startsWith(Xh) ? ['affM', '#e5484d'] : ['normalM', '#3b82f6'];
      const n = (g.match(/Xʰ/g) || []).length; return n === 2 ? ['affF', '#e5484d'] : n === 1 ? ['carrier', '#f5b23d'] : ['normalF', '#ec4899'];
    };
    return { top: mom, left: dad, comb, phen, cap: T.capS };
  }
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const ratio = (arr) => { const g = arr.reduce(gcd); return arr.map(x => x / g).join(' : '); };

  function update() {
    const cr = cross(), cells = [];
    cr.left.forEach(b => cr.top.forEach(a => { const g = cr.comb(a, b); cells.push({ g, p: cr.phen(g) }); }));
    const phs = [], gs = [];
    cells.forEach(cl => { const f = phs.find(x => x[0] === cl.p[0]); f ? f[1]++ : phs.push([cl.p[0], 1]); const h = gs.find(x => x[0] === cl.g); h ? h[1]++ : gs.push([cl.g, 1]); });
    prim.set(ratio(phs.map(x => x[1])));
    ro.set('a', phs.map(x => x[1] + ' ' + (T[x[0]] ? L(T[x[0]]) : x[0])).join(' : '));
    ro.set('b', gs.map(x => x[1] + ' ' + x[0]).join(' : '));
    const sex = S.cross === 'sex';
    rowEls[2].style.display = sex ? '' : 'none'; rowEls[3].style.display = sex ? '' : 'none';
    if (sex) {
      const sons = cells.filter(c => c.g.includes('Y')), daus = cells.filter(c => !c.g.includes('Y'));
      ro.set('c', sons.filter(c => c.p[0] === 'affM').length + ' / ' + sons.length);
      ro.set('d', daus.filter(c => c.p[0] === 'carrier').length + ' / ' + daus.length);
    }
    S.cells = cells; S.cr = cr;
    ui.setCaption(cr.cap);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + prim.el.innerText.replace(/\n+/g, ', ') + '.');
    ui.cv.draw();
  }
  MLX.onTheme(() => ui.cv.draw());

  let c, ctx;
  function swatch(x, y, r, col) {
    if (col === 'roan') { // red and white hairs both show
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = '#e5484d'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
      ctx.fillStyle = '#f1f1f1'; for (let k = -r; k < r; k += 4) ctx.fillRect(x + k, y - r, 2, 2 * r);
      ctx.restore();
    } else { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
    ctx.strokeStyle = c.lineHard; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  }
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    const cr = S.cr, cells = S.cells; if (!cr) return;
    const small = W < 640, side = Math.min(small ? W - 90 : W * 0.44, H - (small ? 120 : 70)), cs = side / 2;
    const x0 = small ? 64 : Math.max(80, W * 0.08 + 50), y0 = 46;
    const topLab = S.cross === 'sex' ? L(T.mom) : L(T.p1), leftLab = S.cross === 'sex' ? L(T.dad) : L(T.p2);
    text(ctx, topLab + ' — ' + L(T.gam), x0 + side / 2, 14, { size: 12, align: 'center', color: c.text2 });
    ctx.save(); ctx.translate(x0 - 46, y0 + side / 2); ctx.rotate(-Math.PI / 2); text(ctx, leftLab + ' — ' + L(T.gam), 0, 0, { size: 12, align: 'center', color: c.text2 }); ctx.restore();
    cr.top.forEach((a, i) => text(ctx, a, x0 + cs * (i + 0.5), y0 - 10, { size: 18, weight: 800, align: 'center', color: c.ink }));
    cr.left.forEach((b, j) => text(ctx, b, x0 - 20, y0 + cs * (j + 0.5) + 6, { size: 18, weight: 800, align: 'center', color: c.ink }));
    cells.forEach((cl, k) => {
      const i = k % 2, j = Math.floor(k / 2), x = x0 + i * cs, y = y0 + j * cs;
      ctx.strokeStyle = c.lineHard; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, cs, cs);
      swatch(x + cs / 2, y + cs / 2 - 12, Math.min(14, cs * 0.14), cl.p[1]);
      text(ctx, cl.g, x + cs / 2, y + cs / 2 + 20, { size: 18, weight: 800, align: 'center', color: c.ink });
    });
    // key
    const keys = []; cells.forEach(cl => { if (!keys.find(k => k[0] === cl.p[0])) keys.push(cl.p); });
    const kx = small ? 16 : x0 + side + 36, ky = small ? y0 + side + 22 : y0 + 12;
    keys.forEach((k, i) => {
      const xx = small ? kx + (i % 2) * (W / 2 - 8) : kx, yy = small ? ky + Math.floor(i / 2) * 22 : ky + i * 24;
      swatch(xx + 8, yy, 7, k[1]); text(ctx, (T[k[0]] ? L(T[k[0]]) : (MLX.af ? 'groep ' : 'group ') + k[0]), xx + 22, yy + 4, { size: 12, color: c.text });
    });
  }

  window.Inheritance = { S, update, cross, set(o) { Object.assign(S, o); if (o.cross) segX.set(o.cross); build(); update(); } };
  build(); update();
});
