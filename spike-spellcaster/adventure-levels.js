/* The tasks and missions of Spike Spellcaster. Every one is solved by a program in scripts/check-spike-levels.js: run it after a change.
   id: never changes and is never used again, the browser keeps the stars by it.
   mat(shuffled, between): sets out the mat, again before every run, so it may differ each time. In px: 4 px is 1 cm, and the mat is 560 by 440
     with a 14 px wall around it. The robot is 40 px long; it can grip, lift or see an object whose middle is 18 to 46 px in front of its own.
     marks: areas that only a person sees. colours: areas that the colour sensor sees too. walls with rock: 1 are rocks.
   goals: score(v) answers 0 to 1, for no or all of the points; see view() in robot-world.js. In a task all goals together earn the first star.
   par: the most blocks, and the most seconds for a Python program, that still earn the third star. */
const ADVENTURE = (() => {
  const robot = (tool, extra) => ({ ports: { A: 'wheelL', B: 'wheelR', C: 'colour', D: 'distance', ...(tool ? { F: tool } : {}), ...extra } });
  const HOME = { name: 'home', label: 'HOME', fill: 'rgba(255,203,69,.45)' };
  const box = (name, x, y, w, h, more) => ({ name, x, y, w, h, label: name.toUpperCase(), ...more });
  const stop = o => ({ text: 'Stop inside the box', ...o });

  // Blocks as text, for a task that starts with a program
  const field = (n, v) => `<field name="${n}">${v}</field>`, value = (n, b) => `<value name="${n}">${b}</value>`;
  const num = n => `<block type="math_number">${field('NUM', n)}</block>`, get = v => `<block type="variables_get">${field('VAR', v)}</block>`;
  const sum = (op, a, b) => `<block type="math_arithmetic">${field('OP', op)}${value('A', a)}${value('B', b)}</block>`;
  const set = (v, b) => ['variables_set', field('VAR', v) + value('VALUE', b)];
  const stack = list => list.reduceRight((next, [type, inner]) => `<block type="${type}">${inner}${next ? `<next>${next}</next>` : ''}</block>`, '');
  const program = list => `<xml>${stack([['sp_on_start', field('LEFT', 'A') + field('RIGHT', 'B')], ...list]).replace('<block', '<block x="24" y="24"')}</xml>`;
  const PID = {
    xml: program([set('P', num(0.3)), set('I', num(0)), set('D', num(0)), set('total', num(0)), set('last', num(0)),
      ['controls_whileUntil', field('MODE', 'UNTIL') + value('BOOL', `<block type="logic_compare">${field('OP', 'LT')}${value('A', `<block type="sp_distance">${field('PORT', 'D')}</block>`)}${value('B', num(9))}</block>`) + `<statement name="DO">${stack([
        set('error', sum('MINUS', `<block type="sp_reflection">${field('PORT', 'C')}</block>`, num(50))),
        set('total', sum('ADD', get('total'), sum('MULTIPLY', get('error'), num(0.05)))),
        ['sp_steer_by', field('SPD', 40) + value('STEER', sum('ADD', sum('ADD', sum('MULTIPLY', get('P'), get('error')), sum('MULTIPLY', get('I'), get('total'))), sum('MULTIPLY', get('D'), sum('MINUS', get('error'), get('last')))))],
        set('last', get('error')), ['sp_wait', field('SEC', 0.05)]])}</statement>`], ['sp_stop', '']]),
    py: `P = 0.3
I = 0
D = 0
total = 0
last = 0
while distance_sensor.get_distance_cm() > 9:
    error = color_sensor.get_reflected_light() - 50
    total = total + error * 0.05
    steer = P * error + I * total + D * (error - last)
    motor_pair.start(steering=max(-100, min(100, steer)), speed=40)
    last = error
    wait_for_seconds(0.05)
motor_pair.stop()
`,
  };

  const until = (test, inner) => ['controls_whileUntil', field('MODE', 'UNTIL') + value('BOOL', test) + `<statement name="DO">${stack(inner)}</statement>`];
  const compare = (op, a, b) => `<block type="logic_compare">${field('OP', op)}${value('A', a)}${value('B', b)}</block>`;
  const DIST = `<block type="sp_distance">${field('PORT', 'D')}</block>`, LIGHT = `<block type="sp_reflection">${field('PORT', 'C')}</block>`;
  const drive = cm => ['sp_move', field('DIR', 1) + field('CM', cm)], wait = test => ['sp_wait_until', value('COND', test)], startAt = n => ['sp_start', field('STEER', 0) + field('SPD', n)], halt = ['sp_stop', ''];
  const CALIBRATE = {
    xml: program([set('white', num(95)), drive(15), set('black', num(5)), set('middle', num(50)),
      until(compare('LT', DIST, num(9)), [['sp_steer_by', field('SPD', 30) + value('STEER', sum('MULTIPLY', sum('MINUS', LIGHT, get('middle')), num(2)))], ['sp_wait', field('SEC', 0.05)]]), halt]),
    py: `white = 95
motor_pair.move(15)
black = 5
middle = 50
while distance_sensor.get_distance_cm() > 9:
    steer = (color_sensor.get_reflected_light() - middle) * 2
    motor_pair.start(steering=max(-100, min(100, steer)), speed=30)
    wait_for_seconds(0.05)
motor_pair.stop()
`,
  };
  const BUGS = {
    xml: program([startAt(50), wait(compare('GT', DIST, num(12))), halt, ['sp_turn', field('DIR', -100) + field('DEG', 90)], startAt(30), wait(`<block type="sp_is_colour">${field('PORT', 'C')}${field('COL', 'red')}</block>`), halt]),
    py: `motor_pair.start(0, 50)
wait_until(lambda: distance_sensor.get_distance_cm() > 12)
motor_pair.stop()
motor_pair.move(90, 'degrees', steering=-100)
motor_pair.start(0, 30)
wait_until(lambda: color_sensor.get_color() == 'red')
motor_pair.stop()
`,
  };

  const TASKS = [
    { id: 'd1', set: 'Drive', title: 'Stop in the box', brief: 'Drive forward and stop inside the blue box.', hint: 'Each square on the mat is 10 cm. Drag over the mat to measure.', par: { blocks: 1, time: 4 },
      build: robot(), mat: () => ({ start: [60, 220], marks: [box('box', 370, 180, 80, 80, { fill: 'rgba(59,130,246,.25)', label: '' })] }),
      goals: [stop({ score: v => v.robotIn('box') })] },
    { id: 'd2', set: 'Drive', title: 'Round the square', brief: 'Visit all four numbered pads and finish on pad 1.', hint: 'Every side is the same. A repeat block saves you a lot of work.', par: { blocks: 3, time: 10 },
      build: robot(), mat: () => ({ start: [180, 320], marks: [[180, 320], [380, 320], [380, 120], [180, 120]].map(([x, y], i) => ({ name: 'p' + (i + 1), pad: 1, label: String(i + 1), x: x - 30, y: y - 30, w: 60, h: 60, fill: 'rgba(59,130,246,.2)' })) }),
      goals: [{ text: 'Visit all four pads', score: v => ['p1', 'p2', 'p3', 'p4'].every(p => v.ev.pads.has(p)) }, { text: 'Finish on pad 1', end: 1, score: v => v.robotIn('p1') }] },
    { id: 'd3', set: 'Drive', title: 'Park in the garage', brief: 'Drive into the garage without touching the walls.', hint: 'Line up with the garage first, then turn.', par: { blocks: 3, time: 8 },
      build: robot(), mat: () => ({ start: [70, 90], walls: [{ x: 390, y: 290, w: 14, h: 136 }, { x: 496, y: 290, w: 14, h: 136 }], marks: [box('garage', 404, 330, 92, 96, { under: 1 })] }),
      goals: [{ text: 'Park in the garage', score: v => v.robotIn('garage') }] },

    { id: 's1', set: 'Sense', title: 'Stop near the wall', brief: 'Stop about 10 cm from the wall on the right. The robot starts in a new place every time.', hint: 'Start driving, wait until the distance is small enough, then stop. Is the robot too close? Stop a little earlier.', par: { blocks: 3, time: 5 },
      build: robot(), mat: (s, n) => ({ start: [n(60, 240), 220] }),
      goals: [{ text: 'Stop 7 to 13 cm from the wall', end: 1, score: v => v.distance() >= 7 && v.distance() <= 13 && Math.abs(v.heading()) < 20 }] },
    { id: 's2', set: 'Sense', title: 'Stop on red', brief: 'Stop when the colour sensor is on the red strip. The strip moves every time.', hint: 'The colour sensor is at the front of the robot. Look for the block "colour C is red?".', par: { blocks: 3, time: 5 },
      build: robot(), mat: (s, n) => { const x = n(220, 420); return { start: [60, 220], colours: [{ x: x - 90, y: 60, w: 40, h: 320, colour: 'blue' }, { x, y: 60, w: 40, h: 320, colour: 'red' }] }; },
      goals: [{ text: 'Stop on the red strip', end: 1, score: v => v.colourUnder() === 'red' }] },
    { id: 's3', set: 'Sense', title: 'Count the lines', brief: 'Drive to the wall and count the black lines on the way. Write the number on the hub, or print it.', hint: 'Keep the number in a variable. After you count a line, wait until the robot is off it before you look for the next one.', par: { blocks: 11, time: 7 },
      build: robot(), mat: (s, n) => { const k = n(2, 5); return { start: [60, 220], lines: s([140, 210, 280, 350, 420]).slice(0, k).map(x => ({ path: [{ x, y: 60 }, { x, y: 380 }], width: 16 })) }; },
      goals: [{ text: 'Show the right number', end: 1, score: v => { const t = String(v.ev.text ?? '').match(/\d+/); return !!t && +t[0] === lines.length && v.distance() < 25; } }] },

    { id: 'f1', set: 'Follow', title: 'Follow the line', brief: 'Follow the black line all the way to the finish.', hint: 'The block "follow line" is under Accuracy. How many seconds does the robot need?', par: { blocks: 1, time: 14 },
      build: robot(), mat: () => ({ start: [80, 360], lines: [{ path: [{ x: 80, y: 360 }, { x: 240, y: 360 }, { x: 330, y: 270 }, { x: 330, y: 170 }, { x: 420, y: 90 }, { x: 490, y: 90 }], width: 20 }],
        marks: [{ name: 'half', pad: 1, x: 310, y: 200, w: 40, h: 40, label: '', fill: 'rgba(59,130,246,.2)' }, box('finish', 430, 45, 105, 90)] }),
      goals: [{ text: 'Follow the line past the blue square', score: v => v.ev.pads.has('half') }, { text: 'Stop in the finish', end: 1, score: v => v.robotIn('finish') }] },
    { id: 'f2', set: 'Follow', title: 'Follow, then stop at green', brief: 'Follow the line and stop on the green patch. The patch moves every time.', hint: 'Follow the line for 0.1 seconds at a time, and repeat that until the colour is green.', par: { blocks: 2, time: 14 },
      build: robot(), mat: (s, n) => { const x = n(290, 440); return { start: [80, 330], lines: [{ path: [{ x: 80, y: 330 }, { x: 150, y: 330 }, { x: 240, y: 230 }, { x: 290, y: 200 }, { x: 510, y: 200 }], width: 20 }], colours: [{ x: x + 20, y: 170, w: 48, h: 60, colour: 'green' }] }; },
      goals: [{ text: 'Stop on the green patch', end: 1, score: v => v.colourUnder() === 'green' }] },

    { id: 'f3', set: 'Follow', title: 'Your own line follower', brief: 'Reach the finish with a line follower that you build yourself, without the "follow line" block.', hint: 'In a loop: steer by the reflected light minus 50, then wait 0.05 seconds. Stop when the wall is near. The lesson "Line following" under Learn shows how.', par: { blocks: 4, time: 16 },
      build: robot(), lesson: 'line', mat: () => ({ start: [70, 330], lines: [{ path: [{ x: 70, y: 340 }, { x: 160, y: 340 }, { x: 250, y: 250 }, { x: 250, y: 200 }, { x: 330, y: 120 }, { x: 546, y: 120 }], width: 24 }], marks: [box('finish', 440, 65, 106, 100)] }),
      goals: [{ text: 'Stop in the finish', end: 1, score: v => v.robotIn('finish') }, { text: 'Do not use the "follow line" block', end: 1, score: v => !v.uses('sp_follow_line') }] },
    { id: 'f4', set: 'Follow', title: 'Tune the PID', brief: 'This program already has P, I and D, but the robot loses the line. Change the numbers until it reaches the finish. For the third star, raise the speed and tune again.', hint: 'Leave I and D at 0 and raise P in small steps. If the robot shakes, lower P or try a little D, up to 1. The speed is in the block "start driving, steer by".', par: { time: 4.6 },
      build: robot(), lesson: 'pid', program: PID, mat: () => ({ start: [60, 220], lines: [{ path: Array.from({ length: 62 }, (_, i) => ({ x: 60 + i * 8, y: 232 + 85 * Math.sin(i / 9.5) * Math.min(1, i / 12) * (i > 52 ? 1 - (i - 52) / 40 : 1) })), width: 24 }], marks: [box('finish', 452, 150, 94, 130, { label: '' })] }),
      goals: [{ text: 'Stop in the finish', end: 1, score: v => v.robotIn('finish') }] },

    { id: 'c1', set: 'Decide', title: 'Which way?', brief: 'Drive to the coloured square. Red means go to the left garage. Blue means go to the right garage.', hint: 'Use one if-else block. The left garage is at the top of the mat.', par: { blocks: 6, time: 6 },
      build: robot(), mat: s => { const c = s(['red', 'blue'])[0]; return { start: [80, 220], colours: [{ x: 290, y: 180, w: 80, h: 80, colour: c }], marks: [box('left', 280, 30, 100, 90, { fill: 'rgba(239,68,68,.25)' }), box('right', 280, 320, 100, 90, { fill: 'rgba(59,130,246,.25)', under: 1 })] }; },
      goals: [{ text: 'Park in the garage that the colour asks for', end: 1, score: v => v.robotIn(colourZones[0].colour === 'red' ? 'left' : 'right') }] },

    { id: 'a1', set: 'Attachments', title: 'Grab the apple', brief: 'Pick up the apple with the gripper on port F and put it in the basket.', hint: 'Drive up to the apple, close the gripper, drive, open the gripper. If you turn around, the front of the robot still has the apple.', par: { blocks: 5, time: 7 },
      build: robot('gripper'), mat: () => ({ start: [80, 340], marks: [box('basket', 300, 40, 110, 100)], objs: [{ kind: 'apple', x: 355, y: 340 }] }),
      goals: [{ text: 'Carry the apple to the basket', score: v => v.objs[0].carried && v.inMark(v.objs[0], 'basket') }] },
    { id: 'a2', set: 'Attachments', title: 'Lift the crate', brief: 'Lift the heavy crate with the forklift on port F and put it on the shelf.', hint: 'Drive until the forks are under the crate, then raise them. Lower them when the crate is above the shelf.', par: { blocks: 5, time: 7 },
      build: robot('forklift'), mat: () => ({ start: [80, 100], marks: [{ ...box('shelf', 156, 326, 96, 88), shelf: 1, fill: '#d8b98a', under: 1 }], objs: [{ kind: 'crate', x: 240, y: 100, colour: 'blue' }, { kind: 'cone', x: 120, y: 300 }] }),
      goals: [{ text: 'Put the crate on the shelf', score: v => v.objs[0].shelved && v.inMark(v.objs[0], 'shelf') }, { text: 'Leave the cone where it is', end: 1, score: v => v.still(v.objs[1]) }] },
    { id: 'a3', set: 'Attachments', title: 'Flip the switches', brief: 'Switch on both lights with the swing arm on port F.', hint: 'The arm is on the right side of the robot. Stop next to a switch, swing the arm out, and swing it back before the next one.', par: { blocks: 6, time: 6 },
      build: robot('arm'), mat: () => ({ start: [80, 200], objs: [{ kind: 'switch', x: 240, y: 240, name: 'light 1' }, { kind: 'switch', x: 420, y: 240, name: 'light 2' }] }),
      goals: [{ text: 'Switch on light 1', score: v => v.objs[0].lit }, { text: 'Switch on light 2', score: v => v.objs[1].lit }] },

    { id: 'g1', set: 'Skills', title: 'Straight with the gyro', brief: 'The right wheel of this robot is a little weak, so it drifts. Reach the box at the end of the road all the same.', hint: 'The blocks "drive straight" and "turn to heading" under Accuracy use the gyro. They correct the robot while it drives.', par: { blocks: 3, time: 10 },
      build: robot(), lesson: 'drive', weak: 0.03, mat: () => ({ start: [60, 100], marks: [{ name: 'road', label: '', x: 30, y: 70, w: 440, h: 60 }, box('box', 410, 310, 60, 70, { label: '', fill: 'rgba(59,130,246,.25)' })] }),
      goals: [stop({ score: v => v.robotIn('box') })] },
    { id: 'g2', set: 'Skills', title: 'Square up', brief: 'The robot starts crooked, at a different angle every time. Use the wall at the top to make it straight, and then drive into the box.', hint: 'Keep driving against the wall for a moment and the robot turns straight. Then back up 20 cm, turn right and drive about 88 cm.', par: { blocks: 6, time: 11 },
      build: robot(null, { E: 'force' }), lesson: 'place', square: 1, second: { text: 'Stand straight against a wall once', score: v => v.ev.squared },
      mat: (s, n) => ({ start: [90, 190, -90 + s([-1, 1])[0] * n(7, 14)], marks: [box('box', 378, 82, 130, 64)] }), goals: [stop({ score: v => v.robotIn('box') })] },
    { id: 'g3', set: 'Skills', title: 'Calibrate first', brief: 'The light in this room is different every time, so 50 is not the middle any more. Measure white and black yourself, then follow the line to the finish.', hint: 'Set white to the reflected light before the robot drives, and black after the 15 cm, on the black block. The middle is white plus black, divided by 2.', par: { time: 12 },
      build: robot(), lesson: 'light', program: CALIBRATE, mat: (s, n) => ({ start: [60, 260], light: { black: n(4, 14), white: n(38, 60) }, lines: [{ path: [{ x: 142, y: 260 }, { x: 150, y: 260 }], width: 52 }, { path: [{ x: 150, y: 260 }, { x: 230, y: 260 }, { x: 300, y: 220 }, { x: 370, y: 180 }, { x: 546, y: 180 }], width: 24 }], marks: [box('finish', 440, 125, 106, 100)] }),
      goals: [{ text: 'Stop in the finish', end: 1, score: v => v.robotIn('finish') }] },
    { id: 'g4', set: 'Skills', title: 'One block, four switches', brief: 'Flip all four switches with the swing arm on port F. Make your own block for the part that repeats.', hint: 'Open "My blocks" and make a block called "flip": swing the arm out, swing it back. Then your program is only: drive, flip, drive, flip…', par: { blocks: 10, time: 10 },
      build: robot('arm'), lesson: 'mine', mat: () => ({ start: [60, 200], objs: [160, 280, 340, 480].map((x, i) => ({ kind: 'switch', x, y: 240, name: 'light ' + (i + 1) })) }),
      goals: [{ text: 'Switch on all four lights', score: v => v.objs.every(o => o.lit) }] },
    { id: 'g5', set: 'Skills', title: 'Find the three mistakes', brief: 'This program should drive to the wall, turn right and stop on the green strip. It has three mistakes. Find them.', hint: 'Run it and look at the first thing that goes wrong. Fix only that, and run it again.', par: { blocks: 7, time: 9 },
      build: robot(), lesson: 'bugs', program: BUGS, mat: (s, n) => ({ start: [70, 90], colours: [{ x: 400, y: n(230, 340), w: 146, h: 36, colour: 'green' }] }),
      goals: [{ text: 'Stop on the green strip', end: 1, score: v => v.colourUnder() === 'green' }] },
    { id: 'g6', set: 'Skills', title: 'Do not drop the tower', brief: 'The robot carries a tower of blocks. It falls over when the speed jumps by more than 25 at once, and that includes stopping. Bring it to the box.', hint: 'Speed up in steps: 25, a short wait, then 50. Slow down in steps too, before you stop.', par: { time: 5 },
      build: robot(), lesson: 'smooth', tower: 1, mat: () => ({ start: [60, 220], marks: [box('box', 420, 175, 90, 90, { label: '', fill: 'rgba(59,130,246,.25)' })] }),
      goals: [stop({ score: v => v.robotIn('box'), end: 1 }), { text: 'The tower is still standing', end: 1, score: v => !v.ev.fell }] },

    { id: 'b1', set: 'Build', title: 'The hole in the wall', brief: 'Drive along the wall on the right, and stop next to the hole. The hole is in a new place every time. Where must the distance sensor sit?', hint: 'Put the distance sensor on the right side. Start driving, wait until the distance is more than 20, and stop.', par: { blocks: 3, time: 10 },
      build: { ports: { A: 'wheelL', B: 'wheelR', D: 'distance' } }, own: 1, ready: { ports: { A: 'wheelL', B: 'wheelR', D: 'distance' }, at: { distance: 'right' } }, why: 'Its distance sensor looks to the right, at the wall.', lesson: 'mount',
      mat: (s, n) => { const x = n(200, 400); return { start: [60, 200], walls: [{ x: 14, y: 250, w: x - 14, h: 26 }, { x: x + 72, y: 250, w: 546 - x - 72, h: 26 }], marks: [{ name: 'hole', label: '', x, y: 150, w: 72, h: 100, fill: 'rgba(59,130,246,.18)' }] }; },
      goals: [{ text: 'Stop next to the hole', end: 1, score: v => Math.abs(v.base.x - v.mark('hole').x - 36) < 42 }] },
    { id: 'b2', set: 'Build', title: 'Two eyes on the line', brief: 'Follow the line and stop on the crossing. With one colour sensor the crossing is hard to see. With two it is easy.', hint: 'Put one colour sensor at the front left and one at the front right. Steer by the left light minus the right light, until both see less than 30.', par: { time: 14 },
      build: { ports: { A: 'wheelL', B: 'wheelR', C: 'colour' } }, own: 1, ready: { ports: { A: 'wheelL', B: 'wheelR', C: 'colour', E: 'colour2' }, at: { colour: 'frontLeft', colour2: 'frontRight' } }, why: 'It has one colour sensor on each side of the line: left on C and right on E.', lesson: 'mount',
      mat: (s, n) => { const x = n(400, 480); return { start: [60, 300], lines: [{ path: [{ x: 50, y: 300 }, { x: 140, y: 300 }, { x: 200, y: 270 }, { x: 250, y: 210 }, { x: 310, y: 180 }, { x: 546, y: 180 }], width: 20 }, { path: [{ x, y: 90 }, { x, y: 270 }], width: 20 }], marks: [{ name: 'cross', label: '', x: x - 44, y: 140, w: 88, h: 80, fill: 'rgba(59,130,246,.18)' }] }; },
      goals: [{ text: 'Stop on the crossing', end: 1, score: v => v.robotIn('cross') }] },
    { id: 'b3', set: 'Build', title: 'One trip, two penguins', brief: 'Bring both penguins to the box. One stands in front of the robot and one behind it. You may use two attachments.', hint: 'Put the gripper at the front and the forklift at the back. Pick up one, drive back to the other, pick that up too, and drive to the box.', par: { time: 13 },
      build: robot('gripper'), own: 1, ready: { ...robot('gripper', { E: 'forklift' }), at: { gripper: 'front', forklift: 'back' } }, why: 'It has a gripper at the front and a forklift at the back.', lesson: 'mount',
      mat: () => ({ start: [280, 110], marks: [box('box', 225, 270, 110, 156, { label: '', fill: 'rgba(59,130,246,.25)' })], objs: [{ kind: 'penguin', x: 400, y: 110 }, { kind: 'penguin', x: 160, y: 110 }] }),
      goals: [{ text: 'Both penguins in the box', end: 1, score: v => v.objs.filter(o => v.inMark(o, 'box')).length / 2 }] },
  ];

  const START = { ports: { A: 'wheelL', B: 'wheelR' } };
  const parked = pts => ({ text: 'Finish parked at home', pts, end: 1, score: v => v.robotIn('home') });
  const clean = pts => ({ text: 'Do not bump into anything', pts, end: 1, score: v => v.ev.crashes === 0 });
  const put = (list, m, v) => list.filter(o => v.inMark(o, m)).length / list.length;

  const MISSIONS = [
    { id: 'm1', stars: 0, title: 'Harbour Clean-up', build: START, ready: { ports: { A: 'wheelL', B: 'wheelR' }, front: 'plough' }, why: 'The plough pushes a whole row at once.', floor: '#d9ecf2', parts: ['plough', 'gripper'],
      brief: 'Litter has drifted into the harbour. Push it into the recycling area before the tide comes in, and leave the buoys where they are.',
      tip: 'A plough can push a whole row at once. A gripper is more careful, but it carries one thing at a time.',
      mat: () => ({ start: [70, 220], marks: [{ ...HOME, x: 24, y: 175, w: 90, h: 90 }, box('recycling', 420, 70, 126, 300, { fill: 'rgba(34,197,94,.25)' })],
        objs: [['bottle', 220, 220], ['can', 300, 220], ['bottle', 200, 120], ['drink', 300, 120], ['can', 260, 320]].map(([kind, x, y]) => ({ kind, x, y, litter: 1 })).concat([{ kind: 'buoy', x: 350, y: 170 }, { kind: 'buoy', x: 350, y: 270 }]) }),
      goals: [{ text: 'Litter in the recycling area, 12 points each', pts: 60, score: v => put(v.objs.filter(o => o.litter), 'recycling', v) },
        { text: 'Buoys not moved, 10 points each', pts: 20, end: 1, score: v => v.of('buoy').filter(v.still).length / 2 }, parked(20)],
      surprise: { text: 'Finish with the hub light on green, to show that the harbour is open.', score: v => v.ev.light === 'green' && v.robotIn('home') } },

    { id: 'm2', stars: 2, title: 'Penguin Rescue', build: START, ready: robot('gripper'), why: 'The gripper carries one penguin at a time.', floor: '#e6f1f8', parts: ['gripper', 'forklift'],
      brief: 'The ice is breaking up. Carry the three penguins to the safe island. Pushing a penguin over the ice counts for only half.',
      tip: 'Plan the shortest route on paper first. Which penguin comes first?',
      mat: () => ({ start: [80, 370], marks: [{ ...HOME, x: 35, y: 325, w: 90, h: 90, under: 1 }, box('island', 400, 30, 146, 130, { fill: '#ffffff' })],
        objs: [['penguin', 240, 370], ['penguin', 80, 130], ['penguin', 280, 230], ['cone', 180, 200], ['cone', 400, 260]].map(([kind, x, y]) => ({ kind, x, y })) }),
      goals: [{ text: 'Penguins carried to the island, 20 points each', pts: 60, score: v => v.of('penguin').reduce((n, p) => n + (v.inMark(p, 'island') ? (p.carried ? 1 : 0.5) : 0), 0) / 3 },
        { text: 'Cones not moved, 10 points each', pts: 20, end: 1, score: v => v.of('cone').filter(v.still).length / 2 }, parked(20)],
      surprise: { text: 'Show a heart on the hub when all three penguins are safe.', score: v => v.ev.image === 'HEART' && v.of('penguin').every(p => v.inMark(p, 'island')) } },

    { id: 'm3', stars: 4, title: 'Fruit Farm', build: START, ready: robot('gripper'), why: 'The colour sensor at the front sees whether an apple is red, and the gripper picks it.', floor: '#e9f0d8', parts: ['gripper', 'colour'], changes: 1,
      brief: 'Pick only the ripe, red apples and put them in the basket. The green ones must stay on their trees. Nobody knows which apples are ripe until the robot looks.',
      tip: 'Drive up to an apple until the colour sensor can see it, then let the program decide with an if block.',
      mat: s => { const c = s(['red', 'red', 'green', 'green']); return { start: [80, 330], marks: [{ ...HOME, x: 35, y: 285, w: 90, h: 90 }, box('basket', 330, 310, 216, 116, { fill: 'rgba(185,138,78,.35)', under: 1 })].concat([160, 260, 360, 460].map((x, i) => ({ name: 't' + i, x: x - 26, y: 40, w: 52, h: 64, label: 'Tree ' + (i + 1), fill: 'rgba(23,96,45,.25)', edge: '#17602d' }))), objs: [160, 260, 360, 460].map((x, i) => ({ kind: 'apple', x, y: 90, colour: c[i] })) }; },
      goals: [{ text: 'Ripe apples in the basket, 30 points each', pts: 60, score: v => put(v.objs.filter(o => o.colour === 'red'), 'basket', v) },
        { text: 'Green apples left on the tree, 10 points each', pts: 20, end: 1, score: v => v.objs.filter(o => o.colour === 'green' && v.still(o)).length / 2 }, parked(20)],
      surprise: { text: 'Beep once for every ripe apple, so exactly two beeps.', score: v => v.ev.beeps === 2 && put(v.objs.filter(o => o.colour === 'red'), 'basket', v) === 1 } },

    { id: 'm4', stars: 7, title: 'Power the Town', build: START, ready: robot('arm'), why: 'The colour sensor follows the cable, the arm on the right flips the switches, and the distance sensor sees the wall at the end.', floor: '#ece7da', parts: ['arm', 'colour'], changes: 1,
      brief: 'The power is out. Follow the cable around the town and flip the three switches. Each switch is beside a yellow patch, and the patches move every time.',
      tip: 'Follow the line for 0.1 seconds at a time until you see yellow. After the switch, follow the line for 1 second more to get off the patch, and then look for the next one.',
      mat: (s, n) => { const a = n(200, 350), b = n(205, 260), c = n(200, 350), p = (x, y, w, h) => ({ x, y, w, h, colour: 'yellow' });
        return { start: [80, 360], lines: [{ path: [{ x: 80, y: 360 }, { x: 410, y: 360 }, { x: 470, y: 300 }, { x: 470, y: 150 }, { x: 410, y: 90 }, { x: 90, y: 90 }], width: 20 }], colours: [p(a, 335, 24, 50), p(445, b - 24, 50, 24), p(c - 24, 65, 24, 50)],
          marks: [box('town', 30, 45, 100, 90, { label: 'TOWN', fill: 'rgba(255,203,69,.45)' })], objs: [{ kind: 'switch', x: a - 4, y: 400, name: 'the school' }, { kind: 'switch', x: 510, y: b + 4, name: 'the clinic' }, { kind: 'switch', x: c + 4, y: 50, name: 'the library' }] }; },
      goals: [...['the school', 'the clinic', 'the library'].map((t, i) => ({ text: 'Power for ' + t, pts: 25, score: v => v.objs[i].lit })), { text: 'Finish parked in the town', pts: 15, end: 1, score: v => v.robotIn('town') }, clean(10)],
      surprise: { text: 'Write how many switches you flipped on the hub: 3.', score: v => /^\s*3\s*$/.test(v.ev.text || '') && v.objs.every(o => o.lit) } },

    { id: 'm5', stars: 10, title: 'Warehouse Shift', build: START, ready: robot('forklift'), why: 'The colour sensor reads the crate, and the forklift lifts it.', floor: '#ebe6df', parts: ['forklift', 'colour'], changes: 1,
      brief: 'Three heavy crates must go onto the shelves. Each crate belongs on the shelf with its own colour, and the crates stand in a new order every time.',
      tip: 'Look at the colour before you lift. A function or a variable for the right shelf saves many blocks.',
      mat: s => { const c = s(['red', 'blue', 'yellow']), y = [100, 220, 340]; return { start: [80, 220], marks: [{ ...HOME, x: 35, y: 175, w: 90, h: 90 }].concat(['red', 'blue', 'yellow'].map((k, i) => ({ name: k, label: k.toUpperCase(), shelf: 1, x: 460, y: y[i] - 40, w: 86, h: 80, fill: { red: '#f6b4ae', blue: '#b5cdf8', yellow: '#f4dc8a' }[k] }))), objs: y.map((yy, i) => ({ kind: 'crate', x: 200, y: yy, colour: c[i] })) }; },
      goals: [{ text: 'Crates on the right shelf, 25 points each', pts: 75, score: v => v.objs.reduce((n, o) => n + (o.shelved ? (v.inMark(o, o.colour) ? 1 : 0.4) : 0), 0) / 3 }, parked(15), clean(10)],
      surprise: { text: 'The truck leaves early: finish everything within 45 seconds.', score: v => v.ev.time <= 45 && v.objs.every(o => o.shelved && v.inMark(o, o.colour)) } },

    { id: 'm6', stars: 13, title: 'Mars Base', build: START, ready: robot('gripper'), why: 'The distance sensor finds the boulder, and the gripper carries the samples.', floor: '#e9c3a4', parts: ['gripper', 'distance'], changes: 1,
      brief: 'Bring three rock samples back to the base. A dust storm drops a boulder in one of the three lanes, and it is in a new lane every time.',
      tip: 'The distance sensor tells you whether a lane is open. The sample behind the boulder can still be reached from the side.',
      mat: s => { const y = [90, 220, 350], b = s([0, 1, 2])[0]; return { start: [80, 220], walls: [{ x: 265, y: y[b] - 30, w: 60, h: 60, rock: 1 }], marks: [{ ...HOME, label: 'BASE', x: 26, y: 120, w: 110, h: 200 }], objs: y.map(yy => ({ kind: 'sample', x: 490, y: yy })) }; },
      goals: [{ text: 'Samples in the base, 25 points each', pts: 75, score: v => put(v.objs, 'home', v) }, { ...parked(15), text: 'Finish parked in the base' }, clean(10)],
      surprise: { text: 'Finish facing the samples again, ready for the next trip.', score: v => Math.abs(v.heading()) < 12 && v.robotIn('home') && put(v.objs, 'home', v) === 1 } },

    { id: 'm7', stars: 16, title: 'Mini RoboMission', build: START, ready: robot('forklift', { D: 'arm' }), why: 'The forklift takes the crate and the penguin, and the arm on the right flips the switch.', floor: '#efe9d9', parts: ['forklift', 'arm', 'colour'], changes: 1, boss: 1,
      brief: 'Everything at once, as in a real WRO round: a crate, a penguin, a switch and litter on one mat, in two minutes. The crate is red or blue, and must go to the depot with that colour.',
      tip: 'You choose the robot and the order. Do the jobs you are sure of first.',
      mat: s => ({ start: [80, 370], marks: [{ ...HOME, x: 35, y: 325, w: 90, h: 90, under: 1 }, box('red', 440, 320, 106, 100, { fill: '#f6b4ae', label: 'RED DEPOT' }), box('blue', 440, 20, 106, 100, { fill: '#b5cdf8', label: 'BLUE DEPOT' }), box('island', 210, 20, 110, 90, { fill: '#fff' }), box('bin', 18, 180, 90, 90, { fill: 'rgba(34,197,94,.25)' })],
        objs: [{ kind: 'crate', x: 250, y: 370, colour: s(['red', 'blue'])[0] }, { kind: 'penguin', x: 80, y: 80 }, { kind: 'switch', x: 370, y: 180, name: 'the power' }, { kind: 'bottle', x: 180, y: 216, litter: 1 }, { kind: 'can', x: 220, y: 236, litter: 1 }] }),
      goals: [{ text: 'Crate in the depot with its colour', pts: 25, score: v => v.inMark(v.objs[0], v.objs[0].colour) }, { text: 'Penguin on the island', pts: 20, score: v => v.inMark(v.objs[1], 'island') * (v.objs[1].carried ? 1 : 0.5) },
        { text: 'Power switched on', pts: 15, score: v => v.objs[2].lit }, { text: 'Litter in the bin, 10 points each', pts: 20, score: v => put(v.objs.filter(o => o.litter), 'bin', v) }, parked(20)],
      surprise: { text: 'Beep and show YES on the hub when everything is done.', score: v => v.ev.image === 'YES' && v.ev.beeps > 0 && v.robotIn('home') } },
  ];
  TASKS.forEach(t => t.kind = 'task'); MISSIONS.forEach(m => m.kind = 'mission');
  const byId = Object.create(null); [...TASKS, ...MISSIONS].forEach(l => byId[l.id] = l);
  return { TASKS, MISSIONS, byId };
})();
