/* Gr12 Organic molecules — build a chain and read its IUPAC name, structural formula and molecular formula.
 *  Main chain of 1–8 carbons with one functional group and an optional methyl branch.
 *  IUPAC rules used (CAPS Gr 12): the longest chain that holds the functional group; number the chain so the
 *  functional group (–OH, C=O, –CHO, –COOH) gets the lowest number, then the multiple bond, then the
 *  substituents (methyl, halogens) as a set, then the substituent cited first in alphabetical order.
 *  Prefixes are listed alphabetically (bromo, chloro, methyl). Locants are left out where only one place is
 *  possible (ethene, propene, propanone, methanol, ethanol, chloroethane; –CHO and –COOH are always on C1).
 *  Molecular formula in Hill order (C, H, then the rest alphabetically).
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, text } = MLX;
  const STEM = { en: ['meth', 'eth', 'prop', 'but', 'pent', 'hex', 'hept', 'oct'], af: ['met', 'et', 'prop', 'but', 'pent', 'heks', 'hept', 'okt'] };
  const G = {
    ane: { en: 'Alkane', af: 'Alkaan', ser: { en: 'alkanes', af: 'alkane' }, fg: { en: 'none (C–C single bonds only)', af: 'geen (net C–C-enkelbindings)' }, min: 1 },
    ene: { en: 'Alkene', af: 'Alkeen', ser: { en: 'alkenes', af: 'alkene' }, fg: { en: 'C=C double bond', af: 'C=C-dubbelbinding' }, min: 2 },
    yne: { en: 'Alkyne', af: 'Alkyn', ser: { en: 'alkynes', af: 'alkyne' }, fg: { en: 'C≡C triple bond', af: 'C≡C-trippelbinding' }, min: 2 },
    hal: { en: 'Haloalkane', af: 'Haloalkaan', ser: { en: 'haloalkanes (alkyl halides)', af: 'haloalkane (alkielhaliede)' }, fg: { en: 'halogen atom', af: 'halogeenatoom' }, min: 1 },
    ol: { en: 'Alcohol', af: 'Alkohol', ser: { en: 'alcohols', af: 'alkohole' }, fg: { en: 'hydroxyl group –OH', af: 'hidroksielgroep –OH' }, min: 1 },
    al: { en: 'Aldehyde', af: 'Aldehied', ser: { en: 'aldehydes', af: 'aldehiede' }, fg: { en: 'formyl group –CHO', af: 'formielgroep –CHO' }, min: 1 },
    one: { en: 'Ketone', af: 'Ketoon', ser: { en: 'ketones', af: 'ketone' }, fg: { en: 'carbonyl group C=O', af: 'karbonielgroep C=O' }, min: 3 },
    oic: { en: 'Carboxylic acid', af: 'Karboksielsuur', ser: { en: 'carboxylic acids', af: 'karboksielsure' }, fg: { en: 'carboxyl group –COOH', af: 'karboksielgroep –COOH' }, min: 1 },
  };
  const T = {
    aria: { en: 'Structural formula of an organic molecule', af: 'Struktuurformule van ’n organiese molekuul' },
    name: { en: 'IUPAC name', af: 'IUPAC-naam' }, mf: { en: 'Molecular formula', af: 'Molekulêre formule' }, ser: { en: 'Homologous series', af: 'Homoloë reeks' }, fg: { en: 'Functional group', af: 'Funksionele groep' }, type: { en: 'Type', af: 'Soort' },
    n: { en: 'Carbons in the main chain', af: 'Koolstofatome in die hoofketting' }, grp: { en: 'Functional group', af: 'Funksionele groep' },
    pos: { en: 'Position (counted from the left)', af: 'Posisie (van links getel)' }, hal: { en: 'Halogen', af: 'Halogeen' }, me: { en: 'Methyl branch on carbon', af: 'Metieltak op koolstof' }, none: { en: 'None', af: 'Geen' },
    sat: { en: 'saturated', af: 'versadig' }, unsat: { en: 'unsaturated', af: 'onversadig' },
    p1: { en: 'primary', af: 'primêr' }, p2: { en: 'secondary', af: 'sekondêr' }, p3: { en: 'tertiary', af: 'tersiêr' },
    num: { en: 'numbering', af: 'nommering' },
    capL: { en: 'The chain is numbered from the left.', af: 'Die ketting word van links genommer.' },
    capR: { en: 'The chain is numbered from the right, so that {what} gets the lowest number.', af: 'Die ketting word van regs genommer sodat {what} die laagste nommer kry.' },
    wPrin: { en: 'the functional group', af: 'die funksionele groep' }, wBond: { en: 'the multiple bond', af: 'die meervoudige binding' }, wSub: { en: 'the substituents (branches)', af: 'die substituente (takke)' },
    capStem: { en: 'Main chain: {n} C, so the stem is {s}-.', af: 'Hoofketting: {n} C, dus is die stam {s}-.' },
  };
  const S = { n: 3, g: 'ol', pos: 1, hal: 'Cl', me: 0 };

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 300 : Math.max(300, Math.min(360, Math.round(w * 0.42))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.name, unit: '' });
  prim.el.querySelector('.mlx-primary-val').style.fontSize = '22px';
  const ro = MLX.readout(prim.el, [['mf', T.mf], ['ser', T.ser], ['fg', T.fg], ['ty', T.type]]);
  const rowEls = prim.el.querySelectorAll('.mlx-row');
  const c1 = MLX.card(ui.side, null);
  const slN = MLX.slider(c1, { label: T.n, min: 1, max: 8, step: 1, value: S.n, fmt: (v) => v + ' (' + STEM[MLX.af ? 'af' : 'en'][v - 1] + '-)', onInput: (v) => { S.n = v; fix(); build(); update(); } });
  const segG = MLX.seg(c1, { label: T.grp, options: Object.keys(G).map(k => [k, { en: G[k].en, af: G[k].af }]), value: S.g, onChange: (v) => { S.g = v; S.pos = v === 'one' ? 2 : 1; fix(); build(); update(); } });
  const c2 = MLX.card(ui.side, null);

  // chain-bond orders and carbon attachments, for the drawn (left-to-right) chain
  const bondAt = () => S.g === 'ene' ? 2 : S.g === 'yne' ? 3 : 1;
  const posRange = () => S.g === 'ene' || S.g === 'yne' ? [1, S.n - 1] : S.g === 'one' ? [2, S.n - 1] : S.g === 'al' || S.g === 'oic' ? [1, 1] : [1, S.n];
  function used(i) { // bonds carbon i uses apart from H
    let b = 0;
    if (i > 1) b += (S.g === 'ene' || S.g === 'yne') && S.pos === i - 1 ? bondAt() : 1;
    if (i < S.n) b += (S.g === 'ene' || S.g === 'yne') && S.pos === i ? bondAt() : 1;
    if (S.pos === i) b += S.g === 'ol' || S.g === 'hal' ? 1 : S.g === 'one' || S.g === 'al' ? 2 : S.g === 'oic' ? 3 : 0;
    if (S.me === i) b += 1;
    return b;
  }
  const meOk = (p) => { const old = S.me; S.me = p; const ok = used(p) <= 4; S.me = old; return ok; };
  function fix() {
    if (S.n < G[S.g].min) { S.n = G[S.g].min; slN.set(S.n); }
    const [a, b] = posRange(); S.pos = Math.max(a, Math.min(b, S.pos));
    if (S.me && (S.me < 2 || S.me > S.n - 1 || !meOk(S.me))) S.me = 0;
  }
  function build() {
    c2.innerHTML = '';
    const [a, b] = posRange();
    if (b > a) MLX.slider(c2, { label: T.pos, min: a, max: b, step: 1, value: S.pos, fmt: (v) => S.g === 'ene' || S.g === 'yne' ? 'C' + v + '–C' + (v + 1) : 'C' + v, onInput: (v) => { S.pos = v; if (S.me && !meOk(S.me)) S.me = 0; build(); update(); } });
    if (S.g === 'hal') MLX.seg(c2, { label: T.hal, options: [['F', 'F'], ['Cl', 'Cl'], ['Br', 'Br'], ['I', 'I']], value: S.hal, onChange: (v) => { S.hal = v; update(); } });
    const opts = [[0, T.none]]; for (let p = 2; p <= S.n - 1; p++) if (meOk(p)) opts.push([p, 'C' + p]);
    if (opts.length > 1) MLX.seg(c2, { label: T.me, options: opts, value: S.me, onChange: (v) => { S.me = +v; update(); } });
    c2.style.display = c2.children.length ? '' : 'none';
  }

  // name: try both numbering directions and keep the one the IUPAC rules prefer
  const HALN = { F: { en: 'fluoro', af: 'fluoor' }, Cl: { en: 'chloro', af: 'chloor' }, Br: { en: 'bromo', af: 'broom' }, I: { en: 'iodo', af: 'jodo' } };
  function numbering(rev) {
    const n = S.n, m = (i) => rev ? n + 1 - i : i, k = {};
    if (['ol', 'one', 'al', 'oic'].includes(S.g)) k.prin = m(S.pos);
    if (S.g === 'ene' || S.g === 'yne') k.bond = rev ? n - S.pos : S.pos;
    k.subs = [];
    if (S.g === 'hal') k.subs.push({ nm: HALN[S.hal], loc: m(S.pos) });
    if (S.me) k.subs.push({ nm: { en: 'methyl', af: 'metiel' }, loc: m(S.me) });
    k.subs.sort((a, b) => a.nm.en < b.nm.en ? -1 : 1);
    k.key = [k.prin || 0, k.bond || 0].concat(k.subs.map(s => s.loc).sort((a, b) => a - b), k.subs.length ? [k.subs[0].loc] : []);
    return k;
  }
  function chooseNumbering() {
    const f = numbering(false), r = numbering(true);
    for (let i = 0; i < f.key.length; i++) {
      if (f.key[i] !== r.key[i]) {
        const why = i === 0 ? 'prin' : i === 1 ? 'bond' : 'sub';
        return f.key[i] < r.key[i] ? { k: f, rev: false } : { k: r, rev: true, why };
      }
    }
    return { k: f, rev: false };
  }
  function nameOf() {
    const lang = MLX.af ? 'af' : 'en', n = S.n, stem = STEM[lang][n - 1], ch = chooseNumbering(), k = ch.k;
    const one = n <= 2 || (n === 3 && (S.g === 'ene' || S.g === 'yne' || S.g === 'one')); // only one place possible
    const halOnly = S.g === 'hal' && !S.me && n <= 2;
    const pre = k.subs.map(s => (halOnly ? '' : s.loc + '-') + s.nm[lang]).join('-');
    let base;
    const loc = (x) => one ? '' : '-' + x + '-';
    if (S.g === 'ane' || S.g === 'hal') base = stem + (lang === 'af' ? 'aan' : 'ane');
    else if (S.g === 'ene') base = stem + (one ? '' : '-' + k.bond + '-') + (lang === 'af' ? 'een' : 'ene');
    else if (S.g === 'yne') base = stem + (one ? '' : '-' + k.bond + '-') + (lang === 'af' ? 'yn' : 'yne');
    else if (S.g === 'ol') base = stem + 'an' + (one ? '' : loc(k.prin)) + 'ol';
    else if (S.g === 'one') base = stem + 'an' + (one ? '' : loc(k.prin)) + (lang === 'af' ? 'oon' : 'one');
    else if (S.g === 'al') base = stem + (lang === 'af' ? 'anaal' : 'anal');
    else base = stem + (lang === 'af' ? 'anoësuur' : 'anoic acid');
    return { name: pre + base, ch };
  }
  const SUB = '₀₁₂₃₄₅₆₇₈₉', sub = (x) => x === 1 ? '' : String(x).split('').map(d => SUB[d]).join('');
  function formula() {
    const C = S.n + (S.me ? 1 : 0);
    let H = 2 * C + 2, O = 0, X = 0;
    if (S.g === 'ene') H -= 2; if (S.g === 'yne') H -= 4;
    if (S.g === 'hal') { H -= 1; X = 1; } if (S.g === 'ol') O = 1; if (S.g === 'al' || S.g === 'one') { H -= 2; O = 1; } if (S.g === 'oic') { H -= 2; O = 2; }
    const parts = ['C' + sub(C), 'H' + sub(H)]; const rest = [];
    if (X) rest.push([S.hal, S.hal]); if (O) rest.push(['O', 'O' + sub(O)]);
    rest.sort((a, b) => a[0] < b[0] ? -1 : 1);
    return parts.concat(rest.map(r => r[1])).join('');
  }

  function update() {
    const nm = nameOf(); S.name = nm.name; S.rev = nm.ch.rev;
    prim.set(nm.name);
    ro.set('mf', formula()); ro.set('ser', L(G[S.g].ser)); ro.set('fg', L(G[S.g].fg));
    let ty = null;
    if (S.g === 'ane') ty = T.sat; else if (S.g === 'ene' || S.g === 'yne') ty = T.unsat;
    else if (S.g === 'ol' || S.g === 'hal') { const c = (S.pos > 1 ? 1 : 0) + (S.pos < S.n ? 1 : 0) + (S.me === S.pos ? 1 : 0); ty = c <= 1 ? T.p1 : c === 2 ? T.p2 : T.p3; }
    rowEls[3].style.display = ty ? '' : 'none'; if (ty) ro.set('ty', L(ty));
    const stem = STEM[MLX.af ? 'af' : 'en'][S.n - 1];
    let cap = L(T.capStem).replace('{n}', S.n).replace('{s}', stem) + ' ';
    cap += nm.ch.rev ? L(T.capR).replace('{what}', L(nm.ch.why === 'prin' ? T.wPrin : nm.ch.why === 'bond' ? T.wBond : T.wSub)) : (S.n > 1 ? L(T.capL) : '');
    ui.setCaption(cap.trim());
    ui.cv.el.setAttribute('aria-label', L(T.aria) + ': ' + nm.name + ', ' + formula() + '. ' + ui.caption.textContent);
    ui.cv.draw();
  }
  MLX.onTheme(() => ui.cv.draw());

  let c, ctx;
  const COL = { O: '#e5484d', F: '#30a46c', Cl: '#30a46c', Br: '#c2410c', I: '#8b5cf6' };
  function atom(x, y, s, size) {
    const col = s === 'C' ? c.ink : s === 'H' ? c.text2 : COL[s] || c.ink;
    text(ctx, s, x, y + size * 0.36, { size, weight: s === 'H' ? 600 : 800, align: 'center', color: col });
  }
  function bond(x1, y1, x2, y2, order, r) {
    const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, px = -uy, py = ux;
    const a = [x1 + ux * r, y1 + uy * r], b = [x2 - ux * r, y2 - uy * r], gap = 4;
    ctx.strokeStyle = c.lineHard; ctx.lineWidth = 2;
    const offs = order === 1 ? [0] : order === 2 ? [-gap / 2, gap / 2] : [-gap, 0, gap];
    offs.forEach(o => { ctx.beginPath(); ctx.moveTo(a[0] + px * o, a[1] + py * o); ctx.lineTo(b[0] + px * o, b[1] + py * o); ctx.stroke(); });
  }
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    const n = S.n, leftX = S.g === 'oic' && S.pos === 1 ? 2 : 1;
    const span = (n - 1) + leftX + 1;   // in bond lengths
    const b = Math.max(26, Math.min(58, (W - 40) / span)), size = b < 36 ? 13 : 16, r = size * 0.62;
    const up = S.g === 'ol' ? 2 : 1, down = S.me ? 2.3 : 1;
    const yc = Math.round((H - 26) / 2 + (up - down) * b / 2) + 4;
    const x0 = W / 2 - (span * b) / 2 + leftX * b, X = (i) => x0 + (i - 1) * b;
    // highlight the functional group
    ctx.fillStyle = c.light ? 'rgba(53,166,240,0.14)' : 'rgba(53,166,240,0.18)';
    const hl = (x, y, w, h) => { MLX.roundRect(ctx, x, y, w, h, 10); ctx.fill(); };
    const p = S.pos, xp = X(p);
    if (S.g === 'ene' || S.g === 'yne') hl(xp - r - 4, yc - r - 4, b + 2 * r + 8, 2 * r + 8);
    else if (S.g === 'ol') hl(xp - r - 4, yc - 2 * b - r - 4, 2 * r + 8, 2 * b + 2 * r + 8);
    else if (S.g === 'hal' || S.g === 'one' || S.g === 'al') hl(xp - r - 4, yc - b - r - 4, 2 * r + 8, b + 2 * r + 8);
    else if (S.g === 'oic') hl(xp - 2 * b - r - 4, yc - b - r - 4, 2 * b + 2 * r + 8, b + 2 * r + 8);
    // chain bonds
    for (let i = 1; i < n; i++) bond(X(i), yc, X(i + 1), yc, (S.g === 'ene' || S.g === 'yne') && S.pos === i ? bondAt() : 1, r);
    for (let i = 1; i <= n; i++) {
      const x = X(i), free = ['up', 'down'];
      if (i === 1) free.push('left'); if (i === n) free.push('right');
      const take = (d) => { const k = free.indexOf(d); if (k >= 0) free.splice(k, 1); };
      const at = (d, k) => d === 'up' ? [x, yc - b * k] : d === 'down' ? [x, yc + b * k] : d === 'left' ? [x - b * k, yc] : [x + b * k, yc];
      if (S.pos === i) {
        if (S.g === 'ol') { const [ox, oy] = at('up', 1); bond(x, yc, ox, oy, 1, r); atom(ox, oy, 'O', size); bond(ox, oy, x, yc - 2 * b, 1, r); atom(x, yc - 2 * b, 'H', size); take('up'); }
        if (S.g === 'hal') { const [ox, oy] = at('up', 1); bond(x, yc, ox, oy, 1, r); atom(ox, oy, S.hal, size); take('up'); }
        if (S.g === 'one' || S.g === 'al' || S.g === 'oic') { const [ox, oy] = at('up', 1); bond(x, yc, ox, oy, 2, r); atom(ox, oy, 'O', size); take('up'); }
        if (S.g === 'oic') { const [ox, oy] = at('left', 1); bond(x, yc, ox, oy, 1, r); atom(ox, oy, 'O', size); bond(ox, oy, x - 2 * b, yc, 1, r); atom(x - 2 * b, yc, 'H', size); take('left'); }
      }
      if (S.me === i) {
        // the branch sits lower so its H atoms stay clear of the neighbours' H atoms
        const mx = x, my = yc + 1.5 * b; bond(x, yc, mx, my, 1, r); atom(mx, my, 'C', size); take('down');
        [[mx - 0.8 * b, my], [mx + 0.8 * b, my], [mx, my + 0.8 * b]].forEach(([hx, hy]) => { bond(mx, my, hx, hy, 1, r); atom(hx, hy, 'H', size); });
      }
      let h = 4 - used(i);
      const triple = S.g === 'yne' && (S.pos === i || S.pos === i - 1);
      const order = triple ? ['left', 'right', 'up', 'down'] : ['up', 'down', 'left', 'right'];
      order.filter(d => free.includes(d)).forEach(d => { if (h <= 0) return; const [hx, hy] = at(d, 1); bond(x, yc, hx, hy, 1, r); atom(hx, hy, 'H', size); h--; });
      atom(x, yc, 'C', size);
      // IUPAC carbon numbers
      text(ctx, String(S.rev ? n + 1 - i : i), x, H - 10, { size: 11, weight: 700, mono: true, align: 'center', color: c.accent });
    }
    text(ctx, L(T.num) + (S.rev ? ' ←' : ' →'), 10, H - 10, { size: 10, color: c.text3 });
  }

  window.OrganicName = { S, update, nameOf, formula, set(o) { Object.assign(S, o); if (o.n) slN.set(S.n); if (o.g) segG.set(S.g); fix(); build(); update(); } };
  build(); update();
});
