/* The world of Tasks and Adventure in Spike Spellcaster: what is plugged into the robot, the things on the mat that it can push,
   grip, lift or switch on, and the score. It works together with the simulator in index.html (base, walls, lines, colourZones, draw…).
   On the free-play mats RobotWorld.on is false: there every port works, as it always did.
   Places are in the simulator's own px (4 px = 1 cm); "local" means seen from the robot: x forward, y to its right. */
const RobotWorld = (() => {
  // at: the places where a part can sit, the usual one first. Two parts of one group (eye: colour sensors, tool: attachments) cannot share a place.
  const PARTS = {
    wheelL:   { name: 'left wheel motor',  title: 'Left wheel',      type: 'wheel' },
    wheelR:   { name: 'right wheel motor', title: 'Right wheel',     type: 'wheel' },
    gripper:  { name: 'gripper',           title: 'Gripper',         type: 'motor', group: 'tool', at: ['front', 'back'], use: 'Close it to hold a light object, open it to let go.' },
    forklift: { name: 'forklift',          title: 'Forklift',        type: 'motor', group: 'tool', at: ['front', 'back'], use: 'Lifts heavy crates and light objects. Raise the forks, drive, lower them.' },
    arm:      { name: 'swing arm',         title: 'Swing arm',       type: 'motor', at: ['right', 'left'], use: 'Swing it out to flip a switch next to the robot.' },
    plough:   { name: 'plough',            title: 'Plough',          type: 'fixed', group: 'tool', at: ['front', 'back'], use: 'Pushes many things at once. No motor, so it needs no port.' },
    colour:   { name: 'colour sensor',     title: 'Colour sensor',   type: 'colour', group: 'eye', at: ['front', 'frontLeft', 'frontRight', 'under'], use: 'Sees the colour of the mat, or of an object right in front.' },
    colour2:  { name: 'second colour sensor', title: 'Second colour sensor', type: 'colour', group: 'eye', at: ['front', 'frontLeft', 'frontRight', 'under'], use: 'With one eye on each side of a line, the robot knows which way it drifts.' },
    distance: { name: 'distance sensor',   title: 'Distance sensor', type: 'distance', at: ['front', 'left', 'right', 'back'], use: 'Measures how far away the next thing is, on the side where it sits.' },
    force:    { name: 'force sensor',      title: 'Force sensor',    type: 'force', at: ['front', 'back'], use: 'Knows when its side of the robot touches a wall.' },
  };
  const PLACE = { front: 'Front', frontLeft: 'Front left', frontRight: 'Front right', under: 'Under the middle', left: 'Left', right: 'Right', back: 'Back' };
  const EYE = { front: [18, 0], frontLeft: [18, -15], frontRight: [18, 15], under: [0, 0] }, TURN = { front: 0, right: 90, back: 180, left: -90 };
  const PORTS = ['A', 'B', 'C', 'D', 'E', 'F'];
  const WANT = { colour: 'a colour sensor', distance: 'a distance sensor', force: 'a force sensor', motor: 'an attachment motor' };
  const REACH = 32, HOLD = 30, LIMIT = 120;
  let light = null, last = null, motors = {}, objs = [], marks = [], ev = {}, level = null, shapes = [], pics = {};

  const W_ = {
    PARTS, PORTS, PLACE, LIMIT, on: false, build: { ports: {}, front: null, at: {} }, floor: '#f3efe4', timeUp: false, cancelled: false,
    onChange: null, onFinish: null, onLoad: null, surprise: false,
    get level() { return level; }, get ev() { return ev; }, get objs() { return objs; },
  };
  const fail = m => { throw new SpikePython.PyError(m); };
  const local = (o, p = base) => { const a = rad(p.heading), dx = o.x - p.x, dy = o.y - p.y; return { x: dx * Math.cos(a) + dy * Math.sin(a), y: dy * Math.cos(a) - dx * Math.sin(a) }; };
  const world = (x, y, p = base) => { const a = rad(p.heading); return { x: p.x + x * Math.cos(a) - y * Math.sin(a), y: p.y + x * Math.sin(a) + y * Math.cos(a) }; };

  /* ── What is plugged in ── */
  const portOf = part => PORTS.find(p => W_.build.ports[p] === part);
  W_.portOf = portOf;
  W_.has = part => !W_.on || !!portOf(part) || W_.build.front === part;
  // Where a part sits, and 1 or -1 for the front or the back
  const placeOf = W_.placeOf = (part, b = W_.build) => W_.on && b.at?.[part] || PARTS[part].at[0];
  const side = part => placeOf(part) === 'back' ? -1 : 1;
  W_.angle = part => base.heading + TURN[placeOf(part)];
  W_.eyeAt = (part = 'colour') => { const [x, y] = EYE[placeOf(part)]; return world(x, y); };
  W_.eyes = () => W_.on ? ['colour', 'colour2'].filter(W_.has) : ['colour'];
  // Only known parts, each of them once, and no two of a group in one place. A part whose place is taken gets the next free one.
  W_.cleanBuild = b => {
    const out = { ports: {}, front: b && b.front === 'plough' ? 'plough' : null, at: {} }, seen = new Set(), taken = {};
    const seat = part => {
      const d = PARTS[part]; if (!d.at) return true;
      const full = d.group ? taken[d.group] = taken[d.group] || [] : [], want = b.at && typeof b.at === 'object' ? b.at[part] : null;
      const spot = [want, ...d.at].find(s => d.at.includes(s) && !full.includes(s)); if (!spot) return false;
      full.push(spot); out.at[part] = spot; return true;
    };
    if (b && b.ready) out.ready = true;
    if (out.front) seat('plough');
    for (const p of PORTS) {
      const part = b && b.ports && b.ports[p], d = typeof part === 'string' && Object.hasOwn(PARTS, part) ? PARTS[part] : null;
      if (!d || d.type === 'fixed' || seen.has(part) || !seat(part)) continue;
      seen.add(part); out.ports[p] = part;
    }
    return out;
  };
  // The tested robot of a level. Parts that the learner already plugged in stay on their own ports, so that the program still fits.
  W_.ready = (l, own) => {
    const from = own && own.ports || {}, used = {}, late = [];
    for (const [port, part] of Object.entries(l.ready.ports)) { const p = PORTS.find(q => from[q] === part); if (p) used[p] = part; else late.push([port, part]); }
    for (const [port, part] of late) used[used[port] ? PORTS.find(q => !used[q]) : port] = part;
    return W_.cleanBuild({ ...l.ready, ports: used, ready: true });
  };
  W_.custom = l => !!l && (l.kind === 'mission' || !!l.own);
  W_.need = (port, type) => {
    if (!W_.on) return;
    const p = String(port).toUpperCase(), part = PARTS[W_.build.ports[p]];
    if (!PORTS.includes(p)) fail(`There is no port ${port}. The ports are A to F.`);
    if (part && part.type === type) return;
    if (part && part.type === 'wheel' && type === 'motor') fail(`Port ${p} has a wheel on it. Use the drive blocks or motor_pair to drive.`);
    const mine = PORTS.filter(q => PARTS[W_.build.ports[q]]?.type === type);
    const where = mine.length ? ' ' + mine.map(q => `Your ${PARTS[W_.build.ports[q]].name} is on port ${q}.`).join(' ')
      : ` Your robot does not have ${WANT[type]}.` + (level.kind === 'mission' ? ' You can add one in the workshop.' : '');
    fail((part ? `Port ${p} has the ${part.name} on it, not ${WANT[type]}.` : `Nothing is plugged into port ${p}.`) + where);
  };
  W_.needWheels = (l, r) => {
    if (!W_.on) return;
    l = String(l).toUpperCase(); r = String(r).toUpperCase();
    if (W_.build.ports[l] === 'wheelL' && W_.build.ports[r] === 'wheelR') return;
    fail(`The drive base ports are wrong. Your left wheel is on port ${portOf('wheelL') || '?'} and your right wheel is on port ${portOf('wheelR') || '?'}.`);
  };

  /* ── Motors ── */
  W_.motor = port => { const p = W_.on ? String(port).toUpperCase() : 'F'; return motors[p] = motors[p] || { port: p, pos: 0, at: 0, vel: 0 }; };
  // pos is what the motor counts; at is where the attachment is: it stops at both ends, 0 and 90
  W_.turnMotor = (m, by) => {
    m.pos += by; if (!W_.on) return;
    const was = m.at, part = W_.build.ports[m.port]; m.at = Math.max(0, Math.min(90, was + by));
    if (part === 'arm' && m.at !== was) flip();
    if (part === 'gripper' || part === 'forklift') {
      if (was < 45 && m.at >= 45) grab(part);
      if (was >= 45 && m.at < 45) drop(part);
    }
  };
  const toolAt = part => { const p = portOf(part); return p && motors[p] ? motors[p].at : 0; };
  const held = part => objs.find(o => o.held === part), carried = () => objs.filter(o => o.held);
  const loose = () => objs.filter(o => !o.held && !o.fixed && !o.shelved);

  function grab(part) {
    const s = side(part), near = held(part) ? null : loose().map(o => [o, local(o)]).map(([o, p]) => [o, { x: p.x * s, y: p.y }]).filter(([, p]) => p.x > 16 && p.x < 47 && Math.abs(p.y) < 14).sort((a, b) => a[1].x - b[1].x)[0];
    if (!near) return addLog(`The ${PARTS[part].name} found nothing to pick up.`, 'info');
    const o = near[0];
    if (o.heavy && part === 'gripper') return addLog(`The ${o.name} is too heavy for the gripper.`, 'info');
    o.held = part; o.carried = true; addLog(`Picked up: ${o.name}.`, 'ok');
  }
  function drop(part) {
    const o = held(part); if (!o) return;
    const p = world(HOLD * side(part), 0); o.held = false;
    o.x = Math.max(15 + o.r, Math.min(W - 15 - o.r, p.x)); o.y = Math.max(15 + o.r, Math.min(H - 15 - o.r, p.y));
    if (part === 'forklift' && marks.some(m => m.shelf && inside(o, m))) o.shelved = true;
    addLog(`Put down: ${o.name}.`, 'ok');
  }
  function armLine() {
    const a = rad(160 - 140 * toolAt('arm') / 90);
    const s = placeOf('arm') === 'left' ? -1 : 1;
    return [world(0, 20 * s), world(REACH * Math.cos(a), s * (20 + REACH * Math.sin(a)))];
  }
  function flip() {
    const [a, b] = armLine();
    for (const o of objs) if (o.kind === 'switch' && !o.lit && distToSeg(o.x, o.y, a, b) < 9) { o.lit = true; addLog(`Switched on: ${o.name}.`, 'ok'); }
  }

  /* ── Pushing ── */
  // The parts of the robot that push things, as boxes seen from the robot
  function boxes() {
    const b = [[-20, -20, 20, 20]];
    const put = (part, ...list) => list.forEach(([x0, y0, x1, y1]) => b.push(side(part) > 0 ? [x0, y0, x1, y1] : [-x1, y0, -x0, y1]));
    if (W_.build.front === 'plough') put('plough', [20, -27, 26, 27], [26, -27, 38, -23], [26, 23, 38, 27]);
    carried().forEach(o => put(o.held, [22, -9, 38, 9]));
    return b;
  }
  // Moves everything out of the way of a robot at this place. False if something is stuck against a wall: then nothing moves.
  W_.push = (x, y, heading) => {
    const robot = { x, y, heading }, list = loose(), before = list.map(o => [o.x, o.y]);
    for (let round = 0; round < 3; round++) {
      for (const o of list) for (const [x0, y0, x1, y1] of boxes()) {
        const p = local(o, robot), cx = Math.max(x0, Math.min(x1, p.x)), cy = Math.max(y0, Math.min(y1, p.y));
        let dx = p.x - cx, dy = p.y - cy; const d = Math.hypot(dx, dy);
        if (d >= o.r) continue;
        if (d > 0.001) { p.x = cx + dx / d * o.r; p.y = cy + dy / d * o.r; }
        else { // the middle is inside: out by the nearest side
          const out = [[p.x - x0, () => p.x = x0 - o.r], [x1 - p.x, () => p.x = x1 + o.r], [p.y - y0, () => p.y = y0 - o.r], [y1 - p.y, () => p.y = y1 + o.r]].sort((a, b) => a[0] - b[0]);
          out[0][1]();
        }
        Object.assign(o, world(p.x, p.y, robot));
      }
      for (const a of list) for (const b of list) {
        if (a === b) continue;
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.01, gap = a.r + b.r - d;
        if (gap <= 0) continue;
        const i = list.indexOf(b), moved = b.x !== before[i][0] || b.y !== before[i][1]; // what is already moving pushes the other one
        const share = moved ? 0.5 : 1;
        b.x += dx / d * gap * share; b.y += dy / d * gap * share; a.x -= dx / d * gap * (1 - share); a.y -= dy / d * gap * (1 - share);
      }
    }
    const stuck = list.some((o, i) => (o.x !== before[i][0] || o.y !== before[i][1]) && walls.some(w => distToBox(o, w) < o.r - 1));
    if (stuck) list.forEach((o, i) => { [o.x, o.y] = before[i]; });
    return !stuck;
  };
  const distToBox = (o, w) => Math.hypot(o.x - Math.max(w.x, Math.min(w.x + w.w, o.x)), o.y - Math.max(w.y, Math.min(w.y + w.h, o.y)));

  /* ── What the sensors meet ── */
  W_.hits = (x, y) => W_.on && objs.some(o => !o.held && Math.hypot(o.x - x, o.y - y) < o.r);
  W_.inFront = (part = 'colour') => {
    if (!W_.on || placeOf(part) === 'under') return null;
    const y = EYE[placeOf(part)][1];
    return loose().find(o => { const p = local(o); return p.x > 18 && p.x < 47 && Math.abs(p.y - y) < 11; }) || null;
  };
  W_.touching = () => { if (!W_.on) return false; const p = world(5 * side('force'), 0); return robotHitsWall(p.x, p.y); };

  /* ── What happened in this run ── */
  W_.note = (what, v) => { if (W_.on) ev[what] = v; };
  W_.beeped = () => { if (W_.on) ev.beeps++; };
  W_.crash = () => { if (W_.on) ev.crashes++; };
  // A robot that drives against a wall at a small angle turns until it stands straight: teams use this to be sure where they are.
  W_.square = by => {
    if (!W_.on || !by) return;
    const h = base.heading, straight = Math.round(h / 90) * 90, d = straight - h;
    if (Math.abs(d) > 25) return;
    base.heading = Math.abs(d) <= 1 ? straight : h + Math.sign(d); if (Math.abs(d) <= 1) ev.squared = true;
  };
  W_.maySquare = () => W_.on && !!level.square;
  // In a room with other light the sensor reads other numbers for black and white
  W_.lit = n => W_.on && light ? Math.round(light.black + (light.white - light.black) * (n - 8) / 87) : n;
  W_.leaning = way => { if (W_.on && !level.square && !(W_.has('force') && way * side('force') > 0)) ev.leant = (ev.leant || 0) + 1; if (W_.on && ev.leant === 30) { ev.crashes++; addLog('⚠ The robot is driving against something.', 'err'); } };
  W_.step = t => {
    ev.time = t;
    for (const p in motors) if (motors[p].vel) W_.turnMotor(motors[p], motors[p].vel);
    for (const m of marks) if (m.pad && Math.hypot(base.x - m.x - m.w / 2, base.y - m.y - m.h / 2) < 22) ev.pads.add(m.name);
    if (level.tower) { // it falls if the speed jumps by more than 26 at once
      const v = last ? Math.hypot(base.x - last.x, base.y - last.y) / 0.045 : 0;
      if (Math.abs(v - (last ? last.v : 0)) > 26 && !ev.fell) { ev.fell = true; addLog('The tower fell over: the speed changed too suddenly.', 'err'); }
      last = { x: base.x, y: base.y, v };
    }
    if (t >= LIMIT) { W_.timeUp = true; fail('Time is up'); }
  };

  /* ── The score. A goal gives 0 to 1 of its points. ── */
  const inside = (o, m, by = o.r * 0.6) => o.x - by >= m.x && o.x + by <= m.x + m.w && o.y - by >= m.y && o.y + by <= m.y + m.h;
  const view = () => ({
    ev, objs, base, level, colourUnder: () => { const p = W_.eyeAt(); return getColourAt(p.x, p.y).name; },
    distance: () => readDistanceCm(), mark: n => marks.find(m => m.name === n), heading: () => ((base.heading % 360) + 540) % 360 - 180,
    inMark: (o, n) => !o.held && inside(o, marks.find(m => m.name === n)), of: k => objs.filter(o => o.kind === k),
    robotIn: n => inside({ x: base.x, y: base.y }, marks.find(m => m.name === n), 17),
    uses: type => currentMode === 'blocks' && !!blocklyWorkspace && blocklyWorkspace.getBlocksByType(type, false).length > 0,
    still: o => !o.held && Math.hypot(o.x - o.x0, o.y - o.y0) < 13,
  });
  W_.score = () => {
    const v = view();
    return level.goals.map(g => ({ text: g.text, pts: g.pts || 0, got: Math.round((g.pts || 0) * Math.max(0, Math.min(1, +g.score(v) || 0)) * 10) / 10, done: +g.score(v) >= 1, end: g.end }));
  };
  W_.finish = why => {
    if (!W_.on || W_.cancelled) return;
    base.continuous = null;
    const goals = W_.score(), s = level.surprise && W_.surprise ? { text: level.surprise.text, done: +level.surprise.score(view()) >= 1 } : null;
    W_.onFinish?.({ why, goals, surprise: s, crashes: ev.crashes, second: level.second ? !!level.second.score(view()) : ev.crashes === 0, time: ev.time });
  };

  /* ── Setting out the mat ── */
  W_.reset = () => {
    motors = {}; W_.timeUp = false; W_.cancelled = false;
    if (!W_.on) return;
    ev = { crashes: 0, beeps: 0, time: 0, pads: new Set() };
    const edge = 14, m = level.mat(shuffled, (a, b) => a + Math.floor(Math.random() * (b - a + 1)));
    last = { x: m.start[0], y: m.start[1], v: 0 };
    walls = [{ x: 0, y: 0, w: W, h: edge }, { x: 0, y: H - edge, w: W, h: edge }, { x: 0, y: 0, w: edge, h: H }, { x: W - edge, y: 0, w: edge, h: H }].concat(m.walls || []);
    lines = m.lines || []; colourZones = (m.colours || []).map(z => ({ quiet: true, fill: COLOUR_CSS[z.colour], ...z }));
    light = m.light || null; marks = m.marks || []; W_.floor = level.floor || '#f3efe4';
    objs = (m.objs || []).map(o => ({ r: 8, ...KIND[o.kind], ...o, x0: o.x, y0: o.y }));
    startPose = { x: m.start[0], y: m.start[1], heading: m.start[2] || 0 };
    Object.assign(base, { x: startPose.x, y: startPose.y, heading: startPose.heading, startHeading: startPose.heading });
  };
  const shuffled = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  W_.load = (l, build) => {
    level = l; W_.on = true; currentMission = l.id;
    W_.build = W_.cleanBuild(W_.custom(l) && build || l.build);
    document.querySelectorAll('.mission-btn').forEach(b => b.classList.remove('active'));
    base = base || {}; W_.reset(); resetSim(); W_.onLoad?.();
  };
  W_.leave = () => { if (!W_.on) return; W_.on = false; level = null; objs = []; marks = []; W_.onLoad?.(); };

  /* ── Drawing ── */
  const KIND = {
    bottle: { name: 'bottle', pic: 'plastic-bottle' }, can: { name: 'can', pic: 'aluminium-can' }, drink: { name: 'cool drink', pic: 'cool-drink' },
    penguin: { name: 'penguin', pic: 'penguin', r: 9 }, apple: { name: 'apple', colour: 'red' }, crate: { name: 'crate', heavy: true, r: 9 },
    sample: { name: 'rock sample', pic: 'diamond' }, buoy: { name: 'buoy', r: 7 }, cone: { name: 'cone', r: 7 }, switch: { name: 'switch', fixed: true, r: 5 },
  };
  function picture(name) {
    if (!pics[name]) { const i = pics[name] = new Image(); i.onload = () => { if (W_.on && !simRunning) draw(); W_.onPicture?.(); }; i.src = `/assets/stickers/${name}.webp`; }
    return pics[name];
  }
  const label = (c, t, x, y, size = 12, align = 'center') => { c.font = `700 ${size}px "Atkinson Hyperlegible Next","Cabinet Grotesk",sans-serif`; c.textAlign = align; c.fillText(t, x, y); c.textAlign = 'left'; };

  function drawMark(c, m) {
    c.save(); c.fillStyle = m.fill || 'rgba(20,32,44,.09)'; c.strokeStyle = m.edge || '#14202c'; c.lineWidth = 2;
    c.beginPath(); c.roundRect(m.x, m.y, m.w, m.h, 5); c.fill(); if (!m.shelf) c.setLineDash([7, 5]); c.stroke(); c.setLineDash([]);
    if (m.shelf) { c.lineWidth = 5; c.beginPath(); c.moveTo(m.x + m.w - 3, m.y + 3); c.lineTo(m.x + m.w - 3, m.y + m.h - 3); c.stroke(); }
    if (m.label) { c.fillStyle = m.ink || '#14202c'; label(c, m.label, m.x + m.w / 2, m.under ? m.y + m.h - 8 : m.y + 17); }
    c.restore();
  }
  function drawThing(c, o, x = o.x, y = o.y, big = 1) {
    c.save(); c.translate(x, y); c.scale(big, big); c.lineWidth = 1.5; c.strokeStyle = '#14202c';
    if (o.pic) {
      c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, o.r + 3, 0, 7); c.fill(); c.stroke();
      const i = picture(o.pic), s = o.r * 3.6; if (i.complete && i.naturalWidth) { const k = s / Math.max(i.naturalWidth, i.naturalHeight); c.drawImage(i, -i.naturalWidth * k / 2, -i.naturalHeight * k / 2, i.naturalWidth * k, i.naturalHeight * k); }
    } else if (o.kind === 'apple') {
      c.fillStyle = COLOUR_CSS[o.colour]; c.beginPath(); c.arc(0, 0, o.r, 0, 7); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(0, -o.r + 2); c.lineTo(3, -o.r - 5); c.stroke();
      if (o.colour === 'green') { c.fillStyle = '#14202c'; label(c, '–', 0, 4, 11); }   // not told by the colour alone
    } else if (o.kind === 'crate') {
      c.fillStyle = COLOUR_CSS[o.colour] || '#b98a4e'; c.fillRect(-9, -9, 18, 18); c.strokeRect(-9, -9, 18, 18);
      c.fillStyle = o.colour === 'yellow' ? '#14202c' : '#fff'; label(c, (o.colour || '')[0]?.toUpperCase() || '', 0, 4.5, 13);
    } else if (o.kind === 'cone' || o.kind === 'buoy') {
      c.fillStyle = '#f97316'; c.beginPath(); c.arc(0, 0, o.r, 0, 7); c.fill(); c.stroke();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, o.r * 0.6, 0, 7); c.fill(); c.fillStyle = '#f97316'; c.beginPath(); c.arc(0, 0, o.r * 0.3, 0, 7); c.fill();
    } else if (o.kind === 'switch') {
      c.fillStyle = '#4b5563'; c.fillRect(-8, -6, 16, 12); c.strokeRect(-8, -6, 16, 12);
      c.fillStyle = o.lit ? '#ffd23f' : '#e5e7eb'; c.beginPath(); c.arc(o.lit ? 4 : -4, 0, 4.5, 0, 7); c.fill(); c.stroke();
      if (o.lit) { c.strokeStyle = '#b45309'; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; c.beginPath(); c.moveTo(12 * Math.cos(a), 12 * Math.sin(a)); c.lineTo(16 * Math.cos(a), 16 * Math.sin(a)); c.stroke(); } }
    }
    c.restore();
  }
  W_.drawMarks = c => {
    c.save(); c.strokeStyle = 'rgba(20,32,44,.10)'; c.lineWidth = 1;
    for (let x = 40; x < W; x += 40) { c.beginPath(); c.moveTo(x, 14); c.lineTo(x, H - 14); c.stroke(); }
    for (let y = 40; y < H; y += 40) { c.beginPath(); c.moveTo(14, y); c.lineTo(W - 14, y); c.stroke(); }
    c.restore(); marks.forEach(m => drawMark(c, m));
  };
  W_.drawThings = c => {
    for (const w of walls) if (w.rock) { const i = picture('rock'); c.fillStyle = '#7b4a35'; c.beginPath(); c.roundRect(w.x, w.y, w.w, w.h, 14); c.fill(); if (i.complete && i.naturalWidth) c.drawImage(i, w.x, w.y, w.w, w.h); }
    objs.forEach(o => { if (!o.held) drawThing(c, o); });
  };
  // Drawn while the robot's own place and direction are set on the canvas
  W_.drawTools = (c, b = W_.build, at = toolAt, eye = p => { const q = W_.eyeAt(p); return getColourAt(q.x, q.y).css || '#fff'; }) => {
    const has = p => b.front === p || Object.values(b.ports).includes(p);
    c.save(); c.lineCap = 'round'; c.strokeStyle = '#14202c'; c.fillStyle = '#4b5563'; c.lineWidth = 1.5;
    const on = (part, d) => { if (!has(part)) return; const p = placeOf(part, b); c.save(); if (p === 'back') c.scale(-1, 1); if (part === 'arm' && p === 'left') c.scale(1, -1); if (part === 'distance') c.rotate(rad(TURN[p])); d(); c.restore(); };
    on('plough', () => { c.fillStyle = '#c2410c'; for (const r of [[20, -27, 6, 54], [26, -27, 12, 4], [26, 23, 12, 4]]) { c.fillRect(...r); c.strokeRect(...r); } });
    on('forklift', () => { const up = at('forklift') >= 45; c.fillStyle = up ? '#0e7490' : '#64748b'; c.fillRect(18, -13, 5, 26); c.strokeRect(18, -13, 5, 26); for (const y of [-9, 5]) { c.fillRect(22, y, 20, 4); c.strokeRect(22, y, 20, 4); } });
    on('gripper', () => { const o = 15 - 6 * at('gripper') / 90; c.lineWidth = 7; for (const s of [-1, 1]) for (const [col, w] of [['#14202c', 7], ['#0e9488', 4]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(19, 9 * s); c.lineTo(28, o * s); c.lineTo(40, (o - 3) * s); c.stroke(); } });
    on('arm', () => { const a = rad(160 - 140 * at('arm') / 90); for (const [col, w] of [['#14202c', 8], ['#a855f7', 5]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(0, 20); c.lineTo(REACH * Math.cos(a), 20 + REACH * Math.sin(a)); c.stroke(); } });
    c.lineWidth = 1.5; c.strokeStyle = '#14202c';
    on('distance', () => { c.fillStyle = '#fff'; for (const y of [-7, 7]) { c.beginPath(); c.arc(15, y, 3.5, 0, 7); c.fill(); c.stroke(); } });
    on('force', () => { c.fillStyle = '#111827'; c.fillRect(18, -3, 4, 6); });
    for (const part of ['colour', 'colour2']) if (has(part)) { const [x, y] = EYE[placeOf(part, b)]; c.fillStyle = eye(part); c.beginPath(); c.arc(x - 1, y, 3.2, 0, 7); c.fill(); c.stroke(); }
    c.restore();
  };
  W_.drawHeld = c => {
    if (level.tower) { c.save(); c.translate(base.x, base.y); c.rotate(rad(base.heading)); c.strokeStyle = '#14202c'; c.lineWidth = 1.5;
      (ev.fell ? [[-34, 4], [-50, -8], [-64, 6]] : [[-9, 0], [-7, -2], [-5, -4]]).forEach(([x, y], i) => { c.fillStyle = ['#ef4444', '#3b82f6', '#22c55e'][i]; c.fillRect(x - 6, y - 6, 13, 13); c.strokeRect(x - 6, y - 6, 13, 13); }); c.restore(); }
    carried().forEach(o => { const p = world(HOLD * side(o.held), 0); drawThing(c, o, p.x, p.y, o.held === 'forklift' ? 1.2 : 1); }); };
  // A small picture of a mission's mat, for the list of missions
  W_.thumb = (c, l) => {
    const m = l.mat(a => a.slice(), a => a);
    c.fillStyle = l.floor || '#f3efe4'; c.fillRect(0, 0, W, H);
    (m.marks || []).forEach(k => drawMark(c, { ...k, label: '' }));
    c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#15140f';
    for (const k of m.lines || []) { c.lineWidth = k.width; c.beginPath(); k.path.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); c.stroke(); }
    for (const k of m.colours || []) { c.fillStyle = COLOUR_CSS[k.colour]; c.fillRect(k.x, k.y, k.w, k.h); }
    for (const w of m.walls || []) { const i = picture('rock'); if (i.complete && i.naturalWidth) c.drawImage(i, w.x, w.y, w.w, w.h); }
    (m.objs || []).forEach(o => drawThing(c, { r: 8, ...KIND[o.kind], ...o }, o.x, o.y, 1.7));
    c.save(); c.translate(m.start[0], m.start[1]); c.scale(1.4, 1.4); W_.body(c); c.restore();
  };
  W_.body = c => {
    c.fillStyle = '#ffd93b'; c.strokeStyle = '#3d3208'; c.lineWidth = 2; c.beginPath(); c.roundRect(-20, -18, 40, 36, 6); c.fill(); c.stroke();
    c.fillStyle = '#2a2410'; c.fillRect(-6, -23, 12, 6); c.fillRect(-6, 17, 12, 6);
  };
  // Drag over the mat to measure it
  W_.ruler = null;
  W_.drawRuler = c => {
    const r = W_.ruler; if (!r) return;
    const cm = Math.round(Math.hypot(r.x1 - r.x0, r.y1 - r.y0) / PX_PER_CM); if (!cm) return;
    c.save(); c.strokeStyle = '#b4232a'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(r.x0, r.y0); c.lineTo(r.x1, r.y1); c.stroke();
    const x = Math.max(50, Math.min(W - 50, (r.x0 + r.x1) / 2)), y = Math.max(40, (r.y0 + r.y1) / 2 - 14);
    c.fillStyle = '#b4232a'; c.beginPath(); c.roundRect(x - 34, y - 13, 68, 24, 5); c.fill(); c.fillStyle = '#fff'; label(c, cm + ' cm', x, y + 5, 15); c.restore();
  };
  return W_;
})();
