/* Plays every task and mission of Spike Spellcaster in the real page with a program that should earn everything, several times because
   many mats change. Run from the root:  node scripts/check-spike-levels.js [id …]   (needs Playwright) */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const RUNS = +process.env.RUNS || 6;
// go(x, y) drives to a place on the mat in px, as in adventure-levels.js; face() turns to 0 right, 90 down, 180 left, -90 up
const GO = (x, y) => `
px = ${x}
py = ${y}
def face(a):
    e = a - hub.motion_sensor.get_yaw_angle()
    while e > 180:
        e = e - 360
    while e < -180:
        e = e + 360
    if e > 0:
        motor_pair.move(e, 'degrees', steering=100)
    elif e < 0:
        motor_pair.move(-e, 'degrees', steering=-100)
def go(x, y):
    global px, py
    face(round(math.degrees(math.atan2(y - py, x - px))))
    motor_pair.move(math.sqrt((x-px)*(x-px) + (y-py)*(y-py)) / 4)
    px = x
    py = y
def back(cm, dx, dy):
    global px, py
    motor_pair.move(-cm)
    px = px + dx
    py = py + dy
`;
const FOLLOW = `
def follow(seconds):
    for i in range(int(seconds * 20)):
        motor_pair.start(steering=int(c.get_reflected_light() - 50), speed=30)
        wait_for_seconds(0.05)
`;
const C = "c = ColorSensor('C')\n", D = "d = DistanceSensor('D')\n", F = "tool = Motor('F')\n";
const grab = 'tool.run_for_degrees(90)\n', drop = 'tool.run_for_degrees(-90)\n';
const SOLVE = {
  d1: ['motor_pair.move(87)'],
  d2: ["for i in range(4):\n    motor_pair.move(50)\n    motor_pair.move(90, 'degrees', steering=-100)"],
  d3: ["motor_pair.move(95)\nmotor_pair.move(90, 'degrees', steering=100)\nmotor_pair.move(72)"],
  s1: [D + 'motor_pair.start(0, 50)\nd.wait_for_distance_closer_than(12)\nmotor_pair.stop()'],
  s2: [C + "motor_pair.start(0, 50)\nwhile c.get_color() != 'red':\n    pass\nmotor_pair.stop()"],
  s3: [C + D + "n = 0\nmotor_pair.start(0, 40)\nwhile d.get_distance_cm() > 10:\n    if c.get_color() == 'black':\n        n += 1\n        while c.get_color() == 'black':\n            pass\nmotor_pair.stop()\nprint(n)"],
  f1: [C + FOLLOW + 'follow(8.5)\nmotor_pair.stop()'],
  f2: [C + FOLLOW + "while c.get_color() != 'green':\n    follow(0.1)\nmotor_pair.stop()"],
  f3: [C + D + "while d.get_distance_cm() > 12:\n    motor_pair.start(steering=c.get_reflected_light() - 50, speed=30)\n    wait_for_seconds(0.05)\nmotor_pair.stop()"],
  f4: ['', undefined, undefined, { P: 1.2, D: 1, SPD: 60 }],   // its own blocks, with these numbers
  g1: [`${'def off(t):\n    return t - hub.motion_sensor.get_yaw_angle()\n'}def straight(cm, t):
    for i in range(cm):
        motor_pair.move(1, 'cm', steering=max(-40, min(40, off(t) * 4)))
straight(95, 0)
for i in range(4):
    motor_pair.move(off(90), 'degrees', steering=100)
straight(62, 90)`],
  g2: ["motor_pair.start(0, 50)\nwait_for_seconds(2)\nmotor_pair.stop()\nmotor_pair.move(-20)\nmotor_pair.move(90, 'degrees', steering=100)\nmotor_pair.move(88)"],
  g3: [C + D + "w = c.get_reflected_light()\nmotor_pair.move(15)\nm = (w + c.get_reflected_light()) / 2\nwhile d.get_distance_cm() > 9:\n    motor_pair.start(steering=(c.get_reflected_light() - m) * 2, speed=30)\n    wait_for_seconds(0.05)\nmotor_pair.stop()"],
  g4: [F + `def flip():\n    ${grab}    ${drop}for cm in [25, 30, 15, 35]:\n    motor_pair.move(cm)\n    flip()`],
  g5: [C + D + "motor_pair.start(0, 50)\nd.wait_for_distance_closer_than(12)\nmotor_pair.stop()\nmotor_pair.move(90, 'degrees', steering=100)\nmotor_pair.start(0, 30)\nc.wait_until_color('green')\nmotor_pair.stop()"],
  g6: [D + "motor_pair.start(0, 25)\nwait_for_seconds(0.2)\nmotor_pair.start(0, 50)\nd.wait_for_distance_closer_than(32)\nmotor_pair.start(0, 25)\nd.wait_for_distance_closer_than(16)\nmotor_pair.stop()"],
  b1: [D + "motor_pair.start(0, 50)\nwhile d.get_distance_cm() < 20:\n    pass\nmotor_pair.stop()"],
  b2: [C + "r = ColorSensor('E')\nwhile c.get_reflected_light() + r.get_reflected_light() > 60:\n    motor_pair.start(steering=c.get_reflected_light() - r.get_reflected_light(), speed=30)\n    wait_for_seconds(0.05)\nmotor_pair.stop()"],
  b3: [F + `fork = Motor('E')\nmotor_pair.move(21.5)\n${grab}motor_pair.move(-43)\nfork.run_for_degrees(90)\nmotor_pair.move(21.5)\nmotor_pair.move(90, 'degrees', steering=100)\nmotor_pair.move(60)\n${drop}fork.run_for_degrees(-90)`],
  c1: [C + "motor_pair.move(62)\nif c.get_color() == 'red':\n    motor_pair.move(90, 'degrees', steering=-100)\nelse:\n    motor_pair.move(90, 'degrees', steering=100)\nmotor_pair.move(36)"],
  a1: [F + `motor_pair.move(60)\n${grab}motor_pair.move(90, 'degrees', steering=-100)\nmotor_pair.move(56)\n${drop}`],
  a2: [F + `motor_pair.move(31)\n${grab}motor_pair.move(90, 'degrees', steering=100)\nmotor_pair.move(58)\n${drop}`],
  a3: [F + `motor_pair.move(40)\n${grab}${drop}motor_pair.move(45)\n${grab}`],
  m1: [GO(70, 220) + 'go(440, 220)\nback(30, -120, 0)\ngo(320, 220)\nback(40, -160, 0)\ngo(110, 120)\ngo(440, 120)\nback(85, -340, 0)\ngo(100, 320)\ngo(440, 320)\nback(85, -340, 0)\ngo(70, 220)\n', undefined, "hub.status_light.on('green')"],
  m2: [F + GO(80, 370) + `go(204, 370)\n${grab}go(330, 300)\ngo(330, 60)\ngo(490, 60)\n${drop}back(20, -80, 0)\ngo(320, 130)\ngo(320, 230)\nface(180)\n${grab}go(320, 100)\ngo(440, 100)\n${drop}back(20, -80, 0)\ngo(116, 130)\n${grab}go(200, 60)\ngo(420, 60)\n${drop}back(12, -48, 0)\ngo(80, 200)\ngo(80, 370)\n`, undefined, "hub.light_matrix.show_image('HEART')"],
  m3: [F + C + GO(80, 330) + `slot = 0
for x in [160, 260, 360, 460]:
    go(x, 230)
    go(x, 126)
    if c.get_color() == 'red':
        BEEP
        tool.run_for_degrees(90)
        go(x, 230)
        go(370 + slot * 90, 240)
        go(370 + slot * 90, 340)
        tool.run_for_degrees(-90)
        back(25, 0, -100)
        slot = slot + 1
    else:
        back(26, 0, 104)
go(200, 240)
go(80, 330)
`, undefined, 'BEEP'],
  m4: [F + C + D + FOLLOW + `for k in range(3):
    while c.get_color() != 'yellow':
        follow(0.1)
    motor_pair.stop()
    ${grab}    ${drop}    follow(0.5)
while d.get_distance_cm() > 13:
    follow(0.1)
motor_pair.stop()
`, undefined, 'hub.light_matrix.write("3")'],
  m5: [F + C + GO(80, 220) + `row = {'red': 100, 'blue': 220, 'yellow': 340}
for y in [100, 220, 340]:
    go(110, y)
    go(164, y)
    face(0)
    to = row[c.get_color()]
    ${grab}    go(300, y)
    go(300, to)
    go(465, to)
    ${drop}    back(30, -120, 0)
    go(345, 280 if to > 220 else 160)
    go(110, 280 if to > 220 else 160)
go(110, 220)
go(80, 220)
`, undefined, ''],
  m6: [F + D + GO(80, 220) + `blocked = -1
spot = 0
for y in [90, 220, 350]:
    go(170, 220)
    go(170, y)
    face(0)
    if d.get_distance_cm() < 40:
        blocked = y
    else:
        go(454, y)
        ${grab}        go(170, y)
        go(170, 150 + spot * 70)
        go(100, 150 + spot * 70)
        ${drop}        back(20, 80, 0)
        spot = spot + 1
side = 220
if blocked == 220:
    side = 90
go(180, side)
go(410, side)
go(410, blocked)
go(454, blocked)
${grab}go(410, blocked)
go(410, side)
go(180, side)
go(170, 290)
go(100, 290)
${drop}back(10, 40, 0)
go(110, 220)
face(0)
`, undefined, ''],
  m7: [F + "arm = Motor('D')\n" + C + GO(80, 370) + `go(214, 370)
red = c.get_color() == 'red'
${grab}if red:
    go(460, 370)
else:
    go(390, 300)
    go(390, 70)
    go(460, 70)
${drop}back(25, -100, 0)
go(370, 140)
face(180)
arm.run_for_degrees(-90)
go(320, 140)
go(320, 220)
go(280, 226)
go(82, 226)
back(10, 40, 0)
go(116, 140)
go(116, 80)
face(180)
${grab}go(230, 80)
face(0)
${drop}back(10, -40, 0)
go(150, 130)
go(150, 330)
go(80, 370)
`, undefined, "hub.light_matrix.show_image('YES')\nhub.speaker.beep()"],
};
// the arm hangs on the right: heading right it passes above the switch
SOLVE.m7[0] = SOLVE.m7[0].replace('face(180)\narm.run_for_degrees(-90)', 'face(0)\narm.run_for_degrees(90)');

(async () => {
  const types = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html' };
  const server = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); r.end(e ? '' : d); }); }).listen(0);
  const b = await chromium.launch(); let bad = 0, count = 0;
  const only = process.argv.slice(2), TABS = 4;
  await Promise.all(Array.from({ length: TABS }, async (_, tab) => {
  const p = await (await b.newContext()).newPage();
  p.on('pageerror', e => { bad++; console.log('page error', e.message); });
  await p.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await p.route(/(auth|require-auth|auth-modal|progress)\.js/, r => r.fulfill({ contentType: 'text/javascript', body: '' }));
  await p.goto(`http://localhost:${server.address().port}/spike-spellcaster/index.html`); await p.waitForFunction('window.loadMission && RobotWorld.onFinish');
  if (!tab) { // ad blockers hide parts of a page whose names look like an advert, such as "adv-bar"
    const ad = await p.evaluate(() => { loadMission('m1'); const n = [...document.querySelectorAll('[class],[id]')].flatMap(e => [e.id, ...e.classList]).filter(x => /^(ads?|adv|advert|banner|sponsor|promo)([-_A-Z]|$)/.test(x)); return [...new Set(n)]; });
    if (ad.length) { bad++; console.log('an ad blocker may hide:', ad.join(', ')); }
  }
  const ids = await p.evaluate('Object.keys(ADVENTURE.byId)'); count = ids.length;
  for (const id of ids.filter((_, i) => i % TABS === tab)) {
    if (only.length && !only.includes(id)) continue;
    if (!SOLVE[id]) { bad++; console.log(id, 'has no program here'); continue; }
    const [code, build, extra, numbers] = SOLVE[id], times = new Set(); let worst = 0;
    for (let n = 0; n < RUNS; n++) {
      const surprise = extra !== undefined && n % 2 === 1;
      const top = "from spike import *\nfrom spike.control import wait_for_seconds\nimport math\nhub = PrimeHub()\nmotor_pair = MotorPair('A', 'B')\n";
      let src = code.replace('BEEP', surprise ? 'hub.speaker.beep()' : 'pass');
      if (surprise && extra !== 'BEEP') src += '\n' + extra;
      const r = await p.evaluate(async ({ id, src, build, surprise, numbers }) => {
        RobotWorld.onLoad = null; const lv = ADVENTURE.byId[id], ready = lv.ready && RobotWorld.ready(lv, null); loadMission(id, build || ready);   // missions are played with their ready-made robot
        if (ready && (Object.keys(lv.ready.ports).some(q => ready.ports[q] !== lv.ready.ports[q]) || (lv.ready.front || null) !== ready.front || Object.keys(lv.ready.at || {}).some(q => ready.at[q] !== lv.ready.at[q]))) throw new Error(id + ': the ready-made robot has parts that do not fit');
        await new Promise(r => setTimeout(r, 90)); RobotWorld.surprise = surprise; setMode('py'); setSpeed('fast');
        let res = null; RobotWorld.onFinish = x => res = x; document.getElementById('codeInput').value = src;
        if (numbers) {
          let x = ADVENTURE.byId[id].program.xml; x = x.replace(/(<field name="SPD">)\d+/, '$1' + numbers.SPD); for (const k in numbers) x = x.replace(new RegExp(`(<field name="VAR">${k}</field><value name="VALUE"><block type="math_number"><field name="NUM">)[^<]*`), '$1' + numbers[k]);
          setMode('blocks'); Blockly.Xml.clearWorkspaceAndLoadFromXml(Blockly.utils.xml.textToDom(x), blocklyWorkspace);
        }
        await runCode();
        return { res, log: document.getElementById('logPanel').innerText.split('\n').slice(-6), at: [base.x, base.y, base.heading].map(Math.round), things: RobotWorld.objs.map(o => [o.kind, o.colour, Math.round(o.x), Math.round(o.y)].join(' ')) };
      }, { id, src: top + src, build, surprise, numbers });
      const ok = r.res && r.res.goals.every(g => g.done) && r.res.second && (!surprise || r.res.surprise.done);
      if (r.res) worst = Math.max(worst, r.res.time);
      if (!ok) { bad++; console.log(id, 'run', n, JSON.stringify(r)); break; }
    }
    const par = await p.evaluate(id => ADVENTURE.byId[id].par?.time, id);
    if (par && worst > par) { bad++; console.log(id, `takes ${worst.toFixed(1)} s, more than its ${par} s`); }
    console.log(id, worst.toFixed(1) + ' s');
  }
  }));
  console.log(`${count} levels, ${bad} problems`); await b.close(); server.close(); process.exit(bad ? 1 : 0);
})();
