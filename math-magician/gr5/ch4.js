// Math Magician — Grade 5, Chapter 4 (Number Sentences)
// Generated from one bilingual source (scripts/math-gr5/gen_ch4.js); edit both languages there.
MathMagician.registerChapter(4, {
 "topics": [
  {
   "id": 401,
   "chapter": 4,
   "name": "Write a number sentence",
   "fullName": "Writing number sentences for problems",
   "lesson": {
    "heading": "Writing number sentences for problems",
    "sub": "Chapter 4 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/child.webp\" srcset=\"/assets/stickers/child@2x.webp 2x\" alt=\"\"><p>A <strong>number sentence</strong> tells a story with numbers and signs. A box <strong>□</strong> stands for the number we are looking for.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ From story to number sentence</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Sipho has 245 stickers. He gets some more and now has 400. → <span class=\"math\">245 + □ = 400</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>4 boxes each hold 36 eggs. How many eggs? → <span class=\"math\">4 × 36 = □</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>R480 is shared equally among 6 friends. → <span class=\"math\">480 ÷ 6 = □</span></span></div></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Words that help</div><p>\"more\", \"altogether\", \"total\" → +. \"left\", \"spent\", \"difference\" → −. \"each\", \"groups of\", \"times\" → ×. \"share equally\", \"how many groups\" → ÷. But always think about the story, not only the words.</p></div><div class=\"g4-sim\" id=\"g5-s401\"><h4>🎮 Story to Sentence</h4><p class=\"how\">The box □ stands for the number you do not know yet.</p><p data-k=\"story\" style=\"font-size:20px;line-height:1.5;margin:6px 0\"></p><div class=\"g4-row\" data-k=\"opts\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt, shuffle } = window.G4;\n  const story = q(root, 'story'), opts = q(root, 'opts'), out = q(root, 'out');\n  let right = '', why = '', done = false;\n  function fresh() {\n    const it = L.items[rnd(0, L.items.length - 1)];\n    const b = rnd(it.b[0], it.b[1]), a = it.div ? b * rnd(Math.ceil(it.a[0] / b), Math.floor(it.a[1] / b)) : rnd(it.a[0], it.a[1]);\n    const A = fmt(a), B = fmt(b);\n    story.textContent = it.t.replace('{a}', A).replace('{b}', B);\n    // each item lists its right sentence and two wrong ones as templates\n    const fill = s => s.replace(/\\{a\\}/g, A).replace(/\\{b\\}/g, B);\n    right = fill(it.ok); why = it.why;\n    const all = shuffle([right, fill(it.no1), fill(it.no2)]);\n    opts.innerHTML = all.map(s => '<button class=\"g4-btn ghost\" data-s=\"' + s + '\" style=\"font-size:20px\">' + s + '</button>').join('');\n    done = false; out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'new') return fresh();\n    if (t.dataset.s === undefined || done) return;\n    const ok = t.dataset.s === right;\n    t.setAttribute('aria-pressed', 'true');\n    if (ok) done = true;\n    out.className = 'g4-out ' + (ok ? 'good' : 'bad');\n    out.innerHTML = ok ? L.good(right, why) : L.bad(why);\n  });\n  fresh();\n})(__rev({\"items\":[{\"t\":\"Thabo has {a} marbles. He wins {b} more. How many marbles does he have now?\",\"ok\":\"{a} + {b} = □\",\"no1\":\"{a} − {b} = □\",\"no2\":\"{a} × {b} = □\",\"why\":\"\\\"Wins more\\\" makes the number bigger, so add.\",\"a\":[120,480],\"b\":[25,95]},{\"t\":\"A tank holds {a} litres of water. {b} litres are used. How much water is left?\",\"ok\":\"{a} − {b} = □\",\"no1\":\"{a} + {b} = □\",\"no2\":\"{b} − {a} = □\",\"why\":\"Water is used up, so take the used part away from the full tank.\",\"a\":[500,900],\"b\":[120,450]},{\"t\":\"There are {a} classes with {b} learners in each class. How many learners are there altogether?\",\"ok\":\"{a} × {b} = □\",\"no1\":\"{a} + {b} = □\",\"no2\":\"{b} ÷ {a} = □\",\"why\":\"Equal groups: multiply the number of groups by the number in each group.\",\"a\":[3,9],\"b\":[24,38]},{\"t\":\"{a} sweets are shared equally among {b} children. How many sweets does each child get?\",\"ok\":\"{a} ÷ {b} = □\",\"no1\":\"{b} ÷ {a} = □\",\"no2\":\"{a} × {b} = □\",\"why\":\"Sharing equally: divide the total by the number of children.\",\"a\":[120,240],\"b\":[3,6],\"div\":true},{\"t\":\"Lerato had some money. She spent R{b} and now has R{a} left. How much money did she have at first?\",\"ok\":\"□ − {b} = {a}\",\"no1\":\"{a} − {b} = □\",\"no2\":\"□ + {a} = {b}\",\"why\":\"The unknown is the money at the start: start − spent = left.\",\"a\":[40,99],\"b\":[15,60]}],\"ask\":\"Read the story. Tap the number sentence that matches it.\",\"good\":{\"__fn\":\"(s, why) => 'Yes! <b>' + s + '</b>. ' + why\"},\"bad\":{\"__fn\":\"why => 'Not this one. ' + why\"}}), document.getElementById('g5-s401')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>A story can need two steps: \"52 passengers; 17 get off and 9 get on\" → <span class=\"math\">52 − 17 + 9 = □</span>.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Naledi has 385 beads. She gets some more and now has 620. Which number sentence fits?",
     "options": [
      "385 + □ = 620",
      "385 − □ = 620",
      "620 + 385 = □",
      "385 × □ = 620"
     ],
     "answer": 0,
     "topic": "Write a number sentence"
    },
    {
     "type": "mc",
     "text": "7 trays each hold 24 seedlings. Which number sentence gives the total number of seedlings?",
     "options": [
      "24 ÷ 7 = □",
      "24 − 7 = □",
      "7 + 24 = □",
      "7 × 24 = □"
     ],
     "answer": 3,
     "topic": "Write a number sentence"
    },
    {
     "type": "mc",
     "text": "R350 is shared equally among 5 friends. Which number sentence fits?",
     "options": [
      "350 × 5 = □",
      "5 ÷ 350 = □",
      "350 ÷ 5 = □",
      "350 − 5 = □"
     ],
     "answer": 2,
     "topic": "Write a number sentence"
    },
    {
     "type": "input",
     "text": "A bus has 52 passengers. At a stop, 17 get off and 9 get on: 52 − 17 + 9 = □. How many passengers are on the bus now?",
     "answer": "44",
     "topic": "Write a number sentence"
    },
    {
     "type": "mc",
     "text": "Which story fits 150 − □ = 85?",
     "options": [
      "A rope was 150 cm long. A piece was cut off and 85 cm is left.",
      "One rope is 150 cm and another is 85 cm. How long are they together?",
      "150 ropes are tied into bundles of 85."
     ],
     "answer": 0,
     "topic": "Write a number sentence"
    },
    {
     "type": "input",
     "text": "Mpho thinks of a number and multiplies it by 6. The answer is 84. What is the number?",
     "answer": "14",
     "topic": "Write a number sentence"
    },
    {
     "type": "input",
     "text": "A shop sells 3 loaves of bread for R45. Write a number sentence on paper. Then type only the price of one loaf.",
     "answer": "R15",
     "topic": "Write a number sentence"
    },
    {
     "type": "input",
     "text": "Ayesha has R250. She buys 3 books at R65 each. How much money does she have left?",
     "answer": "R55",
     "topic": "Write a number sentence"
    }
   ]
  },
  {
   "id": 402,
   "chapter": 4,
   "name": "Find the missing number",
   "fullName": "Solving number sentences and checking by substitution",
   "lesson": {
    "heading": "Solving number sentences and checking by substitution",
    "sub": "Chapter 4 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/scales.webp\" srcset=\"/assets/stickers/scales@2x.webp 2x\" alt=\"\"><p>To solve a number sentence, find the number that makes <strong>both sides equal</strong>. Sometimes you can see it at once; sometimes you guess and improve.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ By inspection (just look)</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">63 − 63 = □</span> → □ = 0</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">7&nbsp;654 − □ = 7&nbsp;654</span> → □ = 0: taking away 0 changes nothing.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><span class=\"math\">□ × 1 = 345</span> → □ = 345: multiplying by 1 changes nothing.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ By trial and improvement: 7 × □ + 15 = 113</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Try 10: <span class=\"math\">7 × 10 + 15 = 85</span>. Too small.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Try 15: <span class=\"math\">7 × 15 + 15 = 120</span>. Too big.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Try 14: <span class=\"math\">7 × 14 + 15 = 98 + 15 = 113</span> ✓</span></div></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Check by substitution</div><p><strong>Substitute</strong> means put your answer in place of the box and calculate. If both sides are equal, your answer is right.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Undo the steps, the last step first</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>I think of a number. I multiply it by 3 and then add 10. The answer is 52. So <span class=\"math\">3 × □ + 10 = 52</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The last step was + 10, so undo it first: <span class=\"math\">52 − 10 = 42</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Then undo × 3: <span class=\"math\">42 ÷ 3 = 14</span>. My number is <strong>14</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Check: <span class=\"math\">3 × 14 + 10 = 42 + 10 = 52</span> ✓</span></div></div><div class=\"g4-sim\" id=\"g5-s402\"><h4>🎮 Guess, Check, Improve</h4><p class=\"how\">Substitute your guess for □, work out the left side, and use the result to make a better guess.</p><div class=\"g4-big\" data-k=\"sent\" style=\"font-size:26px\"></div><div class=\"g4-row\"><span style=\"font-size:20px\">□ =</span><input class=\"g4-input\" data-k=\"box\" inputmode=\"numeric\" aria-label=\"box\"><button class=\"g4-btn\" data-k=\"try\">Try</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 104\" role=\"img\" aria-label=\"both sides compared\"></svg></div><ul class=\"g4-steps\" data-k=\"log\"></ul><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const sent = q(root, 'sent'), inp = q(root, 'box'), svg = q(root, 'svg'), out = q(root, 'out'), log = q(root, 'log');\n  let m = 0, c = 0, ans = 0, rhs = 0, tries = 0, op = '+';\n  function show(lhs) {\n    const max = Math.max(lhs || 0, rhs) * 1.15 || 1, W = v => Math.max(4, v / max * 300);\n    svg.innerHTML = '<text x=\"10\" y=\"34\" fill=\"#e2e8f0\" font-size=\"20\">' + L.left + '</text><rect x=\"90\" y=\"16\" height=\"26\" rx=\"6\" width=\"' + W(lhs || 0) + '\" fill=\"' + (lhs === rhs ? '#22c55e' : '#fbbf24') + '\"/>' +\n      '<text x=\"10\" y=\"84\" fill=\"#e2e8f0\" font-size=\"20\">' + L.right + '</text><rect x=\"90\" y=\"66\" height=\"26\" rx=\"6\" width=\"' + W(rhs) + '\" fill=\"#9ed43c\"/>' +\n      '<text x=\"' + (96 + W(lhs || 0)) + '\" y=\"36\" fill=\"#fff\" font-size=\"18\" font-weight=\"800\">' + (lhs == null ? '?' : fmt(lhs)) + '</text><text x=\"' + (96 + W(rhs)) + '\" y=\"86\" fill=\"#fff\" font-size=\"18\" font-weight=\"800\">' + fmt(rhs) + '</text>';\n  }\n  function fresh() {\n    m = rnd(3, 12); ans = rnd(11, 60); c = rnd(5, 90); op = Math.random() < 0.5 ? '+' : '−';\n    if (op === '−' && c >= m * ans) c = rnd(1, m * 10);\n    rhs = op === '+' ? m * ans + c : m * ans - c;\n    sent.textContent = m + ' × □ ' + op + ' ' + c + ' = ' + fmt(rhs);\n    inp.value = ''; tries = 0; log.innerHTML = ''; show(null);\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function tryIt() {\n    const g = num(inp.value); if (g === null) return;\n    tries++;\n    const lhs = op === '+' ? m * g + c : m * g - c;\n    show(lhs);\n    log.innerHTML += '<li>□ = ' + g + ': ' + m + ' × ' + g + ' ' + op + ' ' + c + ' = ' + fmt(lhs) + (lhs === rhs ? ' ✓' : lhs > rhs ? ' (' + L.big + ')' : ' (' + L.small + ')') + '</li>';\n    if (lhs === rhs) { out.className = 'g4-out good'; out.innerHTML = L.good(g, tries); }\n    else { out.className = 'g4-out'; out.innerHTML = lhs > rhs ? L.tooBig : L.tooSmall; }\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'try') tryIt(); else if (t.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) tryIt(); });\n  fresh();\n})(__rev({\"left\":\"Left\",\"right\":\"Right\",\"big\":\"too big\",\"small\":\"too small\",\"ask\":\"Guess the number in the box and tap Try. The bars compare both sides.\",\"tooBig\":\"The left side is too big. Try a smaller number.\",\"tooSmall\":\"The left side is too small. Try a bigger number.\",\"good\":{\"__fn\":\"(g, n) => 'Both sides are equal: □ = <b>' + g + '</b>. You needed ' + n + (n === 1 ? ' try.' : ' tries.')\"}}), document.getElementById('g5-s402')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Use your last try: if 10 gave 85 and you need 113, you are 28 short. Each extra 1 in the box adds 7, and 28 ÷ 7 = 4, so try 14.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "□ − 48 = 0. What is □?",
     "answer": "48",
     "topic": "Find the missing number"
    },
    {
     "type": "input",
     "text": "5 093 − □ = 5 093. What is □?",
     "answer": "0",
     "topic": "Find the missing number"
    },
    {
     "type": "input",
     "text": "□ + 368 = 1 000. What is □?",
     "answer": "632",
     "topic": "Find the missing number"
    },
    {
     "type": "input",
     "text": "8 × □ = 96. What is □?",
     "answer": "12",
     "topic": "Find the missing number"
    },
    {
     "type": "input",
     "text": "8 × □ + 12 = 116. What is □?",
     "answer": "13",
     "topic": "Find the missing number"
    },
    {
     "type": "input",
     "text": "□ ÷ 6 = 45. What is □?",
     "answer": "270",
     "topic": "Find the missing number"
    },
    {
     "type": "mc",
     "text": "Lindiwe tries □ = 20 in 9 × □ − 30 = 186 and gets 150. What should she try next?",
     "options": [
      "nothing: 20 is right",
      "a bigger number",
      "a smaller number"
     ],
     "answer": 1,
     "topic": "Find the missing number"
    },
    {
     "type": "input",
     "text": "I think of a number. I double it and add 25. The answer is 145. What is my number?",
     "answer": "60",
     "topic": "Find the missing number"
    }
   ]
  },
  {
   "id": 403,
   "chapter": 4,
   "name": "Equal on both sides",
   "fullName": "Equivalent number sentences",
   "lesson": {
    "heading": "Equivalent number sentences",
    "sub": "Chapter 4 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/scales.webp\" srcset=\"/assets/stickers/scales@2x.webp 2x\" alt=\"\"><p>The <strong>=</strong> sign does not mean \"the answer comes next\". It means the two sides are <strong>worth the same</strong>, like a balance that is level.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Make both sides equal</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">25 + 17 = □ + 20</span>: the left side is 42, so □ + 20 must also be 42 → □ = <strong>22</strong> (not 42!)</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">9 + 8 = 10 + 7</span> is true: both sides are 17.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><span class=\"math\">36 × 5 = 18 × □</span>: 18 is half of 36, so the box must be double 5 → □ = <strong>10</strong>.</span></div></div><div class=\"def-box\"><div class=\"def-box-title\">📖 A common mistake</div><p><span class=\"math\">46 + 28 = 74 + 10 = 84</span> is wrong, because 46 + 28 is not equal to 74 + 10. Write each step as its own sentence: <span class=\"math\">46 + 28 = 74</span> and <span class=\"math\">74 + 10 = 84</span>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ When the box is in a − or a ÷</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">320 − 98 = □ − 100</span>: the left side is 222. Which number minus 100 is 222? Add the 100 back: <span class=\"math\">222 + 100 = 322</span>, so □ = <strong>322</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">60 ÷ 5 = □ ÷ 3</span>: the left side is 12. Which number divided by 3 is 12? Multiply back: <span class=\"math\">12 × 3 = 36</span>, so □ = <strong>36</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s403\"><h4>🎮 Keep It Level</h4><p class=\"how\">The = sign is the middle of a seesaw. Make the right side weigh the same as the left side.</p><div class=\"g4-big\" data-k=\"sent\" style=\"font-size:26px\"></div><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 70 400 125\" role=\"img\" aria-label=\"seesaw\"></svg></div><div class=\"g4-row\"><span style=\"font-size:20px\">□ =</span><input class=\"g4-input\" data-k=\"box\" inputmode=\"numeric\" aria-label=\"box\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const svg = q(root, 'svg'), inp = q(root, 'box'), out = q(root, 'out'), sent = q(root, 'sent');\n  let left = 0, kind = 0, a = 0, b = 0, c = 0, ans = 0;\n  const val = x => kind === 0 ? x + c : kind === 1 ? x - c : x * c;\n  function draw(x) {\n    const r = x == null ? null : val(x);\n    const diff = r == null ? 0 : Math.max(-1, Math.min(1, (r - left) / Math.max(left, 1) * 3));\n    const ang = diff * 14;\n    svg.innerHTML = '<polygon points=\"200,150 180,186 220,186\" fill=\"#94a3b8\"/>' +\n      '<g transform=\"rotate(' + ang + ' 200 150)\"><rect x=\"30\" y=\"144\" width=\"340\" height=\"10\" rx=\"5\" fill=\"#e2e8f0\"/>' +\n      '<rect x=\"40\" y=\"96\" width=\"120\" height=\"44\" rx=\"8\" fill=\"rgba(158,212,60,.2)\" stroke=\"#9ed43c\" stroke-width=\"2\"/><text x=\"100\" y=\"125\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"20\" font-weight=\"800\">' + fmt(left) + '</text>' +\n      '<rect x=\"240\" y=\"96\" width=\"120\" height=\"44\" rx=\"8\" fill=\"rgba(251,191,36,.16)\" stroke=\"#fbbf24\" stroke-width=\"2\"/><text x=\"300\" y=\"125\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"20\" font-weight=\"800\">' + (r == null || r < 0 ? '?' : fmt(r)) + '</text></g>';\n  }\n  function fresh() {\n    kind = rnd(0, 2);\n    if (kind === 0) { a = rnd(120, 900); b = rnd(20, 99); c = Math.round(b / 10) * 10 + (Math.random() < 0.5 ? 10 : 0); if (c === b) c += 10; ans = a + b - c; left = a + b; sent.textContent = fmt(a) + ' + ' + b + ' = □ + ' + c; }\n    else if (kind === 1) { a = rnd(300, 900); b = rnd(21, 99); c = b + rnd(1, 9); ans = a - b + c; left = a - b; sent.textContent = fmt(a) + ' − ' + b + ' = □ − ' + c; }\n    else { c = rnd(2, 9); const f = rnd(2, 5); b = c * f; a = rnd(2, 12); ans = a * f; left = a * b; sent.textContent = a + ' × ' + b + ' = □ × ' + c; }\n    inp.value = ''; draw(null); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('input', e => { if (e.target === inp) { const x = num(inp.value); draw(x); } });\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'new') return fresh();\n    if (t.dataset.k !== 'check') return;\n    const x = num(inp.value); if (x === null) return;\n    const r = val(x);\n    out.className = 'g4-out ' + (r === left ? 'good' : 'bad');\n    out.innerHTML = r === left ? L.good(fmt(left)) : L.bad(fmt(r), fmt(left), r > left);\n  });\n  fresh();\n})(__rev({\"ask\":\"Type the number for □. Watch the seesaw: it is level when both sides are equal.\",\"good\":{\"__fn\":\"v => 'Level! Both sides are worth <b>' + v + '</b>.'\"},\"bad\":{\"__fn\":\"(r, l, big) => 'Your right side is ' + r + ', but the left side is ' + l + '. Try a ' + (big ? 'smaller' : 'bigger') + ' number.'\"}}), document.getElementById('g5-s403')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Look for a shortcut before you calculate: in 125 + 250 = 250 + □ the numbers just swapped places, so □ = 125.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "36 + 27 = □ + 30. What is □?",
     "answer": "33",
     "topic": "Equal on both sides"
    },
    {
     "type": "mc",
     "text": "Which number sentence is true?",
     "options": [
      "7 + 6 = 8 + 5",
      "7 + 6 = 8 + 6",
      "7 + 6 = 13 + 1",
      "7 + 6 = 6 − 7"
     ],
     "answer": 0,
     "topic": "Equal on both sides"
    },
    {
     "type": "input",
     "text": "450 − 99 = □ − 100. What is □?",
     "answer": "451",
     "topic": "Equal on both sides"
    },
    {
     "type": "input",
     "text": "44 × 4 = 22 × □. What is □?",
     "answer": "8",
     "topic": "Equal on both sides"
    },
    {
     "type": "mc",
     "text": "Thandi writes 35 + 27 = 62 + 20 = 82. What is wrong?",
     "options": [
      "Nothing is wrong.",
      "35 + 27 is not equal to 62 + 20.",
      "35 + 27 is not 62."
     ],
     "answer": 1,
     "topic": "Equal on both sides"
    },
    {
     "type": "input",
     "text": "340 + 175 = 175 + □. What is □?",
     "answer": "340",
     "topic": "Equal on both sides"
    },
    {
     "type": "input",
     "text": "6 × 14 = 3 × □. What is □?",
     "answer": "28",
     "topic": "Equal on both sides"
    },
    {
     "type": "input",
     "text": "Zola and Mia have the same amount of money. Zola has three R20 notes and two R5 coins. Mia has only R10 notes. How many R10 notes does Mia have?",
     "answer": "7",
     "topic": "Equal on both sides"
    }
   ]
  },
  {
   "id": 404,
   "chapter": 4,
   "name": "Properties",
   "fullName": "Using properties in number sentences",
   "lesson": {
    "heading": "Using properties in number sentences",
    "sub": "Chapter 4 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/robot.webp\" srcset=\"/assets/stickers/robot@2x.webp 2x\" alt=\"\"><p>The properties of the operations are rules that are <strong>always true</strong>. They let you check number sentences and calculate quickly.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 The properties</div><p><strong>Commutative:</strong> <span class=\"math\">38 × 25 = 25 × 38</span> (also for +, but not for − or ÷). <strong>Associative:</strong> <span class=\"math\">15 × (4 × 9) = (15 × 4) × 9</span>. <strong>Distributive:</strong> <span class=\"math\">7 × 43 = 7 × 40 + 7 × 3</span>. <strong>0 and 1:</strong> <span class=\"math\">n + 0 = n</span> and <span class=\"math\">n × 1 = n</span>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Use them instead of long sums</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">(26 × 39) + (26 × 1) = 26 × 40 = 1&nbsp;040</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>24 × 17 is one group of 17 less than 25 × 17, so the difference is <strong>17</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><span class=\"math\">4 × 37 × 25 = 37 × (4 × 25) = 37 × 100 = 3&nbsp;700</span></span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span><span class=\"math\">6 × 99 = 6 × 100 − 6 × 1 = 600 − 6 = 594</span></span></div></div><div class=\"g4-sim\" id=\"g5-s404\"><h4>🎮 True or False?</h4><p class=\"how\">Each statement tests a property of the operations.</p><div class=\"g4-big\" data-k=\"st\" style=\"font-size:22px;min-height:40px;word-break:break-word\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-v=\"true\">True</button><button class=\"g4-btn\" data-v=\"false\">False</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div><p data-k=\"score\" style=\"font-size:16px;opacity:.75;margin:8px 0 0\"></p></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const st = q(root, 'st'), out = q(root, 'out'), sc = q(root, 'score');\n  let truth = true, reason = '', done = false, right = 0, tries = 0;\n  const MAKERS = [\n    () => { const a = rnd(12, 99), b = rnd(12, 99); return [a + ' × ' + b + ' = ' + b + ' × ' + a, true, L.r.comm]; },\n    () => { const a = rnd(40, 99), b = rnd(11, 39); return [a + ' − ' + b + ' = ' + b + ' − ' + a, false, L.r.subOrder]; },\n    () => { const a = rnd(12, 49), b = rnd(12, 49); return ['(' + a + ' × ' + b + ') + (' + a + ' × 1) = ' + a + ' × ' + (b + 1), true, L.r.dist]; },\n    () => { const a = rnd(3, 9), b = rnd(2, 9) * 10, c = rnd(2, 9); return [a + ' × (' + b + ' + ' + c + ') = ' + a + ' × ' + b + ' + ' + c, false, L.r.distBoth]; },\n    () => { const a = rnd(100, 999); return [fmt(a) + ' + 0 = ' + fmt(a), true, L.r.zero]; },\n    () => { const a = rnd(12, 99); return [a + ' ÷ 1 = 1', false, L.r.one]; },\n    () => { const a = rnd(11, 60), b = rnd(11, 60), c = rnd(2, 30); return ['(' + a + ' + ' + b + ') + ' + c + ' = ' + a + ' + (' + b + ' + ' + c + ')', true, L.r.assoc]; },\n    () => { const c = 2, b = 4, a = b * c * rnd(2, 9); return ['(' + a + ' ÷ ' + b + ') ÷ ' + c + ' = ' + a + ' ÷ (' + b + ' ÷ ' + c + ')', false, L.r.divGroup]; },\n    () => { const a = rnd(11, 40), b = rnd(11, 40); return [(a + 1) + ' × ' + b + ' − ' + a + ' × ' + b + ' = ' + b, true, L.r.oneMore]; },\n    () => { const a = rnd(100, 999); return [fmt(a) + ' × 0 = ' + fmt(a), false, L.r.timesZero]; }\n  ];\n  function fresh() {\n    const [s, t, r] = MAKERS[rnd(0, MAKERS.length - 1)]();\n    st.textContent = s; truth = t; reason = r; done = false;\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'new') return fresh();\n    if (!t.dataset.v || done) return;\n    done = true; tries++;\n    const ok = (t.dataset.v === 'true') === truth; if (ok) right++;\n    out.className = 'g4-out ' + (ok ? 'good' : 'bad');\n    out.innerHTML = (ok ? L.yes : L.no) + ' ' + (truth ? L.isTrue : L.isFalse) + ' ' + reason;\n    sc.textContent = L.score(right, tries);\n  });\n  fresh();\n})(__rev({\"r\":{\"comm\":\"You may multiply (or add) in any order.\",\"subOrder\":\"Order matters in subtraction: swapping the numbers changes the answer.\",\"dist\":\"Distributive: the same number is multiplied in both parts, so you can add the other two numbers first and multiply only once.\",\"distBoth\":\"Both parts in the bracket must be multiplied, for example 7 × (20 + 3) = 7 × 20 + 7 × 3.\",\"zero\":\"Adding 0 leaves a number unchanged.\",\"one\":\"Dividing by 1 leaves a number unchanged, so the answer is the number itself, not 1.\",\"assoc\":\"Associative: you may group numbers in any way when you add.\",\"divGroup\":\"Grouping matters in division. For example (48 ÷ 4) ÷ 2 = 6, but 48 ÷ (4 ÷ 2) = 24.\",\"oneMore\":\"One more group of the same number: the difference is exactly that number.\",\"timesZero\":\"Any number times 0 is 0.\"},\"ask\":\"Is the number sentence true or false? Try not to calculate: use the properties.\",\"yes\":\"Well spotted!\",\"no\":\"Look again.\",\"isTrue\":\"It is <b>true</b>.\",\"isFalse\":\"It is <b>false</b>.\",\"score\":{\"__fn\":\"(a, b) => 'Score: ' + a + ' out of ' + b\"}}), document.getElementById('g5-s404')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>If a statement looks hard to calculate, it is probably testing a property. Look for the pattern first.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Which statement is true?",
     "options": [
      "9 × □ = 9 − □",
      "9 × □ = □ + 9",
      "9 × □ = □ × 9",
      "9 × □ = 9 + □"
     ],
     "answer": 2,
     "topic": "Properties"
    },
    {
     "type": "mc",
     "text": "How much is 36 × 14 less than 37 × 14?",
     "options": [
      "50",
      "1",
      "14",
      "37"
     ],
     "answer": 2,
     "topic": "Properties"
    },
    {
     "type": "mc",
     "text": "(43 × 28) + (43 × 2) = ?",
     "options": [
      "43 × 3",
      "43 × 30",
      "43 × 56",
      "430"
     ],
     "answer": 1,
     "topic": "Properties"
    },
    {
     "type": "mc",
     "text": "Which is equivalent to 12 × (5 × 8)?",
     "options": [
      "(12 × 5) × 8",
      "(12 × 5) + (12 × 8)",
      "12 + 5 + 8",
      "12 × 5 + 8"
     ],
     "answer": 0,
     "topic": "Properties"
    },
    {
     "type": "input",
     "text": "6 × 58 = 6 × 50 + 6 × □. What is □?",
     "answer": "8",
     "topic": "Properties"
    },
    {
     "type": "input",
     "text": "2 806 × 1 = ?",
     "answer": "2 806",
     "topic": "Properties"
    },
    {
     "type": "input",
     "text": "Use a property to work out 4 × 63 × 25 quickly.",
     "answer": "6 300",
     "topic": "Properties"
    },
    {
     "type": "input",
     "text": "A box holds 98 crayons. How many crayons are there in 7 boxes? Use 7 × 100 − 7 × 2.",
     "answer": "686",
     "topic": "Properties"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 4,
  "chapterName": "Number Sentences",
  "topics": [
   {
    "name": "Write a number sentence",
    "questions": [
     {
      "num": "1",
      "text": "Write a number sentence with □ for each story. Do not solve it.",
      "parts": [
       {
        "label": "a)",
        "text": "A farmer had 1 250 sheep. He sold some and has 875 left.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "8 tables have 6 chairs each. How many chairs?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "A ribbon of 96 cm is cut into 4 equal pieces. How long is each piece?",
        "marks": 1
       }
      ]
     },
     {
      "num": "2",
      "text": "Write a short story for each number sentence. Then solve it.",
      "parts": [
       {
        "label": "a)",
        "text": "35 × 4 = □",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "500 − 175 = □",
        "marks": 2
       }
      ]
     },
     {
      "num": "3",
      "text": "Write one number sentence and solve it: a hall has 24 rows of 30 chairs. 85 chairs are empty. How many people are sitting?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     }
    ]
   },
   {
    "name": "Find the missing number",
    "questions": [
     {
      "num": "4",
      "text": "Solve by inspection.",
      "parts": [
       {
        "label": "a)",
        "text": "453 + □ = 453",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "□ × 1 = 2 806",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "48 ÷ □ = 1",
        "marks": 1
       }
      ]
     },
     {
      "num": "5",
      "text": "Solve by trial and improvement. Show your tries.",
      "parts": [
       {
        "label": "a)",
        "text": "6 × □ + 18 = 120",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "□ × □ = 144",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "Check by substitution: is □ = 25 the solution of 4 × □ − 12 = 88?",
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
    "name": "Equal on both sides",
    "questions": [
     {
      "num": "7",
      "text": "Find □ to make each number sentence true.",
      "parts": [
       {
        "label": "a)",
        "text": "148 + 36 = □ + 40",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "500 − 199 = □ − 200",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "24 × 5 = 12 × □",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "72 ÷ 8 = □ ÷ 4",
        "marks": 1
       }
      ]
     },
     {
      "num": "8",
      "text": "Write ✓ if the number sentence is true and ✗ if it is false.",
      "parts": [
       {
        "label": "a)",
        "text": "15 + 26 = 26 + 15",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "40 − 15 = 15 − 40",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "7 × 8 = 8 × 7",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Properties",
    "questions": [
     {
      "num": "9",
      "text": "Fill in the missing number.",
      "parts": [
       {
        "label": "a)",
        "text": "38 × 25 = 25 × □",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "(17 + 28) + 12 = 17 + (□ + 12)",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "9 × 56 = 9 × 50 + 9 × □",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "4 506 + □ = 4 506",
        "marks": 1
       }
      ]
     },
     {
      "num": "10",
      "text": "Use the distributive property to calculate.",
      "parts": [
       {
        "label": "a)",
        "text": "8 × 49",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "12 × 101",
        "marks": 2
       }
      ]
     },
     {
      "num": "11",
      "text": "How much more is 31 × 24 than 30 × 24? Explain how you know without calculating both.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 4,
  "chapterName": "Chapter 4 — Number Sentences",
  "topics": [
   {
    "name": "Write a number sentence",
    "answers": [
     {
      "num": "Q1a",
      "ans": "1 250 − □ = 875",
      "note": "also accept 875 + □ = 1 250"
     },
     {
      "num": "Q1b",
      "ans": "8 × 6 = □",
      "note": ""
     },
     {
      "num": "Q1c",
      "ans": "96 ÷ 4 = □",
      "note": ""
     },
     {
      "num": "Q2a",
      "ans": "35 × 4 = 140",
      "note": "any story with 4 equal groups of 35 (or 35 groups of 4)"
     },
     {
      "num": "Q2b",
      "ans": "500 − 175 = 325",
      "note": "any take-away or difference story"
     },
     {
      "num": "Q3",
      "ans": "24 × 30 − 85 = 635",
      "note": "720 chairs, 85 empty"
     }
    ]
   },
   {
    "name": "Find the missing number",
    "answers": [
     {
      "num": "Q4a",
      "ans": "0",
      "note": "adding 0 changes nothing"
     },
     {
      "num": "Q4b",
      "ans": "2 806",
      "note": "multiplying by 1 changes nothing"
     },
     {
      "num": "Q4c",
      "ans": "48",
      "note": "a number divided by itself is 1"
     },
     {
      "num": "Q5a",
      "ans": "17",
      "note": "6 × 17 + 18 = 102 + 18 = 120"
     },
     {
      "num": "Q5b",
      "ans": "12",
      "note": "12 × 12 = 144"
     },
     {
      "num": "Q6",
      "ans": "4 × 25 − 12 = 88",
      "note": "yes: 100 − 12 = 88"
     }
    ]
   },
   {
    "name": "Equal on both sides",
    "answers": [
     {
      "num": "Q7a",
      "ans": "144",
      "note": "both sides 184"
     },
     {
      "num": "Q7b",
      "ans": "501",
      "note": "both sides 301"
     },
     {
      "num": "Q7c",
      "ans": "10",
      "note": "both sides 120"
     },
     {
      "num": "Q7d",
      "ans": "36",
      "note": "both sides 9"
     },
     {
      "num": "Q8a",
      "ans": "✓",
      "note": "true: order does not matter in addition"
     },
     {
      "num": "Q8b",
      "ans": "✗",
      "note": "false: 25 is not equal to 15 − 40"
     },
     {
      "num": "Q8c",
      "ans": "✓",
      "note": "true: both sides are 56"
     }
    ]
   },
   {
    "name": "Properties",
    "answers": [
     {
      "num": "Q9a",
      "ans": "38",
      "note": "commutative"
     },
     {
      "num": "Q9b",
      "ans": "28",
      "note": "associative"
     },
     {
      "num": "Q9c",
      "ans": "6",
      "note": "distributive: 56 = 50 + 6"
     },
     {
      "num": "Q9d",
      "ans": "0",
      "note": "adding 0"
     },
     {
      "num": "Q10a",
      "ans": "392",
      "note": "8 × 50 − 8 × 1 = 400 − 8"
     },
     {
      "num": "Q10b",
      "ans": "1 212",
      "note": "12 × 100 + 12 × 1 = 1 200 + 12"
     },
     {
      "num": "Q11",
      "ans": "24",
      "note": "one more group of 24"
     }
    ]
   }
  ]
 }
});
