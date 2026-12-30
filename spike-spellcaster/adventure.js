/* Tasks and Adventure in Spike Spellcaster: the lists, the workshop where a robot is built, the score and the stars.
   The mat itself is robot-world.js and the levels are adventure-levels.js.
   Kept in this browser (localStorage "ml-spike-adventure"): stars, surprise rules done, and for every level its program, the robot in use (builds) and the learner's own robot (own).
   Missions, and tasks with own: 1, have a ready-made robot too. scripts/check-spike-levels.js plays them with exactly that robot. */
(() => {
  const $ = id => document.getElementById(id), R = RobotWorld, { TASKS, MISSIONS, byId } = ADVENTURE;
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let keep = { stars: {}, surprise: {}, builds: {}, own: {}, programs: {}, last: {}, openAll: false };
  try { keep = Object.assign(keep, JSON.parse(localStorage.getItem('ml-spike-adventure') || '{}')); } catch (e) { /* starts new */ }
  const save = () => { try { localStorage.setItem('ml-spike-adventure', JSON.stringify(keep)); } catch (e) { /* still works for this visit */ } };
  const starsOf = id => keep.stars[id] || 0, total = () => Object.keys(keep.stars).filter(id => byId[id]).reduce((n, id) => n + starsOf(id), 0);
  const isOpen = m => keep.openAll || total() >= m.stars || starsOf(m.id) > 0;
  const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2 2 9.3l6.9-1z"/></svg>';
  const stars = (n, cls = '') => `<span class="quest-stars ${cls}" role="img" aria-label="${n} of 3 stars">${[1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}">${STAR}</i>`).join('')}</span>`;

  const dlg = document.createElement('dialog'); dlg.className = 'quest-dlg'; dlg.setAttribute('data-ml-no-theme', ''); document.body.append(dlg);
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  function show(kind, title, html) {
    dlg.dataset.kind = kind; dlg.setAttribute('aria-label', title);
    dlg.innerHTML = `<div class="quest-in"><button class="btn quest-x" data-do="close" aria-label="Close">✕</button><h2>${esc(title)}</h2>${html}</div>`;
    if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0;
    (dlg.querySelector('[data-first]') || dlg.querySelector('.quest-x')).focus();
  }

  /* ── Opening a level. Each level, and the free-play mats together, has its own program. ── */
  const HAT = '<xml><block type="sp_on_start" x="24" y="24"><field name="LEFT">A</field><field name="RIGHT">B</field></block></xml>';
  const TYPE = { colour: ['color_sensor', 'ColorSensor'], colour2: ['color_sensor_2', 'ColorSensor'], distance: ['distance_sensor', 'DistanceSensor'], force: ['force_sensor', 'ForceSensor'], gripper: ['gripper', 'Motor'], forklift: ['forklift', 'Motor'], arm: ['arm', 'Motor'] };
  const byBlocks = l => currentMode === 'blocks' && !!l.par?.blocks;   // the third star: few blocks, or a quick robot
  function starterPython(l, robot = l.build) {
    const top = "from spike import PrimeHub, Motor, MotorPair, ColorSensor, DistanceSensor, ForceSensor\nfrom spike.control import wait_for_seconds, wait_until\nimport math, random\n\nhub = PrimeHub()\nmotor_pair = MotorPair('A', 'B')\n";
    if (!R.custom(l) || robot.ready) return top + Object.entries(robot.ports).filter(([, p]) => TYPE[p]).map(([port, p]) => `${TYPE[p][0]} = ${TYPE[p][1]}('${port}')\n`).join('') + `\n# ${l.title}\n` + (l.program ? l.program.py : '');
    return top + `# Name your own parts and their ports here, for example:\n# ${(l.parts || ['colour']).includes('colour') ? "color_sensor = ColorSensor('?')" : "gripper = Motor('?')"}\n\n# ${l.title}\n`;
  }
  const slot = () => R.on ? R.level.id : 'free';
  function stash() {
    keep.programs[slot()] = { mode: currentMode, py: $('codeInput').value, xml: blocklyWorkspace ? Blockly.Xml.domToText(Blockly.Xml.workspaceToDom(blocklyWorkspace)) : null, mat: currentMission };
    if (R.on) keep.builds[slot()] = R.build;
    save();
  }
  function setProgram(p) {
    $('codeInput').value = p.py;
    if (p.xml && BLOCKLY_OK) { initBlockly(); Blockly.Xml.clearWorkspaceAndLoadFromXml(Blockly.utils.xml.textToDom(p.xml), blocklyWorkspace); }
    setMode(p.mode); ssAutosave.scheduleAutosave();
  }
  function openLevel(id) {
    const l = byId[id]; stash(); if (runTarget === 'hub') setTarget('sim');
    R.surprise = false; keep.last[l.kind] = id; save();
    loadMission(id, keep.builds[id]);
    setProgram(keep.programs[id] || { mode: currentMode, py: starterPython(l, R.build), xml: l.program ? l.program.xml : HAT });
  }
  function openFree() {
    if (!R.on) return; stash();
    const p = keep.programs.free; loadMission(p && p.mat && !byId[p.mat] ? p.mat : 'free'); if (p) setProgram(p);
  }
  // Changing the robot. The learner's own robot is never lost when the ready-made one is used.
  const mine = () => R.build.ready ? keep.own[R.level.id] || R.level.build : R.build, started = b => Object.keys(b.ports).length > 2 || !!b.front;
  function setBuild(b) {
    const l = R.level, fresh = starterPython(l, R.build) === $('codeInput').value;
    if (!R.build.ready) keep.own[l.id] = R.build;
    R.build = b; if (!b.ready) keep.own[l.id] = b;
    if (fresh) $('codeInput').value = starterPython(l, b);
    resetSim(); stash(); ssAutosave.scheduleAutosave(); panel();
  }
  const useReady = () => setBuild(R.ready(R.level, mine()));
  const doneBlocks = () => blocklyWorkspace ? blocklyWorkspace.getAllBlocks(false).filter(b => b.previousConnection).length : 0;

  /* ── The panel beside the mat ── */
  function panel() {
    const l = R.level, on = R.on;
    document.querySelectorAll('[data-free-only]').forEach(e => e.hidden = on);
    document.querySelectorAll('#playTabs button').forEach(b => { const a = b.dataset.play === (on ? l.kind : 'free'); b.classList.toggle('active', a); b.setAttribute('aria-pressed', a); });
    $('questPanel').hidden = !on; $('questClock').hidden = !on; if (!on) return;
    const task = l.kind === 'task', custom = R.custom(l), own = custom && started(mine()), par = byBlocks(l) ? `Use ${l.par?.blocks} ${l.par?.blocks === 1 ? 'block' : 'blocks'} or fewer` : `Finish within ${l.par?.time} seconds`;
    const goals = l.goals.map((g, i) => `<li data-goal="${i}"><i aria-hidden="true"></i><span>${esc(g.text)}</span>${g.pts ? `<b>${g.pts}</b>` : ''}</li>`).join('');
    let html = `<section class="sec quest-now"><div class="sec-title">${esc(l.title)}</div>${stars(starsOf(l.id))}<p>${esc(l.brief)}</p><ul class="quest-goals">${goals}</ul>`;
    if (task) {
      const all = TASKS.findIndex(t => t.id === l.id), next = TASKS[all + 1];
      html += `<details><summary>How to earn the stars</summary><ol><li>Reach the goal</li><li>${esc(l.second ? l.second.text : 'Do not bump into anything')}</li><li id="questPar">${par}</li></ol></details><details><summary>Show a hint</summary><p>${esc(l.hint)}</p></details>${custom ? `<button class="btn quest-main" data-do="build">${own ? 'Change my robot' : 'Build my robot'}</button>` : ''}${l.lesson ? `<button class="btn" data-lesson="${l.lesson}">Open the lesson</button>` : ''}${next ? `<button class="btn" data-open="${next.id}">Next task: ${esc(next.title)}</button>` : '<button class="btn" data-do="map">Go to Adventure</button>'}`;
    } else {
      html += `<div class="quest-btns"><button class="btn quest-main" data-do="build">${own ? 'Change my robot' : 'Build my robot'}</button><button class="btn" data-do="brief">Brief</button><button class="btn" data-do="map">All missions</button></div>`;
      if (starsOf(l.id)) html += `<label class="quest-sur"><input type="checkbox" id="questSur" ${R.surprise ? 'checked' : ''}><span><b>Surprise rule${keep.surprise[l.id] ? ', done' : ''}</b><span id="questSurText">${R.surprise ? esc(l.surprise.text) : 'Add an extra rule to this mission, as on the day of a real WRO.'}</span></span></label>`;
    }
    html += `</section><section class="sec"><div class="sec-title">Your robot</div>${custom ? `<div class="quest-which" role="group" aria-label="Which robot">${[['own', 'My own'], ['ready', 'Ready-made']].map(([k, t]) => `<button class="btn" data-robot="${k}" aria-pressed="${(k === 'ready') === !!R.build.ready}">${t}</button>`).join('')}</div><p class="quest-why">${R.build.ready ? `We tested this robot here. ${esc(l.why)}` : 'Stuck? The ready-made robot is tested. Your own robot stays saved.'}</p>` : ''}${robotRows()}</section>`;
    if (task) {
      const sets = [...new Set(TASKS.map(t => t.set))];
      html += `<section class="sec"><div class="sec-title">All tasks</div>${sets.map(s => `<h3 class="quest-set">${s}</h3>${TASKS.filter(t => t.set === s).map(t => `<button class="mission-btn quest-task${t.id === l.id ? ' active' : ''}" data-open="${t.id}"${t.id === l.id ? ' aria-current="true"' : ''}><span>${esc(t.title)}</span>${stars(starsOf(t.id))}</button>`).join('')}`).join('')}</section>`;
    }
    $('questPanel').innerHTML = html; live(true);
  }
  function robotRows() {
    const rows = R.PORTS.map(p => { const d = R.PARTS[R.build.ports[p]]; return `<div class="row"><span class="row-label"><span class="port-chip">${p}</span> <span>${d ? esc(d.title) + (d.at && R.custom(R.level) ? `<small>${R.PLACE[R.placeOf(R.build.ports[p])]}</small>` : '') : '<em>empty</em>'}</span></span><span class="row-val" data-port="${p}"></span></div>`; }).join('');
    return rows + (R.build.front === 'plough' ? `<div class="row"><span class="row-label"><span class="port-chip">–</span> <span>Plough<small>${R.PLACE[R.placeOf('plough')]}</small></span></span></div>` : '') + (R.has('force') ? '<button class="press-btn" id="questForce">Hold to press the force sensor</button>' : '');
  }
  let lastLive = 0;
  function live(now) {
    const t = performance.now(); if (!R.on || (!now && t - lastLive < 120)) return; lastLive = t;
    document.querySelectorAll('[data-port]').forEach(e => {
      const d = R.PARTS[R.build.ports[e.dataset.port]]; let v = '';
      if (d?.type === 'colour') v = sensedColour(R.build.ports[e.dataset.port]).name || 'none'; else if (d?.type === 'distance') v = Math.round(readDistanceCm()) + ' cm';
      else if (d?.type === 'force') v = readForce() ? 'pressed' : 'released'; else if (d?.type === 'motor') v = Math.round(R.motor(e.dataset.port).pos) + '°';
      if (e.textContent !== v) e.textContent = v;
    });
    if (simRunning) mark(R.score(), false);
    const left = Math.max(0, R.LIMIT - (R.ev.time || 0)), s = Math.ceil(left);
    $('questClock').textContent = R.level.kind === 'mission' ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} left` : `${(R.ev.time || 0).toFixed(1)} s`;
  }
  function mark(goals, ended) { goals.forEach((g, i) => { const e = document.querySelector(`[data-goal="${i}"]`); if (e) e.classList.toggle('done', g.done && (ended || !g.end)); }); }

  /* ── Missions: the list and the brief ── */
  function map() {
    const next = MISSIONS.find(m => isOpen(m) && !starsOf(m.id)) || MISSIONS[0];
    show('map', 'Adventure', `<p>Build a robot, plug in its parts and complete the jobs in two minutes. You have <b>${total()}</b> ${total() === 1 ? 'star' : 'stars'}. Stars from the tasks count too.</p>
      <div class="quest-map">${MISSIONS.map((m, i) => { const open = isOpen(m); return `<button class="quest-card" data-mission="${m.id}" ${open ? '' : 'disabled'} ${m === next ? 'data-first' : ''}><canvas width="280" height="220" data-mat="${m.id}" aria-hidden="true"></canvas><span class="quest-card-t"><b>${i + 1}. ${esc(m.title)}</b>${open ? stars(starsOf(m.id)) : `<span>Opens at ${m.stars} stars</span>`}</span></button>`; }).join('')}</div>
      <label class="quest-sur"><input type="checkbox" id="questAll" ${keep.openAll ? 'checked' : ''}><span>Open all missions (for teachers and clubs)</span></label>`);
    thumbs();
  }
  function thumbs() { dlg.querySelectorAll('canvas[data-mat]').forEach(c => { const x = c.getContext('2d'); x.save(); x.scale(c.width / 560, c.height / 440); R.thumb(x, byId[c.dataset.mat]); x.restore(); }); }
  R.onPicture = () => { if (dlg.open) thumbs(); };
  function brief() {
    const l = R.level;
    show('brief', l.title, `<div class="quest-brief"><canvas width="700" height="550" data-mat="${l.id}" aria-hidden="true"></canvas><div><p>${esc(l.brief)}</p>${l.changes ? '<p><b>The mat changes before every run.</b> The robot must use its sensors.</p>' : ''}
      <table><caption>Jobs</caption>${l.goals.map(g => `<tr><td>${esc(g.text)}</td><td>${g.pts}</td></tr>`).join('')}<tr><th>Total</th><th>100</th></tr></table>
      <p>1 star from 50 points, 2 stars from 75, and 3 stars for all 100.</p><p><b>Useful parts:</b> ${l.parts.map(p => R.PARTS[p].name).join(', ')}.</p><details><summary>Show a tip</summary><p>${esc(l.tip)}</p></details></div></div>
      <p>Build your own robot, or start with one that we tested on this mission. You can switch at any time.</p>
      <div class="quest-btns"><button class="btn quest-main" data-do="build" data-first>${started(mine()) ? 'Change my robot' : 'Build my own robot'}</button><button class="btn" data-robot="ready">Use the ready-made robot</button><button class="btn" data-do="map">All missions</button></div>`);
    thumbs();
  }

  /* ── The workshop: choose a part, then the port it is plugged into (or drag it there) ── */
  let plan, picked, said;
  const icon = p => `<svg viewBox="0 0 48 48" aria-hidden="true">${{
    wheelL: '<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="7" class="b"/><path d="M29 24H19m4-4-4 4 4 4" class="l"/>', wheelR: '<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="7" class="b"/><path d="M19 24h10m-4-4 4 4-4 4" class="l"/>',
    gripper: '<path d="M18 44h12V32h8V12l-8-6v18H18V6l-8 6v20h8z"/>', forklift: '<path d="M8 6h8v26h26v7H8z"/><path d="M22 14h15v13H22z" class="b"/>', arm: '<path d="M11 40 34 9l6 5-20 29z"/><circle cx="15" cy="38" r="8" class="b"/>',
    plough: '<path d="M6 10h8v20h20V10h8v28H6z"/>', colour2: '<rect x="8" y="8" width="32" height="32" rx="6"/><circle cx="24" cy="24" r="9" class="r"/>', colour: '<rect x="8" y="8" width="32" height="32" rx="6"/><circle cx="24" cy="24" r="9" class="r"/>', distance: '<rect x="4" y="12" width="40" height="24" rx="8"/><circle cx="15" cy="24" r="7" class="b"/><circle cx="33" cy="24" r="7" class="b"/>',
    force: '<rect x="16" y="10" width="26" height="28" rx="5"/><path d="M5 17h11v14H5z" class="r"/>' }[p]}</svg>`;
  function build() {
    plan = R.cleanBuild(mine()); picked = null; said = 'Choose a part, then choose a port. You can also drag it there.';
    show('build', 'Robot workshop', '<div id="questShop"></div>'); shop();
  }
  const where = p => plan.front === p ? 'none' : R.PORTS.find(q => plan.ports[q] === p);
  function shop(focus) {
    const parts = Object.keys(R.PARTS), socket = q => { const p = plan.ports[q]; return `<button class="quest-port${p ? ' full' : ''}" data-socket="${q}" aria-label="Port ${q}: ${p ? R.PARTS[p].title : 'empty'}"><b>${q}</b><span>${p ? icon(p) + esc(R.PARTS[p].title) : 'empty'}</span></button>`; };
    const wheels = where('wheelL') && where('wheelR');
    $('questShop').innerHTML = `<div class="quest-shop"><div><h3>Parts</h3><div class="quest-parts">${parts.map(p => { const w = where(p); return `<button class="quest-part${picked === p ? ' on' : ''}" draggable="true" data-part="${p}" aria-pressed="${picked === p}">${icon(p)}<span><b>${R.PARTS[p].title}</b>${w ? (w === 'none' ? 'on the robot' : 'on port ' + w) : p === 'plough' ? 'needs no port' : 'not used'}</span></button>`; }).join('')}</div></div>
      <div class="quest-bench"><canvas id="questRobot" width="520" height="340" role="img" aria-label="Your robot from above"></canvas><div class="quest-hub"><div>${['A', 'C', 'E'].map(socket).join('')}</div><div class="quest-hubmid" aria-hidden="true">HUB</div><div>${['B', 'D', 'F'].map(socket).join('')}</div></div>
      <button class="quest-port quest-front${plan.front ? ' full' : ''}" data-socket="none" aria-label="No port: ${plan.front ? 'plough' : 'empty'}"><b>No port</b><span>${plan.front ? icon('plough') + 'Plough' : 'for the plough'}</span></button></div></div>
      ${spots()}
      <div class="quest-btns"><button class="btn" data-do="copy">Start from the ready-made robot</button><button class="btn" data-do="clear">Take everything off</button>${R.level.kind === 'mission' ? '<button class="btn" data-do="brief">Read the brief</button>' : ''}</div>
      <div class="quest-foot"><p class="quest-say" role="status">${esc(said)}</p><button class="btn quest-main" data-do="built" ${wheels ? '' : 'disabled'}>Start coding</button></div>`;
    const c = $('questRobot').getContext('2d'); c.fillStyle = '#f3efe4'; c.fillRect(0, 0, 520, 340); c.translate(230, 170); c.scale(5, 5); R.body(c); R.drawTools(c, plan, p => p === 'arm' ? 60 : 0, () => '#ef4444');
    c.fillStyle = '#14202c'; c.font = '700 5.2px "Atkinson Hyperlegible Next","Cabinet Grotesk",sans-serif'; c.textAlign = 'right'; c.fillText('front ›', 56, -27); c.textAlign = 'left'; c.fillText('‹ back', -44, -27);
    if (focus) dlg.querySelector(focus)?.focus();
  }
  // Where every part sits: one row of choices for each part
  const placed = () => Object.keys(R.PARTS).filter(p => R.PARTS[p].at && where(p));
  function spots() {
    const list = placed(); if (!list.length) return '';
    return `<div class="quest-spots"><h3>Where on the robot?</h3>${list.map(p => `<div role="group" aria-label="${R.PARTS[p].title}"><b>${R.PARTS[p].title}</b><span>${R.PARTS[p].at.map(s => `<button class="btn" data-at="${p} ${s}" aria-pressed="${plan.at[p] === s}">${R.PLACE[s]}</button>`).join('')}</span></div>`).join('')}</div>`;
  }
  function move(p, s) {
    const d = R.PARTS[p], other = d.group && placed().find(q => q !== p && R.PARTS[q].group === d.group && plan.at[q] === s);
    if (other) plan.at[other] = plan.at[p]; plan.at[p] = s;
    said = `${d.title}: ${R.PLACE[s].toLowerCase()}.` + (other ? ` The ${R.PARTS[other].name} changed places with it.` : ''); shop(`[data-at="${p} ${s}"]`);
  }
  const takeOff = p => { delete plan.at[p]; takeOut(p); };
  const takeOut = p => { for (const q of R.PORTS) if (plan.ports[q] === p) delete plan.ports[q]; if (plan.front === p) plan.front = null; };
  function plug(part, q) {
    const d = R.PARTS[part], focus = `[data-socket="${q}"]`; if (!d) return;
    if (d.type === 'fixed' && q !== 'none') { said = 'The plough has no motor, so it needs no port. Put it in "No port".'; return shop(focus); }
    if (d.type !== 'fixed' && q === 'none') { said = `The ${d.name} needs a port, A to F.`; return shop(focus); }
    const spot = plan.at[part], out = q === 'none' ? null : plan.ports[q]; if (out) takeOff(out); takeOff(part);
    // a new part sits in its usual place, or in the next one that is free
    const near = placed().filter(p => d.group && R.PARTS[p].group === d.group), free = d.at && [spot, ...d.at].find(s => s && !near.some(p => plan.at[p] === s));
    const old = d.at && !free && near[0]; if (old) takeOff(old);
    if (q === 'none') plan.front = part; else plan.ports[q] = part;
    if (d.at) plan.at[part] = free || d.at[0];
    said = q === 'none' ? 'The plough needs no port.' : `The ${d.name} is on port ${q}. Remember it for your program.`;
    if (d.at && near.length && !old) said += (spot ? '' : ` Its place: ${R.PLACE[plan.at[part]].toLowerCase()}. You can change that below.`);
    if (old) said += ` The ${R.PARTS[old].name} came off, because both ends were full.`;
    if (out && out !== part) said += ` The ${R.PARTS[out].name} came off.`;
    picked = null; shop(focus);
  }
  function socket(q) {
    if (picked) return plug(picked, q);
    const p = q === 'none' ? plan.front : plan.ports[q];
    if (p) { takeOff(p); said = `The ${R.PARTS[p].name} came off.`; } else said = 'Choose a part first.';
    shop(`[data-socket="${q}"]`);
  }
  dlg.addEventListener('dragstart', e => { const p = e.target.closest?.('[data-part]'); if (p) e.dataTransfer.setData('text/plain', p.dataset.part); });
  dlg.addEventListener('dragover', e => { if (e.target.closest?.('[data-socket]')) e.preventDefault(); });
  dlg.addEventListener('drop', e => { const s = e.target.closest?.('[data-socket]'); if (s) { e.preventDefault(); const p = e.dataTransfer.getData('text/plain'); if (Object.hasOwn(R.PARTS, p)) plug(p, s.dataset.socket); } });

  /* ── After a run ── */
  R.onFinish = res => {
    const l = R.level, task = l.kind === 'task', all = res.goals.every(g => g.done), blocks = byBlocks(l), n = doneBlocks();
    let got, list, line;
    if (task) {
      const third = blocks ? n <= l.par.blocks : res.time <= l.par.time;
      got = all ? 1 + res.second + third : 0;
      list = res.goals.map(g => [g.text, g.done]).concat([[l.second ? l.second.text : 'Do not bump into anything', all && res.second], [blocks ? `Use ${l.par.blocks} ${l.par.blocks === 1 ? 'block' : 'blocks'} or fewer (you used ${n})` : `Finish within ${l.par.time} seconds (you took ${res.time.toFixed(1)})`, all && third]]);
      line = all ? (got === 3 ? 'All three stars. Well done!' : 'You reached the goal. Can you earn another star?') : 'Not there yet. Look at what is still open, change your program and run it again.';
    } else {
      const pts = Math.round(res.goals.reduce((s, g) => s + g.got, 0)); got = pts >= 100 ? 3 : pts >= 75 ? 2 : pts >= 50 ? 1 : 0;
      list = res.goals.map(g => [g.text, g.done, `${Math.round(g.got)} / ${g.pts}`]);
      if (res.surprise) list.push(['Surprise rule: ' + res.surprise.text, res.surprise.done]);
      line = `<strong class="quest-pts">${pts} points</strong> ${got === 3 ? 'Every job done. Well done!' : got ? 'Good run. Which job can still earn you points?' : 'You need 50 points for the first star. Start with one job and get that right.'}`;
      if (res.surprise?.done && got) keep.surprise[l.id] = 1;
    }
    const custom = R.custom(l), stuck = custom && !R.build.ready && got < 2;
    if (stuck) line += ' Is it the robot or the program? The ready-made robot is tested, so with that one you only have to think about the program. Your own robot stays saved.';
    else if (custom && R.build.ready && got === 3) line += ' Next challenge: do it with a robot that you built yourself.';
    const before = total(), locked = MISSIONS.filter(m => !isOpen(m)); keep.stars[l.id] = Math.max(starsOf(l.id), got); stash();
    const opened = total() > before ? locked.filter(isOpen) : [];
    panel(); mark(res.goals, true);
    const next = task ? TASKS[TASKS.indexOf(l) + 1] : MISSIONS.slice(MISSIONS.indexOf(l) + 1).find(isOpen);
    show('result', res.why === 'time' ? 'Time is up' : got ? (task ? 'Task complete' : 'Mission complete') : 'Try again', `${stars(got, 'big')}<p>${line}</p>
      <ul class="quest-goals">${list.map(([t, ok, p]) => `<li class="${ok ? 'done' : ''}"><i aria-hidden="true"></i><span>${esc(t)}<span class="quest-sr">${ok ? ', done' : ', not done'}</span></span>${p ? `<b>${p}</b>` : ''}</li>`).join('')}</ul>
      ${opened.length ? `<p><b>New mission open:</b> ${opened.map(m => esc(m.title)).join(', ')}</p>` : ''}
      <div class="quest-btns"><button class="btn ${got === 3 ? '' : 'quest-main'}" data-do="close" ${got === 3 ? '' : 'data-first'}>${got === 3 ? 'Stay here' : 'Improve my program'}</button>${stuck ? '<button class="btn" data-robot="ready">Try the ready-made robot</button>' : ''}${next && got ? `<button class="btn ${got === 3 ? 'quest-main' : ''}" ${got === 3 ? 'data-first' : ''} ${task ? 'data-open' : 'data-mission'}="${next.id}">Next: ${esc(next.title)}</button>` : ''}${task ? '' : '<button class="btn" data-do="map">All missions</button>'}</div>`);
  };

  /* ── Clicks ── */
  document.addEventListener('click', e => {
    const b = e.target.closest?.('[data-open],[data-mission],[data-do],[data-part],[data-socket],[data-play],[data-robot],[data-at]'); if (!b || b.disabled || !(dlg.contains(b) || $('questPanel').contains(b) || $('playTabs').contains(b))) return;
    const d = b.dataset;
    if (d.open) { dlg.close(); openLevel(d.open); }
    else if (d.mission) { openLevel(d.mission); brief(); }
    else if (d.part) { picked = picked === d.part ? null : d.part; const p = R.PARTS[d.part]; said = picked ? `${p.title}. ${p.use || 'The robot needs both wheels to drive.'} Now choose ${d.part === 'plough' ? '"No port"' : 'a port'}.` : 'Choose a part, then choose a port.'; shop(`[data-part="${d.part}"]`); }
    else if (d.socket) socket(d.socket);
    else if (d.at) move(...d.at.split(' '));
    else if (d.robot === 'ready') { dlg.close(); if (!R.build.ready) useReady(); $('questPanel').querySelector('[data-robot=ready]')?.focus(); }
    else if (d.robot) { if (R.build.ready) setBuild(R.cleanBuild({ ...mine(), ready: false })); if (!started(R.build)) build(); else $('questPanel').querySelector('[data-robot=own]')?.focus(); }
    else if (d.do === 'copy') { plan = R.ready(R.level, plan); delete plan.ready; picked = null; said = 'This is a copy of the ready-made robot. Change it as you like.'; shop('[data-part]'); }
    else if (d.play === 'free') openFree();
    else if (d.play === 'task') { if (R.level?.kind !== 'task') openLevel(byId[keep.last.task] ? keep.last.task : 'd1'); }
    else if (d.play === 'mission') { if (R.level?.kind !== 'mission') openLevel(byId[keep.last.mission] ? keep.last.mission : 'm1'); map(); }
    else if (d.do === 'close') dlg.close();
    else if (d.do === 'map') { if (R.level?.kind !== 'mission') openLevel(byId[keep.last.mission] ? keep.last.mission : 'm1'); map(); }
    else if (d.do === 'brief') brief();
    else if (d.do === 'build') build();
    else if (d.do === 'clear') { plan = { ports: {}, front: null, at: {} }; picked = null; said = 'Everything is off. The robot needs both wheels before it can drive.'; shop('[data-part]'); }
    else if (d.do === 'built') { dlg.close(); setBuild(R.cleanBuild(plan)); }
  });
  document.addEventListener('change', e => {
    if (e.target.id === 'questSur') { R.surprise = e.target.checked; $('questSurText').textContent = R.surprise ? R.level.surprise.text : 'Add an extra rule to this mission, as on the day of a real WRO.'; }
    if (e.target.id === 'questAll') { keep.openAll = e.target.checked; save(); map(); dlg.querySelector('#questAll').focus(); }
  });
  for (const [ev, v] of [['pointerdown', true], ['pointerup', false], ['pointercancel', false]]) document.addEventListener(ev, e => { if (v ? e.target.id === 'questForce' : forcePressed && $('questForce')) { setForce(v); $('questForce').classList.toggle('on', v); live(true); } });
  ['modePy', 'modeBlocks'].forEach(id => $(id).addEventListener('click', () => { if (R.level?.kind === 'task') panel(); }));

  // Measuring on the mat
  const at = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
  const redraw = () => { if (!simRunning) draw(); };
  canvas.addEventListener('pointerdown', e => { const [x, y] = at(e); R.ruler = { x0: x, y0: y, x1: x, y1: y }; canvas.setPointerCapture(e.pointerId); redraw(); });
  canvas.addEventListener('pointermove', e => { if (R.ruler && e.buttons) { [R.ruler.x1, R.ruler.y1] = at(e); redraw(); } });
  for (const ev of ['pointerup', 'pointercancel']) canvas.addEventListener(ev, () => { R.ruler = null; redraw(); });

  R.onLoad = () => { panel(); document.querySelector('.panel-right').scrollTop = 0; }; R.onChange = live;
  window.addEventListener('beforeunload', stash);
  window.SpikeAdventure = { show, dlg, esc, keep, save, openLevel };   // for lessons.js
  panel();
})();
