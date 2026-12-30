const flag = ['ev_flag'], A = ['se_answer'], V = n => ['va_get', { VAR: n }], q = t => ['se_ask', { T: t }], set = (n, v) => ['va_set', { VAR: n, V: v }], add = (n, v) => ['va_change', { VAR: n, V: v }], say = t => ['lo_sayfor', { T: t, S: 2 }], op = (o, a, b) => [o, { A: a, B: b }], iff = (c, ...d) => ['co_if', { IF: c, DO: d }], rep = (n, ...d) => ['co_repeat', { N: n, DO: d }];
const [TOT, REC, N1, N2] = T.n, [PLUS, MIN, TIMES] = T.words;
const total = [flag, set(TOT, 0), rep(3, q(T.qNum), add(TOT, A)), say(V(TOT))], times = s => [flag, set(TOT, s), rep(3, q(T.qNum), set(TOT, op('op_mul', V(TOT), A))), say(V(TOT))];
const record = (o, s) => [flag, set(REC, s), rep(3, q(T.qNum), iff(op(o, A, V(REC)), set(REC, A))), say(V(REC))];
const three = [flag, q(T.qA), set(N1, A), q(T.qB), set(N2, A), q(T.qWhat)], does = (w, o) => iff(op('op_eq', A, w), say(op(o, V(N1), V(N2))));
CK.fig({ total: () => CK.prog(total), record: () => CK.prog(record('op_gt', 0)), calc: () => CK.prog([...three, does(PLUS, 'op_add'), does(MIN, 'op_sub')]) });
/* Runs the learner's program on its own with these answers: what was said, and how many questions there were. */
const run = (p, ...typed) => { const v = new CauldronVM.VM(p, { on() {} }); let asks = 0; v.start(); for (let i = 0; i < 700; i++) { if (v.asking) { asks++; v.reply(String(typed.length > 1 ? typed.shift() : typed[0])); } v.tick(1 / 30); } return { asks, said: v.log.filter(x => x.k === 'say' && String(x.v).trim()).map(x => String(x.v).trim()) }; };
let last = '', memo = false; const tested = (p, f) => { const k = JSON.stringify(p) + f; if (k !== last) { last = k; memo = f(p); } return memo; };
const nums = s => s.split(/[^0-9]+/).filter(Boolean), gives = (p, want, ...typed) => { const { asks, said } = run(p, ...typed); return asks === 3 && said.length === 1 && nums(said[0]).includes(String(want)); };
const LIST = [[4, 5, 6], [12, 30, 25], [9, 2, 7], [3, 8, 40]], all = f => p => LIST.every(l => gives(p, f(l), ...l)), sum = all(l => l[0] + l[1] + l[2]), prod = all(l => l[0] * l[1] * l[2]), big = all(l => Math.max(...l)), small = all(l => Math.min(...l));
const TOOLS = { cats: ['ev', 'lo', 'co', 'se', 'op', 'va'], only: ['ev_flag', 'lo_sayfor', 'co_repeat', 'co_if', 'se_ask', 'se_answer', 'op_gt', 'op_lt', 'op_eq', 'op_add', 'op_sub', 'op_mul', 'op_join'] };
const at = (spr, vars, code) => CK.stage({ back: spr[2], vars, sprites: [['s', spr[0], spr[1], 0, -50, 170, [code]]] }), DOG = ['dog', CK.W('Dog', 'Hond'), 'class'], CHE = ['cheetah', CK.W('Cheetah', 'Jagluiperd'), 'veld'], ROB = ['robot', 'Robot', 'white'];

/* Explore 1: add up, and multiply */
CK.lab('to-box', { missions: [
  { ...T.m1[0], start: at(DOG, [TOT], [flag, set(TOT, 0), q(T.qNum), add(TOT, A), say(V(TOT))]), tools: TOOLS, vars: [TOT], replies: ['4', '5', '6'], check: r => r.ended && r.uses('co_repeat') > 0 && tested(r.project, sum),
    hint: r => { if (!r.uses('co_repeat')) return T.m1[0].h[0]; const { asks, said } = run(r.project, 4, 5, 6); return asks !== 3 ? T.m1[0].h[1] : said.length !== 1 ? T.m1[0].h[2] : T.m1[0].h[3]; }, sol: [total] },
  { ...T.m1[1], start: at(DOG, [TOT], times(0)), tools: TOOLS, vars: [TOT], replies: ['4', '5', '6'], check: r => r.ended && tested(r.project, prod), hint: () => T.m1[1].h[0], sol: [times(1)] }
] });

/* Explore 2: the biggest and the smallest of three */
CK.lab('re-box', { missions: [
  { ...T.m2[0], start: at(CHE, [REC], [flag, set(REC, 0), rep(3, q(T.qNum)), say(V(REC))]), tools: TOOLS, vars: [REC], replies: ['12', '30', '25'], check: r => r.ended && tested(r.project, big),
    hint: r => !r.uses('co_if') ? T.m2[0].h[0] : !r.uses('op_gt') && !r.uses('op_lt') ? T.m2[0].h[1] : r.uses('va_set') < 2 ? T.m2[0].h[2] : T.m2[0].h[3], sol: [record('op_gt', 0)] },
  { ...T.m2[1], start: at(CHE, [REC], record('op_gt', 0)), tools: TOOLS, vars: [REC], replies: ['12', '30', '25'], check: r => r.ended && tested(r.project, small),
    hint: r => !r.uses('op_lt') ? T.m2[1].h[0] : T.m2[1].h[1], sol: [record('op_lt', 1000)] }
] });

/* Explore 3: the calculator */
const calc = (p, w, f) => [[8, 2], [15, 4]].every(([a, b]) => gives(p, f(a, b), a, b, w)), plus = p => calc(p, PLUS, (a, b) => a + b), minus = p => calc(p, MIN, (a, b) => a - b), mult = p => calc(p, TIMES, (a, b) => a * b), one = does(PLUS, 'op_add'), two = does(MIN, 'op_sub');
CK.lab('ca-box', { missions: [
  { ...T.m3[0], start: at(ROB, [N1, N2], [...three, one]), tools: TOOLS, vars: [N1, N2], replies: ['8', '2', MIN], check: r => r.ended && tested(r.project, p => plus(p) && minus(p)),
    hint: r => r.uses('co_if') < 2 ? T.m3[0].h[0] : !r.uses('op_sub') ? T.m3[0].h[1] : !plus(r.project) ? T.m3[0].h[2] : T.m3[0].h[3], sol: [[...three, one, two]] },
  { ...T.m3[1], start: at(ROB, [N1, N2], [...three, one, two]), tools: TOOLS, vars: [N1, N2], replies: ['8', '2', TIMES], check: r => r.ended && tested(r.project, p => plus(p) && minus(p) && mult(p)),
    hint: r => r.uses('co_if') < 3 ? T.m3[1].h[0] : !r.uses('op_mul') ? T.m3[1].h[1] : T.m3[1].h[2], sol: [[...three, one, two, does(TIMES, 'op_mul')]] }
] });
