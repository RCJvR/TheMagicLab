/* The lessons under Learn in Spike Spellcaster: one idea at a time, each with something to try. The small robot is follow-sim.js.
   A step has text and any of: spot (slide the sensor over a line), ask (a question), run (a robot on a line, with sliders)
   and lab (sliders, calc(values) for the result, say() for the words under the picture and draw(c, values, result, share), where share goes from 0 to 1 in secs).
   goal.ok(r) sees the reading or the run and says whether the learner has done it. scripts/check-spike-lessons.js checks every goal. */
const SPIKE_LESSONS = (() => {
  const S = FollowSim, P = (label, min, max, step, value) => ({ label, min, max, step, value });
  // Pictures for the labs, 760 wide
  const INK = '#14202c', MAT = '#f3efe4', RED = '#d9480f', BLUE = '#1f4fa8', GREEN = '#22a05a', round = (n, d = 1) => Math.round(n * 10 ** d) / 10 ** d;
  const base = (c, h, fill = MAT) => { c.fillStyle = fill; c.fillRect(0, 0, 760, h); }, text = (c, t, x, y, align = 'left', fill = INK) => { c.fillStyle = fill; c.textAlign = align; c.fillText(t, x, y); };
  const line = (c, pts, col, w = 3, dash = []) => { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash); c.beginPath(); pts.forEach(p => c.lineTo(p[0], p[1])); c.stroke(); c.setLineDash([]); };
  const bot = (c, x, y, deg = 0) => { c.save(); c.translate(x, y); c.rotate(deg * Math.PI / 180); c.scale(1.5, 1.5); RobotWorld.body(c); c.fillStyle = '#ef4444'; c.beginPath(); c.arc(9, 0, 3.5, 0, 7); c.fill(); c.restore(); };
  const goalBox = (c, x, y, w, h, t) => { c.fillStyle = 'rgba(34,160,90,.25)'; c.fillRect(x, y, w, h); c.strokeStyle = GREEN; c.lineWidth = 2; c.strokeRect(x, y, w, h); if (t) text(c, t, x + w / 2, y - 8, 'center'); };
  // A robot that pulls to the right for 100 cm. The gyro correction turns it back, a little late.
  const drift = k => { const pts = [], old = []; let y = 0, h = 0; for (let x = 0; x <= 100; x += 0.5) { pts.push([x, y, h]); old.push(h); h += 0.12 - k * (old[old.length - 9] || 0) * 0.05; h = Math.max(-60, Math.min(60, h)); y += 0.5 * Math.sin(h * Math.PI / 180); } return { pts, miss: y, most: Math.max(...pts.map(p => Math.abs(p[2]))) }; };
  // Turning to 90 degrees: the robot keeps sliding for a moment when it stops
  const slide = v => v * v / 500;
  const JOBS = [['Litter', 40, 25], ['Crates', 50, 40], ['Signs', 30, 15], ['Bridge', 60, 50], ['Drive home', 20, 10]];
  const GEARS = [12, 20, 28, 36];

  return [
    { id: 'drive', title: 'Driving accurately', sub: 'From wheel turns to centimetres, and straight with the gyro', task: 'g1', steps: [
      { title: 'One turn of the wheel', text: ['The robot does not know what a centimetre is. It only knows how far its motors have turned.', 'Each time the wheel turns once, the robot moves as far as the wheel is around. For the small SPIKE wheel that is 17.6 cm.', '<code>turns = distance ÷ 17.6</code>'],
        lab: { size: 230, secs: 1.2, sliders: { deg: P('Degrees', 0, 1440, 90, 360) }, calc: v => ({ cm: v.deg / 360 * 17.6 }), say: (r, v) => `${round(v.deg / 360, 2)} turns: the robot drives <b>${round(r.cm)} cm</b>`,
          draw: (c, v, r, q) => { base(c, 230); const X = n => 60 + n * 9, x = X(r.cm * q); goalBox(c, X(44) - 9, 60, 18, 120, '44 cm'); line(c, [[40, 180], [740, 180]], INK); for (let n = 0; n <= 70; n += 10) { line(c, [[X(n), 180], [X(n), 192]], INK, 2); text(c, n, X(n), 214, 'center'); }
            const R = 25.2; c.fillStyle = INK; c.beginPath(); c.arc(x, 180 - R, R, 0, 7); c.fill(); c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(x, 180 - R, R * .62, 0, 7); c.fill(); const a = v.deg * q * Math.PI / 180 + Math.PI / 2; line(c, [[x, 180 - R], [x + R * Math.cos(a), 180 - R + R * Math.sin(a)]], RED, 4); } },
        goal: { text: 'Drive exactly 44 cm.', ok: r => Math.abs(r.cm - 44) < 0.5 }, done: '44 ÷ 17.6 = 2.5 turns, and 2.5 × 360 = 900 degrees. The "drive" block does this sum for you, as long as it knows the right wheel.' },
      { title: 'Straight is not always straight', text: ['No two motors are exactly the same. This robot pulls to the right, although both motors get the same speed.', 'The gyro in the hub measures which way the robot points. If it points a little to the right, steer a little to the left. That is the same idea as following a line.', '<code>steering = (0 − heading) × strength</code>'],
        lab: { size: 260, secs: 1.8, sliders: { k: P('Strength', 0, 10, 0.5, 0) }, calc: v => drift(v.k), say: r => `After 100 cm the robot is <b>${round(Math.abs(r.miss))} cm</b> off the line${r.most > 20 ? ', and it swings wildly' : ''}`,
          draw: (c, v, r, q) => { base(c, 260); line(c, [[60, 90], [740, 90]], '#9aa3ad', 2, [6, 5]); text(c, 'where it should drive', 60, 44); const n = Math.max(1, Math.round(r.pts.length * q)), at = p => [60 + p[0] * 6.4, 90 + p[1] * 12]; line(c, r.pts.slice(0, n).map(at), RED); const p = r.pts[n - 1]; bot(c, ...at(p), p[2]); } },
        goal: { text: 'End less than 1.5 cm off the line, without swinging.', ok: r => Math.abs(r.miss) < 1.5 && r.most < 5 }, done: 'The robot keeps correcting itself. A strength that is too high makes it swing, exactly like P on a line.' },
      { title: 'Turning without sliding past', text: ['A robot is heavy. When the motors stop, it still slides on for a moment. The faster it turns, the further it slides.'],
        lab: { size: 260, secs: 1.4, sliders: { v: P('Turn speed', 10, 100, 5, 80) }, calc: v => ({ end: 90 + slide(v.v), time: 90 / v.v / 3 + 0.2 }), say: r => `The robot stops at <b>${Math.round(r.end)}°</b> after ${round(r.time)} s`,
          draw: (c, v, r, q) => { base(c, 260); const ray = (d, col, w, dash) => line(c, [[380, 60], [380 + 180 * Math.cos(d * Math.PI / 180), 60 + 180 * Math.sin(d * Math.PI / 180)]], col, w, dash); ray(0, '#9aa3ad', 2, [6, 5]); ray(90, GREEN, 4); text(c, '0°', 574, 66); text(c, '90°', 396, 248); ray(r.end * q, RED, 3); bot(c, 380, 60, r.end * q); } },
        goal: { text: 'Stop within 2° of 90°, in less than 1.6 seconds.', ok: r => Math.abs(r.end - 90) <= 2 && r.time < 1.6 }, done: 'Slower is more accurate, but too slow wastes time. Teams turn fast first, and slowly for the last few degrees.' },
      { title: 'Headings add up', text: ['The gyro remembers. It counts from the moment that the program starts: right is plus, left is minus.'],
        ask: { q: 'The robot starts at 0°. It turns 90° right and then 30° left. What does the gyro show?', options: ['30°', '60°', '120°'], right: 1, yes: 'Yes: 90 − 30 = 60.', no: 'Not quite. Right is plus 90 and left is minus 30.' },
        after: 'So "turn to heading 90" is better than "turn 90 degrees": it also repairs the small errors of all the earlier turns.' },
      { title: 'Now drive it', text: ['In the next task the right wheel is weak. Two blocks under Accuracy help you:'], list: ['"drive straight" checks the gyro all the way.', '"turn to heading" turns until the gyro shows the right number.'], after: 'Try it first with the ordinary "drive" block, so that you can see the difference.' },
    ] },
    { id: 'place', title: 'Knowing where you are', sub: 'Walls and lines that take small errors away', task: 'g2', steps: [
      { title: 'A small error grows', text: ['The robot starts a tiny bit crooked. At first you hardly see it. After a metre it is far away from its target.'],
        lab: { size: 260, secs: 1.4, sliders: { a: P('Crooked by', 0, 12, 1, 0) }, unit: '°', calc: v => ({ miss: 100 * Math.sin(v.a * Math.PI / 180), a: v.a }), say: r => `After 100 cm it misses the middle by <b>${round(r.miss)} cm</b>`,
          draw: (c, v, r, q) => { base(c, 260); goalBox(c, 660, 40, 60, 60, 'box'); line(c, [[60, 70], [740, 70]], '#9aa3ad', 2, [6, 5]); const e = [60 + 630 * q, 70 + 6.3 * r.miss * q]; line(c, [[60, 70], e], RED); bot(c, ...e, v.a); } },
        goal: { text: 'The box is about 10 cm wide. Find the smallest angle at which the robot misses its middle by more than 5 cm.', ok: r => r.a === 3 }, done: 'Only 3 degrees! You can hardly see that when you put the robot down. So good teams do not trust one long drive.' },
      { title: 'Square up against a wall', text: ['Drive gently against a wall and keep pushing for a moment. One side touches first, and then the other side catches up. Now the robot is straight again, whatever happened before.'],
        lab: { size: 260, secs: 1.6, sliders: { t: P('Push for', 0, 1.5, 0.1, 0) }, unit: ' s', calc: v => ({ left: Math.max(0, 14 - v.t * 20), t: v.t }), say: r => r.left ? `Still crooked by <b>${round(r.left)}°</b>` : '<b>Straight.</b> Now the robot knows its direction and its place',
          draw: (c, v, r, q) => { base(c, 260); c.fillStyle = '#e8c53a'; c.fillRect(640, 0, 120, 260); text(c, 'wall', 700, 134, 'center'); const d = Math.min(1, q * 2), now = q < .5 ? 14 : 14 - (14 - r.left) * (q - .5) * 2; bot(c, 160 + 451 * d - now * .3, 130, now); line(c, [[60, 130], [600, 130]], '#9aa3ad', 2, [6, 5]); } },
        goal: { text: 'Push just long enough to be straight, but not longer than 1 second.', ok: r => !r.left && r.t <= 1 }, done: 'A short push is enough. Drive slowly, so that the robot does not bounce off.' },
      { title: 'Count the lines', text: ['Lines on the mat work like street signs. "Drive to the third line" is more certain than "drive 60 cm".', 'But the program looks many times a second, and the robot needs a moment to cross a line.'],
        ask: { q: 'The program adds 1 each time it sees black. There are three lines, but it counts 24. Why?', options: ['The sensor is broken', 'It counts the same line many times', 'The robot is too slow'], right: 1, yes: 'Yes. It sees the same black line again and again while it drives over it.', no: 'The sensor works, and driving faster does not solve it. What does the program see while it is still on the first line?' },
        after: 'So after every black, wait until it sees white again. Only then look for the next line.' },
      { title: 'Now use the wall', text: ['In the next task the robot starts crooked, by a different angle every time. You cannot know the angle, and you do not need to:'], list: ['Drive against the wall and keep pushing for a moment.', 'Back up.', 'Turn, and drive to the box.'], after: 'The robot must have a force sensor in front, so that it may touch the wall. It is already on.' },
    ] },
    { id: 'line', title: 'Line following', sub: 'How a robot stays on a line with one sensor', task: 'f3', steps: [
      { title: 'What the sensor sees', text: ['The colour sensor shines a spot of light on the mat and measures how much comes back.', 'White sends back a lot of light. Black sends back almost nothing. On the edge, the spot covers a bit of both.'],
        spot: 'light', goal: { text: 'Slide the sensor to a place where the light is 50.', ok: r => r.light >= 45 && r.light <= 55 }, done: 'That is the edge: half of the spot is on black and half is on white.' },
      { title: 'Follow the edge, not the middle', text: ['Imagine that the robot drives in the middle of the black line. Then the sensor suddenly sees white.'],
        ask: { q: 'Which way must the robot turn to get back?', options: ['Left', 'Right', 'It cannot know'], right: 2, yes: 'Exactly. White is on both sides of the line, so the robot cannot tell which side it is on.', no: 'Look again: there is white on both sides of the line. How would the robot know which side it is on?' },
        after: 'So we follow the left edge. There, too much white always means turn right, and too much black always means turn left.' },
      { title: 'The zigzag robot', text: ['This is the simplest line follower. If the sensor sees more white than black, turn right. If not, turn left.', 'It never drives straight, so it zigzags all the way.'],
        run: { speed: 100, sliders: { turn: P('How hard it turns', 10, 90, 5, 10) }, steer: v => S.zigzag(v.turn) }, goal: { text: 'Reach the finish in less than 12 seconds. Try a very big turn too.', ok: r => !r.lost && r.time < 12 }, done: 'A small turn loses the line in the bends. A big turn wastes time by swinging.' },
      { title: 'A small mistake needs a small turn', text: ['When you ride a bicycle, you do not throw the handlebars from side to side. If you are a little off, you turn a little. If you are far off, you turn a lot.', 'The robot can do the same: <code>turn = (light − 50) × strength</code>'],
        run: { speed: 100, sliders: { p: P('Strength', 0.2, 3, 0.1, 0.3) }, steer: v => S.pid(v.p) }, goal: { text: 'Reach the finish in less than 9 seconds.', ok: r => !r.lost && r.time < 9 }, done: 'Compare the path with that of the zigzag robot. It is much smoother, and faster too.' },
      { title: 'Now build it', text: ['Your program needs four things:'], list: ['Repeat until the wall is near:', 'Steer by the reflected light minus 50 (that is a strength of 1). Use the block "start driving, steer by".', 'Wait 0.05 seconds, and then look again.', 'After the loop, stop driving.'], after: 'If the robot leaves the line, change the strength: multiply by 0.8 or by 1.5 and watch what happens.' },
    ] },
    { id: 'light', title: 'Calibrating a sensor', sub: 'Why 50 is not always the middle', task: 'g3', steps: [
      { title: 'The same robot in another room', text: ['At home your robot followed the line perfectly. In the competition hall it is darker. White now gives only 55, and black gives 5.', 'The program still aims for 50, as it did at home.'],
        run: { speed: 100, white: 55, black: 5, sliders: { target: P('Aim for', 10, 55, 5, 50) }, steer: () => S.pid(1.6) }, goal: { text: 'Change "Aim for" until the robot finishes in less than 9 seconds.', ok: r => !r.lost && r.time < 9 }, done: 'Here 50 is almost pure white, so the robot looks for the line in the wrong place. The real edge lies halfway between black and white: (55 + 5) ÷ 2 = 30. There the robot has the most room for mistakes on both sides.' },
      { title: 'Work out the middle', text: ['The middle is halfway between white and black:', '<code>middle = (white + black) ÷ 2</code>'],
        ask: { q: 'White gives 60 and black gives 10. What is the middle?', options: ['50', '35', '30'], right: 1, yes: 'Yes: 60 + 10 = 70, and 70 ÷ 2 = 35.', no: 'Add the two together first, and then divide by 2.' } },
      { title: 'Let the robot measure', text: ['You do not have to type in these numbers. The robot can measure them itself at the start of each run:'], list: ['Stand on white. Set "white" to the reflected light.', 'Drive to black. Set "black" to the reflected light.', 'Set "middle" to white plus black, divided by 2.', 'Follow the line with middle in the place of 50.'], after: 'In the next task the light is different every time you run. The program is almost finished, but it still has fixed numbers in it.' },
    ] },
    { id: 'mount', title: 'Where should the sensor go?', sub: 'The same sensor works differently in another place', task: 'b1', steps: [
      { title: 'Look ahead', text: ['When you ride a bicycle, you look at the road ahead, not at your front wheel. Then you see the bend in time.', 'A colour sensor close to the wheels sees the bend too late. Move it forward and look at the path.'],
        run: { speed: 100, ahead: true, sliders: { cm: { ...P('In front of the wheels', 0, 10, 1, 1), show: n => n + ' cm' } }, steer: () => S.pid(1) }, goal: { text: 'Reach the finish with an average mistake below 13.', ok: r => !r.lost && r.off < 13 }, done: 'Only the place of the sensor changed, and the program stayed the same. But do not put it too far out on a real robot: it bumps into things and shakes.' },
      { title: 'Look to the side', text: ['A distance sensor at the front sees the wall that you are driving towards.'],
        ask: { q: 'You want to drive along a wall on your right and stop where it ends. Where do you put the distance sensor?', options: ['Front', 'Right', 'Back'], right: 1, yes: 'Yes. As long as the wall is there, the distance is small. Where it ends, the distance jumps up.', no: 'From there it cannot see the wall next to the robot.' } },
      { title: 'Two eyes', text: ['With two colour sensors, one on each side of a line, the robot sees which way it drifts.', '<code>steering = left light − right light</code>', 'On a crossing both of them see black at the same time.'],
        ask: { q: 'The left sensor sees black (8) and the right one sees white (95). What must the robot do?', options: ['Turn left', 'Turn right', 'Drive straight on'], right: 0, yes: 'Yes. The line is under the left sensor, so the robot is too far to the right. 8 − 95 is less than 0, and that means left.', no: 'Think of where the line is: under the left sensor. Which way brings it back to the middle?' } },
      { title: 'Now build it', text: ['In the workshop you choose a port for every part, and also where it sits. Three tasks called "Build" let you try this:'], list: ['The hole in the wall: a distance sensor on the side.', 'Two eyes on the line: two colour sensors.', 'One trip, two penguins: an attachment at the front and one at the back.'], after: 'If you get stuck, switch to the ready-made robot. Your own robot stays saved.' },
    ] },
    { id: 'pid', title: 'PID', sub: 'How WRO teams follow a line fast and smoothly', task: 'f4', steps: [
      { title: 'It starts with the error', text: ['The error is how far the robot is from where it should be. On the edge of the line the light is 50, so:', '<code>error = light − 50</code>', 'At 0 all is well. More than 0 is too far onto the white. Less than 0 is too far onto the black.'],
        spot: 'error', goal: { text: 'Move the sensor until the error is −30 or less.', ok: r => r.light - 50 <= -30 }, done: 'The robot is too far onto the black, so it must turn left.' },
      { title: 'P: how wrong am I now?', text: ['P looks at the error at this moment. The bigger the error, the harder the robot turns.', '<code>turn = P × error</code>'],
        run: { speed: 100, sliders: { p: P('P', 0.2, 3, 0.1, 0.3) }, steer: v => S.pid(v.p) }, goal: { text: 'Try P at 0.3 and at 3. Then find a P that finishes in less than 9 seconds.', ok: r => !r.lost && r.time < 9 }, done: 'Too little P: the robot reacts too weakly and loses the line. Too much P: it turns too far every time and shakes.' },
      { title: 'D: how fast is it changing?', text: ['This robot drives faster. Now P turns too far, because the robot only notices that it is back on the edge when it is already past it.', 'D looks at how fast the error changes. If the error is already shrinking quickly, D eases off, just as you brake before a stop street and not on top of it.', '<code>turn = P × error + D × (error − last error)</code>'],
        run: { speed: 160, sliders: { d: P('D', 0, 6, 0.5, 0) }, fixed: 'P is 1', steer: v => S.pid(1, 0, v.d) }, goal: { text: 'Finish in less than 5.5 seconds. Then try D at 6.', ok: r => !r.lost && r.time < 5.5 }, done: 'D calms the robot down. Too much D makes it nervous: it reacts to every tiny change.' },
      { title: 'I: what stays wrong?', text: ['The right motor of this robot is a little weak, so it always pulls to one side. P and D keep it near the edge, but never quite on it.', 'I adds up all the small errors. If the robot stays on the wrong side, the total grows until it pushes the robot back.', '<code>turn = P × error + D × (error − last error) + I × total</code>'],
        run: { speed: 160, track: 'straight', weak: 0.2, stat: 'offset', sliders: { i: P('I', 0, 3, 0.25, 0) }, fixed: 'P is 0.7 and D is 1.5', steer: v => S.pid(0.7, v.i, 1.5) }, goal: { text: 'Bring the average error at the end to almost 0, without shaking.', ok: r => !r.lost && Math.abs(r.offset) < 1.5 && r.off < 6 }, done: 'A little I is enough. Too much I keeps pushing long after the mistake is fixed. Many line followers do not need I at all.' },
      { title: 'Tune it like a WRO team', text: ['Change one number at a time, in this order:'], list: ['Set I and D to 0. Raise P until the robot follows the line but shakes a little.', 'Raise D until the shaking stops.', 'Only if the robot stays on one side: add a little I.', 'Go faster, and start again.'],
        run: { speed: 100, sliders: { speed: P('Speed', 80, 220, 20, 100), p: P('P', 0, 3, 0.1, 0.3), i: P('I', 0, 3, 0.25, 0), d: P('D', 0, 6, 0.5, 0) }, steer: v => S.pid(v.p, v.i, v.d) }, goal: { text: 'Finish in less than 4.8 seconds, with an average mistake below 20.', ok: r => !r.lost && r.time < 4.8 && r.off < 20 }, done: 'That is real tuning. Teams do this on the competition mat, because every mat and every robot is different.' },
      { title: 'P, I and D in one look', text: [], table: [['P', 'now', 'How wrong am I?', 'The robot shakes'], ['I', 'the past', 'What stays wrong?', 'It swings slowly from side to side'], ['D', 'the near future', 'How fast is it changing?', 'It is nervous and jerky']], after: 'The next task has a complete PID program. The robot loses the line, and it is your job to find the right numbers. The best numbers there are not the same as here, and you may not even need D or I. That is normal: every robot needs its own numbers.' },
    ] },
    { id: 'mine', title: 'My own blocks', sub: 'Write it once, use it many times', task: 'g4', steps: [
      { title: 'The same thing again and again', text: ['To deliver one crate, the robot needs four blocks: close the gripper, drive, open the gripper, back up. For every crate you need all four again.', 'With "My blocks" you put those four in one block of your own, called "deliver". That costs one extra block, to give it a name.'],
        lab: { size: 300, secs: 0, sliders: { n: P('Crates', 1, 5, 1, 1) }, calc: v => ({ a: 4 * v.n, b: 5 + v.n, n: v.n }), say: r => `Without your own block: <b>${r.a} blocks</b>. With your own block: <b>${r.b} blocks</b>`,
          draw: (c, v) => { base(c, 300, '#fff'); const cols = ['#8a4fd0', '#2f6fd6', '#8a4fd0', '#2f6fd6'], bar = (x, y, w, col, t) => { c.fillStyle = col; c.fillRect(x, y, w, 11); if (t) text(c, t, x + w + 8, y + 11); }; text(c, 'Without', 60, 28); text(c, 'With your own block', 340, 28); for (let i = 0; i < 4 * v.n; i++) bar(60, 42 + i * 12.5, 170, cols[i % 4]); bar(340, 42, 170, '#c2334d', 'deliver'); cols.forEach((k, i) => bar(356, 54.5 + i * 12.5, 154, k)); for (let i = 0; i < v.n; i++) bar(340, 130 + i * 12.5, 170, '#c2334d', i ? '' : 'use it'); } },
        goal: { text: 'From how many crates does your own block save blocks? Stop at the smallest number.', ok: r => r.n === 2 }, done: 'Already at two. And if you want to change something, you change it in one place only.' },
      { title: 'One block, different numbers', text: ['Every crate is at a different distance. Do you need a new block for each one? No: give your block an input.', 'An input is a blank space that you fill in when you use the block: <code>deliver (30)</code>, <code>deliver (45)</code>.'],
        ask: { q: 'Your block "deliver" has an input "far". What do you put in the drive block inside it?', options: ['The number 30', 'far', 'The word deliver'], right: 1, yes: 'Yes. Then the block drives as far as you say each time.', no: 'Then it would not drive a different distance each time. Use the name of the blank space.' },
        after: 'Click the small gear on your block to add an input.' },
      { title: 'Now make one', text: ['The next task has four switches, all at different distances, and every one works in the same way.'], list: ['Open "My blocks" and pull out "to do something". Call it "flip".', 'Put the arm movements inside.', 'Open "My blocks" again: your new block "flip" is there. Use it four times.'], after: 'Good names help. "flip" says what it does, "thing2" does not.' },
    ] },
    { id: 'bugs', title: 'Finding mistakes', sub: 'How to search instead of guess', task: 'g5', steps: [
      { title: 'Find the first thing that goes wrong', text: ['The dashed line is the plan. The red line is what the robot did. Go through the program one step at a time.', '<code>1 drive 30<br>2 turn right<br>3 drive 20<br>4 turn right<br>5 drive 30</code>'],
        lab: { size: 300, secs: 0, sliders: { n: P('Step', 0, 5, 1, 0) }, calc: v => v, say: (r, v) => v.n ? `After step ${v.n}` : 'At the start',
          draw: (c, v) => { base(c, 300); const go = turn => { let x = 260, y = 60, h = 0; const p = [[x, y, h]]; for (const [d, t] of [[210, 0], [0, 90], [140, 0], [0, turn], [210, 0]]) { h += t; x += d * Math.cos(h * Math.PI / 180); y += d * Math.sin(h * Math.PI / 180); p.push([x, y, h]); } return p; }, real = go(90).slice(0, v.n + 1); goalBox(c, 640, 165, 80, 70, 'goal'); line(c, go(-90), '#6b7480', 3, [7, 6]); line(c, real, RED, 4); bot(c, ...real[v.n]); } },
        ask: { q: 'Which step is wrong?', options: ['Step 3', 'Step 4', 'Step 5'], right: 1, yes: 'Yes: step 4 must turn left.', no: 'Go through the steps again and watch the red dot on the front of the robot. Which is the first one that differs from the plan?' }, after: 'Step 5 also looks wrong, but there is nothing the matter with it. It only goes the wrong way because of step 4. So always look for the first mistake.' },
      { title: 'Let the robot tell you', text: ['You cannot see what a sensor sees, but the robot can print it. This robot must stop when the distance is exactly 5. It crashed, and it printed this:', '<code>12, 10, 8, 6, 4, 2</code>'],
        ask: { q: 'Why did it not stop?', options: ['The distance was never exactly 5', 'The sensor is broken', 'It drove too slowly'], right: 0, yes: 'Yes. It jumped from 6 to 4. Use "less than 6" instead of "equals 5".', no: 'Look for the number 5 in the list.' },
        after: 'Without printing you would never have seen this. The print block is under Text.' },
      { title: 'Change one thing at a time', text: ['Your robot turns too far and also stops too late. You change the turn, the speed and the sensor all together. Now it is worse.'],
        ask: { q: 'What do you do now?', options: ['Change a few more things', 'Start again from nothing', 'Put it back, and change only one thing'], right: 2, yes: 'Exactly. Then you know what each change does.', no: 'Then you still do not know which change made it worse.' } },
      { title: 'Now you are the detective', text: ['The program in the next task has three mistakes. Work like this:'], list: ['Run it, and watch for the first thing that goes wrong.', 'Say what should have happened there.', 'Change one thing, and run it again.'], after: 'Three mistakes means at least three runs. That is not failing, that is how programmers work.' },
    ] },
    { id: 'plan', title: 'Planning a run', sub: 'Most points in the time you have', task: 'm1', steps: [
      { title: 'You cannot do everything', text: ['You have 90 seconds. Every job has points and takes time. Choose the jobs that give the most points together.'],
        lab: { size: 250, secs: 0, picks: JOBS.map(j => `${j[0]}: ${j[1]} points, ${j[2]} s`), calc: v => { const on = JOBS.filter((_, i) => v.picks[i]), sum = i => on.reduce((a, j) => a + j[i], 0); return { on, pts: sum(1), time: sum(2) }; }, say: r => r.time > 90 ? `<b>${r.time} seconds is too long.</b> The last job does not count` : `<b>${r.pts} points</b> in ${r.time} seconds`,
          draw: (c, v, r) => { base(c, 250, '#fff'); let t = 0; r.on.forEach((j, i) => { c.fillStyle = [BLUE, GREEN, '#8a4fd0', RED, '#a16207'][JOBS.indexOf(j)]; c.fillRect(40 + t * 4.8, 70 + i * 30, j[2] * 4.8 - 2, 26); t += j[2]; }); line(c, [[40 + 432, 40], [40 + 432, 235]], INK, 3); text(c, '90 seconds', 40 + 432, 30, 'center'); text(c, 'start', 40, 30, 'left'); } },
        goal: { text: 'Get 140 points in 90 seconds.', ok: r => r.time <= 90 && r.pts >= 140 }, done: 'The bridge gives the most points, but it also takes the most time. Look at the points for each second, not only at the points.' },
      { title: 'How sure are you?', text: ['Job A gives 30 points and works 9 times out of 10.', 'Job B gives 50 points and works 5 times out of 10.'],
        ask: { q: 'You run each job ten times. Which one gives more points together?', options: ['Job A', 'Job B', 'The same'], right: 0, yes: 'Yes: 9 × 30 = 270 for A, and 5 × 50 = 250 for B.', no: 'Work it out: how many times does each job work, times its points?' }, after: 'So a sure job can be worth more than a big one. With practice, job B can become the better one.' },
      { title: 'Plan your next mission', text: ['Before you program, take a pencil:'], list: ['Read all the goals and their points.', 'Start with sure points that are close by.', 'Draw one path that passes several jobs, so that you do not drive back and forth.', 'Do risky jobs last. If they fail, you keep the rest.', 'Leave time to drive home.'], after: 'Try it with the mission Harbour Clean-up.' },
    ] },
    { id: 'smooth', title: 'Smooth driving and gears', sub: 'Speeding up gently, and speed or strength', task: 'g6', steps: [
      { title: 'Not from 0 to full speed', text: ['The robot carries a tower of blocks. If it pulls away too suddenly, the tower falls, just as you fall over in a bus.', 'So let the speed grow bit by bit. Slowing down works in the same way.'],
        lab: { size: 300, secs: 2.2, sliders: { t: P('Time to full speed', 0, 2, 0.1, 0) }, unit: ' s', calc: v => ({ fell: v.t < 0.6, time: 2 + v.t }), say: r => r.fell ? '<b>The tower fell over.</b>' : `The tower stands. The trip takes <b>${r.time.toFixed(1)} s</b>`,
          draw: (c, v, r, q) => { base(c, 300); const T = r.time, t = q * T, far = u => u < v.t ? u * u / 2 / (v.t || 1) : u < 2 ? u - v.t / 2 : 2 - Math.max(0, T - u) ** 2 / 2 / (v.t || 1), x = 80 + 290 * Math.min(2, far(t)); bot(c, x, 70); (r.fell && q > .05 ? [[-52, 14], [-74, -12], [-92, 10]] : [[-12, 0], [-9, -4], [-6, -8]]).forEach(([a, b], i) => { c.fillStyle = ['#ef4444', '#3b82f6', '#22c55e'][i]; c.fillRect(x + a - 9, 70 + b - 9, 19, 19); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(x + a - 9, 70 + b - 9, 19, 19); });
            c.fillStyle = '#fff'; c.fillRect(0, 150, 760, 150); text(c, 'Speed', 40, 174); line(c, [[40, 280], [740, 280]], INK, 2); const X = u => 40 + u * 170; line(c, [[X(0), 280], [X(v.t), 195], [X(2), 195], [X(T), 280]], BLUE, 4); line(c, [[X(t), 180], [X(t), 280]], '#9aa3ad', 2); } },
        goal: { text: 'Keep the tower standing and make the trip in less than 3 seconds.', ok: r => !r.fell && r.time < 3 }, done: 'Gently is a little slower, but a tower on the ground gives no points. Smooth starts also stop the wheels from slipping.' },
      { title: 'Speed or strength', text: ['Gears change how a motor works. A big gear on the wheel turns slower than the motor, but it is stronger. A small gear on the wheel is faster, but weaker.', 'You always swap one for the other. You never get both.'],
        lab: { size: 280, secs: 2.5, sliders: { g: { ...P('Gear on the wheel', 0, 3, 1, 0), show: n => GEARS[n] } }, calc: v => { const k = GEARS[v.g] / 20; return { force: k, speed: 1 / k, up: k >= 1.3 }; }, say: r => `Strength × ${round(r.force, 2)}, speed × ${round(r.speed, 2)}. ${r.up ? '<b>It climbs the ramp.</b>' : '<b>Too weak for the ramp.</b>'}`,
          draw: (c, v, r, q) => { base(c, 280); const gear = (x, y, n, a, col, t) => { c.fillStyle = col; c.beginPath(); for (let i = 0; i < n * 2; i++) { const R = n * 2.2 + (i % 2 ? 4 : -4), w = a + i * Math.PI / n; c.lineTo(x + R * Math.cos(w), y + R * Math.sin(w)); } c.fill(); text(c, n, x, y + 6, 'center', '#fff'); text(c, t, x, y + 112, 'center'); }, n = GEARS[v.g], a = q * 9; gear(90, 110, 20, a, BLUE, 'motor'); gear(90 + 44 + n * 2.2, 110, n, Math.PI / n - a * 20 / n, RED, 'wheel');
            line(c, [[370, 230], [450, 230], [700, 110], [750, 110]], INK, 5); const d = Math.min(1, q * r.speed * 1.5) * (r.up ? 1 : .3), px = 400 + 310 * d, on = Math.min(250, Math.max(0, px - 450)); bot(c, px, 230 - on * .48 - 17, on > 0 && on < 250 ? -25.6 : 0); } },
        goal: { text: 'Climb the ramp as fast as you can.', ok: r => r.up && r.speed > 0.7 }, done: '28 teeth is just strong enough. With 36 teeth it also climbs, but slower than it needs to.' },
      { title: 'Now carry the tower', text: ['In the next task your robot carries a tower. The speed may not jump by more than 25 at once.'], list: ['Start driving at 25 and wait a moment.', 'Go on at 50.', 'Slow down to 25 before the box.', 'Then stop.'], after: 'Stopping suddenly is as bad as starting suddenly.' },
    ] },
  ];
})();

if (typeof document !== 'undefined') (() => {
  const { show, dlg, esc, keep, save, openLevel } = window.SpikeAdventure, S = FollowSim; let lesson, at = 0, frame = 0;
  keep.lessons = keep.lessons || {};
  const $ = q => dlg.querySelector(q), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  // bigger letters where the picture is small, as on a phone
  const face = (wide = 760) => `700 ${Math.round(Math.max(15, Math.min(26, 12 * wide / ($('canvas').clientWidth || wide))))}px "Atkinson Hyperlegible Next","Cabinet Grotesk",sans-serif`, signed = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);

  function list() {
    show('learn', 'Learn', `<p>Short lessons with a robot to experiment with. Afterwards you build it yourself on the mat.</p><div class="les-list">${SPIKE_LESSONS.map((l, i) => { const n = keep.lessons[l.id] || 0, all = l.steps.length;
      return `<button class="les-card" data-lesson="${l.id}" ${i ? '' : 'data-first'}><b>${esc(l.title)}</b><span>${esc(l.sub)}</span><span class="les-n">${n >= all ? 'Finished' : n ? `Step ${n + 1} of ${all}` : `${all} steps`}</span></button>`; }).join('')}</div>`);
  }
  function step() {
    cancelAnimationFrame(frame);
    const s = lesson.steps[at], last = at === lesson.steps.length - 1;
    show('lesson', lesson.title, `<div class="les-dots" role="img" aria-label="Step ${at + 1} of ${lesson.steps.length}">${lesson.steps.map((_, i) => `<i class="${i <= at ? 'on' : ''}"></i>`).join('')}</div>
      <div class="les${s.run || s.spot || s.lab ? ' les-two' : ''}"><div class="les-text"><h3 tabindex="-1" data-first>${esc(s.title)}</h3>${s.text.map(t => `<p>${t}</p>`).join('')}${s.list ? `<ol>${s.list.map(t => `<li>${esc(t)}</li>`).join('')}</ol>` : ''}
      ${s.table ? `<table><tr><th>Part</th><th>Looks at</th><th>Asks</th><th>If there is too much</th></tr>${s.table.map(r => `<tr>${r.map((c, i) => i ? `<td>${esc(c)}</td>` : `<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table>` : ''}
      ${s.goal ? `<ul class="quest-goals"><li id="lesGoal"><i aria-hidden="true"></i><span>${esc(s.goal.text)}</span></li></ul>` : ''}${s.ask ? `<p><b>${esc(s.ask.q)}</b></p><div class="quest-btns">${s.ask.options.map((o, i) => `<button class="btn" data-answer="${i}">${esc(o)}</button>`).join('')}</div>` : ''}
      ${s.after ? `<p id="lesAfter" ${s.ask ? 'hidden' : ''}>${esc(s.after)}</p>` : ''}
      <p id="lesSay" class="les-say" role="status"></p></div>
      ${s.run || s.spot || s.lab ? `<div class="les-lab"><canvas width="${s.spot ? 1000 : 1520}" height="${s.run ? 760 : s.lab ? s.lab.size * 2 : 520}" role="img" aria-label="${s.lab ? 'A picture of what happens. The result is in words below it' : s.run ? 'The robot on the line, seen from above, with a graph of its error' : 'The sensor above the edge of a black line'}"></canvas><p class="les-stat" aria-live="polite"></p>${controls(s)}</div>` : ''}</div>
      <div class="quest-btns les-nav"><button class="btn" data-step="${at - 1}">${at ? 'Back' : 'All lessons'}</button>${last ? `<button class="btn quest-main" data-try="${lesson.task}">Try it on the mat</button><button class="btn" data-step="-1">All lessons</button>` : `<button class="btn quest-main" data-step="${at + 1}">Next</button>`}</div>`);
    if (last) { keep.lessons[lesson.id] = lesson.steps.length; save(); }
    if (s.spot) spot(s); if (s.run || s.lab) go(s);
  }
  const shown = (s, k, n) => { const f = (s.run || s.lab).sliders[k]; return f.show ? f.show(n) : n + (s.lab?.unit || ''); };
  const controls = s => s.spot ? '<label class="les-slide"><span>Move the sensor</span><input type="range" id="lesSpot" min="-40" max="40" step="1" value="30"></label>'
    : (s.lab?.picks ? `<div class="les-picks">${s.lab.picks.map((t, i) => `<button class="btn" data-pick="${i}" aria-pressed="false">${esc(t)}</button>`).join('')}</div>` : '') + Object.entries((s.run || s.lab).sliders || {}).map(([k, c]) => `<label class="les-slide"><span>${c.label}</span><input type="range" data-k="${k}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}"><output>${shown(s, k, c.value)}</output></label>`).join('') + (s.run?.fixed ? `<p>${esc(s.run.fixed)}.</p>` : '') + (s.run || s.lab.secs ? '<button class="btn" data-again>Run again</button>' : '');
  function reached(s) { const g = $('#lesGoal'); if (g.classList.contains('done')) return; g.classList.add('done'); $('#lesSay').textContent = s.done; }

  function spot(s) {
    const d = +$('#lesSpot').value, c = $('canvas').getContext('2d'), light = S.reflection(d), x = 230 - d * 5;
    c.setTransform(2, 0, 0, 2, 0, 0); c.fillStyle = '#f3efe4'; c.fillRect(0, 0, 500, 260); c.fillStyle = '#15140f'; c.fillRect(230, 0, S.WIDTH * 5, 260);
    c.fillStyle = 'rgba(238,90,68,.55)'; c.strokeStyle = '#b4232a'; c.lineWidth = 3; c.beginPath(); c.arc(x, 130, S.SPOT * 5, 0, 7); c.fill(); c.stroke();
    c.font = face(500); c.fillStyle = '#14202c'; c.textAlign = 'left'; c.fillText('white mat', 14, 26); c.fillStyle = '#fff'; c.fillText('black line', 252, 26);
    const e = light - S.TARGET, side = Math.abs(e) <= 5 ? 'on the edge' : e > 0 ? 'too far onto the white, turn right' : 'too far onto the black, turn left';
    $('.les-stat').innerHTML = `Light: <b>${light}</b>` + (s.spot === 'error' ? ` &nbsp; Error: ${light} − 50 = <b>${signed(e)}</b><br>${side}` : '');
    if (s.goal.ok({ light })) reached(s);
  }

  function go(s) {
    cancelAnimationFrame(frame);
    const v = {}; dlg.querySelectorAll('[data-k]').forEach(i => { v[i.dataset.k] = +i.value; i.nextElementSibling.textContent = shown(s, i.dataset.k, i.value); });
    if (s.lab) return play(s, v);
    const r = S.run({ track: s.run.track, weak: s.run.weak, white: s.run.white, black: s.run.black, target: v.target, ahead: s.run.ahead ? v.cm * 4 : undefined, speed: v.speed || s.run.speed, steer: s.run.steer(v) }), c = $('canvas').getContext('2d'), pts = S.edge(s.run.track || 'bends'), from = performance.now();
    $('.les-stat').textContent = 'Driving…';
    const paint = () => {
      const n = still ? r.log.length : Math.min(r.log.length, Math.ceil((performance.now() - from) / 1000 * 60)), p = r.log[n - 1] || r.log[0];
      c.setTransform(2, 0, 0, 2, 0, 0); c.fillStyle = '#f3efe4'; c.fillRect(0, 0, 760, 220); c.fillStyle = '#fff'; c.fillRect(0, 220, 760, 160);
      c.fillStyle = '#15140f'; c.beginPath(); pts.forEach(([x, y]) => c.lineTo(x, y)); pts.slice().reverse().forEach(([x, y]) => c.lineTo(x, y + S.WIDTH)); c.fill();
      c.fillStyle = 'rgba(34,197,94,.35)'; c.fillRect(700, 0, 60, 220); c.fillStyle = '#14202c'; c.font = face(); c.textAlign = 'center'; c.fillText('finish', 730, 24);
      c.lineWidth = 3; c.lineJoin = 'round'; c.strokeStyle = '#d9480f'; c.beginPath(); for (let i = 0; i < n; i++) c.lineTo(r.log[i].sx, r.log[i].sy); c.stroke();
      c.save(); c.translate(p.x, p.y); c.rotate(p.h); RobotWorld.body(c); c.fillStyle = '#ef4444'; c.beginPath(); c.arc(s.run.ahead ? v.cm * 4 : 18, 0, 4, 0, 7); c.fill(); if (s.run.ahead && v.cm > 5) { c.strokeStyle = '#14202c'; c.lineWidth = 3; c.beginPath(); c.moveTo(20, 0); c.lineTo(v.cm * 4 - 4, 0); c.stroke(); } c.restore();
      // the error, from the start to now
      const Y = e => 300 - e * 1.05, X = 716 / Math.max(6, r.log.length / 60); c.strokeStyle = '#9aa3ad'; c.lineWidth = 2; c.setLineDash([6, 5]); c.beginPath(); c.moveTo(30, 300); c.lineTo(746, 300); c.stroke(); c.setLineDash([]);
      c.textAlign = 'left'; c.fillStyle = '#14202c'; c.fillText('Error: too far onto the white', 34, 241); c.fillText('too far onto the black', 34, 374); c.textAlign = 'right'; c.fillText('0', 24, 305);
      c.strokeStyle = '#1f4fa8'; c.lineWidth = 2.5; c.beginPath(); for (let i = 0; i < n; i++) c.lineTo(30 + r.log[i].t * X, Y(r.log[i].e)); c.stroke();
      if (n < r.log.length && dlg.open) { frame = requestAnimationFrame(paint); return; }
      if (!dlg.open) return;
      const stat = s.run.stat === 'offset' ? `Average error at the end: <b>${signed(Math.round(r.offset * 10) / 10)}</b>` : `Average mistake: <b>${Math.round(r.off)}</b>`;
      $('.les-stat').innerHTML = r.lost ? '<b>The robot lost the line.</b>' : r.time >= 29.9 ? '<b>Too slow.</b> The robot wastes its time by swinging.' : `Finished in <b>${r.time.toFixed(1)} s</b>. ${stat}`;
      if (s.goal.ok(r)) reached(s);
    };
    paint();
  }

  function play(s, v) {
    v.picks = [...dlg.querySelectorAll('[data-pick]')].map(b => b.getAttribute('aria-pressed') === 'true');
    const l = s.lab, c = $('canvas').getContext('2d'), r = l.calc(v), from = performance.now(); let told = false;
    const paint = () => {
      const q = still || !l.secs ? 1 : Math.min(1, (performance.now() - from) / 1000 / l.secs);
      c.setTransform(2, 0, 0, 2, 0, 0); c.lineJoin = 'round'; c.font = face(); l.draw(c, v, r, q);
      if (q < 1) { if (!told) { told = true; $('.les-stat').textContent = 'Running…'; } if (dlg.open) frame = requestAnimationFrame(paint); return; }
      $('.les-stat').innerHTML = l.say(r, v); if (s.goal?.ok(r)) reached(s);
    };
    paint();
  }

  const open = (l, i) => { lesson = l; at = i; step(); };
  document.addEventListener('click', e => {
    const b = e.target.closest?.('[data-play=learn],[data-lesson],[data-step],[data-try],[data-answer],[data-again],[data-pick]'); if (!b) return; const d = b.dataset;
    if (d.play) list();
    else if (d.lesson) { const l = SPIKE_LESSONS.find(x => x.id === d.lesson), n = keep.lessons[l.id] || 0; open(l, n < l.steps.length ? n : 0); }
    else if (d.step) { const n = +d.step; if (n < 0) return list(); keep.lessons[lesson.id] = Math.max(keep.lessons[lesson.id] || 0, n); save(); open(lesson, n); }
    else if (d.try) { dlg.close(); openLevel(d.try); }
    else if (d.answer) { const s = lesson.steps[at], ok = +d.answer === s.ask.right; dlg.querySelectorAll('[data-answer]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#lesSay').textContent = ok ? s.ask.yes : s.ask.no; if (ok && s.after) $('#lesAfter').hidden = false; }
    else if (d.pick) { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); go(lesson.steps[at]); }
    else if ('again' in d) go(lesson.steps[at]);
  });
  dlg.addEventListener('input', e => { if (e.target.id === 'lesSpot') spot(lesson.steps[at]); else if (e.target.dataset.k) e.target.nextElementSibling.textContent = shown(lesson.steps[at], e.target.dataset.k, e.target.value); });
  dlg.addEventListener('change', e => { if (e.target.dataset.k) go(lesson.steps[at]); });
})();
if (typeof module !== 'undefined') module.exports = SPIKE_LESSONS;
