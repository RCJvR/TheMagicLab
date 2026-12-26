// Math Magician — Grade 6, Chapter 3 (Addition and Subtraction)
// Generated from one bilingual source (scripts/math-gr6/gen_ch3.js); edit both languages there.
MathMagician.registerChapter(3, {
 "topics": [
  {
   "id": 301,
   "chapter": 3,
   "name": "Adding big numbers",
   "fullName": "Adding 5-digit and 6-digit numbers in columns",
   "lesson": {
    "heading": "Adding 5-digit and 6-digit numbers in columns",
    "sub": "Chapter 3 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/light-switch.webp\" srcset=\"/assets/stickers/light-switch@2x.webp 2x\" alt=\"\"><p>A wind farm made 347&nbsp;586 units of electricity in one month and 285&nbsp;279 in the next. To add numbers this big, we work <strong>column by column</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Column addition</div><p>Write the numbers under each other with the <strong>units in line</strong>. Add from right to left. If a column makes 10 or more, write the units digit and <strong>carry</strong> the 1 to the next column.<span class=\"g4-col\" style=\"display:block\" role=\"img\" aria-label=\"347 586 + 285 279 = 632 865\"><span class=\"carry\" style=\"font-size:inherit\">  11  11</span>\n  347 586\n+ 285 279\n─────────\n  632 865</span></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Worked example: 347 586 + 285 279</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Units: 6 + 9 = 15. Write 5, carry 1.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Tens: 8 + 7 + 1 = 16. Write 6, carry 1.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Hundreds: 5 + 2 + 1 = 8. Write 8.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Thousands: 7 + 5 = 12. Write 2, carry 1.</span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>Ten thousands: 4 + 8 + 1 = 13. Write 3, carry 1.</span></div><div class=\"example-step\"><span class=\"step-num\">6</span><span>Hundred thousands: 3 + 2 + 1 = 6. The answer is <strong>632 865</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Three numbers: 248 375 + 167 486 + 93 759</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Units: 5 + 6 + 9 = 20. Write 0, carry <strong>2</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Tens: 7 + 8 + 5 + 2 = 22. Write 2, carry 2.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Hundreds: 3 + 4 + 7 + 2 = 16. Write 6, carry 1.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Thousands: 8 + 7 + 3 + 1 = 19. Write 9, carry 1.</span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>Ten thousands: 4 + 6 + 9 + 1 = 20. Write 0, carry 2.</span></div><div class=\"example-step\"><span class=\"step-num\">6</span><span>Hundred thousands: 2 + 1 + 2 = 5. The answer is <strong>509 620</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Find the missing digit: 2□8 364 + 351 270 = 629 634</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>You know the total and one of the numbers. Subtract to find the other number.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">629 634 − 351 270 = 278 364</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Compare 2□8 364 with 278 364. The missing digit is <strong>7</strong>.</span></div></div><div class=\"g4-sim\" id=\"g6-s301\"><h4>🎮 Column Calculator</h4><p class=\"how\">Add each column from right to left. If a column adds up to 10 or more, carry the 1.</p><div class=\"g4-stage\" data-k=\"grid\" style=\"padding:12px 4px;overflow-x:auto\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4;\n  const grid = q(root, 'grid'), out = q(root, 'out');\n  const add = L.op === '+';\n  let a = 0, b = 0, ans = 0, n = 6;\n  function fresh() {\n    if (add) { a = rnd(100000, 849999); b = Math.random() < 0.6 ? rnd(100000, 999999 - a) : rnd(10000, 99999); }\n    else { a = rnd(200000, 999999); if (Math.random() < 0.5) a = Math.floor(a / 10000) * 10000 + rnd(0, 9) * 10; b = rnd(10000, a - 10000); }\n    ans = add ? a + b : a - b; n = Math.max(String(a).length, String(ans).length);\n    const row = (v, lab) => '<tr><td style=\"padding:0 6px;font-size:24px;text-align:right\">' + lab + '</td>' + String(v).padStart(n, ' ').split('').map(d => '<td style=\"width:34px;text-align:center\">' + (d === ' ' ? '' : d) + '</td>').join('') + '</tr>';\n    grid.innerHTML = '<table style=\"border-collapse:collapse;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:28px;margin:0 auto;color:#fff\">' +\n      '<tr><td></td>' + L.cols.slice(6 - n).map(c => '<th style=\"font-size:12px;font-family:inherit;opacity:.6;font-weight:600\">' + c + '</th>').join('') + '</tr>' +\n      row(a, '') + row(b, add ? '+' : '−') +\n      '<tr><td></td>' + Array.from({ length: n }, (_, i) => '<td style=\"border-top:3px solid #e2e8f0;padding-top:6px\"><input class=\"g4-input\" data-i=\"' + i + '\" inputmode=\"numeric\" maxlength=\"1\" aria-label=\"' + L.digit + ' ' + L.cols[6 - n + i] + '\" style=\"width:34px;padding:4px 0;text-align:center;font-size:24px\"></td>').join('') + '</tr></table>';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const want = String(ans).padStart(n, ' ');\n    const ins = [...grid.querySelectorAll('input')];\n    let bad = -1;\n    for (let i = n - 1; i >= 0; i--) {\n      const v = ins[i].value.trim(), w = want[i] === ' ' ? '' : want[i];\n      const ok = v === w || (w === '' && v === '0');\n      ins[i].style.borderColor = ok ? '#22c55e' : '#f43f5e';\n      if (!ok && bad < 0) bad = i;\n    }\n    if (bad < 0) { out.className = 'g4-out good'; out.innerHTML = L.good(add ? '+' : '−'); return; }\n    // explain the first wrong column from the right\n    const da = String(a).padStart(n, '0').split('').map(Number), db = String(b).padStart(n, '0').split('').map(Number);\n    let carry = 0;\n    for (let i = n - 1; i >= 0; i--) {\n      if (add) {\n        const s = da[i] + db[i] + carry;\n        if (i === bad) { out.className = 'g4-out bad'; out.innerHTML = L.why(L.names[6 - n + i], da[i], db[i], carry, s); return; }\n        carry = s >= 10 ? 1 : 0;\n      } else {\n        const top = da[i] - carry, ex = top < db[i];\n        if (i === bad) { out.className = 'g4-out bad'; out.innerHTML = top < 0 ? L.zero(L.names[6 - n + i], db[i], 9 - db[i]) : L.why(L.names[6 - n + i], top, db[i], ex, (ex ? top + 10 : top) - db[i]); return; }\n        carry = ex ? 1 : 0;\n      }\n    }\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('input', e => {\n    if (!e.target.matches('input[data-i]')) return;\n    const i = +e.target.dataset.i;\n    if (e.target.value && i > 0) grid.querySelector('[data-i=\"' + (i - 1) + '\"]').focus();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"op\":\"+\",\"cols\":[\"HTh\",\"TTh\",\"Th\",\"H\",\"T\",\"U\"],\"names\":[\"hundred thousands\",\"ten thousands\",\"thousands\",\"hundreds\",\"tens\",\"units\"],\"digit\":\"answer digit\",\"ask\":\"Type the answer one digit at a time, starting with the units on the right. Then tap Check.\",\"good\":{\"__fn\":\"() => 'Correct! You added every column and carried where you needed to.'\"},\"why\":{\"__fn\":\"(p, a, b, c, s) => 'Look at the <b>' + p + '</b> column: ' + a + ' + ' + b + (c ? ' + 1 (carried)' : '') + ' = ' + s + '. Write ' + (s % 10) + (s >= 10 ? ' and carry 1 to the next column.' : '.')\"},\"zero\":{\"__fn\":\"() => ''\"}}), document.getElementById('g6-s301')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>To add three numbers, use one long sum. A column can then make 20 or more, so you may have to carry a 2.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Add: 45 268 + 23 517",
     "options": [
      "68 785",
      "68 775",
      "69 785",
      "68 885"
     ],
     "answer": 0,
     "topic": "Adding big numbers"
    },
    {
     "type": "input",
     "text": "Add: 236 458 + 152 379",
     "answer": "388 837",
     "topic": "Adding big numbers"
    },
    {
     "type": "input",
     "text": "Add: 478 695 + 386 748",
     "answer": "865 443",
     "topic": "Adding big numbers"
    },
    {
     "type": "input",
     "text": "Add: 305 060 + 48 975",
     "answer": "354 035",
     "topic": "Adding big numbers"
    },
    {
     "type": "input",
     "text": "Add: 125 400 + 89 650 + 304 075",
     "answer": "519 125",
     "topic": "Adding big numbers"
    },
    {
     "type": "mc",
     "text": "Sam adds 57 386 + 28 475 and gets 75 861. What did Sam do wrong?",
     "options": [
      "Sam did not line up the units.",
      "Sam added the units wrongly.",
      "Sam forgot to carry from the tens.",
      "Sam forgot to carry from the thousands."
     ],
     "answer": 3,
     "topic": "Adding big numbers"
    },
    {
     "type": "input",
     "text": "Find the missing digit: 3□7 245 + 268 930 = 636 175",
     "answer": "6",
     "topic": "Adding big numbers"
    },
    {
     "type": "input",
     "text": "A library has 164 870 English books, 97 385 Afrikaans books and 58 600 books in other languages. How many books is that altogether?",
     "answer": "320 855",
     "topic": "Adding big numbers"
    }
   ]
  },
  {
   "id": 302,
   "chapter": 3,
   "name": "Subtracting big numbers",
   "fullName": "Subtracting 5-digit and 6-digit numbers in columns",
   "lesson": {
    "heading": "Subtracting 5-digit and 6-digit numbers in columns",
    "sub": "Chapter 3 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/water.webp\" srcset=\"/assets/stickers/water@2x.webp 2x\" alt=\"\"><p>A dam held 602&nbsp;415 litres of water. The farm used 248&nbsp;367 litres. How much is left? We subtract <strong>column by column</strong> and exchange when a digit is too small.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Column subtraction</div><p>Write the bigger number on top, with the units in line. Subtract from right to left. If the top digit is too small, <strong>exchange</strong> 1 from the column on its left for 10.<span class=\"g4-col\" style=\"display:block\" role=\"img\" aria-label=\"602 415 − 248 367 = 354 048\">  602 415\n− 248 367\n─────────\n  354 048</span></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Worked example: 602 415 − 248 367</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Units: 5 is too small. Exchange 1 ten: <span class=\"math\">15 − 7 = 8</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Tens: 1 became 0. Exchange 1 hundred: <span class=\"math\">10 − 6 = 4</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Hundreds: 4 became 3: <span class=\"math\">3 − 3 = 0</span></span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Thousands: 2 is too small. The next digit is 0, so exchange from the 6 first. Then 60 ten thousands become 59, and <span class=\"math\">12 − 8 = 4</span></span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>Ten thousands: <span class=\"math\">9 − 4 = 5</span>. Hundred thousands: <span class=\"math\">5 − 2 = 3</span>. The answer is <strong>354 048</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Find the missing digit: 7□2 650 − 315 480 = 417 170</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The digit is missing in the <strong>first</strong> number. Undo the subtraction: add.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">417 170 + 315 480 = 732 650</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Compare 7□2 650 with 732 650. The missing digit is <strong>3</strong>.</span></div></div><div class=\"g4-sim\" id=\"g6-s302\"><h4>🎮 Column Calculator</h4><p class=\"how\">Subtract each column from right to left. If the top digit is too small, exchange 1 from the column on its left.</p><div class=\"g4-stage\" data-k=\"grid\" style=\"padding:12px 4px;overflow-x:auto\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4;\n  const grid = q(root, 'grid'), out = q(root, 'out');\n  const add = L.op === '+';\n  let a = 0, b = 0, ans = 0, n = 6;\n  function fresh() {\n    if (add) { a = rnd(100000, 849999); b = Math.random() < 0.6 ? rnd(100000, 999999 - a) : rnd(10000, 99999); }\n    else { a = rnd(200000, 999999); if (Math.random() < 0.5) a = Math.floor(a / 10000) * 10000 + rnd(0, 9) * 10; b = rnd(10000, a - 10000); }\n    ans = add ? a + b : a - b; n = Math.max(String(a).length, String(ans).length);\n    const row = (v, lab) => '<tr><td style=\"padding:0 6px;font-size:24px;text-align:right\">' + lab + '</td>' + String(v).padStart(n, ' ').split('').map(d => '<td style=\"width:34px;text-align:center\">' + (d === ' ' ? '' : d) + '</td>').join('') + '</tr>';\n    grid.innerHTML = '<table style=\"border-collapse:collapse;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:28px;margin:0 auto;color:#fff\">' +\n      '<tr><td></td>' + L.cols.slice(6 - n).map(c => '<th style=\"font-size:12px;font-family:inherit;opacity:.6;font-weight:600\">' + c + '</th>').join('') + '</tr>' +\n      row(a, '') + row(b, add ? '+' : '−') +\n      '<tr><td></td>' + Array.from({ length: n }, (_, i) => '<td style=\"border-top:3px solid #e2e8f0;padding-top:6px\"><input class=\"g4-input\" data-i=\"' + i + '\" inputmode=\"numeric\" maxlength=\"1\" aria-label=\"' + L.digit + ' ' + L.cols[6 - n + i] + '\" style=\"width:34px;padding:4px 0;text-align:center;font-size:24px\"></td>').join('') + '</tr></table>';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const want = String(ans).padStart(n, ' ');\n    const ins = [...grid.querySelectorAll('input')];\n    let bad = -1;\n    for (let i = n - 1; i >= 0; i--) {\n      const v = ins[i].value.trim(), w = want[i] === ' ' ? '' : want[i];\n      const ok = v === w || (w === '' && v === '0');\n      ins[i].style.borderColor = ok ? '#22c55e' : '#f43f5e';\n      if (!ok && bad < 0) bad = i;\n    }\n    if (bad < 0) { out.className = 'g4-out good'; out.innerHTML = L.good(add ? '+' : '−'); return; }\n    // explain the first wrong column from the right\n    const da = String(a).padStart(n, '0').split('').map(Number), db = String(b).padStart(n, '0').split('').map(Number);\n    let carry = 0;\n    for (let i = n - 1; i >= 0; i--) {\n      if (add) {\n        const s = da[i] + db[i] + carry;\n        if (i === bad) { out.className = 'g4-out bad'; out.innerHTML = L.why(L.names[6 - n + i], da[i], db[i], carry, s); return; }\n        carry = s >= 10 ? 1 : 0;\n      } else {\n        const top = da[i] - carry, ex = top < db[i];\n        if (i === bad) { out.className = 'g4-out bad'; out.innerHTML = top < 0 ? L.zero(L.names[6 - n + i], db[i], 9 - db[i]) : L.why(L.names[6 - n + i], top, db[i], ex, (ex ? top + 10 : top) - db[i]); return; }\n        carry = ex ? 1 : 0;\n      }\n    }\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('input', e => {\n    if (!e.target.matches('input[data-i]')) return;\n    const i = +e.target.dataset.i;\n    if (e.target.value && i > 0) grid.querySelector('[data-i=\"' + (i - 1) + '\"]').focus();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"op\":\"−\",\"cols\":[\"HTh\",\"TTh\",\"Th\",\"H\",\"T\",\"U\"],\"names\":[\"hundred thousands\",\"ten thousands\",\"thousands\",\"hundreds\",\"tens\",\"units\"],\"digit\":\"answer digit\",\"ask\":\"Type the answer one digit at a time, starting with the units on the right. Then tap Check.\",\"good\":{\"__fn\":\"() => 'Correct! You exchanged wherever the top digit was too small.'\"},\"why\":{\"__fn\":\"(p, t, b, ex, r) => 'Look at the <b>' + p + '</b> column: ' + (ex ? t + ' is smaller than ' + b + ', so exchange 1 from the next column: ' + (t + 10) + ' − ' + b + ' = ' + r : t + ' − ' + b + ' = ' + r) + '.'\"},\"zero\":{\"__fn\":\"(p, b, r) => 'Look at the <b>' + p + '</b> column: this 0 had to give 1 to its right, so it first exchanges from its left and becomes 9. 9 − ' + b + ' = ' + r + '.'\"}}), document.getElementById('g6-s302')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Many zeros on top? Take 1 from both numbers first: 400 000 − 187 634 = 399 999 − 187 633. The answer is the same, and there is nothing to exchange.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Subtract: 78 946 − 35 624",
     "options": [
      "43 222",
      "42 322",
      "43 322",
      "43 332"
     ],
     "answer": 2,
     "topic": "Subtracting big numbers"
    },
    {
     "type": "input",
     "text": "Subtract: 684 572 − 259 348",
     "answer": "425 224",
     "topic": "Subtracting big numbers"
    },
    {
     "type": "input",
     "text": "Subtract: 531 206 − 178 459",
     "answer": "352 747",
     "topic": "Subtracting big numbers"
    },
    {
     "type": "input",
     "text": "Subtract: 700 000 − 246 815",
     "answer": "453 185",
     "topic": "Subtracting big numbers"
    },
    {
     "type": "input",
     "text": "What must you add to 368 450 to get 500 000?",
     "answer": "131 550",
     "topic": "Subtracting big numbers"
    },
    {
     "type": "input",
     "text": "Find the missing digit: 8□4 316 − 257 108 = 587 208",
     "answer": "4",
     "topic": "Subtracting big numbers"
    },
    {
     "type": "mc",
     "text": "Which sum has the same answer as 600 000 − 345 678?",
     "options": [
      "600 001 − 345 677",
      "599 999 − 345 677",
      "599 999 − 345 678",
      "599 999 − 345 679"
     ],
     "answer": 1,
     "topic": "Subtracting big numbers"
    },
    {
     "type": "input",
     "text": "A truck's distance meter shows 183 675 km in January and 210 050 km in December. How many kilometres did the truck drive?",
     "answer": "26 375",
     "topic": "Subtracting big numbers"
    }
   ]
  },
  {
   "id": 303,
   "chapter": 3,
   "name": "Estimate and check",
   "fullName": "Estimating, compensating and checking answers",
   "lesson": {
    "heading": "Estimating, compensating and checking answers",
    "sub": "Chapter 3 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/eyes-front.webp\" srcset=\"/assets/stickers/eyes-front@2x.webp 2x\" alt=\"\"><p>A calculator is only as clever as the person who uses it. If you press one wrong key, an <strong>estimate</strong> tells you that something is wrong.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Three useful tools</div><p><strong>Estimate:</strong> round the numbers off first. The answer must be close to your estimate.<br><strong>Round off and compensate:</strong> work with an easy number, then repair the difference.<br><strong>Check with the inverse:</strong> check + with −, and check − with +.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Worked examples</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Estimate 412 875 + 186 240 to the nearest 1 000: <span class=\"math\">413 000 + 186 000 = 599 000</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Exact answer: <span class=\"math\">412 875 + 186 240 = 599 115</span>. This is close to 599 000, so it is reasonable.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Check: <span class=\"math\">599 115 − 186 240 = 412 875</span> ✓</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Compensate: <span class=\"math\">456 800 + 99 900 = 456 800 + 100 000 − 100 = 556 700</span></span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Compensate when you subtract: 564 200 − 297 000</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>297 000 is almost 300 000. <span class=\"math\">564 200 − 300 000 = 264 200</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>You took away 3 000 <strong>too much</strong>, so give it back: <span class=\"math\">264 200 + 3 000 = 267 200</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>With − you add the difference back. With + you take it away.</span></div></div><div class=\"g4-sim\" id=\"g6-s303\"><h4>🎮 Does It Make Sense?</h4><p class=\"how\">Someone has done these sums. Use an estimate to decide if each answer is reasonable.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:22px;min-height:40px\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-v=\"yes\">Reasonable</button><button class=\"g4-btn\" data-v=\"no\">Not reasonable</button></div><p data-k=\"score\" style=\"font-size:16px;margin:8px 0 0\"></p><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const task = q(root, 'task'), out = q(root, 'out'), sc = q(root, 'score');\n  let a = 0, b = 0, add = true, real = 0, shown = 0, done = false, right = 0, tries = 0;\n  const r1000 = v => Math.round(v / 1000) * 1000;\n  function fresh() {\n    add = Math.random() < 0.5; a = rnd(120000, 890000); b = rnd(20000, add ? 99999 : a - 20000);\n    if (!add && b > 600000) b = rnd(20000, 400000);\n    real = add ? a + b : a - b;\n    const k = rnd(0, 3);\n    shown = k === 0 ? real + (Math.random() < 0.5 ? 100000 : -100000) : k === 1 ? real + (add ? -1 : 1) * 2 * b : real;\n    if (shown <= 0) shown = real;\n    done = false;\n    task.innerHTML = fmt(a) + ' ' + (add ? '+' : '−') + ' ' + fmt(b) + ' = ' + fmt(shown);\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'new') return fresh();\n    if (!t.dataset.v || done) return;\n    done = true; tries++;\n    const ok = shown === real, said = t.dataset.v === 'yes', est = add ? r1000(a) + r1000(b) : r1000(a) - r1000(b);\n    const good = said === ok; if (good) right++;\n    const check = add ? fmt(real) + ' − ' + fmt(b) + ' = ' + fmt(a) : fmt(real) + ' + ' + fmt(b) + ' = ' + fmt(a);\n    out.className = 'g4-out ' + (good ? 'good' : 'bad');\n    out.innerHTML = L.res(good, ok, fmt(r1000(a)) + ' ' + (add ? '+' : '−') + ' ' + fmt(r1000(b)) + ' = ' + fmt(est), fmt(real), check);\n    sc.textContent = L.score(right, tries);\n  });\n  fresh();\n})(__rev({\"ask\":\"Estimate by rounding to the nearest 1 000. Is the answer shown reasonable?\",\"score\":{\"__fn\":\"(a, b) => 'Score: ' + a + ' out of ' + b\"},\"res\":{\"__fn\":\"(good, ok, est, real, chk) => (good ? 'Well judged! ' : 'Look again. ') + 'Estimate: ' + est + '. ' + (ok ? 'The answer shown is right.' : 'The answer shown is wrong: it should be ' + real + '.') + ' Check with the inverse: ' + chk + '.'\"}}), document.getElementById('g6-s303')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Estimate <strong>before</strong> you calculate. If you estimate afterwards, it is easy to trust a wrong answer.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Which sum checks 652 300 − 248 700 = 403 600?",
     "options": [
      "652 300 + 403 600",
      "403 600 + 248 700",
      "403 600 − 248 700",
      "652 300 + 248 700"
     ],
     "answer": 1,
     "topic": "Estimate and check"
    },
    {
     "type": "input",
     "text": "Round each number to the nearest 1 000 and estimate: 348 720 + 151 480",
     "answer": "500 000",
     "topic": "Estimate and check"
    },
    {
     "type": "input",
     "text": "Round each number to the nearest 1 000 and estimate: 806 215 − 394 870",
     "answer": "411 000",
     "topic": "Estimate and check"
    },
    {
     "type": "mc",
     "text": "Use an estimate to choose the right answer: 298 764 + 401 350",
     "options": [
      "700 114",
      "800 114",
      "70 114",
      "600 114"
     ],
     "answer": 0,
     "topic": "Estimate and check"
    },
    {
     "type": "input",
     "text": "Round off and compensate: 725 300 − 198 000",
     "answer": "527 300",
     "topic": "Estimate and check"
    },
    {
     "type": "mc",
     "text": "To work out 364 500 + 49 800, Anele adds 50 000. What must Anele do next?",
     "options": [
      "Subtract 800",
      "Add 800",
      "Add 200",
      "Subtract 200"
     ],
     "answer": 3,
     "topic": "Estimate and check"
    },
    {
     "type": "input",
     "text": "Round 64 380 and 27 540 to the nearest 1 000 and add. What is the difference between this estimate and the exact answer?",
     "answer": "80",
     "topic": "Estimate and check"
    },
    {
     "type": "input",
     "text": "A school has R250 000. It pays R128 750 for desks and R96 480 for computers. Round the prices to the nearest R1 000. About how much money is left?",
     "answer": "R25 000",
     "topic": "Estimate and check"
    }
   ]
  },
  {
   "id": 304,
   "chapter": 3,
   "name": "Word problems",
   "fullName": "Solving addition and subtraction problems",
   "lesson": {
    "heading": "Solving addition and subtraction problems",
    "sub": "Chapter 3 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/truck.webp\" srcset=\"/assets/stickers/truck@2x.webp 2x\" alt=\"\"><p>The hardest part of a word problem is often to decide <strong>what to do</strong>. A quick <strong>bar drawing</strong> shows you what you know and what you must find.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Draw a bar</div><p>The whole bar is the total. The pieces are the parts.<br>If you know the parts, <strong>add</strong> to find the total. If you know the total and one part, <strong>subtract</strong> to find the other part.<svg viewBox=\"0 0 400 90\" style=\"display:block;width:100%;max-width:400px;margin:10px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M4 38 V28 H396 V38\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"200\" y=\"20\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\">463 500</text><rect x=\"4\" y=\"40\" width=\"220\" height=\"42\" fill=\"#f59e0b\" fill-opacity=\"0.35\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"114\" y=\"68\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">287 250</text><rect x=\"224\" y=\"40\" width=\"172\" height=\"42\" fill=\"#94a3b8\" fill-opacity=\"0.12\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"310\" y=\"68\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">?</text></svg></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Two steps</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A school fund has R750 000. It spends R284 600 on a roof and R196 750 on a playground. How much is left?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Step 1, add what was spent: <span class=\"math\">284 600 + 196 750 = 481 350</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Step 2, subtract from the total: <span class=\"math\">750 000 − 481 350 = 268 650</span></span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>R268 650 is left. Check: <span class=\"math\">268 650 + 481 350 = 750 000</span> ✓</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ More than and fewer than: draw two bars</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Shop A sold 52 400 tickets. Shop B sold 17 600 <strong>fewer</strong>. How many tickets did Shop B sell?<svg viewBox=\"0 0 400 152\" style=\"display:block;width:100%;max-width:400px;margin:10px 0\" role=\"img\" aria-hidden=\"true\"><text x=\"4\" y=\"20\" font-size=\"18\" fill=\"currentColor\">Shop A</text><rect x=\"4\" y=\"28\" width=\"300\" height=\"42\" fill=\"#f59e0b\" fill-opacity=\"0.35\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"154\" y=\"56\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">52 400</text><text x=\"4\" y=\"94\" font-size=\"18\" fill=\"currentColor\">Shop B</text><rect x=\"4\" y=\"102\" width=\"200\" height=\"42\" fill=\"#94a3b8\" fill-opacity=\"0.12\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"104\" y=\"130\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">?</text><rect x=\"204\" y=\"102\" width=\"100\" height=\"42\" fill=\"#38bdf8\" fill-opacity=\"0.35\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"254\" y=\"130\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">17 600</text></svg></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Shop B has the shorter bar, so subtract: <span class=\"math\">52 400 − 17 600 = 34 800</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>If Shop B sold 17 600 <strong>more</strong>, its bar would be longer. Then you add: <span class=\"math\">52 400 + 17 600 = 70 000</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>For the two shops together you need one more step: add the two bars.</span></div></div><div class=\"g4-sim\" id=\"g6-s304\"><h4>🎮 Bar Stories</h4><p class=\"how\">Read the story and look at the bars. Work on paper, then type the number that belongs at the question mark.</p><p data-k=\"story\" style=\"font-size:19px;margin:10px 0\"></p><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 96\" aria-hidden=\"true\"></svg></div><div class=\"g4-row\"><input class=\"g4-input\" data-k=\"ans\" inputmode=\"numeric\" aria-label=\"your answer\" style=\"width:170px\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const story = q(root, 'story'), svg = q(root, 'svg'), inp = q(root, 'ans'), out = q(root, 'out');\n  let ans = 0, steps = [], kind = -1;\n  const bar = (x, y, w, t, col) => '<rect x=\"' + x + '\" y=\"' + y + '\" width=\"' + w + '\" height=\"44\" rx=\"4\" fill=\"' + col + '\" stroke=\"#e2e8f0\" stroke-width=\"2\"/><text x=\"' + (x + w / 2) + '\" y=\"' + (y + 29) + '\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"#fff\">' + t + '</text>';\n  const A = 'rgba(245,158,11,.45)', B = 'rgba(56,189,248,.35)', C = 'rgba(148,163,184,.2)', D = 'rgba(158,212,60,.3)';\n  const lab = (x, y, t) => '<text x=\"' + x + '\" y=\"' + y + '\" font-size=\"18\" fill=\"#e2e8f0\">' + t + '</text>';\n  const brace = (y, t) => '<path d=\"M6 ' + (y + 12) + ' V' + y + ' H394 V' + (y + 12) + '\" fill=\"none\" stroke=\"#e2e8f0\" stroke-width=\"2\"/><text x=\"200\" y=\"' + (y - 7) + '\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#fff\">' + t + '</text>';\n  function fresh() {\n    let k; do k = rnd(0, 4); while (k === kind); kind = k;\n    const p = rnd(110000, 480000), r = rnd(60000, 190000), s = rnd(21000, 99000); let g = '', v = [];\n    if (k === 0) { v = [p, r, p + r]; ans = p + r; g = brace(28, '?') + bar(6, 44, 240, fmt(p), A) + bar(246, 44, 148, fmt(r), B); steps = [fmt(p) + ' + ' + fmt(r) + ' = ' + fmt(ans)]; }\n    else if (k === 1) { const t = p + r; v = [t, r]; ans = p; g = brace(28, fmt(t)) + bar(6, 44, 240, '?', C) + bar(246, 44, 148, fmt(r), B); steps = [fmt(t) + ' − ' + fmt(r) + ' = ' + fmt(ans)]; }\n    else if (k === 2) { v = [p, r]; ans = p + r; g = lab(6, 18, L.a) + bar(6, 26, 240, fmt(p), A) + lab(6, 92, L.b) + bar(6, 100, 240, fmt(p), C) + bar(246, 100, 148, '+ ' + fmt(r), B); steps = [fmt(p) + ' + ' + fmt(r) + ' = ' + fmt(ans)]; }\n    else if (k === 3) { const t = p + r + s; v = [t, p, r]; ans = s; g = brace(28, fmt(t)) + bar(6, 44, 160, fmt(p), A) + bar(166, 44, 130, fmt(r), B) + bar(296, 44, 98, '?', C); steps = [fmt(p) + ' + ' + fmt(r) + ' = ' + fmt(p + r), fmt(t) + ' − ' + fmt(p + r) + ' = ' + fmt(ans)]; }\n    else { v = [p, s]; ans = p + p - s; g = brace(28, '?') + bar(6, 44, 180, fmt(p), A) + bar(186, 44, 208, fmt(p) + ' − ' + fmt(s), D); steps = [fmt(p) + ' − ' + fmt(s) + ' = ' + fmt(p - s), fmt(p) + ' + ' + fmt(p - s) + ' = ' + fmt(ans)]; }\n    story.innerHTML = L.st[k].replace('{0}', fmt(v[0])).replace('{1}', fmt(v[1])).replace('{2}', fmt(v[2] || 0));\n    svg.setAttribute('viewBox', '0 0 400 ' + (k === 2 ? 152 : 96)); svg.innerHTML = g; inp.value = '';\n    out.className = 'g4-out'; out.innerHTML = L.ask(steps.length);\n  }\n  function check() {\n    const v = num(inp.value); if (v === null) return;\n    const ok = v === ans; out.className = 'g4-out ' + (ok ? 'good' : 'bad');\n    out.innerHTML = ok ? L.good + '<br>' + steps.join('<br>') : L.hint[kind] + (steps.length === 2 && steps[0].endsWith('= ' + fmt(v)) ? ' ' + L.half : '');\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });\n  fresh();\n})(__rev({\"a\":\"Town A\",\"b\":\"Town B\",\"ask\":{\"__fn\":\"n => n === 1 ? 'This story has one step.' : 'This story has two steps.'\"},\"good\":\"Correct!\",\"half\":\"You have done the first step. Now do the second step.\",\"st\":[\"A dam holds {0} litres. Then {1} more litres flow in. How many litres are in the dam now?\",\"A warehouse has {0} boxes. {1} boxes are sent to shops. How many boxes are left?\",\"Town A has {0} people. Town B has {1} more people than Town A. How many people live in Town B?\",\"{0} people vote. The Red team gets {1} votes and the Blue team gets {2} votes. The Green team gets the rest. How many votes does the Green team get?\",\"A bakery bakes {0} loaves in May. In June it bakes {1} fewer loaves than in May. How many loaves does it bake in May and June together?\"],\"hint\":[\"You know both parts and must find the total. Add.\",\"You know the total and one part. Subtract.\",\"Town B has the same as Town A and then some more. Add.\",\"First add the votes of Red and Blue. Then subtract from the total.\",\"First find the loaves for June. Then add May and June.\"]}), document.getElementById('g6-s304')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Write your answer in a full sentence with the unit: “There are 176 250 boxes left.” Then ask: does this make sense?</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Which calculation finds the question mark?<svg viewBox=\"0 0 400 90\" style=\"display:block;width:100%;max-width:400px;margin:10px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M4 38 V28 H396 V38\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"200\" y=\"20\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\">528 400</text><rect x=\"4\" y=\"40\" width=\"236\" height=\"42\" fill=\"#f59e0b\" fill-opacity=\"0.35\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"122\" y=\"68\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">316 750</text><rect x=\"240\" y=\"40\" width=\"156\" height=\"42\" fill=\"#94a3b8\" fill-opacity=\"0.12\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"318\" y=\"68\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">?</text></svg>",
     "options": [
      "316 750 + 316 750",
      "528 400 + 316 750",
      "528 400 − 316 750",
      "316 750 − 528 400"
     ],
     "answer": 2,
     "topic": "Word problems"
    },
    {
     "type": "input",
     "text": "Town A has 312 640 people. Town B has 85 900 fewer people. How many people live in Town B?<svg viewBox=\"0 0 400 152\" style=\"display:block;width:100%;max-width:400px;margin:10px 0\" role=\"img\" aria-hidden=\"true\"><text x=\"4\" y=\"20\" font-size=\"18\" fill=\"currentColor\">Town A</text><rect x=\"4\" y=\"28\" width=\"300\" height=\"42\" fill=\"#f59e0b\" fill-opacity=\"0.35\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"154\" y=\"56\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">312 640</text><text x=\"4\" y=\"94\" font-size=\"18\" fill=\"currentColor\">Town B</text><rect x=\"4\" y=\"102\" width=\"200\" height=\"42\" fill=\"#94a3b8\" fill-opacity=\"0.12\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"104\" y=\"130\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">?</text><rect x=\"204\" y=\"102\" width=\"100\" height=\"42\" fill=\"#38bdf8\" fill-opacity=\"0.35\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"254\" y=\"130\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">85 900</text></svg>",
     "answer": "226 740",
     "topic": "Word problems"
    },
    {
     "type": "input",
     "text": "After a shop sold 48 600 bottles, 276 900 bottles were left. How many bottles were there at the start?",
     "answer": "325 500",
     "topic": "Word problems"
    },
    {
     "type": "input",
     "text": "A farm picks 145 800 oranges in June. In July it picks 23 450 more oranges than in June. How many oranges does it pick in the two months together?",
     "answer": "315 050",
     "topic": "Word problems"
    },
    {
     "type": "input",
     "text": "The bar shows 600 000 votes. How many votes are at the question mark?<svg viewBox=\"0 0 400 90\" style=\"display:block;width:100%;max-width:400px;margin:10px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M4 38 V28 H396 V38\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"200\" y=\"20\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\">600 000</text><rect x=\"4\" y=\"40\" width=\"140\" height=\"42\" fill=\"#f59e0b\" fill-opacity=\"0.35\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"74\" y=\"68\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">215 300</text><rect x=\"144\" y=\"40\" width=\"130\" height=\"42\" fill=\"#38bdf8\" fill-opacity=\"0.35\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"209\" y=\"68\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">198 450</text><rect x=\"274\" y=\"40\" width=\"122\" height=\"42\" fill=\"#94a3b8\" fill-opacity=\"0.12\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"335\" y=\"68\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">?</text></svg>",
     "answer": "186 250",
     "topic": "Word problems"
    },
    {
     "type": "input",
     "text": "A club needs R400 000 for a new hall. It saves R125 500 in the first year and R138 750 in the second year. How much does it still need?",
     "answer": "R135 750",
     "topic": "Word problems"
    },
    {
     "type": "mc",
     "text": "Which story fits 520 000 − 175 400?",
     "options": [
      "One school has R520 000 and another has R175 400. How much do they have together?",
      "A farm has 520 000 trees and plants 175 400 more. How many trees are there?",
      "A tank has 520 000 litres and 175 400 litres are used. How much is left?",
      "A dam has 520 000 litres and 175 400 litres flow in. How much is there now?"
     ],
     "answer": 2,
     "topic": "Word problems"
    },
    {
     "type": "input",
     "text": "A factory makes 24 500 loaves of bread every day for 5 days. It sells 118 750 loaves. How many loaves are left?",
     "answer": "3 750",
     "topic": "Word problems"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 3,
  "chapterName": "Addition and Subtraction",
  "topics": [
   {
    "name": "Adding big numbers",
    "questions": [
     {
      "num": "1",
      "text": "Add. Write the numbers in columns.",
      "parts": [
       {
        "label": "a)",
        "text": "38 467 + 45 289",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "254 803 + 167 498",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "609 075 + 93 986",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "184 260 + 75 900 + 312 845",
        "marks": 3
       }
      ]
     },
     {
      "num": "2",
      "text": "Find the missing digits.",
      "parts": [
       {
        "label": "a)",
        "text": "52□ 318 + 246 590 = 770 908",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "1□5 607 + 350 4□5 = 516 032",
        "marks": 3
       }
      ]
     },
     {
      "num": "3",
      "text": "In one year a nursery sells 86 450 tomato plants, 124 700 cabbage plants and 98 375 onion plants. How many plants is that altogether?",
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
    "name": "Subtracting big numbers",
    "questions": [
     {
      "num": "4",
      "text": "Subtract. Write the numbers in columns.",
      "parts": [
       {
        "label": "a)",
        "text": "84 213 − 36 547",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "450 862 − 218 395",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "800 000 − 423 156",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "305 040 − 97 264",
        "marks": 2
       }
      ]
     },
     {
      "num": "5",
      "text": "By how much is 642 180 bigger than 388 905?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "Find the missing number.",
      "parts": [
       {
        "label": "a)",
        "text": "□ − 145 320 = 268 790",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "520 000 − □ = 375 500",
        "marks": 2
       }
      ]
     },
     {
      "num": "7",
      "text": "A website had 925 400 visitors in 2025 and 1 000 000 visitors in 2026. How many more visitors did it have in 2026?",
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
    "name": "Estimate and check",
    "questions": [
     {
      "num": "8",
      "text": "Estimate to the nearest 1 000. Then work out the exact answer.",
      "parts": [
       {
        "label": "a)",
        "text": "214 685 + 362 190",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "908 340 − 475 620",
        "marks": 3
       }
      ]
     },
     {
      "num": "9",
      "text": "Round off and compensate. Show your steps.",
      "parts": [
       {
        "label": "a)",
        "text": "537 400 + 29 900",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "645 000 − 99 500",
        "marks": 2
       }
      ]
     },
     {
      "num": "10",
      "text": "Check each answer with the inverse operation. Write “right” or the correct answer.",
      "parts": [
       {
        "label": "a)",
        "text": "386 250 + 147 900 = 534 150",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "720 500 − 264 300 = 466 200",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Word problems",
    "questions": [
     {
      "num": "11",
      "text": "Draw a bar for each problem. Then solve it.",
      "parts": [
       {
        "label": "a)",
        "text": "A park has 85 600 trees. 28 750 are thorn trees. How many are other trees?",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "City A has 462 300 people. City B has 137 950 more people than City A. How many people live in City B?",
        "marks": 3
       }
      ]
     },
     {
      "num": "12",
      "text": "A museum had 98 450 visitors in January, 76 380 in February and 105 900 in March.",
      "parts": [
       {
        "label": "a)",
        "text": "How many visitors came in the three months?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "The museum wants 400 000 visitors by June. How many more visitors must come?",
        "marks": 2
       }
      ]
     },
     {
      "num": "13",
      "text": "Write your own story for 350 000 − (120 000 + 85 000) and solve it.",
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
  "chapter": 3,
  "chapterName": "Chapter 3 — Addition and Subtraction",
  "topics": [
   {
    "name": "Adding big numbers",
    "answers": [
     {
      "num": "Q1a",
      "ans": "83 756",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "422 301",
      "note": ""
     },
     {
      "num": "Q1c",
      "ans": "703 061",
      "note": ""
     },
     {
      "num": "Q1d",
      "ans": "573 005",
      "note": "184 260 + 75 900 = 260 160"
     },
     {
      "num": "Q2a",
      "ans": "4",
      "note": "770 908 − 246 590 = 524 318"
     },
     {
      "num": "Q2b",
      "ans": "6; 2",
      "note": "165 607 + 350 425 = 516 032"
     },
     {
      "num": "Q3",
      "ans": "309 525",
      "note": "plants: 86 450 + 124 700 = 211 150; 211 150 + 98 375 = 309 525"
     }
    ]
   },
   {
    "name": "Subtracting big numbers",
    "answers": [
     {
      "num": "Q4a",
      "ans": "47 666",
      "note": ""
     },
     {
      "num": "Q4b",
      "ans": "232 467",
      "note": ""
     },
     {
      "num": "Q4c",
      "ans": "376 844",
      "note": ""
     },
     {
      "num": "Q4d",
      "ans": "207 776",
      "note": ""
     },
     {
      "num": "Q5",
      "ans": "253 275",
      "note": ""
     },
     {
      "num": "Q6a",
      "ans": "414 110",
      "note": "268 790 + 145 320 = 414 110"
     },
     {
      "num": "Q6b",
      "ans": "144 500",
      "note": "520 000 − 375 500 = 144 500"
     },
     {
      "num": "Q7",
      "ans": "74 600",
      "note": "visitors"
     }
    ]
   },
   {
    "name": "Estimate and check",
    "answers": [
     {
      "num": "Q8a",
      "ans": "577 000; 576 875",
      "note": "215 000 + 362 000 = 577 000"
     },
     {
      "num": "Q8b",
      "ans": "432 000; 432 720",
      "note": "908 000 − 476 000 = 432 000"
     },
     {
      "num": "Q9a",
      "ans": "567 300",
      "note": "537 400 + 30 000 − 100 = 567 300"
     },
     {
      "num": "Q9b",
      "ans": "545 500",
      "note": "645 000 − 100 000 + 500 = 545 500"
     },
     {
      "num": "Q10a",
      "ans": "✓",
      "note": "right: 534 150 − 147 900 = 386 250"
     },
     {
      "num": "Q10b",
      "ans": "456 200",
      "note": "466 200 + 264 300 = 730 500, not 720 500"
     }
    ]
   },
   {
    "name": "Word problems",
    "answers": [
     {
      "num": "Q11a",
      "ans": "56 850",
      "note": "other trees"
     },
     {
      "num": "Q11b",
      "ans": "600 250",
      "note": "people"
     },
     {
      "num": "Q12a",
      "ans": "280 730",
      "note": ""
     },
     {
      "num": "Q12b",
      "ans": "119 270",
      "note": ""
     },
     {
      "num": "Q13",
      "ans": "145 000",
      "note": "Any story where two amounts are taken from 350 000: 350 000 − 205 000 = 145 000"
     }
    ]
   }
  ]
 }
});
