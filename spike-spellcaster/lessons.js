/* The lessons under Learn in Spike Spellcaster: one idea at a time, each with something to try. The small robot is follow-sim.js.
   A step has text and one of: spot (slide the sensor over a line), ask (a question) or run (a robot with sliders).
   goal.ok(r) sees the reading or the run and says whether the learner has done it. scripts/check-spike-lessons.js checks every goal. */
const SPIKE_LESSONS = (() => {
  const S = FollowSim, P = (label, min, max, step, value) => ({ label, min, max, step, value });
  return [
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
      <div class="les${s.run || s.spot ? ' les-two' : ''}"><div class="les-text"><h3 tabindex="-1" data-first>${esc(s.title)}</h3>${s.text.map(t => `<p>${t}</p>`).join('')}${s.list ? `<ol>${s.list.map(t => `<li>${esc(t)}</li>`).join('')}</ol>` : ''}
      ${s.table ? `<table><tr><th>Part</th><th>Looks at</th><th>Asks</th><th>If there is too much</th></tr>${s.table.map(r => `<tr>${r.map((c, i) => i ? `<td>${esc(c)}</td>` : `<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table>` : ''}
      ${s.ask ? `<p><b>${esc(s.ask.q)}</b></p><div class="adv-btns">${s.ask.options.map((o, i) => `<button class="btn" data-answer="${i}">${esc(o)}</button>`).join('')}</div>` : ''}
      ${s.after ? `<p id="lesAfter" ${s.ask ? 'hidden' : ''}>${esc(s.after)}</p>` : ''}
      ${s.goal ? `<ul class="adv-goals"><li id="lesGoal"><i aria-hidden="true"></i><span>${esc(s.goal.text)}</span></li></ul>` : ''}<p id="lesSay" class="les-say" role="status"></p></div>
      ${s.run || s.spot ? `<div class="les-lab"><canvas width="${s.run ? 1520 : 1000}" height="${s.run ? 760 : 520}" role="img" aria-label="${s.run ? 'The robot on the line, seen from above, with a graph of its error' : 'The sensor above the edge of a black line'}"></canvas><p class="les-stat" aria-live="polite"></p>${controls(s)}</div>` : ''}</div>
      <div class="adv-btns les-nav"><button class="btn" data-step="${at - 1}">${at ? 'Back' : 'All lessons'}</button>${last ? `<button class="btn adv-main" data-try="${lesson.task}">Try it on the mat</button><button class="btn" data-step="-1">All lessons</button>` : `<button class="btn adv-main" data-step="${at + 1}">Next</button>`}</div>`);
    if (last) { keep.lessons[lesson.id] = lesson.steps.length; save(); }
    if (s.spot) spot(s); if (s.run) go(s);
  }
  const controls = s => s.spot ? '<label class="les-slide"><span>Move the sensor</span><input type="range" id="lesSpot" min="-40" max="40" step="1" value="30"></label>'
    : Object.entries(s.run.sliders).map(([k, c]) => `<label class="les-slide"><span>${c.label}</span><input type="range" data-k="${k}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}"><output>${c.value}</output></label>`).join('') + (s.run.fixed ? `<p>${esc(s.run.fixed)}.</p>` : '') + '<button class="btn" data-again>Run again</button>';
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
    const v = {}; dlg.querySelectorAll('[data-k]').forEach(i => { v[i.dataset.k] = +i.value; i.nextElementSibling.textContent = i.value; });
    const r = S.run({ track: s.run.track, weak: s.run.weak, speed: v.speed || s.run.speed, steer: s.run.steer(v) }), c = $('canvas').getContext('2d'), pts = S.edge(s.run.track || 'bends'), from = performance.now();
    $('.les-stat').textContent = 'Driving…';
    const paint = () => {
      const n = still ? r.log.length : Math.min(r.log.length, Math.ceil((performance.now() - from) / 1000 * 60)), p = r.log[n - 1] || r.log[0];
      c.setTransform(2, 0, 0, 2, 0, 0); c.fillStyle = '#f3efe4'; c.fillRect(0, 0, 760, 220); c.fillStyle = '#fff'; c.fillRect(0, 220, 760, 160);
      c.fillStyle = '#15140f'; c.beginPath(); pts.forEach(([x, y]) => c.lineTo(x, y)); pts.slice().reverse().forEach(([x, y]) => c.lineTo(x, y + S.WIDTH)); c.fill();
      c.fillStyle = 'rgba(34,197,94,.35)'; c.fillRect(700, 0, 60, 220); c.fillStyle = '#14202c'; c.font = face(); c.textAlign = 'center'; c.fillText('finish', 730, 24);
      c.lineWidth = 3; c.lineJoin = 'round'; c.strokeStyle = '#d9480f'; c.beginPath(); for (let i = 0; i < n; i++) c.lineTo(r.log[i].sx, r.log[i].sy); c.stroke();
      c.save(); c.translate(p.x, p.y); c.rotate(p.h); RobotWorld.body(c); c.fillStyle = '#ef4444'; c.beginPath(); c.arc(18, 0, 4, 0, 7); c.fill(); c.restore();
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

  const open = (l, i) => { lesson = l; at = i; step(); };
  document.addEventListener('click', e => {
    const b = e.target.closest?.('[data-play=learn],[data-lesson],[data-step],[data-try],[data-answer],[data-again]'); if (!b) return; const d = b.dataset;
    if (d.play) list();
    else if (d.lesson) { const l = SPIKE_LESSONS.find(x => x.id === d.lesson), n = keep.lessons[l.id] || 0; open(l, n < l.steps.length ? n : 0); }
    else if (d.step) { const n = +d.step; if (n < 0) return list(); keep.lessons[lesson.id] = Math.max(keep.lessons[lesson.id] || 0, n); save(); open(lesson, n); }
    else if (d.try) { dlg.close(); openLevel(d.try); }
    else if (d.answer) { const s = lesson.steps[at], ok = +d.answer === s.ask.right; dlg.querySelectorAll('[data-answer]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#lesSay').textContent = ok ? s.ask.yes : s.ask.no; if (ok) $('#lesAfter').hidden = false; }
    else if ('again' in d) go(lesson.steps[at]);
  });
  dlg.addEventListener('input', e => { if (e.target.id === 'lesSpot') spot(lesson.steps[at]); else if (e.target.dataset.k) e.target.nextElementSibling.textContent = e.target.value; });
  dlg.addEventListener('change', e => { if (e.target.dataset.k) go(lesson.steps[at]); });
})();
if (typeof module !== 'undefined') module.exports = SPIKE_LESSONS;
