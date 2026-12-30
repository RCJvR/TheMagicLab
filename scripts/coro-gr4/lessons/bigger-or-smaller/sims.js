const flag = ['ev_flag'], A = ['se_answer'], V = n => ['va_get', { VAR: n }], q = t => ['se_ask', { T: t }], set = (n, v) => ['va_set', { VAR: n, V: v }], say = t => ['lo_sayfor', { T: t, S: 2 }], gt = (a, b) => ['op_gt', { A: a, B: b }], lt = (a, b) => ['op_lt', { A: a, B: b }], iff = (c, ...d) => ['co_if', { IF: c, DO: d }];
const [N1, N2] = T.n;
CK.fig({
  ride: () => CK.prog([flag, q(T.qTall), iff(gt(A, 120), say(T.ride))]),
  biggest: () => CK.prog([flag, q(T.qA), set(N1, A), q(T.qB), set(N2, A), iff(gt(V(N1), V(N2)), say(V(N1))), iff(gt(V(N2), V(N1)), say(V(N2)))])
});
/* Runs the learner's program on its own with these answers and gives back what was said, so that one lucky number is not enough. */
const run = (p, ...typed) => { const v = new CauldronVM.VM(p, { on() {} }); v.start(); for (let i = 0; i < 700; i++) { if (v.asking) v.reply(String(typed.length > 1 ? typed.shift() : typed[0])); v.tick(1 / 30); } return v.log.filter(x => x.k === 'say' && String(x.v).trim()).map(x => String(x.v).trim()); };
let last = '', memo = false; const tested = (p, f) => { const k = JSON.stringify(p) + f; if (k !== last) { last = k; memo = f(p); } return memo; };
const TOOLS = { cats: ['ev', 'lo', 'co', 'se', 'op', 'va'], only: ['ev_flag', 'lo_sayfor', 'co_if', 'co_wait', 'se_ask', 'se_answer', 'op_gt', 'op_lt', 'op_join'] };

/* Explore 1: true or false */
G7.sort('tr-box', { deck: T.trD.map(d => ({ n: `<span style="font-size:1.35em;letter-spacing:.03em">${d[0]}</span>`, k: d[1], w: d[2] })), bins: [['t', T.trB[0], 'green'], ['f', T.trB[1], 'pink']], ask: T.trAsk, end: T.trEnd, tip: T.trTip }, T);

/* Explore 2: one condition */
const one = (back, spr, code) => CK.stage({ back, sprites: [spr.concat([code])] });
CK.lab('if-box', { missions: [
  { ...T.m1[0], start: one('street', ['m', 'meerkat', CK.W('Meerkat', 'Meerkat'), 0, -60, 170], [[flag, q(T.qTall)]]), tools: TOOLS, replies: ['135'],
    check: r => r.ended && tested(r.project, p => run(p, 135).length > 0 && run(p, 200).length > 0 && !run(p, 110).length && !run(p, 119).length),
    hint: r => !r.uses('co_if') ? T.m1[0].h[0] : !r.uses('op_gt') && !r.uses('op_lt') ? T.m1[0].h[1] : run(r.project, 110).length ? T.m1[0].h[2] : T.m1[0].h[3], sol: [[flag, q(T.qTall), iff(gt(A, 120), say(T.ride))]] },
  { ...T.m1[1], start: one('class', ['o', 'owl', CK.W('Owl', 'Uil'), 0, -40, 170], [[flag, q(T.qTemp), iff(gt(A, 30), say(T.hot))]]), tools: TOOLS, replies: ['10'],
    check: r => r.ended && tested(r.project, p => { const c = run(p, 10), w = run(p, 35); return c.length === 1 && run(p, 14).length === 1 && !run(p, 20).length && w.length === 1 && w[0] !== c[0]; }),
    hint: r => r.uses('co_if') < 2 ? T.m1[1].h[0] : !r.uses('op_lt') ? T.m1[1].h[1] : run(r.project, 20).length ? T.m1[1].h[2] : T.m1[1].h[3], sol: [[flag, q(T.qTemp), iff(gt(A, 30), say(T.hot)), iff(lt(A, 15), say(T.cold))]] }
] });

/* Explore 3: the biggest and the smallest of two numbers */
const askTwo = [flag, q(T.qA), set(N1, A), q(T.qB), set(N2, A)], both = c => [iff(c(V(N1), V(N2)), say(V(N1))), iff(c(V(N2), V(N1)), say(V(N2)))];
const picks = f => p => [[8, 5], [3, 9], [100, 20], [7, 12]].every(([a, b]) => { const s = run(p, a, b), w = String(f(a, b)), l = String(a + b - f(a, b)), t = s.join(' ').split(/[^0-9]+/); return s.length > 0 && t.includes(w) && !t.includes(l); });
const big = picks(Math.max), small = picks(Math.min), pair = code => CK.stage({ back: 'veld', vars: T.n, sprites: [['e', 'elephant', CK.W('Elephant', 'Olifant'), 0, -50, 190, [code]]] });
CK.lab('bi-box', { missions: [
  { ...T.m2[0], start: pair(askTwo), tools: TOOLS, vars: T.n, replies: ['8', '5'], check: r => r.ended && tested(r.project, big),
    hint: r => !r.uses('co_if') ? T.m2[0].h[0] : r.uses('co_if') < 2 ? T.m2[0].h[1] : small(r.project) ? T.m2[0].h[2] : T.m2[0].h[3], sol: [[...askTwo, ...both(gt)]] },
  { ...T.m2[1], start: pair([...askTwo, ...both(gt)]), tools: TOOLS, vars: T.n, replies: ['8', '5'], check: r => r.ended && tested(r.project, small),
    hint: r => big(r.project) ? T.m2[1].h[0] : T.m2[1].h[1], sol: [[...askTwo, ...both(lt)]] }
] });
