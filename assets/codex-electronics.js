// ============================================================
// THE MAGIC LAB — Electronics tools (Computer Codex, Unit 12)
// A lesson places <div data-el="ohm"></div> in its content; Computer Codex
// calls CodexElectronics.mountAll(root) after rendering.
// Tools: ohm, led, memory, loop, signal, hbridge.
// Diagrams: fig-circuits, fig-led, fig-divider.
// ============================================================
(function () {
  'use strict';
  if (window.CodexElectronics) return;

  let uid = 0;
  const num = (n, d = 1) => String(+n.toFixed(d));
  const range = (name, label, min, max, step, value) =>
    `<label>${label}: <output data-o="${name}"></output><input type="range" data-i="${name}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;
  const select = (name, label, opts, value) =>
    `<label>${label}<select data-i="${name}">${opts.map(([v, t]) => `<option value="${v}"${String(v) === String(value) ? ' selected' : ''}>${t}</option>`).join('')}</select></label>`;
  const shell = (host, title, lead, html) => {
    host.className = 'el-tool';
    host.innerHTML = `<div class="el-tool-title">${title}</div><p class="el-tool-lead">${lead}</p>${html}`;
  };
  const q = (host, s) => host.querySelector(s);
  const val = (host, name) => q(host, `[data-i="${name}"]`).value;
  const show = (host, name, text) => { q(host, `[data-o="${name}"]`).textContent = text; };
  const onInput = (host, fn) => { host.querySelectorAll('[data-i]').forEach(i => i.addEventListener('input', fn)); fn(); };

  // battery standing upright at (x,y), + on top
  const battery = (x, y) => `<path class="el-wire" d="M${x - 18} ${y - 8}h36"/><path class="el-wire" style="stroke-width:5" d="M${x - 9} ${y + 8}h18"/>
    <text class="el-t" x="${x - 34}" y="${y - 10}">+</text><text class="el-t" x="${x - 34}" y="${y + 20}">−</text>`;
  const res = (x, y, label, side) => `<rect class="el-body" x="${x - 9}" y="${y - 22}" width="18" height="44"/>
    <text class="el-t s" x="${x + (side === 'l' ? -16 : 16)}" y="${y + 4}"${side === 'l' ? ' text-anchor="end"' : ''}>${label}</text>`;

  // ── 1. Ohm's law ─────────────────────────────────────────────────────
  function ohm(host) {
    shell(host, 'Try it: voltage, resistance and current', 'Move one slider at a time. The dots show conventional current, from + to −. More current means faster dots.',
      `<div data-x="pic"></div>
       <div class="el-controls">${range('v', 'Voltage', 1, 12, 0.5, 6)}${range('r', 'Each resistor', 100, 1000, 50, 300)}
       ${select('a', 'Circuit', [['one', 'One resistor'], ['series', 'Two in series'], ['par', 'Two in parallel']], 'one')}</div>
       <div class="el-out" data-x="out" aria-live="polite"></div>`);
    onInput(host, () => {
      const v = +val(host, 'v'), r = +val(host, 'r'), a = val(host, 'a');
      const total = a === 'series' ? 2 * r : a === 'par' ? r / 2 : r, i = v / total, mA = i * 1000;
      show(host, 'v', num(v) + ' V'); show(host, 'r', r + ' Ω');
      const dur = Math.min(6, Math.max(0.12, 14 / mA));
      const flow = (d, t) => `<path class="el-flow" style="animation-duration:${num(t, 2)}s" d="${d}"/>`;
      let parts, wires, flows;
      if (a === 'par') {
        wires = 'M70 92V30H370V170H70V108 M280 30V170';
        parts = res(280, 100, r + ' Ω', 'l') + res(370, 100, r + ' Ω') + '<circle class="el-dot" cx="280" cy="30" r="4"/><circle class="el-dot" cx="280" cy="170" r="4"/>';
        flows = flow('M70 92V30H280', dur) + flow('M280 170H70V108', dur) + flow('M280 30V78', dur * 2) + flow('M280 122V170', dur * 2) + flow('M280 30H370V78', dur * 2) + flow('M370 122V170H280', dur * 2);
      } else if (a === 'series') {
        wires = 'M70 92V30H370V170H70V108';
        parts = res(370, 66, r + ' Ω') + res(370, 134, r + ' Ω');
        flows = flow('M70 92V30H370V44', dur) + flow('M370 88V112', dur) + flow('M370 156V170H70V108', dur);
      } else {
        wires = 'M70 92V30H370V170H70V108'; parts = res(370, 100, r + ' Ω');
        flows = flow('M70 92V30H370V78', dur) + flow('M370 122V170H70V108', dur);
      }
      q(host, '[data-x=pic]').innerHTML = `<svg viewBox="0 0 460 200" role="img" aria-label="A ${num(v)} volt battery with ${a === 'one' ? 'one resistor' : a === 'series' ? 'two resistors in series' : 'two resistors in parallel'} of ${r} ohms${a === 'one' ? '' : ' each'}">
        <path class="el-wire" d="${wires}"/>${flows}<rect x="50" y="93" width="40" height="14" style="fill:var(--bg2)"/>${battery(70, 100)}${parts}<text class="el-t s" x="100" y="105">${num(v)} V</text></svg>`;
      const tot = a === 'one' ? '' : a === 'series' ? `Total resistance = ${r} + ${r} = <b>${total} Ω</b>. The same current flows through both resistors.<br>`
        : `Two equal resistors side by side halve the resistance: <b>${num(total)} Ω</b>. Each branch carries ${num(mA / 2)} mA, and together they make ${num(mA)} mA.<br>`;
      q(host, '[data-x=out]').innerHTML = `${tot}<span class="el-sum">I = V ÷ R = ${num(v)} ÷ ${num(total)} = ${num(i, 4)} A = ${num(mA)} mA</span>`;
    });
  }

  // ── 2. LED resistor ──────────────────────────────────────────────────
  const E12 = [39, 47, 56, 68, 82, 100, 120, 150, 180, 220, 270, 330, 390, 470, 560, 680, 820, 1000, 1200];
  function led(host) {
    const LEDS = { red: ['Red', 2, '#ef4444'], green: ['Green', 2.2, '#22c55e'], blue: ['Blue', 3, '#3b82f6'] };
    const id = 'elg' + (++uid);
    shell(host, 'Try it: LED resistor calculator', 'Choose a supply and an LED, work out the resistor yourself, then fit one and see what happens.',
      `<div data-x="pic"></div>
       <div class="el-controls">
       ${select('s', 'Supply', [[3, '3 V (two AA cells)'], [5, '5 V (Arduino pin)'], [6, '6 V (four AA cells)'], [9, '9 V battery']], 5)}
       ${select('l', 'LED', Object.entries(LEDS).map(([k, l]) => [k, `${l[0]} (about ${l[1]} V)`]), 'red')}
       ${select('i', 'Target current', [[10, '10 mA'], [15, '15 mA'], [20, '20 mA']], 15)}
       ${select('r', 'Resistor you fit', [[0, 'None'], ...E12.slice(1, 18).map(r => [r, r + ' Ω'])], 220)}</div>
       <div class="el-out" data-x="out" aria-live="polite"></div>`);
    onInput(host, () => {
      const s = +val(host, 's'), [name, vf, col] = LEDS[val(host, 'l')], target = +val(host, 'i'), r = +val(host, 'r');
      const left = s - vf, out = q(host, '[data-x=out]');
      const mA = left <= 0 ? 0 : r ? left / r * 1000 : Infinity;
      let cls, text, glow = Math.min(1, mA / 20);
      if (left <= 0.05) { cls = 'mid'; glow = 0; text = `No voltage is left over for a resistor. A ${name.toLowerCase()} LED needs a higher supply to work properly.`; }
      else if (!r) { cls = 'bad'; glow = 0; text = 'Nothing limits the current. The LED flashes, overheats and burns out.'; }
      else if (mA > 25) { cls = 'bad'; text = `${num(mA)} mA is more than the LED can safely take. It will overheat and fail. Fit a bigger resistor.`; }
      else if (mA > 20) { cls = 'mid'; text = `${num(mA)} mA is slightly above the usual 20 mA. Only use it if the LED's datasheet allows it.`; }
      else if (mA < 4) { cls = 'mid'; text = `${num(mA)} mA is safe, but the LED will be dim.`; }
      else { cls = 'ok'; text = `${num(mA)} mA is safe, and the LED lights properly.`; }
      const exact = left / (target / 1000), next = E12.find(x => x >= exact - 0.01);
      out.innerHTML = (left > 0.05 ? `<div class="el-sum">1. Voltage left for the resistor: ${s} − ${num(vf)} = ${num(left)} V<br>2. Current in amps: ${target} mA = ${target / 1000} A<br>3. R = V ÷ I = ${num(left)} ÷ ${target / 1000} = ${num(exact)} Ω</div>
        Choose the next size up that you can buy: <b>${next} Ω</b>.<br>` : '') + `<span class="el-verdict ${cls}">${text}</span>`;
      const dead = left > 0.05 && (!r || mA > 25);
      q(host, '[data-x=pic]').innerHTML = `<svg viewBox="0 0 460 190" role="img" aria-label="${s} volt supply, ${r ? r + ' ohm resistor' : 'no resistor'} and a ${name.toLowerCase()} LED in series">
        <defs><radialGradient id="${id}"><stop offset="0" stop-color="${col}" stop-opacity="0.9"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs>
        <path class="el-wire" d="M70 87V30H340V70 M340 112V160H70V103"/>${r && mA ? `<path class="el-flow" style="animation-duration:${num(Math.min(6, 14 / mA), 2)}s" d="M70 87V30H340V70"/><path class="el-flow" style="animation-duration:${num(Math.min(6, 14 / mA), 2)}s" d="M340 112V160H70V103"/>` : ''}
        ${battery(70, 95)}<text class="el-t s" x="100" y="100">${s} V</text>
        ${r ? `<rect class="el-body" x="182" y="21" width="46" height="18"/><text class="el-t s" x="205" y="58" text-anchor="middle">${r} Ω</text>` : '<text class="el-t s" x="205" y="20" text-anchor="middle">no resistor</text>'}
        <circle cx="340" cy="91" r="44" fill="url(#${id})" opacity="${dead ? 0 : num(glow, 2)}"/>
        <path d="M322 72h36l-18 34z" style="fill:${dead ? '#6b7280' : col};stroke:var(--text-2);stroke-width:2"/><path class="el-wire" d="M322 108h36"/>
        <text class="el-t s" x="372" y="80">+ anode</text><text class="el-t s" x="372" y="112">− cathode</text>
        ${dead ? '<path class="el-wire red" d="M324 74l32 34M356 74l-32 34"/>' : ''}</svg>`;
    });
  }

  // ── 3. Memory: what survives a power cut ─────────────────────────────
  function memory(host) {
    let on = true, count = 0, saved = null, timer = null;
    shell(host, 'Try it: which memory survives?', 'This microcontroller counts people walking through a door. Save the count, then switch the power off and on again.',
      `<div class="el-mem"><div data-m="flash"><h4>Flash · 32 KB</h4>Holds the program<code></code></div>
       <div data-m="sram"><h4>SRAM · 2 KB</h4>Holds variables while it runs<code></code></div>
       <div data-m="eep"><h4>EEPROM · 1 KB</h4>Holds saved values<code></code></div></div>
       <div class="el-btns"><button type="button" class="el-btn" data-b="walk">Person walks in</button><button type="button" class="el-btn" data-b="save">Save count to EEPROM</button>
       <button type="button" class="el-btn" data-b="power"></button></div><div class="el-out" data-x="out" aria-live="polite"></div>`);
    const code = k => q(host, `[data-m=${k}] code`);
    const draw = msg => {
      code('flash').textContent = 'doorCounter sketch';
      code('sram').textContent = on ? 'count = ' + count : '(empty)';
      code('eep').textContent = saved === null ? '(nothing saved yet)' : 'saved = ' + saved;
      host.querySelectorAll('[data-m]').forEach(d => d.classList.toggle('off', !on));
      q(host, '[data-b=walk]').disabled = q(host, '[data-b=save]').disabled = !on;
      q(host, '[data-b=power]').textContent = on ? 'Switch power off' : 'Switch power on';
      q(host, '[data-x=out]').innerHTML = msg;
    };
    q(host, '[data-b=walk]').addEventListener('click', () => { count++; draw('The variable <b>count</b> changed in SRAM. SRAM is fast and can be rewritten all day.'); });
    q(host, '[data-b=save]').addEventListener('click', () => { saved = count; draw(`The program copied <b>${count}</b> into EEPROM, where it stays without power.`); });
    q(host, '[data-b=power]').addEventListener('click', () => {
      on = !on;
      if (!on) { draw('<b>SRAM lost everything.</b> It is volatile. Flash and EEPROM still hold their data, because they are non-volatile.'); return; }
      count = saved === null ? 0 : saved;
      draw(saved === null ? 'The sketch was still in flash, so it started again at once. But nothing was saved in EEPROM, so the count is back to <b>0</b>.'
        : `The sketch was still in flash. It read the saved value from EEPROM and carried on from <b>${saved}</b>.`);
    });
    draw('The sketch is running. Let a few people in.');
  }

  // ── 3b. Read, process, act ───────────────────────────────────────────
  function loop(host) {
    shell(host, 'Try it: read, process, act', 'A bin opens its lid when a hand comes close. Move the hand and watch what each stage does. The real loop repeats many times a second.',
      `<div class="el-controls">${range('d', 'Hand distance', 2, 60, 1, 40)}</div>
       <div class="el-loop"><div><b>1. Read</b><span></span></div><div><b>2. Process</b><span></span></div><div><b>3. Act</b><span></span></div></div>
       <div class="el-out" data-x="out" aria-live="polite"></div>`);
    const boxes = [...host.querySelectorAll('.el-loop > div')];
    let stage = 0;
    onInput(host, () => {
      const d = +val(host, 'd'), near = d < 15;
      show(host, 'd', d + ' cm');
      boxes[0].lastChild.textContent = `The distance sensor measures ${d} cm.`;
      boxes[1].lastChild.textContent = `Is ${d} less than 15? ${near ? 'Yes.' : 'No.'}`;
      boxes[2].lastChild.textContent = near ? 'The servo turns to 90° and opens the lid.' : 'The servo stays at 0° and the lid is closed.';
      q(host, '[data-x=out]').innerHTML = near ? 'Lid <b>open</b>' : 'Lid <b>closed</b>';
    });
    const t = setInterval(() => {
      if (!host.isConnected) { clearInterval(t); return; }
      boxes.forEach((b, i) => b.classList.toggle('on', i === stage)); stage = (stage + 1) % 3;
    }, 900);
  }

  // ── 4. From knob to brightness ───────────────────────────────────────
  function signal(host) {
    const id = 'elg' + (++uid);
    shell(host, 'Try it: from knob to LED', 'Turn the knob and follow one value through the whole program.',
      `<div class="el-controls">${range('k', 'Knob', 0, 100, 1, 25)}</div>
       <div class="el-chain"><div class="el-step"><b data-s="v"></b>voltage at A0</div><div class="el-step"><b data-s="r"></b>analogRead(A0)<br>0 to 1023</div>
       <div class="el-step"><b data-s="m"></b>after map()<br>0 to 255</div><div class="el-step"><b data-s="p"></b>of the time on</div></div>
       <div data-x="pic"></div><div class="el-out" data-x="out" aria-live="polite"></div>`);
    onInput(host, () => {
      const k = +val(host, 'k'), v = k / 20, r = Math.round(k / 100 * 1023), m = Math.trunc(r * 255 / 1023), duty = m / 255;
      show(host, 'k', k + '%');
      const set = (n, t) => { q(host, `[data-s=${n}]`).textContent = t; };
      set('v', v.toFixed(2) + ' V'); set('r', r); set('m', m); set('p', Math.round(duty * 100) + '%');
      let d = ''; const W = 72;
      if (m === 0) d = 'M30 110H318'; else if (m === 255) d = 'M30 40H318';
      else for (let i = 0; i < 4; i++) { const x = 30 + i * W; d += `${i ? 'L' : 'M'}${x} 110V40H${num(x + W * duty)}V110H${x + W}`; }
      q(host, '[data-x=pic]').innerHTML = `<svg viewBox="0 0 460 150" role="img" aria-label="PWM signal that is on ${Math.round(duty * 100)} percent of the time, and an LED at that brightness">
        <defs><radialGradient id="${id}"><stop offset="0" stop-color="#ef4444"/><stop offset="1" stop-color="#ef4444" stop-opacity="0"/></radialGradient></defs>
        <text class="el-t s" x="2" y="44">5 V</text><text class="el-t s" x="2" y="114">0 V</text><path class="el-wire faint" d="M30 40H318M30 110H318" style="stroke-dasharray:2 6;stroke-width:1.4"/>
        <path class="el-pwm" d="${d}"/><text class="el-t s" x="174" y="138" text-anchor="middle">time (four pulses)</text>
        <circle cx="400" cy="75" r="44" fill="url(#${id})" opacity="${num(duty, 2)}"/><circle cx="400" cy="75" r="15" style="fill:#ef4444;fill-opacity:${num(0.2 + 0.8 * duty, 2)};stroke:var(--text-2);stroke-width:2"/></svg>`;
      q(host, '[data-x=out]').innerHTML = `<span class="el-sum">brightness = map(${r}, 0, 1023, 0, 255) = ${m}</span><br>` +
        (m === 0 ? 'The pin stays off.' : m === 255 ? 'The pin stays on all the time, so this is full brightness.' : 'The pin is only ever fully on or fully off. It switches so fast that your eye sees a steady, dimmer light.');
    });
  }

  // ── 5. H-bridge ──────────────────────────────────────────────────────
  function hbridge(host) {
    const on = { A: false, B: false, C: false, D: false }, done = new Set();
    shell(host, 'Try it: reverse a motor with four switches', 'The four switches make the shape of an H, with the motor as the crossbar. Make the motor turn one way, then the other, and then find the mistake that must never happen.',
      `<div data-x="pic"></div><div class="el-btns">${'ABCD'.split('').map(k => `<button type="button" class="el-btn" data-k="${k}" aria-pressed="false">Switch ${k}</button>`).join('')}
       <button type="button" class="el-btn" data-k="all">Open all</button></div><div class="el-out" data-x="out" aria-live="polite"></div>`);
    // A top left, B top right, C bottom left, D bottom right
    const POS = { A: [140, 70], B: [320, 70], C: [140, 180], D: [320, 180] };
    function draw() {
      const { A, B, C, D } = on;
      const short = (A && C) || (B && D), fwd = !short && A && D && !B && !C, rev = !short && B && C && !A && !D, brake = !short && ((A && B) || (C && D));
      let state, cls, text;
      if (short) { state = 'short'; cls = 'bad'; text = `Short circuit! ${A && C ? 'A and C' : 'B and D'} join + straight to −, past the motor. The switches would burn out.`; }
      else if (fwd) { state = 'fwd'; cls = 'ok'; text = 'Forwards: current flows from left to right through the motor (A, motor, D).'; }
      else if (rev) { state = 'rev'; cls = 'ok'; text = 'Reverse: current flows from right to left through the motor (B, motor, C).'; }
      else if (brake) { state = 'brake'; cls = 'mid'; text = 'Stopped: both sides of the motor are joined to the same wire, so there is no voltage across it. This brakes the motor.'; }
      else { state = 'off'; cls = 'mid'; text = 'Stopped: the circuit is not complete.'; }
      if (state !== 'brake' && state !== 'off') done.add(state);
      const sw = k => { const [x, y] = POS[k]; return `<circle class="el-dot" cx="${x}" cy="${y - 20}" r="4"/><circle class="el-dot" cx="${x}" cy="${y + 20}" r="4"/><path class="el-wire" style="stroke-width:4" d="M${x} ${y + 20}L${on[k] ? x : x - 22} ${on[k] ? y - 20 : y - 14}"/>
        <text class="el-t" x="${x < 200 ? x - 34 : x + 24}" y="${y + 5}" text-anchor="middle">${k}</text>`; };
      const bad = short ? (A && C ? 'M60 111V24H140V226H60V139' : 'M60 111V24H320V226H60V139') : '';
      const flow = fwd ? 'M60 111V24H140V125H204 M256 125H320V226H60V139' : rev ? 'M60 111V24H320V125H256 M204 125H140V226H60V139' : '';
      q(host, '[data-x=pic]').innerHTML = `<svg viewBox="0 0 420 250" role="img" aria-label="H-bridge. Closed switches: ${Object.keys(on).filter(k => on[k]).join(', ') || 'none'}. ${text}">
        <path class="el-wire" d="M60 117V24H320V50M140 24V50M140 90V160M320 90V160M140 200V226M320 200V226H60V133M140 125H204M256 125H320"/>
        ${bad ? `<path class="el-wire red" d="${bad}"/>` : ''}${flow ? flow.split(' M').map((p, i) => `<path class="el-flow" d="${i ? 'M' + p : p}"/>`).join('') : ''}
        <rect x="38" y="118" width="44" height="14" style="fill:var(--bg2)"/>${battery(60, 125)}
        <circle class="el-body" cx="230" cy="125" r="26"/><g class="${fwd ? 'el-spin' : rev ? 'el-spin rev' : ''}"><circle cx="230" cy="125" r="20" fill="none"/><path class="el-wire" d="M230 107V143M212 125H248"/><circle cx="230" cy="109" r="4" fill="#f5a623"/></g>
        <text class="el-t s" x="230" y="168" text-anchor="middle">motor</text>${'ABCD'.split('').map(sw).join('')}</svg>`;
      host.querySelectorAll('[data-k]').forEach(b => { if (b.dataset.k !== 'all') b.setAttribute('aria-pressed', on[b.dataset.k]); });
      q(host, '[data-x=out]').innerHTML = `<span class="el-verdict ${cls}">${text}</span><br>Found so far: ${['fwd', 'rev', 'short'].map(s => `${done.has(s) ? '✓' : '○'} ${{ fwd: 'forwards', rev: 'reverse', short: 'short circuit' }[s]}`).join(' · ')}`;
    }
    host.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => {
      if (b.dataset.k === 'all') Object.keys(on).forEach(k => { on[k] = false; }); else on[b.dataset.k] = !on[b.dataset.k];
      draw();
    }));
    draw();
  }

  // ── Diagrams ─────────────────────────────────────────────────────────
  const figure = (host, svg, cap) => { host.className = 'el-fig'; host.innerHTML = `<figure>${svg}<figcaption>${cap}</figcaption></figure>`; };
  const lamp = (x, y) => `<circle class="el-body" cx="${x}" cy="${y}" r="15"/><path class="el-wire" d="M${x - 10} ${y - 10}l20 20M${x + 10} ${y - 10}l-20 20"/>`;
  const FIGS = {
    'fig-circuits': h => figure(h, `<svg viewBox="0 0 520 190" role="img" aria-label="Left: two lamps in one loop, a series circuit. Right: two lamps on separate branches, a parallel circuit.">
      <path class="el-wire" d="M60 82V30H220V150H60V98"/>${battery(60, 90)}${lamp(220, 62)}${lamp(220, 118)}<text class="el-t" x="140" y="180" text-anchor="middle">Series</text>
      <path class="el-wire" d="M320 82V30H480V150H320V98M410 30V150"/>${battery(320, 90)}${lamp(410, 90)}${lamp(480, 90)}<circle class="el-dot" cx="410" cy="30" r="4"/><circle class="el-dot" cx="410" cy="150" r="4"/><text class="el-t" x="400" y="180" text-anchor="middle">Parallel</text></svg>`,
      'In series there is one path. In parallel each lamp has a path of its own.'),
    'fig-led': h => figure(h, `<svg viewBox="0 0 520 210" role="img" aria-label="An LED with a long anode leg and a short cathode leg beside the flat edge, and the LED circuit symbol">
      <path d="M110 100V66a36 36 0 0 1 72 0V100z" style="fill:#ef4444;stroke:var(--text-2);stroke-width:2"/><path d="M104 100h78v10h-78z" style="fill:#b91c1c;stroke:var(--text-2);stroke-width:2"/>
      <path class="el-wire" d="M132 110V196M164 110V168"/><text class="el-t" x="120" y="160" text-anchor="end">Anode +</text><text class="el-t s" x="120" y="178" text-anchor="end">longer leg</text>
      <text class="el-t" x="178" y="138">Cathode −</text><text class="el-t s" x="178" y="156">shorter leg, flat edge</text>
      <path class="el-wire" d="M340 80H392M428 80H480M428 60V100"/><path d="M392 60v40l36-20z" style="fill:#ef4444;stroke:var(--text-2);stroke-width:2"/><path class="el-wire" d="M412 52l12-16M424 36l-8 3M424 36l1 8M426 56l12-16M438 40l-8 3M438 40l1 8"/>
      <text class="el-t" x="340" y="68">+</text><text class="el-t" x="470" y="68">−</text><text class="el-t s" x="410" y="132" text-anchor="middle">Circuit symbol</text></svg>`,
      'Current only passes from the anode to the cathode. In the symbol, the triangle points the way the current flows.'),
    'fig-divider': h => figure(h, `<svg viewBox="0 0 520 220" role="img" aria-label="Left: a potentiometer between 5 volts and ground with its middle leg to A0. Right: an LDR from 5 volts to A0 and a 10 kilo-ohm resistor from A0 to ground.">
      <path class="el-wire" d="M120 34V78M120 142V186"/><rect class="el-body" x="109" y="78" width="22" height="64"/><path class="el-wire" d="M200 110H140M150 103l-12 7 12 7"/>
      <text class="el-t" x="120" y="24" text-anchor="middle">5 V</text><text class="el-t" x="120" y="206" text-anchor="middle">GND</text><text class="el-t" x="206" y="115">A0</text><text class="el-t s" x="100" y="106" text-anchor="end">Potentio-</text><text class="el-t s" x="100" y="122" text-anchor="end">meter</text>
      <path class="el-wire" d="M380 34V50M380 94V126M380 170V186M380 110H440"/><rect class="el-body" x="369" y="50" width="22" height="44"/><rect class="el-body" x="369" y="126" width="22" height="44"/><circle class="el-dot" cx="380" cy="110" r="4"/>
      <text class="el-t" x="380" y="24" text-anchor="middle">5 V</text><text class="el-t" x="380" y="206" text-anchor="middle">GND</text><text class="el-t" x="446" y="115">A0</text><text class="el-t s" x="358" y="76" text-anchor="end">LDR</text><text class="el-t s" x="358" y="152" text-anchor="end">10 kΩ</text></svg>`,
      'Both circuits are voltage dividers. A0 measures the voltage at the point between the two resistances.'),
  };

  const TOOLS = { ohm, led, memory, loop, signal, hbridge, ...FIGS };
  window.CodexElectronics = {
    mountAll(root) {
      root.querySelectorAll('[data-el]').forEach(h => { if (!h._el && TOOLS[h.dataset.el]) { h._el = true; TOOLS[h.dataset.el](h); } });
    }
  };
})();
