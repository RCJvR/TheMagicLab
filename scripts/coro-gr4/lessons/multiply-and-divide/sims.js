const flag = ['ev_flag'], A = ['se_answer'], N = T.names, V = n => ['va_get', { VAR: n }], ask = t => ['se_ask', { T: t }], set = (n, v) => ['va_set', { VAR: n, V: v }], say = (t, s = 3) => ['lo_sayfor', { T: t, S: s }], mul = (a, b) => ['op_mul', { A: a, B: b }], div = (a, b) => ['op_div', { A: a, B: b }], J = (...l) => l.length === 1 ? l[0] : ['op_join', { A: l[0], B: J(...l.slice(1)) }];
const machine = [flag, ask(T.q.table), set(N.number, A), set(N.count, 0), ['co_repeat', { N: 10, DO: [['va_change', { VAR: N.count, V: 1 }], say(mul(V(N.number), V(N.count)), 1)] }]];
CK.fig({
  times: () => CK.prog([flag, ask(T.q.trays), set(N.trays, A), say(mul(V(N.trays), 6))]),
  share: () => CK.prog([flag, ask(T.q.sweets), set(N.sweets, A), ask(T.q.friends), set(N.friends, A), say(div(V(N.sweets), V(N.friends)))]),
  table: () => CK.prog(machine)
});
const only = ['ev_flag', 'lo_sayfor', 'lo_say', 'co_wait', 'co_repeat', 'se_ask', 'se_answer', 'op_add', 'op_sub', 'op_mul', 'op_div', 'op_join'], TOOLS = { cats: ['ev', 'lo', 'co', 'se', 'op', 'va'], only };
const typed = r => r.log.filter(x => x.k === 'answer').map(x => x.v.trim()), num = CauldronVM.num, isNum = v => /^\d+([.,]\d+)?$/.test(v || ''), S = v => String(+v.toFixed(6));
const has = (s, v) => new RegExp('(^|[^0-9.])' + v.replace('.', '\\.') + '($|[^0-9.])').test(s + ' ');

/* Explore 1: one × and one ÷ */
CK.lab('mu-box', { missions: [
  { ...T.m1[0], start: CK.stage({ back: 'veld', vars: [N.trays], sprites: [['h', 'nest-eggs', T.eggs, 0, -60, 180, [[flag, ask(T.q.trays), set(N.trays, A)]]]] }), tools: TOOLS, vars: [N.trays], replies: ['4'],
    check: r => { const [a] = typed(r); return isNum(a) && num(a) > 0 && r.uses('op_mul') > 0 && r.uses('va_get') > 0 && r.said.some(s => has(s, S(num(a) * 6))); },
    hint: r => typed(r).some(x => !isNum(x)) ? T.only : typed(r)[0] === '0' ? T.zero : !r.uses('op_mul') ? T.m1[0].h[0] : !r.uses('va_get') ? T.m1[0].h[1] : T.m1[0].h[2], sol: [[flag, ask(T.q.trays), set(N.trays, A), say(mul(V(N.trays), 6))]] },
  { ...T.m1[1], start: CK.stage({ back: 'class', vars: [N.sweets, N.friends], sprites: [['s', 'sweets', T.sw, 0, -50, 180, [[flag, ask(T.q.sweets), set(N.sweets, A)]]]] }), tools: TOOLS, vars: [N.sweets, N.friends], replies: ['20', '5'],
    check: r => { const [a, b] = typed(r); return isNum(a) && isNum(b) && num(b) > 0 && r.uses('op_div') > 0 && r.said.some(s => has(s, S(num(a) / num(b)))); },
    hint: r => typed(r).some(x => !isNum(x)) ? T.only : typed(r)[1] === '0' ? T.zero : typed(r).length < 2 || r.uses('va_set') < 2 ? T.m1[1].h[0] : !r.uses('op_div') ? T.m1[1].h[1] : T.m1[1].h[2],
    sol: [[flag, ask(T.q.sweets), set(N.sweets, A), ask(T.q.friends), set(N.friends, A), say(div(V(N.sweets), V(N.friends)))]] }
] });

/* Explore 2: the times-table machine, then a party with a name in the sentence */
CK.lab('tb-box', { missions: [
  { ...T.m2[0], start: CK.stage({ back: 'space', vars: [N.number, N.count], sprites: [['r', 'robot', T.rob, 0, -40, 190, [[flag, ask(T.q.table), set(N.number, A), set(N.count, 0), ['co_repeat', { N: 10, DO: [['va_change', { VAR: N.count, V: 1 }]] }]]]]] }), tools: TOOLS, vars: [N.number, N.count], replies: ['7'],
    check: r => { const [a] = typed(r); if (!isNum(a) || num(a) < 2 || !r.uses('op_mul') || !r.uses('co_repeat')) return false; let k = 1; r.said.forEach(s => { if (k <= 10 && has(s, S(num(a) * k))) k++; }); return k > 10; },
    hint: r => typed(r).some(x => !isNum(x)) ? T.only : typed(r).some(x => num(x) < 2) ? T.m2[0].h[3] : !r.uses('op_mul') ? T.m2[0].h[0] : r.said.length < 5 ? T.m2[0].h[1] : T.m2[0].h[2], sol: [machine] },
  { ...T.m2[1], start: CK.stage({ back: 'beach', vars: [N.name, N.guests, N.each, N.total], sprites: [['c', 'birthday-cake', T.cake, 0, -50, 180, [[flag, ask(T.q.name), set(N.name, A), ask(T.q.guests), set(N.guests, A), ask(T.q.each), set(N.each, A)]]]] }), tools: TOOLS, vars: [N.name, N.guests, N.each, N.total], replies: ['Naledi', '8', '3'],
    check: r => { const [n, a, b] = typed(r); if (!n || !isNum(a) || !isNum(b)) return false; const t = S(num(a) * num(b)); return r.uses('op_mul') > 0 && r.uses('va_set') >= 4 && r.said.some(s => s.includes(n) && !s.includes(n + t) && s.length > n.length + t.length + 3 && has(s.replace(n, ' '), t)); },
    hint: r => typed(r).slice(1).some(x => !isNum(x)) ? T.only : !r.uses('op_mul') ? T.m2[1].h[0] : r.uses('va_set') < 4 ? T.m2[1].h[1] : !r.uses('op_join') ? T.m2[1].h[2] : T.m2[1].h[3],
    sol: [[flag, ask(T.q.name), set(N.name, A), ask(T.q.guests), set(N.guests, A), ask(T.q.each), set(N.each, A), set(N.total, mul(V(N.guests), V(N.each))), say(J(V(N.name), T.needs, V(N.total), T.sweets))]] }
] });

/* Explore 3: which operator? */
G7.cases('op-box', { cases: T.opC.map(c => ({ p: c[4], q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.opAsk, end: T.opEnd, tip: T.opTip }, T);
