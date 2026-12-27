const flag = ['ev_flag'], A = ['se_answer'], V = n => ['va_get', { VAR: n }], N = T.names;
CK.fig({
  ask: () => CK.prog([flag, ['se_ask', { T: T.q[0] }], ['lo_sayfor', { T: A, S: 2 }]]),
  join: () => CK.prog([flag, ['se_ask', { T: T.q[0] }], ['lo_sayfor', { T: ['op_join', { A: T.hello, B: A }], S: 2 }]]),
  store: () => CK.prog([flag, ['se_ask', { T: T.q[0] }], ['va_set', { VAR: N[0], V: A }], ['se_ask', { T: T.q[1] }], ['va_set', { VAR: N[1], V: A }]])
});
const OWL = (code, vars) => CK.stage({ back: 'night', vars, sprites: [['o', 'owl', CK.W('Owl', 'Uil'), -60, -30, 170, code]] });
const typed = r => r.log.filter(x => x.k === 'answer').map(x => x.v.trim()).filter(Boolean);
/* Is a in the sentence as a word of its own? "HelloZola" is not good enough. */
const word = (s, a) => { const i = s.indexOf(a); return i >= 0 && (i === 0 || /[\s.,!?:;"'“”‘’(-]/.test(s[i - 1])) && (i + a.length === s.length || /[\s.,!?:;"'“”‘’)-]/.test(s[i + a.length])); };

/* Explore 1: ask, answer, join */
CK.lab('as-box', { missions: [
  { ...T.m1[0], start: OWL([[flag, ['se_ask', { T: T.q[0] }]]]), tools: ['se_ask', 'lo_sayfor', 'se_answer'], check: r => typed(r).some(a => r.said.some(s => s.trim() === a)) && r.uses('se_answer') > 0, hint: r => !typed(r).length ? T.m1[0].h[0] : !r.uses('se_answer') ? T.m1[0].h[1] : T.m1[0].h[2], sol: [[flag, ['se_ask', { T: T.q[0] }], ['lo_sayfor', { T: A, S: 2 }]]] },
  { ...T.m1[1], start: OWL([[flag, ['se_ask', { T: T.q[0] }], ['lo_sayfor', { T: A, S: 2 }]]]), tools: ['se_ask', 'lo_sayfor', 'se_answer', 'op_join'], check: r => r.uses('op_join') > 0 && typed(r).some(a => r.said.some(s => s.trim() !== a && word(s, a))), hint: r => !r.uses('op_join') ? T.m1[1].h[0] : typed(r).some(a => r.said.some(s => s !== a && s.includes(a))) ? T.m1[1].h[1] : T.m1[1].h[2], sol: [[flag, ['se_ask', { T: T.q[0] }], ['lo_sayfor', { T: ['op_join', { A: T.hello, B: A }], S: 2 }]]] }
] });

/* Explore 2: make variables */
const TOOLS = { cats: ['ev', 'lo', 'se', 'op', 'va'], only: ['ev_flag', 'lo_sayfor', 'lo_say', 'se_ask', 'se_answer', 'op_join'] }, q = t => ['se_ask', { T: t }];
CK.lab('va-box', { missions: [
  { ...T.m2[0], start: OWL([[flag, q(T.q[0]), q(T.q[1]), ['lo_sayfor', { T: A, S: 2 }]]]), tools: TOOLS, vars: [N[0]], replies: ['Zola', T.cat],
    check: r => { const a = typed(r), i = r.log.map(x => x.k).lastIndexOf('answer'); return a.length >= 2 && r.uses('va_get') > 0 && r.log.slice(i).some(x => x.k === 'say' && String(x.v).includes(a[0])); },
    hint: r => !r.project.vars.length ? T.m2[0].h[0] : !r.uses('va_set') ? T.m2[0].h[1] : !r.uses('va_get') ? T.m2[0].h[2] : T.m2[0].h[3], sol: [[flag, q(T.q[0]), ['va_set', { VAR: N[0], V: A }], q(T.q[1]), ['lo_sayfor', { T: V(N[0]), S: 2 }]]] },
  { ...T.m2[1], start: OWL([[flag, q(T.q[2]), q(T.q[3])]]), tools: TOOLS, vars: [N[0], N[2]], replies: ['Zola', 'Dube'],
    check: r => { const a = typed(r); return a.length >= 2 && r.project.vars.length >= 2 && r.uses('va_set') >= 2 && r.said.some(s => word(s, a[0]) && word(s, a[1]) && s.indexOf(a[0]) < s.lastIndexOf(a[1])); },
    hint: r => { const a = typed(r); return r.project.vars.length < 2 || r.uses('va_set') < 2 ? T.m2[1].h[0] : !r.uses('op_join') ? T.m2[1].h[1] : a.length > 1 && r.said.some(s => s.includes(a[0] + a[1])) ? T.m2[1].h[2] : T.m2[1].h[3]; },
    sol: [[flag, q(T.q[2]), ['va_set', { VAR: N[0], V: A }], q(T.q[3]), ['va_set', { VAR: N[2], V: A }], ['lo_sayfor', { T: ['op_join', { A: ['op_join', { A: V(N[0]), B: ' ' }], B: V(N[2]) }], S: 3 }]]] }
] });

/* Explore 3: read a program */
const say = t => ['lo_sayfor', { T: t, S: 2 }], P = [
  [flag, q(T.q[0]), say(A)], [flag, q(T.q[0]), say(['op_join', { A: T.hello, B: A }])], [flag, q(T.q[0]), say(['op_join', { A: T.hello.trim(), B: A }])],
  [flag, q(T.q[0]), q(T.q[1]), say(A)], [flag, q(T.q[0]), ['va_set', { VAR: N[0], V: A }], q(T.q[1]), say(V(N[0]))], [flag, q(T.q[0]), say(T.word)]
];
G7.cases('re-box', { cases: T.reC.map((c, i) => ({ p: `<div style="text-align:left">${CK.prog(P[i])}</div>`, q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.reAsk, end: T.reEnd, tip: T.reTip }, T);
