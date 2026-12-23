/* Gr8 Visible light — five views in one module.
 *  Prism: a ray enters a 60° glass prism and is refracted at both faces (Snell's law, worked out as vectors).
 *    Each colour has its own refractive index, violet the highest, so violet bends most and red least.
 *    The indices used (red 1,50 … violet 1,60) spread the colours more than real glass does, so they can be seen.
 *  Mirror: a plane mirror. Angle of incidence = angle of reflection, both measured from the normal. A rough
 *    surface sends parallel rays off in different directions (diffuse reflection).
 *  Bending (refraction): light goes from air into water (1,33), glass (1,50) or diamond (2,42). It slows down to
 *    c / n and bends towards the normal: sin r = sin i / n.
 *  Colour: an object reflects the colours of light it has and absorbs the rest. Red, green and blue light only;
 *    white = all three; a black object absorbs all.
 *  Materials: transparent (clear glass) lets almost all light through, translucent (frosted glass) lets some
 *    through and scatters it, opaque (wood) lets none through and casts a shadow.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, num, text } = MLX;
  const T = {
    aria: { en: 'Light simulator: a prism, a mirror, refraction, coloured light on objects, and light through materials', af: 'Ligsimulator: \'n prisma, \'n spieël, breking, gekleurde lig op voorwerpe, en lig deur materiale' },
    view: { en: 'View', af: 'Aansig' }, vPr: { en: 'Prism', af: 'Prisma' }, vMi: { en: 'Mirror', af: 'Spieël' }, vRe: { en: 'Bending', af: 'Breking' }, vCo: { en: 'Colour', af: 'Kleur' }, vMa: { en: 'Materials', af: 'Materiale' },
    inc: { en: 'Angle of incidence i', af: 'Invalshoek i' }, refl: { en: 'Angle of reflection r', af: 'Weerkaatsingshoek r' }, refr: { en: 'Angle of refraction r', af: 'Brekingshoek r' },
    beam: { en: 'Light going in', af: 'Lig wat ingaan' }, white: { en: 'White', af: 'Wit' }, red: { en: 'Red', af: 'Rooi' }, green: { en: 'Green', af: 'Groen' }, blue: { en: 'Blue', af: 'Blou' }, violet: { en: 'Violet', af: 'Violet' }, black: { en: 'Black', af: 'Swart' },
    devR: { en: 'Red bends by', af: 'Rooi buig met' }, devV: { en: 'Violet bends by', af: 'Violet buig met' }, spread: { en: 'Colours spread more than in real glass, so you can see them', af: 'Kleure sprei meer as in regte glas, sodat jy hulle kan sien' },
    surf: { en: 'Mirror surface', af: 'Spieëloppervlak' }, smooth: { en: 'Smooth', af: 'Glad' }, rough: { en: 'Rough', af: 'Grof' }, normal: { en: 'normal', af: 'normaal' }, mirror: { en: 'mirror', af: 'spieël' },
    kindR: { en: 'Kind of reflection', af: 'Soort weerkaatsing' }, regular: { en: 'regular (a clear image)', af: 'gereeld (\'n duidelike beeld)' }, diffuse: { en: 'diffuse (no image)', af: 'diffuus (geen beeld)' },
    mat: { en: 'Material', af: 'Materiaal' }, water: { en: 'Water', af: 'Water' }, glass: { en: 'Glass', af: 'Glas' }, diamond: { en: 'Diamond', af: 'Diamant' }, air: { en: 'air', af: 'lug' },
    nIdx: { en: 'Refractive index n', af: 'Brekingsindeks n' }, speed: { en: 'Speed of light in it', af: 'Spoed van lig daarin' },
    light: { en: 'Colour of the light', af: 'Kleur van die lig' }, obj: { en: 'Colour of the shirt (in white light)', af: 'Kleur van die hemp (in wit lig)' },
    seen: { en: 'Colour you see', af: 'Kleur wat jy sien' }, refl2: { en: 'Reflected', af: 'Weerkaats' }, abs: { en: 'Absorbed', af: 'Geabsorbeer' }, nothing: { en: 'nothing', af: 'niks' },
    lamp: { en: 'lamp', af: 'lamp' }, eye: { en: 'eye', af: 'oog' },
    matl: { en: 'Material in the way', af: 'Materiaal in die pad' }, tr: { en: 'Clear glass', af: 'Helder glas' }, tl: { en: 'Frosted glass', af: 'Matglas' }, op: { en: 'Wood', af: 'Hout' },
    through: { en: 'Light that gets through', af: 'Lig wat deurkom' }, kindM: { en: 'The material is', af: 'Die materiaal is' },
    trK: { en: 'transparent', af: 'deursigtig' }, tlK: { en: 'translucent', af: 'deurskynend' }, opK: { en: 'opaque', af: 'ondeursigtig' },
    torch: { en: 'torch', af: 'flits' }, screen: { en: 'screen', af: 'skerm' }, shadow: { en: 'shadow', af: 'skaduwee' },
    capPr: { en: 'White light is a mixture of colours. The prism bends each colour by a different amount, violet the most and red the least, so the colours spread out into a spectrum (dispersion).', af: 'Wit lig is \'n mengsel van kleure. Die prisma buig elke kleur met \'n ander hoeveelheid, violet die meeste en rooi die minste, dus sprei die kleure uit in \'n spektrum (dispersie).' },
    capPr1: { en: 'Light of one colour bends at the prism but does not split: it is already a single colour of the spectrum.', af: 'Lig van een kleur buig by die prisma maar verdeel nie: dit is reeds een kleur van die spektrum.' },
    capMi: { en: 'The angle of incidence equals the angle of reflection. Both are measured from the normal, the line at 90° to the mirror.', af: 'Die invalshoek is gelyk aan die weerkaatsingshoek. Albei word vanaf die normaal gemeet, die lyn op 90° met die spieël.' },
    capMiR: { en: 'A rough surface still obeys i = r at every tiny bump, but the bumps face different ways, so the rays scatter. You see the surface, not an image.', af: '\'n Growwe oppervlak gehoorsaam steeds i = r by elke klein bultjie, maar die bultjies wys in verskillende rigtings, dus versprei die strale. Jy sien die oppervlak, nie \'n beeld nie.' },
    capRe: { en: 'Light slows down when it goes into a denser material, so it bends towards the normal. The bigger n is, the more it slows down and bends.', af: 'Lig gaan stadiger wanneer dit \'n digter materiaal binnegaan, dus buig dit na die normaal toe. Hoe groter n, hoe meer gaan dit stadiger en buig dit.' },
    capRe0: { en: 'A ray along the normal (i = 0°) slows down but does not bend.', af: '\'n Straal langs die normaal (i = 0°) gaan stadiger maar buig nie.' },
    capCo: { en: 'An object reflects the colours of light that it has and absorbs all the others. If none of its colours are in the light, it looks black.', af: '\'n Voorwerp weerkaats die kleure lig wat dit het en absorbeer al die ander. As nie een van sy kleure in die lig is nie, lyk dit swart.' },
    capMa: { en: 'Transparent materials let light pass straight through; translucent materials let some through but scatter it; opaque materials let none through and cast a shadow.', af: 'Deursigtige materiale laat lig reguit deur; deurskynende materiale laat \'n bietjie deur maar versprei dit; ondeursigtige materiale laat niks deur nie en gooi \'n skaduwee.' },
  };
  // display colours and refractive indices, red → violet
  const SPEC = [['#ef4444', 1.500], ['#f97316', 1.514], ['#eab308', 1.528], ['#22c55e', 1.548], ['#3b82f6', 1.568], ['#6366f1', 1.584], ['#a855f7', 1.600]];
  const BEAM = { white: [0, 1, 2, 3, 4, 5, 6], red: [0], green: [3], violet: [6] };
  const MATN = { water: 1.33, glass: 1.5, diamond: 2.42 };
  const RGB = { white: [1, 1, 1], red: [1, 0, 0], green: [0, 1, 0], blue: [0, 0, 1], black: [0, 0, 0] };
  const RGBN = ['red', 'green', 'blue'];
  const S = { view: 'prism', beam: 'white', ip: 50, im: 40, rough: false, ir: 45, mat: 'glass', lc: 'white', oc: 'red', mt: 'tr' };

  const ui = MLX.layout(root, { height: (w) => w < 640 ? 420 : Math.max(360, Math.min(420, Math.round(w * 0.44))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.inc, unit: '°' });
  const ro = MLX.readout(prim.el, [['a', T.devR], ['b', T.devV]]);
  const cv = MLX.card(ui.side, T.view);
  MLX.seg(cv, { options: [['prism', T.vPr], ['mirror', T.vMi], ['bend', T.vRe], ['colour', T.vCo], ['mat', T.vMa]], value: 'prism', onChange: (v) => { S.view = v; show(); } });

  const cP = MLX.card(ui.side, null);
  MLX.seg(cP, { label: T.beam, options: [['white', T.white], ['red', T.red], ['green', T.green], ['violet', T.violet]], value: 'white', onChange: (v) => { S.beam = v; update(); } });
  MLX.slider(cP, { label: T.inc, min: 30, max: 70, step: 1, value: S.ip, fmt: (v) => v + '°', onInput: (v) => { S.ip = v; update(); } });
  const cM = MLX.card(ui.side, null);
  MLX.slider(cM, { label: T.inc, min: 0, max: 80, step: 1, value: S.im, fmt: (v) => v + '°', onInput: (v) => { S.im = v; update(); } });
  MLX.seg(cM, { label: T.surf, options: [['s', T.smooth], ['r', T.rough]], value: 's', onChange: (v) => { S.rough = v === 'r'; update(); } });
  const cR = MLX.card(ui.side, null);
  MLX.seg(cR, { label: T.mat, options: [['water', T.water], ['glass', T.glass], ['diamond', T.diamond]], value: 'glass', onChange: (v) => { S.mat = v; update(); } });
  MLX.slider(cR, { label: T.inc, min: 0, max: 80, step: 1, value: S.ir, fmt: (v) => v + '°', onInput: (v) => { S.ir = v; update(); } });
  const cC = MLX.card(ui.side, null);
  MLX.seg(cC, { label: T.light, options: [['white', T.white], ['red', T.red], ['green', T.green], ['blue', T.blue]], value: 'white', onChange: (v) => { S.lc = v; update(); } });
  MLX.seg(cC, { label: T.obj, options: [['white', T.white], ['red', T.red], ['green', T.green], ['blue', T.blue], ['black', T.black]], value: 'red', onChange: (v) => { S.oc = v; update(); } });
  const cA = MLX.card(ui.side, null);
  MLX.seg(cA, { label: T.matl, options: [['tr', T.tr], ['tl', T.tl], ['op', T.op]], value: 'tr', onChange: (v) => { S.mt = v; update(); } });

  function show() {
    cP.style.display = S.view === 'prism' ? '' : 'none'; cM.style.display = S.view === 'mirror' ? '' : 'none';
    cR.style.display = S.view === 'bend' ? '' : 'none'; cC.style.display = S.view === 'colour' ? '' : 'none'; cA.style.display = S.view === 'mat' ? '' : 'none';
    update();
  }

  // ---- vector optics ----
  const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI;
  const rot = (v, a) => ({ x: v.x * Math.cos(a) - v.y * Math.sin(a), y: v.x * Math.sin(a) + v.y * Math.cos(a) });
  const dot = (a, b) => a.x * b.x + a.y * b.y;
  // refract unit d through a surface whose unit normal nr points back towards the incoming side; eta = n1 / n2
  function refract(d, nr, eta) {
    const ci = -dot(nr, d), k = 1 - eta * eta * (1 - ci * ci);
    if (k < 0) return null;
    const f = eta * ci - Math.sqrt(k);
    return { x: eta * d.x + f * nr.x, y: eta * d.y + f * nr.y };
  }
  function hit(p, d, a, b) { // ray p + t d against segment a–b
    const ex = b.x - a.x, ey = b.y - a.y, den = d.x * ey - d.y * ex;
    if (Math.abs(den) < 1e-9) return null;
    const t = ((a.x - p.x) * ey - (a.y - p.y) * ex) / den, u = ((a.x - p.x) * d.y - (a.y - p.y) * d.x) / den;
    return t > 1e-6 && u >= 0 && u <= 1 ? { x: p.x + t * d.x, y: p.y + t * d.y, t } : null;
  }
  function prismGeom(W, H) {
    const s = Math.min(W * 0.36, H * 0.62), h = s * Math.sqrt(3) / 2, cx = W * 0.42, cy = H * 0.56;
    const A = { x: cx, y: cy - h * 2 / 3 }, B = { x: cx - s / 2, y: cy + h / 3 }, C = { x: cx + s / 2, y: cy + h / 3 };
    return { A, B, C, G: { x: cx, y: cy } };
  }
  function outN(a, b, G) { let n = { x: b.y - a.y, y: -(b.x - a.x) }; const m = Math.hypot(n.x, n.y); n = { x: n.x / m, y: n.y / m }; const mid = { x: (a.x + b.x) / 2 - G.x, y: (a.y + b.y) / 2 - G.y }; return dot(n, mid) < 0 ? { x: -n.x, y: -n.y } : n; }
  // trace one colour; returns points and the deviation in degrees (null if it is trapped)
  function tracePrism(g, n, iDeg) {
    const nl = outN(g.B, g.A, g.G), inw = { x: -nl.x, y: -nl.y };
    const d0 = rot(inw, -rad(iDeg));
    const P = { x: g.A.x + 0.58 * (g.B.x - g.A.x), y: g.A.y + 0.58 * (g.B.y - g.A.y) };
    const d1 = refract(d0, nl, 1 / n);
    const Q = hit(P, d1, g.A, g.C) || hit(P, d1, g.B, g.C);
    if (!Q) return { P, d0, Q: null };
    const onAC = !!hit(P, d1, g.A, g.C);
    const no = onAC ? outN(g.A, g.C, g.G) : outN(g.B, g.C, g.G);
    const d2 = refract(d1, { x: -no.x, y: -no.y }, n);
    const dev = d2 ? deg(Math.acos(Math.max(-1, Math.min(1, dot(d0, d2))))) : null;
    return { P, d0, Q, d2, dev };
  }
  function prismDev(n, iDeg) { return tracePrism(prismGeom(800, 400), n, iDeg).dev; }

  function update() {
    const head = prim.el.querySelector('.mlx-card-title'), unit = prim.el.querySelector('.mlx-primary-unit');
    const rows = prim.el.querySelectorAll('.mlx-row > span:first-child');
    const set = (h, u, v, r0, a, r1, b) => { head.textContent = L(h); unit.textContent = u; prim.set(v); rows[0].textContent = L(r0); rows[1].textContent = L(r1); ro.set('a', a); ro.set('b', b); };
    let cap, aria;
    if (S.view === 'prism') {
      const dr = prismDev(SPEC[0][1], S.ip), dv = prismDev(SPEC[6][1], S.ip);
      set(T.inc, '°', String(S.ip), T.devR, dr == null ? '—' : num(dr, 1) + '°', T.devV, dv == null ? '—' : num(dv, 1) + '°');
      cap = S.beam === 'white' ? T.capPr : T.capPr1; aria = L(T[S.beam]) + ', i = ' + S.ip + '°';
    } else if (S.view === 'mirror') {
      set(T.inc, '°', String(S.im), T.refl, S.im + '°', T.kindR, L(S.rough ? T.diffuse : T.regular));
      cap = S.rough ? T.capMiR : T.capMi; aria = 'i = r = ' + S.im + '°';
    } else if (S.view === 'bend') {
      const n = MATN[S.mat], r = deg(Math.asin(Math.sin(rad(S.ir)) / n));
      set(T.refr, '°', num(r, 1), T.nIdx, num(n, 2), T.speed, MLX.big(300000 / n) + ' km/s');
      cap = S.ir === 0 ? T.capRe0 : T.capRe; aria = L(T[S.mat]) + ', i = ' + S.ir + '°, r = ' + num(r, 1) + '°';
    } else if (S.view === 'colour') {
      const r = colourOut();
      set(T.seen, '', L(T[r.seen]) , T.refl2, r.refl.length ? r.refl.map(k => L(T[k]).toLowerCase()).join(', ') : L(T.nothing), T.abs, r.abs.length ? r.abs.map(k => L(T[k]).toLowerCase()).join(', ') : L(T.nothing));
      cap = T.capCo; aria = L(T[S.oc]) + ' / ' + L(T[S.lc]) + ': ' + L(T[r.seen]);
    } else {
      const pct = { tr: 90, tl: 45, op: 0 }[S.mt];
      set(T.through, '%', String(pct), T.kindM, L(T[S.mt + 'K']), T.mat, L(T[S.mt]));
      cap = T.capMa; aria = L(T[S.mt]) + ': ' + pct + '%';
    }
    ui.setCaption(cap);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + aria + '.');
    ui.cv.draw();
  }
  function colourOut() {
    const l = RGB[S.lc], o = RGB[S.oc], out = l.map((v, i) => v * o[i]);
    const refl = RGBN.filter((_, i) => out[i]), abs = RGBN.filter((_, i) => l[i] && !o[i]);
    const seen = refl.length === 3 ? 'white' : refl.length === 0 ? 'black' : refl[0]; // single colours only, since the light is white or one colour
    return { out, refl, abs, seen };
  }

  let c, ctx;
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    ({ prism: drawPrism, mirror: drawMirror, bend: drawBend, colour: drawColour, mat: drawMat })[S.view](W, H);
  }
  const ink = () => c.light ? '#16181d' : '#f2f5f9';
  const whiteRay = () => c.light ? '#6b7280' : '#f2f5f9';
  function ray(a, b, col, w) { ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
  function arrowMid(a, b, col) {
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, ang = Math.atan2(b.y - a.y, b.x - a.x);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(mx + 7 * Math.cos(ang), my + 7 * Math.sin(ang));
    ctx.lineTo(mx + 7 * Math.cos(ang + 2.5), my + 7 * Math.sin(ang + 2.5)); ctx.lineTo(mx + 7 * Math.cos(ang - 2.5), my + 7 * Math.sin(ang - 2.5)); ctx.closePath(); ctx.fill();
  }
  function dashed(a, b) { ctx.strokeStyle = c.text3; ctx.lineWidth = 1; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.setLineDash([]); }
  function arc(x, y, r, a0, a1, lab, col) {
    ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, r, Math.min(a0, a1), Math.max(a0, a1)); ctx.stroke();
    const am = (a0 + a1) / 2; text(ctx, lab, x + (r + 14) * Math.cos(am), y + (r + 14) * Math.sin(am) + 4, { size: 12, mono: true, align: 'center', color: col });
  }

  // ---- prism ----
  function drawPrism(W, H) {
    const g = prismGeom(W, H);
    ctx.fillStyle = c.light ? 'rgba(53,166,240,0.12)' : 'rgba(150,200,255,0.10)'; ctx.strokeStyle = c.glass; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(g.A.x, g.A.y); ctx.lineTo(g.B.x, g.B.y); ctx.lineTo(g.C.x, g.C.y); ctx.closePath(); ctx.fill(); ctx.stroke();
    const ids = BEAM[S.beam], far = Math.max(W, H) * 1.2;
    const t0 = tracePrism(g, SPEC[3][1], S.ip);
    const start = { x: t0.P.x - t0.d0.x * far, y: t0.P.y - t0.d0.y * far };
    const inCol = S.beam === 'white' ? whiteRay() : SPEC[ids[0]][0];
    ray(start, t0.P, inCol, 3); arrowMid({ x: t0.P.x - t0.d0.x * 120, y: t0.P.y - t0.d0.y * 120 }, t0.P, inCol);
    // normal at entry
    const nl = outN(g.B, g.A, g.G);
    dashed({ x: t0.P.x + nl.x * 50, y: t0.P.y + nl.y * 50 }, { x: t0.P.x - nl.x * 36, y: t0.P.y - nl.y * 36 });
    ctx.globalCompositeOperation = c.light ? 'source-over' : 'lighter';
    ids.forEach(i => {
      const t = tracePrism(g, SPEC[i][1], S.ip);
      if (!t.Q) return;
      ray(t.P, t.Q, SPEC[i][0], 1.6);
      if (t.d2) ray(t.Q, { x: t.Q.x + t.d2.x * far, y: t.Q.y + t.d2.y * far }, SPEC[i][0], 2.2);
    });
    ctx.globalCompositeOperation = 'source-over';
    if (S.beam === 'white') {
      const tr = tracePrism(g, SPEC[0][1], S.ip), tv = tracePrism(g, SPEC[6][1], S.ip);
      if (tr.d2 && tv.d2) {
        const L1 = Math.min(W - tr.Q.x - 60, 220);
        text(ctx, T.red, tr.Q.x + tr.d2.x * L1, tr.Q.y + tr.d2.y * L1 - 8, { within: W, size: 12, color: SPEC[0][0] });
        text(ctx, T.violet, tv.Q.x + tv.d2.x * L1 - 14, tv.Q.y + tv.d2.y * L1 + 18, { within: W, size: 12, color: SPEC[6][0] });
      }
      text(ctx, T.spread, W - 12, H - 10, { size: 12, align: 'right', color: c.text3 });
    }
  }

  // ---- mirror ----
  function drawMirror(W, H) {
    const my = H * 0.74, cx = W / 2, x0 = W * 0.12, x1 = W * 0.88, len = Math.min(H * 0.6, W * 0.42);
    ctx.fillStyle = c.lineHard; ctx.fillRect(x0, my, x1 - x0, 6);
    ctx.strokeStyle = c.text3; ctx.lineWidth = 1;
    for (let x = x0 + 4; x < x1; x += 10) { ctx.beginPath(); ctx.moveTo(x, my + 6); ctx.lineTo(x - 7, my + 14); ctx.stroke(); }
    if (S.rough) { ctx.strokeStyle = ink(); ctx.lineWidth = 2; ctx.beginPath(); for (let x = x0; x <= x1; x += 4) { const y = my - 3 * Math.abs(Math.sin(x * 0.21)) ; x === x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
    text(ctx, T.mirror, x1, my + 30, { size: 12, align: 'right', color: c.text3 });
    const a = rad(S.im), col = c.light ? '#c2410c' : '#f5a524', col2 = c.light ? '#1f8a3e' : '#4acf6b';
    const offs = [-42, 0, 42], tilts = [rad(22), 0, rad(-28)];
    offs.forEach((o, k) => {
      const hx = cx + o, h = { x: hx, y: my };
      const s = { x: hx - Math.sin(a) * len, y: my - Math.cos(a) * len };
      ray(s, h, col, k === 1 ? 2.5 : 1.6); arrowMid(s, h, col);
      const tilt = S.rough ? tilts[k] : 0, ang = -Math.PI / 2 + tilt; // local normal direction
      // reflect d about local normal
      const d = { x: Math.sin(a), y: Math.cos(a) }, n = { x: Math.cos(ang), y: Math.sin(ang) }, dd = dot(d, n);
      const r = { x: d.x - 2 * dd * n.x, y: d.y - 2 * dd * n.y };
      const e = { x: hx + r.x * len, y: my + r.y * len };
      ray(h, e, col2, k === 1 ? 2.5 : 1.6); arrowMid(h, e, col2);
      if (S.rough) dashed({ x: hx, y: my }, { x: hx + n.x * 40, y: my + n.y * 40 });
    });
    if (!S.rough) {
      dashed({ x: cx, y: my }, { x: cx, y: my - len - 10 });
      text(ctx, T.normal, cx, my - len - 16, { size: 12, align: 'center', color: c.text3 });
      if (S.im > 2) {
        arc(cx, my, 46, -Math.PI / 2 - a, -Math.PI / 2, 'i', col);
        arc(cx, my, 46, -Math.PI / 2, -Math.PI / 2 + a, 'r', col2);
      }
    }
  }

  // ---- refraction ----
  function drawBend(W, H) {
    const by = H * 0.48, cx = W / 2, n = MATN[S.mat], len = Math.min(H * 0.44, W * 0.4);
    ctx.fillStyle = S.mat === 'water' ? c.water : c.light ? 'rgba(100,140,200,0.14)' : 'rgba(150,200,255,0.10)';
    ctx.fillRect(0, by, W, H - by);
    ctx.strokeStyle = c.glass; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, by); ctx.lineTo(W, by); ctx.stroke();
    text(ctx, L(T.air) + ' (n = ' + num(1, 2) + ')', 14, 22, { size: 12, color: c.text3 });
    text(ctx, L(T[S.mat]).toLowerCase() + ' (n = ' + num(n, 2) + ')', 14, H - 12, { size: 12, color: c.text3 });
    dashed({ x: cx, y: by - len - 6 }, { x: cx, y: by + len + 6 });
    text(ctx, T.normal, cx + 6, by - len - 8, { size: 12, color: c.text3 });
    const i = rad(S.ir), r = Math.asin(Math.sin(i) / n), col = c.light ? '#c2410c' : '#f5a524';
    const s = { x: cx - Math.sin(i) * len, y: by - Math.cos(i) * len }, h = { x: cx, y: by };
    ray(s, h, col, 2.5); arrowMid(s, h, col);
    const e = { x: cx + Math.sin(r) * len, y: by + Math.cos(r) * len };
    ray(h, e, col, 2.5); arrowMid(h, e, col);
    // faint reflected ray, and the path it would take without bending
    ctx.globalAlpha = 0.3; ray(h, { x: cx + Math.sin(i) * len * 0.6, y: by - Math.cos(i) * len * 0.6 }, col, 1.5); ctx.globalAlpha = 1;
    ctx.setLineDash([3, 5]); ray(h, { x: cx + Math.sin(i) * len, y: by + Math.cos(i) * len }, c.text3, 1); ctx.setLineDash([]);
    if (S.ir > 2) {
      arc(cx, by, 52, -Math.PI / 2 - i, -Math.PI / 2, 'i = ' + S.ir + '°', col);
      arc(cx, by, 52, Math.PI / 2 - r, Math.PI / 2, 'r = ' + num(deg(r), 1) + '°', col);
    }
  }

  // ---- colour ----
  const RC = () => c.light ? { red: '#dc2626', green: '#16a34a', blue: '#2563eb', white: '#ffffff', black: '#111111' } : { red: '#ef4444', green: '#22c55e', blue: '#3b82f6', white: '#f2f5f9', black: '#0a0a0a' };
  function drawColour(W, H) {
    const col = RC(), r = colourOut();
    const lx = 60, ly = 70, ox = W * 0.56, oy = H * 0.6, ex = W - 60, ey = 80;
    // lamp
    ctx.fillStyle = c.lineHard; ctx.beginPath(); ctx.arc(lx, ly, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = S.lc === 'white' ? (c.light ? '#fde68a' : '#fff7d6') : col[S.lc]; ctx.beginPath(); ctx.arc(lx, ly, 11, 0, Math.PI * 2); ctx.fill();
    text(ctx, T.lamp, lx, ly + 36, { size: 12, align: 'center', color: c.text3 });
    // incoming rays: one per colour in the light
    const inc = RGBN.filter((_, i) => RGB[S.lc][i]);
    inc.forEach((k, j) => { const off = (j - (inc.length - 1) / 2) * 8; ray({ x: lx + 20, y: ly + off }, { x: ox - 40, y: oy - 30 + off }, col[k], 2); arrowMid({ x: lx + 20, y: ly + off }, { x: ox - 40, y: oy - 30 + off }, col[k]); });
    // shirt, in the colour it looks under this light
    const seenC = r.seen === 'black' ? col.black : r.seen === 'white' ? col.white : col[r.seen];
    shirt(ox, oy, Math.min(80, H * 0.22), seenC);
    // reflected rays to the eye
    r.refl.forEach((k, j) => { const off = (j - (r.refl.length - 1) / 2) * 8; ray({ x: ox + 30, y: oy - 50 + off }, { x: ex - 24, y: ey + off }, col[k], 2); arrowMid({ x: ox + 30, y: oy - 50 + off }, { x: ex - 24, y: ey + off }, col[k]); });
    // absorbed: little crosses
    r.abs.forEach((k, j) => text(ctx, '×', ox - 30 + j * 16, oy + Math.min(80, H * 0.22) + 22, { size: 16, weight: 700, align: 'center', color: col[k] }));
    if (r.abs.length) text(ctx, T.abs, ox - 30 + r.abs.length * 16, oy + Math.min(80, H * 0.22) + 20, { size: 12, color: c.text3 });
    eye(ex, ey);
    text(ctx, T.eye, ex, ey + 30, { size: 12, align: 'center', color: c.text3 });
  }
  function shirt(x, y, s, fill) {
    ctx.fillStyle = fill; ctx.strokeStyle = c.lineHard; ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x - s * 0.35, y - s * 0.6); ctx.lineTo(x - s * 0.8, y - s * 0.35); ctx.lineTo(x - s * 0.62, y - s * 0.05); ctx.lineTo(x - s * 0.45, y - s * 0.15);
    ctx.lineTo(x - s * 0.45, y + s * 0.7); ctx.lineTo(x + s * 0.45, y + s * 0.7); ctx.lineTo(x + s * 0.45, y - s * 0.15); ctx.lineTo(x + s * 0.62, y - s * 0.05);
    ctx.lineTo(x + s * 0.8, y - s * 0.35); ctx.lineTo(x + s * 0.35, y - s * 0.6); ctx.quadraticCurveTo(x, y - s * 0.38, x - s * 0.35, y - s * 0.6);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  function eye(x, y) {
    ctx.strokeStyle = ink(); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 20, y); ctx.quadraticCurveTo(x, y - 16, x + 20, y); ctx.quadraticCurveTo(x, y + 16, x - 20, y); ctx.stroke();
    ctx.fillStyle = ink(); ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
  }

  // ---- materials ----
  function drawMat(W, H) {
    const tx = 50, ty = H / 2, bx = W * 0.45, sx = W - 50, bw = 26, bh = H * 0.5;
    const beam = c.light ? 'rgba(234,179,8,' : 'rgba(255,230,140,';
    ctx.fillStyle = c.lineHard; MLX.roundRect(ctx, tx - 30, ty - 12, 40, 24, 4); ctx.fill();
    text(ctx, T.torch, tx - 10, ty + 34, { size: 12, align: 'center', color: c.text3 });
    // beam to the material
    ctx.fillStyle = beam + '0.45)'; ctx.beginPath(); ctx.moveTo(tx + 10, ty - 10); ctx.lineTo(bx, ty - bh * 0.32); ctx.lineTo(bx, ty + bh * 0.32); ctx.lineTo(tx + 10, ty + 10); ctx.closePath(); ctx.fill();
    // past the material
    const spreadTo = (k) => ty + k * bh * 0.32 * (sx - tx) / (bx - tx);
    if (S.mt === 'tr') { ctx.fillStyle = beam + '0.40)'; ctx.beginPath(); ctx.moveTo(bx + bw, ty - bh * 0.32); ctx.lineTo(sx, spreadTo(-1)); ctx.lineTo(sx, spreadTo(1)); ctx.lineTo(bx + bw, ty + bh * 0.32); ctx.closePath(); ctx.fill(); }
    else if (S.mt === 'tl') {
      ctx.fillStyle = beam + '0.16)'; ctx.beginPath(); ctx.moveTo(bx + bw, ty - bh * 0.32); ctx.lineTo(sx, ty - H * 0.42); ctx.lineTo(sx, ty + H * 0.42); ctx.lineTo(bx + bw, ty + bh * 0.32); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = beam + '0.7)'; ctx.lineWidth = 1.2;
      for (let k = 0; k < 9; k++) { const y = ty - bh * 0.28 + k * bh * 0.07, a = (k - 4) * 0.14; ctx.beginPath(); ctx.moveTo(bx + bw, y); ctx.lineTo(bx + bw + 60 * Math.cos(a), y + 60 * Math.sin(a)); ctx.stroke(); }
    }
    // material block
    const fill = S.mt === 'tr' ? (c.light ? 'rgba(53,166,240,0.18)' : 'rgba(150,200,255,0.16)') : S.mt === 'tl' ? (c.light ? 'rgba(200,210,220,0.85)' : 'rgba(200,210,225,0.55)') : (c.light ? '#a0703c' : '#8a5a2b');
    ctx.fillStyle = fill; ctx.strokeStyle = c.glass; ctx.lineWidth = 1.5; ctx.fillRect(bx, ty - bh / 2, bw, bh); ctx.strokeRect(bx, ty - bh / 2, bw, bh);
    text(ctx, T[S.mt], bx + bw / 2, ty - bh / 2 - 10, { size: 12, align: 'center', color: c.text2 });
    // screen
    ctx.fillStyle = c.light ? '#e5e7eb' : '#2a2f37'; ctx.fillRect(sx, 30, 10, H - 60);
    text(ctx, T.screen, sx + 5, H - 12, { size: 12, align: 'center', color: c.text3 });
    if (S.mt === 'op') { ctx.fillStyle = c.light ? 'rgba(0,0,0,0.55)' : 'rgba(0,0,0,0.75)'; ctx.fillRect(sx, spreadTo(-0.5) - 6, 10, spreadTo(0.5) - spreadTo(-0.5) + 12); text(ctx, T.shadow, sx - 8, ty + 4, { size: 12, align: 'right', color: c.text2 }); }
    else { ctx.fillStyle = beam + (S.mt === 'tr' ? '0.95)' : '0.45)'); const a = S.mt === 'tr' ? spreadTo(-1) : ty - H * 0.42, b = S.mt === 'tr' ? spreadTo(1) : ty + H * 0.42; ctx.fillRect(sx, Math.max(30, a), 10, Math.min(H - 30, b) - Math.max(30, a)); }
  }

  show();
  window.LightLab = { set: (o) => { Object.assign(S, o); show(); }, prismDev, colourOut, state: S };
});
