/* Computer Codex, Grade 7 Coding & Robotics: the interactive tools.
   <div data-g7="tool" data-p="which"></div>, mounted by renderLesson().
   code     block program: run, step, trace table, find the bug
   pen      pen patterns: repeat, move, turn, grow
   squares  growing square pattern (n × n)
   binary   dot cards; data-p="cards" | "code"
   bit      micro:bit simulator with its block program
   parts    robot parts explorer
   sort     sorting game
   flow     step-by-step diagram
   shelf    flow diagram that sorts books
   tubes    ball-sorting puzzle
   pass     password length and strength                                     */
(function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const q = (h, s) => h.querySelector(s), qa = (h, s) => [...h.querySelectorAll(s)];
  const calm = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shell = (h, title, lead, body) => { h.className = 'el-tool'; h.innerHTML = `<div class="el-tool-title">${title}</div><p class="el-tool-lead">${lead}</p>${body}`; };
  const later = (h, f, ms) => { clearTimeout(h._t); h._t = setTimeout(() => { if (h.isConnected) f(); }, ms); };

  /* ── Block language ─────────────────────────────────────────────────────
     Expressions: number, 'text', {v:'name'}, {a:1} (answer), [op, a, b].
     Statements: [type, ...]. Types with a body hold an array of statements. */
  const V = n => ({ v: n }), ANS = { a: 1 };
  const OPS = {
    '+': (a, b) => +a + +b, '-': (a, b) => a - b, '*': (a, b) => a * b, '/': (a, b) => a / b,
    mod: (a, b) => ((a % b) + +b) % b, floor: a => Math.floor(a), round: a => Math.round(a), join: (a, b) => '' + show(a) + show(b),
    '=': (a, b) => String(a) === String(b) || +a === +b, '>': (a, b) => +a > +b, '<': (a, b) => +a < +b,
    and: (a, b) => a && b, or: (a, b) => a || b, not: a => !a,
  };
  const show = x => typeof x === 'number' ? String(Math.round(x * 100) / 100) : String(x);
  function ev(e, S) {
    if (Array.isArray(e)) {
      if (e[0] === 'item') { const L = S.lists[e[2]] || [], i = ev(e[1], S); return L[i - 1] === undefined ? '' : L[i - 1]; }
      if (e[0] === 'len') return (S.lists[e[1]] || []).length;
      if (e[0] === 'rand') { const a = ev(e[1], S), b = ev(e[2], S); return a + Math.floor(Math.random() * (b - a + 1)); }
      return OPS[e[0]](...e.slice(1).map(x => ev(x, S)));
    }
    if (e && e.v !== undefined) return S.vars[e.v];
    if (e && e.a) return S.answer;
    return e;
  }
  const SYM = { '*': '×', '/': '÷', '-': '−' };
  function ex(e) {
    if (Array.isArray(e)) {
      const [o, a, b] = e;
      if (o === 'item') return `<i class="g7-x list">item ${ex(a)} of ${esc(b)}</i>`;
      if (o === 'len') return `<i class="g7-x list">length of ${esc(a)}</i>`;
      if (o === 'rand') return `<i class="g7-x op">pick random ${ex(a)} to ${ex(b)}</i>`;
      if (o === 'join') return `<i class="g7-x op">join ${ex(a)} ${ex(b)}</i>`;
      if (o === 'not' || o === 'floor' || o === 'round') return `<i class="g7-x op">${o}${o === 'not' ? '' : ' of'} ${ex(a)}</i>`;
      return `<i class="g7-x op">${ex(a)} ${SYM[o] || esc(o)} ${ex(b)}</i>`;
    }
    if (e && e.v !== undefined) return `<i class="g7-x var">${esc(e.v)}</i>`;
    if (e && e.a) return '<i class="g7-x sense">answer</i>';
    if (e && e.t !== undefined) return `<i class="g7-x bit">${esc(e.t)}</i>`;
    return `<i class="g7-x lit">${esc(e)}</i>`;
  }
  // [css class, html] of a one-line block
  function line(s) {
    const [t, a, b] = s;
    switch (t) {
      case 'hat': return ['event', `when ${a}`];
      case 'set': return ['var', `set <b>${esc(a)}</b> to ${ex(b)}`];
      case 'change': return ['var', `change <b>${esc(a)}</b> by ${ex(b)}`];
      case 'ask': return ['sense', `ask ${ex(a)} and wait`];
      case 'say': return ['look', `say ${ex(a)}`];
      case 'add': return ['list', `add ${ex(a)} to <b>${esc(b)}</b>`];
      case 'clear': return ['list', `delete all of <b>${esc(a)}</b>`];
      case 'repeat': return ['ctrl', `repeat ${ex(a)}`];
      case 'forever': return ['ctrl', 'forever'];
      case 'if': return ['ctrl', `if ${ex(a)} then`];
      case 'raw': return [a, b];
    }
    return ['ctrl', esc(t)];
  }
  function blocks(P, path) {
    path = path || '';
    return P.map((s, i) => {
      const id = path + i, [cls, html] = line(s);
      const body = s[0] === 'repeat' || s[0] === 'if' ? s[2] : s[0] === 'forever' ? s[1] : s[0] === 'raw' ? s[3] : null;
      let h = `<div class="g7-b ${cls}" data-id="${id}">${html}</div>`;
      if (body) h = `<div class="g7-c ${cls}">${h}<div class="g7-in">${blocks(body, id + '.')}</div>${s[3] && s[0] === 'if' ? `<div class="g7-b ctrl g7-else">else</div><div class="g7-in">${blocks(s[3], id + 'e.')}</div>` : ''}<div class="g7-foot"></div></div>`;
      return h;
    }).join('');
  }
  const LIMIT = 400;
  function* exec(P, S, path) {
    for (let i = 0; i < P.length; i++) {
      const s = P[i], id = path + i, [t, a, b] = s;
      if (++S.n > LIMIT) { S.stop = true; return; }
      if (t === 'set') { S.vars[a] = ev(b, S); yield { id }; }
      else if (t === 'change') { S.vars[a] = +S.vars[a] + +ev(b, S); yield { id }; }
      else if (t === 'ask') { const x = S.inputs.shift(); S.answer = x === undefined ? 0 : x; yield { id, note: `answer = ${show(S.answer)}` }; }
      else if (t === 'say') { const o = show(ev(a, S)); S.out.push(o); yield { id, out: o }; }
      else if (t === 'add') { S.lists[b] = (S.lists[b] || []).concat([ev(a, S)]); yield { id, note: `${b} = ${S.lists[b].map(show).join(', ')}` }; }
      else if (t === 'clear') { S.lists[a] = []; yield { id }; }
      else if (t === 'if') { const c = !!ev(a, S); yield { id, note: `test: ${c ? 'true' : 'false'}` }; if (c) yield* exec(b, S, id + '.'); else if (s[3]) yield* exec(s[3], S, id + 'e.'); }
      else if (t === 'repeat') { const n = Math.round(ev(a, S)); for (let k = 1; k <= n; k++) { yield { id, note: `loop ${k} of ${n}` }; yield* exec(b, S, id + '.'); if (S.stop) return; } }
      else if (t === 'hat') yield { id };
      if (S.stop) return;
    }
  }

  const START = ['hat', 'green flag clicked'];
  const PROG = {
    apples: {
      title: 'Share the apples', lead: 'Change the numbers, predict what the program will say, then press Run.',
      ask: [['Apples in the box', 23], ['Learners in the class', 5]],
      code: [START, ['ask', 'How many apples?'], ['set', 'apples', ANS], ['ask', 'How many learners?'], ['set', 'learners', ANS],
        ['set', 'each', ['floor', ['/', V('apples'), V('learners')]]], ['set', 'left', ['mod', V('apples'), V('learners')]],
        ['say', ['join', 'Apples for each learner: ', V('each')]], ['say', ['join', 'Apples left over: ', V('left')]]],
    },
    assign: {
      title: 'What is in the variable?', lead: 'Step through this program one block at a time. Watch the box called number.',
      code: [START, ['set', 'number', 10], ['set', 'number', 5], ['say', V('number')], ['change', 'number', 3], ['say', V('number')]],
    },
    oddeven: {
      title: 'Odd or even?', lead: 'Try 7, then 12, then 0. Which path does the program follow each time?', ask: [['Your number', 7]],
      code: [START, ['ask', 'Enter a number'], ['set', 'number', ANS], ['if', ['=', ['mod', V('number'), 2], 0], [['say', ['join', V('number'), ' is even']]], [['say', ['join', V('number'), ' is odd']]]]],
    },
    ride: {
      title: 'May I go on the ride?', lead: 'You must be at least 130 cm tall AND have a ticket. Test all four cases.', ask: [['Height in cm', 142], ['Ticket (yes or no)', 'yes']],
      code: [START, ['ask', 'How tall are you?'], ['set', 'height', ANS], ['ask', 'Do you have a ticket?'], ['set', 'ticket', ANS],
        ['if', ['and', ['>', V('height'), 129], ['=', V('ticket'), 'yes']], [['say', 'Enjoy the ride!']], [['say', 'Sorry, not today.']]]],
    },
    table: {
      title: 'Times table machine', lead: 'Choose a number and how many multiples you want. The loop does the repeating.', ask: [['Number', 12], ['How many multiples', 5]],
      code: [START, ['ask', 'Which number?'], ['set', 'number', ANS], ['ask', 'How many multiples?'], ['set', 'many', ANS], ['set', 'count', 1],
        ['repeat', V('many'), [['say', ['*', V('number'), V('count')]], ['change', 'count', 1]]]],
    },
    bugCount: {
      title: 'Find the bug: count to 5', lead: 'This program must say 1, 2, 3, 4, 5. Step through it and read the trace table. Then choose a fix.', want: '1, 2, 3, 4, 5',
      code: [START, ['set', 'number', 0], ['repeat', 5, [['say', V('number')], ['change', 'number', 1]]]],
      fixes: [
        ['Repeat 6 times instead of 5', c => c[2][1] = 6, 'Now it says one more number, but it still starts at 0.'],
        ['Set number to 1 at the start', c => c[1][2] = 1, 'The first number said is now 1, and the loop adds 1 each time.'],
        ['Swap the two blocks inside the loop', c => c[2][2].reverse(), 'Now 1 is added before the program speaks, so it starts with 1. This also works! A bug can have more than one correct fix.'],
        ['Change number by 2', c => c[2][2][1][2] = 2, 'Now it skips numbers.'],
      ],
    },
    bugTable: {
      title: 'Find the bug: multiples of 12', lead: 'It should say 12, 24, 36, 48. Something is missing. Step through it and watch count.', want: '12, 24, 36, 48',
      code: [START, ['set', 'number', 12], ['set', 'count', 1], ['repeat', 4, [['set', 'multiple', ['*', V('number'), V('count')]], ['say', V('multiple')]]]],
      fixes: [
        ['Set count to 0 at the start', c => c[2][2] = 0, '12 × 0 is 0, so now it says 0 every time.'],
        ['Add: change count by 1, as the last block in the loop', c => c[3][2].push(['change', 'count', 1]), 'Now count goes 1, 2, 3, 4, so the multiples grow.'],
        ['Add: change number by 1, as the last block in the loop', c => c[3][2].push(['change', 'number', 1]), 'Now it counts 12, 13, 14, 15. The wrong variable is changing.'],
      ],
    },
    bugOdd: {
      title: 'Find the bug: odd or even', lead: 'Someone wrote this test for even numbers. Try 7 and 8. When is the answer wrong?', ask: [['Your number', 8]], want: null, check: (o, inp) => o === `${inp[0]} is ${+inp[0] % 2 ? 'odd' : 'even'}`,
      code: [START, ['ask', 'Enter a number'], ['set', 'number', ANS], ['if', ['=', ['/', V('number'), 2], 0], [['say', ['join', V('number'), ' is even']]], [['say', ['join', V('number'), ' is odd']]]]],
      fixes: [
        ['Change ÷ to mod', c => c[3][1][1][0] = 'mod', 'mod gives the remainder. An even number leaves no remainder when you divide by 2.'],
        ['Change the 0 to a 1', c => c[3][1][2] = 1, 'Now only the number 2 is called even, because 2 ÷ 2 = 1.'],
        ['Swap the words odd and even', c => { const t = c[3][2]; c[3][2] = c[3][3]; c[3][3] = t; }, 'Now nearly every number is called even.'],
      ],
    },
    shop: {
      title: 'Hockey shopping list', lead: 'The program stores four prices in one list, then uses a loop to add them up and add 15% VAT.', ask: [['Hockey outfit (R)', 450], ['Hockey stick (R)', 380], ['Hockey ball (R)', 70], ['Hockey shoes (R)', 600]],
      code: [START, ['clear', 'prices'], ['repeat', 4, [['ask', 'Enter a price'], ['add', ANS, 'prices']]], ['set', 'total', 0], ['set', 'counter', 1],
        ['repeat', ['len', 'prices'], [['change', 'total', ['item', V('counter'), 'prices']], ['change', 'counter', 1]]],
        ['set', 'VAT', ['*', V('total'), 0.15]], ['say', ['join', 'Total with VAT: R', ['+', V('total'), V('VAT')]]]],
    },
    animals: {
      title: 'Random animal', lead: 'Run it a few times. Then find the block that picks the item.', lists: { animals: ['kudu', 'ant', 'giraffe', 'elephant', 'shark'] },
      code: [START, ['set', 'pick', ['rand', 1, ['len', 'animals']]], ['say', ['item', V('pick'), 'animals']]],
    },
    judgesA: {
      title: 'Program 1: with a loop', lead: 'Five judges give a score out of 10.', ask: [['Judge 1', 7], ['Judge 2', 8], ['Judge 3', 6], ['Judge 4', 9], ['Judge 5', 7]],
      code: [START, ['set', 'sum', 0], ['repeat', 5, [['ask', 'Enter a score'], ['change', 'sum', ANS]]], ['say', ['join', 'Average: ', ['/', V('sum'), 5]]]],
    },
    judgesB: {
      title: 'Program 2: without a loop', lead: 'The same job, with every step written out.', ask: [['Judge 1', 7], ['Judge 2', 8], ['Judge 3', 6], ['Judge 4', 9], ['Judge 5', 7]],
      code: [START, ['set', 'sum', 0], ['ask', 'Enter a score'], ['change', 'sum', ANS], ['ask', 'Enter a score'], ['change', 'sum', ANS], ['ask', 'Enter a score'], ['change', 'sum', ANS], ['ask', 'Enter a score'], ['change', 'sum', ANS], ['ask', 'Enter a score'], ['change', 'sum', ANS], ['say', ['join', 'Average: ', ['/', V('sum'), 5]]]],
    },
    binary: {
      title: 'Binary to decimal', lead: 'Type three binary digits. The program adds 4, 2 and 1 only where there is a 1.', ask: [['First digit (4s)', 1], ['Second digit (2s)', 0], ['Third digit (1s)', 1]],
      code: [START, ['set', 'decimal', 0], ['ask', 'First digit'], ['if', ['=', ANS, 1], [['change', 'decimal', 4]]], ['ask', 'Second digit'], ['if', ['=', ANS, 1], [['change', 'decimal', 2]]], ['ask', 'Third digit'], ['if', ['=', ANS, 1], [['change', 'decimal', 1]]], ['say', ['join', 'Decimal number: ', V('decimal')]]],
    },
    area: {
      title: 'Area of a rectangle', lead: 'Two inputs, one calculation, one output.', ask: [['Length in cm', 8], ['Width in cm', 5]],
      code: [START, ['ask', 'Length?'], ['set', 'length', ANS], ['ask', 'Width?'], ['set', 'width', ANS], ['set', 'area', ['*', V('length'), V('width')]], ['say', ['join', V('area'), ' square centimetres']]],
    },
  };
  const names = P => { const n = []; (function walk(L) { L.forEach(s => { if ((s[0] === 'set' || s[0] === 'change') && !n.includes(s[1])) n.push(s[1]); s.forEach(x => { if (Array.isArray(x) && Array.isArray(x[0])) walk(x); }); }); })(P); return n; };

  function code(h) {
    const D = PROG[h.dataset.p]; let prog, S, it, rows, playing = false;
    const copy = () => JSON.parse(JSON.stringify(D.code));
    shell(h, D.title, D.lead, `
      ${D.ask ? `<div class="g7-asks">${D.ask.map(([l, v], i) => `<label>${esc(l)}<input type="${typeof v === 'number' ? 'number' : 'text'}" value="${esc(v)}" data-i="${i}" autocomplete="off"></label>`).join('')}</div>` : ''}
      <div class="g7-two"><div class="g7-code" role="group" aria-label="Block program"></div>
      <div class="g7-side"><div class="g7-h">What the program says</div><div class="g7-out" aria-live="polite"></div>
        <div class="g7-h">Trace table</div><div class="g7-trace el-scroll" tabindex="0"></div></div></div>
      <div class="el-btns"><button type="button" class="el-btn" data-b="run">Run</button><button type="button" class="el-btn" data-b="step">Step</button><button type="button" class="el-btn" data-b="reset">Reset</button></div>
      ${D.fixes ? `<div class="g7-h">Choose a fix and test it</div><div class="el-btns g7-fixes">${D.fixes.map((f, i) => `<button type="button" class="el-btn" data-f="${i}">${esc(f[0])}</button>`).join('')}</div>` : ''}
      <div class="el-out" data-x="fb" aria-live="polite"></div>`);
    prog = copy();
    const vars = () => names(prog);
    const inputs = () => qa(h, '.g7-asks input').map(x => x.type === 'number' ? (x.value === '' ? 0 : +x.value) : x.value.trim().toLowerCase());
    function fresh() {
      clearTimeout(h._t); playing = false; q(h, '[data-b=run]').textContent = 'Run';
      S = { vars: {}, lists: JSON.parse(JSON.stringify(D.lists || {})), out: [], inputs: inputs(), answer: '', n: 0 }; S.first = S.inputs.slice();
      vars().forEach(v => S.vars[v] = 0); it = exec(prog, S, ''); rows = []; paint();
    }
    function paint(cur) {
      const c = q(h, '.g7-code'); if (cur === undefined) c.innerHTML = blocks(prog);
      qa(c, '.now').forEach(x => x.classList.remove('now')); if (cur) { const b = c.querySelector(`[data-id="${cur}"]`); if (b) b.classList.add('now'); }
      q(h, '.g7-out').innerHTML = S.out.length ? S.out.map(o => `<div>${esc(o)}</div>`).join('') : '<span>Nothing yet</span>';
      const vs = vars();
      q(h, '.g7-trace').innerHTML = `<table class="ext-table"><tr><th>Step</th>${vs.map(v => `<th>${esc(v)}</th>`).join('')}<th>What happens</th></tr>${rows.slice(-60).map((r, i, a) => `<tr${i === a.length - 1 ? ' class="now"' : ''}><td>${r.n}</td>${r.v.map((x, k) => `<td${r.ch[k] ? ' class="ch"' : ''}>${esc(show(x))}</td>`).join('')}<td>${esc(r.t)}</td></tr>`).join('') || `<tr><td colspan="${vs.length + 2}">Press Step or Run.</td></tr>`}</table>`;
      const tr = q(h, '.g7-trace'); tr.scrollTop = tr.scrollHeight;
    }
    function step() {
      const before = vars().map(v => S.vars[v]), r = it.next();
      if (r.done) { finish(); return false; }
      if (r.value.id === '0' && prog[0][0] === 'hat') return step();
      const now = vars().map(v => S.vars[v]);
      rows.push({ n: rows.length + 1, v: now, ch: now.map((x, i) => x !== before[i]), t: r.value.out !== undefined ? `says ${r.value.out}` : r.value.note || '' });
      paint(r.value.id); return true;
    }
    function finish() {
      playing = false; q(h, '[data-b=run]').textContent = 'Run again'; qa(h, '.now').forEach(x => x.classList.remove('now'));
      const fb = q(h, '[data-x=fb]'); let m = S.stop ? 'The program was stopped, because the loop ran too many times.' : 'Finished.';
      if (D.fixes) { const got = S.out.join(', '), ok = D.check ? D.check(S.out[0], S.first) : got === D.want; m = `<span class="el-verdict ${ok ? 'ok' : 'bad'}">${ok ? (D.check ? 'Correct for this number' : 'It works') : `It says ${esc(got)}${D.want ? `, but it should say ${esc(D.want)}` : ', and that is wrong'}`}</span>${h._why ? `<p style="margin:10px 0 0">${esc(h._why)}</p>` : ''}`; }
      fb.innerHTML = m;
    }
    q(h, '[data-b=run]').addEventListener('click', e => {
      if (playing) { playing = false; clearTimeout(h._t); e.target.textContent = 'Continue'; return; }
      if (e.target.textContent !== 'Continue') { fresh(); q(h, '[data-x=fb]').innerHTML = ''; }
      playing = true; e.target.textContent = 'Pause';
      const go = () => { if (!playing) return; if (step()) later(h, go, calm() ? 60 : 420); }; go();
    });
    q(h, '[data-b=step]').addEventListener('click', () => { if (q(h, '[data-b=run]').textContent === 'Run again') { fresh(); q(h, '[data-x=fb]').innerHTML = ''; } playing = false; clearTimeout(h._t); if (step()) q(h, '[data-b=run]').textContent = 'Continue'; });
    q(h, '[data-b=reset]').addEventListener('click', () => { prog = copy(); h._why = ''; qa(h, '[data-f]').forEach(b => b.setAttribute('aria-pressed', 'false')); q(h, '[data-x=fb]').innerHTML = ''; fresh(); });
    qa(h, '.g7-asks input').forEach(i => i.addEventListener('input', () => { q(h, '[data-x=fb]').innerHTML = ''; fresh(); }));
    qa(h, '[data-f]').forEach(b => b.addEventListener('click', () => { const f = D.fixes[+b.dataset.f]; prog = copy(); f[1](prog); h._why = f[2]; qa(h, '[data-f]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); fresh(); while (step()) { /* run to the end */ } }));
    fresh();
  }

  /* ── Pen patterns ─────────────────────────────────────────────────────── */
  function pen(h) {
    const PRE = [['Square', 4, 90, 80, 0], ['Hexagon', 6, 60, 60, 0], ['Star', 5, 144, 130, 0], ['Square spiral', 50, 90, 4, 4], ['Triangle spiral', 50, 120, 4, 5], ['Twisted spiral', 60, 91, 4, 3]];
    let n = 4, a = 60, s = 70, g = 0, shown = 1e9;
    shell(h, 'Pen patterns', 'Can you close the shape? Choose a number of sides, then find the turn angle that brings the pen back to the start.', `
      <div class="g7-two"><canvas width="520" height="400" role="img" aria-label="The pattern drawn by the program"></canvas><div class="g7-code"></div></div>
      <div class="el-controls">${[['n', 'Repeat', 3, 60], ['a', 'Turn (degrees)', 10, 170], ['s', 'First move (steps)', 4, 140], ['g', 'Grow each time', 0, 8]].map(([k, l, lo, hi]) => `<label>${l}: <output data-o="${k}"></output><input type="range" data-k="${k}" min="${lo}" max="${hi}"></label>`).join('')}</div>
      <div class="el-btns"><button type="button" class="el-btn" data-b="draw">Draw it slowly</button>${PRE.map((p, i) => `<button type="button" class="el-btn" data-e="${i}">${p[0]}</button>`).join('')}</div><div class="el-out" aria-live="polite"></div>`);
    const cv = q(h, 'canvas'), c = cv.getContext('2d'), get = k => ({ n, a, s, g })[k];
    function draw() {
      const P = [[0, 0]]; let x = 0, y = 0, d = 0, m = s; for (let i = 0; i < n; i++) { x += Math.cos(d) * m; y += Math.sin(d) * m; P.push([x, y]); d += a * Math.PI / 180; m += g; }
      const X = P.map(p => p[0]), Y = P.map(p => p[1]), w = Math.max(...X) - Math.min(...X) || 1, hh = Math.max(...Y) - Math.min(...Y) || 1, k = Math.min(1.6, 470 / w, 350 / hh), ox = 260 - k * (Math.max(...X) + Math.min(...X)) / 2, oy = 200 - k * (Math.max(...Y) + Math.min(...Y)) / 2;
      c.fillStyle = '#fbfaf5'; c.fillRect(0, 0, 520, 400); c.lineWidth = 3; c.lineCap = 'round';
      const COL = ['#c2410c', '#1d4ed8', '#15803d', '#a21caf', '#b45309', '#0e7490'], L = Math.min(n, shown);
      for (let i = 0; i < L; i++) { c.strokeStyle = COL[i % 6]; c.beginPath(); c.moveTo(ox + k * P[i][0], oy + k * P[i][1]); c.lineTo(ox + k * P[i + 1][0], oy + k * P[i + 1][1]); c.stroke(); }
      const e = P[L], dir = L * a * Math.PI / 180; c.save(); c.translate(ox + k * e[0], oy + k * e[1]); c.rotate(dir); c.fillStyle = '#111827'; c.beginPath(); c.moveTo(13, 0); c.lineTo(-7, 8); c.lineTo(-3, 0); c.lineTo(-7, -8); c.closePath(); c.fill(); c.restore();
      q(h, '.g7-code').innerHTML = blocks([START, ['raw', 'pen', 'erase all'], ['raw', 'pen', 'pen down'], ['set', 'steps', s], ['repeat', n, [['raw', 'move', `move ${ex(V('steps'))} steps`], ['raw', 'move', `turn right ${ex(a)} degrees`]].concat(g ? [['change', 'steps', g]] : [])]]);
      qa(h, '[data-k]').forEach(i => { i.value = get(i.dataset.k); }); qa(h, '[data-o]').forEach(o => o.textContent = get(o.dataset.o));
      const tot = n * a, shut = !g && Math.hypot(P[n][0], P[n][1]) < 1.5;
      q(h, '.el-out').innerHTML = g ? `Each line is ${g} steps longer than the one before, so the pattern grows outwards.` : `<div class="el-sum">${n} turns × ${a}° = ${tot}°</div><span class="el-verdict ${shut ? 'ok' : 'mid'}">${shut ? (tot === 360 ? 'Closed: the turns add up to exactly 360°' : `Closed: the pen turned round ${tot / 360} times`) : 'The pen is not back at the start'}</span>`;
    }
    qa(h, '[data-k]').forEach(i => i.addEventListener('input', () => { const v = +i.value, k = i.dataset.k; if (k === 'n') n = v; if (k === 'a') a = v; if (k === 's') s = v; if (k === 'g') g = v; shown = 1e9; draw(); }));
    qa(h, '[data-e]').forEach(b => b.addEventListener('click', () => { [, n, a, s, g] = PRE[+b.dataset.e]; shown = 1e9; draw(); }));
    q(h, '[data-b=draw]').addEventListener('click', () => { shown = 0; const go = () => { shown++; draw(); if (shown < n) later(h, go, calm() ? 40 : Math.max(60, 900 / n * 1.6)); }; go(); });
    draw();
  }

  function squares(h) {
    shell(h, 'A pattern that grows', 'Look at the first few figures. Predict the number of tiles, then move the slider to check.', `<div class="g7-tiles" role="img"></div><div class="el-controls"><label>Figure number (n): <output></output><input type="range" min="1" max="20" value="3"></label></div><div class="el-out" aria-live="polite"></div>`);
    const i = q(h, 'input'), up = () => { const n = +i.value, s = Math.min(34, 260 / n); q(h, 'output').textContent = n; const t = q(h, '.g7-tiles'); t.setAttribute('aria-label', `${n} rows of ${n} tiles`); t.style.gridTemplateColumns = `repeat(${n}, ${s}px)`; t.innerHTML = Array.from({ length: n * n }, (_, k) => `<i style="height:${s}px" class="${Math.floor(k / n) === n - 1 || k % n === n - 1 ? 'new' : ''}"></i>`).join(''); q(h, '.el-out').innerHTML = `<div class="el-sum">${n} × ${n} = ${n * n} tiles</div>${n > 1 ? `The bright edge shows the ${2 * n - 1} tiles that were added to figure ${n - 1}.` : 'The pattern starts with one tile.'}`; };
    i.addEventListener('input', up); up();
  }

  /* ── Binary cards ─────────────────────────────────────────────────────── */
  function binary(h) {
    if (h.dataset.p === 'code') return secret(h);
    const W = [32, 16, 8, 4, 2, 1]; let on = [0, 0, 1, 0, 0, 1], goal = 0, score = 0;
    shell(h, 'Binary cards', 'Each card has twice as many dots as the card on its right. Turn a card face up for 1, or face down for 0.', `<div class="g7-cards"></div><div class="el-out" aria-live="polite"></div><div class="el-btns"><button type="button" class="el-btn" data-b="new">Give me a number to make</button><button type="button" class="el-btn" data-b="zero">Turn all down</button></div><div data-x="goal" class="el-out" aria-live="polite" hidden></div>`);
    const dots = n => `<svg viewBox="0 0 60 60" aria-hidden="true">${Array.from({ length: n }, (_, k) => { const c = n === 2 ? 1 : Math.ceil(Math.sqrt(n)), r = Math.ceil(n / c), u = 52 / Math.max(c, r, 2); return `<circle cx="${30 + (k % c - (c - 1) / 2) * u}" cy="${30 + (Math.floor(k / c) - (r - 1) / 2) * u}" r="${Math.min(6, u * 0.34)}"/>`; }).join('')}</svg>`;
    function draw() {
      const n = W.reduce((s, w, i) => s + on[i] * w, 0);
      q(h, '.g7-cards').innerHTML = W.map((w, i) => `<button type="button" class="g7-card${on[i] ? ' up' : ''}" data-i="${i}" aria-pressed="${!!on[i]}" aria-label="Card ${w}, ${on[i] ? 'face up' : 'face down'}"><span>${w}</span><div>${on[i] ? dots(w) : ''}</div><b>${on[i]}</b></button>`).join('');
      q(h, '.el-out').innerHTML = `<div class="el-sum">${on.join('')} in binary = ${W.filter((w, i) => on[i]).join(' + ') || '0'}${W.filter((w, i) => on[i]).length > 1 ? ` = ${n}` : ''}</div>`;
      if (goal && n === goal) { score++; q(h, '[data-x=goal]').innerHTML = `<span class="el-verdict ok">Yes, ${goal} is ${on.join('')}</span> Numbers made: ${score}`; goal = 0; }
      qa(h, '.g7-card').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.i; on[i] = 1 - on[i]; draw(); q(h, `[data-i="${i}"]`).focus(); }));
    }
    q(h, '[data-b=new]').addEventListener('click', () => { goal = 3 + Math.floor(Math.random() * 60); on = [0, 0, 0, 0, 0, 0]; const g = q(h, '[data-x=goal]'); g.hidden = false; g.innerHTML = `Make <b>${goal}</b>. Start with the biggest card that fits.`; draw(); });
    q(h, '[data-b=zero]').addEventListener('click', () => { on = [0, 0, 0, 0, 0, 0]; draw(); });
    draw();
  }
  function secret(h) {
    const WORDS = ['ROBOT', 'BINARY', 'LOOP', 'CODE', 'SENSOR', 'ROUTER']; let w = 0;
    shell(h, 'Crack the secret code', 'Dark squares are 1 and light squares are 0. Add the values, then find the letter: 1 = A, 2 = B, 3 = C, up to 26 = Z.', `<div class="g7-secret"></div><div class="el-btns"><button type="button" class="el-btn" data-b="check">Check</button><button type="button" class="el-btn" data-b="next">Next word</button></div><div class="el-out" aria-live="polite"></div>`);
    function draw() {
      q(h, '.g7-secret').innerHTML = `<table><tr>${[16, 8, 4, 2, 1].map(x => `<th>${x}</th>`).join('')}<th>Letter</th></tr>${[...WORDS[w]].map((c, i) => { const n = c.charCodeAt(0) - 64; return `<tr>${[16, 8, 4, 2, 1].map(x => `<td class="${n & x ? 'one' : ''}">${n & x ? 1 : 0}</td>`).join('')}<td><input maxlength="1" aria-label="Letter ${i + 1}" autocomplete="off" autocapitalize="characters"></td></tr>`; }).join('')}</table>`;
      q(h, '.el-out').innerHTML = '';
    }
    q(h, '[data-b=check]').addEventListener('click', () => { const I = qa(h, 'input'); let ok = 0; I.forEach((x, i) => { const r = x.value.toUpperCase() === WORDS[w][i]; ok += r; x.classList.toggle('ok', r); x.classList.toggle('bad', !r && !!x.value); }); q(h, '.el-out').innerHTML = ok === I.length ? `<span class="el-verdict ok">The word is ${WORDS[w]}</span>` : `${ok} of ${I.length} letters are correct.`; });
    q(h, '[data-b=next]').addEventListener('click', () => { w = (w + 1) % WORDS.length; draw(); }); draw();
  }

  /* ── micro:bit simulator ──────────────────────────────────────────────── */
  const ICON = {
    heart: '0101011111111110111000100', happy: '0000001010000001000101110', sad: '0000001010000000111010001', yes: '0000000001000101010001000', no: '1000101010001000101010001',
    rock: '0000001110011100111000000', paper: '1111110001100011000111111', scissors: '1100111010001001101011001', drop: '0010000100011100111001110', leaf: '0111011110111001100010000',
    1: '0000000000001000000000000', 2: '0000001000000000001000000', 3: '1000000000001000000000001', 4: '1000100000000000000010001', 5: '1000100000001000000010001', 6: '1000100000100010000010001', blank: '0'.repeat(25),
    n0: '0110010010100101001001100', n1: '0010001100001000010001110', n2: '1110000010011001000011110', n3: '1111000010001001001001100', n4: '0011001010100101111100010', n5: '1111110000111100000111110', n6: '0001000100011101000101110', n7: '1111100010001000100010000', n8: '0111010001011101000101110', n9: '0111010001011100010001000',
  };
  const T = x => ({ t: x });
  const raw = (c, s, b) => b ? ['raw', c, s, b] : ['raw', c, s];
  const on = x => ['hat', x];
  const BIT = {
    dice: {
      title: 'Talking dice', lead: 'This dice also beeps, so a learner who cannot see the screen can use it. Press Shake.', btn: ['shake'],
      code: [raw('event', 'on shake', [['set', 'roll', ['rand', 1, 6]], raw('basic', `show dots ${ex(V('roll'))}`), ['repeat', V('roll'), [raw('music', 'play tone for 1/4 beat')]]])],
      go(k, B) { const r = 1 + Math.floor(Math.random() * 6); B.icon(r); B.say(`The dice shows ${r}. It beeps ${r} ${r === 1 ? 'time' : 'times'}.`); B.beeps(r); },
    },
    rps: {
      title: 'Rock, paper, scissors', lead: 'Play against the micro:bit. Choose your move, then press Shake.', btn: ['shake'], pick: ['rock', 'paper', 'scissors'],
      code: [raw('event', 'on shake', [['set', 'tool', ['rand', 0, 2]], ['if', ['=', V('tool'), 0], [raw('basic', 'show icon rock')], [['if', ['=', V('tool'), 1], [raw('basic', 'show icon paper')], [raw('basic', 'show icon scissors')]]]]])],
      go(k, B) { const M = ['rock', 'paper', 'scissors'], r = Math.floor(Math.random() * 3), me = M.indexOf(B.picked), d = (me - r + 3) % 3; B.icon(M[r]); if (d === 1) B.S.you = (B.S.you || 0) + 1; if (d === 2) B.S.bit = (B.S.bit || 0) + 1; B.say(`tool = ${r}, so it shows ${M[r]}. ${d === 0 ? 'A draw.' : d === 1 ? 'You win this one.' : 'The micro:bit wins this one.'} You ${B.S.you || 0}, micro:bit ${B.S.bit || 0}.`); },
    },
    score: {
      title: 'Score keeper', lead: 'Press A when Team A scores and B when Team B scores. Press A + B to see who is winning.', btn: ['A', 'B', 'A + B'],
      code: [raw('event', 'on start', [['set', 'teamA', 0], ['set', 'teamB', 0]]), raw('event', 'on button A pressed', [['change', 'teamA', 1], raw('basic', `show number ${ex(V('teamA'))}`)]), raw('event', 'on button B pressed', [['change', 'teamB', 1], raw('basic', `show number ${ex(V('teamB'))}`)]), raw('event', 'on button A + B pressed', [['if', ['>', V('teamA'), V('teamB')], [raw('basic', 'show string A wins')], [raw('basic', 'show string B wins')]]])],
      go(k, B) { const S = B.S; S.a = S.a || 0; S.b = S.b || 0; if (k === 'A') { S.a++; B.num(S.a); } else if (k === 'B') { S.b++; B.num(S.b); } else B.icon(S.a > S.b ? 'yes' : 'happy'); B.say(k === 'A + B' ? (S.a === S.b ? 'It is a draw, but this program says "B wins". That is a bug! How would you add a test for a draw?' : `It scrolls "${S.a > S.b ? 'A' : 'B'} wins".`) : `teamA = ${S.a}, teamB = ${S.b}`); },
    },
    plant: {
      title: 'Soil moisture sensor', lead: 'Two nails in the soil act as the sensor. Wet soil conducts better, so the reading goes up. Move the slider to dry the soil out.', slide: ['Water in the soil', 0, 1023, 700],
      code: [['forever', [['set', 'moisture', T('analog read pin P0')], ['if', ['<', V('moisture'), 400], [raw('pins', 'digital write pin P1 to 1'), raw('basic', 'show icon sad')], [raw('pins', 'digital write pin P1 to 0'), raw('basic', 'show icon happy')]], raw('basic', 'pause 2000 ms')]]],
      live(v, B) { const dry = v < 400; B.icon(dry ? 'sad' : 'happy'); B.extra(plantSvg(v, dry)); B.say(`moisture = ${v}. ${dry ? 'This is less than 400, so the test is true: the LED goes on.' : 'This is not less than 400, so the test is false: the LED stays off.'}`); },
    },
    gate: {
      title: 'Automatic boom gate', lead: 'The PIR sensor sees movement. The servo lifts the boom. Send a car.', btn: ['Send a car'],
      code: [raw('event', 'on start', [raw('pins', 'servo write pin P0 to 0')]), ['forever', [['if', ['=', T('digital read pin P1'), 1], [raw('pins', 'servo write pin P0 to 90'), raw('music', 'play tone Middle C'), raw('basic', 'pause 3000 ms'), raw('pins', 'servo write pin P0 to 0')]]]]],
      init(B) { B.icon('blank'); B.extra(gateSvg(0, -60)); B.say('P1 = 0: nothing is moving, so the gate stays down.'); },
      go(k, B) { let f = 0; const go = () => { f += calm() ? 12 : 2; const up = f < 25 ? 0 : f < 45 ? (f - 25) * 4.5 : f < 125 ? 90 : Math.max(0, 90 - (f - 125) * 4.5), x = f < 35 ? -60 + f * 3 : f < 45 ? 45 : 45 + (f - 45) * 3; B.extra(gateSvg(up, x)); B.say(f < 25 ? 'P1 = 0: nothing in front of the sensor yet.' : f < 125 ? 'P1 = 1: movement! The servo turns to 90° and the program waits.' : 'The wait is over: the servo turns back to 0°.'); B.icon(f >= 25 && f < 125 ? 'yes' : 'blank'); if (f < 150) later(B.h, go, 40); }; go(); },
    },
    radio: {
      title: 'Two micro:bits talk by radio', lead: 'Press a button on the sender. Then change the receiver to another group and try again.', btn: ['A', 'B'], pick: ['group 1', 'group 2'], pickLabel: 'Receiver is on',
      code: [raw('event', 'on start (both micro:bits)', [raw('radio', `radio set group ${ex(1)}`)]), raw('event', 'on button A pressed (sender)', [raw('radio', `radio send number ${ex(1)}`)]), raw('event', 'on button B pressed (sender)', [raw('radio', `radio send number ${ex(2)}`)]), raw('radio', `on radio received ${ex(V('receivedNumber'))} (receiver)`, [['if', ['=', V('receivedNumber'), 1], [raw('basic', 'show icon happy')], [raw('basic', 'show icon heart')]]])],
      init(B) { B.icon('blank'); B.extra(radioSvg(0, 'blank')); B.say('Both micro:bits must be in the same group.'); },
      go(k, B) { const same = B.picked === 'group 1', n = k === 'A' ? 1 : 2; B.icon('n' + n); let f = 0; const go = () => { f++; B.extra(radioSvg(f, f > 8 && same ? (n === 1 ? 'happy' : 'heart') : 'blank')); if (f < 10) later(B.h, go, calm() ? 10 : 90); else B.say(same ? `The receiver gets ${n}, so it shows ${n === 1 ? 'a happy face' : 'a heart'}.` : `The number ${n} was sent to group 1, but the receiver listens to group 2. It gets nothing.`); }; B.say(`The sender broadcasts the number ${n}.`); go(); },
    },
    distance: {
      title: 'Parking alarm', lead: 'An ultrasonic sensor measures how far away the wall is. Move the car closer.', slide: ['Distance to the wall (cm)', 3, 100, 70],
      code: [['forever', [['set', 'distance', T('ping trig P0, echo P1, in cm')], ['if', ['<', V('distance'), 20], [raw('music', 'play tone on buzzer'), raw('basic', 'show icon no')], [raw('basic', 'show icon yes')]]]]],
      live(v, B) { const near = v < 20; B.icon(near ? 'no' : 'yes'); B.extra(distSvg(v)); B.say(`The echo comes back after about ${Math.round(v * 2 / 0.0343 / 100) / 10} thousandths of a second, so distance = ${v} cm. ${near ? 'Less than 20 cm: the buzzer sounds.' : 'Far enough: no alarm.'}`); },
    },
    timer: {
      title: '30-second game timer', lead: 'Press Shake to start the countdown (it runs faster here). Press A or B to give a team a point.', btn: ['shake', 'A', 'B', 'A + B'],
      code: [raw('event', 'on shake', [['set', 'time', 30], ['repeat', 30, [raw('basic', `show number ${ex(V('time'))}`), raw('basic', 'pause 1000 ms'), ['change', 'time', -1]]], raw('music', 'play tone')]), raw('event', 'on button A pressed', [['change', 'teamA', 1]]), raw('event', 'on button B pressed', [['change', 'teamB', 1]]), raw('event', 'on button A + B pressed', [raw('basic', 'show the winner')])],
      go(k, B) { const S = B.S; S.a = S.a || 0; S.b = S.b || 0; if (k === 'A') S.a++; if (k === 'B') S.b++; if (k === 'shake') { let t = 30; const go = () => { B.num(t % 10); B.say(`time = ${t}. Team A ${S.a}, Team B ${S.b}`); if (t-- > 0) later(B.h, go, 250); else { B.icon('heart'); B.say(`Time is up! Beep. Team A ${S.a}, Team B ${S.b}`); } }; go(); } else B.say(k === 'A + B' ? (S.a === S.b ? 'It is a draw.' : `Team ${S.a > S.b ? 'A' : 'B'} has won.`) : `Team A ${S.a}, Team B ${S.b}`); },
    },
  };
  const leds = (m, x, y, u) => [...(ICON[m] || ICON.blank)].map((d, i) => `<rect x="${x + (i % 5) * u}" y="${y + Math.floor(i / 5) * u}" width="${u * 0.42}" height="${u * 0.62}" rx="1.5" fill="${d === '1' ? '#ff4b3e' : '#3a3f47'}"/>`).join('');
  const board = (m, x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M14 0 H206 Q220 0 220 14 V176 H0 V14 Q0 0 14 0Z" fill="#1d232b" stroke="#4b5563" stroke-width="2"/><path d="M0 10 L34 0 H14 Q0 0 0 14Z M220 10 L186 0 H206 Q220 0 220 14Z" fill="#e0b400"/>${leds(m, 65, 40, 20)}<circle cx="110" cy="18" r="8" fill="none" stroke="#e0b400" stroke-width="3"/><rect y="152" width="220" height="24" fill="#c99a3a"/>${[20, 65, 110, 155, 200].map((c, i) => `<path d="M${c - 13} 176 V150 a13 13 0 0 1 26 0 V176Z" fill="#e7bd5b"/><circle cx="${c}" cy="152" r="7" fill="#1d232b"/><text x="${c}" y="173" font-size="10" font-weight="700" text-anchor="middle" fill="#3b2a08">${['0', '1', '2', '3V', 'GND'][i]}</text>`).join('')}${[[24, 'A'], [196, 'B']].map(([c, l]) => `<rect x="${c - 15}" y="68" width="30" height="30" rx="4" fill="#c7ccd4"/><circle cx="${c}" cy="83" r="10" fill="#111827"/><text x="${c}" y="62" font-size="12" font-weight="800" text-anchor="middle" fill="#f3f4f6">${l}</text>`).join('')}</g>`;
  const plantSvg = (v, dry) => `<svg viewBox="0 0 300 200" role="img" aria-label="A plant in ${dry ? 'dry' : 'moist'} soil with two nails in it. The LED is ${dry ? 'on' : 'off'}."><path d="M70 110 H200 L186 188 H84Z" fill="#c46a3f"/><path d="M76 112 H194 L190 134 H80Z" fill="${dry ? '#b08b5b' : '#5a3d24'}"/><rect x="64" y="102" width="142" height="14" rx="4" fill="#d97b4c"/><path d="M135 110 C133 ${dry ? 84 : 80} 138 60 ${dry ? 150 : 135} ${dry ? 48 : 32}" stroke="${dry ? '#8a8f3c' : '#2f8f46'}" stroke-width="5" fill="none" stroke-linecap="round"/>${[[-1, 84], [1, 74], [-1, 60], [1, 50]].map(([d, y]) => dry ? `<path transform="translate(${135 + (84 - y) * 0.3} ${y}) rotate(${d * 58}) scale(${d} 1)" d="M0 0 C12 -9 28 -7 36 2 C24 8 10 8 0 0Z" fill="#a3a04a"/>` : `<path transform="translate(135 ${y}) rotate(${d * -24}) scale(${d} 1)" d="M0 0 C12 -15 34 -14 46 0 C34 12 12 12 0 0Z" fill="#3fae5a"/><path transform="translate(135 ${y}) rotate(${d * -24}) scale(${d} 1)" d="M2 0 H38" stroke="#2f8f46" stroke-width="1.5"/>`).join('')}<path d="M100 92 V142 M172 92 V142" stroke="#c3c9d1" stroke-width="5" stroke-linecap="round"/><path d="M100 92 C96 60 40 60 20 30 M172 92 C180 70 214 60 218 30" stroke="#ef4444" stroke-width="2.5" fill="none"/><path d="M250 120 V160 M262 120 V168" stroke="#c3c9d1" stroke-width="3"/><path d="M244 120 V100 a12 12 0 0 1 24 0 V120Z" fill="${dry ? '#ff5a4a' : '#6b2a26'}"/>${dry ? '<g stroke="#ffb4a8" stroke-width="3" stroke-linecap="round"><path d="M256 74 v-10 M236 82 l-7 -7 M276 82 l7 -7"/></g>' : ''}</svg>`;
  const gateSvg = (deg, x) => `<svg viewBox="0 0 320 180" role="img" aria-label="A boom gate at ${Math.round(deg)} degrees"><rect y="138" width="320" height="42" fill="#3f444c"/><path d="M10 160 H310" stroke="#e5e7eb" stroke-width="3" stroke-dasharray="18 14"/><rect x="196" y="82" width="26" height="60" rx="3" fill="#6b7280"/><g transform="rotate(${-deg} 209 92)"><rect x="82" y="87" width="128" height="10" rx="4" fill="#f3f4f6"/>${[0, 1, 2, 3].map(k => `<rect x="${92 + k * 28}" y="87" width="14" height="10" fill="#dc2626"/>`).join('')}</g><circle cx="209" cy="92" r="9" fill="#1f2937"/><rect x="58" y="96" width="16" height="46" fill="#6b7280"/><path d="M52 96 a14 12 0 0 1 28 0Z" fill="#f8fafc"/><text x="66" y="78" font-size="12" font-weight="700" fill="#e5e7eb" text-anchor="middle">PIR</text><text x="246" y="96" font-size="12" font-weight="700" fill="#e5e7eb">servo</text><g transform="translate(${x} 0)"><path d="M0 150 V128 Q2 122 12 122 L20 108 H50 L60 122 H70 Q76 123 76 130 V150Z" fill="#2f7fc1"/><path d="M18 122 L24 112 H34 V122Z M38 122 V112 H48 L55 122Z" fill="#cfe6f7"/><circle cx="18" cy="151" r="9" fill="#111827"/><circle cx="58" cy="151" r="9" fill="#111827"/><circle cx="18" cy="151" r="4" fill="#9ca3af"/><circle cx="58" cy="151" r="4" fill="#9ca3af"/></g></svg>`;
  const radioSvg = (f, m) => `<svg viewBox="0 0 320 130" role="img" aria-label="Radio waves travel to the receiver">${[0, 1, 2, 3].map(k => { const r = (f - k * 2) * 20; return r > 0 && f < 10 ? `<path d="M${10 + r * 0.9} ${65 - r * 0.32} a${r * 0.6} ${r * 0.6} 0 0 1 0 ${r * 0.64}" stroke="#35a6f0" stroke-width="4" fill="none" stroke-linecap="round" opacity="${1 - k * 0.2}"/>` : ''; }).join('')}${board(m, 180, 12, 0.58)}<text x="60" y="122" font-size="13" font-weight="700" fill="#e5e7eb" text-anchor="middle">radio waves</text></svg>`;
  const distSvg = v => { const x = 262 - v * 1.7; return `<svg viewBox="0 0 320 130" role="img" aria-label="A car ${v} centimetres from a wall"><rect y="106" width="320" height="24" fill="#3f444c"/><rect x="290" y="30" width="22" height="76" fill="#a3563a"/><path d="M290 49 h22 M290 68 h22 M290 87 h22 M301 30 v19 M296 49 v19 M301 68 v19 M296 87 v19" stroke="#6e3422" stroke-width="2"/><g transform="translate(${x - 74} 0)"><path d="M0 106 V84 Q2 78 12 78 L20 62 H48 L60 78 H70 Q76 79 76 86 V106Z" fill="#2f7fc1"/><path d="M20 78 L26 66 H34 V78Z M38 78 V66 H46 L54 78Z" fill="#cfe6f7"/><circle cx="18" cy="107" r="9" fill="#111827"/><circle cx="58" cy="107" r="9" fill="#111827"/><rect x="74" y="84" width="8" height="14" rx="2" fill="#d1d5db"/></g>${[0, 1, 2].map(k => { const p = x + 14 + k * (285 - x) / 3; return `<path d="M${p} 80 q7 11 0 22" stroke="#86efac" stroke-width="2.5" fill="none"/>`; }).join('')}<path d="M${x + 8} 48 H288" stroke="#e5e7eb" stroke-width="1.5"/><text x="${(x + 296) / 2}" y="40" font-size="13" font-weight="700" fill="#e5e7eb" text-anchor="middle">${v} cm</text></svg>`; };
  let AC;
  function bit(h) {
    const D = BIT[h.dataset.p], B = { h, S: {}, picked: D.pick && D.pick[0] };
    shell(h, D.title, D.lead, `<div class="g7-two"><div><div class="g7-board"></div>${D.slide ? `<div class="el-controls" style="grid-template-columns:1fr"><label>${D.slide[0]}: <output></output><input type="range" min="${D.slide[1]}" max="${D.slide[2]}" value="${D.slide[3]}"></label></div>` : ''}
      ${D.pick ? `<div class="g7-h">${D.pickLabel || 'Your move'}</div><div class="el-btns">${D.pick.map((p, i) => `<button type="button" class="el-btn" data-pick="${p}" aria-pressed="${!i}">${p}</button>`).join('')}</div>` : ''}
      ${D.btn ? `<div class="g7-h">${D.pick ? 'Then' : 'Try it'}</div><div class="el-btns">${D.btn.map(b => `<button type="button" class="el-btn" data-go="${b}">${b === 'shake' ? 'Shake' : b.length < 6 ? 'Press ' + b : b}</button>`).join('')}</div>` : ''}
      <div class="g7-extra"></div></div><div class="g7-code"></div></div><div class="el-out" aria-live="polite">${D.btn ? 'Waiting for an event.' : ''}</div>`);
    q(h, '.g7-code').innerHTML = blocks(D.code);
    B.icon = m => { q(h, '.g7-board').innerHTML = `<svg viewBox="0 0 224 180" role="img" aria-label="micro:bit screen shows ${esc(String(m).replace(/^n/, 'the number '))}">${board(String(m), 2, 2, 1)}</svg>`; };
    B.num = n => B.icon('n' + (n % 10)); B.say = t => { q(h, '.el-out').textContent = t; }; B.extra = s => { q(h, '.g7-extra').innerHTML = s; };
    B.beeps = n => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); for (let i = 0; i < n; i++) { const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + 0.1 + i * 0.28; o.frequency.value = 523; g.gain.setValueAtTime(0.08, t); g.gain.setValueAtTime(0, t + 0.14); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + 0.16); } } catch (e) { /* no sound on this device */ } };
    B.icon('blank'); if (D.init) D.init(B);
    qa(h, '[data-pick]').forEach(b => b.addEventListener('click', () => { B.picked = b.dataset.pick; qa(h, '[data-pick]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); }));
    qa(h, '[data-go]').forEach(b => b.addEventListener('click', () => { if (b.dataset.go === 'shake' && !calm()) { const s = q(h, '.g7-board'); s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake'); } D.go(b.dataset.go, B); }));
    if (D.slide) { const i = q(h, 'input'), up = () => { q(h, 'output').textContent = i.value; D.live(+i.value, B); }; i.addEventListener('input', up); up(); }
  }

  /* ── Robot parts ──────────────────────────────────────────────────────── */
  const legs = (a, b, y) => `<path d="M${a} ${y} V112 M${b} ${y} V112" stroke="#c3c9d1" stroke-width="4"/>`;
  const PART = {
    button: ['Push button', 'input', 'A switch that joins the circuit only while you press it.', 'Starts or triggers an action.', 'The start button or the emergency stop of a robot.', legs(42, 78, 80) + '<rect x="28" y="58" width="64" height="30" rx="5" fill="#2b313a"/><ellipse cx="60" cy="56" rx="22" ry="9" fill="#8f1d1d"/><path d="M38 40 V56 a22 9 0 0 0 44 0 V40Z" fill="#c62828"/><ellipse cx="60" cy="40" rx="22" ry="9" fill="#ef5350"/>'],
    switch: ['Slide switch', 'input', 'A switch with two positions, on and off. It stays where you put it.', 'Turns the power or a setting on and off.', 'The power switch at the back of a robot.', legs(36, 84, 84) + '<path d="M60 84 V112" stroke="#c3c9d1" stroke-width="4"/><rect x="18" y="50" width="84" height="38" rx="4" fill="#3b424d"/><rect x="28" y="58" width="64" height="14" rx="3" fill="#0f1318"/><rect x="60" y="42" width="24" height="26" rx="3" fill="#e5e7eb"/>'],
    resistor: ['Resistor', 'other', 'A part that limits how much current flows.', 'Protects other parts from too much current.', 'It sits in the loop with an LED so that the LED does not burn out.', '<path d="M4 66 H116" stroke="#c3c9d1" stroke-width="4"/><path d="M30 52 Q36 46 44 52 H76 Q84 46 90 52 V80 Q84 86 76 80 H44 Q36 86 30 80Z" fill="#d9b98a"/><path d="M44 52 V80" stroke="#7c4a21" stroke-width="5"/><path d="M55 52 V80" stroke="#c62828" stroke-width="5"/><path d="M66 52 V80" stroke="#7c4a21" stroke-width="5"/><path d="M80 50 V82" stroke="#c99a2e" stroke-width="4"/>'],
    led: ['LED', 'output', 'Light-emitting diode. It gives light when current flows through it the right way round.', 'Shows information with light.', 'A green light that shows that the robot is ready.', '<path d="M52 82 V112 M68 82 V104" stroke="#c3c9d1" stroke-width="4"/><path d="M38 78 V44 a22 22 0 0 1 44 0 V78Z" fill="#e53935"/><path d="M46 72 V46 a14 14 0 0 1 10 -13" stroke="#ff9b94" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="34" y="76" width="52" height="8" rx="2" fill="#b71c1c"/>'],
    buzzer: ['Buzzer', 'output', 'A part that makes sound when current flows through it.', 'Gives a warning or a message with sound.', 'It beeps when a robot reverses.', legs(48, 72, 84) + '<ellipse cx="60" cy="78" rx="34" ry="13" fill="#14181e"/><rect x="26" y="50" width="68" height="28" fill="#20262e"/><ellipse cx="60" cy="50" rx="34" ry="13" fill="#39424e"/><ellipse cx="60" cy="50" rx="6" ry="3" fill="#05070a"/><path d="M100 36 q8 10 0 20 M108 28 q14 18 0 36" stroke="#fcd34d" stroke-width="3" fill="none" stroke-linecap="round"/>'],
    motor: ['DC motor', 'output', 'A motor that spins when you connect it to a battery (direct current).', 'Turns wheels, fans and conveyor belts.', 'It drives the wheels of a robot car.', '<path d="M22 58 C6 58 8 96 22 104 M22 72 C14 78 16 92 28 98" stroke="#ef4444" stroke-width="3" fill="none"/><rect x="22" y="44" width="58" height="40" rx="7" fill="#aeb6c1"/><rect x="22" y="48" width="58" height="9" fill="#dfe4ea"/><rect x="80" y="56" width="10" height="16" fill="#7b8492"/><rect x="90" y="60" width="24" height="8" rx="2" fill="#e5e7eb"/>'],
    battery: ['Battery', 'power', 'A separate source of electrical energy (an external DC power source).', 'Supplies the energy for all the other parts.', 'A pack of two AAA cells for the micro:bit.', [40, 74].map(y => `<rect x="18" y="${y - 14}" width="76" height="26" rx="5" fill="#1f7a3d"/><rect x="66" y="${y - 14}" width="28" height="26" rx="5" fill="#d79a2b"/><rect x="94" y="${y - 6}" width="8" height="10" rx="2" fill="#d1d5db"/><text x="80" y="${y + 5}" font-size="16" font-weight="800" fill="#1b1206" text-anchor="middle">+</text>`).join('')],
    bit: ['Microcontroller', 'process', 'A small computer on one board, with a processor, memory and pins. The micro:bit is one example.', 'It is the brain: it reads the sensors, runs your code and controls the outputs.', 'It decides when to open the gate.', board('happy', 8, 20, 0.47)],
    servo: ['Servo motor', 'output', 'A motor that turns to an exact angle and stays there, usually from 0° to 180°.', 'Moves something to an exact position.', 'It lifts a boom gate or moves a robot arm.', '<path d="M26 98 C14 104 14 112 20 116 M32 98 C24 106 24 112 30 116" stroke="#ef4444" stroke-width="3" fill="none"/><rect x="26" y="56" width="68" height="44" rx="4" fill="#2766b0"/><rect x="14" y="64" width="92" height="8" rx="2" fill="#3f83d4"/><rect x="68" y="46" width="22" height="12" rx="3" fill="#3f83d4"/><g transform="rotate(-28 79 42)"><rect x="34" y="37" width="52" height="10" rx="5" fill="#f3f4f6"/><circle cx="79" cy="42" r="8" fill="#e5e7eb"/><circle cx="79" cy="42" r="3" fill="#6b7280"/></g>'],
    pir: ['PIR sensor', 'input', 'Passive infrared sensor. It notices when the warmth in front of it changes, for example when a person walks past.', 'Detects movement of people and animals.', 'It switches on a light when someone comes in.', '<path d="M48 88 V112 M60 88 V112 M72 88 V112" stroke="#c3c9d1" stroke-width="4"/><rect x="20" y="72" width="80" height="18" rx="2" fill="#1d6b3f"/><path d="M28 72 a32 34 0 0 1 64 0Z" fill="#f1f5f9"/><path d="M60 38 V72 M44 43 L48 72 M76 43 L72 72 M32 58 H88" stroke="#b6c0cc" stroke-width="1.6" fill="none"/>'],
    sonic: ['Ultrasonic sensor', 'input', 'It sends out a sound too high for us to hear, and listens for the echo.', 'Measures distance.', 'It stops a robot before it bumps into a wall.', '<path d="M42 82 V108 M54 82 V108 M66 82 V108 M78 82 V108" stroke="#c3c9d1" stroke-width="3"/><rect x="8" y="42" width="104" height="42" rx="3" fill="#1d5fa8"/>' + [34, 86].map(x => `<circle cx="${x}" cy="62" r="19" fill="#cbd2da"/><circle cx="${x}" cy="62" r="14" fill="#2b313a"/><circle cx="${x}" cy="62" r="14" fill="none" stroke="#8b95a3" stroke-width="2" stroke-dasharray="2 3"/>`).join('')],
  };
  const KIND = { input: 'Input (sensor or switch)', output: 'Output (actuator)', process: 'Processing (controller)', power: 'Power source', other: 'Protects the circuit' };
  function parts(h) {
    const L = (h.dataset.p || 'button switch resistor led buzzer motor battery').split(' '); let cur = L[0];
    shell(h, 'Explore the parts', 'Choose a part to see what it is, what it does and where a robot uses it.', `<div class="g7-parts">${L.map(k => `<button type="button" data-k="${k}"><svg viewBox="0 0 120 120" aria-hidden="true">${PART[k][5]}</svg>${PART[k][0]}</button>`).join('')}</div><div class="el-out" aria-live="polite"></div>`);
    const up = () => { const p = PART[cur]; qa(h, '[data-k]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === cur))); q(h, '.el-out').innerHTML = `<b>${p[0]}</b> <span class="g7-kind">${KIND[p[1]]}</span><br><b>What it is:</b> ${p[2]}<br><b>Purpose:</b> ${p[3]}<br><b>In a robot:</b> ${p[4]}`; };
    qa(h, '[data-k]').forEach(b => b.addEventListener('click', () => { cur = b.dataset.k; up(); })); up();
  }

  /* ── Sorting game ─────────────────────────────────────────────────────── */
  const SORT = {
    data: ['Data or information?', 'Data are raw facts. Information is data that has been processed so that it means something.', ['Data', 'Information'], [['12, 15, 9, 20, 11', 0, 'Just numbers. We do not know what they mean.'], ['The class average is 13.4 out of 20', 1, 'The marks were added up and divided, so now they mean something.'], ['A list of every item sold today', 0, 'These are the raw facts, before anyone works with them.'], ['Pies sell best on Fridays', 1, 'Someone compared the sales figures and found a pattern.'], ['27 °C, 31 °C, 29 °C', 0, 'These are readings without a place, a date or a meaning.'], ['Tomorrow will be the hottest day this week', 1, 'The temperatures were compared to say something useful.']]],
    ipo: ['Input, processing, output or storage?', 'What job does each thing do?', ['Input', 'Processing', 'Output', 'Storage'], [['Keyboard', 0, 'It sends your key presses into the computer.'], ['Printer', 2, 'It gives you the result on paper.'], ['CPU', 1, 'It carries out the instructions.'], ['Flash drive', 3, 'It keeps files when the power is off.'], ['Microphone', 0, 'It sends sound into the computer.'], ['Speaker', 2, 'It turns the result into sound.'], ['SSD', 3, 'It keeps your programs and files.'], ['Adding up a list of prices', 1, 'The computer works with the data.']]],
    robot: ['Robot or not?', 'A robot senses, decides and then does something physical by itself.', ['Robot', 'Not a robot'], [['A vacuum cleaner that finds its own way round the room', 0, 'It senses walls, decides where to go and moves.'], ['A desktop computer', 1, 'It processes data, but it does not move or act on the world by itself.'], ['A factory arm that welds cars', 0, 'It follows its program and does physical work.'], ['A remote-controlled toy car', 1, 'A person makes all the decisions.'], ['A Mars rover that steers round rocks', 0, 'It senses the rocks and decides on a path.'], ['A kettle', 1, 'It heats water, but it has no program that decides what to do.']]],
    parts: ['Sensor or actuator?', 'Sensors bring information in. Actuators do something in the world.', ['Sensor (input)', 'Actuator (output)'], [['Push button', 0, 'It tells the robot that someone pressed it.'], ['DC motor', 1, 'It makes something move.'], ['PIR sensor', 0, 'It tells the robot that something warm moved.'], ['Buzzer', 1, 'It makes a sound.'], ['Servo motor', 1, 'It turns to an angle.'], ['Ultrasonic sensor', 0, 'It measures distance.'], ['LED', 1, 'It gives light.']]],
    ext: ['Which kind of file is it?', 'Look at the letters after the last dot.', ['Document', 'Picture', 'Sound or video', 'Program'], [['history-essay.docx', 0, 'docx is a Word document.'], ['holiday.jpg', 1, 'jpg is a photo.'], ['speech.mp3', 2, 'mp3 is sound.'], ['setup.exe', 3, 'exe is a Windows program. Only open one that you trust.'], ['logo.png', 1, 'png is a picture.'], ['robot-dance.mp4', 2, 'mp4 is video.'], ['report.pdf', 0, 'pdf is a document that looks the same everywhere.']]],
    ct: ['Which part of computational thinking?', 'Read what each learner does.', ['Decomposition', 'Pattern recognition', 'Abstraction', 'Algorithm'], [['Thandi splits "plan the party" into food, music and invitations', 0, 'She breaks a big problem into smaller parts.'], ['Liam sees that every email must be searched in the same way', 1, 'He found something that repeats.'], ['Aisha ignores the colour of the email and looks only at the words', 2, 'She keeps what matters and leaves out the rest.'], ['Sipho writes the steps in order so that a friend can follow them', 3, 'He wrote step-by-step instructions.'], ['Zanele leaves street names off her map because only the bus stops matter', 2, 'She keeps only the details she needs.'], ['Ben notices that a square, a pentagon and a hexagon all turn 360° in total', 1, 'He found what is the same in all of them.']]],
    net: ['Internet or World Wide Web?', 'The internet is the network. The web is one of the services that uses it.', ['Internet', 'World Wide Web'], [['Cables under the sea that join countries', 0, 'This is part of the physical network.'], ['A page with links that you open in a browser', 1, 'Web pages belong to the World Wide Web.'], ['Routers that pass data on', 0, 'These devices are part of the network.'], ['An address that starts with https://www', 1, 'It is the address of a web page.'], ['A global network of connected devices', 0, 'This is the meaning of the word internet.']]],
    safe: ['Share it or keep it private?', 'Would you put this in a public online profile?', ['Fine to share', 'Keep it private'], [['Your favourite sport', 0, 'Many people share a hobby. It does not help a stranger to find you.'], ['Your home address', 1, 'A stranger could find you.'], ['Your password, with your best friend', 1, 'Nobody else should have it, not even a good friend.'], ['A photo of your school badge and name', 1, 'It tells strangers where you are every day.'], ['A drawing you made', 0, 'Your own artwork is fine, as long as it does not show personal details.'], ['Your phone number', 1, 'Give it only to people you know, and not in public.']]],
    bots: ['What kind of robot is it?', 'Match each robot to its type.', ['Industrial', 'Service', 'Educational', 'Virtual (chatbot)'], [['An arm that paints cars in a factory', 0, 'Industrial robots work in factories.'], ['A trolley that carries food to hotel rooms', 1, 'Service robots help people.'], ['A small floor robot that learners program', 2, 'Educational robots help you to learn.'], ['A program that answers questions on a bank\'s website', 3, 'A chatbot works only in software. It has no body.'], ['A robot that cleans hospital floors', 1, 'It does a service for people.'], ['A machine that packs boxes on pallets all night', 0, 'It does the same factory job again and again.']]],
  };
  function sort(h) {
    const [t, lead, bins, items] = SORT[h.dataset.p]; let i = 0, ok = 0, done = false;
    shell(h, t, lead, `<div class="g7-item"></div><div class="el-btns">${bins.map((b, k) => `<button type="button" class="el-btn" data-k="${k}">${b}</button>`).join('')}</div><div class="el-out" aria-live="polite"></div><div class="el-btns"><button type="button" class="el-btn" data-b="next" hidden>Next</button></div>`);
    const nx = q(h, '[data-b=next]');
    function draw() { done = false; q(h, '.g7-item').innerHTML = `<small>${i + 1} of ${items.length}</small>${esc(items[i][0])}`; q(h, '.el-out').innerHTML = `Correct so far: ${ok}`; nx.hidden = true; qa(h, '[data-k]').forEach(b => { b.disabled = false; b.classList.remove('g7-ok', 'g7-bad'); }); }
    qa(h, '[data-k]').forEach(b => b.addEventListener('click', () => { if (done) return; done = true; const r = +b.dataset.k === items[i][1]; ok += r; qa(h, '[data-k]').forEach(x => { x.disabled = true; if (+x.dataset.k === items[i][1]) x.classList.add('g7-ok'); }); if (!r) b.classList.add('g7-bad'); q(h, '.el-out').innerHTML = `<span class="el-verdict ${r ? 'ok' : 'bad'}">${r ? 'Correct' : 'It is: ' + bins[items[i][1]]}</span><br>${esc(items[i][2])}`; nx.hidden = false; nx.textContent = i === items.length - 1 ? `Play again (you got ${ok} of ${items.length})` : 'Next'; }));
    nx.addEventListener('click', () => { if (i === items.length - 1) { i = 0; ok = 0; } else i++; draw(); }); draw();
  }

  /* ── Step-by-step diagrams ────────────────────────────────────────────── */
  const box = (x, y, w, t, sub) => ({ x, y, w, t, sub });
  const FLOW = {
    cpu: ['Follow a sum through the computer', 'You type 8 + 5. Press Next step to follow the data.', 420, 250,
      { in: box(8, 100, 100, 'Input', 'keyboard'), ram: box(152, 100, 116, 'RAM', 'working memory'), cpu: box(152, 12, 116, 'CPU', 'processor'), st: box(152, 188, 116, 'Storage', 'SSD or hard disk'), out: box(312, 100, 100, 'Output', 'screen') },
      [['st', 'ram'], ['in', 'ram'], ['ram', 'cpu'], ['cpu', 'ram'], ['ram', 'out'], ['ram', 'st']],
      ['You open the calculator. The program is copied from storage into RAM, because RAM is much faster.', 'You type 8 + 5. The keyboard sends the data to RAM.', 'The CPU fetches the instruction and the numbers from RAM and works out the answer.', 'The CPU puts the answer, 13, back in RAM.', 'The answer is sent to the screen. That is the output.', 'You press Save. Only now is the answer copied to storage, where it stays when the power goes off.']],
    net: ['How a web page reaches your phone', 'You type an address on a phone at home. Follow the request there and back.', 440, 190,
      { ph: box(6, 16, 112, 'Phone', 'types the address'), ro: box(164, 16, 112, 'Router', 'directs the data'), mo: box(322, 16, 112, 'Modem', 'joins the internet'), net: box(322, 122, 112, 'Internet', 'many networks'), sv: box(164, 122, 112, 'Server', 'has the page') },
      [['ph', 'ro'], ['ro', 'mo'], ['mo', 'net'], ['net', 'sv'], ['sv', 'net'], ['ro', 'ph']],
      ['Your phone sends the request to the router by Wi-Fi.', 'The router passes it to the modem. In many homes the router and the modem are one box.', 'The modem changes the data into signals that can travel along the line to the internet.', 'Many routers pass the request on until it reaches the web server that stores the page.', 'The server finds the page and sends it back in small pieces.', 'Your router knows which device asked, so it sends the page to your phone and not to the TV.']],
    cloud: ['Your photo in the cloud', 'You take a photo on your phone and open it on a laptop.', 420, 230,
      { ph: box(10, 140, 100, 'Phone', 'takes the photo'), cl: box(150, 16, 120, 'Cloud storage', 'servers online'), lp: box(310, 140, 100, 'Laptop', 'opens the photo') },
      [['ph', 'cl'], ['cl', 'cl'], ['cl', 'lp']],
      ['The phone uploads a copy of the photo over the internet.', 'The photo is stored on servers: large computers that are always on. There is usually more than one copy.', 'The laptop signs in to the same account and downloads the photo. Without internet you could not get it, unless you saved a copy on the laptop.']],
    robot: ['Sense, decide, act', 'A security light works like a simple robot.', 420, 150,
      { s: box(10, 46, 108, 'Sensor', 'sees movement'), c: box(156, 46, 108, 'Controller', 'code decides'), a: box(302, 46, 108, 'Actuator', 'light goes on') },
      [['s', 's'], ['s', 'c'], ['c', 'a']],
      ['Someone walks past. The sensor notices the movement.', 'The sensor sends a signal to the controller. The code tests: is there movement? True.', 'The controller switches the light on. It then goes back to checking the sensor, again and again.']],
  };
  function flow(h) {
    const [t, lead, W, H, N, E, say] = FLOW[h.dataset.p]; let k = -1; const HH = 50;
    shell(h, t, lead, `<svg viewBox="0 0 ${W} ${H}" class="g7-flow" role="img" aria-label="${esc(t)}"></svg><div class="el-btns"><button type="button" class="el-btn" data-b="next">Next step</button><button type="button" class="el-btn" data-b="back">Start again</button></div><div class="el-out" aria-live="polite"></div>`);
    const mid = n => [n.x + n.w / 2, n.y + HH / 2];
    const edge = ([a, b], cls) => { const A = N[a], B = N[b]; if (a === b) return ''; let [x1, y1] = mid(A), [x2, y2] = mid(B); if (h.dataset.p === 'cloud') { const up = y1 > y2; y1 += up ? -HH / 2 : HH / 2; y2 += up ? HH / 2 : -HH / 2; } else if (Math.abs(x1 - x2) > Math.abs(y1 - y2)) { const d = x2 > x1 ? 1 : -1; x1 += d * A.w / 2; x2 -= d * B.w / 2; if (h.dataset.p === 'net') { y1 -= d * 9; y2 -= d * 9; } } else { const d = y2 > y1 ? 1 : -1, off = d * -14; y1 += d * HH / 2; y2 -= d * HH / 2; x1 += off; x2 += off; } const an = Math.atan2(y2 - y1, x2 - x1), ex2 = x2 - Math.cos(an) * 8, ey2 = y2 - Math.sin(an) * 8; return `<g class="${cls}"><path d="M${x1} ${y1} L${ex2} ${ey2}" fill="none"/><path class="tip" d="M${x2} ${y2} L${x2 - Math.cos(an - 0.45) * 12} ${y2 - Math.sin(an - 0.45) * 12} L${x2 - Math.cos(an + 0.45) * 12} ${y2 - Math.sin(an + 0.45) * 12}Z"/></g>`; };
    function draw() {
      const cur = E[k];
      q(h, 'svg').innerHTML = E.map(e => e !== cur ? edge(e, 'e') : '').join('') + (cur ? edge(cur, 'e on') : '') + Object.entries(N).map(([id, n]) => `<g class="n${cur && cur.includes(id) ? ' on' : ''}"><rect x="${n.x}" y="${n.y}" width="${n.w}" height="${HH}" rx="9"/><text x="${n.x + n.w / 2}" y="${n.y + (n.sub ? 22 : 30)}" class="t">${n.t}</text>${n.sub ? `<text x="${n.x + n.w / 2}" y="${n.y + 38}" class="s">${n.sub}</text>` : ''}</g>`).join('');
      q(h, '.el-out').innerHTML = k < 0 ? 'Press Next step.' : `<b>Step ${k + 1} of ${E.length}.</b> ${say[k]}`; q(h, '[data-b=next]').disabled = k >= E.length - 1;
    }
    q(h, '[data-b=next]').addEventListener('click', () => { k++; draw(); }); q(h, '[data-b=back]').addEventListener('click', () => { k = -1; draw(); }); draw();
  }

  function shelf(h) {
    const B = [['Robots of Mars', 0], ['The Big Blue Kite', 1], ['Why Cats Sleep', 2], ['Lost', 2], ['My Robot Friend', 0], ['A Day at the Sea', 1]]; let i = 0;
    shell(h, 'Which shelf?', 'Follow the flow diagram for each title. Question 1: does the title include the word Robot? Question 2: does the title have more than three words?', `<svg viewBox="0 0 460 210" class="g7-flow" role="img" aria-label="Flow diagram with two questions and three shelves"></svg><div class="g7-item"></div><div class="el-btns">${['A', 'B', 'C'].map((s, k) => `<button type="button" class="el-btn" data-k="${k}">Shelf ${s}</button>`).join('')}<button type="button" class="el-btn" data-b="next">Next book</button></div><div class="el-out" aria-live="polite"></div>`);
    const dia = (x, y, l1, l2, on) => `<g class="n${on ? ' on' : ''}"><path d="M${x} ${y - 38} L${x + 76} ${y} L${x} ${y + 38} L${x - 76} ${y}Z"/><text class="s2" x="${x}" y="${y - 3}">${l1}</text><text class="s2" x="${x}" y="${y + 13}">${l2}</text></g>`, sh = (x, y, t, on) => `<g class="n${on ? ' on' : ''}"><rect x="${x}" y="${y}" width="92" height="36" rx="4"/><text class="t" x="${x + 46}" y="${y + 23}">${t}</text></g>`;
    const ar = (d, on, tx, ty, t) => `<g class="e${on ? ' on' : ''}"><path d="${d}" fill="none" marker-end="url(#g7a${on ? 'n' : ''})"/><text x="${tx}" y="${ty}">${t}</text></g>`;
    function draw(p) {
      q(h, 'svg').innerHTML = `<defs>${['', 'n'].map(m => `<marker id="g7a${m}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="mk${m}" d="M0 0 L10 5 L0 10Z"/></marker>`).join('')}</defs>` + ar('M166 48 H346', p === 0, 250, 40, 'Yes') + ar('M90 86 V122', p > 0, 116, 108, 'No') + ar('M166 160 H230 V114 H346', p === 1, 250, 106, 'Yes') + ar('M166 160 H346', p === 2, 250, 178, 'No') + dia(90, 48, 'Includes the', 'word Robot?', p !== undefined) + dia(90, 160, 'More than', 'three words?', p > 0) + sh(350, 30, 'Shelf A', p === 0) + sh(350, 96, 'Shelf B', p === 1) + sh(350, 142, 'Shelf C', p === 2);
      q(h, '.g7-item').innerHTML = `<small>Book ${i + 1} of ${B.length}</small>${B[i][0]}`;
    }
    qa(h, '[data-k]').forEach(b => b.addEventListener('click', () => { const a = B[i][1], r = +b.dataset.k === a; draw(a); q(h, '.el-out').innerHTML = `<span class="el-verdict ${r ? 'ok' : 'bad'}">${r ? 'Correct' : 'Shelf ' + 'ABC'[a]}</span><br>${a === 0 ? 'The title includes the word Robot, so question 1 is Yes.' : `Question 1 is No. The title has ${B[i][0].split(' ').length} word${B[i][0].includes(' ') ? 's' : ''}, so question 2 is ${a === 1 ? 'Yes' : 'No'}.`}`; }));
    q(h, '[data-b=next]').addEventListener('click', () => { i = (i + 1) % B.length; q(h, '.el-out').innerHTML = ''; draw(); }); draw();
  }

  function tubes(h) {
    const LV = [[['b', 'o'], ['o', 'b'], []], [['b', 'o', 'b'], ['o', 'b', 'o'], []], [['g', 'b', 'o'], ['o', 'g', 'b'], ['b', 'o', 'g'], []]], BEST = [3, 0, 0], NAME = { b: 'blue', o: 'orange', g: 'green' }; let l = 0, S, sel, n;
    // fewest moves, found by searching every possible position
    const cap = L => L.reduce((m, t) => Math.max(m, t.length), 0), fin = (L, c) => L.every(t => !t.length || (t.every(x => x === t[0]) && t.length === c));
    const can = (L, a, b, c) => a !== b && L[a].length && L[b].length < c && (!L[b].length || L[b][L[b].length - 1] === L[a][L[a].length - 1]);
    function best(L0) { const c = cap(L0), seen = new Set([JSON.stringify(L0)]); let Q = [L0], d = 0; while (Q.length && d < 40) { const N = []; for (const L of Q) { if (fin(L, c)) return d; L.forEach((_, a) => L.forEach((__, b) => { if (can(L, a, b, c)) { const M = L.map(t => t.slice()); M[b].push(M[a].pop()); const k = JSON.stringify(M); if (!seen.has(k)) { seen.add(k); N.push(M); } } })); } Q = N; d++; } return 0; }
    LV.forEach((L, i) => BEST[i] = best(L));
    shell(h, 'Sort the balls', 'Move one ball at a time so that each tube has one colour. A ball may go into an empty tube, or on top of a ball of the same colour.', `<div class="g7-tubes"></div><div class="el-out" aria-live="polite"></div><div class="el-btns"><button type="button" class="el-btn" data-b="again">Start again</button><button type="button" class="el-btn" data-b="next">Next puzzle</button></div>`);
    function start() { S = LV[l].map(t => t.slice()); sel = null; n = 0; draw(''); }
    function draw(m) { const c = cap(LV[l]); q(h, '.g7-tubes').innerHTML = S.map((t, i) => `<button type="button" data-i="${i}" aria-pressed="${sel === i}" aria-label="Tube ${i + 1}: ${t.map(x => NAME[x]).join(', ') || 'empty'}" style="height:${c * 42 + 14}px">${t.map(x => `<i class="${x}"></i>`).join('')}</button>`).join(''); q(h, '.el-out').innerHTML = `Puzzle ${l + 1} of ${LV.length}. Moves: <b>${n}</b>. ${m}`; qa(h, '[data-i]').forEach(b => b.addEventListener('click', () => tap(+b.dataset.i))); }
    function tap(i) { const c = cap(LV[l]); if (sel === null) { if (S[i].length) { sel = i; draw('Now choose where the ball must go.'); } } else if (sel === i) { sel = null; draw(''); } else if (can(S, sel, i, c)) { S[i].push(S[sel].pop()); sel = null; n++; draw(fin(S, c) ? `<br><span class="el-verdict ok">Sorted in ${n} moves</span> ${n === BEST[l] ? 'That is the fewest possible.' : `It can be done in ${BEST[l]}.`}` : ''); } else { sel = null; draw('That move breaks a rule.'); } const f = q(h, `[data-i="${i}"]`); if (f) f.focus(); }
    q(h, '[data-b=again]').addEventListener('click', start); q(h, '[data-b=next]').addEventListener('click', () => { l = (l + 1) % LV.length; start(); }); start();
  }

  function pass(h) {
    shell(h, 'How strong is it?', 'Type a made-up password. Never type a real one here. Nothing you type leaves this page.', `<div class="g7-asks"><label>Made-up password<input type="text" autocomplete="off" spellcheck="false" value="soccer1"></label></div><div class="g7-meter"><i></i></div><div class="el-out" aria-live="polite"></div>`);
    const i = q(h, 'input'), up = () => {
      const v = i.value, common = /^(password|123456|qwerty|soccer|abc123|letmein|iloveyou)/i.test(v), words = v.trim().split(/[\s-]+/).filter(x => x.length > 2).length, set = (/[a-z]/.test(v) ? 26 : 0) + (/[A-Z]/.test(v) ? 26 : 0) + (/\d/.test(v) ? 10 : 0) + (/[^a-zA-Z0-9]/.test(v) ? 20 : 0);
      let s = v.length * Math.log2(set || 1); if (common) s = Math.min(s, 14); if (/^(.)\1+$/.test(v)) s = 5; if (words >= 3) s = Math.max(Math.min(s, 95), words * 17);
      const lv = s < 36 ? 0 : s < 60 ? 1 : 2; const m = q(h, '.g7-meter i'); m.style.width = Math.max(4, Math.min(100, s)) + '%'; m.className = 'l' + lv;
      const tips = [v.length < 12 && 'Make it longer. Length helps the most.', common && 'It starts with a very common password.', words < 3 && 'Try four random words, such as "kettle purple giraffe Monday".', !/\d|[^a-zA-Z0-9\s]/.test(v) && words < 3 && 'Add numbers or symbols.'].filter(Boolean);
      q(h, '.el-out').innerHTML = `<span class="el-verdict ${['bad', 'mid', 'ok'][lv]}">${['Weak', 'Fair', 'Strong'][lv]}</span>${tips.length ? `<ul style="margin:10px 0 0">${tips.map(t => `<li>${t}</li>`).join('')}</ul>` : '<br>Long and hard to guess. Use a different one for every account.'}`;
    }; i.addEventListener('input', up); up();
  }

  const TOOLS = { code, pen, squares, binary, bit, parts, sort, flow, shelf, tubes, pass };
  window.CodexGr7Tools = { mountAll(root) { qa(root, '[data-g7]').forEach(h => { if (!h._g7 && TOOLS[h.dataset.g7]) { h._g7 = true; TOOLS[h.dataset.g7](h); } }); }, PROG, BIT, SORT };
})();
