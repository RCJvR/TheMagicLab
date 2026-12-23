/* Gr12 Newton's law of universal gravitation.
 *  Two masses: F = G·m₁·m₂ / r², G = 6,67 × 10⁻¹¹ N·m²·kg⁻². Always attractive, equal and opposite on the two masses.
 *    The learner fixes a set-up as "the start" and sees by what factor F changes afterwards.
 *  Planet: g = G·M / r² with r = R + h, w = m·g. Mass stays the same; weight falls as 1/r².
 *    Earth 5,98 × 10²⁴ kg, 6,38 × 10⁶ m; Moon 7,35 × 10²², 1,74 × 10⁶; Mars 6,42 × 10²³, 3,39 × 10⁶;
 *    Jupiter 1,90 × 10²⁷, 6,99 × 10⁷.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root'); if (!root) return;
  const { L, num, text } = MLX, G = 6.67e-11;
  const P = { earth: [5.98e24, 6.38e6, '#3b82f6'], moon: [7.35e22, 1.74e6, '#9ca3af'], mars: [6.42e23, 3.39e6, '#d9643a'], jup: [1.9e27, 6.99e7, '#d6a26a'] };
  const T = {
    aria: { en: 'Gravitational force', af: 'Gravitasiekrag' }, view: { en: 'View', af: 'Aansig' }, two: { en: 'Two masses', af: 'Twee massas' }, pl: { en: 'On a planet', af: 'Op ’n planeet' },
    r: { en: 'Distance between centres r', af: 'Afstand tussen middelpunte r' }, F: { en: 'Force on each mass', af: 'Krag op elke massa' },
    fac: { en: 'Compared with the start', af: 'Vergeleke met die begin' }, fix: { en: 'Use this as the start', af: 'Gebruik dit as die begin' }, start: { en: 'Start', af: 'Begin' },
    planet: { en: 'Planet or moon', af: 'Planeet of maan' }, earth: { en: 'Earth', af: 'Aarde' }, moon: { en: 'Moon', af: 'Maan' }, mars: { en: 'Mars', af: 'Mars' }, jup: { en: 'Jupiter', af: 'Jupiter' },
    ht: { en: 'Height above the surface h', af: 'Hoogte bo die oppervlak h' }, m: { en: 'Mass of the object', af: 'Massa van die voorwerp' }, g: { en: 'Gravitational acceleration', af: 'Gravitasieversnelling' },
    mass: { en: 'Mass', af: 'Massa' }, w: { en: 'Weight', af: 'Gewig' }, rr: { en: 'r from the centre', af: 'r vanaf die middelpunt' }, surf: { en: 'g at the surface', af: 'g by die oppervlak' },
    ax: { en: 'distance from the centre (in R)', af: 'afstand vanaf die middelpunt (in R)' }, ay: { en: 'g (m·s⁻²)', af: 'g (m·s⁻²)' },
    c2: { en: 'The two forces are always equal and opposite, even when the masses differ. F is directly proportional to m₁m₂ and inversely proportional to r².', af: 'Die twee kragte is altyd ewe groot en teenoorgesteld, selfs al verskil die massas. F is direk eweredig aan m₁m₂ en omgekeerd eweredig aan r².' },
    cS: { en: 'At the surface r = R. Move the object up and watch g and the weight fall while the mass stays the same.', af: 'By die oppervlak is r = R. Skuif die voorwerp op en kyk hoe g en die gewig afneem terwyl die massa dieselfde bly.' },
  };
  const S = { view: 'two', m1: 1000, m2: 1000, r: 2, ref: { m1: 1000, m2: 1000, r: 2 }, p: 'earth', h: 0, m: 60 };
  const F = (o) => G * o.m1 * o.m2 / (o.r * o.r);
  const sci = (v, d) => { const e = Math.floor(Math.log10(v)); const sup = [...String(e)].map(ch => ch === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[ch]).join(''); return num(v / 10 ** e, d) + ' × 10' + sup; };
  const gAt = () => { const [M, R] = P[S.p]; return G * M / (R * (1 + S.h)) ** 2; };
  const ui = MLX.layout(root, { height: w => w < 640 ? 300 : 380, ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const box = MLX.h('div', { style: 'display:contents' });
  const c0 = MLX.card(ui.side); const segV = MLX.seg(c0, { label: T.view, options: [['two', T.two], ['pl', T.pl]], value: S.view, onChange: v => { S.view = v; build(); update(); } });
  ui.side.appendChild(box); let prim, ro;
  const kg = v => MLX.big(v) + ' kg';
  function build() {
    box.innerHTML = '';
    if (S.view === 'two') {
      prim = MLX.primary(box, { label: T.F, unit: 'N' }); ro = MLX.readout(prim.el, [['f', T.fac], ['s', T.start]]);
      const c = MLX.card(box);
      MLX.slider(c, { label: 'm₁', min: 1000, max: 4000, step: 500, value: S.m1, fmt: kg, onInput: v => { S.m1 = v; update(); } });
      MLX.slider(c, { label: 'm₂', min: 1000, max: 4000, step: 500, value: S.m2, fmt: kg, onInput: v => { S.m2 = v; update(); } });
      MLX.slider(c, { label: T.r, min: 1, max: 6, step: 0.5, value: S.r, fmt: v => num(v, 1) + ' m', onInput: v => { S.r = v; update(); } });
      MLX.button(c, T.fix, () => { S.ref = { m1: S.m1, m2: S.m2, r: S.r }; update(); }, 'primary');
    } else {
      prim = MLX.primary(box, { label: T.g, unit: 'm·s⁻²' }); ro = MLX.readout(prim.el, [['s', T.surf], ['r', T.rr], ['m', T.mass], ['w', T.w]]);
      const c = MLX.card(box);
      MLX.seg(c, { label: T.planet, options: Object.keys(P).map(k => [k, T[k]]), value: S.p, onChange: v => { S.p = v; update(); } });
      MLX.slider(c, { label: T.ht, min: 0, max: 4, step: 0.5, value: S.h, fmt: v => num(v, 1) + ' R', onInput: v => { S.h = v; update(); } });
      MLX.slider(c, { label: T.m, min: 10, max: 100, step: 5, value: S.m, fmt: kg, onInput: v => { S.m = v; update(); } });
    }
  }
  function factor(x) { if (Math.abs(x - 1) < 1e-9) return '× 1'; const inv = 1 / x; return x < 1 && Math.abs(inv - Math.round(inv)) < 1e-6 ? '÷ ' + Math.round(inv) : '× ' + num(x, Math.abs(x - Math.round(x)) < 1e-6 ? 0 : 2); }
  function update() {
    if (S.view === 'two') {
      prim.set(sci(F(S), 2)); const f = F(S) / F(S.ref); ro.set('f', factor(f)); ro.set('s', num(S.ref.m1 / 1000, 1) + ' t, ' + num(S.ref.m2 / 1000, 1) + ' t, ' + num(S.ref.r, 1) + ' m');
      const mf = S.m1 * S.m2 / (S.ref.m1 * S.ref.m2), rf = S.r / S.ref.r;
      ui.setCaption(Math.abs(f - 1) < 1e-9 && mf === 1 ? T.c2 : MLX.af
        ? 'm₁m₂ is ' + factor(mf) + ' en r is ' + factor(rf) + ', dus is F ' + factor(mf) + ' en dan ' + factor(1 / (rf * rf)) + ' (r word gekwadreer): in totaal ' + factor(f) + '.'
        : 'm₁m₂ is ' + factor(mf) + ' and r is ' + factor(rf) + ', so F is ' + factor(mf) + ' and then ' + factor(1 / (rf * rf)) + ' (r is squared): ' + factor(f) + ' overall.');
    } else {
      const g = gAt(), g0 = g * (1 + S.h) ** 2, k = 1 + S.h;
      prim.set(num(g, 2)); ro.set('s', num(g0, 2)); ro.set('r', num(k, 1) + ' R'); ro.set('m', S.m + ' kg'); ro.set('w', num(S.m * g, 0) + ' N');
      ui.setCaption(S.h === 0 ? T.cS : MLX.af ? 'r = R + h = ' + num(k, 1) + ' R, dus g = g(oppervlak) ÷ ' + num(k, 1) + '² = ' + num(g0, 2) + ' ÷ ' + num(k * k, 2) + '. Die massa is steeds ' + S.m + ' kg.'
        : 'r = R + h = ' + num(k, 1) + ' R, so g = g(surface) ÷ ' + num(k, 1) + '² = ' + num(g0, 2) + ' ÷ ' + num(k * k, 2) + '. The mass is still ' + S.m + ' kg.');
    }
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + prim.el.innerText.replace(/\n+/g, ', ')); ui.cv.draw();
  }
  MLX.onTheme(() => ui.cv.draw());
  function arrow(x, x1, y1, x2, y2, col, w) {
    const a = Math.atan2(y2 - y1, x2 - x1), hd = 6 + w; x.strokeStyle = x.fillStyle = col; x.lineWidth = w;
    x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2 - hd * Math.cos(a), y2 - hd * Math.sin(a)); x.stroke();
    x.beginPath(); x.moveTo(x2, y2); x.lineTo(x2 - hd * 1.5 * Math.cos(a - 0.45), y2 - hd * 1.5 * Math.sin(a - 0.45)); x.lineTo(x2 - hd * 1.5 * Math.cos(a + 0.45), y2 - hd * 1.5 * Math.sin(a + 0.45)); x.fill();
  }
  function draw(x, W, H) {
    const c = MLX.colors(); x.fillStyle = c.stage; x.fillRect(0, 0, W, H);
    if (S.view === 'two') {
      const sc = (W - 130) / 6, cy = H * 0.42, d = S.r * sc, xa = W / 2 - d / 2, xb = W / 2 + d / 2, rad = m => Math.min(sc * 0.45, 46) * Math.cbrt(m / 4000);
      const len = Math.min(150, Math.max(28, 52 * Math.sqrt(F(S) / 1.6675e-5)));
      [[xa, S.m1, '#5b86c9'], [xb, S.m2, '#c9793a']].forEach(([q, m, col]) => { MLX.art.ball(x, q, cy, rad(m), col); x.fillStyle = 'rgba(255,255,255,.75)'; x.beginPath(); x.ellipse(q - rad(m) * 0.4, cy - rad(m) * 0.45, rad(m) * 0.2, rad(m) * 0.11, -0.7, 0, 7); x.fill(); });
      // force arrows drawn below each mass, both the same length and pointing at each other
      const y = cy + 58, l = len;
      x.strokeStyle = c.line; x.lineWidth = 1; [xa, xb].forEach(q => { x.beginPath(); x.moveTo(q, cy); x.lineTo(q, y + 52); x.stroke(); });
      arrow(x, xa, y - 7, xa + l, y - 7, c.accent, 4); arrow(x, xb, y + 13, xb - l, y + 13, c.accent, 4);
      text(x, 'F', xa - 14, y - 2, { size: 14, weight: 800, color: c.accent }); text(x, 'F', xb + 7, y + 18, { size: 14, weight: 800, color: c.accent });
      arrow(x, W / 2, y + 46, xa, y + 46, c.text2, 1.5); arrow(x, W / 2, y + 46, xb, y + 46, c.text2, 1.5);
      text(x, 'r = ' + num(S.r, 1) + ' m', W / 2, y + 66, { size: 14, mono: true, align: 'center', color: c.text });
      text(x, 'm₁', xa, cy - 56, { size: 15, weight: 800, align: 'center', color: c.ink }); text(x, 'm₂', xb, cy - 56, { size: 15, weight: 800, align: 'center', color: c.ink });
    } else {
      const small = W < 560, pw = small ? W : W * 0.46, R = small ? 24 : 30, by = small ? 48 : H - 60, bx = small ? 40 : pw * 0.4;
      const px = small ? bx + R * (1 + S.h) : bx, py = small ? by : by - R * (1 + S.h);
      if (!c.light) { x.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 40; i++) x.fillRect((i * 137.5) % pw, (i * 89.3) % (small ? 88 : H), i % 5 ? 1 : 1.8, i % 5 ? 1 : 1.8); } MLX.art.planet(x, bx, by, R, S.p);
      x.setLineDash([4, 4]); x.strokeStyle = c.text3; x.lineWidth = 1.2; x.beginPath(); x.moveTo(bx, by); x.lineTo(px, py); x.stroke(); x.setLineDash([]);
      MLX.art.crate(x, px, py + 7, 14, 14);
      const wl = Math.max(9, 46 * Math.sqrt(gAt() / 9.8)); // arrow length ∝ √w so small weights stay visible
      if (small) { arrow(x, px, py + 14, px - Math.min(wl, 60), py + 14, c.accent, 3); text(x, 'w', px + 8, py + 18, { size: 14, weight: 800, color: c.accent }); }
      else { arrow(x, px + 16, py, px + 16, py + Math.min(wl, 80), c.accent, 3); text(x, 'w = ' + num(S.m * gAt(), 0) + ' N', px + 26, py + 5, { size: 13, weight: 700, color: c.accent }); }
      text(x, L(T[S.p]), small ? W - 12 : bx, small ? 18 : by + R + 20, { size: 13, weight: 700, align: small ? 'right' : 'center', color: c.ink });
      const g0 = gAt() * (1 + S.h) ** 2, ax = MLX.axes(x, { x0: small ? 0 : pw, y0: small ? 92 : 10, w: small ? W : W - pw, h: small ? H - 92 : H - 20, xMin: 0, xMax: 5, yMin: 0, yMax: g0 * 1.1, xTicks: 5, xTitle: L(T.ax), yTitle: L(T.ay) });
      x.strokeStyle = c.accent; x.lineWidth = 2.5; x.beginPath(); for (let k = 1; k <= 5.001; k += 0.05) x.lineTo(ax.X(k), ax.Y(g0 / k / k)); x.stroke();
      x.fillStyle = c.ink; x.beginPath(); x.arc(ax.X(1 + S.h), ax.Y(gAt()), 5.5, 0, 7); x.fill();
    }
  }
  window.Gravitation = { S, F, gAt, factor, set(o) { Object.assign(S, o); if (o.view) segV.set(o.view); build(); update(); } };
  build(); update();
});
