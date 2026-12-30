const { C, rect, text, arrow } = TK;
TK.fill({ ipo: () => {
  const b = (x, y, w, t, s, c) => rect(x, y, w, 74, c, 'rx="10"') + text(x + w / 2, y + 32, t, 18, '#111827') + text(x + w / 2, y + 56, s, 15, '#111827');
  return TK.svg(560, 238, T.ipAria, b(14, 24, 152, T.ipB[0], T.ipS[0], '#7dd3a0') + b(204, 24, 152, T.ipB[1], T.ipS[1], '#ffd23f') + b(394, 24, 152, T.ipB[2], T.ipS[2], '#8ec5ff') + b(204, 148, 152, T.ipB[3], T.ipS[3], '#f9a8d4') + arrow(170, 61, 200, 61, C.ink, 5) + arrow(360, 61, 390, 61, C.ink, 5) + arrow(262, 102, 262, 144, C.ink, 5) + arrow(298, 144, 298, 102, C.ink, 5));
} });

G7.sort('fi-box', { deck: T.fiD.map(d => ({ n: d[0], k: d[1], w: d[2], p: d[3] })), bins: [['y', T.fiB[0], 'green'], ['n', T.fiB[1], 'pink']], ask: T.fiAsk, end: T.fiEnd, tip: T.fiTip }, T);
G7.sort('ha-box', { deck: T.haD.map(d => ({ n: d[0], k: d[1], w: d[2] })), bins: [['h', T.haB[0], 'yellow'], ['s', T.haB[1], 'blue']], ask: T.haAsk, end: T.haEnd, tip: T.haTip }, T);
G7.sort('ip-box', { deck: T.ipD.map(d => ({ n: d[0], k: d[1], w: d[2] })), bins: [['i', T.ipB[0], 'green'], ['p', T.ipB[1], 'yellow'], ['o', T.ipB[2], 'blue'], ['s', T.ipB[3], 'pink']], ask: T.ipAsk, end: T.ipEnd, tip: T.ipTip }, T);

/* Explore 4: the tuck shop. A vetkoek costs R5. The check runs the program with different answers. */
const flag = ['ev_flag'], ask = ['se_ask', { T: T.giQ }], ans = ['se_answer'], five = ['op_mul', { A: ans, B: 5 }], say = x => ['lo_sayfor', { T: x, S: 2 }], iff = (c, a, b) => ['co_ifelse', { IF: c, DO: a, ELSE: b }];
const shop = code => CK.stage({ back: 'street', sprites: [['c', 'child', CK.W('Seller', 'Verkoper'), -120, -70, 150, [code]]] }), out = (r, a) => CK.trial(r.project, { type: [a], secs: 20 }).said.join(' '), num = (t, n) => new RegExp('(^|[^0-9])' + n + '([^0-9]|$)').test(t);
const safe = r => { const a = out(r, 'four').trim(), b = out(r, '500'); return a.length > 2 && !num(a, 0) && b.length > 2 && !num(b, 2500); }, right = r => num(out(r, '4'), 20) && num(out(r, '7'), 35);
CK.lab('gi-box', { missions: [
  { ...T.m4[0], start: shop([flag, ask, say(ans)]), tools: ['lo_sayfor', 'se_ask', 'se_answer', 'op_mul', 'op_join'], replies: ['4'], check: r => r.ended && right(r),
    hint: r => !r.uses('op_mul') ? T.m4[0].h[0] : T.m4[0].h[1], sol: [[flag, ask, say(five)]] },
  { ...T.m4[1], start: shop([flag, ask, say(five)]), tools: ['lo_sayfor', 'se_ask', 'se_answer', 'op_mul', 'op_lt', 'co_ifelse'], replies: ['4'], check: r => { return r.ended && right(r) && safe(r); },
    hint: r => !r.uses('co_ifelse') ? T.m4[1].h[0] : !r.uses('op_lt') ? T.m4[1].h[1] : !right(r) ? T.m4[1].h[2] : T.m4[1].h[3], sol: [[flag, ask, iff(['op_lt', { A: ans, B: 50 }], [say(five)], [say(T.giNo)])]] }
] });
