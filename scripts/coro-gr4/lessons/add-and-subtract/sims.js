const flag = ['ev_flag'], A = ['se_answer'], N = T.names, V = n => ['va_get', { VAR: n }], ask = t => ['se_ask', { T: t }], set = (n, v) => ['va_set', { VAR: n, V: v }], say = (t, s = 3) => ['lo_sayfor', { T: t, S: s }], add = (a, b) => ['op_add', { A: a, B: b }], sub = (a, b) => ['op_sub', { A: a, B: b }], J = (...l) => l.length === 1 ? l[0] : ['op_join', { A: l[0], B: J(...l.slice(1)) }];
CK.fig({
  plus: () => CK.prog([flag, say(add(3, 4), 2)]),
  left: () => CK.prog([flag, ask(T.q.money), set(N.money, A), ask(T.q.price), set(N.price, A), say(sub(V(N.money), V(N.price)))]),
  both: () => CK.prog([set(N.left, sub(V(N.money), V(N.price))), say(J(V(N.name), T.has, V(N.left), T.over))])
});
const TOOLS = { cats: ['ev', 'lo', 'co', 'se', 'op', 'va'], only: ['ev_flag', 'lo_sayfor', 'lo_say', 'co_wait', 'se_ask', 'se_answer', 'op_add', 'op_sub', 'op_join'] };
const typed = r => r.log.filter(x => x.k === 'answer').map(x => x.v.trim()), num = CauldronVM.num, isNum = v => /^\d+([.,]\d+)?$/.test(v), S = v => String(+v.toFixed(6));
const has = (s, v) => new RegExp('(^|[^0-9.])' + v.replace('.', '\\.').replace('-', '\\-') + '($|[^0-9])').test(s);

/* Explore 1: one sum with two variables */
CK.lab('ad-box', { missions: [
  { ...T.m1[0], start: CK.stage({ back: 'veld', vars: [N.one, N.two], sprites: [['h', 'hen-house', T.hen, 0, -50, 200, [[flag, ask(T.q.one), set(N.one, A), ask(T.q.two), set(N.two, A)]]]] }), tools: TOOLS, vars: [N.one, N.two], replies: ['12', '7'],
    check: r => { const [a, b] = typed(r); return isNum(a) && isNum(b) && r.uses('op_add') > 0 && r.said.some(s => has(s, S(num(a) + num(b)))); },
    hint: r => typed(r).some(x => !isNum(x)) ? T.only : !r.uses('op_add') ? T.m1[0].h[0] : r.uses('va_get') < 2 ? T.m1[0].h[1] : !r.said.length ? T.m1[0].h[2] : T.m1[0].h[3],
    sol: [[flag, ask(T.q.one), set(N.one, A), ask(T.q.two), set(N.two, A), say(add(V(N.one), V(N.two)))]] },
  { ...T.m1[1], start: CK.stage({ back: 'street', vars: [N.money, N.price], sprites: [['c', 'child', T.kid, -40, -40, 190, [[flag, ask(T.q.money), set(N.money, A)]]]] }), tools: TOOLS, vars: [N.money, N.price], replies: ['20', '12'],
    check: r => { const [a, b] = typed(r); return isNum(a || '') && isNum(b || '') && r.uses('op_sub') > 0 && r.said.some(s => has(s, S(num(a) - num(b)))); },
    hint: r => typed(r).some(x => !isNum(x)) ? T.only : typed(r).length < 2 || r.uses('va_set') < 2 ? T.m1[1].h[0] : !r.uses('op_sub') ? T.m1[1].h[1] : r.uses('va_get') < 2 ? T.m1[1].h[2] : T.m1[1].h[3],
    sol: [[flag, ask(T.q.money), set(N.money, A), ask(T.q.price), set(N.price, A), say(sub(V(N.money), V(N.price)))]] }
] });

/* Explore 2: a whole sentence, with a name */
CK.lab('sh-box', { missions: [
  { ...T.m2[0], start: CK.stage({ back: 'street', vars: [N.name, N.money, N.price, N.left], sprites: [['t', 'robot', T.till, 30, -40, 200, [[flag, ask(T.q.name), set(N.name, A), ask(T.q.money), set(N.money, A), ask(T.q.price), set(N.price, A)]]]] }), tools: TOOLS, vars: [N.name, N.money, N.price, N.left], replies: ['Zola', '50', '35'],
    check: r => { const [n, a, b] = typed(r); return !!n && isNum(a || '') && isNum(b || '') && r.uses('op_sub') > 0 && r.uses('va_set') >= 4 && r.said.some(s => s.includes(n) && !s.includes(n + 'R') && !s.includes(n + S(num(a) - num(b))) && s.length > n.length + 3 && has(s.replace(n, ' '), S(num(a) - num(b)))); },
    hint: r => typed(r).slice(1).some(x => !isNum(x)) ? T.only : !r.uses('op_sub') ? T.m2[0].h[0] : r.uses('va_set') < 4 ? T.m2[0].h[1] : !r.uses('op_join') ? T.m2[0].h[2] : T.m2[0].h[3],
    sol: [[flag, ask(T.q.name), set(N.name, A), ask(T.q.money), set(N.money, A), ask(T.q.price), set(N.price, A), set(N.left, sub(V(N.money), V(N.price))), say(J(V(N.name), T.has, V(N.left), T.over))]] }
] });

/* Explore 3: run it in your head */
const P = [[flag, say(add(6, 5), 2)], [flag, say(J('6', '5'), 2)], [flag, set(N.points, 10), set(N.points, sub(V(N.points), 4)), say(V(N.points), 2)], [flag, set(N.one, 8), set(N.two, 3), say(add(V(N.one), V(N.one)), 2)], [flag, set(N.one, 9), set(N.two, 2), say(sub(V(N.one), V(N.two)), 2)]];
G7.cases('re-box', { cases: T.reC.map((c, i) => ({ p: `<div style="text-align:left">${CK.prog(P[i])}</div>`, q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.reAsk, end: T.reEnd, tip: T.reTip }, T);
