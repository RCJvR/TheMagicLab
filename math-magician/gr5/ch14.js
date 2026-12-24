// Math Magician — Grade 5, Chapter 14 (Numeric and Geometric Patterns)
// Generated from one bilingual source (scripts/math-gr5/gen_ch14.js); edit both languages there.
MathMagician.registerChapter(14, {
 "topics": [
  {
   "id": 1401,
   "chapter": 14,
   "name": "Number sequences",
   "fullName": "Number sequences with a constant difference or ratio",
   "lesson": {
    "heading": "Number sequences with a constant difference or ratio",
    "sub": "Chapter 14 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/snail-shell.webp\" srcset=\"/assets/stickers/snail-shell@2x.webp 2x\" alt=\"\"><p>A <strong>number sequence</strong> follows a rule. With a <strong>constant difference</strong>, the same number is added or subtracted each time. With a <strong>constant ratio</strong>, each number is multiplied or divided by the same number.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Finding the rule</div><p>7; 15; 23; 31: each number is 8 more → <strong>add 8</strong> (constant difference).<br>4; 12; 36; 108: each number is 3 times the one before → <strong>multiply by 3</strong> (constant ratio).</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Using the rule</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>6; 12; __; 48; 96: each number doubles, so the gap is 12 × 2 = <strong>24</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The rule is \"add 15\", starting at 8. The 10th number is 8 plus nine jumps of 15: 8 + 135 = <strong>143</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s1401\"><h4>🎮 Pattern Gaps</h4><p class=\"how\">Some patterns add or subtract the same number; others multiply or divide by the same number.</p><div class=\"g4-row\" data-k=\"row\" style=\"flex-wrap:wrap;gap:6px;align-items:center;justify-content:center\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt, shuffle } = window.G4;\n  const row = q(root, 'row'), out = q(root, 'out');\n  let seq = [], gaps = [], kind = 'add', step = 0;\n  function fresh() {\n    const r = rnd(0, 3);\n    if (r === 0) { kind = 'add'; step = [3, 4, 6, 7, 8, 9, 11, 12, 15, 25, 50, 125][rnd(0, 11)]; const s = rnd(1, 60); seq = [0, 1, 2, 3, 4, 5].map(i => s + i * step); }\n    else if (r === 1) { kind = 'sub'; step = [3, 4, 6, 7, 9, 11, 12, 25, 75][rnd(0, 8)]; const s = step * 6 + rnd(5, 200); seq = [0, 1, 2, 3, 4, 5].map(i => s - i * step); }\n    else if (r === 2) { kind = 'mul'; step = [2, 3, 10][rnd(0, 2)]; const s = step === 10 ? rnd(2, 9) : step === 3 ? rnd(1, 4) : rnd(1, 12); seq = [0, 1, 2, 3, 4, 5].map(i => s * Math.pow(step, i)); }\n    else { kind = 'div'; step = [2, 10][rnd(0, 1)]; const e = rnd(1, 9); seq = [5, 4, 3, 2, 1, 0].map(i => e * Math.pow(step, i)); }\n    gaps = shuffle([1, 2, 3, 4, 5]).slice(0, 2);\n    row.innerHTML = seq.map((n, i) => gaps.includes(i) ? '<input class=\"g4-input\" data-i=\"' + i + '\" inputmode=\"numeric\" aria-label=\"' + L.box + '\" style=\"width:96px\">' : '<span class=\"g4-big\" style=\"font-size:22px\">' + fmt(n) + '</span>').join('<span aria-hidden=\"true\" style=\"opacity:.45;font-size:22px\">;</span>');\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const bad = gaps.filter(i => { const inp = row.querySelector('[data-i=\"' + i + '\"]'), ok = num(inp.value) === seq[i]; inp.style.borderColor = ok ? '#22c55e' : '#f43f5e'; return !ok; });\n    out.className = 'g4-out ' + (bad.length ? 'bad' : 'good');\n    out.innerHTML = bad.length ? L.bad : L.good(kind, step);\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"box\":\"missing number\",\"ask\":\"Find the rule, then fill in the two missing numbers.\",\"bad\":\"Not yet. Find what happens from one number to the next, and check it works all the way along.\",\"good\":{\"__fn\":\"(k, n) => 'Correct! The rule is: ' + (k === 'add' ? 'add ' + n : k === 'sub' ? 'subtract ' + n : k === 'mul' ? 'multiply by ' + n : 'divide by ' + n) + '.'\"}}), document.getElementById('g5-s1401')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Check your rule on every pair of numbers, not only the first two.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "What is the next number? 7; 15; 23; 31; …",
     "answer": "39",
     "topic": "Number sequences"
    },
    {
     "type": "input",
     "text": "What is the next number? 4; 12; 36; 108; …",
     "answer": "324",
     "topic": "Number sequences"
    },
    {
     "type": "mc",
     "text": "What is the rule? 250; 225; 200; 175; …",
     "options": [
      "subtract 25",
      "add 25",
      "subtract 50",
      "divide by 2"
     ],
     "answer": 0,
     "topic": "Number sequences"
    },
    {
     "type": "input",
     "text": "Fill in the gap: 6; 12; ?; 48; 96",
     "answer": "24",
     "topic": "Number sequences"
    },
    {
     "type": "input",
     "text": "What is the next number? 5 000; 500; 50; …",
     "answer": "5",
     "topic": "Number sequences"
    },
    {
     "type": "mc",
     "text": "Which sequence has a constant ratio?",
     "options": [
      "3; 6; 9; 12",
      "3; 5; 7; 9",
      "20; 17; 14; 11",
      "3; 6; 12; 24"
     ],
     "answer": 3,
     "topic": "Number sequences"
    },
    {
     "type": "input",
     "text": "A sequence starts at 8 and the rule is \"add 15\". What is the 10th number?",
     "answer": "143",
     "topic": "Number sequences"
    },
    {
     "type": "input",
     "text": "Zola saves R5 in week 1, R10 in week 2 and R20 in week 3. She keeps doubling. How many rand does she save in week 6?",
     "answer": "160",
     "topic": "Number sequences"
    }
   ]
  },
  {
   "id": 1402,
   "chapter": 14,
   "name": "Flow diagrams",
   "fullName": "Input and output values in flow diagrams",
   "lesson": {
    "heading": "Input and output values in flow diagrams",
    "sub": "Chapter 14 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/robot.webp\" srcset=\"/assets/stickers/robot@2x.webp 2x\" alt=\"\"><p>A <strong>flow diagram</strong> is like a machine: an <strong>input</strong> goes in, a <strong>rule</strong> changes it, and an <strong>output</strong> comes out. The rule can have more than one step.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Forwards and backwards</div><p><span style=\"display:inline-flex;gap:5px;align-items:center;flex-wrap:wrap;font-weight:800;margin:4px 0\">input → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">× 4</span> → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">+ 1</span> → output</span><br>Input 5: 5 × 4 = 20, 20 + 1 = <strong>21</strong>.<br>Output 45: work backwards with the opposite steps: 45 − 1 = 44, 44 ÷ 4 = <strong>11</strong>. Multiplication and division undo each other.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Finding the rule</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"padding:3px 8px;text-align:left\">input</th><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">1</td><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">2</td><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">3</td><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">4</td></tr><tr><th style=\"padding:3px 8px;text-align:left\">output</th><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">5</td><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">8</td><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">11</td><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">14</td></tr></table>The outputs go up by 3 each time, so the rule starts with × 3. 1 × 3 = 3, and 3 + 2 = 5: the rule is <strong>× 3, then + 2</strong>. Check: 4 × 3 + 2 = 14 ✓.</span></div></div><div class=\"g4-sim\" id=\"g5-s1402\"><h4>🎮 Two-Step Machine</h4><p class=\"how\">Each input goes through both steps, in order, to give its output.</p><div data-k=\"flow\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const fl = q(root, 'flow'), out = q(root, 'out');\n  let a = 2, b = 1, ins = [], outs = [], blankOut = [], blankIn = 0;\n  const f = x => x * a + b;\n  function fresh() {\n    a = rnd(2, 9); b = rnd(1, 12) * (Math.random() < 0.25 ? -1 : 1); if (b < 0 && a < 4) b = -b;\n    const pool = []; while (pool.length < 4) { const v = rnd(1, 12); if (!pool.includes(v) && f(v) > 0) pool.push(v); }\n    ins = pool; outs = ins.map(f); blankOut = [0, rnd(1, 2)]; blankIn = 3;\n    const cell = (v, k, i) => '<td style=\"padding:3px 2px;text-align:center\">' + ((k === 'o' && blankOut.includes(i)) || (k === 'i' && i === blankIn) ? '<input class=\"g4-input\" data-' + k + '=\"' + i + '\" inputmode=\"numeric\" aria-label=\"' + (k === 'o' ? L.output : L.input) + '\" style=\"width:52px\">' : '<strong style=\"font-size:20px\">' + v + '</strong>') + '</td>';\n    fl.innerHTML = '<div style=\"display:flex;justify-content:center;gap:6px;align-items:center;margin:6px 0;font-size:20px;font-weight:800;flex-wrap:wrap\"><span>' + L.input + '</span><span>→</span><span style=\"border:2px solid #fbbf24;border-radius:10px;padding:4px 10px\">× ' + a + '</span><span>→</span><span style=\"border:2px solid #fbbf24;border-radius:10px;padding:4px 10px\">' + (b >= 0 ? '+ ' + b : '− ' + (-b)) + '</span><span>→</span><span>' + L.output + '</span></div>' +\n      '<table style=\"margin:4px auto;border-collapse:collapse\"><tr><th style=\"padding:3px 4px;text-align:left\">' + L.input + '</th>' + ins.map((v, i) => cell(v, 'i', i)).join('') + '</tr><tr><th style=\"padding:3px 4px;text-align:left\">' + L.output + '</th>' + outs.map((v, i) => i === blankIn ? '<td style=\"padding:3px 2px;text-align:center\"><strong style=\"font-size:20px\">' + v + '</strong></td>' : cell(v, 'o', i)).join('') + '</tr></table>';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    let wrongOut = false, wrongIn = false;\n    blankOut.forEach(i => { const inp = fl.querySelector('[data-o=\"' + i + '\"]'), ok = num(inp.value) === outs[i]; inp.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok) wrongOut = true; });\n    const ii = fl.querySelector('[data-i=\"' + blankIn + '\"]'), okI = num(ii.value) === ins[blankIn]; ii.style.borderColor = okI ? '#22c55e' : '#f43f5e'; wrongIn = !okI;\n    out.className = 'g4-out ' + (wrongOut || wrongIn ? 'bad' : 'good');\n    out.innerHTML = wrongOut ? L.badOut(a, b) : wrongIn ? L.badIn(outs[blankIn], b, a) : L.good;\n  }\n  root.addEventListener('click', e => { const bt = e.target.closest('button'); if (!bt) return; if (bt.dataset.k === 'check') check(); else if (bt.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"input\":\"Input\",\"output\":\"Output\",\"ask\":\"Work out the missing outputs. For the missing input, work backwards.\",\"good\":\"Correct! Going forwards you multiply then add; going backwards you subtract then divide.\",\"badOut\":{\"__fn\":\"(a, b) => 'Check the outputs: multiply the input by ' + a + ' first, then ' + (b >= 0 ? 'add ' + b : 'subtract ' + (-b)) + '.'\"},\"badIn\":{\"__fn\":\"(o, b, a) => 'Your outputs are right. For the input, undo the steps from the end: ' + o + (b >= 0 ? ' − ' + b : ' + ' + (-b)) + ', then ÷ ' + a + '.'\"}}), document.getElementById('g5-s1402')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>To check a division, multiply: if 45 ÷ 5 = 9, then 9 × 5 must be 45.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "What is the output?<span style=\"display:inline-flex;gap:5px;align-items:center;flex-wrap:wrap;font-weight:800;margin:4px 0\">6 → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">× 4</span> → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">+ 3</span> → ?</span>",
     "answer": "27",
     "topic": "Flow diagrams"
    },
    {
     "type": "input",
     "text": "What is the input?<span style=\"display:inline-flex;gap:5px;align-items:center;flex-wrap:wrap;font-weight:800;margin:4px 0\">? → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">× 5</span> → 45</span>",
     "answer": "9",
     "topic": "Flow diagrams"
    },
    {
     "type": "input",
     "text": "What is the output?<span style=\"display:inline-flex;gap:5px;align-items:center;flex-wrap:wrap;font-weight:800;margin:4px 0\">7 → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">× 3</span> → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">− 2</span> → ?</span>",
     "answer": "19",
     "topic": "Flow diagrams"
    },
    {
     "type": "input",
     "text": "What is the input?<span style=\"display:inline-flex;gap:5px;align-items:center;flex-wrap:wrap;font-weight:800;margin:4px 0\">? → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">× 4</span> → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">+ 3</span> → 31</span>",
     "answer": "7",
     "topic": "Flow diagrams"
    },
    {
     "type": "mc",
     "text": "The inputs 1, 2, 3 give the outputs 5, 8, 11. What is the rule?",
     "options": [
      "× 5",
      "× 3, then + 1",
      "× 3, then + 2",
      "+ 4"
     ],
     "answer": 2,
     "topic": "Flow diagrams"
    },
    {
     "type": "input",
     "text": "What is the output?<span style=\"display:inline-flex;gap:5px;align-items:center;flex-wrap:wrap;font-weight:800;margin:4px 0\">34 → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">× 10</span> → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">× 10</span> → ?</span>",
     "answer": "3 400",
     "topic": "Flow diagrams"
    },
    {
     "type": "mc",
     "text": "A machine multiplies by 8. Which machine undoes it?",
     "options": [
      "+ 8",
      "÷ 8",
      "× 8",
      "− 8"
     ],
     "answer": 1,
     "topic": "Flow diagrams"
    },
    {
     "type": "input",
     "text": "A taxi charges R10 to get in plus R4 for every kilometre. How many rand does a 12 km trip cost?",
     "answer": "58",
     "topic": "Flow diagrams"
    }
   ]
  },
  {
   "id": 1403,
   "chapter": 14,
   "name": "Geometric patterns",
   "fullName": "Geometric patterns: matchsticks and growing shapes",
   "lesson": {
    "heading": "Geometric patterns: matchsticks and growing shapes",
    "sub": "Chapter 14 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/bee.webp\" srcset=\"/assets/stickers/bee@2x.webp 2x\" alt=\"\"><p>In a <strong>geometric pattern</strong>, shapes grow from one stage to the next. If the same number of sticks is added each time, the pattern has a <strong>constant difference</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 A rule for any stage</div><p><svg viewBox=\"0 0 240.39999999999998 100\" style=\"width:280px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><line x1=\"25.099999999999998\" y1=\"70\" x2=\"47.099999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"25.099999999999998\" y1=\"48\" x2=\"47.099999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"47.099999999999994\" y1=\"70\" x2=\"47.099999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"25.099999999999998\" y1=\"70\" x2=\"25.099999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"36.099999999999994\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stage 1</text><line x1=\"90.29999999999998\" y1=\"70\" x2=\"112.29999999999998\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"90.29999999999998\" y1=\"48\" x2=\"112.29999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"112.29999999999998\" y1=\"70\" x2=\"112.29999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"90.29999999999998\" y1=\"70\" x2=\"90.29999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"112.29999999999998\" y1=\"70\" x2=\"134.29999999999998\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"112.29999999999998\" y1=\"48\" x2=\"134.29999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"134.29999999999998\" y1=\"70\" x2=\"134.29999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"112.29999999999998\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stage 2</text><line x1=\"158.39999999999998\" y1=\"70\" x2=\"180.39999999999998\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"158.39999999999998\" y1=\"48\" x2=\"180.39999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"180.39999999999998\" y1=\"70\" x2=\"180.39999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"158.39999999999998\" y1=\"70\" x2=\"158.39999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"180.39999999999998\" y1=\"70\" x2=\"202.39999999999998\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"180.39999999999998\" y1=\"48\" x2=\"202.39999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"202.39999999999998\" y1=\"70\" x2=\"202.39999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"202.39999999999998\" y1=\"70\" x2=\"224.39999999999998\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"202.39999999999998\" y1=\"48\" x2=\"224.39999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"224.39999999999998\" y1=\"70\" x2=\"224.39999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"191.39999999999998\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stage 3</text></svg>Stage 1 has 4 sticks and each new square adds 3. So sticks = stage number × 3, plus 1. Stage 10: 10 × 3 + 1 = <strong>31</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Working backwards</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Which stage of the squares pattern uses 31 sticks? Undo the rule: 31 − 1 = 30, 30 ÷ 3 = <strong>stage 10</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><svg viewBox=\"0 0 234.59999999999997 100\" style=\"width:240px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><line x1=\"25.099999999999998\" y1=\"70\" x2=\"36.099999999999994\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"36.099999999999994\" y1=\"50.86\" x2=\"47.099999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"25.099999999999998\" y1=\"70\" x2=\"47.099999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"36.099999999999994\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stage 1</text><line x1=\"95.79999999999998\" y1=\"70\" x2=\"106.79999999999998\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"106.79999999999998\" y1=\"50.86\" x2=\"117.79999999999998\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"117.79999999999998\" y1=\"70\" x2=\"128.79999999999998\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"95.79999999999998\" y1=\"70\" x2=\"117.79999999999998\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"106.79999999999998\" y1=\"50.86\" x2=\"128.79999999999998\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"112.29999999999998\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stage 2</text><line x1=\"166.49999999999997\" y1=\"70\" x2=\"177.49999999999997\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"177.49999999999997\" y1=\"50.86\" x2=\"188.49999999999997\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"188.49999999999997\" y1=\"70\" x2=\"199.49999999999997\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"199.49999999999997\" y1=\"50.86\" x2=\"210.49999999999997\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"166.49999999999997\" y1=\"70\" x2=\"188.49999999999997\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"177.49999999999997\" y1=\"50.86\" x2=\"199.49999999999997\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"188.49999999999997\" y1=\"70\" x2=\"210.49999999999997\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"188.49999999999997\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stage 3</text></svg>This triangle pattern adds 2 sticks each time: sticks = stage number × 2, plus 1.</span></div></div><div class=\"g4-sim\" id=\"g5-s1403\"><h4>🎮 Matchstick Patterns</h4><p class=\"how\">Find the rule, then use it for far stages.</p><div class=\"g4-stage\" data-k=\"pic\"></div><div data-k=\"tb\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const pic = q(root, 'pic'), tb = q(root, 'tb'), out = q(root, 'out');\n  const K = { sq: [3, 1], tri: [2, 1], house: [4, 1] };\n  let kind = 'sq', m = 3, c = 1, big = 0, N = 0;\n  const f = n => m * n + c;\n  function fresh() {\n    kind = ['sq', 'tri', 'house'][rnd(0, 2)]; [m, c] = K[kind]; big = [10, 20, 50][rnd(0, 2)]; N = f(rnd(12, 30));\n    pic.innerHTML = L.sticks(kind, 3, 320, L.stage);\n    const cell = k => '<input class=\"g4-input\" data-s=\"' + k + '\" inputmode=\"numeric\" aria-label=\"' + L.stage + ' ' + k + '\" style=\"width:50px\">';\n    tb.innerHTML = '<table style=\"margin:6px auto;border-collapse:collapse;font-size:17px\"><tr><th style=\"padding:3px 3px;text-align:left;font-size:15px\">' + L.stage + '</th><td style=\"padding:3px 4px\">1</td><td style=\"padding:3px 4px\">2</td><td style=\"padding:3px 4px\">3</td><td style=\"padding:3px 4px\">4</td><td style=\"padding:3px 4px\">5</td><td style=\"padding:3px 4px\">' + big + '</td></tr><tr><th style=\"padding:3px 3px;text-align:left;font-size:15px\">' + L.sticksW + '</th><td style=\"padding:3px 4px\">' + f(1) + '</td><td style=\"padding:3px 4px\">' + f(2) + '</td><td style=\"padding:3px 4px\">' + f(3) + '</td><td>' + cell(4) + '</td><td>' + cell(5) + '</td><td>' + cell(big) + '</td></tr></table><p style=\"text-align:center;font-size:18px;margin:6px 0\">' + L.which(N) + ' <input class=\"g4-input\" data-s=\"N\" inputmode=\"numeric\" aria-label=\"' + L.stage + '\" style=\"width:50px\"></p>';\n    out.className = 'g4-out'; out.innerHTML = L.ask(m);\n  }\n  function check() {\n    const want = { 4: f(4), 5: f(5), [big]: f(big), N: (N - c) / m }; let first = null;\n    Object.keys(want).forEach(k => { const i = tb.querySelector('[data-s=\"' + k + '\"]'), ok = num(i.value) === want[k]; i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first === null) first = k; });\n    out.className = 'g4-out ' + (first === null ? 'good' : 'bad');\n    out.innerHTML = first === null ? L.good(m, c) : first === 'N' ? L.badN(N, c, m) : +first === big ? L.badBig(big, m, c) : L.bad(m);\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"sticks\":{\"__fn\":\"function (kind, k, w, labs) {\\n  let g = '', x0 = 6;\\n  const ln = (x1, y1, x2, y2) => '<line x1=\\\"' + x1 + '\\\" y1=\\\"' + y1 + '\\\" x2=\\\"' + x2 + '\\\" y2=\\\"' + y2 + '\\\" stroke=\\\"#f59e0b\\\" stroke-width=\\\"4\\\" stroke-linecap=\\\"round\\\"/>';\\n  for (let n = 1; n <= k; n++) {\\n    const u = 22, base = 70, wd = kind === 'tri' ? (n + 1) / 2 * u : n * u;\\n    const pad = labs ? Math.max(0, ((labs.length + 2) * 8.6 - wd) / 2) : 0; x0 += pad; // room for the word under a narrow figure\\n    if (kind === 'tri') { // a strip of n triangles, alternately up and down: 2n + 1 sticks\\n      const h = u * 0.87, P = k => k % 2 ? [x0 + u / 2 + (k - 1) / 2 * u, base - h] : [x0 + k / 2 * u, base];\\n      for (let k = 0; k < n + 1; k++) { const a = P(k), b = P(k + 1); g += ln(a[0], a[1], b[0], b[1]); }\\n      for (let k = 0; k < n; k++) { const a = P(k), b = P(k + 2); g += ln(a[0], a[1], b[0], b[1]); }\\n    }\\n    for (let i = 0; i < (kind === 'tri' ? 0 : n); i++) {\\n      const x = x0 + i * u;\\n      if (kind === 'sq') { g += ln(x, base, x + u, base) + ln(x, base - u, x + u, base - u) + ln(x + u, base, x + u, base - u); if (!i) g += ln(x, base, x, base - u); }\\n      else { g += ln(x, base, x + u, base) + ln(x + u, base, x + u, base - u) + ln(x, base - u, x + u / 2, base - u * 1.7) + ln(x + u / 2, base - u * 1.7, x + u, base - u); if (!i) g += ln(x, base, x, base - u); }\\n    }\\n    g += '<text x=\\\"' + (x0 + wd / 2) + '\\\" y=\\\"' + (base + 22) + '\\\" font-size=\\\"15\\\" font-weight=\\\"800\\\" text-anchor=\\\"middle\\\" fill=\\\"currentColor\\\">' + (labs ? labs + ' ' : '') + n + '</text>';\\n    x0 += wd + pad + (labs ? 16 : 26);\\n  }\\n  return '<svg viewBox=\\\"0 0 ' + x0 + ' 100\\\" style=\\\"width:' + (w || Math.min(330, x0 * 1.1)) + 'px;max-width:100%;display:block;margin:8px 0\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\n}\"},\"stage\":\"Stage\",\"sticksW\":\"Sticks\",\"which\":{\"__fn\":\"N => 'Which stage uses ' + N + ' sticks?'\"},\"ask\":{\"__fn\":\"m => 'Look at stages 1 to 3. How many sticks are added each time? Fill in the table.'\"},\"good\":{\"__fn\":\"(m, c) => 'Correct! Each stage adds ' + m + ' sticks: sticks = stage number × ' + m + ', plus ' + c + '.'\"},\"bad\":{\"__fn\":\"m => 'Check stages 4 and 5: add the same number of sticks each time.'\"},\"badBig\":{\"__fn\":\"(n, m, c) => 'Do not count all the way to stage ' + n + '. Use the rule: stage number × ' + m + ', plus ' + c + '.'\"},\"badN\":{\"__fn\":\"(N, c, m) => 'Work backwards: ' + N + ' − ' + c + ', then ÷ ' + m + '.'\"}}), document.getElementById('g5-s1403')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Write the pattern in a table. The difference between the numbers tells you what to multiply by.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "How many matchsticks are in stage 4?<svg viewBox=\"0 0 240.39999999999998 100\" style=\"width:280px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><line x1=\"25.099999999999998\" y1=\"70\" x2=\"47.099999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"25.099999999999998\" y1=\"48\" x2=\"47.099999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"47.099999999999994\" y1=\"70\" x2=\"47.099999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"25.099999999999998\" y1=\"70\" x2=\"25.099999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"36.099999999999994\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stage 1</text><line x1=\"90.29999999999998\" y1=\"70\" x2=\"112.29999999999998\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"90.29999999999998\" y1=\"48\" x2=\"112.29999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"112.29999999999998\" y1=\"70\" x2=\"112.29999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"90.29999999999998\" y1=\"70\" x2=\"90.29999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"112.29999999999998\" y1=\"70\" x2=\"134.29999999999998\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"112.29999999999998\" y1=\"48\" x2=\"134.29999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"134.29999999999998\" y1=\"70\" x2=\"134.29999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"112.29999999999998\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stage 2</text><line x1=\"158.39999999999998\" y1=\"70\" x2=\"180.39999999999998\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"158.39999999999998\" y1=\"48\" x2=\"180.39999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"180.39999999999998\" y1=\"70\" x2=\"180.39999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"158.39999999999998\" y1=\"70\" x2=\"158.39999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"180.39999999999998\" y1=\"70\" x2=\"202.39999999999998\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"180.39999999999998\" y1=\"48\" x2=\"202.39999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"202.39999999999998\" y1=\"70\" x2=\"202.39999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"202.39999999999998\" y1=\"70\" x2=\"224.39999999999998\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"202.39999999999998\" y1=\"48\" x2=\"224.39999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"224.39999999999998\" y1=\"70\" x2=\"224.39999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"191.39999999999998\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stage 3</text></svg>",
     "answer": "13",
     "topic": "Geometric patterns"
    },
    {
     "type": "input",
     "text": "In this squares pattern, how many matchsticks are added each time?<svg viewBox=\"0 0 240.39999999999998 100\" style=\"width:280px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><line x1=\"25.099999999999998\" y1=\"70\" x2=\"47.099999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"25.099999999999998\" y1=\"48\" x2=\"47.099999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"47.099999999999994\" y1=\"70\" x2=\"47.099999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"25.099999999999998\" y1=\"70\" x2=\"25.099999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"36.099999999999994\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stage 1</text><line x1=\"90.29999999999998\" y1=\"70\" x2=\"112.29999999999998\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"90.29999999999998\" y1=\"48\" x2=\"112.29999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"112.29999999999998\" y1=\"70\" x2=\"112.29999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"90.29999999999998\" y1=\"70\" x2=\"90.29999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"112.29999999999998\" y1=\"70\" x2=\"134.29999999999998\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"112.29999999999998\" y1=\"48\" x2=\"134.29999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"134.29999999999998\" y1=\"70\" x2=\"134.29999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"112.29999999999998\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stage 2</text><line x1=\"158.39999999999998\" y1=\"70\" x2=\"180.39999999999998\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"158.39999999999998\" y1=\"48\" x2=\"180.39999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"180.39999999999998\" y1=\"70\" x2=\"180.39999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"158.39999999999998\" y1=\"70\" x2=\"158.39999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"180.39999999999998\" y1=\"70\" x2=\"202.39999999999998\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"180.39999999999998\" y1=\"48\" x2=\"202.39999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"202.39999999999998\" y1=\"70\" x2=\"202.39999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"202.39999999999998\" y1=\"70\" x2=\"224.39999999999998\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"202.39999999999998\" y1=\"48\" x2=\"224.39999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"224.39999999999998\" y1=\"70\" x2=\"224.39999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"191.39999999999998\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stage 3</text></svg>",
     "answer": "3",
     "topic": "Geometric patterns"
    },
    {
     "type": "input",
     "text": "How many matchsticks are in stage 10 of the squares pattern (4; 7; 10; …)?",
     "answer": "31",
     "topic": "Geometric patterns"
    },
    {
     "type": "input",
     "text": "How many matchsticks are in stage 5?<svg viewBox=\"0 0 234.59999999999997 100\" style=\"width:240px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><line x1=\"25.099999999999998\" y1=\"70\" x2=\"36.099999999999994\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"36.099999999999994\" y1=\"50.86\" x2=\"47.099999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"25.099999999999998\" y1=\"70\" x2=\"47.099999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"36.099999999999994\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stage 1</text><line x1=\"95.79999999999998\" y1=\"70\" x2=\"106.79999999999998\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"106.79999999999998\" y1=\"50.86\" x2=\"117.79999999999998\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"117.79999999999998\" y1=\"70\" x2=\"128.79999999999998\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"95.79999999999998\" y1=\"70\" x2=\"117.79999999999998\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"106.79999999999998\" y1=\"50.86\" x2=\"128.79999999999998\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"112.29999999999998\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stage 2</text><line x1=\"166.49999999999997\" y1=\"70\" x2=\"177.49999999999997\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"177.49999999999997\" y1=\"50.86\" x2=\"188.49999999999997\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"188.49999999999997\" y1=\"70\" x2=\"199.49999999999997\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"199.49999999999997\" y1=\"50.86\" x2=\"210.49999999999997\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"166.49999999999997\" y1=\"70\" x2=\"188.49999999999997\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"177.49999999999997\" y1=\"50.86\" x2=\"199.49999999999997\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"188.49999999999997\" y1=\"70\" x2=\"210.49999999999997\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"188.49999999999997\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stage 3</text></svg>",
     "answer": "11",
     "topic": "Geometric patterns"
    },
    {
     "type": "mc",
     "text": "Which rule gives the number of matchsticks in the squares pattern (4; 7; 10; …)?",
     "options": [
      "stage number × 3",
      "stage number × 3, plus 1",
      "stage number × 4",
      "stage number + 3"
     ],
     "answer": 1,
     "topic": "Geometric patterns"
    },
    {
     "type": "input",
     "text": "How many matchsticks are in stage 3?<svg viewBox=\"0 0 158.39999999999998 100\" style=\"width:200px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><line x1=\"25.099999999999998\" y1=\"70\" x2=\"47.099999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"47.099999999999994\" y1=\"70\" x2=\"47.099999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"25.099999999999998\" y1=\"48\" x2=\"36.099999999999994\" y2=\"32.6\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"36.099999999999994\" y1=\"32.6\" x2=\"47.099999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"25.099999999999998\" y1=\"70\" x2=\"25.099999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"36.099999999999994\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stage 1</text><line x1=\"90.29999999999998\" y1=\"70\" x2=\"112.29999999999998\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"112.29999999999998\" y1=\"70\" x2=\"112.29999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"90.29999999999998\" y1=\"48\" x2=\"101.29999999999998\" y2=\"32.6\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"101.29999999999998\" y1=\"32.6\" x2=\"112.29999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"90.29999999999998\" y1=\"70\" x2=\"90.29999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"112.29999999999998\" y1=\"70\" x2=\"134.29999999999998\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"134.29999999999998\" y1=\"70\" x2=\"134.29999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"112.29999999999998\" y1=\"48\" x2=\"123.29999999999998\" y2=\"32.6\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"123.29999999999998\" y1=\"32.6\" x2=\"134.29999999999998\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"112.29999999999998\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stage 2</text></svg>",
     "answer": "13",
     "topic": "Geometric patterns"
    },
    {
     "type": "input",
     "text": "Which stage of the squares pattern (4; 7; 10; …) uses 31 matchsticks?",
     "answer": "10",
     "topic": "Geometric patterns"
    },
    {
     "type": "input",
     "text": "Lerato has 50 matchsticks. What is the biggest stage of the triangle pattern (3; 5; 7; …) she can make?",
     "answer": "24",
     "topic": "Geometric patterns"
    }
   ]
  },
  {
   "id": 1404,
   "chapter": 14,
   "name": "Describing rules",
   "fullName": "The same rule in words, a flow diagram and a number sentence",
   "lesson": {
    "heading": "The same rule in words, a flow diagram and a number sentence",
    "sub": "Chapter 14 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/owl.webp\" srcset=\"/assets/stickers/owl@2x.webp 2x\" alt=\"\"><p>The same rule can be written in different ways. All of these mean the same thing:</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Three forms of one rule</div><p>In words: <strong>multiply by 4, then add 2</strong>.<br>As a flow diagram: <span style=\"display:inline-flex;gap:5px;align-items:center;flex-wrap:wrap;font-weight:800;margin:4px 0\">input → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">× 4</span> → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">+ 2</span> → output</span><br>As a number sentence: <strong>□ × 4 + 2 = △</strong> (□ is the input, △ the output).</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Careful with the order</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>(□ + 2) × 4 is a <strong>different</strong> rule: for □ = 1 it gives 12, but □ × 4 + 2 gives 6.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>A rule must work for <strong>every</strong> input–output pair. \"Add 5\" fits 1 → 6, but not 2 → 10, so it cannot be the rule for that table.</span></div></div><div class=\"g4-sim\" id=\"g5-s1404\"><h4>🎮 Which Rule Fits?</h4><p class=\"how\">The rules are written in different ways: in words, as a number sentence or as a flow diagram.</p><div data-k=\"tb\"></div><div data-k=\"opts\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, shuffle } = window.G4;\n  const tb = q(root, 'tb'), opts = q(root, 'opts'), out = q(root, 'out');\n  let right = '', done = false;\n  function fresh() {\n    const a = rnd(2, 6), b = rnd(1, 9), ins = [1, 2, 3, 5].map(x => x + rnd(0, 1) * 0), outs = ins.map(x => a * x + b);\n    // distractors that work for the first pair only (or for none)\n    const cand = [\n      { k: 'w', a, b, ok: true },\n      { k: 's', a, b, ok: true },\n      { k: 'f', a, b, ok: true },\n      { k: 'w', a: 1, b: outs[0] - ins[0], ok: false },\n      { k: 's', a: a + 1, b: Math.max(1, b - 1), ok: false },\n      { k: 'f', a: b > 1 && b !== a ? b : a + 2, b: b > 1 && b !== a ? a : b, ok: false },\n      { k: 'p', a, b, ok: false }\n    ].filter(o => o.ok || !ins.every(x => (o.k === 'p' ? (x + o.b) * o.a : x * o.a + o.b) === a * x + b));\n    const good = cand.filter(o => o.ok)[rnd(0, 2)], bad = shuffle(cand.filter(o => !o.ok)).slice(0, 3);\n    const all = shuffle([good].concat(bad));\n    right = String(all.indexOf(good)); done = false;\n    tb.innerHTML = '<table style=\"margin:6px auto;border-collapse:collapse;font-size:20px\"><tr><th style=\"padding:4px 8px;text-align:left\">' + L.input + '</th>' + ins.map(v => '<td style=\"padding:4px 10px\">' + v + '</td>').join('') + '</tr><tr><th style=\"padding:4px 8px;text-align:left\">' + L.output + '</th>' + outs.map(v => '<td style=\"padding:4px 10px\">' + v + '</td>').join('') + '</tr></table>';\n    opts.innerHTML = all.map((o, i) => '<button class=\"g4-btn ghost\" data-o=\"' + i + '\" style=\"display:block;width:100%;margin:6px 0;font-size:18px;text-align:left\">' + L.form(o.k, o.a, o.b) + '</button>').join('');\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.o === undefined || done) return;\n    const ok = b.dataset.o === right; if (ok) done = true;\n    b.setAttribute('aria-pressed', 'true');\n    out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = ok ? L.good : L.bad;\n  });\n  fresh();\n})(__rev({\"input\":\"Input\",\"output\":\"Output\",\"ask\":\"Which rule works for every pair in the table? Tap it.\",\"good\":\"Correct! It works for every pair, not just the first one.\",\"bad\":\"Not quite. Test that rule on every pair in the table.\",\"form\":{\"__fn\":\"(k, a, b) => k === 'w' ? (a === 1 ? 'Add ' + b + '.' : 'Multiply by ' + a + ', then add ' + b + '.') : k === 's' ? '□ × ' + a + ' + ' + b + ' = △' : k === 'p' ? '(□ + ' + b + ') × ' + a + ' = △' : 'input → × ' + a + ' → + ' + b + ' → output'\"}}), document.getElementById('g5-s1404')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Do what is in brackets first. Without brackets, multiply before you add.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Which number sentence matches \"multiply by 4, then add 2\"?",
     "options": [
      "□ × 4 + 2 = △",
      "(□ + 2) × 4 = △",
      "□ + 4 × 2 = △",
      "□ × 2 + 4 = △"
     ],
     "answer": 0,
     "topic": "Describing rules"
    },
    {
     "type": "mc",
     "text": "Which words match this flow diagram?<span style=\"display:inline-flex;gap:5px;align-items:center;flex-wrap:wrap;font-weight:800;margin:4px 0\">input → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">× 3</span> → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">− 1</span> → output</span>",
     "options": [
      "Subtract 1, then multiply by 3.",
      "Multiply by 1, then subtract 3.",
      "Add 3, then subtract 1.",
      "Multiply by 3, then subtract 1."
     ],
     "answer": 3,
     "topic": "Describing rules"
    },
    {
     "type": "mc",
     "text": "Which rule fits every pair in the table?<table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"padding:3px 8px;text-align:left\">input</th><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">1</td><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">2</td><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">3</td></tr><tr><th style=\"padding:3px 8px;text-align:left\">output</th><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">7</td><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">11</td><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">15</td></tr></table>",
     "options": [
      "× 7",
      "× 5, then + 2",
      "× 4, then + 3",
      "+ 6"
     ],
     "answer": 2,
     "topic": "Describing rules"
    },
    {
     "type": "input",
     "text": "Use □ × 6 − 4 = △. What is △ when □ = 5?",
     "answer": "26",
     "topic": "Describing rules"
    },
    {
     "type": "mc",
     "text": "Is (□ + 3) × 2 the same rule as □ × 2 + 3?",
     "options": [
      "Yes, but only for even numbers.",
      "No: they use different numbers.",
      "No: for □ = 1 they give 8 and 5.",
      "Yes, always."
     ],
     "answer": 2,
     "topic": "Describing rules"
    },
    {
     "type": "input",
     "text": "The rule is \"add 7, then multiply by 3\". What is the output for the input 4?",
     "answer": "33",
     "topic": "Describing rules"
    },
    {
     "type": "mc",
     "text": "\"Each output is 5 more than double the input.\" Which flow diagram shows this?",
     "options": [
      "+ 2 → × 5",
      "× 2 → + 5",
      "+ 5 → × 2",
      "× 5 → + 2"
     ],
     "answer": 1,
     "topic": "Describing rules"
    },
    {
     "type": "mc",
     "text": "Tickets cost R15 each, plus a booking fee of R20 for the whole group. Which number sentence gives the cost △ for □ tickets?",
     "options": [
      "□ × 15 + 20 = △",
      "□ × 20 + 15 = △",
      "(□ + 20) × 15 = △",
      "□ + 15 + 20 = △"
     ],
     "answer": 0,
     "topic": "Describing rules"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 14,
  "chapterName": "Numeric and Geometric Patterns",
  "topics": [
   {
    "name": "Number sequences",
    "questions": [
     {
      "num": "1",
      "text": "Write the next three numbers.",
      "parts": [
       {
        "label": "a)",
        "text": "14; 21; 28; …",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "3; 6; 12; …",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "900; 810; 720; …",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Write the rule of each sequence.",
      "parts": [
       {
        "label": "a)",
        "text": "2; 20; 200; 2 000",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "1 000; 500; 250; 125",
        "marks": 1
       }
      ]
     },
     {
      "num": "3",
      "text": "Make up your own sequence with a constant difference. Write its rule in words.",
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
    "name": "Flow diagrams",
    "questions": [
     {
      "num": "4",
      "text": "The rule is × 5, then + 1. Find the outputs for these inputs.",
      "parts": [
       {
        "label": "a)",
        "text": "2",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "4",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "7",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "10",
        "marks": 1
       }
      ]
     },
     {
      "num": "5",
      "text": "The rule is × 5, then + 1. Which input gives the output 41?",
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
    "name": "Geometric patterns",
    "questions": [
     {
      "num": "6",
      "text": "The squares pattern uses 4; 7; 10; … matchsticks. How many matchsticks are in:",
      "parts": [
       {
        "label": "a)",
        "text": "stage 4?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "stage 5?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "stage 6?",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "stage 10?",
        "marks": 2
       }
      ]
     },
     {
      "num": "7",
      "text": "Describe the rule of the squares pattern in your own words.",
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
      "text": "A row of houses uses 5; 9; 13; … matchsticks. How many matchsticks are in stage 8?",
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
    "name": "Describing rules",
    "questions": [
     {
      "num": "9",
      "text": "The rule is \"multiply by 2, then add 5\".",
      "parts": [
       {
        "label": "a)",
        "text": "Write the rule as a number sentence with □ and △.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "What is the output for input 1?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "What is the output for input 3?",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "What is the output for input 5?",
        "marks": 1
       }
      ]
     },
     {
      "num": "10",
      "text": "Draw the rule \"multiply by 2, then add 5\" as a flow diagram.",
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
  "chapter": 14,
  "chapterName": "Chapter 14 — Numeric and Geometric Patterns",
  "topics": [
   {
    "name": "Number sequences",
    "answers": [
     {
      "num": "Q1a",
      "ans": "35; 42; 49",
      "note": "+ 7"
     },
     {
      "num": "Q1b",
      "ans": "24; 48; 96",
      "note": "× 2"
     },
     {
      "num": "Q1c",
      "ans": "630; 540; 450",
      "note": "− 90"
     },
     {
      "num": "Q2a",
      "ans": "× 10",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "÷ 2",
      "note": ""
     },
     {
      "num": "Q3",
      "ans": "—",
      "note": "the same number is added (or subtracted) each time"
     }
    ]
   },
   {
    "name": "Flow diagrams",
    "answers": [
     {
      "num": "Q4a",
      "ans": "11",
      "note": ""
     },
     {
      "num": "Q4b",
      "ans": "21",
      "note": ""
     },
     {
      "num": "Q4c",
      "ans": "36",
      "note": ""
     },
     {
      "num": "Q4d",
      "ans": "51",
      "note": ""
     },
     {
      "num": "Q5",
      "ans": "8",
      "note": "41 − 1 = 40; 40 ÷ 5 = 8"
     }
    ]
   },
   {
    "name": "Geometric patterns",
    "answers": [
     {
      "num": "Q6a",
      "ans": "13",
      "note": ""
     },
     {
      "num": "Q6b",
      "ans": "16",
      "note": ""
     },
     {
      "num": "Q6c",
      "ans": "19",
      "note": ""
     },
     {
      "num": "Q6d",
      "ans": "31",
      "note": "10 × 3 + 1"
     },
     {
      "num": "Q7",
      "ans": "—",
      "note": "start with 4 and add 3 for every new square (stage number × 3, plus 1)"
     },
     {
      "num": "Q8",
      "ans": "33",
      "note": "8 × 4 + 1"
     }
    ]
   },
   {
    "name": "Describing rules",
    "answers": [
     {
      "num": "Q9a",
      "ans": "□ × 2 + 5 = △",
      "note": ""
     },
     {
      "num": "Q9b",
      "ans": "7",
      "note": ""
     },
     {
      "num": "Q9c",
      "ans": "11",
      "note": ""
     },
     {
      "num": "Q9d",
      "ans": "15",
      "note": ""
     },
     {
      "num": "Q10",
      "ans": "□ → × 2 → + 5 → △",
      "note": "input → × 2 → + 5 → output"
     }
    ]
   }
  ]
 }
});
