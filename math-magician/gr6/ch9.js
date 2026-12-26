// Math Magician — Grade 6, Chapter 9 (Patterns)
// Generated from one bilingual source (scripts/math-gr6/gen_ch9.js); edit both languages there.
MathMagician.registerChapter(9, {
 "topics": [
  {
   "id": 901,
   "chapter": 9,
   "name": "Number sequences",
   "fullName": "Number sequences and their rules",
   "lesson": {
    "heading": "Number sequences and their rules",
    "sub": "Chapter 9 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/snail-shell.webp\" srcset=\"/assets/stickers/snail-shell@2x.webp 2x\" alt=\"\"><p>A bacterium splits into 2, then 4, then 8, then 16. A taxi meter goes up by the same amount every kilometre. Both make a <strong>pattern</strong>, but the rules are different.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Three kinds of sequences</div><p><strong>Constant difference:</strong> add or subtract the same number each time.<br><span class=\"math\">23; 38; 53; 68; …</span> (+ 15)<br><strong>Constant ratio:</strong> multiply or divide by the same number each time.<br><span class=\"math\">5; 15; 45; 135; …</span> (× 3)<br><strong>Neither:</strong> the step changes, but in a regular way.<br><span class=\"math\">4; 6; 9; 13; 18; …</span> (+ 2, + 3, + 4, + 5)</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Find the next two numbers: 7; 10; 15; 22; 31; …</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Find the differences: 10 − 7 = 3; 15 − 10 = 5; 22 − 15 = 7; 31 − 22 = 9</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The differences are 3; 5; 7; 9. They grow by 2 each time.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>The next differences are 11 and 13: 31 + 11 = 42; 42 + 13 = 55</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ What is the 20th number in 6; 13; 20; 27; …?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The rule is + 7.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>From the 1st to the 20th number there are 19 steps.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>6 + 19 × 7 = 6 + 133 = 139</span></div></div><div class=\"g4-sim\" id=\"g6-s901\"><h4>🎮 Fill the Gaps</h4><p class=\"how\">Find the rule and fill in the missing numbers.</p><div class=\"g4-row\" data-k=\"row\" style=\"align-items:center;margin:12px 0\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt, shuffle } = window.G4;\n  const row = q(root, 'row'), out = q(root, 'out');\n  let seq = [], gaps = [], kind = 'add', step = 0;\n  function fresh() {\n    const r = rnd(0, 4);\n    if (r === 0) { kind = 'add'; step = [3, 4, 6, 7, 8, 9, 11, 12, 15, 25, 50, 125][rnd(0, 11)]; const s = rnd(1, 60); seq = [0, 1, 2, 3, 4, 5].map(i => s + i * step); }\n    else if (r === 1) { kind = 'sub'; step = [3, 4, 6, 7, 9, 11, 12, 25, 75][rnd(0, 8)]; const s = step * 6 + rnd(5, 200); seq = [0, 1, 2, 3, 4, 5].map(i => s - i * step); }\n    else if (r === 2) { kind = 'mul'; step = [2, 3, 10][rnd(0, 2)]; const s = step === 10 ? rnd(2, 9) : step === 3 ? rnd(1, 4) : rnd(1, 12); seq = [0, 1, 2, 3, 4, 5].map(i => s * Math.pow(step, i)); }\n    else if (r === 4) { kind = 'grow'; step = rnd(1, 3); const s = rnd(1, 40), f = rnd(1, 6); seq = [0, 1, 2, 3, 4, 5].map(i => s + f * i + step * i * (i - 1) / 2); }\n    else { kind = 'div'; step = [2, 10][rnd(0, 1)]; const e = rnd(1, 9); seq = [5, 4, 3, 2, 1, 0].map(i => e * Math.pow(step, i)); }\n    gaps = kind === 'grow' ? [4, 5] : shuffle([1, 2, 3, 4, 5]).slice(0, 2);\n    row.innerHTML = seq.map((n, i) => gaps.includes(i) ? '<input class=\"g4-input\" data-i=\"' + i + '\" inputmode=\"numeric\" aria-label=\"' + L.box + '\" style=\"width:96px\">' : '<span class=\"g4-big\" style=\"font-size:22px\">' + fmt(n) + '</span>').join('<span aria-hidden=\"true\" style=\"opacity:.45;font-size:22px\">;</span>');\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const bad = gaps.filter(i => { const inp = row.querySelector('[data-i=\"' + i + '\"]'), ok = num(inp.value) === seq[i]; inp.style.borderColor = ok ? '#22c55e' : '#f43f5e'; return !ok; });\n    out.className = 'g4-out ' + (bad.length ? 'bad' : 'good');\n    out.innerHTML = bad.length ? L.bad : L.good(kind, step);\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"box\":\"missing number\",\"ask\":\"Look at the steps between numbers that are next to each other.\",\"bad\":\"Not yet. Test three ideas: is the same number added, is each number multiplied, or does the step grow?\",\"good\":{\"__fn\":\"(k, s) => 'Correct! ' + (k === 'add' ? `Add ${s} each time: a constant difference.` : k === 'sub' ? `Subtract ${s} each time: a constant difference.` : k === 'mul' ? `Multiply by ${s} each time: a constant ratio.` : k === 'div' ? `Divide by ${s} each time: a constant ratio.` : `The difference grows by ${s} each time. This sequence has no constant difference and no constant ratio.`)\"}}), document.getElementById('g6-s901')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Test your rule on at least three steps. 2; 4; … can go on as 6 (+ 2) or as 8 (× 2).</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "What is the next number? 36; 45; 54; 63; …",
     "answer": "72",
     "topic": "Number sequences"
    },
    {
     "type": "mc",
     "text": "What is the rule? 5; 20; 80; 320; …",
     "options": [
      "× 4",
      "+ 60",
      "× 5",
      "+ 15"
     ],
     "answer": 0,
     "topic": "Number sequences"
    },
    {
     "type": "input",
     "text": "What is the next number? 1 000; 925; 850; 775; …",
     "answer": "700",
     "topic": "Number sequences"
    },
    {
     "type": "input",
     "text": "What is the next number? 3; 5; 8; 12; 17; …",
     "answer": "23",
     "topic": "Number sequences"
    },
    {
     "type": "input",
     "text": "What is the next number? 4 800; 2 400; 1 200; …",
     "answer": "600",
     "topic": "Number sequences"
    },
    {
     "type": "mc",
     "text": "Which sequence has no constant difference and no constant ratio?",
     "options": [
      "90; 80; 70; 60",
      "5; 9; 13; 17",
      "7; 14; 28; 56",
      "2; 5; 10; 17"
     ],
     "answer": 3,
     "topic": "Number sequences"
    },
    {
     "type": "input",
     "text": "What is the 10th number in 4; 11; 18; 25; …?",
     "answer": "67",
     "topic": "Number sequences"
    },
    {
     "type": "input",
     "text": "Sipho saves R5 in week 1. Each week Sipho saves double the amount of the week before. How much does Sipho have altogether after 6 weeks?",
     "answer": "R315",
     "altAnswers": [
      "315"
     ],
     "topic": "Number sequences"
    }
   ]
  },
  {
   "id": 902,
   "chapter": 9,
   "name": "Flow diagrams",
   "fullName": "Input and output values in flow diagrams",
   "lesson": {
    "heading": "Input and output values in flow diagrams",
    "sub": "Chapter 9 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/car.webp\" srcset=\"/assets/stickers/car@2x.webp 2x\" alt=\"\"><p>A trip costs R20 to start and then R12 for every kilometre. The computer in the taxi uses the same <strong>rule</strong> for every trip. A flow diagram shows such a rule.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Input → rule → output</div><p><svg viewBox=\"0 0 330 114\" style=\"width:330px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"2\" stroke-opacity=\".7\"><line x1=\"46\" y1=\"23\" x2=\"92\" y2=\"57\"/><line x1=\"238\" y1=\"57\" x2=\"284\" y2=\"23\"/><line x1=\"46\" y1=\"57\" x2=\"92\" y2=\"57\"/><line x1=\"238\" y1=\"57\" x2=\"284\" y2=\"57\"/><line x1=\"46\" y1=\"91\" x2=\"92\" y2=\"57\"/><line x1=\"238\" y1=\"57\" x2=\"284\" y2=\"91\"/><line x1=\"154\" y1=\"57\" x2=\"176\" y2=\"57\"/></g><text x=\"40\" y=\"29\" text-anchor=\"end\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">2</text><text x=\"290\" y=\"29\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">44</text><text x=\"40\" y=\"63\" text-anchor=\"end\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">5</text><text x=\"290\" y=\"63\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">80</text><text x=\"40\" y=\"97\" text-anchor=\"end\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">10</text><text x=\"290\" y=\"97\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">140</text><rect x=\"92\" y=\"35\" width=\"62\" height=\"44\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/><text x=\"123\" y=\"64\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">× 12</text><rect x=\"176\" y=\"35\" width=\"62\" height=\"44\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/><text x=\"207\" y=\"64\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">+ 20</text></svg>The number that goes in is the <strong>input</strong>. The number that comes out is the <strong>output</strong>.<br>To find the <strong>input</strong>, work backwards and use the <strong>inverse</strong> (opposite) operations: + becomes −, and × becomes ÷.<br>It also works the other way: − becomes +, and ÷ becomes ×.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ The rule is × 12, then + 20. The output is 116. What is the input?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Go backwards. Undo + 20 first: 116 − 20 = 96</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Then undo × 12: 96 ÷ 12 = 8</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>The input is 8. Check: 8 × 12 + 20 = 116</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Join two rules</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 330 80\" style=\"width:330px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"2\" stroke-opacity=\".7\"><line x1=\"46\" y1=\"23\" x2=\"92\" y2=\"40\"/><line x1=\"238\" y1=\"40\" x2=\"284\" y2=\"23\"/><line x1=\"46\" y1=\"57\" x2=\"92\" y2=\"40\"/><line x1=\"238\" y1=\"40\" x2=\"284\" y2=\"57\"/><line x1=\"154\" y1=\"40\" x2=\"176\" y2=\"40\"/></g><text x=\"40\" y=\"29\" text-anchor=\"end\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">3</text><text x=\"290\" y=\"29\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">150</text><text x=\"40\" y=\"63\" text-anchor=\"end\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">7</text><text x=\"290\" y=\"63\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">350</text><rect x=\"92\" y=\"18\" width=\"62\" height=\"44\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/><text x=\"123\" y=\"47\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">× 10</text><rect x=\"176\" y=\"18\" width=\"62\" height=\"44\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/><text x=\"207\" y=\"47\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">× 5</text></svg></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>× 10 and then × 5 is the same as × 50, because 10 × 5 = 50.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Check: 3 × 50 = 150; 7 × 50 = 350</span></div></div><div class=\"g4-sim\" id=\"g6-s902\"><h4>🎮 Flow Machine</h4><p class=\"how\">Put each input through the rule. For the missing input, work backwards.</p><div data-k=\"flow\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const fl = q(root, 'flow'), out = q(root, 'out');\n  let a = 2, b = 1, ins = [], outs = [], blankOut = [], blankIn = 0;\n  const f = x => x * a + b;\n  function fresh() {\n    a = rnd(3, 15); b = rnd(5, 40) * (Math.random() < 0.25 ? -1 : 1); if (b < 0 && a < 4) b = -b;\n    const pool = []; while (pool.length < 4) { const v = rnd(1, 15); if (!pool.includes(v) && f(v) > 0) pool.push(v); }\n    ins = pool; outs = ins.map(f); blankOut = [0, rnd(1, 2)]; blankIn = 3;\n    const cell = (v, k, i) => '<td style=\"padding:3px 2px;text-align:center\">' + ((k === 'o' && blankOut.includes(i)) || (k === 'i' && i === blankIn) ? '<input class=\"g4-input\" data-' + k + '=\"' + i + '\" inputmode=\"numeric\" aria-label=\"' + (k === 'o' ? L.output : L.input) + '\" style=\"width:54px;padding:8px 3px;text-align:center\">' : '<strong style=\"font-size:20px\">' + v + '</strong>') + '</td>';\n    fl.innerHTML = '<div style=\"display:flex;justify-content:center;gap:6px;align-items:center;margin:6px 0;font-size:20px;font-weight:800;flex-wrap:wrap\"><span>' + L.input + '</span><span>→</span><span style=\"border:2px solid #fbbf24;border-radius:10px;padding:4px 10px\">× ' + a + '</span><span>→</span><span style=\"border:2px solid #fbbf24;border-radius:10px;padding:4px 10px\">' + (b >= 0 ? '+ ' + b : '− ' + (-b)) + '</span><span>→</span><span>' + L.output + '</span></div>' +\n      '<table style=\"margin:4px auto;border-collapse:collapse\"><tr><th style=\"padding:3px 4px;text-align:left\">' + L.input + '</th>' + ins.map((v, i) => cell(v, 'i', i)).join('') + '</tr><tr><th style=\"padding:3px 4px;text-align:left\">' + L.output + '</th>' + outs.map((v, i) => i === blankIn ? '<td style=\"padding:3px 2px;text-align:center\"><strong style=\"font-size:20px\">' + v + '</strong></td>' : cell(v, 'o', i)).join('') + '</tr></table>';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    let wrongOut = false, wrongIn = false;\n    blankOut.forEach(i => { const inp = fl.querySelector('[data-o=\"' + i + '\"]'), ok = num(inp.value) === outs[i]; inp.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok) wrongOut = true; });\n    const ii = fl.querySelector('[data-i=\"' + blankIn + '\"]'), okI = num(ii.value) === ins[blankIn]; ii.style.borderColor = okI ? '#22c55e' : '#f43f5e'; wrongIn = !okI;\n    out.className = 'g4-out ' + (wrongOut || wrongIn ? 'bad' : 'good');\n    out.innerHTML = wrongOut ? L.badOut(a, b) : wrongIn ? L.badIn(outs[blankIn], b, a) : L.good;\n  }\n  root.addEventListener('click', e => { const bt = e.target.closest('button'); if (!bt) return; if (bt.dataset.k === 'check') check(); else if (bt.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"input\":\"Input\",\"output\":\"Output\",\"ask\":\"Do the operations in the order of the arrows.\",\"good\":\"Correct! The rule works in both directions.\",\"badOut\":{\"__fn\":\"(a, b) => `Check the outputs: first × ${a}, then ${b < 0 ? '− ' + -b : '+ ' + b}.`\"},\"badIn\":{\"__fn\":\"(o, b, a) => `The outputs are right. For the input, work backwards: ${o} ${b < 0 ? '+ ' + -b : '− ' + b}, then ÷ ${a}.`\"}}), document.getElementById('g6-s902')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>When you go backwards, undo the last operation first. You take your shoes off before your socks!</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "What is the output for the input 6?<svg viewBox=\"0 0 330 46\" style=\"width:330px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"2\" stroke-opacity=\".7\"><line x1=\"46\" y1=\"23\" x2=\"92\" y2=\"23\"/><line x1=\"238\" y1=\"23\" x2=\"284\" y2=\"23\"/><line x1=\"154\" y1=\"23\" x2=\"176\" y2=\"23\"/></g><text x=\"40\" y=\"29\" text-anchor=\"end\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">6</text><text x=\"290\" y=\"29\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">?</text><rect x=\"92\" y=\"1\" width=\"62\" height=\"44\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/><text x=\"123\" y=\"30\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">× 8</text><rect x=\"176\" y=\"1\" width=\"62\" height=\"44\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/><text x=\"207\" y=\"30\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">+ 5</text></svg>",
     "answer": "53",
     "topic": "Flow diagrams"
    },
    {
     "type": "mc",
     "text": "What is the rule?<svg viewBox=\"0 0 246 114\" style=\"width:246px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"2\" stroke-opacity=\".7\"><line x1=\"46\" y1=\"23\" x2=\"92\" y2=\"57\"/><line x1=\"154\" y1=\"57\" x2=\"200\" y2=\"23\"/><line x1=\"46\" y1=\"57\" x2=\"92\" y2=\"57\"/><line x1=\"154\" y1=\"57\" x2=\"200\" y2=\"57\"/><line x1=\"46\" y1=\"91\" x2=\"92\" y2=\"57\"/><line x1=\"154\" y1=\"57\" x2=\"200\" y2=\"91\"/></g><text x=\"40\" y=\"29\" text-anchor=\"end\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">3</text><text x=\"206\" y=\"29\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">30</text><text x=\"40\" y=\"63\" text-anchor=\"end\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">7</text><text x=\"206\" y=\"63\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">70</text><text x=\"40\" y=\"97\" text-anchor=\"end\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">12</text><text x=\"206\" y=\"97\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">120</text><rect x=\"92\" y=\"35\" width=\"62\" height=\"44\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/><text x=\"123\" y=\"64\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">?</text></svg>",
     "options": [
      "+ 63",
      "× 9",
      "× 10",
      "+ 27"
     ],
     "answer": 2,
     "topic": "Flow diagrams"
    },
    {
     "type": "input",
     "text": "What is the output for the input 9?<svg viewBox=\"0 0 330 46\" style=\"width:330px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"2\" stroke-opacity=\".7\"><line x1=\"46\" y1=\"23\" x2=\"92\" y2=\"23\"/><line x1=\"238\" y1=\"23\" x2=\"284\" y2=\"23\"/><line x1=\"154\" y1=\"23\" x2=\"176\" y2=\"23\"/></g><text x=\"40\" y=\"29\" text-anchor=\"end\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">9</text><text x=\"290\" y=\"29\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">?</text><rect x=\"92\" y=\"1\" width=\"62\" height=\"44\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/><text x=\"123\" y=\"30\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">× 12</text><rect x=\"176\" y=\"1\" width=\"62\" height=\"44\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/><text x=\"207\" y=\"30\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">− 7</text></svg>",
     "answer": "101",
     "topic": "Flow diagrams"
    },
    {
     "type": "input",
     "text": "What is the input?<svg viewBox=\"0 0 330 46\" style=\"width:330px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"2\" stroke-opacity=\".7\"><line x1=\"46\" y1=\"23\" x2=\"92\" y2=\"23\"/><line x1=\"238\" y1=\"23\" x2=\"284\" y2=\"23\"/><line x1=\"154\" y1=\"23\" x2=\"176\" y2=\"23\"/></g><text x=\"40\" y=\"29\" text-anchor=\"end\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">?</text><text x=\"290\" y=\"29\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">58</text><rect x=\"92\" y=\"1\" width=\"62\" height=\"44\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/><text x=\"123\" y=\"30\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">× 6</text><rect x=\"176\" y=\"1\" width=\"62\" height=\"44\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/><text x=\"207\" y=\"30\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">+ 4</text></svg>",
     "answer": "9",
     "topic": "Flow diagrams"
    },
    {
     "type": "mc",
     "text": "Which one rule does the same as × 4 and then × 25?",
     "options": [
      "× 425",
      "× 100",
      "× 29",
      "+ 100"
     ],
     "answer": 1,
     "topic": "Flow diagrams"
    },
    {
     "type": "input",
     "text": "What is the input?<svg viewBox=\"0 0 330 46\" style=\"width:330px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"2\" stroke-opacity=\".7\"><line x1=\"46\" y1=\"23\" x2=\"92\" y2=\"23\"/><line x1=\"238\" y1=\"23\" x2=\"284\" y2=\"23\"/><line x1=\"154\" y1=\"23\" x2=\"176\" y2=\"23\"/></g><text x=\"40\" y=\"29\" text-anchor=\"end\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">?</text><text x=\"290\" y=\"29\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">17</text><rect x=\"92\" y=\"1\" width=\"62\" height=\"44\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/><text x=\"123\" y=\"30\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">÷ 4</text><rect x=\"176\" y=\"1\" width=\"62\" height=\"44\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/><text x=\"207\" y=\"30\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">+ 5</text></svg>",
     "answer": "48",
     "topic": "Flow diagrams"
    },
    {
     "type": "mc",
     "text": "Rule A is × 4, then + 8. Rule B is + 2, then × 4. Try the inputs 1; 5 and 10. What do you find?",
     "options": [
      "Rule B always gives more.",
      "The outputs are always the same.",
      "The outputs are the same only for 5.",
      "Rule A always gives more."
     ],
     "answer": 1,
     "topic": "Flow diagrams"
    },
    {
     "type": "input",
     "text": "A taxi trip costs R35 to start and then R12 for each kilometre. Lindiwe pays R227. How many kilometres long is the trip?",
     "answer": "16",
     "altAnswers": [
      "16 km"
     ],
     "topic": "Flow diagrams"
    }
   ]
  },
  {
   "id": 903,
   "chapter": 9,
   "name": "Finding the rule",
   "fullName": "Finding and using the rule of a table",
   "lesson": {
    "heading": "Finding and using the rule of a table",
    "sub": "Chapter 9 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/radio.webp\" srcset=\"/assets/stickers/radio@2x.webp 2x\" alt=\"\"><p>You see only the numbers that go in and come out of a machine. Can you discover the <strong>secret rule</strong> inside?</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Two clues</div><p><table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Input</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">1</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">2</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">3</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">4</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Output</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">7</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">11</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">15</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">19</td></tr></table><strong>Clue 1:</strong> when the input goes up by 1, the output goes up by 4. So the rule starts with <span class=\"math\">× 4</span>.<br><strong>Clue 2:</strong> <span class=\"math\">1 × 4 = 4</span>, but the output is 7. So you must still add 3.<br>The rule is <span class=\"math\">× 4, then + 3</span>. Test it: <span class=\"math\">4 × 4 + 3 = 19</span>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Find the output for 50</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Input</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">1</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">2</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">3</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">50</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Output</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">4</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">10</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">16</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">?</td></tr></table></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The outputs go up by 6, so start with × 6.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>1 × 6 = 6, but the output is 4, so subtract 2. The rule is × 6, then − 2.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>50 × 6 − 2 = 298. We did not have to fill in all the inputs from 4 to 49!</span></div></div><div class=\"g4-sim\" id=\"g6-s903\"><h4>🎮 Rule Detective</h4><p class=\"how\">Find the secret rule. Tap + to change it to −. Check puts all the inputs through your rule.</p><div data-k=\"tb\"></div><div class=\"g4-row\" style=\"align-items:center;font-size:24px;font-weight:800\"><span>×</span><input class=\"g4-input\" data-k=\"a\" inputmode=\"numeric\" aria-label=\"multiply by\" style=\"width:64px\"><button class=\"g4-btn ghost\" data-k=\"op\" aria-label=\"plus or minus\" style=\"min-width:48px;font-size:24px\">+</button><input class=\"g4-input\" data-k=\"b\" inputmode=\"numeric\" aria-label=\"add or subtract\" style=\"width:64px\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const tb = q(root, 'tb'), ia = q(root, 'a'), ib = q(root, 'b'), op = q(root, 'op'), out = q(root, 'out');\n  let a = 2, b = 1, s = 1; const X = [1, 2, 3, 4, 10], f = x => a * x + b;\n  function table(mine) {\n    const td = (t, c) => '<td style=\"padding:4px 7px;text-align:center;border:1px solid rgba(148,163,184,.5)' + (c ? ';color:' + c : '') + '\">' + t + '</td>', th = t => '<th style=\"padding:4px 6px;text-align:left;border:1px solid rgba(148,163,184,.5);font-size:15px\">' + t + '</th>';\n    tb.innerHTML = '<table style=\"margin:8px auto;border-collapse:collapse;font-size:19px;font-weight:800\"><tr>' + th(L.input) + X.map(x => td(x)).join('') + '</tr><tr>' + th(L.output) + X.map(x => td(f(x))).join('') + '</tr>' + (mine ? '<tr>' + th(L.yours) + X.map(x => { const v = mine(x); return td(v, v === f(x) ? '#22c55e' : '#f43f5e'); }).join('') + '</tr>' : '') + '</table>';\n  }\n  function fresh() {\n    const o = a; do a = rnd(2, 12); while (a === o); b = rnd(1, 15); if (rnd(0, 2) === 0) b = -rnd(1, a - 1);\n    s = 1; op.textContent = '+'; ia.value = ib.value = ''; ia.style.borderColor = ib.style.borderColor = ''; table(); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const p = num(ia.value), r = num(ib.value); if (p === null || r === null) { out.className = 'g4-out bad'; out.innerHTML = L.both; return; }\n    const okA = p === a, okB = r * s === b; ia.style.borderColor = okA ? '#22c55e' : '#f43f5e'; ib.style.borderColor = okB ? '#22c55e' : '#f43f5e'; table(x => p * x + r * s);\n    out.className = 'g4-out ' + (okA && okB ? 'good' : 'bad'); out.innerHTML = okA && okB ? L.good(a, (b < 0 ? '− ' : '+ ') + Math.abs(b)) : !okA ? L.badA(f(1), f(2), f(3)) : L.badB(a, f(1));\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'op') { s = -s; op.textContent = s > 0 ? '+' : '−'; } else if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"input\":\"Input\",\"output\":\"Output\",\"yours\":\"Your rule\",\"ask\":\"How much do the outputs go up from input 1 to 2 to 3?\",\"both\":\"Fill in both numbers of the rule.\",\"good\":{\"__fn\":\"(a, b) => `Correct! The rule is × ${a}, then ${b}. It works for every input.`\"},\"badA\":{\"__fn\":\"(x, y, z) => `Look at the outputs ${x}; ${y}; ${z}. The step between them is the number you multiply by.`\"},\"badB\":{\"__fn\":\"(a, o) => `× ${a} is right. Now use input 1: 1 × ${a} = ${a}, but the output is ${o}. What must you still do?`\"}}), document.getElementById('g6-s903')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>A rule is only right if it works for every column. Test it on at least two columns.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Use the table. What is the output for the input 9?<table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Input</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">1</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">2</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">3</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">4</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">9</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Output</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">5</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">10</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">15</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">20</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">?</td></tr></table>",
     "answer": "45",
     "topic": "Finding the rule"
    },
    {
     "type": "mc",
     "text": "What is the rule?<table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Input</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">1</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">2</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">3</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">4</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Output</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">5</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">8</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">11</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">14</td></tr></table>",
     "options": [
      "× 3, then + 2",
      "× 5",
      "× 2, then + 3",
      "+ 4"
     ],
     "answer": 0,
     "topic": "Finding the rule"
    },
    {
     "type": "input",
     "text": "What is the output for the input 10?<table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Input</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">1</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">2</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">3</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">10</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Output</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">8</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">12</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">16</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">?</td></tr></table>",
     "answer": "44",
     "topic": "Finding the rule"
    },
    {
     "type": "input",
     "text": "What is the output for the input 20?<table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Input</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">1</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">2</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">3</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">20</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Output</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">5</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">11</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">17</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">?</td></tr></table>",
     "answer": "119",
     "topic": "Finding the rule"
    },
    {
     "type": "input",
     "text": "Which input gives the output 64?<table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Input</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">1</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">2</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">3</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">?</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Output</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">9</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">14</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">19</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">64</td></tr></table>",
     "answer": "12",
     "topic": "Finding the rule"
    },
    {
     "type": "mc",
     "text": "Zinhle says: “The rule is + 6, because 2 + 6 = 8.” Why is Zinhle wrong?<table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Input</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">2</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">3</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">4</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">5</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Output</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">8</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">12</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">16</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">20</td></tr></table>",
     "options": [
      "2 + 6 is not 8.",
      "A rule may never use +.",
      "The table has a mistake.",
      "The rule works only for the first column."
     ],
     "answer": 3,
     "topic": "Finding the rule"
    },
    {
     "type": "input",
     "text": "Tables are pushed together in a row. 1 table has 6 chairs, 2 tables have 10 chairs and 3 tables have 14 chairs. How many tables do you need for 50 people?",
     "answer": "12",
     "topic": "Finding the rule"
    },
    {
     "type": "input",
     "text": "The table shows what a plumber asks. What does the plumber ask for 8 hours?<table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Hours</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">1</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">2</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">3</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Cost</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">R450</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">R700</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">R950</td></tr></table>",
     "answer": "R2 200",
     "altAnswers": [
      "2 200"
     ],
     "topic": "Finding the rule"
    }
   ]
  },
  {
   "id": 904,
   "chapter": 9,
   "name": "Patterns in pictures",
   "fullName": "Geometric patterns and their rules",
   "lesson": {
    "heading": "Geometric patterns and their rules",
    "sub": "Chapter 9 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/sunflower.webp\" srcset=\"/assets/stickers/sunflower@2x.webp 2x\" alt=\"\"><p>Look at how a row of squares grows when we build it with matchsticks. If we understand <strong>how the picture grows</strong>, we can work out stage 100 without drawing it.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 From picture to rule</div><p><svg viewBox=\"0 0 400 108\" style=\"width:100%;max-width:380px;display:block;margin:8px auto\" role=\"img\" aria-label=\"stage 1 – 3\"><line x1=\"40.0\" y1=\"14.1\" x2=\"40.0\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"40.0\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"44.1\" y1=\"10.0\" x2=\"81.9\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"44.1\" y1=\"56.0\" x2=\"81.9\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"86.0\" y1=\"14.1\" x2=\"86.0\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"86.0\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"63.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"63.0\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"121.8\" y1=\"14.1\" x2=\"121.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"121.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"125.9\" y1=\"10.0\" x2=\"163.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"125.9\" y1=\"56.0\" x2=\"163.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"167.8\" y1=\"14.1\" x2=\"167.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"167.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"10.0\" x2=\"209.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"56.0\" x2=\"209.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"213.8\" y1=\"14.1\" x2=\"213.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"213.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"167.8\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"167.8\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"235.8\" y1=\"14.1\" x2=\"235.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"235.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"239.9\" y1=\"10.0\" x2=\"277.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"239.9\" y1=\"56.0\" x2=\"277.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"281.8\" y1=\"14.1\" x2=\"281.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"281.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"10.0\" x2=\"323.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"56.0\" x2=\"323.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"327.8\" y1=\"14.1\" x2=\"327.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"327.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"10.0\" x2=\"369.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"56.0\" x2=\"369.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"373.8\" y1=\"14.1\" x2=\"373.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"373.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"304.8\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"304.8\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg><table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Stage</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">1</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">2</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">3</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">4</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Sticks</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">4</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">7</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">10</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">13</td></tr></table>Each new square needs only <strong>3 more sticks</strong>, because it shares one side with the square before it. There is also 1 stick at the start.<br>The rule is <span class=\"math\">× 3, then + 1</span>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ How many sticks are in stage 25 of this pattern?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 400 209\" style=\"width:100%;max-width:380px;display:block;margin:8px auto\" role=\"img\" aria-label=\"stage 1 – 3\"><line x1=\"63.4\" y1=\"134.9\" x2=\"51.8\" y2=\"155.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"51.8\" cy=\"155.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"47.9\" y1=\"157.2\" x2=\"24.7\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"24.7\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"20.9\" y1=\"155.0\" x2=\"9.3\" y2=\"134.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"9.3\" cy=\"134.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"9.3\" y1=\"130.5\" x2=\"20.9\" y2=\"110.4\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"20.9\" cy=\"110.4\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"24.7\" y1=\"108.1\" x2=\"48.0\" y2=\"108.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"48.0\" cy=\"108.1\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"51.8\" y1=\"110.4\" x2=\"63.4\" y2=\"130.5\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"63.4\" cy=\"130.5\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"36.3\" y=\"181.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"36.3\" y=\"201.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"198.7\" y1=\"110.4\" x2=\"187.1\" y2=\"130.5\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"187.1\" cy=\"130.5\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"184.6\" y1=\"134.9\" x2=\"172.9\" y2=\"155.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"172.9\" cy=\"155.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"169.1\" y1=\"157.2\" x2=\"145.9\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"145.9\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"140.8\" y1=\"157.2\" x2=\"117.5\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"117.5\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"113.7\" y1=\"155.0\" x2=\"102.1\" y2=\"134.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"102.1\" cy=\"134.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"99.6\" y1=\"130.5\" x2=\"87.9\" y2=\"110.4\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"87.9\" cy=\"110.4\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"87.9\" y1=\"105.9\" x2=\"99.6\" y2=\"85.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"99.6\" cy=\"85.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"102.1\" y1=\"81.4\" x2=\"113.7\" y2=\"61.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"113.7\" cy=\"61.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"117.5\" y1=\"59.1\" x2=\"140.8\" y2=\"59.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"140.8\" cy=\"59.1\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"145.9\" y1=\"59.1\" x2=\"169.1\" y2=\"59.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"169.1\" cy=\"59.1\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"172.9\" y1=\"61.3\" x2=\"184.6\" y2=\"81.4\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"184.6\" cy=\"81.4\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"187.1\" y1=\"85.8\" x2=\"198.7\" y2=\"105.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"198.7\" cy=\"105.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"143.3\" y=\"181.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"143.3\" y=\"201.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"390.7\" y1=\"85.8\" x2=\"379.1\" y2=\"105.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"379.1\" cy=\"105.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"376.6\" y1=\"110.4\" x2=\"364.9\" y2=\"130.5\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"364.9\" cy=\"130.5\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"362.4\" y1=\"134.9\" x2=\"350.8\" y2=\"155.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"350.8\" cy=\"155.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"346.9\" y1=\"157.2\" x2=\"323.7\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"318.6\" y1=\"157.2\" x2=\"295.4\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"295.4\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"290.3\" y1=\"157.2\" x2=\"267.1\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"267.1\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"263.2\" y1=\"155.0\" x2=\"251.6\" y2=\"134.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"251.6\" cy=\"134.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"249.1\" y1=\"130.5\" x2=\"237.4\" y2=\"110.4\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"237.4\" cy=\"110.4\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"234.9\" y1=\"105.9\" x2=\"223.3\" y2=\"85.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"223.3\" cy=\"85.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"223.3\" y1=\"81.4\" x2=\"234.9\" y2=\"61.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"234.9\" cy=\"61.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"237.4\" y1=\"56.9\" x2=\"249.1\" y2=\"36.7\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"249.1\" cy=\"36.7\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"251.6\" y1=\"32.3\" x2=\"263.2\" y2=\"12.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"263.2\" cy=\"12.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"267.0\" y1=\"10.0\" x2=\"290.3\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"290.3\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"295.4\" y1=\"10.0\" x2=\"318.6\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"318.6\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"323.7\" y1=\"10.0\" x2=\"346.9\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"346.9\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"350.8\" y1=\"12.2\" x2=\"362.4\" y2=\"32.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"362.4\" cy=\"32.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"364.9\" y1=\"36.7\" x2=\"376.6\" y2=\"56.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"376.6\" cy=\"56.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"379.1\" y1=\"61.3\" x2=\"390.7\" y2=\"81.4\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"390.7\" cy=\"81.4\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"307.0\" y=\"181.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"307.0\" y=\"201.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Stage 1 has 6 sticks, stage 2 has 12 and stage 3 has 18.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>The hexagon has 6 sides. In stage 2 each side is 2 sticks long and in stage 3 it is 3 sticks long. So the rule is × 6.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>25 × 6 = 150 sticks</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Work backwards: which stage?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>In the row of squares the rule is × 3, then + 1. Which stage has 64 sticks?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Undo the last step first: <span class=\"math\">64 − 1 = 63</span> and <span class=\"math\">63 ÷ 3 = 21</span>. It is <strong>stage 21</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>You have 72 sticks. How many squares can you build? <span class=\"math\">72 − 1 = 71</span> and <span class=\"math\">71 ÷ 3 = 23 remainder 2</span>. You can build <strong>23 squares</strong>, and 2 sticks are left.</span></div></div><div class=\"g4-sim\" id=\"g6-s904\"><h4>🎮 Matchstick Builder</h4><p class=\"how\">Find the rule of the pattern and complete the table.</p><div class=\"g4-stage\" data-k=\"pic\"></div><div data-k=\"tb\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const pic = q(root, 'pic'), tb = q(root, 'tb'), out = q(root, 'out');\n  const K = { sq: [3, 1], tri: [2, 1], gsq: [4, 0], hex: [6, 0] };\n  let kind = 'sq', m = 3, c = 1, big = 0, N = 0;\n  const f = n => m * n + c;\n  function fresh() {\n    kind = ['sq', 'tri', 'gsq', 'hex'][rnd(0, 3)]; [m, c] = K[kind]; big = [10, 20, 50, 100][rnd(0, 3)]; N = f(rnd(12, 30));\n    pic.innerHTML = L.sticks(kind, 3, 400, L.stage);\n    const cell = k => '<input class=\"g4-input\" data-s=\"' + k + '\" inputmode=\"numeric\" aria-label=\"' + L.stage + ' ' + k + '\" style=\"width:52px;padding:8px 3px;text-align:center\">';\n    tb.innerHTML = '<table style=\"margin:6px auto;border-collapse:collapse;font-size:17px\"><tr><th style=\"padding:3px 3px;text-align:left;font-size:15px\">' + L.stage + '</th><td style=\"padding:3px 4px;text-align:center\">1</td><td style=\"padding:3px 4px;text-align:center\">2</td><td style=\"padding:3px 4px;text-align:center\">3</td><td style=\"padding:3px 4px;text-align:center\">4</td><td style=\"padding:3px 4px;text-align:center\">5</td><td style=\"padding:3px 4px;text-align:center\">' + big + '</td></tr><tr><th style=\"padding:3px 3px;text-align:left;font-size:15px\">' + L.sticksW + '</th><td style=\"padding:3px 4px;text-align:center\">' + f(1) + '</td><td style=\"padding:3px 4px;text-align:center\">' + f(2) + '</td><td style=\"padding:3px 4px;text-align:center\">' + f(3) + '</td><td>' + cell(4) + '</td><td>' + cell(5) + '</td><td>' + cell(big) + '</td></tr></table><p style=\"text-align:center;font-size:18px;margin:6px 0\">' + L.which(N) + ' <input class=\"g4-input\" data-s=\"N\" inputmode=\"numeric\" aria-label=\"' + L.stage + '\" style=\"width:52px;padding:8px 3px;text-align:center\"></p>';\n    out.className = 'g4-out'; out.innerHTML = L.ask(m);\n  }\n  function check() {\n    const want = { 4: f(4), 5: f(5), [big]: f(big), N: (N - c) / m }; let first = null;\n    Object.keys(want).forEach(k => { const i = tb.querySelector('[data-s=\"' + k + '\"]'), ok = num(i.value) === want[k]; i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first === null) first = k; });\n    out.className = 'g4-out ' + (first === null ? 'good' : 'bad');\n    out.innerHTML = first === null ? L.good(m, c) : first === 'N' ? L.badN(N, c, m) : +first === big ? L.badBig(big, m, c) : L.bad(m);\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"sticks\":{\"__fn\":\"function (kind, k, w, lab) {\\n  const h = Math.sqrt(3) / 2, stage = n => {\\n    const s = []; let W = n, H = 1;\\n    if (kind === 'sq') for (let i = 0; i <= n; i++) { s.push([i, 0, i, 1]); if (i < n) s.push([i, 0, i + 1, 0], [i, 1, i + 1, 1]); }\\n    else if (kind === 'tri') { W = (n + 1) / 2; H = h; const P = j => [j / 2, j % 2 ? 0 : h]; for (let j = 0; j <= n; j++) { s.push([...P(j), ...P(j + 1)]); if (j < n) s.push([...P(j), ...P(j + 2)]); } }\\n    else {\\n      const C = kind === 'gsq' ? [[0, 0], [n, 0], [n, n], [0, n]] : [0, 1, 2, 3, 4, 5].map(i => [n + n * Math.cos(i * Math.PI / 3), n * h + n * Math.sin(i * Math.PI / 3)]); W = kind === 'gsq' ? n : 2 * n; H = kind === 'gsq' ? n : 2 * n * h;\\n      C.forEach((a, i) => { const b = C[(i + 1) % C.length]; for (let j = 0; j < n; j++) s.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n, a[0] + (b[0] - a[0]) * (j + 1) / n, a[1] + (b[1] - a[1]) * (j + 1) / n]); });\\n    }\\n    return { s, W, H };\\n  };\\n  const S = []; for (let n = 1; n <= k; n++) S.push(stage(n));\\n  const minW = kind === 'hex' ? 2 : 1.6, tot = S.reduce((t, a) => t + Math.max(a.W, minW), 0), u = Math.min(46, (400 - 16 - 22 * (k - 1)) / tot), H = Math.max(...S.map(a => a.H)) * u;\\n  let x = (400 - tot * u - 22 * (k - 1)) / 2, g = '';\\n  S.forEach((a, i) => {\\n    const cw = Math.max(a.W, minW) * u, ox = x + (cw - a.W * u) / 2, oy = 10 + H - a.H * u;\\n    a.s.forEach(([x1, y1, x2, y2]) => { const p = 0.09, X = t => (ox + (x1 + (x2 - x1) * t) * u).toFixed(1), Y = t => (oy + (y1 + (y2 - y1) * t) * u).toFixed(1); g += '<line x1=\\\"' + X(p) + '\\\" y1=\\\"' + Y(p) + '\\\" x2=\\\"' + X(1 - p) + '\\\" y2=\\\"' + Y(1 - p) + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"4\\\" stroke-linecap=\\\"round\\\"/><circle cx=\\\"' + X(1 - p) + '\\\" cy=\\\"' + Y(1 - p) + '\\\" r=\\\"3.6\\\" fill=\\\"#ef4444\\\"/>'; });\\nconst tx = (y, t, b) => '<text x=\\\"' + (x + cw / 2).toFixed(1) + '\\\" y=\\\"' + (H + y).toFixed(1) + '\\\" text-anchor=\\\"middle\\\" font-size=\\\"17\\\" font-weight=\\\"' + b + '\\\" fill=\\\"currentColor\\\">' + t + '</text>'; g += tx(34, lab, 500) + tx(54, i + 1, 800);\\n    x += cw + 22;\\n  });\\n  return '<svg viewBox=\\\"0 0 400 ' + (H + 62).toFixed(0) + '\\\" style=\\\"width:100%;max-width:' + w + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-label=\\\"' + lab + ' 1 – ' + k + '\\\">' + g + '</svg>';\\n}\"},\"stage\":\"stage\",\"sticksW\":\"sticks\",\"which\":{\"__fn\":\"N => `Which stage has ${N} sticks?`\"},\"ask\":{\"__fn\":\"() => 'How many sticks are added from one stage to the next?'\"},\"good\":{\"__fn\":\"(m, c) => `Correct! The rule is × ${m}${c ? ', then + ' + c : ''}.`\"},\"bad\":{\"__fn\":\"m => `Each stage has ${m} sticks more than the one before it.`\"},\"badBig\":{\"__fn\":\"(b, m, c) => `Do not count one by one. Use the rule: ${b} × ${m}${c ? ' + ' + c : ''}.`\"},\"badN\":{\"__fn\":\"(N, c, m) => `Work backwards: ${c ? `${N} − ${c}, then ÷ ${m}` : `${N} ÷ ${m}`}.`\"}}), document.getElementById('g6-s904')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Look at the picture first and then at the numbers. Ask: what stays the same, and what gets added?</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Stage 4 has 13 sticks. How many sticks are in stage 6?<svg viewBox=\"0 0 400 108\" style=\"width:100%;max-width:380px;display:block;margin:8px auto\" role=\"img\" aria-label=\"stage 1 – 3\"><line x1=\"40.0\" y1=\"14.1\" x2=\"40.0\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"40.0\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"44.1\" y1=\"10.0\" x2=\"81.9\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"44.1\" y1=\"56.0\" x2=\"81.9\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"86.0\" y1=\"14.1\" x2=\"86.0\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"86.0\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"63.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"63.0\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"121.8\" y1=\"14.1\" x2=\"121.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"121.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"125.9\" y1=\"10.0\" x2=\"163.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"125.9\" y1=\"56.0\" x2=\"163.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"167.8\" y1=\"14.1\" x2=\"167.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"167.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"10.0\" x2=\"209.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"56.0\" x2=\"209.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"213.8\" y1=\"14.1\" x2=\"213.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"213.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"167.8\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"167.8\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"235.8\" y1=\"14.1\" x2=\"235.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"235.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"239.9\" y1=\"10.0\" x2=\"277.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"239.9\" y1=\"56.0\" x2=\"277.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"281.8\" y1=\"14.1\" x2=\"281.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"281.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"10.0\" x2=\"323.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"56.0\" x2=\"323.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"327.8\" y1=\"14.1\" x2=\"327.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"327.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"10.0\" x2=\"369.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"56.0\" x2=\"369.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"373.8\" y1=\"14.1\" x2=\"373.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"373.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"304.8\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"304.8\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>",
     "answer": "19",
     "topic": "Patterns in pictures"
    },
    {
     "type": "input",
     "text": "How many sticks are added from one stage to the next?<svg viewBox=\"0 0 400 102\" style=\"width:100%;max-width:380px;display:block;margin:8px auto\" role=\"img\" aria-label=\"stage 1 – 3\"><line x1=\"74.3\" y1=\"46.3\" x2=\"93.1\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"93.1\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"76.3\" y1=\"49.8\" x2=\"114.1\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"114.1\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"97.3\" y1=\"13.6\" x2=\"116.1\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"116.1\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"95.2\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"95.2\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"158.4\" y1=\"46.3\" x2=\"177.2\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"177.2\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"160.4\" y1=\"49.8\" x2=\"198.2\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"198.2\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"181.4\" y1=\"13.6\" x2=\"200.2\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"200.2\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"183.4\" y1=\"10.0\" x2=\"221.2\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"221.2\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"204.4\" y1=\"46.3\" x2=\"223.2\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"223.2\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"190.8\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"190.8\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"251.7\" y1=\"46.3\" x2=\"270.5\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"270.5\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"253.7\" y1=\"49.8\" x2=\"291.5\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"291.5\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"274.7\" y1=\"13.6\" x2=\"293.5\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"293.5\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"276.7\" y1=\"10.0\" x2=\"314.5\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"314.5\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"297.7\" y1=\"46.3\" x2=\"316.5\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"316.5\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"299.7\" y1=\"49.8\" x2=\"337.5\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"337.5\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"320.7\" y1=\"13.6\" x2=\"339.5\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"339.5\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"295.6\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"295.6\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>",
     "answer": "2",
     "topic": "Patterns in pictures"
    },
    {
     "type": "input",
     "text": "How many sticks are in stage 10?<svg viewBox=\"0 0 400 108\" style=\"width:100%;max-width:380px;display:block;margin:8px auto\" role=\"img\" aria-label=\"stage 1 – 3\"><line x1=\"40.0\" y1=\"14.1\" x2=\"40.0\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"40.0\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"44.1\" y1=\"10.0\" x2=\"81.9\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"44.1\" y1=\"56.0\" x2=\"81.9\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"86.0\" y1=\"14.1\" x2=\"86.0\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"86.0\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"63.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"63.0\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"121.8\" y1=\"14.1\" x2=\"121.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"121.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"125.9\" y1=\"10.0\" x2=\"163.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"125.9\" y1=\"56.0\" x2=\"163.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"167.8\" y1=\"14.1\" x2=\"167.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"167.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"10.0\" x2=\"209.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"56.0\" x2=\"209.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"213.8\" y1=\"14.1\" x2=\"213.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"213.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"167.8\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"167.8\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"235.8\" y1=\"14.1\" x2=\"235.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"235.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"239.9\" y1=\"10.0\" x2=\"277.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"239.9\" y1=\"56.0\" x2=\"277.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"281.8\" y1=\"14.1\" x2=\"281.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"281.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"10.0\" x2=\"323.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"56.0\" x2=\"323.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"327.8\" y1=\"14.1\" x2=\"327.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"327.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"10.0\" x2=\"369.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"56.0\" x2=\"369.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"373.8\" y1=\"14.1\" x2=\"373.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"373.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"304.8\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"304.8\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>",
     "answer": "31",
     "topic": "Patterns in pictures"
    },
    {
     "type": "mc",
     "text": "What is the rule for the number of sticks?<svg viewBox=\"0 0 400 200\" style=\"width:100%;max-width:380px;display:block;margin:8px auto\" role=\"img\" aria-label=\"stage 1 – 3\"><line x1=\"44.1\" y1=\"102.0\" x2=\"81.9\" y2=\"102.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"102.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"86.0\" y1=\"106.1\" x2=\"86.0\" y2=\"143.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"86.0\" cy=\"143.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"81.9\" y1=\"148.0\" x2=\"44.1\" y2=\"148.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"44.1\" cy=\"148.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"40.0\" y1=\"143.9\" x2=\"40.0\" y2=\"106.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"40.0\" cy=\"106.1\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"63.0\" y=\"172.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"63.0\" y=\"192.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"125.9\" y1=\"56.0\" x2=\"163.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"56.0\" x2=\"209.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"213.8\" y1=\"60.1\" x2=\"213.8\" y2=\"97.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"213.8\" cy=\"97.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"213.8\" y1=\"106.1\" x2=\"213.8\" y2=\"143.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"213.8\" cy=\"143.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"209.7\" y1=\"148.0\" x2=\"171.9\" y2=\"148.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"171.9\" cy=\"148.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"163.7\" y1=\"148.0\" x2=\"125.9\" y2=\"148.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"125.9\" cy=\"148.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"121.8\" y1=\"143.9\" x2=\"121.8\" y2=\"106.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"121.8\" cy=\"106.1\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"121.8\" y1=\"97.9\" x2=\"121.8\" y2=\"60.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"121.8\" cy=\"60.1\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"167.8\" y=\"172.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"167.8\" y=\"192.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"239.9\" y1=\"10.0\" x2=\"277.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"10.0\" x2=\"323.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"10.0\" x2=\"369.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"373.8\" y1=\"14.1\" x2=\"373.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"373.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"373.8\" y1=\"60.1\" x2=\"373.8\" y2=\"97.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"373.8\" cy=\"97.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"373.8\" y1=\"106.1\" x2=\"373.8\" y2=\"143.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"373.8\" cy=\"143.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"369.7\" y1=\"148.0\" x2=\"331.9\" y2=\"148.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"331.9\" cy=\"148.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"323.7\" y1=\"148.0\" x2=\"285.9\" y2=\"148.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"285.9\" cy=\"148.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"277.7\" y1=\"148.0\" x2=\"239.9\" y2=\"148.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"239.9\" cy=\"148.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"235.8\" y1=\"143.9\" x2=\"235.8\" y2=\"106.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"235.8\" cy=\"106.1\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"235.8\" y1=\"97.9\" x2=\"235.8\" y2=\"60.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"235.8\" cy=\"60.1\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"235.8\" y1=\"51.9\" x2=\"235.8\" y2=\"14.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"235.8\" cy=\"14.1\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"304.8\" y=\"172.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"304.8\" y=\"192.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>",
     "options": [
      "× 3, then + 1",
      "× 2, then + 2",
      "× 4",
      "+ 4"
     ],
     "answer": 2,
     "topic": "Patterns in pictures"
    },
    {
     "type": "input",
     "text": "How many sticks are in stage 12?<svg viewBox=\"0 0 400 209\" style=\"width:100%;max-width:380px;display:block;margin:8px auto\" role=\"img\" aria-label=\"stage 1 – 3\"><line x1=\"63.4\" y1=\"134.9\" x2=\"51.8\" y2=\"155.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"51.8\" cy=\"155.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"47.9\" y1=\"157.2\" x2=\"24.7\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"24.7\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"20.9\" y1=\"155.0\" x2=\"9.3\" y2=\"134.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"9.3\" cy=\"134.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"9.3\" y1=\"130.5\" x2=\"20.9\" y2=\"110.4\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"20.9\" cy=\"110.4\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"24.7\" y1=\"108.1\" x2=\"48.0\" y2=\"108.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"48.0\" cy=\"108.1\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"51.8\" y1=\"110.4\" x2=\"63.4\" y2=\"130.5\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"63.4\" cy=\"130.5\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"36.3\" y=\"181.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"36.3\" y=\"201.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"198.7\" y1=\"110.4\" x2=\"187.1\" y2=\"130.5\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"187.1\" cy=\"130.5\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"184.6\" y1=\"134.9\" x2=\"172.9\" y2=\"155.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"172.9\" cy=\"155.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"169.1\" y1=\"157.2\" x2=\"145.9\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"145.9\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"140.8\" y1=\"157.2\" x2=\"117.5\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"117.5\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"113.7\" y1=\"155.0\" x2=\"102.1\" y2=\"134.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"102.1\" cy=\"134.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"99.6\" y1=\"130.5\" x2=\"87.9\" y2=\"110.4\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"87.9\" cy=\"110.4\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"87.9\" y1=\"105.9\" x2=\"99.6\" y2=\"85.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"99.6\" cy=\"85.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"102.1\" y1=\"81.4\" x2=\"113.7\" y2=\"61.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"113.7\" cy=\"61.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"117.5\" y1=\"59.1\" x2=\"140.8\" y2=\"59.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"140.8\" cy=\"59.1\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"145.9\" y1=\"59.1\" x2=\"169.1\" y2=\"59.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"169.1\" cy=\"59.1\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"172.9\" y1=\"61.3\" x2=\"184.6\" y2=\"81.4\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"184.6\" cy=\"81.4\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"187.1\" y1=\"85.8\" x2=\"198.7\" y2=\"105.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"198.7\" cy=\"105.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"143.3\" y=\"181.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"143.3\" y=\"201.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"390.7\" y1=\"85.8\" x2=\"379.1\" y2=\"105.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"379.1\" cy=\"105.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"376.6\" y1=\"110.4\" x2=\"364.9\" y2=\"130.5\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"364.9\" cy=\"130.5\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"362.4\" y1=\"134.9\" x2=\"350.8\" y2=\"155.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"350.8\" cy=\"155.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"346.9\" y1=\"157.2\" x2=\"323.7\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"318.6\" y1=\"157.2\" x2=\"295.4\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"295.4\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"290.3\" y1=\"157.2\" x2=\"267.1\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"267.1\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"263.2\" y1=\"155.0\" x2=\"251.6\" y2=\"134.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"251.6\" cy=\"134.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"249.1\" y1=\"130.5\" x2=\"237.4\" y2=\"110.4\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"237.4\" cy=\"110.4\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"234.9\" y1=\"105.9\" x2=\"223.3\" y2=\"85.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"223.3\" cy=\"85.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"223.3\" y1=\"81.4\" x2=\"234.9\" y2=\"61.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"234.9\" cy=\"61.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"237.4\" y1=\"56.9\" x2=\"249.1\" y2=\"36.7\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"249.1\" cy=\"36.7\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"251.6\" y1=\"32.3\" x2=\"263.2\" y2=\"12.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"263.2\" cy=\"12.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"267.0\" y1=\"10.0\" x2=\"290.3\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"290.3\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"295.4\" y1=\"10.0\" x2=\"318.6\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"318.6\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"323.7\" y1=\"10.0\" x2=\"346.9\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"346.9\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"350.8\" y1=\"12.2\" x2=\"362.4\" y2=\"32.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"362.4\" cy=\"32.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"364.9\" y1=\"36.7\" x2=\"376.6\" y2=\"56.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"376.6\" cy=\"56.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"379.1\" y1=\"61.3\" x2=\"390.7\" y2=\"81.4\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"390.7\" cy=\"81.4\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"307.0\" y=\"181.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"307.0\" y=\"201.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>",
     "answer": "72",
     "topic": "Patterns in pictures"
    },
    {
     "type": "input",
     "text": "Which stage has 41 sticks? Type only the number.<svg viewBox=\"0 0 400 102\" style=\"width:100%;max-width:380px;display:block;margin:8px auto\" role=\"img\" aria-label=\"stage 1 – 3\"><line x1=\"74.3\" y1=\"46.3\" x2=\"93.1\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"93.1\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"76.3\" y1=\"49.8\" x2=\"114.1\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"114.1\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"97.3\" y1=\"13.6\" x2=\"116.1\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"116.1\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"95.2\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"95.2\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"158.4\" y1=\"46.3\" x2=\"177.2\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"177.2\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"160.4\" y1=\"49.8\" x2=\"198.2\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"198.2\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"181.4\" y1=\"13.6\" x2=\"200.2\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"200.2\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"183.4\" y1=\"10.0\" x2=\"221.2\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"221.2\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"204.4\" y1=\"46.3\" x2=\"223.2\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"223.2\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"190.8\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"190.8\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"251.7\" y1=\"46.3\" x2=\"270.5\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"270.5\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"253.7\" y1=\"49.8\" x2=\"291.5\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"291.5\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"274.7\" y1=\"13.6\" x2=\"293.5\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"293.5\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"276.7\" y1=\"10.0\" x2=\"314.5\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"314.5\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"297.7\" y1=\"46.3\" x2=\"316.5\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"316.5\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"299.7\" y1=\"49.8\" x2=\"337.5\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"337.5\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"320.7\" y1=\"13.6\" x2=\"339.5\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"339.5\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"295.6\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"295.6\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>",
     "answer": "20",
     "topic": "Patterns in pictures"
    },
    {
     "type": "mc",
     "text": "Stage 5 has 16 sticks. Kabelo says stage 10 must have 32 sticks. Why is Kabelo wrong?<svg viewBox=\"0 0 400 108\" style=\"width:100%;max-width:380px;display:block;margin:8px auto\" role=\"img\" aria-label=\"stage 1 – 3\"><line x1=\"40.0\" y1=\"14.1\" x2=\"40.0\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"40.0\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"44.1\" y1=\"10.0\" x2=\"81.9\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"44.1\" y1=\"56.0\" x2=\"81.9\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"86.0\" y1=\"14.1\" x2=\"86.0\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"86.0\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"63.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"63.0\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"121.8\" y1=\"14.1\" x2=\"121.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"121.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"125.9\" y1=\"10.0\" x2=\"163.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"125.9\" y1=\"56.0\" x2=\"163.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"167.8\" y1=\"14.1\" x2=\"167.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"167.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"10.0\" x2=\"209.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"56.0\" x2=\"209.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"213.8\" y1=\"14.1\" x2=\"213.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"213.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"167.8\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"167.8\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"235.8\" y1=\"14.1\" x2=\"235.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"235.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"239.9\" y1=\"10.0\" x2=\"277.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"239.9\" y1=\"56.0\" x2=\"277.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"281.8\" y1=\"14.1\" x2=\"281.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"281.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"10.0\" x2=\"323.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"56.0\" x2=\"323.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"327.8\" y1=\"14.1\" x2=\"327.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"327.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"10.0\" x2=\"369.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"56.0\" x2=\"369.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"373.8\" y1=\"14.1\" x2=\"373.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"373.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"304.8\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"304.8\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>",
     "options": [
      "Stage 10 has 30 sticks.",
      "The pattern stops at stage 5.",
      "Kabelo counts the stick at the start twice.",
      "16 × 2 is not 32."
     ],
     "answer": 2,
     "topic": "Patterns in pictures"
    },
    {
     "type": "input",
     "text": "You have 120 matchsticks. What is the biggest number of squares that you can build in one row?<svg viewBox=\"0 0 400 108\" style=\"width:100%;max-width:380px;display:block;margin:8px auto\" role=\"img\" aria-label=\"stage 1 – 3\"><line x1=\"40.0\" y1=\"14.1\" x2=\"40.0\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"40.0\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"44.1\" y1=\"10.0\" x2=\"81.9\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"44.1\" y1=\"56.0\" x2=\"81.9\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"86.0\" y1=\"14.1\" x2=\"86.0\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"86.0\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"63.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"63.0\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"121.8\" y1=\"14.1\" x2=\"121.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"121.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"125.9\" y1=\"10.0\" x2=\"163.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"125.9\" y1=\"56.0\" x2=\"163.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"167.8\" y1=\"14.1\" x2=\"167.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"167.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"10.0\" x2=\"209.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"56.0\" x2=\"209.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"213.8\" y1=\"14.1\" x2=\"213.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"213.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"167.8\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"167.8\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"235.8\" y1=\"14.1\" x2=\"235.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"235.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"239.9\" y1=\"10.0\" x2=\"277.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"239.9\" y1=\"56.0\" x2=\"277.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"281.8\" y1=\"14.1\" x2=\"281.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"281.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"10.0\" x2=\"323.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"56.0\" x2=\"323.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"327.8\" y1=\"14.1\" x2=\"327.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"327.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"10.0\" x2=\"369.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"56.0\" x2=\"369.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"373.8\" y1=\"14.1\" x2=\"373.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"373.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"304.8\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"304.8\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>",
     "answer": "39",
     "topic": "Patterns in pictures"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 9,
  "chapterName": "Patterns",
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
        "text": "125; 250; 375; …",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "2; 6; 18; …",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "50; 49; 47; 44; …",
        "marks": 3
       }
      ]
     },
     {
      "num": "2",
      "text": "Does the sequence have a constant difference, a constant ratio or neither? Write the rule in your own words.",
      "parts": [
       {
        "label": "a)",
        "text": "640; 320; 160; 80",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "1; 4; 9; 16; 25",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "9; 21; 33; 45",
        "marks": 2
       }
      ]
     },
     {
      "num": "3",
      "text": "What is the 15th number in 8; 14; 20; 26; …?",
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
    "name": "Flow diagrams",
    "questions": [
     {
      "num": "4",
      "text": "The rule is × 15, then − 6. Find the output for each input.",
      "parts": [
       {
        "label": "a)",
        "text": "4",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "10",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "12",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "20",
        "marks": 1
       }
      ]
     },
     {
      "num": "5",
      "text": "The rule is × 9, then + 11. Find the input for each output.",
      "parts": [
       {
        "label": "a)",
        "text": "38",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "101",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "191",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "Draw a flow diagram for this rule: “A baker sells muffins for R8 each and adds R5 for the box.” Use the inputs 6, 12 and 24.",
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
    "name": "Finding the rule",
    "questions": [
     {
      "num": "7",
      "text": "Find the rule and the missing numbers.",
      "parts": [
       {
        "label": "a)",
        "text": "<table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Input</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">1</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">2</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">3</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">4</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">15</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Output</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">9</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">16</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">23</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">?</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">?</td></tr></table>",
        "marks": 4
       },
       {
        "label": "b)",
        "text": "<table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Input</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">1</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">2</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">3</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">12</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">?</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 9px;text-align:left\">Output</th><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">7</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">15</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">23</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">?</td><td style=\"border:1px solid currentColor;padding:5px 9px;text-align:center\">159</td></tr></table>",
        "marks": 5
       }
      ]
     },
     {
      "num": "8",
      "text": "Make your own table with the rule × 3, then + 10. Use the inputs 1; 2; 3; 10 and 100.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 5
       }
      ]
     }
    ]
   },
   {
    "name": "Patterns in pictures",
    "questions": [
     {
      "num": "9",
      "text": "Use the row of triangles.<svg viewBox=\"0 0 400 102\" style=\"width:100%;max-width:380px;display:block;margin:8px auto\" role=\"img\" aria-label=\"stage 1 – 3\"><line x1=\"74.3\" y1=\"46.3\" x2=\"93.1\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"93.1\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"76.3\" y1=\"49.8\" x2=\"114.1\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"114.1\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"97.3\" y1=\"13.6\" x2=\"116.1\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"116.1\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"95.2\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"95.2\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"158.4\" y1=\"46.3\" x2=\"177.2\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"177.2\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"160.4\" y1=\"49.8\" x2=\"198.2\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"198.2\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"181.4\" y1=\"13.6\" x2=\"200.2\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"200.2\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"183.4\" y1=\"10.0\" x2=\"221.2\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"221.2\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"204.4\" y1=\"46.3\" x2=\"223.2\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"223.2\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"190.8\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"190.8\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"251.7\" y1=\"46.3\" x2=\"270.5\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"270.5\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"253.7\" y1=\"49.8\" x2=\"291.5\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"291.5\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"274.7\" y1=\"13.6\" x2=\"293.5\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"293.5\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"276.7\" y1=\"10.0\" x2=\"314.5\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"314.5\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"297.7\" y1=\"46.3\" x2=\"316.5\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"316.5\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"299.7\" y1=\"49.8\" x2=\"337.5\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"337.5\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"320.7\" y1=\"13.6\" x2=\"339.5\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"339.5\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"295.6\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">stage</text><text x=\"295.6\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>",
      "parts": [
       {
        "label": "a)",
        "text": "Draw stage 4.",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Write the rule.",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "How many sticks are in stage 50?",
        "marks": 2
       }
      ]
     },
     {
      "num": "10",
      "text": "A pattern of tiles has 5 tiles in stage 1, 9 tiles in stage 2 and 13 tiles in stage 3.",
      "parts": [
       {
        "label": "a)",
        "text": "How many tiles are in stage 20?",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "Which stage has 101 tiles?",
        "marks": 3
       }
      ]
     },
     {
      "num": "11",
      "text": "Make your own matchstick pattern. Draw three stages and write the rule.",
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
  "chapter": 9,
  "chapterName": "Chapter 9 — Patterns",
  "topics": [
   {
    "name": "Number sequences",
    "answers": [
     {
      "num": "Q1a",
      "ans": "500; 625; 750",
      "note": "(+ 125)"
     },
     {
      "num": "Q1b",
      "ans": "54; 162; 486",
      "note": "(× 3)"
     },
     {
      "num": "Q1c",
      "ans": "40; 35; 29",
      "note": "(− 4; − 5; − 6)"
     },
     {
      "num": "Q2a",
      "ans": "Constant ratio: divide by 2 each time.",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "Neither: the differences 3; 5; 7; 9 grow by 2 (or: 1 × 1, 2 × 2, 3 × 3 …).",
      "note": ""
     },
     {
      "num": "Q2c",
      "ans": "Constant difference: add 12 each time.",
      "note": ""
     },
     {
      "num": "Q3",
      "ans": "92",
      "note": "8 + 14 × 6 = 92"
     }
    ]
   },
   {
    "name": "Flow diagrams",
    "answers": [
     {
      "num": "Q4a",
      "ans": "54",
      "note": ""
     },
     {
      "num": "Q4b",
      "ans": "144",
      "note": ""
     },
     {
      "num": "Q4c",
      "ans": "174",
      "note": ""
     },
     {
      "num": "Q4d",
      "ans": "294",
      "note": ""
     },
     {
      "num": "Q5a",
      "ans": "3",
      "note": "(38 − 11) ÷ 9 = 3"
     },
     {
      "num": "Q5b",
      "ans": "10",
      "note": "(101 − 11) ÷ 9 = 10"
     },
     {
      "num": "Q5c",
      "ans": "20",
      "note": "(191 − 11) ÷ 9 = 20"
     },
     {
      "num": "Q6",
      "ans": "53; 101; 197",
      "note": "× 8, then + 5"
     }
    ]
   },
   {
    "name": "Finding the rule",
    "answers": [
     {
      "num": "Q7a",
      "ans": "30; 107",
      "note": "× 7, then + 2"
     },
     {
      "num": "Q7b",
      "ans": "95; 20",
      "note": "× 8, then − 1"
     },
     {
      "num": "Q8",
      "ans": "13; 16; 19; 40; 310",
      "note": ""
     }
    ]
   },
   {
    "name": "Patterns in pictures",
    "answers": [
     {
      "num": "Q9a",
      "ans": "4 triangles in a row",
      "note": "9 sticks"
     },
     {
      "num": "Q9b",
      "ans": "× 2, then + 1",
      "note": ""
     },
     {
      "num": "Q9c",
      "ans": "101",
      "note": "50 × 2 + 1 = 101"
     },
     {
      "num": "Q10a",
      "ans": "81",
      "note": "20 × 4 + 1 = 81"
     },
     {
      "num": "Q10b",
      "ans": "25",
      "note": "(101 − 1) ÷ 4 = 25"
     },
     {
      "num": "Q11",
      "ans": "The rule must work for all three stages.",
      "note": ""
     }
    ]
   }
  ]
 }
});
