const flag = ['ev_flag'], A = ['se_answer'], N = T.names, V = n => ['va_get', { VAR: n }], q = t => ['se_ask', { T: t }], J = (...l) => l.length === 1 ? l[0] : ['op_join', { A: l[0], B: J(...l.slice(1)) }];
CK.fig({
  points: () => CK.prog([flag, ['va_set', { VAR: N[0], V: 0 }]], [['ev_click'], ['va_change', { VAR: N[0], V: 1 }]]),
  profile: () => CK.prog([flag, q(T.q[0]), ['va_set', { VAR: N[2], V: A }], q(T.q[2]), ['va_set', { VAR: N[4], V: A }], ['lo_sayfor', { T: J(V(N[2]), T.is, V(N[4])), S: 3 }]])
});
const TOOLS = { cats: ['ev', 'lo', 'so', 'co', 'se', 'op', 'va'], only: ['ev_flag', 'ev_click', 'lo_sayfor', 'lo_say', 'so_play', 'co_wait', 'co_repeat', 'se_ask', 'se_answer', 'op_join'] };
const values = r => r.log.filter(x => x.k === 'var').map(x => x);

/* Explore 1: count */
const FROG = (code, vars) => CK.stage({ back: 'veld', vars, sprites: [['f', 'frog', CK.W('Frog', 'Padda'), 40, -70, 170, code]] });
CK.lab('co-box', { missions: [
  { ...T.m1[0], start: FROG([[flag], [['ev_click'], ['so_play', { SND: 'boing' }]]], [N[0]]), tools: TOOLS, vars: [N[0]], clicks: ['f', 'f', 'f', 'f', 'f'],
    check: r => { const v = values(r), clicks = r.log.filter(x => x.k === 'click').length; return clicks >= 5 && v.length > 5 && v[0].v == 0 && v[v.length - 1].v == v.length - 1 && r.uses('va_change') > 0; },
    hint: r => !r.uses('va_set') ? T.m1[0].h[0] : !r.uses('va_change') ? T.m1[0].h[1] : r.log.filter(x => x.k === 'click').length < 5 ? T.m1[0].h[2] : T.m1[0].h[3], sol: [[flag, ['va_set', { VAR: N[0], V: 0 }]], [['ev_click'], ['so_play', { SND: 'boing' }], ['va_change', { VAR: N[0], V: 1 }]]] },
  { ...T.m1[1], start: CK.stage({ back: 'space', vars: [N[1]], sprites: [['f', 'rocket', CK.W('Rocket', 'Vuurpyl'), 0, -40, 190, [[flag, ['va_set', { VAR: N[1], V: 0 }]]]]] }), tools: TOOLS, vars: [N[1]],
    check: r => { let k = 1; r.said.forEach(s => { if (s.trim() === String(k)) k++; }); return k > 10 && r.uses('co_repeat') > 0 && r.uses('va_change') > 0; },
    hint: r => !r.uses('co_repeat') ? T.m1[1].h[0] : !r.uses('va_change') ? T.m1[1].h[1] : !r.uses('va_get') ? T.m1[1].h[2] : T.m1[1].h[3], sol: [[flag, ['va_set', { VAR: N[1], V: 0 }], ['co_repeat', { N: 10, DO: [['va_change', { VAR: N[1], V: 1 }], ['lo_sayfor', { T: V(N[1]), S: 1 }]] }]]] }
] });

/* Explore 2: two text variables and one number variable */
const typed = r => r.log.filter(x => x.k === 'answer').map(x => x.v.trim()).filter(Boolean);
CK.lab('pr-box', { missions: [
  { ...T.m2[0], start: CK.stage({ back: 'class', vars: [N[2], N[3]], sprites: [['c', 'child', T.kid, -60, -40, 190, [[flag, q(T.q[0]), ['va_set', { VAR: N[2], V: A }], q(T.q[1]), ['va_set', { VAR: N[3], V: A }], ['lo_sayfor', { T: J(V(N[2]), ' ', V(N[3])), S: 3 }]]]]] }), tools: TOOLS, vars: [N[2], N[3], N[4]], replies: ['Zola', 'Dube', '10'],
    check: r => { const a = typed(r); return a.length >= 3 && r.project.vars.length >= 3 && r.uses('va_set') >= 3 && r.said.some(s => a.slice(0, 3).every(x => s.includes(x)) && !s.includes(a[0] + a[1]) && !s.includes(a[1] + a[2])); },
    hint: r => r.project.vars.length < 3 ? T.m2[0].h[0] : typed(r).length < 3 || r.uses('va_set') < 3 ? T.m2[0].h[1] : T.m2[0].h[2],
    sol: [[flag, q(T.q[0]), ['va_set', { VAR: N[2], V: A }], q(T.q[1]), ['va_set', { VAR: N[3], V: A }], q(T.q[2]), ['va_set', { VAR: N[4], V: A }], ['lo_sayfor', { T: J(V(N[2]), ' ', V(N[3]), T.is, V(N[4])), S: 3 }]]] }
] });

/* Explore 3: text or number? */
G7.sort('so-box', { deck: T.soD.map(d => ({ n: d[0], c: d[1], k: d[2], w: d[3], p: d[4] })), bins: [['t', T.soB[0], 'blue'], ['n', T.soB[1], 'green']], ask: T.soAsk, end: T.soEnd, tip: T.soTip }, T);
