const TENT = { ridge: (x, y, w, h, c) => TK.poly([[x - w / 2, y], [x, y - h], [x + w / 2, y]], c, '#475569', 3) + TK.poly([[x - w * .1, y], [x, y - h * .62], [x + w * .1, y]], '#1e293b'), dome: (x, y, w, h, c) => TK.path(`M${x - w / 2} ${y}C${x - w * .46} ${y - h * 1.12} ${x + w * .46} ${y - h * 1.12} ${x + w / 2} ${y}Z`, '#475569', 3, c) + TK.path(`M${x} ${y - h * .84}Q${x - w * .2} ${y - h * .6} ${x - w * .24} ${y}M${x} ${y - h * .84}Q${x + w * .2} ${y - h * .6} ${x + w * .24} ${y}`, '#64748b', 2) + TK.path(`M${x - w * .1} ${y}V${y - h * .3}A${w * .1} ${w * .1} 0 0 1 ${x + w * .1} ${y - h * .3}V${y}Z`, 'none', 0, '#1e293b'), box: (x, y, w, h, c) => TK.path(`M${x - w / 2} ${y}V${y - h * .8}Q${x} ${y - h * .66} ${x + w / 2} ${y - h * .8}V${y}Z`, '#475569', 3, c) + TK.rect(x - w * .09, y - h * .52, w * .18, h * .52, '#1e293b') };
TK.fill({
  tent() {
    const { C, W, line, dot, text, poly, path, rect, svg } = TK, q = (x, y, n) => dot(x, y, 14, '#1e293b', C.ful) + text(x, y + 6, n, 17, '#fde047'), F = [[92, 196], [150, 84], [208, 196]], d = [116, -34], B = F.map(p => [p[0] + d[0], p[1] + d[1]]);
    const s = poly([[14, 214], [130, 158], [410, 158], [330, 214]], '#33452a') + poly([[84, 202], F[0], F[2], B[2], [332, 166], [216, 204]], '#7c5a36') + poly([F[1], B[1], B[2], F[2]], '#d8cba6', '#475569') + poly(F, '#c9b78f', '#475569') + poly([[134, 196], [150, 118], [166, 196]], '#1e293b') + line(150, 84, 266, 50, 6, '#e2b26f') + line(150, 84, 56, 206, 2.5, C.ink) + line(266, 50, 380, 176, 2.5, C.ink) + line(179, 140, 236, 222, 2.5, C.ink) + line(50, 200, 60, 214, 6, C.steel) + line(376, 184, 386, 170, 6, C.steel) + line(232, 228, 242, 216, 6, C.steel);
    return svg(420, 246, W('A tent-shaped shelter with a ridge, guy ropes, pegs, an opening and a groundsheet', '’n Tentvormige skuiling met ’n nok, ankertoue, penne, ’n opening en ’n grondseil'), s + q(208, 40, 1) + q(338, 104, 2) + q(28, 206, 3) + q(150, 162, 4) + q(300, 196, 5));
  }
});
/* Explore 1: Test the Shelter. Cloth area = floor × shape factor; mass = cloth + poles; the wind it survives falls with size and grows with every guy rope. Example values. */
(function(){
  const { $ } = TK, S = { box: [2.4, 14, 24], ridge: [1.9, 7, 36], dome: [1.7, 11, 48] }, F = { plain: [.5, 0, 1, '#c9b78f'], wax: [.72, 1, 1, '#b89a5a'], sil: [.55, 1, 0, '#d8cba6'] }; let s = 'box', f = 'plain', g = 0, stop = 0, tests = 0; const a = TK.range('te-a', T.teA, () => idle());
  const res = () => { const A = a(), mass = A * S[s][0] * F[f][0] + S[s][1], wind = S[s][2] + g * 4 - (A - 21) * .6; return { A, mass, wind, dry: F[f][1] && s !== 'box', fire: !F[f][2], ok: [A >= 21, wind >= 60, !!(F[f][1] && s !== 'box'), mass <= 40, !F[f][2]] }; };
  function draw(k, storm){
    const A = a(), w = 90 + (A - 9) * 5.4, h = 62 + (A - 9) * 1.5, x = 196, y = 236, r = res(), fail = storm && !r.ok[1], lean = fail ? k * 26 : 0; let o = TK.bg(380, 300) + TK.rect(0, 236, 380, 64, '#33452a');
    if (storm) { for (let i = 0; i < 26; i++) { const X = (i * 53 + k * 160) % 400 - 10, Y = (i * 37 + k * 210) % 228; o += TK.line(X, Y, X + 9, Y + 12, 2, '#38bdf8'); } o += [50, 96, 142].map((Y, i) => TK.path(`M${8 + k * 14} ${Y}q14 -8 28 0t28 0`, '#cbd5e1', 3)).join(''); }
    for (let i = 0; i < g / 2; i++) { const e = i * 9; o += TK.line(x - w * .3 + e, y - h * .5, x - w / 2 - 26 - e, y + 6, 2, '#f1f5f9') + TK.line(x + w * .3 - e, y - h * .5, x + w / 2 + 26 + e, y + 6, 2, '#f1f5f9') + TK.line(x - w / 2 - 30 - e, y + 2, x - w / 2 - 24 - e, y + 12, 4, '#94a3b8') + TK.line(x + w / 2 + 30 + e, y + 2, x + w / 2 + 24 + e, y + 12, 4, '#94a3b8'); }
    o += `<g transform="translate(${x} ${y}) skewX(${-lean}) scale(1 ${fail ? 1 - k * .35 : 1}) translate(${-x} ${-y})">${TENT[s](x, y, w, h, F[f][3])}</g>`;
    if (storm && !r.dry && k > .4) o += TK.path(`M${x - w * .4} ${y + 2}Q${x} ${y + 14} ${x + w * .4} ${y + 2}Z`, 'none', 0, '#38bdf8');
    const n = Math.min(6, Math.floor(A / 3.5)); for (let i = 0; i < 6; i++) o += TK.dot(60 + i * 30, 268, 6, i < n ? '#4ade80' : '#475569') + TK.path(`M${52 + i * 30} 288a8 11 0 0 1 16 0Z`, 'none', 0, i < n ? '#4ade80' : '#475569'); o += TK.text(250, 284, T.teFit(n), 15, n >= 6 ? '#4ade80' : '#cbd5e1', 'start');
    $('te-svg').innerHTML = o;
  }
  function idle(){ if (stop) stop(); draw(0, 0); TK.spec('te-list', T.teS); TK.say('te-fb', 'info', T.teAsk); }
  $('te-go').addEventListener('click', () => { if (stop) stop(); let i = 0; tests++; const r = res(); stop = TK.run(45, () => { i++; draw(i / 30, 1); if (i < 30) return true; TK.spec('te-list', T.teR(r.A, Math.round(r.wind), r.dry, Math.round(r.mass), r.fire), r.ok); const k = r.ok.indexOf(false); TK.say('te-fb', k < 0 ? 'good' : 'bad', k < 0 ? T.teOk(tests) : (k === 2 && s === 'box' ? T.teBox : T.teNo[k])); return false; }); });
  TK.seg('te-s', T.teSh, () => s, v => { s = v; idle(); }); TK.seg('te-f', T.teF, () => f, v => { f = v; idle(); }); TK.seg('te-g', [[0, '0'], [4, '4'], [8, '8']], () => g, v => { g = +v; idle(); }); idle();
})();
/* Explore 2: Steps in Order */
TK.order('or-box', { steps: T.orS, ask: T.orAsk, not: T.orNot, end: T.orEnd }, T);
/* Explore 3: Solve the Problems */
G7.cases('ck-box', { cases: T.ckC, ask: T.ckAsk, end: T.ckEnd, tip: T.ckTip }, T);
