// Math Magician — Grade 6, Chapter 2 (Number Sentences)
// Generated from one bilingual source (scripts/math-gr6/gen_ch2.js); edit both languages there.
MathMagician.registerChapter(2, {
 "topics": [
  {
   "id": 201,
   "chapter": 2,
   "name": "Writing number sentences",
   "fullName": "Writing number sentences for problems",
   "lesson": {
    "heading": "Writing number sentences for problems",
    "sub": "Chapter 2 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/coins.webp\" srcset=\"/assets/stickers/coins@2x.webp 2x\" alt=\"\"><p>A <strong>number sentence</strong> tells a story with numbers and signs. A box □ stands for the number we do not know yet.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 What the equal sign means</div><p>The sign = means that the left side and the right side have <strong>the same value</strong>. So <span class=\"math\">30 + 12 = 6 × 7</span> is true, because both sides are 42. If a problem has two steps, use <strong>brackets ( )</strong> to show which step to do first.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ From words to a number sentence</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Sipho has R200. He buys 4 pens for R15 each. How much money is left?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The pens cost 4 × 15. We take that away from 200.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Number sentence: <span class=\"math\">200 − (4 × 15) = □</span></span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Solve: <span class=\"math\">200 − 60 = 140</span>. He has R140 left.</span></div></div><div class=\"g4-sim\" id=\"g6-s201\"><h4>🎮 Story to Sentence</h4><p class=\"how\">Read the story. Tap the number sentence that tells the same story.</p><p data-k=\"story\" style=\"font-size:19px;margin:10px 0\"></p><div class=\"g4-row\" data-k=\"opts\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt, shuffle } = window.G4;\n  const story = q(root, 'story'), opts = q(root, 'opts'), out = q(root, 'out');\n  let right = '', why = '', done = false;\n  function fresh() {\n    const it = L.items[rnd(0, L.items.length - 1)];\n    const b = rnd(it.b[0], it.b[1]), a = it.div ? b * rnd(Math.ceil(it.a[0] / b), Math.floor(it.a[1] / b)) : rnd(it.a[0], it.a[1]);\n    const A = fmt(a), B = fmt(b);\n    story.textContent = it.t.replace('{a}', A).replace('{b}', B);\n    // each item lists its right sentence and two wrong ones as templates\n    const fill = s => s.replace(/\\{a\\}/g, A).replace(/\\{b\\}/g, B);\n    right = fill(it.ok); why = it.why;\n    const all = shuffle([right, fill(it.no1), fill(it.no2)]);\n    opts.innerHTML = all.map(s => '<button class=\"g4-btn ghost\" data-s=\"' + s + '\" style=\"font-size:20px\">' + s + '</button>').join('');\n    done = false; out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'new') return fresh();\n    if (t.dataset.s === undefined || done) return;\n    const ok = t.dataset.s === right;\n    t.setAttribute('aria-pressed', 'true');\n    if (ok) done = true;\n    out.className = 'g4-out ' + (ok ? 'good' : 'bad');\n    out.innerHTML = ok ? L.good(right, why) : L.bad(why);\n  });\n  fresh();\n})(__rev({\"ask\":\"Which number sentence fits the story?\",\"good\":{\"__fn\":\"(s, w) => 'Correct! <b>' + s + '</b><br>' + w\"},\"bad\":{\"__fn\":\"w => 'Not this one. ' + w + ' Try again.'\"},\"items\":[{\"t\":\"Thabo has R{a}. He buys 3 books that cost R{b} each. How much money is left?\",\"a\":[300,500],\"b\":[40,90],\"ok\":\"{a} − (3 × {b}) = □\",\"no1\":\"({a} − 3) × {b} = □\",\"no2\":\"{a} + (3 × {b}) = □\",\"why\":\"First find the cost of all 3 books. Then take it away from the money he has.\"},{\"t\":\"A class has {a} girls and {b} boys. Each learner gets 4 pencils. How many pencils are needed?\",\"a\":[12,22],\"b\":[11,21],\"ok\":\"({a} + {b}) × 4 = □\",\"no1\":\"{a} + ({b} × 4) = □\",\"no2\":\"({a} + {b}) ÷ 4 = □\",\"why\":\"First find how many learners there are. Every learner gets 4 pencils.\"},{\"t\":\"{a} apples are packed equally into {b} boxes. Then 6 apples are taken out of one box. How many apples are left in that box?\",\"a\":[120,240],\"b\":[6,12],\"div\":1,\"ok\":\"({a} ÷ {b}) − 6 = □\",\"no1\":\"({a} − 6) ÷ {b} = □\",\"no2\":\"({a} × {b}) − 6 = □\",\"why\":\"First share to find how many apples are in one box. Then 6 are taken out of that box.\"},{\"t\":\"Zanele thinks of a number. She multiplies it by {b}. Her answer is {a}. What was her number?\",\"a\":[60,140],\"b\":[4,9],\"div\":1,\"ok\":\"□ × {b} = {a}\",\"no1\":\"{a} × {b} = □\",\"no2\":\"□ ÷ {b} = {a}\",\"why\":\"We do not know the starting number, so the box comes first. The answer is given.\"},{\"t\":\"A bus has {a} passengers. At a stop 14 get off and {b} get on. How many passengers are on the bus now?\",\"a\":[30,60],\"b\":[5,25],\"ok\":\"{a} − 14 + {b} = □\",\"no1\":\"{a} + 14 − {b} = □\",\"no2\":\"{a} − 14 − {b} = □\",\"why\":\"Getting off makes the number smaller. Getting on makes it bigger.\"},{\"t\":\"A farmer has 5 rows with {a} trees each and 2 rows with {b} trees each. How many trees are there?\",\"a\":[12,30],\"b\":[31,45],\"ok\":\"(5 × {a}) + (2 × {b}) = □\",\"no1\":\"7 × ({a} + {b}) = □\",\"no2\":\"(5 + {a}) × (2 + {b}) = □\",\"why\":\"Find the trees in each group of rows. Then add the two answers.\"}]}), document.getElementById('g6-s201')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>First ask: “What do I not know?” That is the box. Then ask: “What happens first?” Put that step in brackets.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Which number sentence fits? “Ayanda buys 6 packs of 12 eggs and 5 eggs break.”",
     "options": [
      "(6 × 12) − 5 = □",
      "(6 × 12) + 5 = □",
      "6 × (12 − 5) = □",
      "(6 + 12) − 5 = □"
     ],
     "answer": 0,
     "topic": "Writing number sentences"
    },
    {
     "type": "mc",
     "text": "Which number sentence fits? “A number divided by 8 gives 15.”",
     "options": [
      "8 ÷ □ = 15",
      "15 ÷ 8 = □",
      "□ × 8 = 15",
      "□ ÷ 8 = 15"
     ],
     "answer": 3,
     "topic": "Writing number sentences"
    },
    {
     "type": "input",
     "text": "There are 250 chairs in the hall. 3 classes of 42 learners each sit down. How many chairs are empty?",
     "answer": "124",
     "topic": "Writing number sentences"
    },
    {
     "type": "input",
     "text": "Write the number that makes both sides equal: 48 + 16 = 8 × □",
     "answer": "8",
     "topic": "Writing number sentences"
    },
    {
     "type": "mc",
     "text": "Which story fits (90 − 30) ÷ 4 = □?",
     "options": [
      "Lindi has R90. She earns R30 and shares it between 4 friends.",
      "Lindi has R90. She shares it between 4 friends and then spends R30.",
      "Lindi has R90. She spends R30 and shares the rest equally between 4 friends.",
      "Lindi has R90. She gives R30 to each of 4 friends."
     ],
     "answer": 2,
     "topic": "Writing number sentences"
    },
    {
     "type": "input",
     "text": "A taxi trip costs R18 for each person. A group pays R144. Solve □ × 18 = 144 to find how many people there are.",
     "answer": "8",
     "topic": "Writing number sentences"
    },
    {
     "type": "mc",
     "text": "Musa saves R35 every week. He already has R90. Which number sentence shows when he will have R300?",
     "options": [
      "300 + 90 = □ × 35",
      "90 + (□ × 35) = 300",
      "(90 + 35) × □ = 300",
      "90 × □ + 35 = 300"
     ],
     "answer": 1,
     "topic": "Writing number sentences"
    },
    {
     "type": "input",
     "text": "A school orders 8 boxes with 24 books each. It shares the books equally between 6 classes. How many books does each class get?",
     "answer": "32",
     "topic": "Writing number sentences"
    }
   ]
  },
  {
   "id": 202,
   "chapter": 2,
   "name": "Order of operations",
   "fullName": "Brackets and the order of operations",
   "lesson": {
    "heading": "Brackets and the order of operations",
    "sub": "Chapter 2 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/traffic-light.webp\" srcset=\"/assets/stickers/traffic-light@2x.webp 2x\" alt=\"\"><p>What is 2 + 3 × 4? One friend says 20 and another says 14. Everyone must follow <strong>the same order</strong>, or the answers will be different.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 The order</div><p><strong>1.</strong> Do what is inside <strong>brackets</strong> first.<br><strong>2.</strong> Then do <strong>× and ÷</strong>, from left to right.<br><strong>3.</strong> Then do <strong>+ and −</strong>, from left to right.<br>So <span class=\"math\">2 + 3 × 4 = 2 + 12 = 14</span>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Worked examples</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">(12 + 8) × 5 = 20 × 5 = 100</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">12 + 8 × 5 = 12 + 40 = 52</span>. Without brackets, × comes first.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><span class=\"math\">60 − 24 ÷ 6 + 3 = 60 − 4 + 3 = 59</span>. The last two steps go from left to right.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span><span class=\"math\">(23 − 7) × (8 ÷ 4) = 16 × 2 = 32</span></span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Where must the brackets go? 5 + 3 × 4 − 2 = 30</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Without brackets: <span class=\"math\">5 + 12 − 2 = 15</span>. That is not 30.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Try brackets in one place at a time. <span class=\"math\">5 + 3 × (4 − 2) = 5 + 6 = 11</span>. Not 30.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><span class=\"math\">(5 + 3) × 4 − 2 = 32 − 2 = 30</span> ✓ So the brackets go around 5 + 3.</span></div></div><div class=\"g4-sim\" id=\"g6-s202\"><h4>🎮 Which Step First?</h4><p class=\"how\">Tap the sign (+, −, × or ÷) that must be done next. Go on until one number is left.</p><div class=\"g4-row\" data-k=\"line\" style=\"align-items:center;gap:6px;min-height:52px\"></div><ul class=\"g4-steps\" data-k=\"log\" style=\"list-style:none;padding-left:0;font-size:18px\"></ul><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const line = q(root, 'line'), log = q(root, 'log'), out = q(root, 'out');\n  let tk = [], slips = 0;\n  const calc = (a, o, b) => o === '+' ? a + b : o === '−' ? a - b : o === '×' ? a * b : a / b;\n  // value of a token list: brackets first, then × and ÷ from left to right, then + and − from left to right\n  function value(t) {\n    t = t.slice(); let c;\n    while ((c = t.indexOf(')')) >= 0) { const s = t.lastIndexOf('(', c); t.splice(s, c - s + 1, value(t.slice(s + 1, c))); }\n    for (const set of ['×÷', '+−']) for (let i = 1; i < t.length;) { if (set.includes(t[i])) t.splice(i - 1, 3, calc(t[i - 1], t[i], t[i + 1])); else i += 2; }\n    return t[0];\n  }\n  function after(i) {\n    const t = tk.slice(); t.splice(i - 1, 3, calc(tk[i - 1], tk[i], tk[i + 1]));\n    const k = i - 1; if (t[k - 1] === '(' && t[k + 1] === ')') { t.splice(k + 1, 1); t.splice(k - 1, 1); }\n    return t;\n  }\n  const isNum = x => typeof x === 'number';\n  const ok = i => isNum(tk[i - 1]) && isNum(tk[i + 1]) && value(after(i)) === value(tk);\n  const text = t => t.map(x => isNum(x) ? fmt(x) : x).join(' ').replace(/\\( /g, '(').replace(/ \\)/g, ')');\n  function draw() {\n    line.innerHTML = tk.map((x, i) => isNum(x) ? '<span class=\"g4-big\" style=\"font-size:26px\">' + fmt(x) + '</span>' : x === '(' || x === ')' ? '<span style=\"font-size:32px;font-weight:300\">' + x + '</span>' :\n      '<button class=\"g4-btn\" data-i=\"' + i + '\" aria-label=\"' + L.op[x] + '\" style=\"font-size:22px;padding:4px 11px;min-width:40px\">' + x + '</button>').join('');\n  }\n  function fresh() {\n    const r = rnd, a = r(2, 9), b = r(2, 9), c = r(2, 9), d = r(3, 9), k = r(0, 6);\n    tk = k === 0 ? [r(20, 60), '+', a, '×', b] : k === 1 ? ['(', r(11, 30), '+', b, ')', '×', c] : k === 2 ? [(a + 10) * 10, '−', b, '×', c, '+', d] :\n      k === 3 ? [a * b, '÷', b, '+', c, '×', d] : k === 4 ? [c, '×', '(', b + d + 2, '−', b, ')', '+', r(10, 40)] : k === 5 ? [r(60, 99), '−', '(', r(10, 25), '+', r(5, 20), ')', '−', a] : ['(', c * (d + 8) - b, '+', b, ')', '÷', c, '×', a];\n    slips = 0; log.innerHTML = '<li>' + text(tk) + '</li>'; draw(); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.i === undefined) return;\n    const i = +b.dataset.i;\n    if (!ok(i)) {\n      slips++; out.className = 'g4-out bad';\n      out.innerHTML = tk.includes('(') ? L.bracket : '+−'.includes(tk[i]) && tk.some(x => x === '×' || x === '÷') ? L.times : L.left; return;\n    }\n    const said = fmt(tk[i - 1]) + ' ' + tk[i] + ' ' + fmt(tk[i + 1]) + ' = ' + fmt(calc(tk[i - 1], tk[i], tk[i + 1]));\n    tk = after(i); log.innerHTML += '<li>= ' + text(tk) + '</li>'; draw();\n    out.className = 'g4-out good'; out.innerHTML = tk.length === 1 ? L.done(fmt(tk[0]), slips) : L.step(said);\n  });\n  fresh();\n})(__rev({\"op\":{\"+\":\"add\",\"−\":\"subtract\",\"×\":\"multiply\",\"÷\":\"divide\"},\"ask\":\"Which sign do you do first? Tap it.\",\"bracket\":\"Look at the brackets. Do the step inside the brackets first.\",\"times\":\"There is still a × or a ÷. Do that before + and −.\",\"left\":\"These steps are equally strong, so work from <b>left to right</b>.\",\"step\":{\"__fn\":\"s => 'Yes: ' + s + '. What comes next?'\"},\"done\":{\"__fn\":\"(v, n) => 'The answer is <b>' + v + '</b>. ' + (n ? 'Try another one and see if you can do it with no wrong taps.' : 'Every step was in the right order!')\"}}), document.getElementById('g6-s202')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Write one step on each line. Copy the parts you have not done yet, so nothing gets lost.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "What is the first step in 50 − 6 × 7?",
     "options": [
      "50 − 6",
      "6 × 7",
      "50 × 7",
      "50 − 7"
     ],
     "answer": 1,
     "topic": "Order of operations"
    },
    {
     "type": "input",
     "text": "Work out: 18 + 6 × 5",
     "answer": "48",
     "topic": "Order of operations"
    },
    {
     "type": "input",
     "text": "Work out: (18 + 6) × 5",
     "answer": "120",
     "topic": "Order of operations"
    },
    {
     "type": "input",
     "text": "Work out: (88 ÷ 4) − (88 ÷ 11)",
     "answer": "14",
     "topic": "Order of operations"
    },
    {
     "type": "input",
     "text": "Work out: 100 − 45 ÷ 9 + 7",
     "answer": "102",
     "topic": "Order of operations"
    },
    {
     "type": "mc",
     "text": "Which number sentence is true?",
     "options": [
      "20 − 8 ÷ 4 = 18",
      "5 × 4 + 6 = 50",
      "4 + 2 × 7 = 42",
      "30 − 12 − 8 = 26"
     ],
     "answer": 0,
     "topic": "Order of operations"
    },
    {
     "type": "mc",
     "text": "Where must the brackets go to make this true? 9 + 3 × 6 − 4 = 15",
     "options": [
      "(9 + 3) × 6 − 4",
      "9 + (3 × 6) − 4",
      "(9 + 3) × (6 − 4)",
      "9 + 3 × (6 − 4)"
     ],
     "answer": 3,
     "topic": "Order of operations"
    },
    {
     "type": "input",
     "text": "A ticket costs R65 for an adult and R40 for a child. Find the cost for 2 adults and 3 children: 2 × 65 + 3 × 40",
     "answer": "R250",
     "topic": "Order of operations"
    }
   ]
  },
  {
   "id": 203,
   "chapter": 2,
   "name": "Clever calculating",
   "fullName": "Swap, regroup and break up numbers",
   "lesson": {
    "heading": "Swap, regroup and break up numbers",
    "sub": "Chapter 2 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/bulb.webp\" srcset=\"/assets/stickers/bulb@2x.webp 2x\" alt=\"\"><p>25 × 17 × 4 looks hard. But 25 × 4 = 100, so the answer is 1&nbsp;700. Good calculators look for an <strong>easier way</strong> first.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Three things you may do</div><p><strong>Swap</strong> (+ and ×): <span class=\"math\">37 × 9 = 9 × 37</span><br><strong>Regroup</strong> (+ and ×): <span class=\"math\">(18 × 4) × 5 = 18 × (4 × 5)</span><br><strong>Break up</strong>: <span class=\"math\">6 × 43 = (6 × 40) + (6 × 3)</span><br>You may <strong>not</strong> swap or regroup with − and ÷: 8 − 5 is not the same as 5 − 8.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 0 and 1</div><p>Add or subtract 0: the number stays the same. Multiply or divide by 1: the number stays the same. Multiply by 0: the answer is 0. A number divided by itself is 1.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Break up 25 × 27<svg viewBox=\"0 0 320 190\" style=\"display:block;width:100%;max-width:320px;margin:10px 0\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"50\" y=\"34\" width=\"180\" height=\"100\" fill=\"#f59e0b\" fill-opacity=\".35\"/><rect x=\"230\" y=\"34\" width=\"70\" height=\"100\" fill=\"#38bdf8\" fill-opacity=\".35\"/><rect x=\"50\" y=\"134\" width=\"180\" height=\"46\" fill=\"#84cc16\" fill-opacity=\".35\"/><rect x=\"230\" y=\"134\" width=\"70\" height=\"46\" fill=\"#f472b6\" fill-opacity=\".35\"/></g><g font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\"><text x=\"140\" y=\"26\">20</text><text x=\"265\" y=\"26\">7</text><text x=\"26\" y=\"92\">20</text><text x=\"26\" y=\"164\">5</text><text x=\"140\" y=\"92\">400</text><text x=\"265\" y=\"92\">140</text><text x=\"140\" y=\"164\">100</text><text x=\"265\" y=\"164\">?</text></g></svg></div><div class=\"example-step\"><span class=\"step-num\">1</span><span>25 = 20 + 5 and 27 = 20 + 7, so the rectangle has four parts.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">20 × 20 = 400; 20 × 7 = 140; 5 × 20 = 100; 5 × 7 = 35</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><span class=\"math\">400 + 140 + 100 + 35 = 675</span></span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>So <span class=\"math\">25 × 27 = 675</span>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ A number that is almost round</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>7 × 98: 98 is 2 less than 100. Work out <span class=\"math\">7 × 100 = 700</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>That is 2 groups of 7 too many, so take them away: <span class=\"math\">700 − 7 × 2 = 700 − 14 = 686</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>29 × 16: 29 is 1 less than 30. <span class=\"math\">30 × 16 = 480</span>. That is one group of 16 too many: <span class=\"math\">480 − 16 = 464</span>.</span></div></div><div class=\"g4-sim\" id=\"g6-s203\"><h4>🎮 Break-up Rectangle</h4><p class=\"how\">Each number is broken up into tens and units. Fill in the four parts. Then add them.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:21px\"></div><div data-k=\"box\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const box = q(root, 'box'), out = q(root, 'out'), task = q(root, 'task');\n  let A = [20, 5], B = [20, 7];\n  function fresh() {\n    A = [rnd(1, 6) * 10, rnd(2, 9)]; B = [rnd(1, 5) * 10, rnd(2, 9)];\n    const inp = (k, w, lab) => '<input class=\"g4-input\" data-p=\"' + k + '\" inputmode=\"numeric\" aria-label=\"' + lab + '\" style=\"width:' + w + ';min-width:0;font-size:20px;text-align:center\">';\n    const cell = (r, c, col) => '<div style=\"background:' + col + ';border:2px solid rgba(226,232,240,.5);padding:12px 4px;text-align:center\"><div style=\"font-size:15px;margin-bottom:4px\">' + A[r] + ' × ' + B[c] + '</div>' + inp(r * 2 + c, '84px', A[r] + ' × ' + B[c]) + '</div>';\n    const head = v => '<div style=\"text-align:center;font-weight:900;font-size:22px;align-self:center\">' + v + '</div>';\n    task.innerHTML = (A[0] + A[1]) + ' × ' + (B[0] + B[1]) + ' = (' + A[0] + ' + ' + A[1] + ') × (' + B[0] + ' + ' + B[1] + ')';\n    box.innerHTML = '<div style=\"display:grid;grid-template-columns:34px 1.3fr 1fr;max-width:380px;margin:8px auto\">' + head('×') + head(B[0]) + head(B[1]) +\n      head(A[0]) + cell(0, 0, 'rgba(245,158,11,.22)') + cell(0, 1, 'rgba(56,189,248,.18)') + head(A[1]) + cell(1, 0, 'rgba(158,212,60,.18)') + cell(1, 1, 'rgba(244,114,182,.18)') + '</div>' +\n      '<div class=\"g4-row\" style=\"align-items:center;justify-content:center\"><b>' + L.total + '</b>' + inp(4, '120px', L.total) + '</div>';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const want = [A[0] * B[0], A[0] * B[1], A[1] * B[0], A[1] * B[1]]; want.push(want.reduce((s, v) => s + v, 0));\n    let bad = -1;\n    want.forEach((w, i) => { const el = box.querySelector('[data-p=\"' + i + '\"]'), ok = num(el.value) === w; el.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && bad < 0) bad = i; });\n    out.className = 'g4-out ' + (bad < 0 ? 'good' : 'bad');\n    out.innerHTML = bad < 0 ? L.good(want.slice(0, 4).map(fmt).join(' + '), fmt(want[4])) : bad === 4 ? L.badSum : L.bad(A[bad >> 1], B[bad % 2]);\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"total\":\"Total\",\"ask\":\"Fill in all five answers, then tap Check.\",\"good\":{\"__fn\":\"(p, t) => 'Correct! ' + p + ' = <b>' + t + '</b>'\"},\"badSum\":\"The four parts are right. Add them again to find the total.\",\"bad\":{\"__fn\":\"(a, b) => 'Look at ' + a + ' × ' + b + '. Think of the times table first, then count the zeros.'\"}}), document.getElementById('g6-s203')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Look for friendly pairs: 25 × 4 = 100, 5 × 20 = 100, 2 × 50 = 100 and 125 × 8 = 1 000.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Which one is equal to 46 × 19?",
     "options": [
      "(40 × 19) + 6",
      "46 × 10 + 9",
      "19 × 46",
      "46 + 19"
     ],
     "answer": 2,
     "topic": "Clever calculating"
    },
    {
     "type": "input",
     "text": "Use an easy pair to work out 25 × 13 × 4.",
     "answer": "1 300",
     "topic": "Clever calculating"
    },
    {
     "type": "input",
     "text": "Fill in the missing number: 7 × 58 = (7 × 50) + (7 × □)",
     "answer": "8",
     "topic": "Clever calculating"
    },
    {
     "type": "input",
     "text": "The rectangle shows 43 × 26. What number must replace the question mark?<svg viewBox=\"0 0 320 190\" style=\"display:block;width:100%;max-width:320px;margin:10px 0\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"50\" y=\"34\" width=\"180\" height=\"100\" fill=\"#f59e0b\" fill-opacity=\".35\"/><rect x=\"230\" y=\"34\" width=\"70\" height=\"100\" fill=\"#38bdf8\" fill-opacity=\".35\"/><rect x=\"50\" y=\"134\" width=\"180\" height=\"46\" fill=\"#84cc16\" fill-opacity=\".35\"/><rect x=\"230\" y=\"134\" width=\"70\" height=\"46\" fill=\"#f472b6\" fill-opacity=\".35\"/></g><g font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\"><text x=\"140\" y=\"26\">20</text><text x=\"265\" y=\"26\">6</text><text x=\"26\" y=\"92\">40</text><text x=\"26\" y=\"164\">3</text><text x=\"140\" y=\"92\">800</text><text x=\"265\" y=\"92\">240</text><text x=\"140\" y=\"164\">60</text><text x=\"265\" y=\"164\">?</text></g></svg>",
     "answer": "18",
     "topic": "Clever calculating"
    },
    {
     "type": "mc",
     "text": "Which one is equal to 39 × 14?",
     "options": [
      "39 × (10 × 4)",
      "(30 × 10) + (9 × 4)",
      "(40 × 14) − 14",
      "(40 × 14) − 1"
     ],
     "answer": 2,
     "topic": "Clever calculating"
    },
    {
     "type": "mc",
     "text": "Which number sentence is NOT true?",
     "options": [
      "9 × 32 = (9 × 30) + (9 × 2)",
      "(40 ÷ 8) ÷ 2 = 40 ÷ (8 ÷ 2)",
      "(17 + 28) + 12 = 17 + (28 + 12)",
      "(6 × 5) × 8 = 6 × (5 × 8)"
     ],
     "answer": 1,
     "topic": "Clever calculating"
    },
    {
     "type": "input",
     "text": "Work out 8 × 99 in a clever way.",
     "answer": "792",
     "topic": "Clever calculating"
    },
    {
     "type": "input",
     "text": "Busi packs 12 rows of 35 tiles in the morning and 8 rows of 35 tiles in the afternoon. How many tiles does she pack altogether?",
     "answer": "700",
     "topic": "Clever calculating"
    }
   ]
  },
  {
   "id": 204,
   "chapter": 2,
   "name": "Solving number sentences",
   "fullName": "Solving number sentences with inverse operations",
   "lesson": {
    "heading": "Solving number sentences with inverse operations",
    "sub": "Chapter 2 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/magnet.webp\" srcset=\"/assets/stickers/magnet@2x.webp 2x\" alt=\"\"><p>You tie your shoe, then you untie it. In Mathematics we can also <strong>undo</strong> a step. Undoing helps us to find the number in the box.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Inverse operations</div><p>Inverse operations undo each other. <strong>+ undoes −</strong> and <strong>× undoes ÷</strong>.<br>So 38 ÷ 2 × 2 = 38, and 79 − 4 + 4 = 79.<br>If there are two steps, undo the <strong>last step first</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Solve (□ × 6) + 18 = 102</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The last step was + 18. Undo it: <span class=\"math\">102 − 18 = 84</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The step before was × 6. Undo it: <span class=\"math\">84 ÷ 6 = 14</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>So □ = 14.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Check by putting 14 in the box: <span class=\"math\">(14 × 6) + 18 = 84 + 18 = 102</span> ✓</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Try and improve</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>You can also guess a number, test it, and then make a better guess.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Solve 7 × □ − 5 = 100. Try 10: <span class=\"math\">7 × 10 − 5 = 65</span>. Too small.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Try 16: <span class=\"math\">7 × 16 − 5 = 107</span>. A little too big.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Try 15: <span class=\"math\">7 × 15 − 5 = 100</span> ✓ So □ = 15.</span></div></div><div class=\"g4-sim\" id=\"g6-s204\"><h4>🎮 Undo Machine</h4><p class=\"how\">A number went into the machine on the left. You see only what came out. Undo the steps, one by one, to find the number.</p><div class=\"g4-row\" data-k=\"chain\" style=\"align-items:center;gap:6px\"></div><div class=\"g4-row\" data-k=\"pad\"></div><ul class=\"g4-steps\" data-k=\"log\" style=\"list-style:none;padding-left:0;font-size:18px\"></ul><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt, shuffle } = window.G4;\n  const chain = q(root, 'chain'), pad = q(root, 'pad'), log = q(root, 'log'), out = q(root, 'out');\n  const INV = { '+': '−', '−': '+', '×': '÷', '÷': '×' };\n  const calc = (a, [o, n]) => o === '+' ? a + n : o === '−' ? a - n : o === '×' ? a * n : a / n;\n  let x = 0, steps = [], left = 0, now = 0;\n  const arrow = '<span aria-hidden=\"true\" style=\"opacity:.85\">→</span>';\n  const box = (h, on) => '<span style=\"border:2px solid ' + (on ? '#9ed43c' : 'rgba(226,232,240,.45)') + ';border-radius:8px;padding:5px 9px;font-size:20px;font-weight:800;white-space:nowrap\">' + h + '</span>';\n  function draw() {\n    chain.innerHTML = box(left ? '□' : fmt(x), !left) + steps.map((s, i) => arrow + box(s[0] + ' ' + s[1], i >= left) + (i === steps.length - 1 ? arrow + '<span class=\"g4-big\" style=\"font-size:24px\">' + fmt(steps.reduce(calc, x)) + '</span>' : '')).join('');\n  }\n  function fresh() {\n    const m = rnd(3, 9), c = rnd(6, 40), p = rnd(2, 12); x = rnd(6, 25);\n    const k = rnd(0, 3);\n    steps = k === 0 ? [['×', m], ['+', c]] : k === 1 ? [['+', p], ['×', m]] : k === 2 ? [['×', m], ['−', Math.min(c, x * m - 5)]] : [['+', p], ['×', m], ['−', Math.min(c, (x + p) * m - 5)]];\n    left = steps.length; now = steps.reduce(calc, x); log.innerHTML = '';\n    const all = steps.flatMap(s => [[s[0], s[1]], [INV[s[0]], s[1]]]);\n    pad.innerHTML = shuffle(all).map(s => '<button class=\"g4-btn\" data-o=\"' + s[0] + '\" data-n=\"' + s[1] + '\">' + s[0] + ' ' + s[1] + '</button>').join('');\n    draw(); out.className = 'g4-out'; out.innerHTML = L.ask(fmt(now));\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.k === 'new') return fresh();\n    if (!b.dataset.o || !left) return;\n    const s = steps[left - 1], o = b.dataset.o, n = +b.dataset.n;\n    if (o !== INV[s[0]] || n !== s[1]) {\n      const inv = steps.some(t => INV[t[0]] === o && t[1] === n);\n      out.className = 'g4-out bad'; out.innerHTML = inv ? L.order(s[0] + ' ' + s[1]) : L.same(s[0] + ' ' + s[1]); return;\n    }\n    const was = now; now = calc(now, [o, n]); left--;\n    log.innerHTML += '<li>' + fmt(was) + ' ' + o + ' ' + n + ' = ' + fmt(now) + '</li>'; draw();\n    out.className = 'g4-out good';\n    if (left) { out.innerHTML = L.step(s[0] + ' ' + s[1], fmt(now)); return; }\n    let v = x, chk = ''; steps.forEach(t => { const w = calc(v, t); chk += (chk ? '; ' : '') + fmt(v) + ' ' + t[0] + ' ' + t[1] + ' = ' + fmt(w); v = w; });\n    out.innerHTML = L.done(fmt(x), chk);\n  });\n  fresh();\n})(__rev({\"ask\":{\"__fn\":\"n => 'Start at <b>' + n + '</b>. Which button undoes the <b>last</b> step of the machine?'\"},\"same\":{\"__fn\":\"s => 'That does not undo the step <b>' + s + '</b>. Use the inverse operation: + and −, or × and ÷.'\"},\"order\":{\"__fn\":\"s => 'That is an inverse, but not yet! The last step was <b>' + s + '</b>. Undo it first.'\"},\"step\":{\"__fn\":\"(s, v) => 'Good. You undid ' + s + ' and you are at ' + v + '. Now undo the step before it.'\"},\"done\":{\"__fn\":\"(x, c) => 'The number was <b>' + x + '</b>.<br>Check: ' + c + ' ✓'\"}}), document.getElementById('g6-s204')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Always put your answer back in the box and work it out. If both sides are equal, your answer is right.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Which step undoes × 12?",
     "options": [
      "÷ 12",
      "− 12",
      "+ 12",
      "× 12"
     ],
     "answer": 0,
     "topic": "Solving number sentences"
    },
    {
     "type": "input",
     "text": "Solve: □ − 260 = 415",
     "answer": "675",
     "topic": "Solving number sentences"
    },
    {
     "type": "input",
     "text": "Solve: □ ÷ 7 = 25",
     "answer": "175",
     "topic": "Solving number sentences"
    },
    {
     "type": "input",
     "text": "What is 7 997 ÷ 6 × 6? Do not use long division.",
     "answer": "7 997",
     "topic": "Solving number sentences"
    },
    {
     "type": "input",
     "text": "Solve: (□ × 5) − 20 = 80",
     "answer": "20",
     "topic": "Solving number sentences"
    },
    {
     "type": "input",
     "text": "Solve: (□ + 9) × 4 = 100",
     "answer": "16",
     "topic": "Solving number sentences"
    },
    {
     "type": "mc",
     "text": "Palesa tries □ = 12 in 9 × □ + 4 = 130. What must she do next?",
     "options": [
      "Stop, because 12 is right.",
      "Change the 9.",
      "Try a smaller number.",
      "Try a bigger number."
     ],
     "answer": 3,
     "topic": "Solving number sentences"
    },
    {
     "type": "input",
     "text": "I think of a number. I multiply it by 8, and then I add 14. The answer is 206. What is my number?",
     "answer": "24",
     "topic": "Solving number sentences"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 2,
  "chapterName": "Number Sentences",
  "topics": [
   {
    "name": "Writing number sentences",
    "questions": [
     {
      "num": "1",
      "text": "Write a number sentence with □ for each problem. Then solve it.",
      "parts": [
       {
        "label": "a)",
        "text": "A shop has 480 cool drinks. It sells 7 boxes of 24. How many are left?",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "A rope of 96 m is cut into 8 equal pieces. 3 m is then cut off one piece. How long is that piece now?",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "I multiply a number by 9 and get 135.",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Write a story for this number sentence and solve it: (15 + 25) × 3 = □",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     },
     {
      "num": "3",
      "text": "Fill in the missing number so that both sides are equal.",
      "parts": [
       {
        "label": "a)",
        "text": "120 − 45 = 5 × □",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "□ + 36 = 9 × 11",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Order of operations",
    "questions": [
     {
      "num": "4",
      "text": "Work out. Show every step.",
      "parts": [
       {
        "label": "a)",
        "text": "12 − (4 + 2) + 5",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "(79 + 21) ÷ 2",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "7 × 8 − 36 ÷ 4",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "(45 − 17) × (30 ÷ 6)",
        "marks": 2
       }
      ]
     },
     {
      "num": "5",
      "text": "Write brackets in the right place to make each number sentence true.",
      "parts": [
       {
        "label": "a)",
        "text": "8 × 5 + 4 = 72",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "60 ÷ 3 + 7 = 6",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "25 − 10 + 5 × 2 = 40",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "Naledi says 40 − 10 × 3 = 90. What mistake did she make? Write the right answer.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Clever calculating",
    "questions": [
     {
      "num": "7",
      "text": "Work out in the easiest way. Show what you did.",
      "parts": [
       {
        "label": "a)",
        "text": "5 × 37 × 20",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "68 + 47 + 32",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "125 × 9 × 8",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "6 × 98",
        "marks": 2
       }
      ]
     },
     {
      "num": "8",
      "text": "Draw a rectangle with four parts to work out each product.",
      "parts": [
       {
        "label": "a)",
        "text": "34 × 26",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "43 × 18",
        "marks": 3
       }
      ]
     },
     {
      "num": "9",
      "text": "Write only the answer.",
      "parts": [
       {
        "label": "a)",
        "text": "67 154 ÷ 67 154",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "8 906 × 0",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "92 × 1",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "6 997 + 6 − 6",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Solving number sentences",
    "questions": [
     {
      "num": "10",
      "text": "Solve. Check your answer by putting it in the box.",
      "parts": [
       {
        "label": "a)",
        "text": "□ + 1 250 = 3 000",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "□ ÷ 12 = 30",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "(□ × 9) + 10 = 100",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "(□ − 5) × 6 = 72",
        "marks": 2
       }
      ]
     },
     {
      "num": "11",
      "text": "Use × to find each ÷ answer.",
      "parts": [
       {
        "label": "a)",
        "text": "175 ÷ 7 = □ because 7 × □ = 175",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "216 ÷ 9 = □ because 9 × □ = 216",
        "marks": 1
       }
      ]
     },
     {
      "num": "12",
      "text": "Four friends share the cost of a gift equally. Each one also pays R15 for a card. Each friend pays R70 altogether. Write a number sentence and find the price of the gift.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 4
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 2,
  "chapterName": "Chapter 2 — Number Sentences",
  "topics": [
   {
    "name": "Writing number sentences",
    "answers": [
     {
      "num": "Q1a",
      "ans": "480 − (7 × 24) = 312",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "(96 ÷ 8) − 3 = 9",
      "note": "The piece is 9 m long."
     },
     {
      "num": "Q1c",
      "ans": "□ × 9 = 135; □ = 15",
      "note": ""
     },
     {
      "num": "Q2",
      "ans": "120",
      "note": "Any story where 15 and 25 are added first and the total is taken 3 times."
     },
     {
      "num": "Q3a",
      "ans": "15",
      "note": "75 = 5 × 15"
     },
     {
      "num": "Q3b",
      "ans": "63",
      "note": "99 − 36 = 63"
     }
    ]
   },
   {
    "name": "Order of operations",
    "answers": [
     {
      "num": "Q4a",
      "ans": "11",
      "note": "12 − 6 + 5 = 11"
     },
     {
      "num": "Q4b",
      "ans": "50",
      "note": "100 ÷ 2 = 50"
     },
     {
      "num": "Q4c",
      "ans": "47",
      "note": "56 − 9 = 47"
     },
     {
      "num": "Q4d",
      "ans": "140",
      "note": "28 × 5 = 140"
     },
     {
      "num": "Q5a",
      "ans": "8 × (5 + 4) = 72",
      "note": ""
     },
     {
      "num": "Q5b",
      "ans": "60 ÷ (3 + 7) = 6",
      "note": ""
     },
     {
      "num": "Q5c",
      "ans": "(25 − 10 + 5) × 2 = 40",
      "note": ""
     },
     {
      "num": "Q6",
      "ans": "10",
      "note": "She subtracted first. × comes first: 40 − 30 = 10."
     }
    ]
   },
   {
    "name": "Clever calculating",
    "answers": [
     {
      "num": "Q7a",
      "ans": "3 700",
      "note": "5 × 20 = 100; 100 × 37 = 3 700"
     },
     {
      "num": "Q7b",
      "ans": "147",
      "note": "68 + 32 = 100; 100 + 47 = 147"
     },
     {
      "num": "Q7c",
      "ans": "9 000",
      "note": "125 × 8 = 1 000; 1 000 × 9 = 9 000"
     },
     {
      "num": "Q7d",
      "ans": "588",
      "note": "(6 × 100) − (6 × 2) = 588"
     },
     {
      "num": "Q8a",
      "ans": "884",
      "note": "600 + 180 + 80 + 24 = 884"
     },
     {
      "num": "Q8b",
      "ans": "774",
      "note": "400 + 320 + 30 + 24 = 774"
     },
     {
      "num": "Q9a",
      "ans": "1",
      "note": ""
     },
     {
      "num": "Q9b",
      "ans": "0",
      "note": ""
     },
     {
      "num": "Q9c",
      "ans": "92",
      "note": ""
     },
     {
      "num": "Q9d",
      "ans": "6 997",
      "note": ""
     }
    ]
   },
   {
    "name": "Solving number sentences",
    "answers": [
     {
      "num": "Q10a",
      "ans": "1 750",
      "note": "1 750 + 1 250 = 3 000"
     },
     {
      "num": "Q10b",
      "ans": "360",
      "note": "360 ÷ 12 = 30"
     },
     {
      "num": "Q10c",
      "ans": "10",
      "note": "10 × 9 + 10 = 100"
     },
     {
      "num": "Q10d",
      "ans": "17",
      "note": "(17 − 5) × 6 = 72"
     },
     {
      "num": "Q11a",
      "ans": "25",
      "note": ""
     },
     {
      "num": "Q11b",
      "ans": "24",
      "note": ""
     },
     {
      "num": "Q12",
      "ans": "R220",
      "note": "(□ ÷ 4) + 15 = 70; 70 − 15 = 55; 55 × 4 = 220"
     }
    ]
   }
  ]
 }
});
