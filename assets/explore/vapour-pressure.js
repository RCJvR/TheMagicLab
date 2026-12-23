/* Gr12 Vapour pressure curves and boiling point for organic compounds.
 *  Antoine equation: log₁₀(p/mmHg) = A − B/(C + T/°C), published constants; propanal from its boiling point (48 °C) and heat of
 *  vaporisation (28,3 kJ·mol⁻¹). A liquid boils where its vapour pressure equals the external pressure.
 *  Three comparisons from the lesson: chain length, branching, functional group (molar mass 58–60 g·mol⁻¹).
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root'); if (!root) return;
  const { L, num, text } = MLX;
  const ant = (A, B, C) => t => 10 ** (A - B / (C + t)) * 0.133322;
  const D = {
    mt: [{ en: 'methanol', af: 'metanol' }, 32, ant(7.8975, 1474.08, 229.13)], et: [{ en: 'ethanol', af: 'etanol' }, 46, ant(8.1122, 1592.864, 226.184)], pr: [{ en: 'propan-1-ol', af: 'propan-1-ol' }, 60, ant(7.74416, 1437.686, 198.463)], bu: [{ en: 'butan-1-ol', af: 'butan-1-ol' }, 74, ant(7.4768, 1362.39, 178.77)],
    pe: [{ en: 'pentane', af: 'pentaan' }, 72, ant(6.87632, 1075.78, 233.205)], mb: [{ en: '2-methylbutane', af: '2-metielbutaan' }, 72, ant(6.83315, 1040.73, 235.445)], dp: [{ en: '2,2-dimethylpropane', af: '2,2-dimetielpropaan' }, 72, ant(6.60427, 883.42, 227.782)],
    bt: [{ en: 'butane', af: 'butaan' }, 58, ant(6.80896, 935.86, 238.73)], pl: [{ en: 'propanal', af: 'propanaal' }, 58, t => 101.325 * Math.exp(28300 / 8.314 * (1 / 321.15 - 1 / (t + 273.15)))], ac: [{ en: 'ethanoic acid', af: 'etanoësuur' }, 60, ant(7.38782, 1533.313, 222.309)],
  };
  const T = {
    aria: { en: 'Vapour pressure curves', af: 'Dampdrukkurwes' }, g: { en: 'Compare', af: 'Vergelyk' }, chain: { en: 'Chain length', af: 'Kettinglengte' }, br: { en: 'Branching', af: 'Vertakking' }, fg: { en: 'Functional group', af: 'Funksionele groep' }, t: { en: 'Temperature', af: 'Temperatuur' }, pe: { en: 'External pressure', af: 'Eksterne druk' }, sea: { en: 'sea level', af: 'seevlak' }, jhb: { en: 'Johannesburg', af: 'Johannesburg' },
    ax: { en: 'temperature (°C)', af: 'temperatuur (°C)' }, ay: { en: 'vapour pressure (kPa)', af: 'dampdruk (kPa)' }, low: { en: 'Highest boiling point', af: 'Hoogste kookpunt' }, bp: { en: 'boiling point', af: 'kookpunt' }, vol: { en: 'Most volatile', af: 'Vlugtigste' }, at: { en: 'Vapour pressure and phase', af: 'Dampdruk en fase' }, gas: { en: 'gas', af: 'gas' }, liq: { en: 'liquid', af: 'vloeistof' },
    c1: { en: 'All alcohols, all with hydrogen bonds. A longer chain has stronger London forces, so more energy is needed: higher boiling point, lower vapour pressure.', af: 'Almal alkohole, almal met waterstofbindings. ’n Langer ketting het sterker Londonkragte, dus is meer energie nodig: hoër kookpunt, laer dampdruk.' },
    c2: { en: 'Chain isomers, C₅H₁₂, same molar mass. More branches make a compact molecule with less contact area: weaker London forces, lower boiling point, higher vapour pressure.', af: 'Kettingisomere, C₅H₁₂, dieselfde molêre massa. Meer vertakkings maak ’n kompakte molekuul met minder kontakoppervlak: swakker Londonkragte, laer kookpunt, hoër dampdruk.' },
    c3: { en: 'Similar molar mass (58 to 60 g·mol⁻¹), so the London forces are about the same. The functional group decides: London only, then dipole–dipole, then hydrogen bonds, then hydrogen bonds at two sites.', af: 'Soortgelyke molêre massa (58 tot 60 g·mol⁻¹), dus is die Londonkragte omtrent dieselfde. Die funksionele groep bepaal: net London, dan dipool–dipool, dan waterstofbindings, dan waterstofbindings by twee plekke.' },
  };
  const G = { chain: ['mt', 'et', 'pr', 'bu'], br: ['dp', 'mb', 'pe'], fg: ['bt', 'pl', 'pr', 'ac'] };
  const S = { g: 'fg', t: 25, pe: 101 };
  const bp = (k, p) => { let a = -90, b = 200; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; D[k][2](m) < p ? a = m : b = m; } return (a + b) / 2; };
  const cols = () => MLX.colors().light ? ['#2563eb', '#15803d', '#b45309', '#be185d'] : ['#7cb8ff', '#4acf6b', '#f5b23d', '#f48fb1'];
  const ui = MLX.layout(root, { height: w => w < 640 ? 330 : 420, ariaLabel: T.aria, draw }); ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.low, unit: '°C' }), info = MLX.readout(prim.el, [['h', { en: 'Compound', af: 'Verbinding' }], ['v', T.vol]]);
  const c = MLX.card(ui.side); const sg = MLX.seg(c, { label: T.g, options: [['chain', T.chain], ['br', T.br], ['fg', T.fg]], value: S.g, onChange: v => { S.g = v; build(); update(); } });
  const sT = MLX.slider(c, { label: T.t, min: -20, max: 130, step: 1, value: S.t, fmt: v => num(v) + ' °C', onInput: v => { S.t = v; update(); } }), sP = MLX.slider(c, { label: T.pe, min: 60, max: 110, step: 1, value: S.pe, fmt: v => v + ' kPa', onInput: v => { S.pe = v; update(); } });
  const b = MLX.h('div', { class: 'mlx-btns' }); c.appendChild(b); MLX.button(b, L(T.sea) + ', 101 kPa', () => { sP.set(S.pe = 101); update(); }); MLX.button(b, L(T.jhb) + ', 83 kPa', () => { sP.set(S.pe = 83); update(); });
  const c2 = MLX.card(ui.side, T.at); let ro;
  function build() { c2.querySelectorAll('.mlx-row').forEach(e => e.remove()); ro = MLX.readout(c2, G[S.g].map(k => [k, D[k][0]])); }
  function update() {
    const ks = G[S.g], by = ks.map(k => [bp(k, S.pe), k]).sort((p, q) => q[0] - p[0]), top = by[0], lo = by[by.length - 1];
    prim.set(num(top[0], 0)); info.set('h', L(D[top[1]][0])); info.set('v', L(D[lo[1]][0]));
    ks.forEach(k => { const p = D[k][2](S.t); ro.set(k, p >= S.pe ? L(T.gas) : num(p, p < 10 ? 1 : 0) + ' kPa, ' + L(T.liq)); });
    ui.setCaption(S.g === 'chain' ? T.c1 : S.g === 'br' ? T.c2 : T.c3); ui.cv.draw();
  }
  MLX.onTheme(() => ui.cv.draw());
  function draw(x, W, H) {
    const c = MLX.colors(), ks = G[S.g], cl = cols(), top = 20 * Math.ceil(ks.length / (W < 640 ? 2 : 4)) + 8; x.fillStyle = c.stage; x.fillRect(0, 0, W, H);
    const A = MLX.axes(x, { x0: 0, y0: top, w: W, h: H - top, xMin: -20, xMax: 130, yMin: 0, yMax: 140, xTicks: W < 640 ? 5 : 8, yTicks: 7, xTitle: L(T.ax), yTitle: L(T.ay) }), bx = A.box;
    x.setLineDash([6, 5]); x.strokeStyle = c.ink; x.lineWidth = 1.5; x.beginPath(); x.moveTo(bx.x0, A.Y(S.pe)); x.lineTo(bx.x1, A.Y(S.pe)); x.stroke(); x.strokeStyle = c.text3; x.beginPath(); x.moveTo(A.X(S.t), bx.y0); x.lineTo(A.X(S.t), bx.y1); x.stroke(); x.setLineDash([]);
    ks.forEach((k, i) => {
      x.save(); x.beginPath(); x.rect(bx.x0, bx.y0, bx.x1 - bx.x0, bx.y1 - bx.y0); x.clip(); x.strokeStyle = cl[i]; x.lineWidth = 2.6; x.beginPath(); for (let t = -20; t <= 130; t++) x.lineTo(A.X(t), A.Y(Math.min(400, D[k][2](t)))); x.stroke(); x.restore();
      const b = bp(k, S.pe); if (b >= -20) { x.setLineDash([2, 4]); x.strokeStyle = cl[i]; x.lineWidth = 1.4; x.beginPath(); x.moveTo(A.X(b), A.Y(S.pe)); x.lineTo(A.X(b), bx.y1); x.stroke(); x.setLineDash([]); x.fillStyle = cl[i]; x.beginPath(); x.arc(A.X(b), A.Y(S.pe), 5, 0, 7); x.fill(); }
      const p = D[k][2](S.t); if (p < 140) { x.strokeStyle = c.ink; x.lineWidth = 1.5; x.fillStyle = cl[i]; x.beginPath(); x.arc(A.X(S.t), A.Y(p), 4.5, 0, 7); x.fill(); x.stroke(); }
      const n = W < 640 ? 2 : ks.length, lx = 14 + (i % n) * ((W - 14) / n), ly = 16 + Math.floor(i / n) * 20; x.fillStyle = cl[i]; x.fillRect(lx, ly - 7, 14, 4); text(x, L(D[k][0]) + ' ' + num(b, 0) + ' °C', lx + 20, ly, { size: 12.5, weight: 600, color: c.text });
    });
    { x.font = '500 12px "Cabinet Grotesk", sans-serif'; const w = x.measureText(L(T.pe) + ' ' + S.pe + ' kPa').width; x.fillStyle = c.stage; x.fillRect(bx.x1 - w - 10, A.Y(S.pe) - 21, w + 10, 18); }
    text(x, L(T.pe) + ' ' + S.pe + ' kPa', bx.x1 - 4, A.Y(S.pe) - 7, { size: 12, align: 'right', color: c.text });
  }
  window.VapourP = { S, bp, D, set(o) { Object.assign(S, o); sg.set(S.g); sT.set(S.t); sP.set(S.pe); build(); update(); } };
  build(); update();
});
