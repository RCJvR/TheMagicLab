const { $ } = CK, start = ['bd_start'], led = (p, on) => ['bd_led', { PIN: String(p), ON: on ? 'on' : 'off' }], wait = s => ['co_wait', { S: s }], ever = (...b) => ['co_forever', { DO: b }];
const label = (x, y, t, s = 16, c = '#111827', a = 'middle') => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="${a}" fill="${c}" font-family="Arial">${t}</text>`;
/* The path of one LED. f: what is wrong ('' nothing, 'res' no resistor, 'rev' the LED is the wrong way round, 'gnd' no way back, 'pin' the wrong pin). names: with labels */
const PATH = (f, names) => {
  const lit = !f, ps = [120, 170, 220, 270], pin = f === 'pin' ? 1 : 0, L = f === 'rev' ? [226, 194] : [194, 226], wire = (d, c) => `<path d="${d}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, x0 = ps[pin];
  return `<rect width="420" height="300" rx="12" fill="#e8f1f8"/><rect x="80" y="216" width="260" height="72" rx="12" fill="#0e5a50"/>` + ['2', '1', '0', 'GND'].map((n, i) => label(ps[i] + (i > 2 ? 20 : 0), 274, n, 18, '#fff')).join('') +
    wire(`M${x0} 236V196H92V${f === 'res' ? 104 : 178}`, '#2c9447') + (f === 'res' ? '' : `<path d="M92 178V104" stroke="#8b929c" stroke-width="4"/><rect x="80" y="118" width="24" height="46" rx="7" fill="#c9a36b" stroke="#7c5031" stroke-width="2"/><path d="M80 128H104M80 140H104M80 152H104" stroke="#a3432f" stroke-width="3.500"/>`) + wire('M92 104H194', '#2c9447') +
    (f === 'gnd' ? wire('M226 104H300', '#2b3240') + '<path d="M290 92l22 24M312 92l-22 24" stroke="#c0262d" stroke-width="5" stroke-linecap="round"/>' : wire('M226 104H326V200H290V236', '#2b3240')) +
    `<path d="M${L[0]} 62V${104}" stroke="#8b929c" stroke-width="4"/><path d="M${L[0]} 62V78H${L[0]}" stroke="#8b929c" stroke-width="4"/><path d="M${L[0]} 104v14" stroke="#8b929c" stroke-width="4"/><path d="M${L[1]} 62V104" stroke="#8b929c" stroke-width="4"/>` + (lit ? '<circle cx="210" cy="44" r="42" fill="#35d06a" opacity=".3"/>' : '') + `<path d="M186 62V40a24 24 0 0 1 48 0V62Z" fill="${lit ? '#35d06a' : '#1d5a34'}" stroke="#14312a" stroke-width="2.500"/><rect x="182" y="58" width="56" height="8" rx="2" fill="${lit ? '#2bb35a' : '#174a2a'}"/>` +
    ps.map(x => `<circle cx="${x + (x === 270 ? 20 : 0)}" cy="240" r="9" fill="#e4b84a" stroke="#14312a" stroke-width="2.500"/>`).join('') + label(L[0] + (f === 'rev' ? 8 : -8), 136, T.leg[0], 15, '#12305c', f === 'rev' ? 'start' : 'end') + label(L[1] + (f === 'rev' ? -8 : 8), 124, T.leg[1], 15, '#12305c', f === 'rev' ? 'end' : 'start') +
    (names ? label(20, 88, T.paN[0], 16, '#12305c', 'start') + label(260, 36, T.paN[1], 16, '#12305c', 'start') + label(333, 164, T.paN[2], 15, '#12305c', 'start') : '');
};
TK.fill({ path: () => TK.svg(420, 300, T.paAria, PATH('', 1)) });
CK.fig({ safe: () => CK.prog([start, led(0, 1), led(3, 1), wait(2), ever(['co_wait', { S: '…' }])]) });

/* Explore 1: is this circuit right? */
G7.cases('pa-box', { cases: T.paC.map(c => ({ p: `<svg viewBox="0 0 420 300" data-wide role="img" aria-label="${T.paAria2}" style="width:100%;max-width:380px;height:auto" data-ml-no-theme>${PATH(c[4])}</svg>`, q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.paAsk, end: T.paEnd, tip: T.paTip }, T);

/* Explore 2: four robots, each with one fault. dead: the lights that stay off (0 to 5), or 'all'. The cause has the same number as the test that finds it. */
{
  const DEAD = [[1], [5], [0, 1, 2, 3, 4, 5], [3]], CAUSE = [1, 2, 0, 3], C = ['#ff4438', '#ffc928', '#35d06a'], root = $('fa-box'); let n = 0, seen = [], done = false, tries = 0;
  const lamp = (x, y, k) => `<rect x="${x}" y="${y}" width="58" height="150" rx="13" fill="#14171f"/>` + C.map((c, i) => { const off = DEAD[n].includes(k + i) && !done; return `<circle cx="${x + 29}" cy="${y + 29 + i * 46}" r="18" fill="${off ? '#343946' : c}"/>` + (off && DEAD[n].length < 6 ? `<circle cx="${x + 29}" cy="${y + 29 + i * 46}" r="24" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/>` : ''); }).join('') + `<rect x="${x + 23}" y="${y + 150}" width="12" height="50" fill="#8a929e"/><rect x="${x - 21}" y="${y + 198}" width="100" height="24" rx="3" fill="#c9a36b" stroke="#7c5031" stroke-width="2.500"/>`;
  const draw = () => {
    root.innerHTML = `<div class="ck-box"><b>${T.faR(n + 1)}</b><span>${T.faSee[n]}</span><div class="stage wide" data-ml-no-theme><svg viewBox="0 0 420 276" role="img" aria-label="${T.faSee[n]}" style="max-width:420px;width:100%;height:auto"><rect width="420" height="276" fill="#dcecf7"/>${lamp(100, 18, 0) + lamp(262, 18, 3) + label(129, 265, T.road[0], 18) + label(291, 265, T.road[1], 18)}</svg></div>
      <b>${T.faTestL}</b><div class="ck-bar">${T.faTest.map((t, i) => `<button type="button" data-t="${i}" aria-pressed="${seen.includes(i)}">${t}</button>`).join('')}</div>${seen.length ? `<ul style="margin:0;padding-left:1.2em;font-size:18px;line-height:1.5">${seen.map(i => `<li><b>${T.faTest[i]}:</b> ${T.faRes[n][i]}</li>`).join('')}</ul>` : ''}
      <b>${T.faWhyL}</b><div class="ck-bar">${T.faWhy.map((t, i) => `<button type="button" data-w="${i}" ${done ? 'disabled' : ''}>${t}</button>`).join('')}</div><div class="s-fb info" id="fa-fb" aria-live="polite"></div>${done && n < DEAD.length - 1 ? `<div class="row"><button type="button" class="btn primary" data-next>${T.faNext}</button></div>` : ''}</div>`;
  };
  const go = (sel, c, h) => { draw(); TK.say('fa-fb', c, h); const b = root.querySelector(sel); if (b && !b.disabled) b.focus({ preventScroll: true }); };
  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.t) { if (!seen.includes(+d.t)) { seen.push(+d.t); tries++; } return go(`[data-t="${d.t}"]`, 'info', +d.t === CAUSE[n] ? T.faClue : T.faNo); }
    if (d.w) { if (!seen.length) return TK.say('fa-fb', 'bad', T.faFirst); if (+d.w !== CAUSE[n]) return TK.say('fa-fb', 'bad', T.faWrong); done = true; return go('[data-next]', 'good', T.faYes[n] + (n === DEAD.length - 1 ? ' ' + T.faEnd(tries) : '')); }
    if (d.next != null) { n++; seen = []; done = false; go('[data-t="0"]', 'info', T.faStart); } });
  draw(); TK.say('fa-fb', 'info', T.faStart);
}

/* Explore 3: the program. A state is a row with a 1 for each LED that is on, pin 0 first. A state counts if it lasts longer than .19 s. */
const states = r => { const out = []; let now = '000000', t0 = 0; r.log.filter(x => x.k === 'led').forEach(x => { if (x.t - t0 > .19) out.push([now, x.t - t0]); t0 = x.t; now = [...now].map((c, i) => i === +x.p ? (x.on ? '1' : '0') : c).join(''); }); return out; };
const RR = '100100', CYCLE = ['001100', '010100', RR, '100001', '100010', RR].join(','), row = l => ',' + l.map(x => x[0]).join(',') + ',', twice = l => row(l).includes(',' + CYCLE + ',' + CYCLE + ',');
const loop = off => ever(led(0, 0), led(2, 1), led(3, 1), wait(3), led(2, 0), led(1, 1), wait(1), led(1, 0), led(0, 1), wait(1), led(3, 0), led(5, 1), wait(3), led(5, 0), led(4, 1), wait(1), ...(off ? [led(4, 0)] : []), led(3, 1), wait(1));
const board = code => CK.board({ leds: [['0', 'red'], ['1', 'yellow'], ['2', 'green'], ['3', 'red'], ['4', 'yellow'], ['5', 'green']], code: [code] }), tools = ['bd_led', 'co_wait', 'co_forever'], calm = l => !!l[0] && l[0][0] === RR && l[0][1] >= 1.5;
CK.lab('co-box', { missions: [
  { ...T.m1[0], start: board([start, loop(0)]), tools, check: r => r.uses('co_forever') > 0 && twice(states(r)), hint: r => row(states(r)).includes('110,') ? T.m1[0].h[0] : T.m1[0].h[1], sol: [[start, loop(1)]] },
  { ...T.m1[1], start: board([start, loop(1)]), tools, check: r => { const l = states(r); return calm(l) && twice(l); }, hint: r => { const l = states(r); return !l[0] || l[0][0] !== RR ? T.m1[1].h[0] : l[0][1] < 1.5 ? T.m1[1].h[1] : T.m1[1].h[2]; }, sol: [[start, led(0, 1), led(3, 1), wait(2), loop(1)]] }
] });
