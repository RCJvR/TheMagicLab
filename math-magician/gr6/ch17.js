// Math Magician — Grade 6, Chapter 17 (Financial Mathematics)
// Generated from one bilingual source (scripts/math-gr6/gen_ch17.js); edit both languages there.
MathMagician.registerChapter(17, {
 "topics": [
  {
   "id": 1701,
   "chapter": 17,
   "name": "Accounts and change",
   "fullName": "Working with rand and cents",
   "lesson": {
    "heading": "Working with rand and cents",
    "sub": "Chapter 17 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/milk.webp\" srcset=\"/assets/stickers/milk@2x.webp 2x\" alt=\"\"><p>You pay with a R200 note. The till says the total is R146,85. Is your change right? If you can work with money, nobody can cheat you.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Rand and cents are decimals</div><p>R1 = 100c, so 1c = R0,01.<br>7 rand and 5 cents is <strong>R7,05</strong>, not R7,5.<br>350c = <strong>R3,50</strong>. We always write two places after the comma for cents.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Read a till slip</div><p><table style=\"border-collapse:collapse;margin:8px auto;width:100%;max-width:320px;border:1.5px dashed currentColor\"><tr style=\"\"><td style=\"padding:6px 10px;\">3 × milk at R18,50</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R55,50</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">2 × bread at R16,99</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R33,98</td></tr><tr style=\"font-weight:800;border-top:1.5px solid currentColor\"><td style=\"padding:6px 10px;\">Total</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R89,48</td></tr><tr style=\"font-weight:800;border-top:1.5px solid currentColor\"><td style=\"padding:6px 10px;\">Paid</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R100</td></tr><tr style=\"font-weight:800;border-top:1.5px solid currentColor\"><td style=\"padding:6px 10px;\">Change</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R10,52</td></tr></table>Total = 55,50 + 33,98 = 89,48<br>Change = money paid − total = 100,00 − 89,48 = <strong>R10,52</strong></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ An easy way for prices like R16,99</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Find 4 × R16,99.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>R16,99 is 1c less than R17.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>4 × 17 = 68, and 4 × 1c = 4c too much.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>R68,00 − R0,04 = R67,96</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Divide rand: 8 apples cost R62. What does one cost?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Change the rand to cents: R62 = 6 200c.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">6 200 ÷ 8 = 775</span>, so one apple costs 775c.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Change back to rand: <strong>R7,75</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>For 3 apples, multiply: <span class=\"math\">3 × 775c = 2 325c = R23,25</span>.</span></div></div><div class=\"g4-sim\" id=\"g6-s1701\"><h4>🎮 Finish the Till Slip</h4><p class=\"how\">Work out each line, then the total and the change. You may use paper.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"gen\":{\"__fn\":\"rnd => { const P = () => rnd(6, 45) * 100 + [0, 25, 50, 75, 95, 99][rnd(0, 5)]; let a, b, m, n, t; do { a = rnd(0, 5); b = rnd(0, 5); m = rnd(2, 6); n = rnd(2, 5); } while (a === b); const p = P(), r = P(); t = m * p + n * r; const pay = (Math.floor(t / 10000) + 1) * 10000; return { k: a + '-' + b, a, b, m, n, p, r, t, pay, w: [m * p, n * r, t, pay - t] }; }\"},\"R\":{\"__fn\":\"c => { const s = 'R' + String(Math.floor(c / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '); return c % 100 ? s + ',' + String(c % 100).padStart(2, '0') : s; }\"},\"slip\":{\"__fn\":\"(rows, bold, w) => '<table style=\\\"border-collapse:collapse;margin:8px auto;width:100%;max-width:' + (w || 320) + 'px;border:1.5px dashed currentColor\\\">' + rows.map((r, i) => '<tr style=\\\"' + (i >= rows.length - (bold || 0) ? 'font-weight:800;border-top:1.5px solid currentColor' : '') + '\\\">' + r.map((c, j) => '<td style=\\\"padding:6px 10px;' + (j ? 'text-align:right;white-space:nowrap' : '') + '\\\">' + c + '</td>').join('') + '</tr>').join('') + '</table>'\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"it\":[\"loaves of bread\",\"litres of milk\",\"bars of soap\",\"bags of rice\",\"cool drinks\",\"packets of biscuits\"],\"show\":{\"__fn\":\"(x, L) => L.slip([[x.m + ' ' + L.it[x.a], L.R(x.p) + ' each'], [x.n + ' ' + L.it[x.b], L.R(x.r) + ' each'], ['You pay with', L.R(x.pay)]], 1) + L.inp(0, x.m + ' × ' + L.R(x.p) + ' = R', '', 100) + L.inp(1, x.n + ' × ' + L.R(x.r) + ' = R', '', 100) + L.inp(2, 'Total: R', '', 100) + L.inp(3, 'Change: R', '', 100)\"},\"ask\":\"Type cents after a comma, like 12,50.\",\"err\":{\"__fn\":\"(i, x, L) => [0, 1].includes(i) ? 'Multiply the rand first, then the cents. Then add. Remember: 100c = R1.' : i === 2 ? 'The lines are right. Add them. Put the commas under each other.' : 'The total is right. Change = ' + L.R(x.pay) + ' − the total.'\"},\"ok\":{\"__fn\":\"(x, L) => 'Correct! Total ' + L.R(x.t) + ', change ' + L.R(x.pay - x.t) + '.'\"}}), document.getElementById('g6-s1701')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Estimate before you pay: round each price off to the nearest rand. If the till is far from your estimate, ask.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Write 9 rand and 5 cents.",
     "options": [
      "R9,05",
      "R95",
      "R9,50",
      "R9,5"
     ],
     "answer": 0,
     "topic": "Accounts and change"
    },
    {
     "type": "input",
     "text": "How much is 1 260c in rand?",
     "answer": "R12,60",
     "altAnswers": [
      "12,60",
      "12,6"
     ],
     "topic": "Accounts and change"
    },
    {
     "type": "input",
     "text": "You buy a pen for R8,75 and a ruler for R11,50. What is the total?",
     "answer": "R20,25",
     "altAnswers": [
      "20,25"
     ],
     "topic": "Accounts and change"
    },
    {
     "type": "input",
     "text": "You pay R63,40 with a R100 note. How much change do you get?",
     "answer": "R36,60",
     "altAnswers": [
      "36,60",
      "36,6"
     ],
     "topic": "Accounts and change"
    },
    {
     "type": "mc",
     "text": "What do 5 packets of chips at R7,99 cost?",
     "options": [
      "R35,95",
      "R39,99",
      "R40,05",
      "R39,95"
     ],
     "answer": 3,
     "topic": "Accounts and change"
    },
    {
     "type": "input",
     "text": "4 cool drinks cost R58. What do 7 cool drinks cost?",
     "answer": "R101,50",
     "altAnswers": [
      "101,50",
      "101,5"
     ],
     "topic": "Accounts and change"
    },
    {
     "type": "mc",
     "text": "A till slip shows R24,99; R13,49 and R41,99. Which is the best estimate of the total?",
     "options": [
      "R60",
      "R70",
      "R80",
      "R100"
     ],
     "answer": 2,
     "topic": "Accounts and change"
    },
    {
     "type": "input",
     "text": "Naledi has R150. Naledi buys 3 exercise books at R12,50 each and a school bag for R89,95. How much money is left?",
     "answer": "R22,55",
     "altAnswers": [
      "22,55"
     ],
     "topic": "Accounts and change"
    }
   ]
  },
  {
   "id": 1702,
   "chapter": 17,
   "name": "Profit and loss",
   "fullName": "Running a small business: profit and loss",
   "lesson": {
    "heading": "Running a small business: profit and loss",
    "sub": "Chapter 17 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/dough.webp\" srcset=\"/assets/stickers/dough@2x.webp 2x\" alt=\"\"><p>Aya sells vetkoek on market day. People pay R360 in total. Did Aya make R360? No! First Aya must take away the money for the flour, the oil and the sugar.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 The important words</div><p><strong>Cost price</strong>: what you pay to buy or make it.<br><strong>Selling price</strong>: what the customer pays you.<br><strong>Income</strong>: all the money that comes in.<br>Income more than cost → <strong>profit</strong> = income − cost<br>Income less than cost → <strong>loss</strong> = cost − income<br>Income equal to cost → you <strong>break even</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Market day</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><table style=\"border-collapse:collapse;margin:8px auto;width:100%;max-width:320px;border:1.5px dashed currentColor\"><tr style=\"\"><td style=\"padding:6px 10px;\">Flour</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R48,50</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Oil</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R62,00</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Sugar and yeast</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R29,50</td></tr><tr style=\"font-weight:800;border-top:1.5px solid currentColor\"><td style=\"padding:6px 10px;\">Total cost</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R140</td></tr></table></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Aya makes 80 vetkoek and sells them at R4,50 each.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Income: 80 × 4,50 = 360</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Profit: 360 − 140 = R220</span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>Cost of one vetkoek: 140 ÷ 80 = R1,75. Profit on one: 4,50 − 1,75 = R2,75.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ A profit of 25%</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>You buy a toy for R60. You want a profit of 25% of the cost price.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Profit: 25% of 60 = 60 ÷ 4 = 15</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Selling price: 60 + 15 = R75</span></div></div><div class=\"g4-sim\" id=\"g6-s1702\"><h4>🎮 The Market Stall</h4><p class=\"how\">You sell everything. Do you make a profit or a loss? How much?</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"gen\":{\"__fn\":\"rnd => { const i = rnd(0, 3), n = [10, 12, 20, 24, 25, 30, 40, 50][rnd(0, 7)], c = rnd(8, 40) * 25, up = !!rnd(0, 2), s = up ? c + rnd(1, 10) * 25 : c - rnd(1, 5) * 25; return { k: n + '' + i, i, n, cost: n * c, s, w: [n * s, up ? 100 : 200, n * Math.abs(s - c)] }; }\"},\"R\":{\"__fn\":\"c => { const s = 'R' + String(Math.floor(c / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '); return c % 100 ? s + ',' + String(c % 100).padStart(2, '0') : s; }\"},\"slip\":{\"__fn\":\"(rows, bold, w) => '<table style=\\\"border-collapse:collapse;margin:8px auto;width:100%;max-width:' + (w || 320) + 'px;border:1.5px dashed currentColor\\\">' + rows.map((r, i) => '<tr style=\\\"' + (i >= rows.length - (bold || 0) ? 'font-weight:800;border-top:1.5px solid currentColor' : '') + '\\\">' + r.map((c, j) => '<td style=\\\"padding:6px 10px;' + (j ? 'text-align:right;white-space:nowrap' : '') + '\\\">' + c + '</td>').join('') + '</tr>').join('') + '</table>'\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"sel\":{\"__fn\":\"(i, t, opts) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><select class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" style=\\\"width:auto;min-width:92px;padding:8px 4px\\\"><option value=\\\"\\\">?</option>' + opts.map((o, k) => '<option value=\\\"' + (k + 1) + '\\\">' + o + '</option>').join('') + '</select></label>'\"},\"it\":[\"samoosas\",\"vetkoek\",\"bracelets\",\"key rings\"],\"show\":{\"__fn\":\"(x, L) => L.slip([['You buy ' + x.n + ' ' + L.it[x.i] + ' for', L.R(x.cost)], ['You sell each one for', L.R(x.s)]]) + L.inp(0, 'Income: R', '', 100) + L.sel(1, 'Profit or loss?', ['profit', 'loss']) + L.inp(2, 'How much? R', '', 100)\"},\"ask\":\"Start with the money that comes in.\",\"err\":{\"__fn\":\"(i, x, L) => ['Income = ' + x.n + ' × ' + L.R(x.s) + '.', 'Compare the income with the cost. Which one is more?', 'Subtract the smaller amount from the bigger amount.'][i]\"},\"ok\":{\"__fn\":\"(x, L) => 'Correct! Income ' + L.R(x.w[0]) + ', ' + (x.w[1] === 100 ? 'profit ' : 'loss ') + L.R(x.w[2]) + '.'\"}}), document.getElementById('g6-s1702')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Do not forget the small costs: bags, transport, and the gas for the stove. They make your profit smaller.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "You buy a ball for R80 and sell it for R95. What happened?",
     "options": [
      "a profit of R175",
      "a profit of R15",
      "a loss of R15",
      "a profit of R95"
     ],
     "answer": 1,
     "topic": "Profit and loss"
    },
    {
     "type": "input",
     "text": "The cost is R240 and the income is R195. How much is the loss?",
     "answer": "R45",
     "altAnswers": [
      "45"
     ],
     "topic": "Profit and loss"
    },
    {
     "type": "input",
     "text": "You sell 30 cupcakes at R6,50 each. What is your income?",
     "answer": "R195",
     "altAnswers": [
      "195"
     ],
     "topic": "Profit and loss"
    },
    {
     "type": "input",
     "text": "A box of 24 cool drinks costs R228. You sell each one for R12. What is the total profit?",
     "answer": "R60",
     "altAnswers": [
      "60"
     ],
     "topic": "Profit and loss"
    },
    {
     "type": "mc",
     "text": "You buy 10 caps for R450. At what price must you sell each cap to break even?",
     "options": [
      "R40",
      "R45",
      "R55",
      "R4,50"
     ],
     "answer": 1,
     "topic": "Profit and loss"
    },
    {
     "type": "input",
     "text": "You make a lamp for R120. You want a profit of 25% of the cost price. What must the selling price be?",
     "answer": "R150",
     "altAnswers": [
      "150"
     ],
     "topic": "Profit and loss"
    },
    {
     "type": "mc",
     "text": "Stall A buys for R200 and sells for R260. Stall B buys for R500 and sells for R550. Which is true?",
     "options": [
      "Stall A makes R10 more profit.",
      "Both make the same profit.",
      "Stall B makes a loss.",
      "Stall B makes R10 more profit."
     ],
     "answer": 0,
     "topic": "Profit and loss"
    },
    {
     "type": "input",
     "text": "Ben buys 50 bananas for R75 and sells 42 of them at R2,50 each. The others go bad. How much is the profit?",
     "answer": "R30",
     "altAnswers": [
      "30"
     ],
     "topic": "Profit and loss"
    }
   ]
  },
  {
   "id": 1703,
   "chapter": 17,
   "name": "Budgets, saving and interest",
   "fullName": "Budgets, saving and interest",
   "lesson": {
    "heading": "Budgets, saving and interest",
    "sub": "Chapter 17 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/bicycle.webp\" srcset=\"/assets/stickers/bicycle@2x.webp 2x\" alt=\"\"><p>A bicycle costs R1&nbsp;800. You earn R400 a month for washing cars. If you just spend, you will never have enough. A <strong>budget</strong> is a plan for your money, and it helps you to save.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 A budget</div><p><table style=\"border-collapse:collapse;margin:8px auto;width:100%;max-width:320px;border:1.5px dashed currentColor\"><tr style=\"\"><td style=\"padding:6px 10px;\">Income</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R400</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Transport (20%)</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R80</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Gifts and fun (30%)</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R120</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Saving (50%)</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R200</td></tr></table><strong>Income</strong> is money that comes in. <strong>Expenses</strong> are what you spend.<br>The percentages must make 100%: 20 + 30 + 50 = 100.<br>Check the rand too: 80 + 120 + 200 = 400.<br>If the expenses are more than the income, there is a <strong>shortage</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Interest</div><p><strong>Interest</strong> is extra money for using somebody's money.<br>When you <strong>save</strong>, the bank pays interest <strong>to you</strong>.<br>When you <strong>borrow</strong> (a loan), <strong>you pay</strong> interest.<br>Interest of 5% for a year on R600: 10% is R60, so 5% is <strong>R30</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ How long must you save?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The bicycle costs R1 800. You save R200 a month.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>1 800 ÷ 200 = 9</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>You must save for 9 months.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Borrow or save?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>You borrow R500 for a year. The interest is 20%.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Interest: 500 ÷ 5 = 100</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>You pay back 500 + 100 = R600.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>If you wait and save, you pay only R500.</span></div></div><div class=\"g4-sim\" id=\"g6-s1703\"><h4>🎮 Plan the Budget</h4><p class=\"how\">Share the income. What is left is saved.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"gen\":{\"__fn\":\"rnd => { const a = [20, 25, 30, 35, 40][rnd(0, 4)]; let b; do b = [10, 15, 20, 25, 30, 35][rnd(0, 5)]; while (a === b); const M = rnd(2, 20) * 200, c = 100 - a - b; return { k: a + '-' + b, a, b, c, M, w: [a * M, b * M, c * 100, c * M] }; }\"},\"R\":{\"__fn\":\"c => { const s = 'R' + String(Math.floor(c / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '); return c % 100 ? s + ',' + String(c % 100).padStart(2, '0') : s; }\"},\"slip\":{\"__fn\":\"(rows, bold, w) => '<table style=\\\"border-collapse:collapse;margin:8px auto;width:100%;max-width:' + (w || 320) + 'px;border:1.5px dashed currentColor\\\">' + rows.map((r, i) => '<tr style=\\\"' + (i >= rows.length - (bold || 0) ? 'font-weight:800;border-top:1.5px solid currentColor' : '') + '\\\">' + r.map((c, j) => '<td style=\\\"padding:6px 10px;' + (j ? 'text-align:right;white-space:nowrap' : '') + '\\\">' + c + '</td>').join('') + '</tr>').join('') + '</table>'\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"show\":{\"__fn\":\"(x, L) => L.slip([['Income for the month', L.R(x.M * 100)]], 1) + L.inp(0, 'Transport: ' + x.a + '% = R', '', 100) + L.inp(1, 'Food: ' + x.b + '% = R', '', 100) + L.inp(2, 'Saving: how many %?', '%', 80) + L.inp(3, 'Saving: R', '', 100)\"},\"ask\":\"The income is 100%.\",\"err\":{\"__fn\":\"(i, x, L) => i < 2 ? (p => p % 10 && p !== 25 ? 'Find 10% of ' + L.R(x.M * 100) + '. 5% is half of it. Build ' + p + '%.' : p === 25 ? '25% is a quarter. Divide by 4.' : 'Find 10% of ' + L.R(x.M * 100) + '. Then multiply by ' + p / 10 + '.')(i ? x.b : x.a) : i === 2 ? 'Add the two percentages. Subtract from 100.' : 'Subtract the transport and the food from the income.'\"},\"ok\":{\"__fn\":\"(x, L) => 'Correct! ' + L.R(x.w[0]) + ' + ' + L.R(x.w[1]) + ' + ' + L.R(x.w[3]) + ' = ' + L.R(x.M * 100)\"}}), document.getElementById('g6-s1703')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Save first, spend later. Put your saving away on the day you get your money.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "What is a budget?",
     "options": [
      "money you borrow",
      "the price of something",
      "a kind of bank note",
      "a plan for your money"
     ],
     "answer": 3,
     "topic": "Budgets, saving and interest"
    },
    {
     "type": "input",
     "text": "Your income is R350. Your expenses are R275. How much can you save?",
     "answer": "R75",
     "altAnswers": [
      "75"
     ],
     "topic": "Budgets, saving and interest"
    },
    {
     "type": "input",
     "text": "A family earns R12 000. They spend 30% on the house. How much is that?",
     "answer": "R3 600",
     "altAnswers": [
      "3600"
     ],
     "topic": "Budgets, saving and interest"
    },
    {
     "type": "input",
     "text": "You save R45 a week. How many weeks does it take to save R630?",
     "answer": "14",
     "topic": "Budgets, saving and interest"
    },
    {
     "type": "mc",
     "text": "You put R800 in the bank. The interest is 5% for the year. How much interest do you get?",
     "options": [
      "R400",
      "R5",
      "R40",
      "R80"
     ],
     "answer": 2,
     "topic": "Budgets, saving and interest"
    },
    {
     "type": "input",
     "text": "Rui borrows R300 and must pay 10% interest. How much must Rui pay back?",
     "answer": "R330",
     "altAnswers": [
      "330"
     ],
     "topic": "Budgets, saving and interest"
    },
    {
     "type": "mc",
     "text": "Income R500. Transport R180, food R210, airtime R150. What is true?",
     "options": [
      "There is a shortage of R540.",
      "Nothing is left and nothing is short.",
      "There is a shortage of R40.",
      "R40 is left."
     ],
     "answer": 2,
     "topic": "Budgets, saving and interest"
    },
    {
     "type": "input",
     "text": "Tumi earns R600 a month and saves 35% of it. How many months does it take to save R1 470?",
     "answer": "7",
     "topic": "Budgets, saving and interest"
    }
   ]
  },
  {
   "id": 1704,
   "chapter": 17,
   "name": "Discount, VAT and best buys",
   "fullName": "Discount, VAT and best buys",
   "lesson": {
    "heading": "Discount, VAT and best buys",
    "sub": "Chapter 17 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/leather-shoe.webp\" srcset=\"/assets/stickers/leather-shoe@2x.webp 2x\" alt=\"\"><p>Shop A: shoes R400, 25% off. Shop B: the same shoes R380, R60 off. Which shop is cheaper? The biggest sign is not always the best price.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Discount</div><p>A <strong>discount</strong> makes the price lower.<br>R400 with 25% off:<br>Discount: 25% of 400 = 400 ÷ 4 = R100<br>You pay: 400 − 100 = <strong>R300</strong><svg viewBox=\"0 0 400 100\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><rect x=\"14\" y=\"30\" width=\"279\" height=\"42\" fill=\"#f59e0b\"/><line x1=\"14\" y1=\"30\" x2=\"14\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"51.2\" y1=\"30\" x2=\"51.2\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"88.4\" y1=\"30\" x2=\"88.4\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"125.60000000000001\" y1=\"30\" x2=\"125.60000000000001\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"162.8\" y1=\"30\" x2=\"162.8\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"200\" y1=\"30\" x2=\"200\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"237.20000000000002\" y1=\"30\" x2=\"237.20000000000002\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"274.40000000000003\" y1=\"30\" x2=\"274.40000000000003\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"311.6\" y1=\"30\" x2=\"311.6\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"348.8\" y1=\"30\" x2=\"348.8\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"386\" y1=\"30\" x2=\"386\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"3\"/><path d=\"M14 30 H386 M14 72 H386\" stroke=\"currentColor\" stroke-width=\"3\"/><text x=\"153.5\" y=\"22\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">you pay 75%</text><text x=\"14\" y=\"94\" font-size=\"18\" font-weight=\"700\" fill=\"currentColor\">R0</text><text x=\"386\" y=\"94\" font-size=\"18\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">R400</text></svg>Or straight away: you pay 100% − 25% = 75%, and 75% of 400 = 300.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 VAT</div><p><strong>VAT</strong> (value-added tax) is a tax of <strong>15%</strong> on most things in South African shops. The price on the shelf normally has the VAT in it already.<br>If a price is R200 without VAT: 10% is 20 and 5% is 10, so the VAT is 20 + 10 = R30.<br>You pay 200 + 30 = <strong>R230</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Best buy: the price for the same amount</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Rice: 2 kg for R38 or 5 kg for R85?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>1 kg in the small bag: 38 ÷ 2 = R19</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>1 kg in the big bag: 85 ÷ 5 = R17</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>The 5 kg bag is the better buy, if you will use all of it.</span></div></div><div class=\"g4-sim\" id=\"g6-s1704\"><h4>🎮 Two Shops</h4><p class=\"how\">The same shoes are on sale in two shops. Where do you pay less?</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"gen\":{\"__fn\":\"rnd => { let A, p, B, o, x, y; do { A = rnd(4, 30) * 20; p = [10, 20, 25, 30, 40, 50][rnd(0, 5)]; B = A + rnd(-3, 4) * 10; o = rnd(1, 8) * 10; x = A * (100 - p); y = (B - o) * 100; } while (x === y || y < 2000 || Math.abs(x - y) > 5000); return { k: A + '-' + p, A, p, B, o, w: [A * p, x, y, x < y ? 100 : 200] }; }\"},\"R\":{\"__fn\":\"c => { const s = 'R' + String(Math.floor(c / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '); return c % 100 ? s + ',' + String(c % 100).padStart(2, '0') : s; }\"},\"slip\":{\"__fn\":\"(rows, bold, w) => '<table style=\\\"border-collapse:collapse;margin:8px auto;width:100%;max-width:' + (w || 320) + 'px;border:1.5px dashed currentColor\\\">' + rows.map((r, i) => '<tr style=\\\"' + (i >= rows.length - (bold || 0) ? 'font-weight:800;border-top:1.5px solid currentColor' : '') + '\\\">' + r.map((c, j) => '<td style=\\\"padding:6px 10px;' + (j ? 'text-align:right;white-space:nowrap' : '') + '\\\">' + c + '</td>').join('') + '</tr>').join('') + '</table>'\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"sel\":{\"__fn\":\"(i, t, opts) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><select class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" style=\\\"width:auto;min-width:92px;padding:8px 4px\\\"><option value=\\\"\\\">?</option>' + opts.map((o, k) => '<option value=\\\"' + (k + 1) + '\\\">' + o + '</option>').join('') + '</select></label>'\"},\"show\":{\"__fn\":\"(x, L) => L.slip([['<b>Shop A</b>', L.R(x.A * 100) + ', ' + x.p + '% off'], ['<b>Shop B</b>', L.R(x.B * 100) + ', R' + x.o + ' off']]) + L.inp(0, 'Discount at Shop A: R', '', 90) + L.inp(1, 'You pay at Shop A: R', '', 90) + L.inp(2, 'You pay at Shop B: R', '', 90) + L.sel(3, 'Cheaper:', ['Shop A', 'Shop B'])\"},\"ask\":\"Start with Shop A: work out the percentage.\",\"err\":{\"__fn\":\"(i, x, L) => [x.p === 25 ? '25% is a quarter. Divide by 4.' : x.p === 50 ? '50% is a half. Divide by 2.' : 'Find 10% of R' + x.A + (x.p > 10 ? '. Then multiply by ' + x.p / 10 : '') + '.', 'The discount is right. Subtract it from R' + x.A + '.', 'Subtract R' + x.o + ' from R' + x.B + '.', 'Compare the two amounts you pay.'][i]\"},\"ok\":{\"__fn\":\"(x, L) => 'Correct! Shop ' + (x.w[3] === 100 ? 'A' : 'B') + ' is ' + L.R(Math.abs(x.w[1] - x.w[2])) + ' cheaper.'\"}}), document.getElementById('g6-s1704')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>“Buy 2, get 1 free” is a good buy only if you need three. You still pay for two.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "What does a discount do to the price?",
     "options": [
      "It stays the same.",
      "It makes it lower.",
      "It doubles it.",
      "It makes it higher."
     ],
     "answer": 1,
     "topic": "Discount, VAT and best buys"
    },
    {
     "type": "input",
     "text": "A shirt costs R150. There is 10% off. How much is the discount?",
     "answer": "R15",
     "altAnswers": [
      "15"
     ],
     "topic": "Discount, VAT and best buys"
    },
    {
     "type": "input",
     "text": "A game costs R240. There is 25% off. How much do you pay?",
     "answer": "R180",
     "altAnswers": [
      "180"
     ],
     "topic": "Discount, VAT and best buys"
    },
    {
     "type": "mc",
     "text": "A price is R300 without VAT. VAT is 15%. How much is the VAT?",
     "options": [
      "R45",
      "R285",
      "R315",
      "R15"
     ],
     "answer": 0,
     "topic": "Discount, VAT and best buys"
    },
    {
     "type": "input",
     "text": "A 6-pack of yoghurt costs R42. What is the price of one yoghurt?",
     "answer": "R7",
     "altAnswers": [
      "7"
     ],
     "topic": "Discount, VAT and best buys"
    },
    {
     "type": "mc",
     "text": "Which pack of washing powder is the best buy?",
     "options": [
      "1 kg for R45",
      "2 kg for R84",
      "3 kg for R120",
      "5 kg for R190"
     ],
     "answer": 3,
     "topic": "Discount, VAT and best buys"
    },
    {
     "type": "input",
     "text": "A tablet costs R2 000 without VAT. How much do you pay with 15% VAT?",
     "answer": "R2 300",
     "altAnswers": [
      "2300"
     ],
     "topic": "Discount, VAT and best buys"
    },
    {
     "type": "input",
     "text": "A jacket costs R600. The shop takes off 30%. Then you use a coupon of R50. How much do you pay?",
     "answer": "R370",
     "altAnswers": [
      "370"
     ],
     "topic": "Discount, VAT and best buys"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 17,
  "chapterName": "Financial Mathematics",
  "topics": [
   {
    "name": "Accounts and change",
    "questions": [
     {
      "num": "1",
      "text": "Work out.",
      "parts": [
       {
        "label": "a)",
        "text": "R45,60 + R8,95",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "R200 − R137,25",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "6 × R14,50",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "R73,80 ÷ 3",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Complete the till slip.<table style=\"border-collapse:collapse;margin:8px auto;width:100%;max-width:320px;border:1.5px dashed currentColor\"><tr style=\"\"><td style=\"padding:6px 10px;\">2 kg tomatoes at R21,50 per kg</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">a</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">5 oranges at R3,25 each</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">b</td></tr><tr style=\"font-weight:800;border-top:1.5px solid currentColor\"><td style=\"padding:6px 10px;\">Total</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">c</td></tr><tr style=\"font-weight:800;border-top:1.5px solid currentColor\"><td style=\"padding:6px 10px;\">Paid</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R100</td></tr><tr style=\"font-weight:800;border-top:1.5px solid currentColor\"><td style=\"padding:6px 10px;\">Change</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">d</td></tr></table>",
      "parts": [
       {
        "label": "a)",
        "text": "a",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "b",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "c",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "d",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Profit and loss",
    "questions": [
     {
      "num": "3",
      "text": "Is it a profit or a loss? How much?",
      "parts": [
       {
        "label": "a)",
        "text": "cost R350, income R412,50",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "cost R1 200, income R985",
        "marks": 1
       }
      ]
     },
     {
      "num": "4",
      "text": "The Grade 6 class makes 60 sandwiches. The bread costs R85, the cheese R160 and the butter R55. They sell each sandwich for R8.",
      "parts": [
       {
        "label": "a)",
        "text": "What is the total cost?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "What does one sandwich cost to make?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "What is the profit if they sell all of them?",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "How many sandwiches must they sell to break even?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Budgets, saving and interest",
    "questions": [
     {
      "num": "5",
      "text": "The netball team has R2 400 for a trip. This is their budget.<table style=\"border-collapse:collapse;margin:8px auto;width:100%;max-width:320px;border:1.5px dashed currentColor\"><tr style=\"\"><td style=\"padding:6px 10px;\">Bus</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">50%</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Food</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">30%</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Entrance</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">15%</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Other</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">?</td></tr></table>",
      "parts": [
       {
        "label": "a)",
        "text": "What percentage is for other things?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "How much money is for food?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "The bus costs R1 350. Is there enough money for the bus in the budget?",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "You save R1 500 in a bank for a year. The interest is 6%. How much money is in the bank at the end of the year?",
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
    "name": "Discount, VAT and best buys",
    "questions": [
     {
      "num": "7",
      "text": "How much do you pay?",
      "parts": [
       {
        "label": "a)",
        "text": "R80 with 50% off",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "R350 with 20% off",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "R500 plus 15% VAT",
        "marks": 2
       }
      ]
     },
     {
      "num": "8",
      "text": "Cooking oil costs R64 for 2 ℓ, or R25 for 750 mℓ.",
      "parts": [
       {
        "label": "a)",
        "text": "What does 250 mℓ cost in the 2 ℓ bottle?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Is the small bottle a better buy? Explain.",
        "marks": 2
       }
      ]
     },
     {
      "num": "9",
      "text": "A phone costs R1 200. Shop A takes off 15%. Shop B takes off R200. Which shop is cheaper, and by how much?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 17,
  "chapterName": "Chapter 17 — Financial Mathematics",
  "topics": [
   {
    "name": "Accounts and change",
    "answers": [
     {
      "num": "Q1a",
      "ans": "R54,55",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "R62,75",
      "note": ""
     },
     {
      "num": "Q1c",
      "ans": "R87",
      "note": ""
     },
     {
      "num": "Q1d",
      "ans": "R24,60",
      "note": ""
     },
     {
      "num": "Q2a",
      "ans": "R43",
      "note": "2 × 21,50 = 43"
     },
     {
      "num": "Q2b",
      "ans": "R16,25",
      "note": "5 × 3,25 = 16,25"
     },
     {
      "num": "Q2c",
      "ans": "R59,25",
      "note": "43 + 16,25 = 59,25"
     },
     {
      "num": "Q2d",
      "ans": "R40,75",
      "note": "100 − 59,25 = 40,75"
     }
    ]
   },
   {
    "name": "Profit and loss",
    "answers": [
     {
      "num": "Q3a",
      "ans": "profit R62,50",
      "note": ""
     },
     {
      "num": "Q3b",
      "ans": "loss R215",
      "note": ""
     },
     {
      "num": "Q4a",
      "ans": "R300",
      "note": "85 + 160 + 55 = 300"
     },
     {
      "num": "Q4b",
      "ans": "R5",
      "note": "300 ÷ 60 = 5"
     },
     {
      "num": "Q4c",
      "ans": "R180",
      "note": "60 × 8 = 480; 480 − 300 = 180"
     },
     {
      "num": "Q4d",
      "ans": "38",
      "note": "300 ÷ 8 = 37,5, so 38 sandwiches (37 is not enough)"
     }
    ]
   },
   {
    "name": "Budgets, saving and interest",
    "answers": [
     {
      "num": "Q5a",
      "ans": "5%",
      "note": "50 + 30 + 15 = 95; 100 − 95 = 5"
     },
     {
      "num": "Q5b",
      "ans": "R720",
      "note": "240 × 3 = 720"
     },
     {
      "num": "Q5c",
      "ans": "50% of R2 400 is R1 200. No, it is R150 short: 1 350 − 1 200 = 150",
      "note": ""
     },
     {
      "num": "Q6",
      "ans": "R1 590",
      "note": "1 500 ÷ 100 = 15; 6 × 15 = 90; 1 500 + 90 = 1 590"
     }
    ]
   },
   {
    "name": "Discount, VAT and best buys",
    "answers": [
     {
      "num": "Q7a",
      "ans": "R40",
      "note": ""
     },
     {
      "num": "Q7b",
      "ans": "R280",
      "note": "350 ÷ 5 = 70; 350 − 70 = 280"
     },
     {
      "num": "Q7c",
      "ans": "R575",
      "note": "50 + 25 = 75; 500 + 75 = 575"
     },
     {
      "num": "Q8a",
      "ans": "R8",
      "note": "2 000 ÷ 250 = 8; 64 ÷ 8 = 8"
     },
     {
      "num": "Q8b",
      "ans": "No. 750 mℓ in the big bottle costs 3 × 8 = R24, and the small bottle costs R25.",
      "note": ""
     },
     {
      "num": "Q9",
      "ans": "Shop B, by R20",
      "note": "120 + 60 = 180; 200 − 180 = 20"
     }
    ]
   }
  ]
 }
});
