const F = T.fruit, READ = { A1: T.rd[0], B1: T.rd[1], C1: T.rd[2], A2: 'Lerato', B2: 4, C2: 6, A3: 'Ben', B3: 7, C3: 3, A4: 'Aisha', B4: 5, C4: 8 }, bold = { b: true };
CK.fig({
  cells: () => CK.sheetPic({ ...READ, A1: [T.rd[0], bold], B1: [T.rd[1], bold], C1: [T.rd[2], bold] }, 3, 4, ['B', '3', 'B3'], T.ceAria),
  chart: () => CK.bars(['Lerato', 'Ben', 'Aisha'], [4, 7, 5], T.baT, T.baAria),
  formula: () => CK.sheetPic({ A1: [T.sh4[0], bold], B1: [T.sh4[1], bold], C1: [T.sh4[2], bold], A2: 45, B2: 12, C2: '=A2+B2' }, 3, 2, ['A2', 'B2'], T.foAria)
});

/* Explore 1: fill in, format, and watch the chart */
CK.sheet('ta-box', { cols: 3, rows: 6, look: true, at: 'B3', cells: { A1: F[0], B1: F[1], A2: F[2], B2: 8, A3: F[3], A4: F[4], B4: 5, A5: F[5], B5: 10 }, chart: { names: 'A2:A5', nums: 'B2:B5', title: T.taT }, todo: T.taTodo, done: T.taDone,
  check: s => { const h = ['A1', 'B1'].map(s.style); return [s.val('B3') === 12, h.every(x => x.b), h.every(x => (x.c && x.c !== '#111827') && x.z > 18), h.every(x => x.al === 'center'), s.refs('A1:B5').every(r => s.style(r).bd)]; },
  tell: (r, s) => r === 'B3' && s.raw(r) && s.val(r) !== 12 ? T.taB3 : '' }, T);

/* Explore 2: add and subtract */
const sum = (s, r, op) => { const y = r.slice(1), t = s.raw(r).toUpperCase().replace(/\s/g, ''), a = s.val('A' + y), b = s.val('B' + y); return t[0] === '=' && t.includes('A' + y) && t.includes('B' + y) && s.val(r) === (op === '+' ? a + b : a - b); };
CK.sheet('su-box', { cols: 4, rows: 5, at: 'C2', cells: { A1: [T.sh4[0], bold], B1: [T.sh4[1], bold], C1: [T.sh4[2], bold], D1: [T.sh4[3], bold], A2: 45, B2: 12, A3: 130, B3: 75, A4: 268, B4: 159 }, todo: T.suTodo, done: T.suDone,
  check: s => { const ok = r => sum(s, r, r[0] === 'C' ? '+' : '-'), top = ok('C2') && ok('D2'); return [ok('C2'), ok('D2'), ['C3', 'D3', 'C4', 'D4'].every(ok), top && s.val('A2') === 100]; },
  tell: (r, s) => { if (!/^[CD][234]$/.test(r) || !s.raw(r)) return ''; return s.raw(r)[0] !== '=' ? T.suPlain : !sum(s, r, r[0] === 'C' ? '+' : '-') ? T.suWrong(r, r[0] === 'C') : ''; } }, T);

/* Explore 3: cells and formulas */
const pic = hot => CK.sheetPic(READ, 3, 4, hot || [], T.rdAria);
G7.cases('re-box', { cases: T.reC.map((c, i) => ({ p: i === 5 ? `<div class="ck-chart">${CK.bars(['Lerato', 'Ben', 'Aisha'], [6, 3, 8], T.baT2, T.baAria2)}</div>` : pic(), q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.reAsk, end: T.reEnd, tip: T.reTip }, T);
