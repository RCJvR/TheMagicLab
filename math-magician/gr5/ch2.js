// Math Magician — Grade 5, Chapter 2 (Addition and Subtraction)
// Generated from one bilingual source (scripts/math-gr5/gen_ch2.js); edit both languages there.
MathMagician.registerChapter(2, {
 "topics": [
  {
   "id": 201,
   "chapter": 2,
   "name": "Clever calculating",
   "fullName": "Breaking down, rounding off and compensating",
   "lesson": {
    "heading": "Breaking down, rounding off and compensating",
    "sub": "Chapter 2 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/robot.webp\" srcset=\"/assets/stickers/robot@2x.webp 2x\" alt=\"\"><p>You do not always need a long sum. Big numbers can be <strong>broken down</strong> or <strong>rounded</strong> so that you can add and subtract in your head.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Break down the second number</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">34&nbsp;562 + 4&nbsp;315 = 34&nbsp;562 + 4&nbsp;000 + 300 + 10 + 5 = 38&nbsp;877</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">46&nbsp;300 − 26&nbsp;000 = 46&nbsp;300 − 20&nbsp;000 − 6&nbsp;000 = 20&nbsp;300</span></span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Round off and compensate</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">5&nbsp;386 + 1&nbsp;998</span>: 1&nbsp;998 is 2 less than 2&nbsp;000. <span class=\"math\">5&nbsp;386 + 2&nbsp;000 = 7&nbsp;386</span>, then take the 2 away: <strong>7&nbsp;384</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">8&nbsp;245 − 2&nbsp;999</span>: take away 3&nbsp;000 (1 too many), then give 1 back: <span class=\"math\">5&nbsp;245 + 1 = 5&nbsp;246</span>.</span></div></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Properties that help</div><p>You may add in any order and group numbers in any way: <span class=\"math\">348 + 975 + 52 = (348 + 52) + 975 = 400 + 975 = 1&nbsp;375</span>. Adding 0 changes nothing: <span class=\"math\">45&nbsp;678 + 0 = 45&nbsp;678</span>. But order matters in subtraction: <span class=\"math\">50 − 20</span> is not <span class=\"math\">20 − 50</span>.</p></div><div class=\"g4-sim\" id=\"g5-s201\"><h4>🎮 Jump There</h4><p class=\"how\">Break the second number into ten thousands, thousands, hundreds, tens and units, and jump.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:26px\"></div><p style=\"font-size:18px;margin:6px 0\">You are at <span class=\"g4-big\" data-k=\"cur\" style=\"font-size:24px;color:#d9f99d\"></span></p><div class=\"g4-row\" data-k=\"pad\"></div><p data-k=\"hist\" style=\"font-size:17px;margin:6px 0;word-break:break-word\"></p><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const out = q(root, 'out'), task = q(root, 'task'), cur = q(root, 'cur'), hist = q(root, 'hist'), pad = q(root, 'pad');\n  let a = 0, b = 0, sign = 1, now = 0, jumps = [];\n  const STEP = [10000, 1000, 100, 10, 1];\n  function fresh() {\n    sign = Math.random() < 0.5 ? 1 : -1;\n    a = rnd(12000, 69999); b = rnd(1101, 9999);\n    if (String(b).replace(/0/g, '').length < 3) b += 111;\n    now = a; jumps = [];\n    task.innerHTML = fmt(a) + ' ' + (sign > 0 ? '+' : '−') + ' ' + fmt(b) + ' = ?';\n    pad.innerHTML = STEP.map(s => '<button class=\"g4-btn\" data-j=\"' + s + '\">' + (sign > 0 ? '+' : '−') + ' ' + fmt(s) + '</button>').join('') + '<button class=\"g4-btn ghost\" data-k=\"undo\">' + L.undo + '</button>';\n    draw(); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function draw() {\n    cur.textContent = fmt(now);\n    hist.innerHTML = jumps.length ? fmt(a) + jumps.map(j => ' ' + (sign > 0 ? '+' : '−') + ' ' + fmt(j)).join('') + ' = <b>' + fmt(now) + '</b>' : '';\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'new') return fresh();\n    if (t.dataset.k === 'undo') { if (jumps.length) { now -= sign * jumps.pop(); draw(); out.className = 'g4-out'; out.innerHTML = L.ask; } return; }\n    if (!t.dataset.j) return;\n    const goal = a + sign * b, j = +t.dataset.j;\n    if ((goal - now) * sign <= 0) return;\n    jumps.push(j); now += sign * j; draw();\n    const left = (goal - now) * sign;\n    if (left === 0) {\n      const best = String(b).split('').reduce((s, d) => s + +d, 0);\n      out.className = 'g4-out good'; out.innerHTML = L.done(fmt(goal), jumps.length, best);\n    } else if (left < 0) { out.className = 'g4-out bad'; out.innerHTML = L.over(fmt(-left)); }\n    else { out.className = 'g4-out'; out.innerHTML = L.left(fmt(left)); }\n  });\n  fresh();\n})(__rev({\"undo\":\"Undo\",\"ask\":\"Tap the jumps to get from the first number to the answer. Use the place values of the second number.\",\"left\":{\"__fn\":\"x => 'Still ' + x + ' to go.'\"},\"over\":{\"__fn\":\"x => 'Too far by ' + x + '. Tap Undo.'\"},\"done\":{\"__fn\":\"(g, n, best) => 'You got there: <b>' + g + '</b> in ' + n + ' jumps.' + (n > best ? ' The fewest jumps possible is ' + best + ': use one jump for each unit of each digit, starting with the biggest place.' : ' That is the fewest possible. Breaking down the number made it easy!')\"}}), document.getElementById('g5-s201')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Look for numbers that are close to a round number (1&nbsp;998, 2&nbsp;999, 9&nbsp;990). Round them, calculate, then fix the difference.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "4 638 + 1 997 = ?",
     "answer": "6 635",
     "topic": "Clever calculating"
    },
    {
     "type": "input",
     "text": "7 250 − 2 998 = ?",
     "answer": "4 252",
     "topic": "Clever calculating"
    },
    {
     "type": "input",
     "text": "23 456 + 5 000 + 300 = ?",
     "answer": "28 756",
     "topic": "Clever calculating"
    },
    {
     "type": "mc",
     "text": "What is the cleverest way to work out 357 + 489 + 43?",
     "options": [
      "(357 + 43) + 489",
      "357 + (489 + 43)",
      "(489 − 43) + 357",
      "357 + 489 − 43"
     ],
     "answer": 0,
     "topic": "Clever calculating"
    },
    {
     "type": "mc",
     "text": "Which number sentence is true?",
     "options": [
      "5 280 + 0 = 0",
      "5 280 − 0 = 0",
      "5 280 − 1 340 = 1 340 − 5 280",
      "5 280 + 1 340 = 1 340 + 5 280"
     ],
     "answer": 3,
     "topic": "Clever calculating"
    },
    {
     "type": "input",
     "text": "58 400 − 30 000 − 5 000 = ?",
     "answer": "23 400",
     "topic": "Clever calculating"
    },
    {
     "type": "input",
     "text": "267 + 845 + 33 = ?",
     "answer": "1 145",
     "topic": "Clever calculating"
    },
    {
     "type": "input",
     "text": "Thandi has R3 450. She earns R1 999 more. How much money does she have now?",
     "answer": "R5 449",
     "topic": "Clever calculating"
    }
   ]
  },
  {
   "id": 202,
   "chapter": 2,
   "name": "Adding in columns",
   "fullName": "Column addition with 5-digit numbers",
   "lesson": {
    "heading": "Column addition with 5-digit numbers",
    "sub": "Chapter 2 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/tractor.webp\" srcset=\"/assets/stickers/tractor@2x.webp 2x\" alt=\"\"><p>When the numbers are too big to add in your head, write them in <strong>columns</strong>: units under units, tens under tens, and so on.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Column addition</div><p>Start on the <strong>right</strong>, with the units. If a column adds up to 10 or more, write the units digit and <strong>carry</strong> the 1 to the next column on the left. When you add three numbers, a column can add up to 20 or more. Then you carry a <strong>2</strong>.</p></div><div class=\"g4-col\" role=\"img\" aria-label=\"36 478 + 25 869 = 62 347\"><span class=\"carry\">  11 11</span>\n  36 478\n+ 25 869\n────────\n  62 347</div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Worked example: 36 478 + 25 869</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Units: 8 + 9 = 17. Write 7, carry 1.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Tens: 7 + 6 + 1 = 14. Write 4, carry 1.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Hundreds: 4 + 8 + 1 = 13. Write 3, carry 1.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Thousands: 6 + 5 + 1 = 12. Write 2, carry 1.</span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>Ten thousands: 3 + 2 + 1 = 6. The answer is <strong>62&nbsp;347</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Three numbers: 28 476 + 19 587 + 35 968</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Units: 6 + 7 + 8 = 21. Write 1, carry <strong>2</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Tens: 7 + 8 + 6 + 2 = 23. Write 3, carry 2.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Hundreds: 4 + 5 + 9 + 2 = 20. Write 0, carry 2.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Thousands: 8 + 9 + 5 + 2 = 24. Write 4, carry 2.</span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>Ten thousands: 2 + 1 + 3 + 2 = 8. The answer is <strong>84&nbsp;031</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">6</span><span>You can also add the first two numbers, and then add the third number to that answer.</span></div></div><div class=\"g4-sim\" id=\"g5-s202\"><h4>🎮 Column Calculator</h4><p class=\"how\">Add each column from right to left. If a column adds up to 10 or more, carry the 1.</p><div class=\"g4-stage\" data-k=\"grid\" style=\"padding:12px 4px;overflow-x:auto\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4;\n  const grid = q(root, 'grid'), out = q(root, 'out');\n  const add = L.op === '+';\n  let a = 0, b = 0, ans = 0, n = 6;\n  function fresh() {\n    if (add) { a = rnd(10000, 89999); b = Math.random() < 0.4 ? rnd(10000, 99999 - a) : rnd(1000, 9999); }\n    else { a = rnd(20000, 99999); if (Math.random() < 0.4) a = Math.floor(a / 1000) * 1000 + rnd(0, 9) * 10; b = rnd(1000, a - 1000); }\n    ans = add ? a + b : a - b; n = Math.max(String(a).length, String(ans).length);\n    const row = (v, lab) => '<tr><td style=\"padding:0 6px;font-size:24px;text-align:right\">' + lab + '</td>' + String(v).padStart(n, ' ').split('').map(d => '<td style=\"width:34px;text-align:center\">' + (d === ' ' ? '' : d) + '</td>').join('') + '</tr>';\n    grid.innerHTML = '<table style=\"border-collapse:collapse;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:28px;margin:0 auto;color:#fff\">' +\n      '<tr><td></td>' + L.cols.slice(6 - n).map(c => '<th style=\"font-size:12px;font-family:inherit;opacity:.6;font-weight:600\">' + c + '</th>').join('') + '</tr>' +\n      row(a, '') + row(b, add ? '+' : '−') +\n      '<tr><td></td>' + Array.from({ length: n }, (_, i) => '<td style=\"border-top:3px solid #e2e8f0;padding-top:6px\"><input class=\"g4-input\" data-i=\"' + i + '\" inputmode=\"numeric\" maxlength=\"1\" aria-label=\"' + L.digit + ' ' + L.cols[6 - n + i] + '\" style=\"width:34px;padding:4px 0;text-align:center;font-size:24px\"></td>').join('') + '</tr></table>';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const want = String(ans).padStart(n, ' ');\n    const ins = [...grid.querySelectorAll('input')];\n    let bad = -1;\n    for (let i = n - 1; i >= 0; i--) {\n      const v = ins[i].value.trim(), w = want[i] === ' ' ? '' : want[i];\n      const ok = v === w || (w === '' && v === '0');\n      ins[i].style.borderColor = ok ? '#22c55e' : '#f43f5e';\n      if (!ok && bad < 0) bad = i;\n    }\n    if (bad < 0) { out.className = 'g4-out good'; out.innerHTML = L.good(add ? '+' : '−'); return; }\n    // explain the first wrong column from the right\n    const da = String(a).padStart(n, '0').split('').map(Number), db = String(b).padStart(n, '0').split('').map(Number);\n    let carry = 0;\n    for (let i = n - 1; i >= 0; i--) {\n      if (add) {\n        const s = da[i] + db[i] + carry;\n        if (i === bad) { out.className = 'g4-out bad'; out.innerHTML = L.why(L.names[6 - n + i], da[i], db[i], carry, s); return; }\n        carry = s >= 10 ? 1 : 0;\n      } else {\n        const top = da[i] - carry, ex = top < db[i];\n        if (i === bad) { out.className = 'g4-out bad'; out.innerHTML = top < 0 ? L.zero(L.names[6 - n + i], db[i], 9 - db[i]) : L.why(L.names[6 - n + i], top, db[i], ex, (ex ? top + 10 : top) - db[i]); return; }\n        carry = ex ? 1 : 0;\n      }\n    }\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('input', e => {\n    if (!e.target.matches('input[data-i]')) return;\n    const i = +e.target.dataset.i;\n    if (e.target.value && i > 0) grid.querySelector('[data-i=\"' + (i - 1) + '\"]').focus();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"op\":\"+\",\"cols\":[\"HTh\",\"TTh\",\"Th\",\"H\",\"T\",\"U\"],\"names\":[\"hundred thousands\",\"ten thousands\",\"thousands\",\"hundreds\",\"tens\",\"units\"],\"digit\":\"answer digit\",\"ask\":\"Type the answer one digit at a time, starting with the units on the right. Then tap Check.\",\"good\":{\"__fn\":\"() => 'Correct! You added every column and carried where you needed to.'\"},\"why\":{\"__fn\":\"(p, a, b, c, s) => 'Look at the <b>' + p + '</b> column: ' + a + ' + ' + b + (c ? ' + 1 (carried)' : '') + ' = ' + s + '. Write ' + (s % 10) + (s >= 10 ? ' and carry 1 to the next column.' : '.')\"},\"zero\":{\"__fn\":\"() => ''\"}}), document.getElementById('g5-s202')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Write the carried 1 small, at the top of the next column, so you do not forget it.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "24 563 + 13 214 = ?",
     "answer": "37 777",
     "topic": "Adding in columns"
    },
    {
     "type": "input",
     "text": "47 586 + 36 847 = ?",
     "answer": "84 433",
     "topic": "Adding in columns"
    },
    {
     "type": "input",
     "text": "48 795 + 7 386 = ?",
     "answer": "56 181",
     "topic": "Adding in columns"
    },
    {
     "type": "mc",
     "text": "In 4 586 + 3 727, what do you do in the units column?",
     "options": [
      "write 1, carry 3",
      "write 3, carry 0",
      "write 3, carry 1",
      "write 13, carry 0"
     ],
     "answer": 2,
     "topic": "Adding in columns"
    },
    {
     "type": "input",
     "text": "59 999 + 1 = ?",
     "answer": "60 000",
     "topic": "Adding in columns"
    },
    {
     "type": "input",
     "text": "27 345 + 18 906 + 4 750 = ?",
     "answer": "51 001",
     "topic": "Adding in columns"
    },
    {
     "type": "mc",
     "text": "Sipho worked out 45 607 + 28 495 and got 63 092. What went wrong?",
     "options": [
      "Nothing: it is right.",
      "He forgot to carry.",
      "He added the wrong columns.",
      "He subtracted instead."
     ],
     "answer": 1,
     "topic": "Adding in columns"
    },
    {
     "type": "input",
     "text": "A farm picked 34 765 apples in March and 28 948 apples in April. How many apples is that altogether?",
     "answer": "63 713",
     "topic": "Adding in columns"
    }
   ]
  },
  {
   "id": 203,
   "chapter": 2,
   "name": "Subtracting in columns",
   "fullName": "Column subtraction with 5-digit numbers",
   "lesson": {
    "heading": "Column subtraction with 5-digit numbers",
    "sub": "Chapter 2 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/kraal.webp\" srcset=\"/assets/stickers/kraal@2x.webp 2x\" alt=\"\"><p>A farmer has 52&nbsp;314 sheep and sells 27&nbsp;658. To find how many are left, subtract in <strong>columns</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Column subtraction</div><p>Start on the <strong>right</strong>. If the top digit is smaller than the bottom digit, <strong>exchange</strong>: take 1 from the column on the left, which gives this column 10 more.</p></div><div class=\"g4-col\" role=\"img\" aria-label=\"52 314 − 27 658 = 24 656\">  52 314\n− 27 658\n────────\n  24 656</div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Worked example: 52 314 − 27 658</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Units: 4 is smaller than 8. Exchange 1 ten: 14 − 8 = 6.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Tens: 1 − 1 = 0 is left, and 0 is smaller than 5. Exchange 1 hundred: 10 − 5 = 5.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Hundreds: 3 − 1 = 2 is left. Exchange 1 thousand: 12 − 6 = 6.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Thousands: 2 − 1 = 1 is left. Exchange 1 ten thousand: 11 − 7 = 4.</span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>Ten thousands: 5 − 1 = 4; 4 − 2 = 2. The answer is <strong>24&nbsp;656</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Finding a missing number</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The box is <strong>first</strong>: <span class=\"math\">□ − 14&nbsp;250 = 23&nbsp;600</span>. Put back what was taken away: <span class=\"math\">23&nbsp;600 + 14&nbsp;250 = 37&nbsp;850</span>, so □ = <strong>37&nbsp;850</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The box comes <strong>after the −</strong>: <span class=\"math\">45&nbsp;000 − □ = 18&nbsp;300</span>. Subtract what is left: <span class=\"math\">45&nbsp;000 − 18&nbsp;300 = 26&nbsp;700</span>, so □ = <strong>26&nbsp;700</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s203\"><h4>🎮 Column Calculator</h4><p class=\"how\">Subtract each column from right to left. If the top digit is too small, exchange 1 from the column on its left.</p><div class=\"g4-stage\" data-k=\"grid\" style=\"padding:12px 4px;overflow-x:auto\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4;\n  const grid = q(root, 'grid'), out = q(root, 'out');\n  const add = L.op === '+';\n  let a = 0, b = 0, ans = 0, n = 6;\n  function fresh() {\n    if (add) { a = rnd(10000, 89999); b = Math.random() < 0.4 ? rnd(10000, 99999 - a) : rnd(1000, 9999); }\n    else { a = rnd(20000, 99999); if (Math.random() < 0.4) a = Math.floor(a / 1000) * 1000 + rnd(0, 9) * 10; b = rnd(1000, a - 1000); }\n    ans = add ? a + b : a - b; n = Math.max(String(a).length, String(ans).length);\n    const row = (v, lab) => '<tr><td style=\"padding:0 6px;font-size:24px;text-align:right\">' + lab + '</td>' + String(v).padStart(n, ' ').split('').map(d => '<td style=\"width:34px;text-align:center\">' + (d === ' ' ? '' : d) + '</td>').join('') + '</tr>';\n    grid.innerHTML = '<table style=\"border-collapse:collapse;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:28px;margin:0 auto;color:#fff\">' +\n      '<tr><td></td>' + L.cols.slice(6 - n).map(c => '<th style=\"font-size:12px;font-family:inherit;opacity:.6;font-weight:600\">' + c + '</th>').join('') + '</tr>' +\n      row(a, '') + row(b, add ? '+' : '−') +\n      '<tr><td></td>' + Array.from({ length: n }, (_, i) => '<td style=\"border-top:3px solid #e2e8f0;padding-top:6px\"><input class=\"g4-input\" data-i=\"' + i + '\" inputmode=\"numeric\" maxlength=\"1\" aria-label=\"' + L.digit + ' ' + L.cols[6 - n + i] + '\" style=\"width:34px;padding:4px 0;text-align:center;font-size:24px\"></td>').join('') + '</tr></table>';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const want = String(ans).padStart(n, ' ');\n    const ins = [...grid.querySelectorAll('input')];\n    let bad = -1;\n    for (let i = n - 1; i >= 0; i--) {\n      const v = ins[i].value.trim(), w = want[i] === ' ' ? '' : want[i];\n      const ok = v === w || (w === '' && v === '0');\n      ins[i].style.borderColor = ok ? '#22c55e' : '#f43f5e';\n      if (!ok && bad < 0) bad = i;\n    }\n    if (bad < 0) { out.className = 'g4-out good'; out.innerHTML = L.good(add ? '+' : '−'); return; }\n    // explain the first wrong column from the right\n    const da = String(a).padStart(n, '0').split('').map(Number), db = String(b).padStart(n, '0').split('').map(Number);\n    let carry = 0;\n    for (let i = n - 1; i >= 0; i--) {\n      if (add) {\n        const s = da[i] + db[i] + carry;\n        if (i === bad) { out.className = 'g4-out bad'; out.innerHTML = L.why(L.names[6 - n + i], da[i], db[i], carry, s); return; }\n        carry = s >= 10 ? 1 : 0;\n      } else {\n        const top = da[i] - carry, ex = top < db[i];\n        if (i === bad) { out.className = 'g4-out bad'; out.innerHTML = top < 0 ? L.zero(L.names[6 - n + i], db[i], 9 - db[i]) : L.why(L.names[6 - n + i], top, db[i], ex, (ex ? top + 10 : top) - db[i]); return; }\n        carry = ex ? 1 : 0;\n      }\n    }\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('input', e => {\n    if (!e.target.matches('input[data-i]')) return;\n    const i = +e.target.dataset.i;\n    if (e.target.value && i > 0) grid.querySelector('[data-i=\"' + (i - 1) + '\"]').focus();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"op\":\"−\",\"cols\":[\"HTh\",\"TTh\",\"Th\",\"H\",\"T\",\"U\"],\"names\":[\"hundred thousands\",\"ten thousands\",\"thousands\",\"hundreds\",\"tens\",\"units\"],\"digit\":\"answer digit\",\"ask\":\"Type the answer one digit at a time, starting with the units on the right. Then tap Check.\",\"good\":{\"__fn\":\"() => 'Correct! You exchanged wherever the top digit was too small.'\"},\"why\":{\"__fn\":\"(p, t, b, ex, r) => 'Look at the <b>' + p + '</b> column: ' + (ex ? t + ' is smaller than ' + b + ', so exchange 1 from the next column: ' + (t + 10) + ' − ' + b + ' = ' + r : t + ' − ' + b + ' = ' + r) + '.'\"},\"zero\":{\"__fn\":\"(p, b, r) => 'Look at the <b>' + p + '</b> column: this 0 had to give 1 to its right, so it first exchanges from its left and becomes 9. 9 − ' + b + ' = ' + r + '.'\"}}), document.getElementById('g5-s203')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Across zeros: in 40&nbsp;003 − 1&nbsp;256 the zeros cannot lend, so exchange from the 4: 40&nbsp;003 becomes 3 ten thousands, 9 thousands, 9 hundreds, 9 tens and 13 units. The answer is 38&nbsp;747.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "48 765 − 23 412 = ?",
     "answer": "25 353",
     "topic": "Subtracting in columns"
    },
    {
     "type": "input",
     "text": "63 425 − 38 967 = ?",
     "answer": "24 458",
     "topic": "Subtracting in columns"
    },
    {
     "type": "input",
     "text": "60 000 − 1 = ?",
     "answer": "59 999",
     "topic": "Subtracting in columns"
    },
    {
     "type": "input",
     "text": "50 002 − 2 475 = ?",
     "answer": "47 527",
     "topic": "Subtracting in columns"
    },
    {
     "type": "mc",
     "text": "In 7 352 − 2 819, why must you exchange in the units column?",
     "options": [
      "You never exchange in the units.",
      "Because 2 is smaller than 9.",
      "Because 9 is an odd number.",
      "Because the answer must be even."
     ],
     "answer": 1,
     "topic": "Subtracting in columns"
    },
    {
     "type": "input",
     "text": "91 205 − 47 368 = ?",
     "answer": "43 837",
     "topic": "Subtracting in columns"
    },
    {
     "type": "input",
     "text": "□ − 23 456 = 41 389. What is □?",
     "answer": "64 845",
     "topic": "Subtracting in columns"
    },
    {
     "type": "input",
     "text": "A stadium holds 55 000 people. 38 762 tickets have been sold. How many tickets are left?",
     "answer": "16 238",
     "topic": "Subtracting in columns"
    }
   ]
  },
  {
   "id": 204,
   "chapter": 2,
   "name": "Estimate and check",
   "fullName": "Estimating, checking and solving problems",
   "lesson": {
    "heading": "Estimating, checking and solving problems",
    "sub": "Chapter 2 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/scales.webp\" srcset=\"/assets/stickers/scales@2x.webp 2x\" alt=\"\"><p>Good mathematicians check their work. <strong>Estimate</strong> before you calculate, and <strong>check</strong> afterwards with the opposite operation.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Estimate first</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">48&nbsp;795 + 7&nbsp;386 ≈ 49&nbsp;000 + 7&nbsp;000 = 56&nbsp;000</span>. The exact answer, 56&nbsp;181, is close, so it is reasonable.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>An answer of 46&nbsp;181 or 156&nbsp;181 would be far from 56&nbsp;000, so you would know something went wrong.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Check with the inverse operation</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Addition is checked by subtraction: if <span class=\"math\">5&nbsp;362 + 2&nbsp;488 = 7&nbsp;850</span>, then <span class=\"math\">7&nbsp;850 − 2&nbsp;488 = 5&nbsp;362</span> ✓</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Subtraction is checked by addition: if <span class=\"math\">4&nbsp;687 − 2&nbsp;134 = 2&nbsp;553</span>, then <span class=\"math\">2&nbsp;553 + 2&nbsp;134 = 4&nbsp;687</span> ✓</span></div></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Add or subtract?</div><p>Some problems can be solved either way. Veli's shopping costs R163 and he pays with a R200 note. His change: <span class=\"math\">R200 − R163 = R37</span>, or count on: <span class=\"math\">R163 + R37 = R200</span>.</p></div><div class=\"g4-sim\" id=\"g5-s204\"><h4>🎮 Does It Make Sense?</h4><p class=\"how\">Someone has done these sums. Use an estimate to decide if each answer is reasonable.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:24px;min-height:40px\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-v=\"yes\">Reasonable</button><button class=\"g4-btn\" data-v=\"no\">Not reasonable</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div><p data-k=\"score\" style=\"font-size:16px;opacity:.75;margin:8px 0 0\"></p></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const task = q(root, 'task'), out = q(root, 'out'), sc = q(root, 'score');\n  let a = 0, b = 0, add = true, real = 0, shown = 0, done = false, right = 0, tries = 0;\n  const r1000 = v => Math.round(v / 1000) * 1000;\n  function fresh() {\n    add = Math.random() < 0.5; a = rnd(12000, 89000); b = rnd(2000, add ? 9999 : a - 2000);\n    if (!add && b > 60000) b = rnd(2000, 40000);\n    real = add ? a + b : a - b;\n    const k = rnd(0, 3);\n    shown = k === 0 ? real + (Math.random() < 0.5 ? 10000 : -10000) : k === 1 ? real + (add ? -1 : 1) * 2 * b : real;\n    if (shown <= 0) shown = real;\n    done = false;\n    task.innerHTML = fmt(a) + ' ' + (add ? '+' : '−') + ' ' + fmt(b) + ' = ' + fmt(shown);\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'new') return fresh();\n    if (!t.dataset.v || done) return;\n    done = true; tries++;\n    const ok = shown === real, said = t.dataset.v === 'yes', est = add ? r1000(a) + r1000(b) : r1000(a) - r1000(b);\n    const good = said === ok; if (good) right++;\n    const check = add ? fmt(real) + ' − ' + fmt(b) + ' = ' + fmt(a) : fmt(real) + ' + ' + fmt(b) + ' = ' + fmt(a);\n    out.className = 'g4-out ' + (good ? 'good' : 'bad');\n    out.innerHTML = L.res(good, ok, fmt(r1000(a)) + ' ' + (add ? '+' : '−') + ' ' + fmt(r1000(b)) + ' = ' + fmt(est), fmt(real), check);\n    sc.textContent = L.score(right, tries);\n  });\n  fresh();\n})(__rev({\"ask\":\"Estimate by rounding to the nearest 1 000. Is the answer shown reasonable?\",\"score\":{\"__fn\":\"(a, b) => 'Score: ' + a + ' out of ' + b\"},\"res\":{\"__fn\":\"(good, ok, est, real, chk) => (good ? 'Well judged! ' : 'Look again. ') + 'Estimate: ' + est + '. ' + (ok ? 'The answer shown is right.' : 'The answer shown is wrong: it should be ' + real + '.') + ' Check with the inverse: ' + chk + '.'\"}}), document.getElementById('g5-s204')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Words such as \"altogether\" and \"total\" usually mean add; \"how many more\", \"difference\" and \"left\" usually mean subtract. Always read the whole problem.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Which is the best estimate for 38 912 + 21 105?",
     "options": [
      "60 000",
      "70 000",
      "6 000",
      "50 000"
     ],
     "answer": 0,
     "topic": "Estimate and check"
    },
    {
     "type": "mc",
     "text": "Which calculation checks that 6 930 − 3 745 = 3 185?",
     "options": [
      "6 930 + 3 745",
      "3 185 − 3 745",
      "6 930 + 3 185",
      "3 185 + 3 745"
     ],
     "answer": 3,
     "topic": "Estimate and check"
    },
    {
     "type": "mc",
     "text": "Lindiwe says 63 450 − 18 970 = 54 480. Estimate. Is she right?",
     "options": [
      "No: it should be about 82 000.",
      "No: it should be about 44 000.",
      "Yes: it is about 54 000."
     ],
     "answer": 1,
     "topic": "Estimate and check"
    },
    {
     "type": "input",
     "text": "Veli's shopping costs R138. He pays with a R200 note. How much change does he get?",
     "answer": "R62",
     "topic": "Estimate and check"
    },
    {
     "type": "input",
     "text": "Estimate 4 815 + 3 290 by rounding each number to the nearest 1 000.",
     "answer": "8 000",
     "topic": "Estimate and check"
    },
    {
     "type": "input",
     "text": "The sum of two numbers is 50 000. One of the numbers is 23 456. What is the other number?",
     "answer": "26 544",
     "topic": "Estimate and check"
    },
    {
     "type": "input",
     "text": "A library has 12 450 books. It gives away 1 375 books and buys 2 600 new ones. How many books does it have now?",
     "answer": "13 675",
     "topic": "Estimate and check"
    },
    {
     "type": "input",
     "text": "A car travelled 35 680 km last year and 28 945 km this year. How many more kilometres did it travel last year?",
     "answer": "6 735",
     "topic": "Estimate and check"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 2,
  "chapterName": "Addition and Subtraction",
  "topics": [
   {
    "name": "Clever calculating",
    "questions": [
     {
      "num": "1",
      "text": "Break down the second number to calculate.",
      "parts": [
       {
        "label": "a)",
        "text": "53 246 + 4 132",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "68 579 − 5 324",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Round off and compensate.",
      "parts": [
       {
        "label": "a)",
        "text": "6 487 + 2 998",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "9 364 − 4 997",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "24 150 + 9 990",
        "marks": 2
       }
      ]
     },
     {
      "num": "3",
      "text": "Group the numbers cleverly, then calculate.",
      "parts": [
       {
        "label": "a)",
        "text": "275 + 680 + 25",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "1 450 + 3 670 + 550",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Adding in columns",
    "questions": [
     {
      "num": "4",
      "text": "Add in columns.",
      "parts": [
       {
        "label": "a)",
        "text": "42 315 + 35 472",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "28 647 + 14 586",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "56 078 + 9 965",
        "marks": 3
       }
      ]
     },
     {
      "num": "5",
      "text": "Add the three numbers: 12 405 + 8 976 + 30 019",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     },
     {
      "num": "6",
      "text": "A school raised R18 750 at a fun day and R9 485 at a market day. How much did it raise altogether?",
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
    "name": "Subtracting in columns",
    "questions": [
     {
      "num": "7",
      "text": "Subtract in columns.",
      "parts": [
       {
        "label": "a)",
        "text": "68 459 − 32 136",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "74 306 − 28 549",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "90 000 − 45 678",
        "marks": 3
       }
      ]
     },
     {
      "num": "8",
      "text": "Find the missing number.",
      "parts": [
       {
        "label": "a)",
        "text": "□ + 15 678 = 42 300",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "56 000 − □ = 27 455",
        "marks": 2
       }
      ]
     },
     {
      "num": "9",
      "text": "A car costs R85 450. Dad pays R39 875 now. How much does he still owe?",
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
    "name": "Estimate and check",
    "questions": [
     {
      "num": "10",
      "text": "Estimate first by rounding to the nearest 1 000. Then calculate the exact answer.",
      "parts": [
       {
        "label": "a)",
        "text": "27 815 + 14 290",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "61 204 − 38 795",
        "marks": 3
       }
      ]
     },
     {
      "num": "11",
      "text": "Calculate. Then check your answer with the inverse operation.",
      "parts": [
       {
        "label": "a)",
        "text": "45 678 + 23 945",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "80 512 − 36 788",
        "marks": 3
       }
      ]
     },
     {
      "num": "12",
      "text": "A shop had R25 000 in the bank. It paid R8 760 for stock and then received R12 345 from sales. How much is in the bank now?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     },
     {
      "num": "13",
      "text": "Mrs Dlamini drove 1 245 km in January, 986 km in February and 1 530 km in March.",
      "parts": [
       {
        "label": "a)",
        "text": "How far did she drive altogether?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "How much further did she drive in March than in February?",
        "marks": 2
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 2,
  "chapterName": "Chapter 2 — Addition and Subtraction",
  "topics": [
   {
    "name": "Clever calculating",
    "answers": [
     {
      "num": "Q1a",
      "ans": "57 378",
      "note": "+ 4 000 + 100 + 30 + 2"
     },
     {
      "num": "Q1b",
      "ans": "63 255",
      "note": "− 5 000 − 300 − 20 − 4"
     },
     {
      "num": "Q2a",
      "ans": "9 485",
      "note": "+ 3 000, then − 2"
     },
     {
      "num": "Q2b",
      "ans": "4 367",
      "note": "− 5 000, then + 3"
     },
     {
      "num": "Q2c",
      "ans": "34 140",
      "note": "+ 10 000, then − 10"
     },
     {
      "num": "Q3a",
      "ans": "980",
      "note": "(275 + 25) + 680 = 300 + 680"
     },
     {
      "num": "Q3b",
      "ans": "5 670",
      "note": "(1 450 + 550) + 3 670 = 2 000 + 3 670"
     }
    ]
   },
   {
    "name": "Adding in columns",
    "answers": [
     {
      "num": "Q4a",
      "ans": "77 787",
      "note": "no carrying"
     },
     {
      "num": "Q4b",
      "ans": "43 233",
      "note": "carry in the units, tens and hundreds"
     },
     {
      "num": "Q4c",
      "ans": "66 043",
      "note": "carry in every column from the units to the thousands"
     },
     {
      "num": "Q5",
      "ans": "51 400",
      "note": "12 405 + 8 976 = 21 381; 21 381 + 30 019 = 51 400"
     },
     {
      "num": "Q6",
      "ans": "R28 235",
      "note": "R18 750 + R9 485"
     }
    ]
   },
   {
    "name": "Subtracting in columns",
    "answers": [
     {
      "num": "Q7a",
      "ans": "36 323",
      "note": "no exchanging"
     },
     {
      "num": "Q7b",
      "ans": "45 757",
      "note": "exchange in the units, tens, hundreds and thousands"
     },
     {
      "num": "Q7c",
      "ans": "44 322",
      "note": "exchange across all the zeros"
     },
     {
      "num": "Q8a",
      "ans": "26 622",
      "note": "42 300 − 15 678"
     },
     {
      "num": "Q8b",
      "ans": "28 545",
      "note": "56 000 − 27 455"
     },
     {
      "num": "Q9",
      "ans": "R45 575",
      "note": "R85 450 − R39 875"
     }
    ]
   },
   {
    "name": "Estimate and check",
    "answers": [
     {
      "num": "Q10a",
      "ans": "28 000 + 14 000 = 42 000; 42 105",
      "note": "estimate, then the exact answer"
     },
     {
      "num": "Q10b",
      "ans": "61 000 − 39 000 = 22 000; 22 409",
      "note": "estimate, then the exact answer"
     },
     {
      "num": "Q11a",
      "ans": "69 623",
      "note": "check: 69 623 − 23 945 = 45 678"
     },
     {
      "num": "Q11b",
      "ans": "43 724",
      "note": "check: 43 724 + 36 788 = 80 512"
     },
     {
      "num": "Q12",
      "ans": "R28 585",
      "note": "R25 000 − R8 760 = R16 240; R16 240 + R12 345 = R28 585"
     },
     {
      "num": "Q13a",
      "ans": "3 761 km",
      "note": "1 245 + 986 + 1 530"
     },
     {
      "num": "Q13b",
      "ans": "544 km",
      "note": "1 530 − 986"
     }
    ]
   }
  ]
 }
});
