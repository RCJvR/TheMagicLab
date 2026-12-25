/* The Magic Lab — the working exhibits in the Grade 7 Coding & Robotics rooms (Computer Codex). Each uses the examples and numbers of its own lesson.
   { bg, on: five stickers for the bench, at(v) → [picture, caption] }, v from 0 to 1. Helpers: code-kit.js. */
(function () {
'use strict';
const { c, p, l, st, step, mix, INK, CREAM, SUN, RED, BLUE, GREEN, WOOD } = MLRooms.kit, { t, tx, code, r, rr, arrow, dec, para, blocks, win, sheet, leds, bit, lamps, node, way, folder, page, lines, phone, laptop, cloud, lock, bot, tick, cross, bulb } = MLRooms.kit.code;
const room = (file, bg, on, at) => { MLRooms.exhibits['coding7/' + file] = { bg, on, at }; }, bits = (n, k) => n.toString(2).padStart(k, '0');

/* ── Term 1 ── */
const MAIL = ['I love these shoes. They are great and comfortable.', 'Not great. I do not love them, and they are not comfortable.'], GOOD = /love|great|comfortable/;
room('computational-thinking', '#22364a', 'speech-bubbles leather-shoe magnifying-glass paper eyes-front', v => {
  const i = step(v, 21), two = i >= 9, k = two ? i - 9 : i, w = MAIL[+two].split(' '), n = w.slice(0, k + 1).filter(x => GOOD.test(x)).length, end = k === w.length - 1;
  return [rr(20, 22, 300, 150, CREAM) + p('M20 28L170 58L320 28', 'none', '#c9bfa2', 3) + para(MAIL[+two], 36, 86, 272, 21, INK, (j, q) => j === k ? SUN : j < k && GOOD.test(q) ? '#a7dcb4' : 0) + t(92, 214, 'counter', 20, CREAM) + rr(58, 226, 68, 56, '#c4500e') + t(92, 266, n, 38, '#fff') + (end ? arrow(140, 254, 184, 254, 7, CREAM) + t(250, 264, 'happy', 36, two ? RED : SUN) : ''),
    !end ? `Look at each word. If it is on the list of positive words, add 1 to the counter. Counter: ${n}.` : two ? 'The counter is 3 again, but this customer is not happy! The plan does not notice the word “not”, so it must be improved.' : 'Three positive words. The counter is more than 2, so the answer is “happy”.'];
});
room('your-first-block-programs', '#234238', 'apple balance-scale abacus speech-bubbles shared-biscuits', v => {
  const n = 2 + step(v, 7), q = Math.floor(23 / n), m = 23 % n, g = Math.min(48, 312 / n), x0 = 170 - g * (n - 1) / 2; let o = '';
  for (let i = 0; i < n; i++) for (let j = 0; j < q; j++) o += c(x0 + i * g + (q > 5 ? j % 2 * 18 - 9 : 0), 138 - (q > 5 ? j / 2 | 0 : j) * 19, 8.5, RED);
  for (let i = 0; i < n; i++) o += p(`M${x0 + i * g - g * .4} 150H${x0 + i * g + g * .4}`, 'none', CREAM, 5);
  for (let j = 0; j < m; j++) o += c(170 - (m - 1) * 13 + j * 26, 196, 10, SUN);
  return [o + (m ? '' : t(170, 204, 'nothing left over', 21, SUN)) + rr(76, 226, 188, 48, '#1c7a31', 24) + t(170, 258, `23 mod ${n} = ${m}`, 25, '#fff'), `23 apples for ${n} learners: 23 ÷ ${n} = ${dec(23 / n)}. Round down and each one gets ${q}. ${m ? m + (m > 1 ? ' are' : ' is') : 'Nothing is'} left over, so 23 mod ${n} is ${m}.`];
});
room('variables', '#33264f', 'glass-jar soccer-child paper coins magnifying-glass', v => {
  const i = step(v, 4), a = [[10, '', 'set score to 10'], [15, 10, 'change score by 5'], [5, 15, 'set score to 5'], [10, 5, 'change score by 5']][i];
  return [blocks([['var', 'set score to 10'], ['var', 'change score by 5'], ['var', 'set score to 5'], ['var', 'change score by 5']], i, 14, 30, 17, 38) + p('M204 92H318V196H204Z', '#c98a4b', INK, 4) + p('M204 92L192 72M318 92L330 72', 'none', '#c98a4b', 9) + t(261, 164, a[0], 58, INK) + t(261, 228, 'score', 24, CREAM) + (a[1] !== '' ? t(266, 60, a[1], 30, '#a99cc4') + l(246, 50, 286, 50, 4, RED) : ''),
    ['The variable score holds one value: 10.', '“Change score by 5” adds 5 to the old value. 10 becomes 15.', '“Set score to 5” throws the old value away. 15 is gone, and score is now 5.', '“Change score by 5” adds again: 5 + 5 = 10.'][i]];
});
room('making-decisions', '#28405a', 'tape-measure walking-child running-child traffic-light electric-gate', v => {
  const h = 124 + step(v, 13), ok = h > 129, y = q => 262 - (q - 100) * 4.6 - 30, H = 262 - y(h);
  return [r(0, 262, 340, 38, '#4f8f55') + r(196, 40, 26, 222, CREAM) + [110, 120, 130, 140].map(q => l(196, y(q), 209, y(q), 3, INK) + t(236, y(q) + 7, q, 19, q === 130 ? SUN : CREAM, 'start')).join('') + l(60, y(130), 222, y(130), 3, SUN, '7 7') + st('walking-child', 118 - H * .56, 262 - H * 1.06, H * 1.12) + p(ok ? 'M286 262V120' : 'M286 200H196', 'none', RED, 10) + r(278, 150, 16, 112, '#aab6c4') + rr(20, 14, 176, 34, '#a86400') + tx(32, 37, 'if height > 129', 19, '#fff') + tx(214, 38, ok ? 'true' : 'false', 27, ok ? SUN : CREAM),
    h === 130 ? 'Exactly 130 cm: 130 > 129 is true, so this child may ride. Always test the number on the edge.' : ok ? `${h} > 129 is true, so the blocks under “if” run and the gate opens.` : `${h} > 129 is false, so the blocks under “else” run and the gate stays closed.`];
});
room('loops-and-shape-patterns', '#1f2b4d', 'protractor bead-pattern solid-shapes spinner honeycomb', v => {
  const n = 3 + step(v, 10), a = 360 / n, R = 78, P = Array.from({ length: n }, (_, i) => { const k = (i / n + .25) * 2 * Math.PI + Math.PI / n; return [230 - R * Math.cos(k), 142 + R * Math.sin(k)]; }), A = P[0], B = P[1], k = 1 + 46 / Math.hypot(B[0] - A[0], B[1] - A[1]);
  return [l(B[0], B[1], A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, 3, CREAM, '5 7') + p('M' + P.map(q => q.map(z => z.toFixed(1)).join(' ')).join('L') + 'Z', 'rgba(255,203,69,.16)', SUN, 7) + c(B[0], B[1], 8, RED) + blocks([['ctrl', 'repeat ' + n], ['move', 'move', 1], ['move', `turn ${dec(a)}°`, 1]], -1, 12, 82, 17, 36) + t(170, 274, `360 ÷ ${n} = ${dec(a)}°`, 27, CREAM),
    `${n} sides: repeat ${n} times and turn 360 ÷ ${n} = ${dec(a)}°${360 % n && n !== 8 ? ' (rounded)' : ''} each time. More sides mean a smaller turn.`];
});
room('trace-tables-and-debugging', '#3a2c22', 'magnifying-glass ant paper drawing-pin dung-beetle', v => {
  const i = step(v, 4), T = [['Start', '', 0], [1, 0, 1], [2, 1, 2], [3, 2, 3]];
  return [blocks([['var', 'set number to 0'], ['ctrl', 'repeat 3'], ['look', 'say number', 1], ['var', 'change number by 1', 1]], i ? 3 : 0, 14, 16, 16, 30) + r(20, 148, 300, 140, CREAM) + [['Loop', 70], ['says', 170], ['number', 268]].map(q => t(q[1], 170, q[0], 18, INK)).join('') + l(24, 178, 316, 178, 3, INK) + T.slice(0, i + 1).map((q, j) => (j === i ? r(20, 182 + j * 26, 300, 26, SUN) : '') + [70, 170, 268].map((X, m) => t(X, 201 + j * 26, q[m], 19, INK)).join('')).join(''),
    ['Before the loop, number is 0. Write it in the first row of the trace table.', 'Loop 1 says 0. Only then does number become 1.', 'Loop 2 says 1, and number becomes 2.', 'Loop 3 says 2. The program said 0, 1, 2. If you wanted 1, 2, 3, you have found the bug: it starts at 0.'][i]];
});
room('what-is-a-robot', '#234238', 'robot eyes-front ear loudspeaker battery', v => {
  const i = step(v, 3), x = 74 + Math.min(1, v * 3) * 50, w = q => i === q ? SUN : '#8fa79b';
  return [r(0, 232, 340, 68, '#6b5235') + st('rock', 238, 148, 96) + (i === 0 ? [0, 1, 2].map(k => p(`M${x + 40 + k * 24} ${150 - k * 4}q14 24 0 ${48 + k * 6}`, 'none', SUN, 5)).join('') : '') + (i === 2 ? p('M150 262C196 262 214 270 244 286', 'none', SUN, 6) + arrow(222, 276, 250, 290, 6, SUN) : '') + bot(x + (i === 2 ? 6 : 0), 218, 1, i ? RED : SUN, i === 2 ? 14 : 0) + (i === 1 ? rr(132, 78, 130, 42, CREAM, 12) + p('M148 118L134 136L166 118Z', CREAM) + t(197, 106, 'too close?', 21, INK) : '') + ['sense', 'decide', 'act'].map((q, k) => t(62 + k * 108, 44, q, 29, w(k))).join(''),
    ['Sense: the sensors bring in information. There is a rock ahead.', 'Decide: the controller runs its program. Is the rock too close? Yes.', 'Act: the actuators, here the motors, turn the robot away by itself.'][i]];
});
room('types-of-robots', '#40263a', 'wind-up-robot truck mars-rover speech-bubbles school', v => {
  const i = step(v, 4), a = [
    ['Industrial', r(0, 236, 340, 64, '#54606d') + r(46, 200, 76, 40, '#aab6c4') + p('M84 200L104 110L196 84L222 148', 'none', '#f0a02c', 22) + c(104, 110, 14, INK) + c(196, 84, 14, INK) + st('toy-car', 196, 146, 100) + p('M222 152l-12 -10M222 152l14 -8M222 152l2 -18', 'none', SUN, 5), 'An industrial robot does heavy or repeated work in a factory, such as an arm that welds cars.'],
    ['Service', r(0, 236, 340, 64, '#54606d') + rr(98, 116, 140, 96, '#d7e6f2', 12) + c(130, 226, 16, INK, '#aab6c4', 5) + c(206, 226, 16, INK, '#aab6c4', 5) + rr(114, 84, 108, 34, BLUE, 8) + c(146, 101, 6, SUN) + c(190, 101, 6, SUN) + p('M168 136V188M142 162H194', 'none', RED, 16), 'A service robot helps people at work, at home or in a hospital, such as a trolley that brings medicine to a ward.'],
    ['Educational', r(0, 236, 340, 64, '#7a5a3a') + bot(168, 218, 1.4) + p('M20 262H320', 'none', SUN, 5), 'An educational robot helps you learn to code and build, such as a floor robot.'],
    ['Virtual', win('Help', 66, 70, 208, 172) + rr(82, 112, 128, 34, '#bfe4fb', 10) + tx(94, 135, 'Hello! Help?', 18, INK) + rr(130, 158, 128, 34, '#a7dcb4', 10) + tx(142, 181, 'My password…', 18, INK) + rr(82, 202, 90, 30, '#bfe4fb', 10) + c(106, 217, 4, INK) + c(124, 217, 4, INK) + c(142, 217, 4, INK), 'A chatbot is a virtual robot. It has no motors and no body: it takes your message, decides, and gives a reply.']][i];
  return [a[1] + t(170, 44, a[0], 30, SUN), a[2]];
});
room('parts-of-a-robot', '#1f2b4d', 'battery light-switch simple-circuit bell copper-wire', v => {
  const i = step(v, 4), on = i === 1 || i === 3, slide = i === 3, w = on ? SUN : CREAM;
  return [p('M70 176V66H142M190 66H270V104M270 160V244H196M144 244H70V220', 'none', w, 6) + rr(48, 174, 44, 50, '#3b4152', 4) + r(48, 174, 44, 14, RED) + t(70, 212, '+ −', 20, CREAM) + bulb(270, 126, +on) + l(263, 140, 263, 166, 4, CREAM) + p('M144 236h52v16h-52Z', '#d9b98a') + [154, 166, 178].map((x, k) => l(x, 237, x, 251, 5, [RED, WOOD, SUN][k])).join('') + t(170, 282, 'resistor', 19, CREAM) + tx(294, 132, 'LED', 19, CREAM) +
    (slide ? rr(138, 48, 56, 36, '#54606d', 5) + r(166, 54, 22, 24, SUN) : c(142, 66, 6, CREAM) + c(190, 66, 6, CREAM) + l(142, on ? 60 : 46, 190, on ? 60 : 46, 7, on ? SUN : CREAM) + r(156, on ? 38 : 24, 20, 20, RED)) + t(166, 112, slide ? 'slide switch' : 'push button', 19, CREAM),
    ['Nobody presses the push button. The circuit is open, so the LED is off.', 'Press it and the circuit closes. The resistor limits the current, so the LED lights up safely.', 'Let go and the light is off again. A push button only works while you press it.', 'A slide switch stays where you put it, like a light switch. The LED stays on.'][i]];
});
const HAND = [['00000 01110 01110 01110 00000', 'rock'], ['11111 10001 10001 10001 11111', 'paper'], ['11001 11010 00100 11010 11001', 'scissors']];
room('meet-the-micro-bit', '#3a2c22', 'hand rock paper battery radio', v => {
  const i = step(v, 3);
  return [bit(62, 26, 1.44, HAND[i][0]) + t(170, 256, `${i} means ${HAND[i][1]}`, 32, SUN) + p('M44 60q-16 44 0 88M296 60q16 44 0 88', 'none', CREAM, 5), `You shake it, and that event makes the program pick a random number: ${i}. So the 25 LEDs show ${HAND[i][1]}.`];
});
const PIES = [['Mon', 34], ['Tue', 31], ['Wed', 30], ['Thu', 36], ['Fri', 62]];
room('from-data-to-decisions', '#234238', 'bar-graph pizza calendar coins school', v => {
  const n = 30 + step(v, 33), y = q => 246 - q * 3.1, over = PIES.reduce((a, q) => a + Math.max(0, n - q[1]), 0), few = PIES.reduce((a, q) => a + Math.max(0, q[1] - n), 0);
  return [PIES.map((q, i) => { const x = 28 + i * 60; return r(x, y(q[1]), 44, 246 - y(q[1]), q[1] > n ? RED : GREEN) + t(x + 22, y(q[1]) - 8, q[1], 20, CREAM) + t(x + 22, 270, q[0], 19, CREAM); }).join('') + l(14, y(n), 326, y(n), 5, SUN) + rr(14, y(n) - 32, 48, 26, SUN, 4) + t(38, y(n) - 12, n, 20, INK),
    `Bake ${n} pies every day: ${over} are left over in the week and ${few} learner${few === 1 ? '' : 's'} get${few === 1 ? 's' : ''} none.${n === 39 ? ' That is the average, 38.6, rounded up. It hides how busy Friday is.' : n === 62 ? ' Enough for Friday, but look at the waste.' : ''}`];
});
room('inside-a-computer', '#22364a', 'hand battery plug-socket paper lightning', v => {
  const i = step(v, 5), box = (x, y, s, on, inn) => rr(x, y, 84, 62, on ? SUN : '#54606d', 6) + t(x + 42, y + 26, s, 19, on ? INK : CREAM) + t(x + 42, y + 50, inn || '', 22, on ? INK : CREAM), off = i === 4;
  return [box(14, 60, 'key', i === 0, 'A') + box(128, 60, 'CPU', i === 1) + box(242, 60, 'screen', i === 2, i >= 2 && !off ? 'A' : '') + box(128, 182, 'RAM', i >= 1 && !off, i >= 1 && !off ? 'A' : '') + box(242, 182, 'SSD', i >= 3, i >= 3 ? 'A' : '') + arrow(100, 91, 126, 91, 6, i === 0 ? SUN : CREAM) + arrow(214, 91, 240, 91, 6, i === 2 ? SUN : CREAM) + arrow(170, 124, 170, 180, 6, i === 1 ? SUN : CREAM) + arrow(214, 213, 240, 213, 6, i === 3 ? SUN : CREAM) + (off ? p('M60 176L36 214H56L44 250L84 204H62L76 176Z', '#8b94a3') + cross(60, 214, 2) : ''),
    ['Input: you press the key A.', 'Processing: the CPU works out what to do. The letter is kept in RAM.', 'Output: the letter A appears on the screen. It is still only in RAM.', 'You save. Now the storage has a copy too.', 'The power goes off. RAM loses everything, but the saved file stays in storage.'][i]];
});
room('files-and-folders', '#3a2c22', 'paper school reading-child paper-clip drawing-pin', v => {
  const i = step(v, 4), on = k => k <= i, f = k => on(k) ? '#ffcb45' : '#8d7446', P = ['Documents', 'Grade 7', 'History', 'mali-essay.docx'];
  return [p('M42 62V104H74M92 122V240H124M92 164H124', 'none', '#8b7a63', 4) + [[20, 22, 'Documents', 0], [70, 82, 'Grade 7', 1], [120, 144, 'Coding', 9], [120, 214, 'History', 2]].map(q => folder(q[0], q[1], 50, '', f(q[3])) + tx(q[0] + 60, q[1] + 28, q[2], 21, on(q[3]) ? SUN : CREAM)).join('') + p('M144 252V276H174', 'none', '#8b7a63', 4) + p('M178 256h20l8 8v26h-28Z', on(3) ? CREAM : '#8b8472') + tx(214, 282, 'mali-essay', 19, on(3) ? SUN : CREAM), `The path so far: ${P.slice(0, i + 1).join('\\')}${i === 3 ? '. That is the full address of the file.' : ''}`];
});

/* ── Term 2 ── */
room('number-patterns-and-growing-shapes', '#33264f', 'bead-pattern honeycomb abacus solid-shapes snail-shell', v => {
  const n = 1 + step(v, 10), g = Math.min(34, 210 / n); let o = '';
  for (let i = 0; i < n * n; i++) { const x = i % n, y = i / n | 0; o += r(170 - n * g / 2 + x * g + 1, 224 - n * g + y * g + 1, g - 2, g - 2, x === n - 1 || y === 0 ? '#e8924a' : '#5b8ff0'); }
  return [o + t(170, 268, `${n} × ${n} = ${n * n}`, 32, CREAM), n === 1 ? 'Figure 1 has 1 tile. Make the figure grow and look for the rule.' : `Figure ${n}: ${n} rows of ${n}, so ${n * n} tiles. That is ${2 * n - 1} more than figure ${n - 1}. The rule is n × n.`];
});
room('reading-code-and-fixing-odd-or-even', '#28405a', 'magnifying-glass abacus teens ant eyes-front', v => {
  const n = step(v, 13), m = n % 2; let o = '';
  for (let i = 0; i < n; i++) o += c(170 - (Math.ceil(n / 2) - 1) * 23 + (i / 2 | 0) * 46, i % 2 ? 128 : 84, 17, m && i === n - 1 ? SUN : '#8fc7f2');
  return [t(170, 44, n, 40, CREAM) + o + blocks([['ctrl', `if ${n} mod 2 = 0`], ['look', 'say "even"', 1], ['ctrl', 'else'], ['look', 'say "odd"', 1]], m ? 3 : 1, 88, 166, 17, 32), n ? `${n} mod 2 = ${m}. ${m ? 'One is left over, so the test is false and the program says “odd”.' : 'Everything makes pairs and nothing is left over, so it says “even”.'}` : '0 mod 2 = 0, so 0 is even. Zero is a good value to test a program with.'];
});
room('improving-a-program', '#40263a', 'stopwatch bead-pattern paper-clip magnifying-glass spinner', v => {
  const i = step(v, 3), a = [[['var', 'set answer to 0'], ...Array(6).fill(['var', 'change answer by 4']), ['look', 'say answer']], [['var', 'set answer to 0'], ['ctrl', 'repeat 6'], ['var', 'change answer by 4', 1], ['look', 'say answer']], [['look', 'say 6 × 4']]][i], h = 30;
  return [blocks(a, -1, 24, 150 - a.length * h / 2, 17, h) + rr(236, 96, 86, 60, CREAM, 12) + p('M240 140L218 168L262 152Z', CREAM) + t(279, 138, 24, 36, INK) + t(279, 202, `${a.length} block${a.length > 1 ? 's' : ''}`, 23, SUN), ['Version 1 says 24, but the same block is there six times.', 'Version 2 puts the block that repeats in a loop. It also says 24.', 'Version 3 lets one operator do the work. It says 24 too, and it is the shortest and the clearest.'][i]];
});
room('flow-diagrams', '#234238', 'robot reading-child paper school wooden-chair', v => {
  const i = step(v, 3), b = [['My Robot Friend', 'The word Robot is in the title: yes. The book goes to shelf A, and the second question is never asked.'], ['The Secret of the Lake', 'No “Robot” in this title. It has more than 3 words, so it goes to shelf B.'], ['Night Train', 'No “Robot”, and not more than 3 words. The book goes to shelf C.']][i];
  return [way('M112 58V66', 1) + way('M184 106H262V120', i === 0) + way('M112 146V168', i > 0) + way('M184 208H262V222', i === 1) + way('M112 248V262', i === 2) + node('i', 130, 38, 236, 38, b[0], 1, 18) + node('d', 112, 106, 150, 80, '"Robot"|in title?', 1, 16) + node('d', 112, 208, 150, 80, 'more than|3 words?', i > 0, 16) + node('r', 266, 140, 96, 38, 'Shelf A', i === 0, 19) + node('r', 266, 242, 96, 38, 'Shelf B', i === 1, 19) + node('r', 112, 280, 96, 34, 'Shelf C', i === 2, 19) + t(208, 98, 'yes', 18, CREAM) + t(208, 200, 'yes', 18, CREAM) + t(136, 163, 'no', 18, CREAM) + t(136, 260, 'no', 18, CREAM), b[1]];
});
room('the-microcontroller-a-robot-s-brain', '#1f2b4d', 'thermometer heater robot battery copper-wire', v => {
  const T = 10 + step(v, 17), on = T < 18, y = 226 - (T - 8) * 8;
  return [r(40, 60, 18, 170, CREAM, 'rx="9"') + r(44, y, 10, 230 - y, RED) + c(49, 240, 20, RED, CREAM, 4) + t(49, 44, T + ' °C', 24, SUN) + arrow(80, 150, 116, 150, 7, SUN) + rr(122, 96, 96, 108, '#15191f', 6, `stroke="${CREAM}" stroke-width="3"`) + [0, 1, 2, 3].map(k => l(112, 112 + k * 25, 122, 112 + k * 25, 5, '#aab6c4') + l(218, 112 + k * 25, 228, 112 + k * 25, 5, '#aab6c4')).join('') + t(170, 142, `${T} < 18`, 23, CREAM) + t(170, 176, on ? 'true' : 'false', 24, on ? SUN : '#8b94a3') + arrow(232, 150, 262, 150, 7, on ? SUN : '#6b7486') + st('heater', 252, 106, 86, on ? 1 : .45) + (on ? [0, 1, 2].map(k => p(`M${272 + k * 22} 100q-9 -12 0 -22t0 -22`, 'none', '#ff8a4c', 5)).join('') : '') + ['read', 'decide', 'act'].map((q, k) => t([72, 170, 292][k], 284, q, 22, CREAM)).join(''),
    `It reads ${T} °C, decides whether that is less than 18, and switches the heater ${on ? 'on' : 'off'}. Then it starts again, thousands of times a second.`];
});
const TWO = [['They can do dangerous work in a mine', 'Some people may lose their jobs'], ['They work day and night without getting tired', 'They cost a lot to buy and repair'], ['They do a task the same way every time', 'They cannot easily handle the unexpected'], ['They can help people who are ill', 'People may miss human care and contact']];
room('robots-and-people', '#33264f', 'robot adults balance-scale coins hand', v => {
  const i = step(v, 4), k = Math.sin(v * 12) * 9;
  return [l(170, 84, 170, 178, 9, WOOD) + p('M130 184H210L196 168H144Z', WOOD) + l(66, 92 + k, 274, 92 - k, 8, SUN) + c(170, 92, 10, SUN) + st('robot', 32, 14 + k, 76) + st('adults', 236, 14 - k, 76) + rr(10, 192, 154, 100, '#cfe9d5') + rr(176, 192, 154, 100, '#f3cfc6') + para(TWO[i][0], 19, 214, 140, 16.5, INK) + para(TWO[i][1], 185, 214, 140, 16.5, INK), ['Danger: a robot can go where a person would be at risk. But what happens to the miner’s job?', 'Work and cost: a robot never gets tired, but it is expensive.', 'Precision: good for the same task, not for a surprise.', 'Care: a robot can help, but it is not company.'][i] + ' A good designer thinks about both sides.'];
});
room('project-a-plant-that-asks-for-water', '#3a2c22', 'rusty-nail water seedling battery copper-wire', v => {
  const n = Math.round(v * 1023), dry = n < 400, d = Math.max(0, (420 - n) / 420), S = mix('#a87f52', '#4a2f1a', v), lean = d * 46;
  return [p(`M112 142C112 110 ${112 + lean * .4} 84 ${112 + lean} ${52 + lean * .9}`, 'none', dry ? '#a5a04a' : GREEN, 8) + [[.35, -1], [.6, 1], [.95, -1]].map(q => { const x = 112 + lean * q[0] * q[0], y = 142 - (90 - lean * .9) * q[0]; return `<ellipse cx="${x + q[1] * 22}" cy="${y + d * 14}" rx="22" ry="10" transform="rotate(${q[1] * (-22 + d * 60)} ${x} ${y})" fill="${dry ? '#a5a04a' : GREEN}"/>`; }).join('') + p('M46 142H178L164 262H60Z', '#c0603a') + p('M50 142H174L171 166H53Z', S) + [86, 142].map(x => l(x, 128, x, 200, 6, '#aab6c4') + c(x, 126, 8, '#d7e6f2')).join('') + p('M86 124V96H196M142 124V110H196', 'none', SUN, 3) + rr(196, 82, 128, 62, '#15191f', 8, `stroke="${CREAM}" stroke-width="3"`) + t(260, 126, dec(n), 34, dry ? RED : SUN) + bulb(260, 206, +dry, '255,90,70', 19) + t(260, 254, dry ? 'thirsty!' : 'fine', 26, CREAM),
    `Reading: ${dec(n)}. ${dry ? 'That is below the threshold of 400: dry soil conducts badly, so the LED goes on.' : 'That is not below the threshold of 400: wet soil conducts well, so the LED stays off.'}`];
});
const PIP = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]] };
const die = (x, y, z, n) => rr(x - z / 2, y - z / 2, z, z, CREAM, z * .16) + PIP[n].map(q => c(x + q[0] * z * .28, y + q[1] * z * .28, z * .095, INK)).join('');
room('dice-beeps-and-random-numbers', '#22364a', 'ear loudspeaker spinner bell headphones', v => {
  const n = 1 + step(v, 6);
  return [die(92, 100, 118, n) + blocks([['var', 'set roll to ' + n], ['ctrl', 'repeat roll'], ['music', 'play tone', 1]], 2, 172, 52, 18, 36) + st('loudspeaker', 14, 188, 88) + Array.from({ length: n }, (_, i) => p(`M${118 + i * 36} 206q15 26 0 52`, 'none', SUN, 7)).join(''), `The dice picks ${n}, so “repeat roll” runs ${n} time${n > 1 ? 's' : ''}: ${n} beep${n > 1 ? 's' : ''}. Someone who cannot see the dots can use it too.`];
});
const SHARE = [['A drawing I made', 1, 'Your own drawing: fine to share. It does not tell a stranger who or where you are.'], ['My home address', 0, 'Your address: keep it private. A stranger could use it to find you.'], ['The name of my school', 0, 'The name of your school: keep it private, for the same reason.'], ['My password', 0, 'Your password: never. A message that asks for it is trying to trick you. That is phishing.'], ['A photo of a friend', 2, 'A photo of someone else: ask first. What you post can be copied and kept for years.']];
room('living-in-a-digital-world', '#40263a', 'speech-bubbles eyes-front house school hand', v => {
  const a = SHARE[step(v, 5)];
  return [phone(24, 14, 156, 272) + para(a[0], 44, 72, 124, 25, INK) + (a[1] === 1 ? rr(48, 190, 108, 44, GREEN) + t(102, 219, 'Share', 24, '#fff') : rr(48, 190, 108, 44, '#c9bfa2') + t(102, 219, 'Share', 24, '#8b8472') + (a[1] ? '' : cross(102, 212, 2))) + (a[1] === 1 ? tick(256, 130, 4) : a[1] ? t(256, 172, '?', 130, SUN) : lock(256, 128, 2)) + t(256, 250, ['private', 'share', 'ask first'][a[1]], 29, CREAM), a[2]];
});
room('networks-routers-and-ict', '#28405a', 'radio-dish tv radio copper-wire house', v => {
  const i = step(v, 3), k = (v * 3) % 1 || (v === 1 ? 1 : 0), E = [[52, 214], [170, 226], [288, 214]][i], P = [[170, 44], [96, 118], [236, 118], E], q = Math.min(2.99, k * 3), s = q | 0, f = q - s, D = [P[s][0] + (P[s + 1][0] - P[s][0]) * f, P[s][1] + (P[s + 1][1] - P[s][1]) * f];
  return [l(170, 60, 96, 118, 5, '#8fb6d8') + l(96, 118, 236, 118, 5, '#8fb6d8') + [[52, 214], [170, 226], [288, 214]].map((e, j) => l(236, 118, e[0], e[1], 5, j === i ? SUN : '#6b87a3', '4 10')).join('') + cloud(130, 62, .82) + t(172, 54, 'internet', 19, INK) + rr(52, 98, 88, 40, INK, 6, 'stroke="#aab6c4" stroke-width="3"') + t(96, 125, 'modem', 19, CREAM) + rr(192, 98, 88, 40, INK, 6, 'stroke="#aab6c4" stroke-width="3"') + t(236, 125, 'router', 19, CREAM) + phone(32, 200, 42, 78) + laptop(128, 206, 84) + rr(250, 200, 76, 54, '#0f1319', 5, 'stroke="#aab6c4" stroke-width="3"') + r(258, 208, 60, 38, '#bfe4fb') + c(D[0], D[1], 13, SUN, INK, 3),
    `The modem connects the home to the internet. The router sends this piece of data to the right device: the ${['phone', 'laptop', 'TV'][i]}.`];
});
room('binary-numbers', '#1f2b4d', 'light-switch bulb hand abacus candle', v => {
  const n = Math.round(v * 31), b = bits(n, 5), P = [16, 8, 4, 2, 1], s = P.filter((_, i) => b[i] === '1');
  return [lamps(n, P, 44, 104, 63, 23) + l(20, 184, 320, 184, 3, '#5a6791') + t(170, 246, n, 62, SUN) + t(170, 282, 'decimal', 20, CREAM), n ? `${b} in binary is ${s.join(' + ')}${s.length > 1 ? ' = ' + n : ''}. A lamp that is on is 1, a lamp that is off is 0.` : 'All the lamps are off: 00000 is 0. A computer counts with switches that are off (0) or on (1).'];
});
room('working-with-files-and-pictures', '#234238', 'paper torn-paper paint rubbish-bin paper-clip', v => {
  const i = step(v, 4), F = (x, y, o = 1) => `<g opacity="${o}">` + page(x, y, 54, 'PNG', '#0b7557') + st('robot', x + 6, y + 6, 36) + '</g>', two = [['Coding', ''], ['Coding', 'Backup'], ['Desktop', 'Coding'], ['Coding', 'Bin']][i];
  return [t(170, 40, ['Save as', 'Copy and paste', 'Cut and paste', 'Delete'][i], 28, SUN) + folder(22, 118, 130, two[0]) + folder(188, 118, 130, two[1], i === 3 ? '#8b94a3' : i ? '#e9b949' : '#2b5546') + [F(60, 84), F(60, 84) + F(226, 84), F(60, 84, .22) + F(226, 84), F(60, 84, .22) + F(226, 84)][i] + (i ? arrow(150, 74, 200, 74, 8, CREAM) : '') + t(170, 284, ['robot-sprite.png', '2 files', '1 file, moved', '1 file, in the bin'][i], 22, CREAM),
    ['Choose Save as, then PNG, so that the lines of your sprite stay sharp. Give the file a clear name.', 'Copy and paste: the file stays where it is, and now there is a second one.', 'Move (cut and paste): the file is only in the new place.', 'Delete: the file goes to the Recycle Bin. You can restore it until the bin is emptied.'][i]];
});

/* ── Term 3 ── */
room('breaking-big-tasks-into-small-ones', '#3a2c22', 'pizza bulb solid-shapes tape-measure paper', v => {
  const n = step(v, 8), b = bits(n, 3), P = [4, 2, 1], got = P.filter((_, i) => b[i] === '1');
  return [lamps(n, P, 84, 78, 86, 28) + ['first', 'second', 'third'].map((q, i) => t(84 + i * 86, 172, q, 18, '#cbb89c')).join('') + P.map((q, i) => rr(46 + i * 86, 184, 76, 36, b[i] === '1' ? '#c4500e' : '#54483b') + t(84 + i * 86, 209, b[i] === '1' ? 'add ' + q : 'skip', 20, '#fff')).join('') + t(170, 276, 'answer ' + n, 36, SUN), `The big task is split into three small ones, one for each digit. ${b}: ${got.length ? got.join(' + ') + (got.length > 1 ? ' = ' + n : '') : 'nothing is added, so the answer is 0'}.`];
});
const COST = [450, 380, 70, 600];
room('lists', '#28405a', 'coins paper bead-pattern percent-tag calendar', v => {
  const i = step(v, 6), k = Math.min(i, 4), sum = COST.slice(0, k).reduce((a, b) => a + b, 0), vat = i === 5;
  return [t(92, 34, 'prices', 23, CREAM) + COST.map((q, j) => t(34, 72 + j * 46, j + 1, 22, j === k - 1 && !vat ? SUN : '#8fb6d8') + rr(54, 46 + j * 46, 92, 40, j === k - 1 && !vat ? SUN : j < k ? '#e6b98f' : CREAM) + t(100, 74 + j * 46, q, 25, INK)).join('') + rr(190, 52, 128, 78, '#c4500e') + t(254, 80, 'counter', 20, '#fff') + t(254, 116, Math.min(5, k + 1), 32, '#fff') + rr(190, 146, 128, 78, '#c4500e') + t(254, 174, vat ? 'with VAT' : 'total', 20, '#fff') + t(254, 210, dec(vat ? 1725 : sum), 32, '#fff') + t(170, 276, vat ? '1\u00a0500 + 225 = R1\u00a0725' : i === 4 ? 'length of prices: 4' : i ? `item ${k} of prices` : 'total starts at 0', 23, SUN),
    [`The list holds four prices under one name. Counter starts at 1 and total at 0.`, 'The program adds item 1, then adds 1 to counter.', 'Same blocks, next item: item 2.', 'Item 3 of prices is 70.', 'Item 4 is the last one: 450 + 380 + 70 + 600 = 1\u00a0500.', 'VAT at 15% is 1\u00a0500 × 0.15 = 225, so the customer pays R1\u00a0725.'][i]];
});
room('which-program-is-better', '#40263a', 'stopwatch robot abacus bar-graph magnifying-glass', v => {
  const n = 5 + step(v, 16), m = 2 * (n - 5), h = 34 + n * 9.2;
  return [t(92, 36, 'Program 1', 23, CREAM) + t(248, 36, 'Program 2', 23, CREAM) + blocks([['ctrl', 'repeat ' + n], ['var', 'add a score', 1], ['var', 'total ÷ ' + n]], -1, 26, 254 - 102, 18, 34) + Array.from({ length: n * 2 }, (_, i) => rr(200, 252 - (i + 1) * (h * .92 / n * .5) , 96, h * .92 / n * .5 - 1.4, i % 2 ? '#14708f' : '#c4500e', 1)).join('') + l(14, 256, 326, 256, 5, CREAM) + t(170, 288, n + ' judges', 26, SUN),
    n === 5 ? 'Five judges. Both programs find the right average. Now add more judges.' : `${n} judges: in Program 1 only two numbers change. Program 2 needs ${m} more blocks. Program 1 is shorter and easier to change.`];
});
const TREES = ['SMT', 'MST', 'STM', 'MTS', 'TSM', 'TMS'], TALL = { S: 60, M: 104, T: 158 };
room('puzzles-with-rules', '#234238', 'tree thorn-tree eyes-side solid-shapes bead-pattern', v => {
  const s = TREES[step(v, 6)], see = q => { let m = 0; return [...q].map(k => TALL[k] > m ? (m = TALL[k], 1) : 0); }, L = see(s), R = see([...s].reverse().join('')).reverse(), nl = L.filter(Boolean).length, nr = R.filter(Boolean).length;
  return [r(0, 226, 340, 74, '#6b5235') + [...s].map((k, i) => { const h = TALL[k], x = 104 + i * 66; return r(x - 6, 226 - h * .36, 12, h * .36, WOOD) + p(`M${x} ${226 - h}L${x + h * .22 + 10} ${226 - h * .28}H${x - h * .22 - 10}Z`, L[i] ? '#5dc47a' : '#3a7a4d') + t(x, 256, k, 26, CREAM); }).join('') + arrow(18, 196, 60, 196, 8, SUN) + arrow(322, 196, 280, 196, 8, '#8fc7f2') + t(36, 176, nl, 38, SUN) + t(304, 176, nr, 38, '#8fc7f2'), `The row is ${[...s].join(' ')}. From the left you see ${nl} tree${nl > 1 ? 's' : ''}, because a tall tree hides the shorter ones behind it. From the right you see ${nr}.`];
});
room('servos-and-motion-sensors', '#22364a', 'electric-gate toy-car truck walking-child battery', v => {
  const a = Math.round(v * 90), k = -a * Math.PI / 180;
  return [r(0, 236, 340, 64, '#54606d') + p('M20 268H60M100 268H140M180 268H220M260 268H300', 'none', CREAM, 4) + st('toy-car', 132 + Math.max(0, v - .75) * 260, 146, 118) + r(68, 132, 30, 104, '#aab6c4') + `<g transform="translate(83 136) rotate(${-a})">` + rr(-8, -8, 232, 16, CREAM, 4) + [30, 90, 150, 200].map(x => r(x, -8, 26, 16, RED)).join('') + '</g>' + c(83, 136, 17, '#15191f', CREAM, 4) + p(`M133 136A50 50 0 0 0 ${83 + 50 * Math.cos(k)} ${136 + 50 * Math.sin(k)}`, 'none', SUN, 5) + rr(20, 186, 34, 26, CREAM, 5) + c(37, 200, 9, a ? RED : '#8b94a3') + t(288, 40, a + '°', 34, SUN),
    a === 0 ? 'Nothing moves in front of the PIR sensor. The servo holds the boom at 0°.' : a === 90 ? 'The servo turned to exactly 90° and holds the boom there. A DC motor would just keep on spinning.' : `The PIR sensor noticed movement, so the servo turns the boom to ${a}°.`];
});
const FACE = '00000 01010 00000 10001 01110', HEART = '01010 11111 11111 01110 00100', NONE = '00000 00000 00000 00000 00000';
room('sending-messages-by-radio', '#1f2b4d', 'radio radio-dish speech-bubbles bell headphones', v => {
  const i = step(v, 4), G = [3, 7, 7, 7][i], n = i === 3 ? 2 : 1, ok = i > 0;
  return [bit(10, 62, .86, i === 1 ? NONE : n === 2 ? '01110 00010 01110 01000 01110' : '00100 01100 00100 00100 01110') + bit(200, 62, .86, i > 1 ? [FACE, HEART][n - 1] : NONE) + t(75, 40, 'sender', 22, CREAM) + t(265, 40, 'receiver', 22, CREAM) + rr(26, 184, 98, 36, '#b01f6f') + t(75, 209, 'group 7', 21, '#fff') + rr(216, 184, 98, 36, ok ? '#b01f6f' : '#54606d') + t(265, 209, 'group ' + G, 21, '#fff') + [0, 1, 2].map(k => p(`M${150 + k * 14} ${98 - k * 6}q12 ${18 + k * 6} 0 ${36 + k * 12}`, 'none', i === 1 ? '#5a6791' : SUN, 5)).join('') + t(170, 268, i === 1 ? '1 = happy, 2 = heart' : `sends ${n}`, 25, SUN),
    ['The sender broadcasts 1 in group 7. The receiver is in group 3, so it hears nothing.', 'Now both are in group 7. They also agree on a code, a protocol: 1 means happy and 2 means heart.', 'The sender sends 1. The receiver knows that 1 means happy.', 'The sender sends 2. The receiver shows a heart. Only the number travelled through the air.'][i]];
});
room('robots-at-work', '#33264f', 'vegetable-garden coal cutlery lungs mars-rover', v => {
  const i = step(v, 4), drone = l(96, 84, 244, 84, 8, '#aab6c4') + [96, 244].map(x => `<ellipse cx="${x}" cy="72" rx="42" ry="7" fill="#d7e6f2"/>` + l(x, 72, x, 84, 5, '#aab6c4')).join('') + rr(138, 74, 64, 34, BLUE, 8) + [-1, 0, 1].map(k => l(170 + k * 12, 114, 170 + k * 26, 168, 4, '#8fc7f2', '2 9')).join('');
  const a = [[drone + st('vegetable-garden', 116, 142, 108), 'Farming', 'less poison', 'expensive', 'A drone sprays only the sick plants. Less poison is used, but it is expensive for small farmers.'], [p('M0 40H340V96L300 88L260 104L200 84L120 102L60 86L0 100Z', '#5a4636') + st('mars-rover', 40, 128, 120) + arrow(150, 196, 232, 170, 14, '#aab6c4') + st('coal', 218, 130, 100), 'Mining', 'safer miners', 'fewer jobs', 'A machine drills where the roof is unsafe. Miners stay out of danger, but there may be fewer jobs underground.'], [bot(132, 236, 1.5) + rr(172, 128, 96, 10, CREAM, 3) + st('pizza', 184, 66, 70), 'Hospitality', 'more time for guests', 'less friendly', 'A robot carries bags or food. Staff have more time for guests, but guests may miss a friendly face.'], [p('M40 74H120L170 128L214 170', 'none', '#aab6c4', 18) + c(120, 74, 13, INK) + c(170, 128, 13, INK) + l(214, 170, 226, 186, 5, SUN) + rr(196, 190, 124, 40, '#8fc7f2', 14) + st('hand', 34, 140, 100), 'Medicine', 'heals faster', 'costs a lot', 'A robot arm helps a surgeon. Smaller cuts heal faster, but not every hospital can afford one.']][i];
  return [a[0] + t(170, 34, a[1], 27, SUN) + tick(26, 270, .9, '#5dc47a') + tx(44, 277, a[2], 18, CREAM) + cross(218, 270, .8, '#ff8d79') + tx(234, 277, a[3], a[3].length > 10 ? 15 : 18, CREAM), a[4]];
});
room('a-score-keeper-for-your-game', '#234238', 'stopwatch soccer-child speech-bubbles hand bell', v => {
  const i = step(v, 6), [a, b, k] = [[0, 0, ''], [1, 0, 'A'], [1, 1, 'B'], [2, 1, 'A'], [2, 2, 'B'], [2, 3, 'B']][i], w = a > b ? 'A wins' : b > a ? 'B wins' : 'Draw';
  return [bit(76, 14, 1.25, k === 'A' ? '00100 01010 01110 01010 01010' : k === 'B' ? '01100 01010 01100 01010 01100' : NONE, k) + [['teamA', a, 36], ['teamB', b, 196]].map(q => rr(q[2], 184, 108, 64, '#c4500e') + t(q[2] + 54, 208, q[0], 19, '#fff') + t(q[2] + 54, 240, q[1], 29, '#fff')).join('') + t(170, 284, w, 29, SUN),
    a === b ? `teamA is ${a} and teamB is ${b}. Neither is bigger, so “else” must say “Draw”. Without that test the program would say “B wins”.` : `Button ${k} adds 1 to team${k}. Now ${Math.max(a, b)} > ${Math.min(a, b)}, so the program shows “${w}”.`];
});
const FLU = [8, 9, 11, 14, 24, 60, 72, 58, 34, 18, 11, 8], MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
room('how-it-people-use-data', '#22364a', 'thermometer bar-graph calendar virus paper', v => {
  const i = step(v, 12), X = k => 40 + k * 25, Y = q => 236 - q * 2.5;
  return [p('M28 34V240H326', 'none', CREAM, 4) + r(X(5) - 12, 40, 76, 196, 'rgba(143,199,242,.16)') + p('M' + FLU.slice(0, i + 1).map((q, k) => X(k) + ' ' + Y(q)).join('L') + (i ? '' : 'h.1'), 'none', RED, 7) + FLU.slice(0, i + 1).map((q, k) => c(X(k), Y(q), 6, k === i ? SUN : RED)).join('') + 'JFMAMJJASOND'.split('').map((q, k) => t(X(k), 262, q, 17, k === i ? SUN : CREAM)).join('') + t(170, 290, 'flu cases at a clinic', 18, CREAM),
    i < 4 ? `${MON[i]}: only a few flu cases. The nurses record the reason for each visit.` : i === 4 ? 'May: order more medicine now, before winter. That is the decision the graph helps the clinic to make.' : i < 8 ? `${MON[i]}: ${i === 5 ? 'the line goes up sharply' : 'still many cases'}. Someone who sees last year’s graph is ready for it.` : `${MON[i]}: the number falls again. The data stay private: only medical staff may log in.`];
});
const PASS = [['Password123', .12, 'very weak', 'It starts with a very common password. A computer tries those first.'], ['Tshepo2013', .28, 'weak', 'A name and probably a birth year. That is easy to guess, and it is short.'], ['kettle purple giraffe Monday', .9, 'strong', 'Four random words: long, and easy to remember. Length helps the most.'], ['+ a code from your phone', 1, 'strongest', 'Two-step verification: even someone who steals the password still needs the code from your phone.']];
room('passwords-and-digital-footprints', '#3a2c22', 'paw-prints eyes-front giraffe kettle calendar', v => {
  const a = PASS[step(v, 4)], n = PASS.indexOf(a);
  return [lock(170, 74, 1.9, n < 2, [RED, '#e98a3c', SUN, '#5dc47a'][n]) + rr(20, 164, 300, 44, CREAM) + t(170, 193, a[0], a[0].length > 24 ? 20 : 25, INK) + rr(20, 224, 300, 18, '#1b120b', 9) + rr(20, 224, 300 * a[1], 18, [RED, '#e98a3c', '#5dc47a', '#5dc47a'][n], 9) + t(170, 278, a[2], 29, SUN), a[3]];
});
room('the-internet-and-the-world-wide-web', '#28405a', 'sputnik radio-dish soccer-child sa-flag copper-wire', v => {
  const i = step(v, 4), P = [['https://', 24, 74], ['www.example.co.za', 98, 156], ['/sport', 256, 58]];
  return [win('School sport', 12, 40, 316, 190, r(12, 68, 316, 40, '#d7dee6') + rr(20, 74, 300, 28, '#fff', 14) + P.map((q, k) => (i === k + 1 ? rr(q[1] - 2, 76, q[2] + 2, 24, SUN, 5) : '') + tx(q[1] + 1, 94, q[0], 17.5, INK)).join('') + st('soccer-child', 24, 122, 98) + tx(136, 146, 'Sport', 26, INK) + lines(138, 168, 160, 4, 14)) + t(170, 272, ['the address: a URL', 'the protocol', 'the website', 'the page'][i], 27, SUN),
    ['Web pages are only one kind of traffic on the internet. Every page has its own address, called a URL.', 'https: the rules for sending the page. The s means that the data are encrypted on the way.', 'www.example.co.za: the name of the website. .co.za is used for South African sites. Read this part carefully.', '/sport: the page on that site.'][i]];
});
room('the-cloud', '#22364a', 'cloud copper-wire electric-gate school fan', v => {
  const i = step(v, 4), rack = (x, on) => rr(x, 74, 46, 92, '#15191f', 4, 'stroke="#aab6c4" stroke-width="3"') + [0, 1, 2, 3].map(k => r(x + 7, 84 + k * 20, 32, 12, '#3b4152') + c(x + 34, 90 + k * 20, 3, on ? '#5dc47a' : '#8b94a3')).join('');
  return [p('M84 66L170 24L256 66V178H84Z', '#8a7a6a') + r(96, 68, 148, 104, '#2b3a4c') + rack(100, 1) + rack(147, 1) + rack(194, 1) + (i ? page(154, 88, 30, '') : '') + phone(20, 188, 58, 100, i === 2 ? '' : st('sunflower', 28, 208, 42)) + (i === 2 ? cross(49, 236, 3) : '') + laptop(228, 210, 92, i === 3 ? st('sunflower', 250, 216, 46) : '') + (i === 1 ? arrow(78, 200, 118, 172, 8, SUN) : i === 3 ? arrow(226, 172, 262, 206, 8, SUN) : '') + t(158, 268, ['photo', 'saved', 'lost!', 'still there'][i], 25, SUN),
    ['The photo is only on this phone. The cloud is a building full of servers: a data centre.', 'Saved “in the cloud”: the internet carries a copy of the photo to one of the servers.', 'The phone is lost. The copy on the server is safe.', 'Sign in on another device and the photo is there. You do need the internet, and a good password.'][i]];
});

/* ── Term 4 ── */
const ZOO = [['kudu', 'kudu-horn'], ['ant', 'ant'], ['giraffe', 'giraffe'], ['elephant', 'elephant'], ['shark', 'shark']];
room('random-items-from-a-list', '#234238', 'giraffe elephant shark ant spinner', v => {
  const i = [2, 4, 0, 3, 1][step(v, 5)];
  return [t(76, 34, 'animals', 23, CREAM) + ZOO.map((q, k) => t(22, 72 + k * 42, k + 1, 21, k === i ? SUN : '#8fa79b') + rr(38, 46 + k * 42, 104, 37, k === i ? SUN : CREAM) + t(90, 71 + k * 42, q[0], 20, INK)).join('') + c(244, 116, 80, '#2f5a4c') + st(ZOO[i][1], 184, 54, 122) + rr(188, 212, 112, 40, CREAM, 12) + p('M232 214L244 192L256 214Z', CREAM) + t(244, 239, ZOO[i][0], 22, INK) + t(244, 284, 'pick = ' + (i + 1), 24, SUN), `The random number is ${i + 1}. It gives item ${i + 1} of the list, ${ZOO[i][0]}, and costume ${i + 1}. The two must be in the same order.`];
});
room('plan-and-build-a-two-sprite-game', '#40263a', 'stopwatch hand spinner loudspeaker rock', v => {
  const hit = v > .72, x = 60 + Math.min(v / .72, 1) * 118, y = 92 + Math.min(v / .72, 1) * 18, a = hit ? -48 : 0, X = 212, Y = 214;
  return [r(0, 246, 340, 54, '#5a7a3a') + p(`M${X - 44} ${Y - 14}L${X - 84} ${Y - 38}L${X - 38} ${Y - 40}ZM${X + 44} ${Y - 14}L${X + 84} ${Y - 38}L${X + 38} ${Y - 40}Z`, '#5f9e4a') + c(X, Y, 50, '#7cc05c') + (hit ? cross(X - 18, Y - 12, .8, INK) + cross(X + 18, Y - 12, .8, INK) + c(X, Y + 20, 11, INK) : c(X - 18, Y - 12, 10, CREAM) + c(X + 18, Y - 12, 10, CREAM) + c(X - 16, Y - 11, 4, INK) + c(X + 20, Y - 11, 4, INK) + p(`M${X - 20} ${Y + 18}Q${X} ${Y + 34} ${X + 20} ${Y + 18}`, 'none', INK, 5)) + `<g transform="translate(${x + 10} ${y + 40}) rotate(${-a})">` + l(0, 0, 0, -70, 12, WOOD) + rr(-34, -98, 68, 34, '#aab6c4', 5) + '</g>' + (hit ? t(286, 74, 'ouch!', 30, SUN) : '') + rr(226, 14, 104, 38, '#c4500e') + t(278, 40, 'score ' + +hit, 21, '#fff'),
    hit ? 'A click swings the hammer. It touches the troll, so the score goes up by 1 and the hammer broadcasts “hit”. The troll receives it and changes costume.' : 'The hammer follows the mouse in a forever loop. Bring it to the troll.'];
});
const ROLL = [[1, 2], [3, 5], [5, 6], [1, 1], [4, 4]];
room('explain-a-game-as-an-algorithm', '#28405a', 'spinner soccer-child teens paper abacus', v => {
  const [a, b] = ROLL[step(v, 5)], d = a === b, n = 38 + a + b + (d ? 10 : 0), w = n > 49;
  return [die(112, 82, 92, a) + die(228, 82, 92, b) + t(170, 176, `38 + ${a} + ${b}${d ? ' + 10' : ''}`, 31, CREAM) + t(170, 232, n, 56, w ? SUN : '#fff') + t(170, 276, w ? 'wins!' : 'next player', 26, w ? SUN : '#8fb6d8'), `The player has 38 and rolls ${a} and ${b}. ${d ? 'They are the same, so add 10 as well. ' : ''}The score is ${n}. ${w ? 'That is more than 49, so this player wins.' : n === 49 ? '49 is not more than 49, so the game goes on.' : 'That is not more than 49, so go back to step 2 with the other player.'}`];
});
const mark = (k, x, y, z, f) => k === 'U' ? p(`M${x} ${y - z}L${x + z} ${y + z * .8}H${x - z}Z`, f) : k === 'D' ? p(`M${x} ${y + z}L${x + z} ${y - z * .8}H${x - z}Z`, f) : k === 'o' ? c(x, y, z * .85, 'none', f, z * .28) : k === 't' ? p(`M${x} ${y - z}L${x + z} ${y + z * .75}H${x - z}Z`, 'none', f, z * .28) : k === 's' ? p(`M${x - z * .8} ${y - z * .8}h${z * 1.6}v${z * 1.6}h${-z * 1.6}Z`, 'none', f, z * .28) : k === 'd' ? p(`M${x} ${y - z}L${x + z * .85} ${y}L${x} ${y + z}L${x - z * .85} ${y}Z`, 'none', f, z * .28) : p('M' + Array.from({ length: 10 }, (_, i) => { const a = (i / 10 - .25) * 2 * Math.PI, R = i % 2 ? z * .46 : z * 1.08; return (x + R * Math.cos(a)).toFixed(1) + ' ' + (y + R * Math.sin(a)).toFixed(1); }).join('L') + 'Z', 'none', f, z * .26);
const COL = ['o', 't', 's', '*', 'd'], CN = ['circle', 'triangle', 'square', 'star', 'diamond'];
room('codes-and-symbols', '#33264f', 'magnifying-glass drawing-pin paper bead-pattern eyes-side', v => {
  const n = step(v, 10), R = n / 5 | 0, C = n % 5, X = i => 92 + i * 50, Y = i => 96 + i * 50;
  return [r(X(C) - 25, 22, 50, 150, '#54448a') + r(26, Y(R) - 25, 292, 50, '#54448a') + COL.map((k, i) => mark(k, X(i), 46, 13, i === C ? SUN : CREAM)).join('') + ['U', 'D'].map((k, i) => mark(k, 48, Y(i), 14, i === R ? SUN : CREAM)).join('') + Array.from({ length: 10 }, (_, i) => (i === n ? c(X(C), Y(R), 23, SUN) : '') + t(X(i % 5), Y(i / 5 | 0) + 9, i, 25, i === n ? INK : CREAM)).join('') + mark(R ? 'D' : 'U', 118, 230, 24, CREAM) + mark(COL[C], 176, 230, 24, CREAM) + t(250, 248, '= ' + n, 46, SUN), `Row symbol first, then column symbol. The filled triangle that points ${R ? 'down' : 'up'}, with a ${CN[C]}, is ${n}. Two rows and five columns make 2 × 5 = 10 pairs.`];
});
room('measuring-distance-with-sound', '#22364a', 'bat ear stopwatch tape-measure loudspeaker', v => {
  const d = 10 + step(v, 20) * 10, s = 2 * d / 34300, x = 118 + d * .92;
  return [r(0, 214, 340, 86, '#54606d') + bot(56, 202, .92) + r(x, 78, 22, 136, '#c0603a') + [0, 1, 2].map(k => p(`M${98 + (x - 104) * (k + .6) / 3} 134q9 14 0 28`, 'none', SUN, 5)).join('') + arrow(100, 118, x - 4, 118, 5, SUN) + arrow(x - 4, 184, 100, 184, 5, '#8fc7f2') + p(`M96 236V248H${x}V236`, 'none', CREAM, 4) + t(Math.max(150, (96 + x) / 2), 276, d + ' cm', 27, SUN) + t(170, 46, `echo: ${s.toFixed(4)} s`, 27, CREAM),
    `There and back is ${2 * d} cm. Sound covers that in ${s.toFixed(4)} seconds. The robot halves the distance: the wall is ${d} cm away.${d < 15 ? ' Too close: stop!' : ''}`];
});
room('a-30-second-game-timer', '#40263a', 'stopwatch alarm hand loudspeaker running-child', v => {
  const n = 30 - Math.round(v * 30), a = n / 30 * 2 * Math.PI, e = [170 + 92 * Math.sin(a), 128 - 92 * Math.cos(a)];
  return [c(170, 128, 92, 'none', '#6b4660', 20) + (n === 30 ? c(170, 128, 92, 'none', SUN, 20) : n ? `<path d="M170 36A92 92 0 ${n > 15 ? 1 : 0} 1 ${e[0].toFixed(1)} ${e[1].toFixed(1)}" fill="none" stroke="${n < 6 ? RED : SUN}" stroke-width="20"/>` : '') + t(170, 152, n, 70, n ? CREAM : SUN) + t(170, 274, n ? `loop ${31 - n} of 30` : 'time is up!', 27, SUN) + (n ? '' : p('M46 96q-16 32 0 64M294 96q16 32 0 64', 'none', SUN, 7)), n === 30 ? 'Shake: the countdown starts at 30. The loop shows the time, waits 1\u00a0000 milliseconds and takes 1 away.' : n ? `Time is ${n}. The loop shows it, waits 1\u00a0000 milliseconds, which is 1 second, and takes 1 away.` : 'After 30 rounds, time is 0. The loop stops and the sound plays.'];
});
room('solve-a-mystery-with-an-ipo-table', '#3a2c22', 'magnifying-glass gold-ring balance-scale paw-prints stopwatch', v => {
  const i = step(v, 5), P = [['Caretaker', '#5b8ff0', 2], ['Principal', '#b06ac0', 3], ['Coach', '#5dc47a', 9]];
  return [['Input', 'Processing', 'Output'].map((q, k) => t(58 + k * 112, 34, q, 21, k === (i < 1 ? 0 : i < 4 ? 1 : 2) ? SUN : '#cbb89c')).join('') + P.map((q, k) => { const x = 62 + k * 108, out = i >= q[2], y = 112; return `<g opacity="${out ? .4 : 1}">` + c(x, y - 14, 24, '#c98a5b') + p(`M${x - 34} ${y + 64}C${x - 34} ${y + 4} ${x + 34} ${y + 4} ${x + 34} ${y + 64}Z`, q[1]) + '</g>' + (out ? cross(x, y + 16, 2.6) : i ? p(`M${x + 20} ${y + 40}h22m-6 0v8m-7 -8v6`, 'none', SUN, 5) + c(x + 16, y + 40, 7, 'none', SUN, 5) : '') + t(x, 200, q[0], 19, CREAM); }).join('') + p('M148 226H192V244C192 266 148 266 148 244ZM160 268H180V280H160Z', i === 4 ? SUN : '#6b5a44') + p('M148 232H134Q136 252 152 252M192 232H206Q204 252 188 252', 'none', i === 4 ? SUN : '#6b5a44', 5),
    ['Input: the clues and the times. The trophy was there at 14:00 and gone at 15:00. The cabinet was not broken.', 'Processing: the cabinet needs a key, and only three people have one.', 'The caretaker was at the shop from 13:30 to 15:30. There is a receipt and a video.', 'The principal was in a meeting with ten parents from 13:45 to 15:15. One person is left.', 'Output: the coach took the trophy to have the names engraved. Nobody stole it!'][i]];
});
const DIL = [['A friend posts hurtful things', 'Talk to Sam in private?', 'Talking in private is usually a good first step. If Sam does not stop, tell an adult.'], ['Bullying in a group chat', '40 people, nobody speaks', 'Someone who says nothing is a bystander. Send a kind message, take screenshots, report it and tell an adult.'], ['A free drawing app asks', 'Contacts? Location? Microphone?', 'A drawing app needs none of these. Say no, and see whether it still works.'], ['Always online', 'Low marks, bad sleep', 'These are signs of unhealthy use. Set a time limit, and keep the phone out of the bedroom at night.']];
room('digital-dilemmas', '#28405a', 'speech-bubbles teens balance-scale sleeping-child hand', v => {
  const i = step(v, 4), a = DIL[i];
  return [phone(18, 12, 180, 276) + r(25, 26, 166, 40, BLUE) + t(108, 53, i + 1 + '. ' + ['A friend', 'Group chat', 'New app', 'All day'][i], 21, '#fff') + rr(36, 82, 140, 92, '#bfe4fb', 12) + para(a[0], 46, 108, 124, 19, INK) + rr(48, 186, 132, 74, '#e4dcc4', 12) + para(a[1], 58, 210, 116, 18, INK) + st(['speech-bubbles', 'teens', 'paint', 'stopwatch'][i], 212, 34, 112) + [0, 1, 2, 3].map(k => c(224 + k * 28, 186, 8, k === i ? SUN : '#5b7ea0')).join('') + t(266, 238, 'Who can', 21, CREAM) + t(266, 264, 'get hurt?', 21, CREAM), a[2]];
});
const THEN = [['Letters', 'paper', 'Messages', 'speech-bubbles', 'Communication: a letter took days or weeks. A message takes a second.'], ['Library books', 'reading-child', 'Online lessons', 'headphones', 'Learning: books in the library. Today there are online lessons, videos and AI helpers too.'], ['Cash in a shop', 'coins', 'Cards and apps', 'percent-tag', 'Shopping: cash in a shop. Today people also use cards, apps and delivery.'], ['One TV channel', 'tv', 'Streaming', 'stopwatch', 'Fun: one or two TV channels, or none. Today you stream whatever you like.']];
room('how-technology-changes-our-lives', '#40263a', 'radio tv coins speech-bubbles calendar', v => {
  const a = THEN[step(v, 4)];
  return [r(0, 0, 170, 300, '#5a4636') + r(170, 0, 170, 300, '#2f5f8a') + t(85, 40, '50 years ago', 23, CREAM) + t(255, 40, 'today', 23, CREAM) + `<g style="filter:sepia(.8)">${st(a[1], 24, 72, 122)}</g>` + phone(202, 60, 106, 156, st(a[3], 212, 88, 86)) + t(85, 262, a[0], 21, CREAM) + t(255, 262, a[2], 21, CREAM), a[4] + ' Not everyone has the same chance, though: that is the digital divide.'];
});
room('binary-bingo-and-final-challenge', '#234238', 'hand abacus bulb bell light-switch', v => {
  const n = Math.round(v * 1023), b = bits(n, 10), H = [52, 78, 86, 76, 40], one = (k, x) => { const w = k < 5 ? k : k - 5, thumb = k === 4 || k === 5, h = thumb ? 40 : H[k < 5 ? w : 4 - w] || 52, up = b[k] === '1', X = 20 + k * 30 + (k > 4 ? 12 : 0); return rr(X, 172 - (up ? h : 14), 22, (up ? h : 14) + 20, up ? '#ffcf9a' : '#a8754a', 10) + t(X + 11, 172 - (up ? h : 14) - 8, 512 >> k, 15, up ? SUN : '#8fa79b') + t(X + 11, 228, b[k], 21, up ? SUN : CREAM); };
  return [rr(16, 170, 150, 36, '#a8754a', 12) + rr(178, 170, 150, 36, '#a8754a', 12) + Array.from({ length: 10 }, (_, k) => one(k)).join('') + t(170, 280, dec(n), 46, SUN), n === 1023 ? 'All ten fingers up: 1\u00a0023. That is one less than 1\u00a0024, the next place.' : n ? `A finger that is up is 1. Add what the fingers are worth: ${b.replace(/^0+/, '')} is ${dec(n)}.` : 'All the fingers are down: 0. From right to left they are worth 1, 2, 4, 8 and so on, up to 512.'];
});
})();
