const start = ['bd_start'], btn = b => ['bd_button', { BTN: b }], led = on => ['bd_led', { PIN: '0', ON: on }], buzz = on => ['bd_buzz', { ON: on }], wait = s => ['co_wait', { S: s }], ever = (...b) => ['co_forever', { DO: b }];
CK.fig({ button: () => CK.prog([btn('A'), led('on')], [btn('B'), led('off')]), blink: () => CK.prog([start, ever(led('on'), wait(1), led('off'), wait(1))]), beep: () => CK.prog([start, ever(buzz('on'), wait(1), buzz('off'), wait(1))]) });
/* How long did each state last? A light that is on for less than a quarter of a second at a time is not a blink that you can see. */
const turns = (r, k) => r.log.filter(x => x.k === k).map(x => [x.t, x.on]), blinks = (r, k) => { const l = turns(r, k); let n = 0; for (let i = 1; i < l.length; i++) { if (l[i][0] - l[i - 1][0] < .24) return 0; if (!l[i][1]) n++; } return n; };
const LED = [['0', 'red']];

/* Explore 1: the LED */
CK.lab('le-box', { missions: [
  { ...T.m1[0], start: CK.board({ leds: LED, code: [[btn('A')]] }), tools: ['bd_button', 'bd_led'], buttons: ['A', 'B'],
    check: r => { const on = r.log.findIndex(x => x.k === 'led' && x.on), a = r.log.slice(0, on).some(x => x.k === 'button' && x.v === 'A'), rest = r.log.slice(on), b = rest.findIndex(x => x.k === 'button' && x.v === 'B'); return on >= 0 && a && b >= 0 && rest.slice(b).some(x => x.k === 'led' && !x.on); },
    hint: r => r.uses('bd_button') < 2 ? T.m1[0].h[0] : r.uses('bd_led') < 2 ? T.m1[0].h[1] : T.m1[0].h[2], sol: [[btn('A'), led('on')], [btn('B'), led('off')]] },
  { ...T.m1[1], start: CK.board({ leds: LED, code: [[start, led('on'), wait(1), led('off')]] }), tools: ['bd_led', 'co_wait', 'co_forever'], check: r => r.uses('co_forever') > 0 && blinks(r, 'led') >= 3, hint: r => !r.uses('co_forever') ? T.m1[1].h[0] : r.uses('co_wait') < 2 ? T.m1[1].h[1] : T.m1[1].h[2], sol: [[start, ever(led('on'), wait(1), led('off'), wait(1))]] }
] });

/* Explore 2: the buzzer */
CK.lab('bu-box', { missions: [
  { ...T.m2[0], start: CK.board({ leds: [], buzzer: '1', code: [[start]] }), tools: ['bd_buzz', 'co_wait', 'co_forever'], check: r => r.uses('co_forever') > 0 && blinks(r, 'buzz') >= 3, hint: r => !r.uses('bd_buzz') ? T.m2[0].h[0] : !r.uses('co_forever') ? T.m2[0].h[1] : T.m2[0].h[2], sol: [[start, ever(buzz('on'), wait(1), buzz('off'), wait(1))]] },
  { ...T.m2[1], start: CK.board({ leds: LED, buzzer: '1', code: [[start, ever(led('on'), wait(.5), led('off'), wait(.5))]] }), tools: ['bd_led', 'bd_buzz', 'co_wait', 'co_forever'],
    check: r => { const L = turns(r, 'led'), Z = turns(r, 'buzz'), on = L.filter(x => x[1]); return blinks(r, 'led') >= 3 && blinks(r, 'buzz') >= 3 && on.slice(0, 3).every(x => Z.some(z => z[1] && Math.abs(z[0] - x[0]) < .1)); },
    hint: r => !r.uses('bd_buzz') ? T.m2[1].h[0] : r.uses('bd_buzz') < 2 ? T.m2[1].h[1] : T.m2[1].h[2], sol: [[start, ever(led('on'), buzz('on'), wait(.5), led('off'), buzz('off'), wait(.5))]] }
] });

/* Explore 3: read a program */
const P = [[[start, led('on')]], [[start, ever(led('on'), wait(1), led('off'))]], [[start, ever(led('on'), wait(3), led('off'), wait(1))]], [[btn('A'), buzz('on')]], [[start, led('on'), wait(2), led('off')]]];
G7.cases('re-box', { cases: T.reC.map((c, i) => ({ p: `<div style="text-align:left">${CK.prog(...P[i])}</div>`, q: c[0], o: c[1], a: c[2], w: c[3] })), ask: T.reAsk, end: T.reEnd, tip: T.reTip }, T);
