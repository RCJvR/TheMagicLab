/* Tasks and Adventure in Spike Spellcaster: the lists, the workshop where a robot is built, the score and the stars.
   The mat itself is robot-world.js and the levels are adventure-levels.js.
   Kept in this browser (localStorage "ml-spike-adventure"): stars, surprise rules done, and for every level its program and its robot. */
(() => {
  const $ = id => document.getElementById(id), R = RobotWorld, { TASKS, MISSIONS, byId } = ADVENTURE;
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let keep = { stars: {}, surprise: {}, builds: {}, programs: {}, last: {}, openAll: false };
  try { keep = Object.assign(keep, JSON.parse(localStorage.getItem('ml-spike-adventure') || '{}')); } catch (e) { /* starts new */ }
  const save = () => { try { localStorage.setItem('ml-spike-adventure', JSON.stringify(keep)); } catch (e) { /* still works for this visit */ } };
  const starsOf = id => keep.stars[id] || 0, total = () => Object.keys(keep.stars).filter(id => byId[id]).reduce((n, id) => n + starsOf(id), 0);
  const isOpen = m => keep.openAll || total() >= m.stars || starsOf(m.id) > 0;
  const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2 2 9.3l6.9-1z"/></svg>';
  const stars = (n, cls = '') => `<span class="adv-stars ${cls}" role="img" aria-label="${n} of 3 stars">${[1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}">${STAR}</i>`).join('')}</span>`;

  const dlg = document.createElement('dialog'); dlg.className = 'adv-dlg'; dlg.setAttribute('data-ml-no-theme', ''); document.body.append(dlg);
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  function show(kind, title, html) {
    dlg.dataset.kind = kind; dlg.setAttribute('aria-label', title);
    dlg.innerHTML = `<div class="adv-in"><button class="btn adv-x" data-do="close" aria-label="Close">✕</button><h2>${esc(title)}</h2>${html}</div>`;
    if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0;
    (dlg.querySelector('[data-first]') || dlg.querySelector('.adv-x')).focus();
  }

  /* ── Opening a level. Each level, and the free-play mats together, has its own program. ── */
  const HAT = '<xml><block type="sp_on_start" x="24" y="24"><field name="LEFT">A</field><field name="RIGHT">B</field></block></xml>';
  const TYPE = { colour: ['color_sensor', 'ColorSensor'], distance: ['distance_sensor', 'DistanceSensor'], force: ['force_sensor', 'ForceSensor'], gripper: ['gripper', 'Motor'], forklift: ['forklift', 'Motor'], arm: ['arm', 'Motor'] };
  const byBlocks = l => currentMode === 'blocks' && !!l.par?.blocks;   // the third star: few blocks, or a quick robot
  function starterPython(l) {
    const top = "from spike import PrimeHub, Motor, MotorPair, ColorSensor, DistanceSensor, ForceSensor\nfrom spike.control import wait_for_seconds, wait_until\nimport math, random\n\nhub = PrimeHub()\nmotor_pair = MotorPair('A', 'B')\n";
    if (l.kind === 'task') return top + Object.entries(l.build.ports).filter(([, p]) => TYPE[p]).map(([port, p]) => `${TYPE[p][0]} = ${TYPE[p][1]}('${port}')\n`).join('') + `\n# ${l.title}\n` + (l.program ? l.program.py : '');
    return top + `# Name your own parts and their ports here, for example:\n# ${l.parts.includes('colour') ? "color_sensor = ColorSensor('?')" : "gripper = Motor('?')"}\n\n# ${l.title}\n`;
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
    setProgram(keep.programs[id] || { mode: currentMode, py: starterPython(l), xml: l.program ? l.program.xml : HAT });
  }
  function openFree() {
    if (!R.on) return; stash();
    const p = keep.programs.free; loadMission(p && p.mat && !byId[p.mat] ? p.mat : 'free'); if (p) setProgram(p);
  }
  const doneBlocks = () => blocklyWorkspace ? blocklyWorkspace.getAllBlocks(false).filter(b => b.previousConnection).length : 0;

  /* ── The panel beside the mat ── */
  function panel() {
    const l = R.level, on = R.on;
    document.querySelectorAll('[data-free-only]').forEach(e => e.hidden = on);
    document.querySelectorAll('#playTabs button').forEach(b => { const a = b.dataset.play === (on ? l.kind : 'free'); b.classList.toggle('active', a); b.setAttribute('aria-pressed', a); });
    $('advPanel').hidden = !on; $('advClock').hidden = !on; if (!on) return;
    const task = l.kind === 'task', par = byBlocks(l) ? `Use ${l.par?.blocks} ${l.par?.blocks === 1 ? 'block' : 'blocks'} or fewer` : `Finish within ${l.par?.time} seconds`;
    const goals = l.goals.map((g, i) => `<li data-goal="${i}"><i aria-hidden="true"></i><span>${esc(g.text)}</span>${g.pts ? `<b>${g.pts}</b>` : ''}</li>`).join('');
    let html = `<section class="sec adv-now"><div class="sec-title">${esc(l.title)}</div>${stars(starsOf(l.id))}<p>${esc(l.brief)}</p><ul class="adv-goals">${goals}</ul>`;
    if (task) {
      const all = TASKS.findIndex(t => t.id === l.id), next = TASKS[all + 1];
      html += `<details><summary>How to earn the stars</summary><ol><li>Reach the goal</li><li>${esc(l.second ? l.second.text : 'Do not bump into anything')}</li><li id="advPar">${par}</li></ol></details><details><summary>Show a hint</summary><p>${esc(l.hint)}</p></details>${l.lesson ? `<button class="btn" data-lesson="${l.lesson}">Open the lesson</button>` : ''}${next ? `<button class="btn" data-open="${next.id}">Next task: ${esc(next.title)}</button>` : '<button class="btn" data-do="map">Go to Adventure</button>'}`;
    } else {
      html += `<div class="adv-btns"><button class="btn adv-main" data-do="build">Build your robot</button><button class="btn" data-do="brief">Brief</button><button class="btn" data-do="map">All missions</button></div>`;
      if (starsOf(l.id)) html += `<label class="adv-sur"><input type="checkbox" id="advSur" ${R.surprise ? 'checked' : ''}><span><b>Surprise rule${keep.surprise[l.id] ? ', done' : ''}</b><span id="advSurText">${R.surprise ? esc(l.surprise.text) : 'Add an extra rule to this mission, as on the day of a real WRO.'}</span></span></label>`;
    }
    html += `</section><section class="sec"><div class="sec-title">Your robot</div>${robotRows()}</section>`;
    if (task) {
      const sets = [...new Set(TASKS.map(t => t.set))];
      html += `<section class="sec"><div class="sec-title">All tasks</div>${sets.map(s => `<h3 class="adv-set">${s}</h3>${TASKS.filter(t => t.set === s).map(t => `<button class="mission-btn adv-task${t.id === l.id ? ' active' : ''}" data-open="${t.id}"${t.id === l.id ? ' aria-current="true"' : ''}><span>${esc(t.title)}</span>${stars(starsOf(t.id))}</button>`).join('')}`).join('')}</section>`;
    }
    $('advPanel').innerHTML = html; live(true);
  }
  function robotRows() {
    const rows = R.PORTS.map(p => { const d = R.PARTS[R.build.ports[p]]; return `<div class="row"><span class="row-label"><span class="port-chip">${p}</span> ${d ? esc(d.title) : '<em>empty</em>'}</span><span class="row-val" data-port="${p}"></span></div>`; }).join('');
    return rows + (R.build.front === 'plough' ? '<div class="row"><span class="row-label"><span class="port-chip">Front</span> Plough</span></div>' : '') + (R.has('force') ? '<button class="press-btn" id="advForce">Hold to press the force sensor</button>' : '');
  }
  let lastLive = 0;
  function live(now) {
    const t = performance.now(); if (!R.on || (!now && t - lastLive < 120)) return; lastLive = t;
    document.querySelectorAll('[data-port]').forEach(e => {
      const d = R.PARTS[R.build.ports[e.dataset.port]]; let v = '';
      if (d?.type === 'colour') v = sensedColour().name || 'none'; else if (d?.type === 'distance') v = Math.round(readDistanceCm()) + ' cm';
      else if (d?.type === 'force') v = readForce() ? 'pressed' : 'released'; else if (d?.type === 'motor') v = Math.round(R.motor(e.dataset.port).pos) + '°';
      if (e.textContent !== v) e.textContent = v;
    });
    if (simRunning) mark(R.score(), false);
    const left = Math.max(0, R.LIMIT - (R.ev.time || 0)), s = Math.ceil(left);
    $('advClock').textContent = R.level.kind === 'mission' ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} left` : `${(R.ev.time || 0).toFixed(1)} s`;
  }
  function mark(goals, ended) { goals.forEach((g, i) => { const e = document.querySelector(`[data-goal="${i}"]`); if (e) e.classList.toggle('done', g.done && (ended || !g.end)); }); }

  /* ── Missions: the list and the brief ── */
  function map() {
    const next = MISSIONS.find(m => isOpen(m) && !starsOf(m.id)) || MISSIONS[0];
    show('map', 'Adventure', `<p>Build a robot, plug in its parts and complete the jobs in two minutes. You have <b>${total()}</b> ${total() === 1 ? 'star' : 'stars'}. Stars from the tasks count too.</p>
      <div class="adv-map">${MISSIONS.map((m, i) => { const open = isOpen(m); return `<button class="adv-card" data-mission="${m.id}" ${open ? '' : 'disabled'} ${m === next ? 'data-first' : ''}><canvas width="280" height="220" data-mat="${m.id}" aria-hidden="true"></canvas><span class="adv-card-t"><b>${i + 1}. ${esc(m.title)}</b>${open ? stars(starsOf(m.id)) : `<span>Opens at ${m.stars} stars</span>`}</span></button>`; }).join('')}</div>
      <label class="adv-sur"><input type="checkbox" id="advAll" ${keep.openAll ? 'checked' : ''}><span>Open all missions (for teachers and clubs)</span></label>`);
    thumbs();
  }
  function thumbs() { dlg.querySelectorAll('canvas[data-mat]').forEach(c => { const x = c.getContext('2d'); x.save(); x.scale(c.width / 560, c.height / 440); R.thumb(x, byId[c.dataset.mat]); x.restore(); }); }
  R.onPicture = () => { if (dlg.open) thumbs(); };
  function brief() {
    const l = R.level;
    show('brief', l.title, `<div class="adv-brief"><canvas width="700" height="550" data-mat="${l.id}" aria-hidden="true"></canvas><div><p>${esc(l.brief)}</p>${l.changes ? '<p><b>The mat changes before every run.</b> The robot must use its sensors.</p>' : ''}
      <table><caption>Jobs</caption>${l.goals.map(g => `<tr><td>${esc(g.text)}</td><td>${g.pts}</td></tr>`).join('')}<tr><th>Total</th><th>100</th></tr></table>
      <p>1 star from 50 points, 2 stars from 75, and 3 stars for all 100.</p><p><b>Useful parts:</b> ${l.parts.map(p => R.PARTS[p].name).join(', ')}.</p><details><summary>Show a tip</summary><p>${esc(l.tip)}</p></details></div></div>
      <div class="adv-btns"><button class="btn adv-main" data-do="build" data-first>Build your robot</button><button class="btn" data-do="map">All missions</button></div>`);
    thumbs();
  }

  /* ── The workshop: choose a part, then the port it is plugged into (or drag it there) ── */
  let plan, picked, said;
  const icon = p => `<svg viewBox="0 0 48 48" aria-hidden="true">${{
    wheelL: '<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="7" class="b"/><path d="M29 24H19m4-4-4 4 4 4" class="l"/>', wheelR: '<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="7" class="b"/><path d="M19 24h10m-4-4 4 4-4 4" class="l"/>',
    gripper: '<path d="M18 44h12V32h8V12l-8-6v18H18V6l-8 6v20h8z"/>', forklift: '<path d="M8 6h8v26h26v7H8z"/><path d="M22 14h15v13H22z" class="b"/>', arm: '<path d="M11 40 34 9l6 5-20 29z"/><circle cx="15" cy="38" r="8" class="b"/>',
    plough: '<path d="M6 10h8v20h20V10h8v28H6z"/>', colour: '<rect x="8" y="8" width="32" height="32" rx="6"/><circle cx="24" cy="24" r="9" class="r"/>', distance: '<rect x="4" y="12" width="40" height="24" rx="8"/><circle cx="15" cy="24" r="7" class="b"/><circle cx="33" cy="24" r="7" class="b"/>',
    force: '<rect x="16" y="10" width="26" height="28" rx="5"/><path d="M5 17h11v14H5z" class="r"/>' }[p]}</svg>`;
  function build() {
    plan = R.cleanBuild(R.build); picked = null; said = 'Choose a part, then choose a port. You can also drag it there.';
    show('build', 'Robot workshop', '<div id="advShop"></div>'); shop();
  }
  const where = p => plan.front === p ? 'front' : R.PORTS.find(q => plan.ports[q] === p);
  function shop(focus) {
    const parts = Object.keys(R.PARTS), socket = q => { const p = plan.ports[q]; return `<button class="adv-port${p ? ' full' : ''}" data-socket="${q}" aria-label="Port ${q}: ${p ? R.PARTS[p].title : 'empty'}"><b>${q}</b><span>${p ? icon(p) + esc(R.PARTS[p].title) : 'empty'}</span></button>`; };
    const wheels = where('wheelL') && where('wheelR');
    $('advShop').innerHTML = `<div class="adv-shop"><div><h3>Parts</h3><div class="adv-parts">${parts.map(p => { const w = where(p); return `<button class="adv-part${picked === p ? ' on' : ''}" draggable="true" data-part="${p}" aria-pressed="${picked === p}">${icon(p)}<span><b>${R.PARTS[p].title}</b>${w ? (w === 'front' ? 'on the front' : 'on port ' + w) : p === 'plough' ? 'needs no port' : 'not used'}</span></button>`; }).join('')}</div></div>
      <div class="adv-bench"><canvas id="advRobot" width="520" height="340" role="img" aria-label="Your robot from above"></canvas><div class="adv-hub"><div>${['A', 'C', 'E'].map(socket).join('')}</div><div class="adv-hubmid" aria-hidden="true">HUB</div><div>${['B', 'D', 'F'].map(socket).join('')}</div></div>
      <button class="adv-port adv-front${plan.front ? ' full' : ''}" data-socket="front" aria-label="Front, no port: ${plan.front ? 'plough' : 'empty'}"><b>Front</b><span>${plan.front ? icon('plough') + 'Plough' : 'for the plough, no port needed'}</span></button></div></div>
      <p class="adv-say" role="status">${esc(said)}</p>
      <div class="adv-btns"><button class="btn adv-main" data-do="built" ${wheels ? '' : 'disabled'}>Start coding</button><button class="btn" data-do="clear">Take everything off</button><button class="btn" data-do="brief">Read the brief</button></div>`;
    const c = $('advRobot').getContext('2d'); c.fillStyle = '#f3efe4'; c.fillRect(0, 0, 520, 340); c.translate(230, 170); c.scale(5, 5); R.body(c); R.drawTools(c, plan, p => p === 'arm' ? 60 : 0);
    if (Object.values(plan.ports).includes('colour')) { c.fillStyle = '#ef4444'; c.beginPath(); c.arc(17, 0, 3, 0, 7); c.fill(); }
    if (focus) dlg.querySelector(focus)?.focus();
  }
  const takeOff = p => { for (const q of R.PORTS) if (plan.ports[q] === p) delete plan.ports[q]; if (plan.front === p) plan.front = null; };
  function plug(part, q) {
    const d = R.PARTS[part], focus = `[data-socket="${q}"]`; if (!d) return;
    if (d.type === 'fixed' && q !== 'front') { said = 'The plough has no motor. Put it on the front, without a port.'; return shop(focus); }
    if (d.type !== 'fixed' && q === 'front') { said = `The ${d.name} needs a port, A to F.`; return shop(focus); }
    const old = d.slot && Object.keys(R.PARTS).find(p => p !== part && R.PARTS[p].slot && where(p));
    if (old) takeOff(old); takeOff(part);
    const out = plan.ports[q]; if (q === 'front') plan.front = part; else plan.ports[q] = part;
    said = q === 'front' ? 'The plough is on the front.' : `The ${d.name} is on port ${q}. Remember it for your program.`;
    if (old) said += ` The ${R.PARTS[old].name} came off, because only one of them fits on the front.`;
    if (out && out !== part && out !== old) said += ` The ${R.PARTS[out].name} came off.`;
    picked = null; shop(focus);
  }
  function socket(q) {
    if (picked) return plug(picked, q);
    const p = q === 'front' ? plan.front : plan.ports[q];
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
      line = `<strong class="adv-pts">${pts} points</strong> ${got === 3 ? 'Every job done. Well done!' : got ? 'Good run. Which job can still earn you points?' : 'You need 50 points for the first star. Start with one job and get that right.'}`;
      if (res.surprise?.done && got) keep.surprise[l.id] = 1;
    }
    const before = total(), locked = MISSIONS.filter(m => !isOpen(m)); keep.stars[l.id] = Math.max(starsOf(l.id), got); stash();
    const opened = total() > before ? locked.filter(isOpen) : [];
    panel(); mark(res.goals, true);
    const next = task ? TASKS[TASKS.indexOf(l) + 1] : MISSIONS.slice(MISSIONS.indexOf(l) + 1).find(isOpen);
    show('result', res.why === 'time' ? 'Time is up' : got ? (task ? 'Task complete' : 'Mission complete') : 'Try again', `${stars(got, 'big')}<p>${line}</p>
      <ul class="adv-goals">${list.map(([t, ok, p]) => `<li class="${ok ? 'done' : ''}"><i aria-hidden="true"></i><span>${esc(t)}<span class="adv-sr">${ok ? ', done' : ', not done'}</span></span>${p ? `<b>${p}</b>` : ''}</li>`).join('')}</ul>
      ${opened.length ? `<p><b>New mission open:</b> ${opened.map(m => esc(m.title)).join(', ')}</p>` : ''}
      <div class="adv-btns"><button class="btn ${got === 3 ? '' : 'adv-main'}" data-do="close" ${got === 3 ? '' : 'data-first'}>${got === 3 ? 'Stay here' : 'Improve my program'}</button>${next && got ? `<button class="btn ${got === 3 ? 'adv-main' : ''}" ${got === 3 ? 'data-first' : ''} ${task ? 'data-open' : 'data-mission'}="${next.id}">Next: ${esc(next.title)}</button>` : ''}${task ? '' : '<button class="btn" data-do="map">All missions</button>'}</div>`);
  };

  /* ── Clicks ── */
  document.addEventListener('click', e => {
    const b = e.target.closest?.('[data-open],[data-mission],[data-do],[data-part],[data-socket],[data-play]'); if (!b || b.disabled || !(dlg.contains(b) || $('advPanel').contains(b) || $('playTabs').contains(b))) return;
    const d = b.dataset;
    if (d.open) { dlg.close(); openLevel(d.open); }
    else if (d.mission) { openLevel(d.mission); brief(); }
    else if (d.part) { picked = picked === d.part ? null : d.part; const p = R.PARTS[d.part]; said = picked ? `${p.title}. ${p.use || 'The robot needs both wheels to drive.'} Now choose ${d.part === 'plough' ? 'the front' : 'a port'}.` : 'Choose a part, then choose a port.'; shop(`[data-part="${d.part}"]`); }
    else if (d.socket) socket(d.socket);
    else if (d.play === 'free') openFree();
    else if (d.play === 'task') { if (R.level?.kind !== 'task') openLevel(byId[keep.last.task] ? keep.last.task : 'd1'); }
    else if (d.play === 'mission') { if (R.level?.kind !== 'mission') openLevel(byId[keep.last.mission] ? keep.last.mission : 'm1'); map(); }
    else if (d.do === 'close') dlg.close();
    else if (d.do === 'map') { if (R.level?.kind !== 'mission') openLevel(byId[keep.last.mission] ? keep.last.mission : 'm1'); map(); }
    else if (d.do === 'brief') brief();
    else if (d.do === 'build') build();
    else if (d.do === 'clear') { plan = { ports: {}, front: null }; picked = null; said = 'Everything is off. The robot needs both wheels before it can drive.'; shop('[data-part]'); }
    else if (d.do === 'built') { R.build = R.cleanBuild(plan); resetSim(); stash(); ssAutosave.scheduleAutosave(); dlg.close(); panel(); }
  });
  document.addEventListener('change', e => {
    if (e.target.id === 'advSur') { R.surprise = e.target.checked; $('advSurText').textContent = R.surprise ? R.level.surprise.text : 'Add an extra rule to this mission, as on the day of a real WRO.'; }
    if (e.target.id === 'advAll') { keep.openAll = e.target.checked; save(); map(); dlg.querySelector('#advAll').focus(); }
  });
  for (const [ev, v] of [['pointerdown', true], ['pointerup', false], ['pointercancel', false]]) document.addEventListener(ev, e => { if (v ? e.target.id === 'advForce' : forcePressed && $('advForce')) { setForce(v); $('advForce').classList.toggle('on', v); live(true); } });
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
