TK.fill({
  symbols() {
    const { C, W, line, path, dot, text, svg } = TK, w = (x, y) => line(x - 46, y, x - 14, y, 4, C.soft) + line(x + 14, y, x + 46, y, 4, C.soft);
    const S = [[W('cell', 'sel'), (x, y) => line(x - 46, y, x - 6, y, 4, C.soft) + line(x + 6, y, x + 46, y, 4, C.soft) + line(x - 6, y - 20, x - 6, y + 20, 4) + line(x + 6, y - 9, x + 6, y + 9, 8) + text(x - 22, y - 12, '+', 18, C.ful) + text(x + 24, y - 12, '−', 18, C.ful)],
      [W('open switch', 'oop skakelaar'), (x, y) => line(x - 46, y, x - 24, y, 4, C.soft) + line(x + 24, y, x + 46, y, 4, C.soft) + dot(x - 24, y, 5, C.ful) + dot(x + 24, y, 5, C.ful) + line(x - 24, y, x + 17, y - 24, 5, C.ful)],
      [W('closed switch', 'toe skakelaar'), (x, y) => line(x - 46, y, x - 24, y, 4, C.soft) + line(x + 24, y, x + 46, y, 4, C.soft) + dot(x - 24, y, 5, C.ful) + dot(x + 24, y, 5, C.ful) + line(x - 24, y, x + 24, y, 5, C.ful)],
      [W('lamp', 'gloeilamp'), (x, y) => w(x, y) + dot(x, y, 19, C.bg, C.ink) + path(`M${x - 13} ${y - 13}l26 26M${x + 13} ${y - 13}l-26 26`, C.ink, 4)],
      [W('buzzer', 'gonser'), (x, y) => path(`M${x - 46} ${y + 14}H${x - 11}V${y - 2}M${x + 46} ${y + 14}H${x + 11}V${y - 2}`, C.soft, 4) + path(`M${x - 24} ${y - 2}A24 22 0 0 1 ${x + 24} ${y - 2}Z`, C.ink, 4, C.bg)],
      [W('conductor (wire)', 'geleier (draad)'), (x, y) => line(x - 46, y, x + 46, y, 4, C.soft)]];
    return svg(420, 220, W('The symbols for a cell, an open and a closed switch, a lamp, a buzzer and a wire', 'Die simbole vir ’n sel, ’n oop en ’n toe skakelaar, ’n gloeilamp, ’n gonser en ’n draad'), S.map((q, i) => { const x = 74 + i % 3 * 136, y = 50 + (i > 2 ? 104 : 0); return q[1](x, y) + text(x, y + 44, q[0], 15); }).join(''));
  }
});
/* Explore 1: Build a Circuit. A picture and a diagram of the same circuit, with a sample in the gap. */
(function(){
  const { $ } = TK, G = { copper: 1, foil: 1, clip: 1, wood: 0, plastic: 0 }; let v = 'pic', g = 'copper', n = 1, on = 0;
  const sample = { copper: () => TK.path('M150 218Q170 204 190 218T230 218', '#d97706', 6), foil: () => TK.poly([[150, 208], [226, 204], [232, 226], [154, 230]], '#cbd5e1', '#94a3b8'), clip: () => TK.st('paper-clip', 166, 194, 48), wood: () => TK.rect(148, 210, 84, 14, '#c08a4e', 'rx="4"'), plastic: () => TK.rect(148, 210, 84, 14, '#f472b6', 'rx="4"') };
  function picture(lit){
    const wr = '#ef4444', bk = '#64748b', w = 62, x = 190 - n * w / 2; let s = TK.path(`M70 104V52H${x}`, wr, 5) + TK.path(`M${x + n * w - 6} 52H310V${lit ? 150 : 150}M70 166V218H138`, bk, 5) + TK.path('M242 218H310V176', bk, 5);
    for (let i = 0; i < n; i++) s += TK.rect(x + i * w, 34, w - 6, 36, '#f59e0b', 'rx="5"') + TK.rect(x + i * w + w - 22, 34, 16, 36, '#1f2937', 'rx="4"') + TK.rect(x + i * w - 6, 45, 6, 14, '#cbd5e1') + TK.text(x + i * w + 20, 58, '1,5 V', 13, '#1f2937');
    s += TK.rect(48, 92, 44, 86, '#7c5a36', 'rx="6"') + TK.dot(70, 104, 6, '#facc15') + TK.dot(70, 166, 6, '#facc15') + (on ? TK.line(70, 166, 70, 104, 8, '#e2e8f0') : TK.line(70, 166, 104, 116, 8, '#e2e8f0'));
    s += (lit ? `<circle cx="310" cy="118" r="${34 + n * 9}" fill="#fde047" opacity=".25"/>` : '') + TK.dot(310, 118, 27, lit ? '#fde047' : '#1e293b', '#cbd5e1') + TK.path('M302 144V124L310 112L318 124V144', lit ? '#b45309' : '#94a3b8', 3) + TK.rect(297, 144, 26, 30, '#94a3b8', 'rx="4"');
    return s + TK.poly([[132, 210], [152, 214], [152, 222], [132, 226]], '#ef4444') + TK.poly([[248, 210], [228, 214], [228, 222], [248, 226]], '#1f2937', '#94a3b8', 2) + sample[g]();
  }
  function draw(){
    const lit = on && G[g]; $('cb-svg').innerHTML = TK.bg(380, 270) + (v === 'pic' ? picture(lit) : `<g transform="translate(48 34)">${TK.circuit({ n, on, lit: lit ? n / 3 : 0, gap: T.cbS[g] })}</g>`);
    TK.say('cb-fb', !on ? 'info' : lit ? 'good' : 'bad', !on ? T.cbOff : lit ? T.cbLit(T.cbN[g], n) : T.cbNot(T.cbN[g])); $('cb-sw').textContent = on ? T.cbOpen : T.cbSw;
  }
  TK.seg('cb-v', T.cbV, () => v, x => { v = x; draw(); }); TK.seg('cb-g', T.cbG, () => g, x => { g = x; draw(); }); TK.seg('cb-n', [[1, '1'], [2, '2'], [3, '3']], () => n, x => { n = +x; draw(); });
  $('cb-sw').addEventListener('click', () => { on = on ? 0 : 1; draw(); }); draw();
})();
/* Explore 2: Read the Diagrams */
(function(){
  const v = o => `<svg viewBox="0 0 330 200" style="width:270px;height:164px">${TK.circuit(o)}</svg>`, P = [{ on: 1, lit: .4 }, { on: 0 }, { n: 2, on: 1, main: 'buzz' }, { n: 3, on: 1, lit: 1 }, { on: 1, gap: T.rdGap }];
  G7.cases('rd-box', { cases: T.rdC.map((c, i) => ({ ...c, p: v(P[i]) })), ask: T.rdAsk, end: T.rdEnd, tip: T.rdTip }, T);
})();
/* Explore 3: The electromagnet. Current = 1,5·n ÷ (0,6·n + 0,2 + 0,003·turns); pull = turns × current × core. The cell's own resistance is why extra cells help little. */
(function(){
  const { $ } = TK, K = { none: .08, bolt: .6, iron: 1 }; let n = 1, c = 'iron', on = 0, stop = 0, fall = 1, best = 0; const t = TK.range('em-t', T.emT, () => draw());
  const amp = () => 1.5 * n / (.6 * n + .2 + t() * .003), clips = () => Math.floor(t() * amp() / 11 * K[c]);
  function draw(){
    const N = clips(), show = on ? N : 0, turns = t() / 10, w = 3.2 + 120 / turns * .3; let s = TK.bg(380, 330) + TK.line(20, 310, 360, 310, 4, '#475569');
    s += TK.path(`M20 34H12V84H70V108M70 148V175H176M${64 + (n - 1) * 44} 34H160V61H176`, '#ef4444', 4) + TK.rect(50, 100, 40, 56, '#7c5a36', 'rx="6"') + TK.dot(70, 108, 5, '#facc15') + TK.dot(70, 148, 5, '#facc15') + (on ? TK.line(70, 148, 70, 108, 7, '#e2e8f0') : TK.line(70, 148, 98, 118, 7, '#e2e8f0'));
    for (let i = 0; i < n; i++) s += TK.rect(20 + i * 44, 22, 38, 24, '#f59e0b', 'rx="4"') + TK.rect(58 + i * 44, 29, 5, 10, '#cbd5e1');
    if (on) for (let i = 1; i <= 3; i++) s += TK.path(`M190 40C${190 - 40 * i} ${20 - 6 * i} ${190 - 50 * i} ${210 + 8 * i} 190 196M190 40C${190 + 40 * i} ${20 - 6 * i} ${190 + 50 * i} ${210 + 8 * i} 190 196`, '#38bdf8', 2).replace('<path', `<path opacity="${Math.min(.9, .08 + N / 26).toFixed(2)}"`);
    if (c !== 'none') s += TK.rect(174, 34, 32, 10, c === 'bolt' ? '#94a3b8' : '#b6bcc6', 'rx="3"') + (c === 'bolt' ? TK.rect(182, 44, 16, 152, '#94a3b8') : [0, 1, 2, 3].map(i => TK.rect(182 + i * 4, 44, 3.4, 152, '#8b93a1')).join(''));
    for (let i = 0; i < turns; i++) { const y = 62 + 112 * (i + .5) / turns; s += TK.line(176, y + 1.5, 204, y - 1.5, Math.min(9, w), i % 2 ? '#d97706' : '#f59e0b'); }
    const clip = (x, y, a) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a})">${TK.path('M-5 -10V8a5 5 0 0 0 10 0V-8a3.5 3.5 0 0 0 -7 0V6', '#dbeafe', 2.4)}</g>`, M = 31;
    for (let i = 0; i < M; i++) { const g = [70 + i * 9.4, 298, 84 + i * 13 % 14], q = [190 + (i % 5 - 2) * 13, 208 + Math.floor(i / 5) * 18 - Math.abs(i % 5 - 2) * 3, (i % 5 - 2) * -9], z = i < show ? 0 : i < N && !on ? fall : 1; s += clip(q[0] + (g[0] - q[0]) * z, q[1] + (g[1] - q[1]) * z, q[2] + (g[2] - q[2]) * z); }
    $('em-svg').innerHTML = s; $('em-sum').innerHTML = T.emSum(on ? TK.num(amp()) : '0', show); $('em-sw').textContent = on ? T.emOff : T.emSw;
    if (on) best = Math.max(best, N);
    TK.say('em-fb', !on ? 'info' : N >= 15 ? 'good' : 'bad', !on ? (best ? T.emGone(c === 'bolt') : T.emStart) : N >= 15 ? T.emOk(N) : T.emMore(N, c, n));
  }
  $('em-sw').addEventListener('click', () => { if (stop) stop(); on = on ? 0 : 1; if (on) { fall = 1; return draw(); } fall = 0; draw(); stop = TK.run(35, () => { fall = Math.min(1, fall + .12); draw(); return fall < 1; }); });
  TK.seg('em-n', [[1, '1'], [2, '2'], [3, '3']], () => n, x => { n = +x; draw(); }); TK.seg('em-c', T.emC, () => c, x => { c = x; draw(); }); draw();
})();
