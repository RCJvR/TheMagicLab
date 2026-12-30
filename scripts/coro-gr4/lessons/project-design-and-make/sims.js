const start = ['bd_start'], led = (p, on) => ['bd_led', { PIN: String(p), ON: on ? 'on' : 'off' }], wait = s => ['co_wait', { S: s }], ever = (...b) => ['co_forever', { DO: b }];
const label = (x, y, t, s = 16, c = '#111827', a = 'middle') => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="${a}" fill="${c}" font-family="Arial">${t}</text>`;
const lampBox = (x, y, on) => `<g transform="translate(${x} ${y})"><rect width="44" height="116" rx="12" fill="#14171f" stroke="#fff" stroke-width="2.500"/>${[['r', '#ff4438'], ['y', '#ffc928'], ['g', '#35d06a']].map(([k, f], i) => (on === k ? `<circle cx="22" cy="${22 + i * 36}" r="19" fill="${f}" opacity=".3"/>` : '') + `<circle cx="22" cy="${22 + i * 36}" r="14" fill="${on === k ? f : '#343946'}"/>`).join('')}</g>`;
/* A sketch on squared paper: the traffic light of one road, seen from the front, with its sizes */
const PEN = 'fill="none" stroke="#1f3a63" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"', dim = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#b3261e" stroke-width="2"/>` + (x1 === x2 ? `<path d="M${x1 - 6} ${y1}h12M${x1 - 6} ${y2}h12" stroke="#b3261e" stroke-width="2"/>` : `<path d="M${x1} ${y1 - 6}v12M${x2} ${y1 - 6}v12" stroke="#b3261e" stroke-width="2"/>`);
const unit = x => `<rect x="${x - 22}" y="40" width="44" height="108" rx="6" ${PEN}/>` + [64, 94, 124].map(y => `<circle cx="${x}" cy="${y}" r="10" ${PEN}/>`).join('') + `<path d="M${x - 7} 148V262M${x + 7} 148V262" ${PEN}/><rect x="${x - 58}" y="262" width="116" height="34" ${PEN}/>`;
TK.fill({
  steps: () => TK.svg(560, 170, T.stAria, `<rect width="560" height="170" rx="12" fill="#fff"/>` + T.stP.map((t, i) => { const on = i === 2, x = 74 + i * 137; return `<rect x="${12 + i * 137}" y="${on ? 20 : 34}" width="125" height="${on ? 130 : 112}" rx="12" fill="${on ? '#ffd23f' : '#e5e7eb'}"/>` + label(x, on ? 64 : 72, i + 1, 36) + t.map((l, k) => label(x, (on ? 98 : 100) + k * 22, l)).join(''); }).join('')),
  sketch: () => TK.svg(560, 360, T.skAria, `<rect width="560" height="360" rx="12" fill="#fdfcf5"/><path d="${[...Array(27)].map((_, i) => `M${20 + i * 20} 0V360`).join('')}${[...Array(17)].map((_, i) => `M0 ${20 + i * 20}H560`).join('')}" stroke="#d5e3ee" stroke-width="1"/>` + unit(150) + unit(400) + label(150, 26, T.tuR[0], 18, '#1f3a63') + label(400, 26, T.tuR[1], 18, '#1f3a63') + dim(58, 40, 58, 296) + label(48, 174, '40 cm', 16, '#b3261e', 'middle').replace('<text', '<text transform="rotate(-90 48 174)"') + dim(92, 314, 208, 314) + label(150, 338, '20 cm', 16, '#b3261e') + dim(342, 314, 458, 314) + label(400, 338, '20 cm', 16, '#b3261e') +
    [[205, 98, 175, 94], [205, 204, 160, 204], [220, 282, 210, 280]].map(([x, y, X, Y], i) => `<path d="M${x + 4} ${y - 5}H${X}" stroke="#d97706" stroke-width="2.500"/>` + label(x + 8, y, T.skP[i], 16, '#12305c', 'start')).join('')),
  turns: () => TK.svg(600, 330, T.tuAria, `<rect width="600" height="330" rx="12" fill="#e8f1f8"/>` + T.tuR.map((t, i) => label(52, 82 + i * 138, t, 17)).join('') + [['g', 'r'], ['y', 'r'], ['r', 'r'], ['r', 'g'], ['r', 'y'], ['r', 'r']].map(([a, b], i) => (i % 3 === 2 ? `<rect x="${104 + i * 82}" y="8" width="76" height="314" rx="12" fill="#ffd23f"/>` : '') + lampBox(120 + i * 82, 18, a) + lampBox(120 + i * 82, 154, b) + label(142 + i * 82, 306, i + 1, 22)).join(''))
});

/* Explore 1: what you need */
G7.sort('pa-box', { deck: T.paD.map(d => ({ n: d[0], k: d[1], w: d[2] })), bins: [['y', T.paB[0], 'green'], ['n', T.paB[1], 'pink']], ask: T.paAsk, end: T.paEnd, tip: T.paTip }, T);

/* Explore 2: the order of building */
TK.order('or-box', { steps: T.orS, ask: T.orAsk, not: T.orNot, end: T.orEnd }, T);

/* Explore 3: the program. A state is a row with a 1 for each LED that is on, pin 0 first. A state counts if it lasts longer than .19 s. */
const states = (r, n) => { const out = []; let now = '0'.repeat(n), t0 = 0; r.log.filter(x => x.k === 'led').forEach(x => { if (x.t - t0 > .19) out.push([now, x.t - t0]); t0 = x.t; now = [...now].map((c, i) => i === +x.p ? (x.on ? '1' : '0') : c).join(''); }); return out; };
const twice = (l, pat) => { const p = pat.join(','); return (',' + l.map(x => x[0]).join(',') + ',').includes(',' + p + ',' + p + ','); }, sum = (l, s) => (l.find(x => x[0] === s) || [0, 0])[1];
const three = [['0', 'red'], ['1', 'yellow'], ['2', 'green']], six = [...three, ['3', 'red'], ['4', 'yellow'], ['5', 'green']], tools = ['bd_led', 'co_wait', 'co_forever'];
const road = (r, y, g) => [led(g, 1), wait(3), led(g, 0), led(y, 1), wait(1), led(y, 0), led(r, 1)];
/* Both roads: b is the LED of road B that goes on with the green of road A. gap: a moment in which both roads have red. */
const both = (b, gap) => [[start, ever(led(0, 0), led(2, 1), led(b, 1), wait(3), led(2, 0), led(1, 1), wait(1), led(1, 0), led(0, 1), ...(gap ? [wait(1)] : []), led(3, 0), led(5, 1), wait(3), led(5, 0), led(4, 1), wait(1), led(4, 0), ...(gap ? [led(3, 1), wait(1)] : []))]];
const A = ['001100', '010100'], B = ['100001', '100010'], RR = '100100', two = code => CK.board({ leds: six, code }), clash = l => l.some(([s]) => /1/.test(s.slice(1, 3)) && /1/.test(s.slice(4)));
CK.lab('co-box', { missions: [
  { ...T.m1[0], start: CK.board({ leds: three, look: 'traffic', code: [[start, ever(led(0, 0), led(2, 1), wait(3))]] }), tools,
    check: r => { const l = states(r, 3); return r.uses('co_forever') > 0 && twice(l, ['001', '010', '100']) && sum(l, '001') > sum(l, '010'); },
    hint: r => { const l = states(r, 3), k = l.map(x => x[0]).join(); return !k.includes('010') ? T.m1[0].h[0] : !k.includes('100') ? T.m1[0].h[1] : sum(l, '001') <= sum(l, '010') ? T.m1[0].h[2] : T.m1[0].h[3]; }, sol: [[start, ever(led(0, 0), ...road(0, 1, 2), wait(3))]] },
  { ...T.m1[1], start: two(both(5)), tools, check: r => { const l = states(r, 6); return r.uses('co_forever') > 0 && !clash(l) && twice(l, [...A, ...B]); },
    hint: r => clash(states(r, 6)) ? T.m1[1].h[0] : T.m1[1].h[1], sol: both(3) },
  { ...T.m1[2], start: two(both(3)), tools, check: r => { const l = states(r, 6); return r.uses('co_forever') > 0 && !clash(l) && twice(l, [...A, RR, ...B, RR]); },
    hint: r => { const k = states(r, 6).map(x => x[0]).join(); return clash(states(r, 6)) ? T.m1[1].h[0] : !k.includes(A[1] + ',' + RR) ? T.m1[2].h[0] : !k.includes(B[1] + ',' + RR) ? T.m1[2].h[1] : T.m1[2].h[2]; }, sol: both(3, 1) }
] });
