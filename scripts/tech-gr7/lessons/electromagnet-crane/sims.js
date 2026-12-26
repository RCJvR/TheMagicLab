TK.fill({
  circuit: () => TK.svg(380, 236, TK.W('A circuit diagram: two cells, a switch, a coil with a core and a lamp on its own path', '’n Stroombaandiagram: twee selle, ’n skakelaar, ’n spoel met ’n kern en ’n lamp op sy eie pad'), `<g transform="translate(26 26)">${TK.circuit({ n: 2, on: true, main: 'coil', lamp: true, lit: .6 })}</g>` + TK.text(138, 24, TK.W('cells', 'selle'), 15, TK.C.soft) + TK.text(74, 140, TK.W('switch', 'skakelaar'), 15, TK.C.ful, 'start') + TK.text(222, 222, TK.W('lamp', 'lamp'), 15, TK.C.soft) + TK.text(320, 222, TK.W('coil', 'spoel'), 15, TK.C.eff)),
  flow() {
    const { C, W, rect, text, arrow, path, svg } = TK, b = (x, y, w, t, f) => rect(x - w / 2, y - 18, w, 36, f || '#38bdf8', f ? 'rx="18"' : 'rx="4"') + text(x, y + 6, t, 15, '#111827');
    return svg(420, 330, W('A flow chart: start, wind the coil, test it, a question, improve or build the crane', '’n Vloeikaart: begin, draai die spoel, toets dit, ’n vraag, verbeter of bou die hyskraan'),
      b(150, 30, 100, W('Start', 'Begin'), '#4ade80') + arrow(150, 50, 150, 72, C.soft, 4) + b(150, 92, 180, W('Wind the coil', 'Draai die spoel')) + arrow(150, 112, 150, 134, C.soft, 4) + b(150, 154, 180, W('Test the magnet', 'Toets die magneet')) + arrow(150, 174, 150, 196, C.soft, 4) +
      path('M150 198L262 240L150 282L38 240Z', '#facc15', 2, '#facc15') + text(150, 236, W('Does it lift', 'Tel dit 5'), 15, '#111827') + text(150, 254, W('5 clips?', 'spelde op?'), 15, '#111827') + arrow(262, 240, 342, 240, C.load, 4) + rect(330, 0, 0, 0, C.bg) + text(294, 230, W('no', 'nee'), 15, C.load) + b(350, 154, 124, W('More turns', 'Meer windings')) + path('M342 240H350V178', C.load, 4) + arrow(350, 136, 350, 92, C.load, 4) + arrow(350, 92, 244, 92, C.load, 4) + arrow(150, 284, 150, 304, C.soft, 4) + text(172, 300, W('yes', 'ja'), 15, C.eff, 'start') + text(150, 324, W('Build the crane', 'Bou die hyskraan'), 15, C.eff));
  },
  crane() {
    const { C, W, line, dot, text, rect, svg, path, poly } = TK, q = (x, y, n) => dot(x, y, 14, '#1e293b', C.ful) + text(x, y + 6, n, 17, '#fde047'), w = '#e2b26f';
    let s = rect(110, 262, 190, 14, C.wood, 'rx="4"') + line(176, 262, 186, 96, 7, w) + line(236, 262, 226, 96, 7, w); for (let i = 0; i < 4; i++) { const a = i / 4, b = (i + 1) / 4, L = v => 176 + 10 * v, R = v => 236 - 10 * v, Y = v => 262 - 166 * v; s += line(i % 2 ? R(a) : L(a), Y(a), i % 2 ? L(b) : R(b), Y(b), 5, C.eff) + line(L(b), Y(b), R(b), Y(b), 5, w); }
    s += line(100, 96, 374, 78, 7, w) + line(100, 96, 206, 44, 5, w) + line(206, 44, 374, 78, 5, w) + line(206, 44, 206, 92, 5, w) + line(206, 92, 290, 62, 4, C.eff) + rect(80, 88, 44, 34, C.dark, 'rx="4"') + dot(376, 82, 12, '#475569', C.soft) + path('M388 82V168M366 72L212 176', C.ink, 3) + dot(206, 180, 15, '#8a5a2b', C.wood) + line(206, 180, 252, 196, 7, C.steel) + dot(252, 196, 6, C.ful);
    s += rect(380, 168, 16, 34, '#94a3b8') + [0, 1, 2, 3].map(i => line(377, 176 + i * 6, 399, 173 + i * 6, 4, '#f59e0b')).join('') + path('M383 206v14M391 206v18M387 222v10', '#dbeafe', 4) + rect(256, 236, 40, 24, '#f59e0b', 'rx="3"') + dot(278, 222, 9, '#fde047');
    return svg(420, 292, W('A model crane with a pulley, an electromagnet, a crank, a triangulated tower, a circuit and a counterweight', '’n Modelhyskraan met ’n katrol, ’n elektromagneet, ’n kruk, ’n getrianguleerde toring, ’n stroombaan en ’n teengewig'), s + q(376, 46, 1) + q(356, 190, 2) + q(272, 196, 3) + q(152, 200, 4) + q(322, 246, 5) + q(62, 104, 6));
  }
});
/* Explore 1: Drive the Crane. Seven places: 0 is the steel bin, 1 to 6 hold the scrap. Only steel sticks, and only while the current flows. */
(function(){
  const { $ } = TK, IT = [['nail', 1], ['aluminium-can', 0], ['paper-clip', 1], ['copper-wire', 0], ['rusty-nail', 1]]; let x, down, on, held, slot, moves, bin, dy, stop = 0;
  const X = i => 48 + i * 50;
  function draw(){
    const cx = X(x), hy = 118 + dy * 118; let s = TK.bg(380, 330) + TK.line(14, 304, 366, 304, 4, '#475569') + TK.rect(16, 250, 64, 52, '#1e3a5f', 'rx="4"') + TK.path('M14 246V302H82V246', '#38bdf8', 5) + TK.text(48, 324, T.crBin, 14, '#38bdf8');
    s += TK.line(12, 44, 368, 44, 7, '#e2b26f') + TK.line(12, 72, 368, 72, 7, '#e2b26f') + Array.from({ length: 12 }, (_, i) => TK.line(18 + i * 29, i % 2 ? 44 : 72, 47 + i * 29, i % 2 ? 72 : 44, 4, '#4ade80')).join('');
    s += TK.rect(cx - 16, 76, 32, 12, '#94a3b8', 'rx="4"') + TK.dot(cx, 92, 9, '#475569', '#cbd5e1') + TK.line(cx, 100, cx, hy, 4, '#f1f5f9') + TK.rect(cx - 7, hy, 14, 34, '#94a3b8') + [0, 1, 2, 3].map(i => TK.line(cx - 11, hy + 9 + i * 6, cx + 11, hy + 6 + i * 6, 4, '#f59e0b')).join('');
    if (on) s += [1, 2].map(i => TK.path(`M${cx - 10 * i - 8} ${hy + 36 + i * 4}Q${cx} ${hy + 44 + i * 13} ${cx + 10 * i + 8} ${hy + 36 + i * 4}`, '#38bdf8', 2.5)).join('');
    held.forEach((h, i) => { s += TK.st(IT[h][0], cx - 18 + i * 8, hy + 28, 36); }); slot.forEach((a, i) => a.forEach((h, j) => { s += TK.st(IT[h][0], X(i) - 18, 266 - j * 20, 36); })); bin.forEach((h, i) => { s += TK.st(IT[h][0], 20 + i * 16, 262, 30); });
    s += TK.dot(356, 22, 10, on ? '#fde047' : '#1e293b', '#cbd5e1') + (on ? '<circle cx="356" cy="22" r="19" fill="#fde047" opacity=".3"/>' : '');
    $('cr-svg').innerHTML = s; $('cr-sum').innerHTML = T.crSum(bin.length, moves, on); $('cr-m').textContent = on ? T.crMoff : T.crM; $('cr-d').textContent = down ? T.crU : T.crD; $('cr-l').disabled = x === 0; $('cr-r').disabled = x === 6;
  }
  const say = (c, k, v) => TK.say('cr-fb', c, typeof T.crF[k] === 'function' ? T.crF[k](v) : T.crF[k]);
  function grab(){ if (!on || !down || !slot[x]) return; const g = slot[x].filter(h => IT[h][1]), left = slot[x].filter(h => !IT[h][1]); if (g.length) { held.push(...g); slot[x] = left; say('good', 'got'); } else if (left.length) say('bad', 'not'); }
  function go(dx){ if (down) return say('bad', 'raise'); x = Math.max(0, Math.min(6, x + dx)); moves++; draw(); }
  function start(){ if (stop) stop(); x = 3; down = 0; on = 0; held = []; bin = []; moves = 0; dy = 0; const m = G7.mix([0, 1, 2, 3, 4]), p = G7.mix([1, 2, 3, 4, 5, 6]).slice(0, 5); slot = Array.from({ length: 7 }, () => []); m.forEach((h, i) => slot[p[i]].push(h)); draw(); say('info', 'start'); }
  $('cr-l').addEventListener('click', () => go(-1)); $('cr-r').addEventListener('click', () => go(1));
  $('cr-d').addEventListener('click', () => { if (stop) stop(); down = down ? 0 : 1; moves++; const a = dy; let i = 0; if (down) grab(); stop = TK.run(30, () => { i++; dy = a + (down - a) * i / 8; draw(); return i < 8; }); draw(); });
  $('cr-m').addEventListener('click', () => {
    on = on ? 0 : 1; moves++; if (on) { grab(); return draw(); }
    if (held.length) { if (x === 0) { bin.push(...held); held = []; bin.length === 3 ? say('good', 'done', moves) : say('good', 'bin', 3 - bin.length); } else { slot[x].push(...held); held = []; say('bad', 'fell'); } }
    draw();
  });
  $('cr-re').addEventListener('click', start); start();
})();
/* Explore 2: Complete the Flow Chart */
TK.order('or-box', { steps: T.orS, ask: T.orAsk, not: T.orNot, end: T.orEnd }, T);
/* Explore 3: Fix the Crane */
G7.cases('fx-box', { cases: T.fxC, ask: T.fxAsk, end: T.fxEnd, tip: T.fxTip }, T);
