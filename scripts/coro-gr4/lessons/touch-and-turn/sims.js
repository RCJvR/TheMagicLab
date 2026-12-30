const { $ } = CK, flag = ['ev_flag'], wait = s => ['co_wait', { S: s }], go = (x, y) => ['mo_goto', { X: x, Y: y }], mv = n => ['mo_move', { N: n }], ever = (...b) => ['co_forever', { DO: b }], iff = (c, ...d) => ['co_if', { IF: c, DO: d }], touch = to => ['se_touch', { TO: to }], turn = ['mo_right', { N: 180 }], say = (t, s = 2) => ['lo_sayfor', { T: t, S: s }];
const SC = T.v, V = ['va_get', { VAR: SC }], set0 = ['va_set', { VAR: SC, V: 0 }], plus = ['va_change', { VAR: SC, V: 1 }], hop = ['co_repeat', { N: 10, DO: [['mo_to', { TO: 'random' }], wait(1)] }], quick = iff(['op_gt', { A: V, B: 5 }], say(T.quick));
/* The stage as a grid. A place (x, y) of the stage is at 240 + x, 180 − y in the picture. */
const num = n => String(n).replace('-', '−'), txt = (x, y, t, s = 17, c = '#334155', a = 'middle') => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="${a}" fill="${c}" font-family="Arial">${t}</text>`;
const pic = (n, x, y, w) => `<image href="/assets/stickers/${n}.webp" x="${240 + x - w / 2}" y="${180 - y - w / 2}" width="${w}" height="${w}"/>`;
const GRID = () => `<rect width="480" height="360" fill="#fff"/><path d="${[-200, -150, -100, -50, 50, 100, 150, 200].map(x => `M${240 + x} 0V360`).join('')}${[-150, -100, -50, 50, 100, 150].map(y => `M0 ${180 - y}H480`).join('')}" stroke="#cbd8e6" stroke-width="1.5"/><path d="M240 0V360M0 180H480" stroke="#334155" stroke-width="3"/>` + [-200, -100, 100, 200].map(x => txt(240 + x, 200, num(x))).join('') + [-150, -100, -50, 50, 100, 150].map(y => txt(247, 186 - y, num(y), 16, '#334155', 'start')).join('') + txt(468, 172, 'x', 20, '#b3261e') + txt(226, 18, 'y', 20, '#1d4ed8') + txt(232, 200, '0', 17, '#334155', 'end');
const tag = (x, y, dy = 52) => `<rect x="${240 + x - 66}" y="${180 - y + dy - 19}" width="132" height="27" rx="7" fill="#12305c"/>` + txt(240 + x, 180 - y + dy, `x: ${num(x)}, y: ${num(y)}`, 16, '#fff');
TK.fill({ grid: () => TK.svg(480, 360, T.grAria, GRID() + pic('sun', 150, 100, 66) + tag(150, 100) + pic('tortoise', -150, -100, 78) + tag(-150, -100)) });
CK.fig({
  edge: () => CK.prog([flag, go(-180, -100), ['mo_dir', { N: 90 }], ever(mv(5), iff(touch('edge'), turn))]),
  game: () => CK.prog([flag, set0, hop, say(V)], [['ev_click'], plus])
});

/* Explore 1: find the address */
{
  const FIND = [['banana', 100, 50], ['apple', -150, 100], ['carrot', -200, -100], ['cheese', 50, -150]]; let k = 0, X, Y;
  const draw = () => { const x = X ? X() : 0, y = Y ? Y() : 0, t = FIND[k]; $('ma-svg').innerHTML = GRID() + (t ? pic(t[0], t[1], t[2], 54) : '') + pic('mouse', x, y, 50); $('ma-code').innerHTML = CK.prog([go(num(x), num(y))]); return t && x === t[1] && y === t[2]; };
  const moved = () => { if (!draw()) { if (k < FIND.length) TK.say('ma-fb', 'info', T.maGo(T.maN[k])); return; } const t = FIND[k]; k++; TK.say('ma-fb', 'good', T.maYes(T.maN[k - 1], num(t[1]), num(t[2])) + ' ' + (k < FIND.length ? T.maNext(T.maN[k]) : T.maDone)); draw(); };
  X = TK.range('ma-x', v => 'x: ' + num(v), moved); Y = TK.range('ma-y', v => 'y: ' + num(v), moved); draw(); TK.say('ma-fb', 'info', T.maGo(T.maN[0]));
}

/* Runs the learner's program on its own for some seconds: where the sprite was, what it said. clicks: how many times it is clicked, twice a second. */
const run = (p, id, secs, clicks = 0) => { const v = new CauldronVM.VM(p, { on() {} }), xs = []; v.start(); for (let i = 0; i < secs * 30; i++) { if (clicks && i % 15 === 7) { v.click(id); clicks--; } v.tick(1 / 30); xs.push(v.find(id).x); } return { xs, said: v.log.filter(x => x.k === 'say' && String(x.v).trim()).map(x => String(x.v)) }; };
let key = '', memo = null; const once = (p, f) => { const k = JSON.stringify(p) + f; if (k !== key) { key = k; memo = f(p); } return memo; };

/* Explore 2: to the edge and back */
const back = xs => { const i = xs.findIndex(x => x > 170); return i < 0 ? 0 : xs.slice(i).some(x => x < -80) ? 2 : 1; }, walk = [flag, go(-180, -100), ['mo_dir', { N: 90 }]];
const KENNEL = code => CK.stage({ back: 'street', sprites: [['k', 'kennel', T.kennel, -180, -60, 150], ['d', 'dog', CK.W('Dog', 'Hond'), -60, -80, 100, code]] }), dogGo = [flag, go(-60, -80), ['mo_dir', { N: 90 }]];
const home = p => { const { xs, said } = run(p, 'd', 9), end = xs.slice(-45); return [back(xs) === 2 || Math.max(...xs) > 170, end.every(x => Math.abs(x - end[0]) < 1) && end[0] < -60 && Math.max(...xs) > 170, said.length > 0]; };
CK.lab('ed-box', { missions: [
  { ...T.m1[0], start: CK.stage({ back: 'beach', sprites: [['c', 'crab', CK.W('Crab', 'Krap'), -180, -100, 100, [[...walk, ever(mv(5))]]]] }), tools: ['co_forever', 'co_if', 'se_touch', 'mo_move', 'mo_right', 'mo_goto', 'mo_dir'],
    check: r => once(r.project, p => back(run(p, 'c', 7).xs)) === 2 && r.log.length >= 0 && r.vm.t > 5,
    hint: r => !r.uses('co_if') ? T.m1[0].h[0] : !r.uses('se_touch') ? T.m1[0].h[1] : !r.uses('mo_right') ? T.m1[0].h[2] : T.m1[0].h[3], sol: [[...walk, ever(mv(5), iff(touch('edge'), turn))]] },
  { ...T.m1[1], start: KENNEL([[...dogGo, ever(mv(5), iff(touch('edge'), turn))]]), tools: ['co_forever', 'co_if', 'se_touch', 'mo_move', 'mo_right', 'lo_sayfor', 'co_stop'],
    check: r => r.vm.t > 5 && once(r.project, home).every(Boolean),
    hint: r => r.uses('co_if') < 2 ? T.m1[1].h[0] : r.uses('se_touch') < 2 ? T.m1[1].h[1] : !r.uses('co_stop') ? T.m1[1].h[2] : !home(r.project)[2] ? T.m1[1].h[3] : T.m1[1].h[4], sol: { d: [[...dogGo, ever(mv(5), iff(touch('edge'), turn), iff(touch('k'), say(T.home), ['co_stop', { WHAT: 'this' }]))]] } }
] });

/* Explore 3: the clicking game */
const MOUSE = code => CK.stage({ back: 'class', vars: [SC], sprites: [['m', 'mouse', CK.W('Mouse', 'Muis'), 0, 0, 90, code]] }), TOOLS = { cats: ['ev', 'mo', 'lo', 'so', 'co', 'se', 'op', 'va'], only: ['ev_flag', 'ev_click', 'mo_to', 'lo_sayfor', 'so_play', 'co_repeat', 'co_wait', 'co_if', 'op_gt', 'op_lt', 'op_join'] }, values = r => r.log.filter(x => x.k === 'var').map(x => +x.v), hits = r => r.log.filter(x => x.k === 'click').length;
CK.lab('ga-box', { missions: [
  { ...T.m2[0], start: MOUSE([[flag, hop, say(V)], [['ev_click'], ['so_play', { SND: 'pop' }]]]), tools: TOOLS, vars: [SC], clicks: ['m', 'm', 'm', 'm'],
    check: r => { const v = values(r); return r.ended && hits(r) >= 3 && v[0] === 0 && v[v.length - 1] === hits(r); },
    hint: r => !r.uses('va_change') ? T.m2[0].h[0] : !r.uses('va_set') ? T.m2[0].h[1] : hits(r) < 3 ? T.m2[0].h[2] : T.m2[0].h[3], sol: [[flag, set0, hop, say(V)], [['ev_click'], ['so_play', { SND: 'pop' }], plus]] },
  { ...T.m2[1], start: MOUSE([[flag, set0, hop, say(V)], [['ev_click'], plus]]), tools: TOOLS, vars: [SC], clicks: ['m', 'm'],
    check: r => r.ended && r.vm.t > 5 && once(r.project, p => { const a = run(p, 'm', 18, 9).said, b = run(p, 'm', 18, 3).said; return a.length === b.length + 1; }),
    hint: r => !r.uses('co_if') ? T.m2[1].h[0] : !r.uses('op_gt') ? T.m2[1].h[1] : T.m2[1].h[2], sol: [[flag, set0, hop, say(V), quick], [['ev_click'], plus]] }
] });
