// Math Magician — Grade 5, Chapter 10 (Long Multiplication and Division)
// Generated from one bilingual source (scripts/math-gr5/gen_ch10.js); edit both languages there.
MathMagician.registerChapter(10, {
 "topics": [
  {
   "id": 1001,
   "chapter": 10,
   "name": "Long multiplication",
   "fullName": "Multiplying 3-digit by 2-digit numbers",
   "lesson": {
    "heading": "Multiplying 3-digit by 2-digit numbers",
    "sub": "Chapter 10 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/tractor.webp\" srcset=\"/assets/stickers/tractor@2x.webp 2x\" alt=\"\"><p>To multiply a 3-digit number by a 2-digit number, split the 2-digit number into <strong>tens and units</strong>. Multiply by each part, then add the two answers. Always <strong>estimate</strong> first so you can tell if your answer makes sense.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Using the distributive property</div><p>547 × 45 = 547 × (40 + 5) = 547 × 40 + 547 × 5 = 21&nbsp;880 + 2&nbsp;735 = <strong>24&nbsp;615</strong>.<br>Estimate: 500 × 50 = 25&nbsp;000, so 24&nbsp;615 is reasonable.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ In columns</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">418 × 36</span>: first <span class=\"math\">418 × 6 = 2&nbsp;508</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Then <span class=\"math\">418 × 30 = 12&nbsp;540</span> (418 × 3 = 1&nbsp;254, and × 10 puts a 0 at the end).</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Add: <span class=\"math\">2&nbsp;508 + 12&nbsp;540 = 15&nbsp;048</span>. Estimate 400 × 40 = 16&nbsp;000 ✓.</span></div></div><div class=\"g4-sim\" id=\"g5-s1001\"><h4>🎮 Long Multiplication Frame</h4><p class=\"how\">Split the 2-digit number into tens and units, and multiply by each part.</p><div data-k=\"frame\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const fr = q(root, 'frame'), out = q(root, 'out');\n  let a = 0, b = 0;\n  const box = (k, w) => '<input class=\"g4-input\" data-b=\"' + k + '\" inputmode=\"numeric\" aria-label=\"' + L.lab[k] + '\" style=\"width:' + w + 'px;text-align:right;font-family:inherit\">';\n  const line = (left, right, note) => '<div style=\"display:flex;justify-content:flex-end;align-items:center;gap:8px;min-height:46px\"><span style=\"opacity:.75;font-size:15px;margin-right:auto\">' + (note || '') + '</span><span style=\"font-size:22px;min-width:22px;text-align:center\">' + left + '</span>' + right + '</div>';\n  function fresh() {\n    a = rnd(112, 989); b = rnd(1, 9) * 10 + rnd(1, 9); if (b < 12) b = 12 + rnd(0, 7);\n    const big = s => '<span style=\"font-size:26px;font-weight:800;letter-spacing:1px;min-width:120px;text-align:right\">' + s + '</span>';\n    fr.innerHTML = '<div style=\"max-width:330px;margin:0 auto\">' + line('', box('est', 120), L.est(Math.round(a / 100) * 100, Math.round(b / 10) * 10)) + '<hr style=\"border:0;border-top:1px dashed rgba(226,232,240,.3);margin:6px 0\">' +\n      line('', big(fmt(a))) + line('×', big(b)) + '<div style=\"border-top:3px solid currentColor;margin:2px 0 4px auto;width:170px\"></div>' +\n      line('', box('p1', 120), L.row1(a, b % 10)) + line('+', box('p2', 120), L.row2(a, b - b % 10)) + '<div style=\"border-top:3px solid currentColor;margin:2px 0 4px auto;width:170px\"></div>' + line('', box('tot', 120), L.totLab) + '</div>';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const u = b % 10, t = b - u, want = { est: Math.round(a / 100) * 100 * Math.round(b / 10) * 10, p1: a * u, p2: a * t, tot: a * b };\n    let first = null;\n    ['est', 'p1', 'p2', 'tot'].forEach(k => { const i = fr.querySelector('[data-b=\"' + k + '\"]'), ok = num(i.value) === want[k]; i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && !first) first = k; });\n    if (!first) { out.className = 'g4-out good'; out.innerHTML = L.good(fmt(a * b), fmt(want.est)); }\n    else { out.className = 'g4-out bad'; out.innerHTML = L.bad(first, a, u, t); }\n  }\n  root.addEventListener('click', e => { const bt = e.target.closest('button'); if (!bt) return; if (bt.dataset.k === 'check') check(); else if (bt.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"lab\":{\"est\":\"estimate\",\"p1\":\"first part product\",\"p2\":\"second part product\",\"tot\":\"total\"},\"est\":{\"__fn\":\"(a, b) => 'Estimate: ' + a + ' × ' + b\"},\"row1\":{\"__fn\":\"(a, u) => a + ' × ' + u\"},\"row2\":{\"__fn\":\"(a, t) => a + ' × ' + t\"},\"totLab\":\"total\",\"ask\":\"Estimate first. Then fill in the two part products and add them.\",\"good\":{\"__fn\":\"(t, e) => 'Correct! The answer is ' + t + ', close to your estimate of ' + e + '.'\"},\"bad\":{\"__fn\":\"(k, a, u, t) => k === 'est' ? 'Check the estimate: round the first number to the nearest 100 and the second to the nearest 10, then multiply.' : k === 'p1' ? 'Check the first row: ' + a + ' × ' + u + '.' : k === 'p2' ? 'Check the second row: ' + a + ' × ' + t + '. It ends in 0, because ' + t + ' is tens.' : 'Your part products are right. Now add them carefully.'\"}}), document.getElementById('g5-s1001')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>The second row is always a multiple of 10. If it does not end in 0, you forgot that the digit stands for tens.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Which is the best estimate for 682 × 38?",
     "options": [
      "28 000",
      "2 800",
      "280 000",
      "21 000"
     ],
     "answer": 0,
     "topic": "Long multiplication"
    },
    {
     "type": "input",
     "text": "324 × 23 = ?",
     "answer": "7 452",
     "topic": "Long multiplication"
    },
    {
     "type": "input",
     "text": "527 × 43 = ?",
     "answer": "22 661",
     "topic": "Long multiplication"
    },
    {
     "type": "input",
     "text": "In 263 × 47, what is the part product 263 × 40?",
     "answer": "10 520",
     "topic": "Long multiplication"
    },
    {
     "type": "input",
     "text": "605 × 18 = ?",
     "answer": "10 890",
     "topic": "Long multiplication"
    },
    {
     "type": "mc",
     "text": "Thabo worked out 312 × 24 as 1 248 + 624 = 1 872. What went wrong?",
     "options": [
      "He should have subtracted.",
      "312 × 4 is not 1 248.",
      "Nothing: he is right.",
      "He forgot that the 2 stands for 20: it should be 6 240."
     ],
     "answer": 3,
     "topic": "Long multiplication"
    },
    {
     "type": "input",
     "text": "A school buys 36 boxes of pencils. Each box has 144 pencils. How many pencils is that?",
     "answer": "5 184",
     "topic": "Long multiplication"
    },
    {
     "type": "input",
     "text": "A hall has 28 rows of 175 seats. 3 650 people sit down. How many seats are still empty?",
     "answer": "1 250",
     "topic": "Long multiplication"
    }
   ]
  },
  {
   "id": 1002,
   "chapter": 10,
   "name": "Clever multiplying",
   "fullName": "Multiplication strategies: rounding and compensating, factors, doubling and halving",
   "lesson": {
    "heading": "Multiplication strategies: rounding and compensating, factors, doubling and halving",
    "sub": "Chapter 10 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/mealie.webp\" srcset=\"/assets/stickers/mealie@2x.webp 2x\" alt=\"\"><p>There is more than one way to multiply. Choose the way that makes the numbers easy.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Three clever ways</div><p><strong>Round and compensate:</strong> 547 × 45 = 547 × 50 − 547 × 5 = 27&nbsp;350 − 2&nbsp;735 = 24&nbsp;615.<br><strong>Factors:</strong> 214 × 6 = 214 × 2 × 3 = 428 × 3 = 1&nbsp;284.<br><strong>Double and halve:</strong> 125 × 48 = 250 × 24 = 500 × 12 = 1&nbsp;000 × 6 = 6&nbsp;000.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Choosing a way</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>399 × 21 is close to 400 × 21 = 8&nbsp;400. Take one 21 away: <strong>8&nbsp;379</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>25 × 36: halve 36 and double 25 → 50 × 18 → 100 × 9 = <strong>900</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s1002\"><h4>🎮 Double and Halve</h4><p class=\"how\">Each button halves one number and doubles the other.</p><div class=\"g4-big\" data-k=\"pair\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"hl\">½ left · ×2 right</button><button class=\"g4-btn ghost\" data-k=\"hr\">×2 left · ½ right</button></div><ol data-k=\"log\" style=\"font-size:17px;margin:6px 0 6px 18px\"></ol><div class=\"g4-row\"><input class=\"g4-input\" data-k=\"ans\" inputmode=\"numeric\" aria-label=\"answer\" style=\"width:120px\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const pair = q(root, 'pair'), log = q(root, 'log'), out = q(root, 'out'), inp = q(root, 'ans'), bl = q(root, 'hl'), br = q(root, 'hr');\n  let x = 0, y = 0, prod = 0;\n  function show() {\n    pair.innerHTML = '<span style=\"font-size:32px;font-weight:900\">' + fmt(x) + ' × ' + fmt(y) + '</span>';\n    bl.disabled = x % 2 !== 0; br.disabled = y % 2 !== 0;\n  }\n  function fresh() {\n    const R = [10, 100, 100, 1000][rnd(0, 3)], s = rnd(3, 9);\n    x = R; y = s; const steps = R === 10 ? 1 : R === 100 ? 2 : 3;\n    for (let i = 0; i < steps; i++) { x /= 2; y *= 2; }\n    if (Math.random() < 0.5) [x, y] = [y, x];\n    prod = x * y; log.innerHTML = ''; inp.value = ''; show();\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const bt = e.target.closest('button'); if (!bt) return;\n    if (bt.dataset.k === 'hl' && x % 2 === 0) { log.innerHTML += '<li>' + fmt(x) + ' × ' + fmt(y) + ' = ' + fmt(x / 2) + ' × ' + fmt(y * 2) + '</li>'; x /= 2; y *= 2; show(); }\n    else if (bt.dataset.k === 'hr' && y % 2 === 0) { log.innerHTML += '<li>' + fmt(x) + ' × ' + fmt(y) + ' = ' + fmt(x * 2) + ' × ' + fmt(y / 2) + '</li>'; x *= 2; y /= 2; show(); }\n    else if (bt.dataset.k === 'check') { const ok = num(inp.value) === prod; out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = ok ? L.good(fmt(prod)) : L.bad; }\n    else if (bt.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) { q(root, 'check').click(); } });\n  fresh();\n})(__rev({\"ask\":\"Halve one number and double the other until the multiplication is easy. Then type the answer.\",\"good\":{\"__fn\":\"p => 'Correct! The answer is ' + p + '. The product stayed the same at every step.'\"},\"bad\":\"Not yet. Keep halving and doubling until one number is 10, 100 or 1 000.\"}), document.getElementById('g5-s1002')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Doubling one number and halving the other keeps the answer the same: 2 × 3 × 4 = 24 and 4 × 3 × 2 = 24.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "638 × 27 = 638 × 20 + 638 × ?",
     "answer": "7",
     "topic": "Clever multiplying"
    },
    {
     "type": "mc",
     "text": "Which is the same as 423 × 38?",
     "options": [
      "423 × 30 × 8",
      "400 × 38 + 23",
      "423 × 40 − 423 × 2",
      "423 × 40 + 423 × 2"
     ],
     "answer": 2,
     "topic": "Clever multiplying"
    },
    {
     "type": "input",
     "text": "25 × 28: halve 28 and double 25. What is the answer?",
     "answer": "700",
     "topic": "Clever multiplying"
    },
    {
     "type": "input",
     "text": "125 × 56 = ?",
     "answer": "7 000",
     "topic": "Clever multiplying"
    },
    {
     "type": "input",
     "text": "317 × 6 = 317 × 2 × 3. What is 317 × 2?",
     "answer": "634",
     "topic": "Clever multiplying"
    },
    {
     "type": "input",
     "text": "Use factors to work out 317 × 6.",
     "answer": "1 902",
     "topic": "Clever multiplying"
    },
    {
     "type": "input",
     "text": "Work out 299 × 34. (Hint: 300 × 34 − 34)",
     "answer": "10 166",
     "topic": "Clever multiplying"
    },
    {
     "type": "input",
     "text": "A minibus taxi carries 15 passengers. It makes 48 full trips. How many passengers is that?",
     "answer": "720",
     "topic": "Clever multiplying"
    }
   ]
  },
  {
   "id": 1003,
   "chapter": 10,
   "name": "Dividing by 2-digit numbers",
   "fullName": "Dividing by 2-digit numbers with a clue board",
   "lesson": {
    "heading": "Dividing by 2-digit numbers with a clue board",
    "sub": "Chapter 10 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/nest-eggs.webp\" srcset=\"/assets/stickers/nest-eggs@2x.webp 2x\" alt=\"\"><p>You do not need to know the 17 times table to divide by 17. Make a <strong>clue board</strong> of easy multiples, then take away big groups until less than 17 is left.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Building a clue board for 17</div><p>10 × 17 = 170 · 20 × 17 = 340 (double) · 5 × 17 = 85 (half of 170) · 2 × 17 = 34 · 6 × 17 = 102</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 442 ÷ 17</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Take away 20 × 17: <span class=\"math\">442 − 340 = 102</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Take away 6 × 17: <span class=\"math\">102 − 102 = 0</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>20 + 6 = <strong>26</strong>. Check: 26 × 17 = 260 + 182 = 442 ✓.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ When something is left over: 500 ÷ 23</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Take away 20 × 23: <span class=\"math\">500 − 460 = 40</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Take away 1 × 23: <span class=\"math\">40 − 23 = 17</span>. 17 is less than 23, so stop.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>500 ÷ 23 = <strong>21 remainder 17</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Take away 100 groups first: 2 756 ÷ 26</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>100 × 26 = 2&nbsp;600, and <span class=\"math\">2&nbsp;756 − 2&nbsp;600 = 156</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>6 × 26 = 156, and <span class=\"math\">156 − 156 = 0</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><span class=\"math\">100 + 6 = 106</span>, so 2&nbsp;756 ÷ 26 = <strong>106</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s1003\"><h4>🎮 Clue Board</h4><p class=\"how\">The clue board lists easy multiples of the divisor.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:28px\"></div><div class=\"g4-row\" data-k=\"board\" style=\"flex-wrap:wrap\"></div><p data-k=\"left\" style=\"font-size:18px;font-weight:700;text-align:center;margin:6px 0\"></p><ol data-k=\"log\" style=\"font-size:17px;margin:4px 0 6px 18px\"></ol><div class=\"g4-row\" style=\"font-size:20px;align-items:center\"><input class=\"g4-input\" data-k=\"q\" inputmode=\"numeric\" aria-label=\"answer\" style=\"width:80px\"> remainder <input class=\"g4-input\" data-k=\"r\" inputmode=\"numeric\" aria-label=\"remainder\" style=\"width:64px\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"undo\">Start again</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const task = q(root, 'task'), board = q(root, 'board'), log = q(root, 'log'), left = q(root, 'left'), out = q(root, 'out'), iq = q(root, 'q'), ir = q(root, 'r');\n  let d = 17, N = 442, rem = 442, got = 0;\n  const MULTS = [100, 50, 20, 10, 5, 2, 1];\n  function draw() {\n    board.innerHTML = MULTS.filter(m => m * d <= N).map(m => '<button class=\"g4-btn ghost\" data-m=\"' + m + '\"' + (m * d > rem ? ' disabled' : '') + ' style=\"min-width:120px\">' + m + ' × ' + d + ' = ' + fmt(m * d) + '</button>').join('');\n    left.textContent = L.left(fmt(rem), got);\n  }\n  function fresh() {\n    d = rnd(12, 39); const qq = Math.random() < 0.5 ? rnd(11, 40) : rnd(41, 150); N = qq * d + rnd(0, d - 1); if (N < 200) N += d * 10;\n    rem = N; got = 0; log.innerHTML = ''; iq.value = ''; ir.value = '';\n    task.textContent = fmt(N) + ' ÷ ' + d + ' = ?'; draw(); out.className = 'g4-out'; out.innerHTML = L.ask(d);\n  }\n  root.addEventListener('click', e => {\n    const bt = e.target.closest('button'); if (!bt) return;\n    if (bt.dataset.m) { const m = +bt.dataset.m; if (m * d > rem) return; log.innerHTML += '<li>' + fmt(rem) + ' − ' + fmt(m * d) + ' = ' + fmt(rem - m * d) + ' &nbsp;(' + m + ' × ' + d + ')</li>'; rem -= m * d; got += m; draw(); out.className = 'g4-out'; out.innerHTML = rem < d ? L.done : L.more; return; }\n    if (bt.dataset.k === 'undo') { fresh(); return; }\n    if (bt.dataset.k === 'new') return fresh();\n    if (bt.dataset.k !== 'check') return;\n    const Q = Math.floor(N / d), R = N % d, ok = num(iq.value) === Q && (num(ir.value) || 0) === R;\n    out.className = 'g4-out ' + (ok ? 'good' : 'bad');\n    out.innerHTML = ok ? L.good(fmt(N), d, Q, R, fmt(Q * d)) : rem >= d ? L.notDone(d) : L.bad;\n  });\n  fresh();\n})(__rev({\"left\":{\"__fn\":\"(r, g) => 'Left: ' + r + ' · groups so far: ' + g\"},\"ask\":{\"__fn\":\"d => 'Tap a clue to take that many groups of ' + d + ' away. Use big clues first.'\"},\"more\":\"Good. Take away more groups.\",\"done\":\"Less than the divisor is left. Add up the groups, then type the answer and the remainder.\",\"notDone\":{\"__fn\":\"d => 'You can still take away groups of ' + d + '. Keep going first.'\"},\"good\":{\"__fn\":\"(N, d, Q, R, p) => 'Correct! ' + N + ' ÷ ' + d + ' = ' + Q + (R ? ' remainder ' + R : '') + '. Check: ' + Q + ' × ' + d + ' = ' + p + (R ? ', + ' + R + ' = ' + N : '') + '.'\"},\"bad\":\"Not quite. Add up all the groups you took away; what is left is the remainder.\"}), document.getElementById('g5-s1003')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Estimate first: 442 ÷ 17 is about 400 ÷ 20 = 20, so the answer is a bit more than 20.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "322 ÷ 14 = ?",
     "answer": "23",
     "topic": "Dividing by 2-digit numbers"
    },
    {
     "type": "input",
     "text": "10 × 23 = 230. What is 20 × 23?",
     "answer": "460",
     "topic": "Dividing by 2-digit numbers"
    },
    {
     "type": "input",
     "text": "10 × 28 = 280. What is 5 × 28?",
     "answer": "140",
     "topic": "Dividing by 2-digit numbers"
    },
    {
     "type": "input",
     "text": "504 ÷ 24 = ?",
     "answer": "21",
     "topic": "Dividing by 2-digit numbers"
    },
    {
     "type": "input",
     "text": "875 ÷ 25 = ?",
     "answer": "35",
     "topic": "Dividing by 2-digit numbers"
    },
    {
     "type": "input",
     "text": "What is the remainder when 739 is divided by 32?",
     "answer": "3",
     "topic": "Dividing by 2-digit numbers"
    },
    {
     "type": "input",
     "text": "2 592 ÷ 18 = ?",
     "answer": "144",
     "topic": "Dividing by 2-digit numbers"
    },
    {
     "type": "mc",
     "text": "What is the best first step for 682 ÷ 31?",
     "options": [
      "Divide 682 by 3, then by 1.",
      "Take away 20 × 31 = 620.",
      "Take away 31 one at a time.",
      "Take away 100 × 31."
     ],
     "answer": 1,
     "topic": "Dividing by 2-digit numbers"
    }
   ]
  },
  {
   "id": 1004,
   "chapter": 10,
   "name": "Division problems",
   "fullName": "Division problems: remainders, rates and checking",
   "lesson": {
    "heading": "Division problems: remainders, rates and checking",
    "sub": "Chapter 10 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/car.webp\" srcset=\"/assets/stickers/car@2x.webp 2x\" alt=\"\"><p>In real problems you must decide what to do with a <strong>remainder</strong>, and you can always <strong>check</strong> a division by multiplying.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 What happens to the remainder?</div><p>312 learners and buses of 45: 312 ÷ 45 = 6 r 42. The 42 learners still need a bus, so <strong>round up: 7 buses</strong>.<br>500 eggs in boxes of 12: 500 ÷ 12 = 41 r 8. Only <strong>41 boxes are full</strong>; 8 eggs are left over.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Rate and checking</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A car travels 14 km on 1 litre of petrol. For 588 km it needs 588 ÷ 14 = <strong>42 litres</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Check 588 ÷ 14 = 42: 42 × 14 = 420 + 168 = 588 ✓.</span></div></div><div class=\"g4-sim\" id=\"g5-s1004\"><h4>🎮 Check It</h4><p class=\"how\">Multiplying undoes dividing: quotient × divisor + remainder must give the number you started with.</p><div class=\"g4-big\" data-k=\"st\"></div><div class=\"g4-row\"><input class=\"g4-input\" data-k=\"prod\" inputmode=\"numeric\" aria-label=\"your check\" style=\"width:120px\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-v=\"yes\">✓ It is right</button><button class=\"g4-btn ghost\" data-v=\"no\">✗ It is wrong</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><p data-k=\"score\" style=\"text-align:center;font-weight:700\"></p><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const st = q(root, 'st'), out = q(root, 'out'), inp = q(root, 'prod'), sc = q(root, 'score');\n  let N = 0, d = 0, qq = 0, r = 0, truth = true, right = 0, tries = 0, done = false;\n  function fresh() {\n    d = rnd(12, 48); const Q = rnd(21, 199), R = rnd(0, d - 1); N = Q * d + R; truth = Math.random() < 0.5;\n    qq = Q; r = R;\n    if (!truth) { if (Math.random() < 0.5) qq = Q + (Math.random() < 0.5 ? 1 : -1); else r = (R + rnd(1, d - 1)) % d; } // a different quotient or remainder can never give N\n    st.innerHTML = '<span style=\"font-size:26px;font-weight:900\">' + fmt(N) + ' ÷ ' + d + ' = ' + qq + (r ? ' ' + L.remWord + ' ' + r : '') + '</span>';\n    inp.value = ''; done = false; out.className = 'g4-out'; out.innerHTML = L.ask(qq, d, r);\n  }\n  root.addEventListener('click', e => {\n    const bt = e.target.closest('button'); if (!bt) return;\n    if (bt.dataset.k === 'new') return fresh();\n    if (!bt.dataset.v || done) return;\n    const p = num(inp.value), want = qq * d + r;\n    if (p !== want) { out.className = 'g4-out bad'; out.innerHTML = L.badProd(qq, d, r); return; }\n    done = true; tries++;\n    const ok = (bt.dataset.v === 'yes') === (want === N); if (ok) right++;\n    out.className = 'g4-out ' + (ok ? 'good' : 'bad');\n    out.innerHTML = (ok ? L.yes : L.no) + ' ' + (want === N ? L.isRight(fmt(want)) : L.isWrong(fmt(want), fmt(N), Math.floor(N / d), N % d));\n    sc.textContent = L.score(right, tries);\n  });\n  fresh();\n})(__rev({\"remWord\":\"r\",\"ask\":{\"__fn\":\"(q, d, r) => 'Work out ' + q + ' × ' + d + (r ? ' + ' + r : '') + ' and type it. Then say if the division is right.'\"},\"badProd\":{\"__fn\":\"(q, d, r) => 'Check your multiplication: ' + q + ' × ' + d + (r ? ' + ' + r : '') + '.'\"},\"yes\":\"Correct!\",\"no\":\"Not quite.\",\"isRight\":{\"__fn\":\"p => 'It gives ' + p + ', the number we started with, so the division is right.'\"},\"isWrong\":{\"__fn\":\"(p, N, Q, R) => 'It gives ' + p + ', not ' + N + ', so the division is wrong. The right answer is ' + Q + (R ? ' r ' + R : '') + '.'\"},\"score\":{\"__fn\":\"(a, b) => 'Score: ' + a + ' out of ' + b + '.'\"}}), document.getElementById('g5-s1004')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Read the question again after you divide: does it ask for full groups, for groups needed, or for what is left over?</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "A bus holds 52 people. 380 learners go on a trip. How many buses are needed?",
     "answer": "8",
     "topic": "Division problems"
    },
    {
     "type": "input",
     "text": "Bread rolls are packed in bags of 15. How many full bags can be packed with 400 rolls?",
     "answer": "26",
     "topic": "Division problems"
    },
    {
     "type": "mc",
     "text": "How do you check that 468 ÷ 13 = 36?",
     "options": [
      "13 ÷ 36",
      "36 × 13",
      "468 × 13",
      "468 − 36"
     ],
     "answer": 1,
     "topic": "Division problems"
    },
    {
     "type": "input",
     "text": "1 248 ÷ 24 = ?",
     "answer": "52",
     "topic": "Division problems"
    },
    {
     "type": "input",
     "text": "A car travels 16 km on 1 litre of petrol. How many litres does it need for 592 km?",
     "answer": "37",
     "topic": "Division problems"
    },
    {
     "type": "input",
     "text": "R936 is shared equally among 18 learners. How many rand does each learner get?",
     "answer": "52",
     "topic": "Division problems"
    },
    {
     "type": "input",
     "text": "3 125 ÷ 25 = ?",
     "answer": "125",
     "topic": "Division problems"
    },
    {
     "type": "input",
     "text": "A farmer packs 1 000 oranges into bags of 24. He sells each full bag for R30. How much money does he get for the full bags?",
     "answer": "1 230",
     "topic": "Division problems"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 10,
  "chapterName": "Long Multiplication and Division",
  "topics": [
   {
    "name": "Long multiplication",
    "questions": [
     {
      "num": "1",
      "text": "Calculate.",
      "parts": [
       {
        "label": "a)",
        "text": "234 × 16",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "509 × 27",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "873 × 45",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Look at 678 × 32.",
      "parts": [
       {
        "label": "a)",
        "text": "Estimate the answer by rounding.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Calculate the exact answer.",
        "marks": 3
       }
      ]
     },
     {
      "num": "3",
      "text": "A farmer plants 48 rows of cabbages with 125 cabbages in each row. How many cabbages does he plant?",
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
    "name": "Clever multiplying",
    "questions": [
     {
      "num": "4",
      "text": "Round and compensate.",
      "parts": [
       {
        "label": "a)",
        "text": "356 × 19 (use 356 × 20)",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "247 × 51 (use 247 × 50)",
        "marks": 2
       }
      ]
     },
     {
      "num": "5",
      "text": "Double and halve.",
      "parts": [
       {
        "label": "a)",
        "text": "35 × 16",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "125 × 24",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "Use factors: 163 × 12 = 163 × 3 × 4.",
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
    "name": "Dividing by 2-digit numbers",
    "questions": [
     {
      "num": "7",
      "text": "Divide. Use a clue board.",
      "parts": [
       {
        "label": "a)",
        "text": "672 ÷ 16",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "945 ÷ 21",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "860 ÷ 27",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "3 456 ÷ 32",
        "marks": 3
       }
      ]
     },
     {
      "num": "8",
      "text": "Write a clue board for 19.",
      "parts": [
       {
        "label": "a)",
        "text": "10 × 19",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "20 × 19",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "5 × 19",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "2 × 19",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Division problems",
    "questions": [
     {
      "num": "9",
      "text": "Solve. Say what you did with the remainder.",
      "parts": [
       {
        "label": "a)",
        "text": "400 learners go on a trip in buses with 48 seats. How many buses are needed?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "1 000 sweets are packed in packets of 32. How many full packets are there?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "How many sweets are left over?",
        "marks": 1
       }
      ]
     },
     {
      "num": "10",
      "text": "Check by multiplying: is 856 ÷ 37 = 23 remainder 5 right? Write ✓ or ✗.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     },
     {
      "num": "11",
      "text": "A truck drives 85 km every hour. How many hours does it take to drive 2 040 km?",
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
  "chapter": 10,
  "chapterName": "Chapter 10 — Long Multiplication and Division",
  "topics": [
   {
    "name": "Long multiplication",
    "answers": [
     {
      "num": "Q1a",
      "ans": "3 744",
      "note": "1 404 + 2 340"
     },
     {
      "num": "Q1b",
      "ans": "13 743",
      "note": "3 563 + 10 180"
     },
     {
      "num": "Q1c",
      "ans": "39 285",
      "note": "4 365 + 34 920"
     },
     {
      "num": "Q2a",
      "ans": "21 000",
      "note": "700 × 30"
     },
     {
      "num": "Q2b",
      "ans": "21 696",
      "note": "1 356 + 20 340"
     },
     {
      "num": "Q3",
      "ans": "6 000",
      "note": "125 × 48 = 1 000 + 5 000"
     }
    ]
   },
   {
    "name": "Clever multiplying",
    "answers": [
     {
      "num": "Q4a",
      "ans": "6 764",
      "note": "7 120 − 356"
     },
     {
      "num": "Q4b",
      "ans": "12 597",
      "note": "12 350 + 247"
     },
     {
      "num": "Q5a",
      "ans": "560",
      "note": "70 × 8 = 140 × 4 = 280 × 2"
     },
     {
      "num": "Q5b",
      "ans": "3 000",
      "note": "250 × 12 = 500 × 6 = 1 000 × 3"
     },
     {
      "num": "Q6",
      "ans": "1 956",
      "note": "163 × 3 = 489; 489 × 4"
     }
    ]
   },
   {
    "name": "Dividing by 2-digit numbers",
    "answers": [
     {
      "num": "Q7a",
      "ans": "42",
      "note": "40 × 16 = 640; 2 × 16 = 32"
     },
     {
      "num": "Q7b",
      "ans": "45",
      "note": "40 × 21 = 840; 5 × 21 = 105"
     },
     {
      "num": "Q7c",
      "ans": "31 (23)",
      "note": "remainder 23: 31 × 27 = 837; 860 − 837 = 23"
     },
     {
      "num": "Q7d",
      "ans": "108",
      "note": "100 × 32 = 3 200; 8 × 32 = 256"
     },
     {
      "num": "Q8a",
      "ans": "190",
      "note": ""
     },
     {
      "num": "Q8b",
      "ans": "380",
      "note": ""
     },
     {
      "num": "Q8c",
      "ans": "95",
      "note": "half of 190"
     },
     {
      "num": "Q8d",
      "ans": "38",
      "note": ""
     }
    ]
   },
   {
    "name": "Division problems",
    "answers": [
     {
      "num": "Q9a",
      "ans": "9",
      "note": "400 ÷ 48 = 8 r 16: round up"
     },
     {
      "num": "Q9b",
      "ans": "31",
      "note": "1 000 ÷ 32 = 31 r 8"
     },
     {
      "num": "Q9c",
      "ans": "8",
      "note": ""
     },
     {
      "num": "Q10",
      "ans": "✓",
      "note": "23 × 37 = 851; 851 + 5 = 856"
     },
     {
      "num": "Q11",
      "ans": "24",
      "note": "2 040 ÷ 85; 24 × 85 = 2 040"
     }
    ]
   }
  ]
 }
});
