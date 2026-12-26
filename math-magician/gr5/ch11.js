// Math Magician — Grade 5, Chapter 11 (Financial Mathematics)
// Generated from one bilingual source (scripts/math-gr5/gen_ch11.js); edit both languages there.
MathMagician.registerChapter(11, {
 "topics": [
  {
   "id": 1101,
   "chapter": 11,
   "name": "Rand and cents",
   "fullName": "Rand and cents: notes, coins and converting",
   "lesson": {
    "heading": "Rand and cents: notes, coins and converting",
    "sub": "Chapter 11 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/sa-flag.webp\" srcset=\"/assets/stickers/sa-flag@2x.webp 2x\" alt=\"\"><p>South African money is counted in <strong>rand (R)</strong> and <strong>cents (c)</strong>. <strong>R1 = 100c</strong>. We write R12,50 for 12 rand and 50 cents.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Converting</div><p>Rand to cents: × 100. R12,50 = 1 200c + 50c = <strong>1 250c</strong>.<br>Cents to rand: every 100c is R1. 375c = <strong>R3,75</strong>; 1 205c = <strong>R12,05</strong> (5 cents is written ,05).</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Comparing and rounding</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Which is more, R4,05 or 450c? R4,05 = 405c, so <strong>450c</strong> is more.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>R47,60 rounded to the nearest rand is <strong>R48</strong>, because 60c is more than half a rand.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ The fewest notes and coins for R137</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Take the biggest note that fits: R100. R37 is left.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Then R20 (R17 left), R10 (R7 left), R5 (R2 left) and R2.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>That is R100 + R20 + R10 + R5 + R2: <strong>5 notes and coins</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s1101\"><h4>🎮 Fewest Notes and Coins</h4><p class=\"how\">South African notes: R200, R100, R50, R20, R10. Coins: R5, R2, R1, 50c, 20c, 10c.</p><div class=\"g4-big\" data-k=\"goal\" style=\"font-size:30px\"></div><div class=\"g4-row\" data-k=\"pieces\" style=\"flex-wrap:wrap\"></div><div data-k=\"tray\" style=\"min-height:40px;text-align:center;margin:6px 0\"></div><p data-k=\"tot\" style=\"text-align:center;font-size:17px;margin:4px 0\"></p><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"undo\">↶ Take back</button><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const out = q(root, 'out'), goal = q(root, 'goal'), tray = q(root, 'tray'), tot = q(root, 'tot');\n  const PIECES = [20000, 10000, 5000, 2000, 1000, 500, 200, 100, 50, 20, 10];\n  const money = c => 'R' + fmt(Math.floor(c / 100)) + (c % 100 ? ',' + String(c % 100).padStart(2, '0') : '');\n  const lab = c => c >= 100 ? 'R' + c / 100 : c + 'c';\n  let want = 0, paid = [];\n  const best = v => { let n = 0; PIECES.forEach(p => { n += Math.floor(v / p); v %= p; }); return n; };\n  function draw() {\n    const s = paid.reduce((a, b) => a + b, 0);\n    tray.innerHTML = paid.length ? paid.slice().sort((a, b) => b - a).map(p => '<span style=\"display:inline-block;margin:3px;padding:4px 8px;border-radius:' + (p >= 1000 ? '4px' : '50%') + ';background:' + (p >= 1000 ? '#166534' : p >= 100 ? '#a16207' : '#78716c') + ';color:#fff;font-weight:800;font-size:15px;min-width:34px;text-align:center\">' + lab(p) + '</span>').join('') : '<span style=\"opacity:.85\">' + L.empty + '</span>';\n    tot.textContent = L.total(money(s), paid.length);\n  }\n  function fresh() {\n    want = rnd(12, 1999) * 100 + (Math.random() < 0.6 ? rnd(1, 9) * 10 : 0); paid = [];\n    goal.textContent = money(want); draw(); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.p) { paid.push(+b.dataset.p); draw(); return; }\n    if (b.dataset.k === 'undo') { paid.pop(); draw(); return; }\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.k !== 'check') return;\n    const s = paid.reduce((a, c) => a + c, 0), m = best(want);\n    if (s !== want) { out.className = 'g4-out bad'; out.innerHTML = s > want ? L.over(money(s - want)) : L.under(money(want - s)); return; }\n    out.className = 'g4-out ' + (paid.length === m ? 'good' : 'bad');\n    out.innerHTML = paid.length === m ? L.good(m) : L.more(paid.length, m);\n  });\n  q(root, 'pieces').innerHTML = PIECES.map(p => '<button class=\"g4-btn ghost\" data-p=\"' + p + '\" style=\"min-width:64px\">' + lab(p) + '</button>').join('');\n  fresh();\n})(__rev({\"empty\":\"Nothing yet\",\"total\":{\"__fn\":\"(m, n) => 'You have paid ' + m + ' with ' + n + ' piece' + (n === 1 ? '' : 's') + '.'\"},\"ask\":\"Pay the exact amount with as few notes and coins as you can.\",\"over\":{\"__fn\":\"d => 'Too much: you paid ' + d + ' extra. Take something off.'\"},\"under\":{\"__fn\":\"d => 'Not enough yet: ' + d + ' still to pay.'\"},\"good\":{\"__fn\":\"m => 'Correct! ' + m + ' pieces is the fewest possible: start with the biggest note that fits.'\"},\"more\":{\"__fn\":\"(n, m) => 'The amount is right, but you used ' + n + ' pieces. It can be done with ' + m + '. Use bigger notes and coins first.'\"}}), document.getElementById('g5-s1101')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>When you work with rand and cents together, change everything to cents first.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "R18,75 = ? cents",
     "answer": "1 875",
     "topic": "Rand and cents"
    },
    {
     "type": "mc",
     "text": "640c is the same as …",
     "options": [
      "R6,40",
      "R64,00",
      "R0,64",
      "R640"
     ],
     "answer": 0,
     "topic": "Rand and cents"
    },
    {
     "type": "input",
     "text": "What is the fewest number of notes and coins you need to pay exactly R85?",
     "answer": "4",
     "topic": "Rand and cents"
    },
    {
     "type": "mc",
     "text": "Which is more: R6,07 or 670c?",
     "options": [
      "R6,07",
      "They are the same.",
      "You cannot tell.",
      "670c"
     ],
     "answer": 3,
     "topic": "Rand and cents"
    },
    {
     "type": "input",
     "text": "R7,30 + R2,90 = ? cents",
     "answer": "1 020",
     "topic": "Rand and cents"
    },
    {
     "type": "input",
     "text": "Round R83,20 to the nearest rand. (Type the number of rand.)",
     "answer": "83",
     "topic": "Rand and cents"
    },
    {
     "type": "input",
     "text": "How many R5 coins make R100?",
     "answer": "20",
     "topic": "Rand and cents"
    },
    {
     "type": "input",
     "text": "Zanele has three R20 notes, four R5 coins and seven 50c coins. How much money does she have? (Type it like R12,50.)",
     "answer": "R83,50",
     "topic": "Rand and cents"
    }
   ]
  },
  {
   "id": 1102,
   "chapter": 11,
   "name": "Profit and loss",
   "fullName": "Buying and selling: profit and loss",
   "lesson": {
    "heading": "Buying and selling: profit and loss",
    "sub": "Chapter 11 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/ice-cream.webp\" srcset=\"/assets/stickers/ice-cream@2x.webp 2x\" alt=\"\"><p>Shops buy things at a <strong>cost price</strong> and sell them at a <strong>selling price</strong>. If you sell for more than it cost, you make a <strong>profit</strong>. If you sell for less, you make a <strong>loss</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Profit and loss</div><p>profit = selling price − cost price (when you sell for more)<br>loss = cost price − selling price (when you sell for less)</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ A tuck shop</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Thabo buys 12 apples for R36 and sells each one for R5. He gets 12 × R5 = R60, so his profit is R60 − R36 = <strong>R24</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>A pack of 24 juices costs R180. R7 each gives R168 (a loss). R8 each gives R192, so <strong>R8</strong> is the lowest price with no loss.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Working back from the profit</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>It costs R60 to bake 20 muffins and you want a profit of R40. You must get <span class=\"math\">60 + 40 = 100</span> rand, so each muffin must sell for <span class=\"math\">100 ÷ 20 = 5</span>: <strong>R5</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>You sell 30 pens at R5 each and make a profit of R45. You get <span class=\"math\">30 × 5 = 150</span> rand. Take away the profit to find the cost: <span class=\"math\">150 − 45 = 105</span>. The pens cost you <strong>R105</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s1102\"><h4>🎮 Tuck Shop Price</h4><p class=\"how\">You sell every item in the pack at the same price.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:20px\"></div><div class=\"g4-row\" style=\"align-items:center\"><button class=\"g4-btn ghost\" data-d=\"-5\">−5</button><button class=\"g4-btn ghost\" data-d=\"-1\">−1</button><span data-k=\"price\" style=\"font-size:30px;font-weight:900;min-width:70px;text-align:center\"></span><button class=\"g4-btn ghost\" data-d=\"1\">+1</button><button class=\"g4-btn ghost\" data-d=\"5\">+5</button></div><p data-k=\"sum\" style=\"text-align:center;font-size:18px;margin:6px 0\"></p><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const task = q(root, 'task'), out = q(root, 'out'), pr = q(root, 'price'), sum = q(root, 'sum');\n  let n = 12, cost = 50, goal = 10, price = 1;\n  function show() {\n    const inc = n * price, p = inc - cost;\n    pr.textContent = 'R' + price;\n    sum.innerHTML = L.sum(n, price, fmt(inc), fmt(cost), p);\n  }\n  function fresh() {\n    n = [6, 8, 10, 12, 15, 20, 24][rnd(0, 6)]; cost = rnd(n * 2, n * 6); goal = Math.random() < 0.3 ? 0 : rnd(1, 6) * 5; price = 1;\n    task.textContent = goal ? L.task(n, cost, goal) : L.even(n, cost);\n    show(); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.d) { price = Math.max(1, Math.min(30, price + +b.dataset.d)); show(); return; }\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.k !== 'check') return;\n    const best = Math.ceil((cost + goal) / n), p = n * price - cost;\n    if (price === best) { out.className = 'g4-out good'; out.innerHTML = L.good(price, p); }\n    else { out.className = 'g4-out bad'; out.innerHTML = p < goal ? L.low : L.high(price - 1, n * (price - 1) - cost); }\n  });\n  fresh();\n})(__rev({\"task\":{\"__fn\":\"(n, c, g) => 'A pack of ' + n + ' items costs R' + c + '. Find the lowest price per item that makes a profit of at least R' + g + '.'\"},\"even\":{\"__fn\":\"(n, c) => 'A pack of ' + n + ' items costs R' + c + '. Find the lowest price per item so that you do not make a loss.'\"},\"sum\":{\"__fn\":\"(n, p, inc, c, pr) => n + ' × R' + p + ' = R' + inc + ' income. Cost R' + c + '. ' + (pr > 0 ? '<strong style=\\\"color:#22c55e\\\">Profit R' + pr + '</strong>' : pr < 0 ? '<strong style=\\\"color:#f43f5e\\\">Loss R' + (-pr) + '</strong>' : '<strong>No profit, no loss</strong>')\"},\"ask\":\"Change the price with the buttons, then tap Check.\",\"good\":{\"__fn\":\"(p, pr) => 'Correct! R' + p + ' each is the lowest price that works' + (pr ? ' (profit R' + pr + ').' : '.')\"},\"low\":\"Too low: you do not make enough. Raise the price.\",\"high\":{\"__fn\":\"(p, pr) => 'That works, but you could charge less: R' + p + ' each gives ' + (pr >= 0 ? 'R' + pr : 'a loss of R' + (-pr)) + '. Find the lowest price.'\"}}), document.getElementById('g5-s1102')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Work out the total money you get (income) first, then compare it with what you paid.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "A toy costs a shop R30. The shop sells it for R45. What is the profit, in rand?",
     "answer": "15",
     "topic": "Profit and loss"
    },
    {
     "type": "mc",
     "text": "Ayanda bought a bag for R80 and sold it for R65. What happened?",
     "options": [
      "a loss of R145",
      "a profit of R145",
      "a loss of R15",
      "a profit of R15"
     ],
     "answer": 2,
     "topic": "Profit and loss"
    },
    {
     "type": "input",
     "text": "Thabo buys 14 oranges for R40 and sells each orange for R4. What is his profit, in rand?",
     "answer": "16",
     "topic": "Profit and loss"
    },
    {
     "type": "mc",
     "text": "What does profit mean?",
     "options": [
      "The money you spent",
      "Selling for more than it cost",
      "Selling for less than it cost",
      "The price you paid"
     ],
     "answer": 1,
     "topic": "Profit and loss"
    },
    {
     "type": "input",
     "text": "A packet of 20 sweets costs R30. Lerato sells each sweet for R2. What is her profit, in rand?",
     "answer": "10",
     "topic": "Profit and loss"
    },
    {
     "type": "input",
     "text": "It costs R70 to bake 10 cupcakes. What price must each cupcake sell for to make a profit of R50? (in rand)",
     "answer": "12",
     "topic": "Profit and loss"
    },
    {
     "type": "input",
     "text": "Sipho sold 25 lollipops at R4 each and made a profit of R35. How much did the lollipops cost him, in rand?",
     "answer": "65",
     "topic": "Profit and loss"
    },
    {
     "type": "input",
     "text": "A pack of 18 juices costs R120. What is the lowest whole-rand price for each juice so that there is no loss?",
     "answer": "7",
     "topic": "Profit and loss"
    }
   ]
  },
  {
   "id": 1103,
   "chapter": 11,
   "name": "Budgets and saving",
   "fullName": "Budgets: income, spending and saving",
   "lesson": {
    "heading": "Budgets: income, spending and saving",
    "sub": "Chapter 11 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/kraal.webp\" srcset=\"/assets/stickers/kraal@2x.webp 2x\" alt=\"\"><p>A <strong>budget</strong> is a plan for your money: how much comes in (<strong>income</strong>), how much goes out (<strong>expenses</strong>) and how much you <strong>save</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Planning</div><p>income − expenses = money left over (to save or spend)<br>To find how long it takes to save: divide what you still need by what you save each time, and <strong>round up</strong> if there is a remainder.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ A monthly budget</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Income R1&nbsp;200. Food R450, transport R280, airtime R150. Expenses: 450 + 280 + 150 = R880. Saved: 1&nbsp;200 − 880 = <strong>R320</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Saving R45 a week for a R400 phone: 400 ÷ 45 = 8 r 40. After 8 weeks she has only R360, so she needs <strong>9 weeks</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s1103\"><h4>🎮 Savings Jar</h4><p class=\"how\">The green line shows the price. Each week the same amount goes into the jar.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:19px\"></div><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 260\" style=\"max-width:300px\" role=\"img\" aria-label=\"savings jar\"></svg></div><div class=\"g4-row\" style=\"font-size:20px;align-items:center\"><input class=\"g4-input\" data-k=\"weeks\" inputmode=\"numeric\" aria-label=\"weeks\" style=\"width:70px\"> weeks</div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const task = q(root, 'task'), svg = q(root, 'svg'), out = q(root, 'out'), inp = q(root, 'weeks');\n  let G = 300, S = 0, w = 25;\n  function jar(weeks) {\n    const have = Math.min(G, S + weeks * w), h = have / G * 200;\n    let g = '<path d=\"M120 30 V230 Q120 250 140 250 H260 Q280 250 280 230 V30\" fill=\"rgba(255,255,255,.04)\" stroke=\"#e2e8f0\" stroke-width=\"4\"/>';\n    g += '<rect x=\"123\" y=\"' + (248 - h).toFixed(1) + '\" width=\"154\" height=\"' + h.toFixed(1) + '\" fill=\"#facc15\" opacity=\".8\"/>';\n    g += '<line x1=\"110\" y1=\"48\" x2=\"290\" y2=\"48\" stroke=\"#22c55e\" stroke-width=\"3\" stroke-dasharray=\"8 5\"/><text x=\"296\" y=\"54\" font-size=\"18\" font-weight=\"800\" fill=\"#22c55e\">R' + fmt(G) + '</text>';\n    g += '<text x=\"200\" y=\"' + Math.max(70, 240 - h).toFixed(0) + '\" font-size=\"22\" font-weight=\"900\" text-anchor=\"middle\" fill=\"#fff\">R' + fmt(S + weeks * w) + '</text>';\n    svg.innerHTML = g;\n  }\n  function fresh() {\n    w = [15, 20, 25, 30, 35, 40, 45, 50][rnd(0, 7)]; S = Math.random() < 0.5 ? 0 : rnd(2, 8) * 10; G = S + (rnd(3, 12) - 1) * w + rnd(1, w / 5) * 5; // 3 to 12 weeks\n    task.textContent = S ? L.taskS(G, S, w) : L.task(G, w);\n    inp.value = ''; jar(0); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.k !== 'check') return;\n    const need = Math.ceil((G - S) / w), u = num(inp.value); if (u === null) return;\n    let k = 0; const tick = () => { jar(k); if (k < need) { k++; setTimeout(tick, 140); } }; tick();\n    out.className = 'g4-out ' + (u === need ? 'good' : 'bad');\n    out.innerHTML = u === need ? L.good(need, fmt(S + need * w), fmt(S + need * w - G)) : L.bad(need, fmt(S + (need - 1) * w), fmt(G));\n  });\n  fresh();\n})(__rev({\"task\":{\"__fn\":\"(G, w) => 'You want something that costs R' + G + '. You save R' + w + ' every week. How many weeks until you can buy it?'\"},\"taskS\":{\"__fn\":\"(G, S, w) => 'You want something that costs R' + G + '. You already have R' + S + ' and save R' + w + ' every week. How many weeks until you can buy it?'\"},\"ask\":\"Type the number of weeks, then tap Check to watch the jar fill.\",\"good\":{\"__fn\":\"(n, have, extra) => 'Correct! After ' + n + ' weeks you have R' + have + (extra !== '0' ? ', with R' + extra + ' to spare.' : ', exactly enough.')\"},\"bad\":{\"__fn\":\"(n, short, G) => 'Not quite. It takes ' + n + ' weeks: one week earlier you would only have R' + short + ', less than R' + G + '.'\"}}), document.getElementById('g5-s1103')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Things you must pay for (needs) come first in a budget; things you would like (wants) come after.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Lebo earns R250 and spends R185. How much does she have left, in rand?",
     "answer": "65",
     "topic": "Budgets and saving"
    },
    {
     "type": "input",
     "text": "Kabelo saves R35 every week. How much has he saved after 8 weeks, in rand?",
     "answer": "280",
     "topic": "Budgets and saving"
    },
    {
     "type": "input",
     "text": "A bicycle costs R960. Nomsa saves R80 every month. How many months does she need?",
     "answer": "12",
     "topic": "Budgets and saving"
    },
    {
     "type": "input",
     "text": "Thandi saves R65 every week for a phone that costs R500. How many weeks does she need?",
     "answer": "8",
     "topic": "Budgets and saving"
    },
    {
     "type": "mc",
     "text": "What is a budget?",
     "options": [
      "A price tag",
      "A plan for how to spend and save money",
      "A kind of bank",
      "A till slip from a shop"
     ],
     "answer": 1,
     "topic": "Budgets and saving"
    },
    {
     "type": "input",
     "text": "A family has R1 500 a month. They spend R520 on food, R340 on transport and R160 on airtime, and save the rest. How much do they save, in rand?",
     "answer": "480",
     "topic": "Budgets and saving"
    },
    {
     "type": "input",
     "text": "Ma budgets R600 for groceries. She spends R148, R96 and R215. How much of her budget is left, in rand?",
     "answer": "141",
     "topic": "Budgets and saving"
    },
    {
     "type": "input",
     "text": "Lindiwe has R120 and saves R25 every week. How many weeks until she can buy a radio that costs R330?",
     "answer": "9",
     "topic": "Budgets and saving"
    }
   ]
  },
  {
   "id": 1104,
   "chapter": 11,
   "name": "Best buys",
   "fullName": "Best buys, discounts and special offers",
   "lesson": {
    "heading": "Best buys, discounts and special offers",
    "sub": "Chapter 11 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/banana.webp\" srcset=\"/assets/stickers/banana@2x.webp 2x\" alt=\"\"><p>To find the <strong>best buy</strong>, compare the price of <strong>one item</strong> (or one kilogram, or one litre). Shops also give <strong>discounts</strong> (money off) and special offers.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Price for one</div><p>4 for R24 → R24 ÷ 4 = <strong>R6 each</strong>. 6 for R30 → R30 ÷ 6 = <strong>R5 each</strong>. The 6-pack is the better buy.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Discounts and offers</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A shirt costs R180 with R45 off: you pay 180 − 45 = <strong>R135</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>\"Buy 2, get 1 free\": three juices at R12 each cost only 2 × R12 = <strong>R24</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s1104\"><h4>🎮 Best Buy</h4><p class=\"how\">A bigger pack is not always cheaper. Compare the price of one item.</p><div class=\"g4-row\" data-k=\"cards\" style=\"flex-wrap:wrap;justify-content:center;gap:10px\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, stk } = window.G4;\n  const cards = q(root, 'cards'), out = q(root, 'out');\n  let A = null, B = null, item = 0;\n  const ITEMS = ['apple', 'banana', 'fried-egg', 'juice-box', 'bread-loaf', 'chocolate'];\n  function fresh() {\n    item = rnd(0, ITEMS.length - 1);\n    const ua = rnd(3, 15); let ub = ua + (Math.random() < 0.5 ? 1 : -1) * rnd(1, 3); if (ub < 2) ub = ua + 2;\n    const na = rnd(2, 6), nb = rnd(2, 8) === na ? na + 2 : rnd(2, 8);\n    A = { n: na, u: ua, p: na * ua }; B = { n: nb, u: ub, p: nb * ub };\n    cards.innerHTML = [A, B].map((x, i) => '<div style=\"border:1px solid rgba(226,232,240,.25);border-radius:12px;padding:8px;flex:1 1 118px;max-width:170px;text-align:center\"><div style=\"font-weight:900;font-size:18px\">' + L.pack[i] + '</div>' + stk(ITEMS[item], '') + '<div style=\"font-size:20px;font-weight:800\">' + L.offer(x.n, x.p) + '</div><div style=\"margin-top:6px;font-size:16px\">' + L.each + ' R <input class=\"g4-input\" data-u=\"' + i + '\" inputmode=\"numeric\" aria-label=\"' + L.each + ' ' + L.pack[i] + '\" style=\"width:60px\"></div><button class=\"g4-btn ghost\" data-pick=\"' + i + '\" style=\"margin-top:8px\">' + L.choose + '</button></div>').join('');\n    cards.querySelectorAll('.g4-stk').forEach(im => { im.style.width = '52px'; im.style.height = '52px'; });\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.pick === undefined) return;\n    const ua = num(cards.querySelector('[data-u=\"0\"]').value), ub = num(cards.querySelector('[data-u=\"1\"]').value);\n    if (ua !== A.u || ub !== B.u) { out.className = 'g4-out bad'; out.innerHTML = L.unit(ua !== A.u ? 0 : 1); return; }\n    const best = A.u < B.u ? 0 : 1, ok = +b.dataset.pick === best;\n    out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = ok ? L.good(best, Math.abs(A.u - B.u)) : L.bad;\n  });\n  fresh();\n})(__rev({\"pack\":[\"Pack A\",\"Pack B\"],\"offer\":{\"__fn\":\"(n, p) => n + ' for R' + p\"},\"each\":\"each\",\"choose\":\"Better buy\",\"ask\":\"Work out the price of one item in each pack, then choose the better buy.\",\"unit\":{\"__fn\":\"i => 'Check the price of one item in ' + ['pack A', 'pack B'][i] + ': divide the price by the number of items.'\"},\"good\":{\"__fn\":\"(i, d) => 'Correct! ' + ['Pack A', 'Pack B'][i] + ' is cheaper by R' + d + ' per item.'\"},\"bad\":\"Not quite. The better buy has the lower price for one item.\"}), document.getElementById('g5-s1104')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>A special is only a good buy if you need that many. Buying 10 of something you will throw away is not saving.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "5 pens cost R40. What is the price of one pen, in rand?",
     "answer": "8",
     "topic": "Best buys"
    },
    {
     "type": "mc",
     "text": "Which is the better buy? Pack A: 4 for R36. Pack B: 7 for R56.",
     "options": [
      "Pack B (R8 each)",
      "Pack A (R9 each)",
      "They cost the same each.",
      "You cannot tell."
     ],
     "answer": 0,
     "topic": "Best buys"
    },
    {
     "type": "input",
     "text": "A jacket costs R260. There is R75 off. How much do you pay, in rand?",
     "answer": "185",
     "topic": "Best buys"
    },
    {
     "type": "input",
     "text": "\"Buy 3, get 1 free.\" A juice costs R14. You take 4 juices. How much do you pay, in rand?",
     "answer": "42",
     "topic": "Best buys"
    },
    {
     "type": "input",
     "text": "3 kg of tomatoes cost R54. What is the price per kilogram, in rand?",
     "answer": "18",
     "topic": "Best buys"
    },
    {
     "type": "mc",
     "text": "Which offer is cheapest for each item?",
     "options": [
      "4 for R24",
      "5 for R35",
      "2 for R14",
      "3 for R15"
     ],
     "answer": 3,
     "topic": "Best buys"
    },
    {
     "type": "input",
     "text": "A shop gives R1 off for every R10 you spend. You spend R80. How much do you save, in rand?",
     "answer": "8",
     "topic": "Best buys"
    },
    {
     "type": "input",
     "text": "Shop A sells 6 rolls for R18. Shop B sells 10 rolls for R25. Thandi needs 30 rolls. How much does she save by buying at the cheaper shop, in rand?",
     "answer": "15",
     "topic": "Best buys"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 11,
  "chapterName": "Financial Mathematics",
  "topics": [
   {
    "name": "Rand and cents",
    "questions": [
     {
      "num": "1",
      "text": "Convert.",
      "parts": [
       {
        "label": "a)",
        "text": "R8,40 = ? c",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "1 205c = R?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "R30 = ? c",
        "marks": 1
       }
      ]
     },
     {
      "num": "2",
      "text": "What is the fewest number of notes and coins that make R268,50? Name them.",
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
      "text": "Write from the least to the most: R3,10; 299c; R3; 315c",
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
    "name": "Profit and loss",
    "questions": [
     {
      "num": "4",
      "text": "Write the profit or loss.",
      "parts": [
       {
        "label": "a)",
        "text": "bought for R45, sold for R60",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "bought for R90, sold for R72",
        "marks": 1
       }
      ]
     },
     {
      "num": "5",
      "text": "Mbali buys 30 bananas for R60 and sells them for R3 each.",
      "parts": [
       {
        "label": "a)",
        "text": "How much money does she get?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "What is her profit?",
        "marks": 1
       }
      ]
     },
     {
      "num": "6",
      "text": "It costs R80 to bake 15 muffins. What is the lowest whole-rand price per muffin so that there is no loss?",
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
    "name": "Budgets and saving",
    "questions": [
     {
      "num": "7",
      "text": "Sam gets R300 pocket money a month. He spends R120 on airtime and R85 on snacks, and saves the rest. How much does he save?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     },
     {
      "num": "8",
      "text": "Zinhle saves R40 a week for shoes that cost R500.",
      "parts": [
       {
        "label": "a)",
        "text": "How many weeks does she need?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "How much will she have saved by then?",
        "marks": 1
       }
      ]
     },
     {
      "num": "9",
      "text": "Make your own budget for R500. List at least four things, and show how much you save.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 4
       }
      ]
     }
    ]
   },
   {
    "name": "Best buys",
    "questions": [
     {
      "num": "10",
      "text": "Pack A has 6 yoghurts for R42. Pack B has 8 yoghurts for R48.",
      "parts": [
       {
        "label": "a)",
        "text": "What is the price of one yoghurt in pack A?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "What is the price of one yoghurt in pack B?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "How much do you save on each yoghurt if you buy the better pack?",
        "marks": 1
       }
      ]
     },
     {
      "num": "11",
      "text": "Shoes cost R250. There is R60 off. How much do you pay?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 1
       }
      ]
     },
     {
      "num": "12",
      "text": "\"Buy 3, pay for 2.\" A packet of chips costs R9. How much do you pay for 6 packets?",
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
  "chapter": 11,
  "chapterName": "Chapter 11 — Financial Mathematics",
  "topics": [
   {
    "name": "Rand and cents",
    "answers": [
     {
      "num": "Q1a",
      "ans": "840c",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "R12,05",
      "note": ""
     },
     {
      "num": "Q1c",
      "ans": "3 000c",
      "note": ""
     },
     {
      "num": "Q2",
      "ans": "7",
      "note": "R200 + R50 + R10 + R5 + R2 + R1 + 50c"
     },
     {
      "num": "Q3",
      "ans": "299c; R3; R3,10; 315c",
      "note": "299c; 300c; 310c; 315c"
     }
    ]
   },
   {
    "name": "Profit and loss",
    "answers": [
     {
      "num": "Q4a",
      "ans": "+ R15",
      "note": "profit"
     },
     {
      "num": "Q4b",
      "ans": "− R18",
      "note": "loss"
     },
     {
      "num": "Q5a",
      "ans": "R90",
      "note": "30 × R3"
     },
     {
      "num": "Q5b",
      "ans": "R30",
      "note": "R90 − R60"
     },
     {
      "num": "Q6",
      "ans": "R6",
      "note": "15 × R5 = R75 (too little); 15 × R6 = R90"
     }
    ]
   },
   {
    "name": "Budgets and saving",
    "answers": [
     {
      "num": "Q7",
      "ans": "R95",
      "note": "300 − 120 − 85"
     },
     {
      "num": "Q8a",
      "ans": "13",
      "note": "500 ÷ 40 = 12 r 20: round up"
     },
     {
      "num": "Q8b",
      "ans": "R520",
      "note": "13 × R40"
     },
     {
      "num": "Q9",
      "ans": "—",
      "note": "the items and the savings must add up to R500"
     }
    ]
   },
   {
    "name": "Best buys",
    "answers": [
     {
      "num": "Q10a",
      "ans": "R7",
      "note": "42 ÷ 6"
     },
     {
      "num": "Q10b",
      "ans": "R6",
      "note": "48 ÷ 8"
     },
     {
      "num": "Q10c",
      "ans": "R1",
      "note": "pack B is the better buy"
     },
     {
      "num": "Q11",
      "ans": "R190",
      "note": "250 − 60"
     },
     {
      "num": "Q12",
      "ans": "R36",
      "note": "pay for 4 of the 6: 4 × R9"
     }
    ]
   }
  ]
 }
});
