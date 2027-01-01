const { S, board, trial, shown, prog, fig } = CK;
const bd = (o, ...code) => board(Object.assign({ matrix: true, code }, o)), A = [S.btn('A'), S.icon('happy'), S.note('C'), S.note('E'), S.note('G')], Z = [S.shake, S.icon('surprised'), S.wait(1), S.icon('asleep')], wag = S.rep(4, S.servo('45'), S.wait(.3), S.servo('135'), S.wait(.3));
const go = (r, b) => trial(r.project, { secs: 12, events: [[.5, 'button', b]] }), okA = r => { const t = go(r, 'A'); return shown(t)[0] === 'happy' && t.log.filter(x => x.k === 'tone').length === 3; }, TT = ['bd_button', 'bd_shake', 'bd_icon', 'bd_note', 'co_wait', 'bd_str'];
const fright = r => { const l = go(r, 'shake').log.filter(x => x.k === 'scr'); return l.length === 2 && l[0].v === 'surprised' && l[1].v === 'asleep' && l[1].t - l[0].t > .95; }, turns = r => go(r, 'B').log.filter(x => x.k === 'servo');
fig({ both: () => prog(A, Z), wag: () => prog([S.btn('B'), wag]) });
CK.labs('b2', T.m2, [
  { start: bd({}, [S.btn('A')]), tools: TT, buttons: ['A'], check: r => r.log.some(x => x.k === 'tone') && okA(r), hint: r => shown(go(r, 'A'))[0] !== 'happy' ? 0 : 1, sol: [A] },
  { start: bd({}, A), tools: TT, buttons: ['shake'], check: r => r.log.some(x => x.k === 'button' && x.v === 'shake') && fright(r) && okA(r), hint: r => !shown(go(r, 'shake')).length ? 0 : !fright(r) ? 1 : 2, sol: [A, Z] }
]);
CK.labs('b3', T.m3, [{ start: bd({ servo: true }, [S.btn('B'), S.servo('45'), S.wait(.3)]), tools: ['bd_servo', 'co_wait', 'co_repeat', 'bd_icon', 'bd_note'], buttons: ['B'], check: r => { const l = turns(r); return r.log.some(x => x.k === 'servo') && l.length === 8 && l.every((x, i) => +x.v === (i % 2 ? 135 : 45)) && l.every((x, i) => !i || x.t - l[i - 1].t > .08); }, hint: r => { const l = turns(r); return !l.some(x => +x.v === 135) || !l.some(x => +x.v === 45) ? 0 : l.some((x, i) => i && x.t - l[i - 1].t <= .08) ? 1 : 2; }, sol: [[S.btn('B'), wag]] }]);
CK.steps('b1', T.o1, T);
