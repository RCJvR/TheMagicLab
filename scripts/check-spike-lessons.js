/* Checks the lessons of Spike Spellcaster: every goal can be reached with the sliders, is not reached before the learner does something,
   and the numbers that the text mentions do what it says.   node scripts/check-spike-lessons.js */
const S = global.FollowSim = require('../spike-spellcaster/follow-sim.js'), L = require('../spike-spellcaster/lessons.js'); let bad = 0;
const no = (w, t) => { bad++; console.log(w + ': ' + t); }, run = (s, v) => s.lab ? s.lab.calc(v) : S.run({ white: s.run.white, black: s.run.black, target: v.target, ahead: s.run.ahead ? v.cm * 4 : undefined, track: s.run.track, weak: s.run.weak, speed: v.speed || s.run.speed, steer: s.run.steer(v) });
for (const l of L) l.steps.forEach((s, i) => {
  const w = `${l.id} ${i + 1}`; if (!s.goal) return;
  if (s.spot) { if (s.goal.ok({ light: S.reflection(30) })) no(w, 'done at the start'); if (![...Array(81)].some((_, d) => s.goal.ok({ light: S.reflection(d - 40) }))) no(w, 'cannot be done'); return; }
  if (s.lab?.picks) { const all = [...Array(2 ** s.lab.picks.length)].filter((_, m) => s.goal.ok(run(s, { picks: s.lab.picks.map((_, i) => !!(m >> i & 1)) }))).length; console.log(w, all + ' choices reach the goal'); if (!all || s.goal.ok(run(s, { picks: [] }))) no(w, 'goal'); return; }
  const c0 = (s.run || s.lab).sliders, k = Object.keys(c0), start = Object.fromEntries(k.map(n => [n, c0[n].value]));
  if (s.goal.ok(run(s, start))) no(w, 'done at the start');
  let n = 0, all = 0; const good = [];
  const go = (j, v) => { if (j === k.length) { all++; if (s.goal.ok(run(s, v))) { n++; good.push(JSON.stringify(v)); } return; } const c = c0[k[j]], st = k.length > 1 ? c.step * 2 : c.step; for (let x = c.min; x <= c.max + 1e-9; x += st) go(j + 1, { ...v, [k[j]]: Math.round(x * 100) / 100 }); };
  go(0, {}); console.log(w, `${n} of ${all} settings reach the goal`, good.slice(0, 1 + (k.length < 2) * 20).join(' ')); if (n < (s.lab ? 1 : 2)) no(w, 'too hard');
});
const step = (l, i) => L.find(x => x.id === l).steps[i - 1], is = (t, x) => { if (!x) no('claim', t); };
is('zigzag: a small turn loses the line', run(step('line', 3), { turn: 10 }).lost); is('zigzag: a big turn is slow', run(step('line', 3), { turn: 90 }).time > 20);
is('P 0.3 loses the line', run(step('pid', 2), { p: 0.3 }).lost); is('P 3 shakes', run(step('pid', 2), { p: 3 }).swings > 20);
is('without D the fast robot fails', run(step('pid', 3), { d: 0 }).lost); is('D 6 is jerky', run(step('pid', 3), { d: 6 }).jerk > 3 * run(step('pid', 3), { d: 2 }).jerk);
is('without I the error stays', Math.abs(run(step('pid', 4), { i: 0 }).offset) > 8); is('too much I swings', run(step('pid', 4), { i: 3 }).off > 15);
is('light: 50 fails in a dark room', run(step('light', 1), { target: 50 }).lost); is('light: 30 is best', [10, 20, 40, 50].every(t => { const r = run(step('light', 1), { target: t }), b = run(step('light', 1), { target: 30 }); return !b.lost && (r.lost || r.time > b.time); }));
is('mount: near the wheels it loses the line', run(step('mount', 1), { cm: 1 }).lost);
is('drift: too strong swings', run(step('drive', 2), { k: 10 }).most > 20);
console.log(`${L.length} lessons, ${bad} problems`); process.exit(bad ? 1 : 0);
