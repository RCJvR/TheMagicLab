const start = ['bd_start'], led = (p, on) => ['bd_led', { PIN: String(p), ON: on ? 'on' : 'off' }], col = c => ['bd_rgb', { COL: c }], wait = s => ['co_wait', { S: s }], ever = (...b) => ['co_forever', { DO: b }];
const LEDS = [['0', 'red'], ['1', 'yellow'], ['2', 'green']];
/* A pattern as a row of pictures: '101' is red on, yellow off, green on */
const strip = (list, dots) => `<svg viewBox="0 0 ${list.length * 76 + (dots ? 40 : 4)} 176" role="img" aria-label="${T.stAria(list.map(s => T.stS([...s].map(x => x === '1'))))}" data-wide style="display:block;width:${list.length * 76 + 44}px;max-width:100%;height:auto;margin:8px auto 0" data-ml-no-theme>` + list.map((s, i) => `<g transform="translate(${4 + i * 76} 4)"><rect width="66" height="142" rx="12" fill="#14171f" stroke="#64748b" stroke-width="2"/>${[...s].map((x, k) => { const c = ['#ff4438', '#ffc928', '#35d06a'][k], y = 27 + k * 44; return (x === '1' ? `<circle cx="33" cy="${y}" r="21" fill="${c}" opacity=".3"/>` : '') + `<circle cx="33" cy="${y}" r="15" fill="${x === '1' ? c : '#2b303c'}" stroke="${c}" stroke-width="2.5"/>`; }).join('')}<rect x="17" y="148" width="32" height="24" rx="7" fill="#ffd23f"/><text x="33" y="166" font-size="17" font-weight="800" text-anchor="middle" fill="#14151c" font-family="Arial">${i + 1}</text></g>`).join('') + (dots ? [0, 1, 2].map(i => `<circle cx="${list.length * 76 + 12 + i * 11}" cy="75" r="3.6" fill="#94a3b8"/>`).join('') : '') + '</svg>';
CK.fig({
  colours: () => CK.prog([start, ever(col('red'), wait(1), col('green'), wait(1), col('blue'), wait(1))]),
  delays: () => CK.prog([start, ever(led(0, 1), wait(3), led(0, 0), wait(1))]),
  chase: () => `<div class="ck-two">${CK.prog([start, ever(led(0, 1), wait(1), led(0, 0), led(1, 1), wait(1), led(1, 0), led(2, 1), wait(1), led(2, 0))])}<div>${strip(['100', '010', '001'], 1)}</div></div>`
});
/* What the lights showed, and for how long: [[state, seconds], …]. The last one is still going on, so it is left out. */
const states = (r, k) => { const out = []; let now = k === 'rgb' ? 'off' : '000', t0 = 0; r.log.filter(x => x.k === k).forEach(x => { if (x.t - t0 > .03) out.push([now, x.t - t0]); t0 = x.t; now = k === 'rgb' ? x.v : [...now].map((c, i) => i === +x.p ? (x.on ? '1' : '0') : c).join(''); }); return out; };
const seen = l => l.filter(x => x[1] >= .19);
/* Does the list hold this pattern twice in a row, with nothing in between? */
const twice = (l, pat) => { const s = l.map(x => x[0]).join(','), p = pat.join(','); return (',' + s + ',').includes(',' + p + ',' + p + ','); };
const every = r => r.uses('co_forever') > 0;

/* Explore 1: the colour LED */
CK.lab('rg-box', { missions: [
  { ...T.m1[0], start: CK.board({ leds: [], rgb: true, code: [[start, col('red'), wait(1)]] }), tools: ['bd_rgb', 'co_wait', 'co_forever'], check: r => every(r) && twice(seen(states(r, 'rgb')), ['red', 'green', 'blue']),
    hint: r => !every(r) ? T.m1[0].h[0] : r.uses('bd_rgb') < 3 ? T.m1[0].h[1] : r.uses('co_wait') < 3 ? T.m1[0].h[2] : T.m1[0].h[3], sol: [[start, ever(col('red'), wait(1), col('green'), wait(1), col('blue'), wait(1))]] },
  { ...T.m1[1], start: CK.board({ leds: [], rgb: true, code: [[start, ever(col('red'), wait(1), col('green'), wait(1))]] }), tools: ['bd_rgb', 'co_wait', 'co_forever'],
    check: r => { const l = seen(states(r, 'rgb')).filter(x => x[0] !== 'off'), ok = (c, s) => { const m = l.filter(x => x[0] === c); return m.length > 1 && m.every(x => Math.abs(x[1] - s) < .15); }; return every(r) && ok('red', 3) && ok('green', .5); },
    hint: r => { const l = states(r, 'rgb'), t = c => (l.find(x => x[0] === c) || [0, 0])[1]; return Math.abs(t('red') - 3) > .15 ? T.m1[1].h[0] : T.m1[1].h[1]; }, sol: [[start, ever(col('red'), wait(3), col('green'), wait(.5))]] }
] });

/* Explore 2: three patterns to copy */
const PAT = [['100', '010', '001'], ['101', '010'], ['100', '110', '111', '000']], tools3 = ['bd_led', 'co_wait', 'co_forever'];
const copy = i => ({ ...T.m2[i], goal: T.m2[i].goal + strip(PAT[i], 1), tools: tools3, check: r => every(r) && twice(seen(states(r, 'led')), PAT[i]), hint: r => !every(r) ? T.hEver : r.uses('co_wait') < PAT[i].length ? T.hWait(PAT[i].length) : T.m2[i].h[0] });
CK.lab('th-box', { missions: [
  { ...copy(0), start: CK.board({ leds: LEDS, code: [[start, ever(led(0, 1), wait(1), led(0, 0))]] }), sol: [[start, ever(led(0, 1), wait(1), led(0, 0), led(1, 1), wait(1), led(1, 0), led(2, 1), wait(1), led(2, 0))]] },
  { ...copy(1), start: CK.board({ leds: LEDS, code: [[start]] }), sol: [[start, ever(led(0, 1), led(2, 1), led(1, 0), wait(1), led(0, 0), led(2, 0), led(1, 1), wait(1))]] },
  { ...copy(2), start: CK.board({ leds: LEDS, code: [[start]] }), sol: [[start, ever(led(0, 1), wait(1), led(1, 1), wait(1), led(2, 1), wait(1), led(0, 0), led(1, 0), led(2, 0), wait(1))]] }
] });

/* Explore 3: patterns and programs */
const box = h => `<div style="text-align:left">${h}</div>`, PIC = [() => strip(PAT[0], 1), () => box(CK.prog([start, ever(led(0, 1), wait(.2), led(0, 0), wait(.2))])), () => strip(['101', '010'], 1), () => box(CK.prog([start, ever(col('red'), wait(1), col('blue'))])), () => strip(['111', '000'], 1), () => box(CK.prog([start, ever(led(2, 1), wait(1), led(2, 0), wait(4))]))];
G7.cases('re-box', { cases: T.reC.map((c, i) => ({ p: PIC[i](), q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.reAsk, end: T.reEnd, tip: T.reTip }, T);
