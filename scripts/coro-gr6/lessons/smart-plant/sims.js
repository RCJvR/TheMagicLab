const { S, board, trial, fig } = CK;
const P = '0', Q = '1', F = '2', bd = (...c) => board({ leds: [[P, 'blue'], [Q, 'yellow'], [F, 'green']], sense: { moist: 70, light: 180, temp: 22 }, code: [[S.on, ...c]] }), PL = [[P, 'blue'], [Q, 'yellow'], [F, 'green']], w = S.wait(.1), one = (c, p) => S.ie(c, [S.led(p, 1)], [S.led(p, 0)]), A = one(S.lt(S.moist, '60'), P), B = one(S.lt(S.light, '100'), Q), C = one(S.gt(S.temp, '25'), F);
/* Good weather first, then the weather we ask about: what is on at the end? */
const end = (r, moist, light, temp, start = [20, 20, 40]) => { const ev = (t, l) => ['moist', 'light', 'temp'].map((k, i) => [t, 'sense', k, l[i]]), v = trial(r.project, { secs: 2, events: [...ev(.1, start), ...ev(.9, [moist, light, temp])] }).vm.pins; return [P, Q, F].map(p => v[p] ? 1 : 0); };
const CASES = [[59, 180, 22], [60, 180, 22], [20, 20, 40], [90, 99, 20], [90, 100, 26], [30, 99, 25], [30, 200, 30], [80, 50, 30]], fits = (r, n) => CASES.every(q => { const e = end(r, ...q), f = end(r, ...q, [90, 200, 10]), want = [q[0] < 60, q[1] < 100, q[2] > 25].map(Number); return [0, 1, 2].slice(0, n).every(i => e[i] === want[i] && f[i] === want[i]); }), runs = r => r.vm.t > .5 && !r.ended;
fig({ one: () => CK.progAs(PL, [S.on, S.fe(A)]), three: () => CK.progAs(PL, [S.on, S.fe(A, B, C)]) });
CK.labs('b1', T.m1, [
  { start: bd(S.fe(w)), tools: ['co_ifelse', 'op_lt', 'bd_moist', 'bd_led'], check: r => runs(r) && fits(r, 1), hint: r => !end(r, 30, 180, 22)[0] ? 0 : 1, sol: [[S.on, S.fe(A, w)]] },
  { start: bd(S.fe(A, w)), tools: ['co_ifelse', 'op_lt', 'bd_light', 'bd_led'], check: r => runs(r) && fits(r, 2), hint: r => !end(r, 90, 20, 22)[1] && !end(r, 20, 20, 22)[1] ? 0 : end(r, 90, 220, 22)[1] ? 1 : 2, sol: [[S.on, S.fe(A, B, w)]] },
  { start: bd(S.fe(A, B, w)), tools: ['co_ifelse', 'op_gt', 'bd_temp', 'bd_led'], check: r => runs(r) && fits(r, 3), hint: r => !end(r, 90, 220, 35)[2] ? 0 : end(r, 90, 220, 20)[2] || end(r, 90, 220, 25)[2] ? 1 : 2, sol: [[S.on, S.fe(A, B, C, w)]] }
]);
CK.sorter('b2', T.o2, T);
CK.quiz('b3', T.o3, T, [0,0,"traffic-light",0,0]);
