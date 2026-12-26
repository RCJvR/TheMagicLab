// Math Magician — Grade 6, Chapter 10 (Multiplication, Ratio and Rate)
// Generated from one bilingual source (scripts/math-gr6/gen_ch10.js); edit both languages there.
MathMagician.registerChapter(10, {
 "topics": [
  {
   "id": 1001,
   "chapter": 10,
   "name": "Long multiplication",
   "fullName": "Multiplying 4-digit by 3-digit numbers",
   "lesson": {
    "heading": "Multiplying 4-digit by 3-digit numbers",
    "sub": "Chapter 10 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/bread-loaf.webp\" srcset=\"/assets/stickers/bread-loaf@2x.webp 2x\" alt=\"\"><p>A bakery bakes 2&nbsp;350 loaves of bread every day. How many is that in a year of 365 days? For big numbers like these, we multiply in <strong>columns</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Break up the second number</div><p>Multiply by the units, then by the tens, then by the hundreds. Add the part products.<span class=\"g4-col\" style=\"display:block;font-size:20px;padding:8px;max-width:340px;box-sizing:border-box;margin:8px 0\" role=\"img\" aria-label=\"2413 × 122 = 294386\"><span style=\"display:block\">     2 413</span><span style=\"display:block\">     × 122</span><span style=\"display:block;border-top:2px solid currentColor\">     4 826<span style=\"font-size:15px;opacity:.75\">  2 413 × 2</span></span><span style=\"display:block\">    48 260<span style=\"font-size:15px;opacity:.75\">  2 413 × 20</span></span><span style=\"display:block\">   241 300<span style=\"font-size:15px;opacity:.75\">  2 413 × 100</span></span><span style=\"display:block;border-top:2px solid currentColor\">   294 386</span></span>122 = 2 + 20 + 100. When you multiply by tens, the row ends in 0. When you multiply by hundreds, it ends in 00.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Estimate first: 4 362 × 108</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Round both numbers: 4 000 × 100 = 400 000</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Round only one number: 4 400 × 108 = 475 200. This is closer, but harder to work out.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><span class=\"g4-col\" style=\"display:block;font-size:20px;padding:8px;max-width:340px;box-sizing:border-box;margin:8px 0\" role=\"img\" aria-label=\"4362 × 108 = 471096\"><span style=\"display:block\">     4 362</span><span style=\"display:block\">     × 108</span><span style=\"display:block;border-top:2px solid currentColor\">    34 896<span style=\"font-size:15px;opacity:.75\">  4 362 × 8</span></span><span style=\"display:block\">   436 200<span style=\"font-size:15px;opacity:.75\">  4 362 × 100</span></span><span style=\"display:block;border-top:2px solid currentColor\">   471 096</span></span>There are 0 tens, so there is no row for the tens.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>471 096 is close to both estimates, so it makes sense.</span></div></div><div class=\"g4-sim\" id=\"g6-s1001\"><h4>🎮 Three Rows</h4><p class=\"how\">Estimate, fill in the three part products, and add them.</p><div data-k=\"frame\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const fr = q(root, 'frame'), out = q(root, 'out'); let a = 0, b = 0;\n  const parts = () => [b % 10, Math.floor(b / 10) % 10 * 10, Math.floor(b / 100) * 100];\n  const box = k => '<input class=\"g4-input\" data-b=\"' + k + '\" inputmode=\"numeric\" aria-label=\"' + L.lab[k] + '\" style=\"width:128px;text-align:right;font-family:inherit\">';\n  const line = (s, r, note) => '<div style=\"display:flex;justify-content:flex-end;align-items:center;gap:6px;min-height:46px\"><span style=\"opacity:.8;font-size:15px;margin-right:auto\">' + (note || '') + '</span><span style=\"font-size:22px\">' + s + '</span>' + r + '</div>';\n  const rule = '<div style=\"border-top:3px solid currentColor;margin:2px 0 4px auto;width:150px\"></div>';\n  function fresh() {\n    a = rnd(1012, 5989); b = rnd(1, 9) * 100 + rnd(0, 9) * 10 + rnd(1, 9); const p = parts();\n    const big = s => '<span style=\"font-size:26px;font-weight:800;min-width:128px;padding-right:13px;box-sizing:border-box;text-align:right\">' + s + '</span>';\n    fr.innerHTML = '<div style=\"max-width:330px;margin:0 auto\">' + line('', box('est'), L.est(fmt(Math.round(a / 1000) * 1000), Math.round(b / 100) * 100)) + '<hr style=\"border:0;border-top:1px dashed rgba(148,163,184,.5);margin:6px 0\">' +\n      line('', big(fmt(a))) + line('×', big(b)) + rule + p.map((v, i) => line(i === 2 ? '+' : '', box('p' + i), fmt(a) + ' × ' + v)).join('') + rule + line('', box('tot'), L.lab.tot) + '</div>';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const p = parts(), want = { est: Math.round(a / 1000) * 1000 * Math.round(b / 100) * 100, p0: a * p[0], p1: a * p[1], p2: a * p[2], tot: a * b }; let first = null;\n    ['est', 'p0', 'p1', 'p2', 'tot'].forEach(k => { const i = fr.querySelector('[data-b=\"' + k + '\"]'), ok = num(i.value) === want[k]; i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && !first) first = k; });\n    out.className = 'g4-out ' + (first ? 'bad' : 'good');\n    out.innerHTML = !first ? L.good(fmt(a * b), fmt(want.est)) : first[0] === 'p' ? L.badP(fmt(a), p[+first[1]], +first[1]) : L.bad[first];\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"lab\":{\"est\":\"estimate\",\"p0\":\"units row\",\"p1\":\"tens row\",\"p2\":\"hundreds row\",\"tot\":\"total\"},\"est\":{\"__fn\":\"(a, b) => `Estimate:<br>${a} × ${b}`\"},\"ask\":\"Begin with the estimate. You may use paper.\",\"good\":{\"__fn\":\"(t, e) => `Correct! The answer is ${t}. Your estimate was ${e}.`\"},\"badP\":{\"__fn\":\"(a, p, i) => `Check the row ${a} × ${p}.` + (p === 0 ? ' Any number × 0 = 0.' : i ? ` It must end in ${i === 1 ? '0' : '00'}.` : '')\"},\"bad\":{\"est\":\"Check the estimate. Multiply the digits in front and then count the zeros.\",\"tot\":\"The part products are right. Add them again, column by column.\"}}), document.getElementById('g6-s1001')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Is your answer far from the estimate? Then you probably left out a zero in the tens row or the hundreds row.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Calculate: 4 000 × 200",
     "answer": "800 000",
     "topic": "Long multiplication"
    },
    {
     "type": "mc",
     "text": "Which is the best estimate for 3 892 × 104?",
     "options": [
      "400 000",
      "4 000 000",
      "300 000",
      "40 000"
     ],
     "answer": 0,
     "topic": "Long multiplication"
    },
    {
     "type": "input",
     "text": "Calculate: 3 214 × 132",
     "answer": "424 248",
     "topic": "Long multiplication"
    },
    {
     "type": "input",
     "text": "Calculate: 3 526 × 214",
     "answer": "754 564",
     "topic": "Long multiplication"
    },
    {
     "type": "input",
     "text": "Calculate: 4 082 × 305",
     "answer": "1 245 010",
     "topic": "Long multiplication"
    },
    {
     "type": "mc",
     "text": "Look at this work. What is wrong?<br>1 234 × 203<br>3 702 + 24 680 → 28 382",
     "options": [
      "There must be a row for the tens.",
      "1 234 × 3 is not 3 702.",
      "The rows must be subtracted.",
      "The second row must be 246 800."
     ],
     "answer": 3,
     "topic": "Long multiplication"
    },
    {
     "type": "input",
     "text": "How much bigger is 2 368 × 145 than 2 368 × 144?",
     "answer": "2 368",
     "topic": "Long multiplication"
    },
    {
     "type": "input",
     "text": "A school orders 1 245 books at R136 each. What do all the books cost?",
     "answer": "R169 320",
     "altAnswers": [
      "169 320"
     ],
     "topic": "Long multiplication"
    }
   ]
  },
  {
   "id": 1002,
   "chapter": 10,
   "name": "Clever multiplying",
   "fullName": "Multiplying with factors and friendly numbers",
   "lesson": {
    "heading": "Multiplying with factors and friendly numbers",
    "sub": "Chapter 10 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/owl.webp\" srcset=\"/assets/stickers/owl@2x.webp 2x\" alt=\"\"><p>What is 36 × 99? You do not need columns. 99 is almost 100, and 36 × 100 is easy. First <strong>look at the numbers</strong>, then choose a method.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Three clever ways</div><p><strong>Round off and compensate:</strong> <span class=\"math\">547 × 45 = 547 × 50 − 547 × 5</span><br>50 groups is 5 groups too many, so take 5 groups away.<br><strong>Use factors:</strong> <span class=\"math\">547 × 42 = 547 × 6 × 7</span><br>Multiply by 6 and then by 7, because 6 × 7 = 42.<br><strong>Double and halve:</strong> <span class=\"math\">16 × 25 = 8 × 50 = 4 × 100</span><br>Halve one number and double the other. The answer stays the same.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Round off and compensate: 547 × 45</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>547 × 50 = 27 350</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>547 × 5 = 2 735</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>27 350 − 2 735 = 24 615</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Use factors: 547 × 42</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>42 = 6 × 7</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>547 × 6 = 3 282</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>3 282 × 7 = 22 974</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Close to 100: 43 × 98 and 57 × 102</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>98 is 2 less than 100. <span class=\"math\">43 × 100 = 4 300</span>. That is <strong>2 groups</strong> of 43 too many: <span class=\"math\">4 300 − 86 = 4 214</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>102 is 2 more than 100. <span class=\"math\">57 × 100 = 5 700</span>. That is 2 groups of 57 <strong>too few</strong>, so add them: <span class=\"math\">5 700 + 114 = 5 814</span>.</span></div></div><div class=\"g4-sim\" id=\"g6-s1002\"><h4>🎮 Friendly Number</h4><p class=\"how\">Change the second number to a round number. Then take away what is too much, or add what is too little.</p><div class=\"g4-big\" data-k=\"task\"></div><div class=\"g4-row\" style=\"font-size:21px;font-weight:800;gap:6px\"><span style=\"white-space:nowrap\">= <span data-a></span> × <input class=\"g4-input\" data-k=\"r\" inputmode=\"numeric\" aria-label=\"round number\" style=\"width:72px;padding:8px 6px;text-align:center\"></span><span style=\"white-space:nowrap\"><span data-k=\"op\">−</span> <span data-a></span> × <input class=\"g4-input\" data-k=\"d\" inputmode=\"numeric\" aria-label=\"difference\" style=\"width:52px;padding:8px 6px;text-align:center\"></span></div><div class=\"g4-row\" style=\"font-size:21px;font-weight:800\">= <input class=\"g4-input\" data-k=\"a\" inputmode=\"numeric\" aria-label=\"answer\" style=\"width:130px;padding:8px 6px;text-align:center\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const task = q(root, 'task'), out = q(root, 'out'), ir = q(root, 'r'), id = q(root, 'd'), ia = q(root, 'a'); let a = 0, b = 0, s = 1;\n  function fresh() {\n    const r = [50, 100, 100, 200, 300, 500, 1000][rnd(0, 6)], d = [1, 1, 2, 2, 5][rnd(0, 4)]; s = rnd(0, 2) ? -1 : 1; b = r + s * d; a = rnd(12, 99); if (rnd(0, 1)) a = rnd(101, 499);\n    task.textContent = fmt(a) + ' × ' + fmt(b); root.querySelectorAll('[data-a]').forEach(x => { x.textContent = fmt(a); }); q(root, 'op').textContent = s < 0 ? '−' : '+';\n    [ir, id, ia].forEach(i => { i.value = ''; i.style.borderColor = ''; }); out.className = 'g4-out'; out.innerHTML = L.ask(fmt(b));\n  }\n  function check() {\n    const r = num(ir.value), d = num(id.value), okR = r !== null && d !== null && d > 0 && d < 10 && r % 10 === 0 && r + s * d === b, okA = num(ia.value) === a * b;\n    [ir, id].forEach(i => { i.style.borderColor = okR ? '#22c55e' : '#f43f5e'; }); ia.style.borderColor = okA ? '#22c55e' : '#f43f5e';\n    out.className = 'g4-out ' + (okR && okA ? 'good' : 'bad');\n    out.innerHTML = !okR ? L.badR(fmt(b)) : !okA ? L.badA(fmt(a * r), fmt(a * d), s < 0) : L.good(fmt(a * r) + (s < 0 ? ' − ' : ' + ') + fmt(a * d) + ' = ' + fmt(a * b));\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"ask\":{\"__fn\":\"b => `Which round number is close to ${b}?`\"},\"badR\":{\"__fn\":\"b => `The two top boxes must make ${b} together. Choose a round number close to ${b}, and then the difference.`\"},\"badA\":{\"__fn\":\"(x, y, m) => `The plan is right. Now work out ${x} ${m ? '−' : '+'} ${y}.`\"},\"good\":{\"__fn\":\"s => `Correct! ${s}`\"}}), document.getElementById('g6-s1002')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Look for pairs that make a round number: 2 × 5 = 10, 4 × 25 = 100 and 8 × 125 = 1 000. Multiply those first.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Fill in the missing number: 47 × 99 = 47 × 100 − □",
     "answer": "47",
     "topic": "Clever multiplying"
    },
    {
     "type": "mc",
     "text": "Which one has the same answer as 25 × 48?",
     "options": [
      "25 × 24",
      "30 × 43",
      "50 × 24",
      "50 × 96"
     ],
     "answer": 2,
     "topic": "Clever multiplying"
    },
    {
     "type": "input",
     "text": "Calculate: 326 × 101",
     "answer": "32 926",
     "topic": "Clever multiplying"
    },
    {
     "type": "input",
     "text": "Calculate: 75 × 198",
     "answer": "14 850",
     "topic": "Clever multiplying"
    },
    {
     "type": "input",
     "text": "Calculate: 64 × 125",
     "answer": "8 000",
     "topic": "Clever multiplying"
    },
    {
     "type": "input",
     "text": "Use 35 = 5 × 7 to calculate 243 × 35.",
     "answer": "8 505",
     "topic": "Clever multiplying"
    },
    {
     "type": "mc",
     "text": "Thandi wants to work out 48 × 99. Thandi writes 48 × 100 − 1. What must Thandi change?",
     "options": [
      "Subtract 99.",
      "Subtract 48 and not 1.",
      "Add 1 and do not subtract 1.",
      "Use 48 × 90."
     ],
     "answer": 1,
     "topic": "Clever multiplying"
    },
    {
     "type": "input",
     "text": "A farmer has 4 orchards. Each orchard has 25 rows with 16 trees in a row. How many trees are there altogether?",
     "answer": "1 600",
     "topic": "Clever multiplying"
    }
   ]
  },
  {
   "id": 1003,
   "chapter": 10,
   "name": "Ratio",
   "fullName": "Comparing and sharing with ratio",
   "lesson": {
    "heading": "Comparing and sharing with ratio",
    "sub": "Chapter 10 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/cool-drink.webp\" srcset=\"/assets/stickers/cool-drink@2x.webp 2x\" alt=\"\"><p>To make a cool drink you mix 1 cup of juice with 4 cups of water. For a party you need much more, but it must <strong>taste the same</strong>. A <strong>ratio</strong> helps you.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 What is a ratio?</div><p>A ratio compares two amounts of the <strong>same kind</strong>. It says: <strong>for every</strong> …<svg viewBox=\"0 0 390 36\" style=\"width:448.49999999999994px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><circle cx=\"14\" cy=\"18\" r=\"10\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"18\" r=\"10\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"53\" y=\"9\" width=\"18\" height=\"18\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"77\" y=\"9\" width=\"18\" height=\"18\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"101\" y=\"9\" width=\"18\" height=\"18\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"2\" y=\"3\" width=\"120\" height=\"30\" rx=\"6\" fill=\"none\" stroke=\"currentColor\" stroke-dasharray=\"4 3\"/><circle cx=\"146\" cy=\"18\" r=\"10\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"170\" cy=\"18\" r=\"10\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"185\" y=\"9\" width=\"18\" height=\"18\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"209\" y=\"9\" width=\"18\" height=\"18\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"233\" y=\"9\" width=\"18\" height=\"18\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"134\" y=\"3\" width=\"120\" height=\"30\" rx=\"6\" fill=\"none\" stroke=\"currentColor\" stroke-dasharray=\"4 3\"/><circle cx=\"278\" cy=\"18\" r=\"10\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"302\" cy=\"18\" r=\"10\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"317\" y=\"9\" width=\"18\" height=\"18\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"341\" y=\"9\" width=\"18\" height=\"18\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"365\" y=\"9\" width=\"18\" height=\"18\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"266\" y=\"3\" width=\"120\" height=\"30\" rx=\"6\" fill=\"none\" stroke=\"currentColor\" stroke-dasharray=\"4 3\"/></svg>For every 2 round beads there are 3 square beads. The ratio of round to square is <span class=\"math\">2 : 3</span>. We say “2 to 3”.<br>There are 6 round and 9 square beads altogether. <span class=\"math\">6 : 9</span> and <span class=\"math\">2 : 3</span> are equal ratios: both numbers were multiplied by 3.<br>The <strong>order</strong> is important: square to round is 3 : 2.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ The same taste</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Juice to water is 1 : 4.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>You have 6 cups of juice. That is 6 times as much juice.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>You also need 6 times as much water: 6 × 4 = 24 cups.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Share R350 in the ratio 3 : 4</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>There are 3 + 4 = 7 equal parts.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>One part is R350 ÷ 7 = R50.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>The shares are 3 × R50 = R150 and 4 × R50 = R200.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Check: R150 + R200 = R350</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Write a ratio with smaller numbers</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A box has 15 blue beads and 25 white beads. The ratio of blue to white is 15 : 25.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>You may <strong>divide</strong> both numbers by the same number: <span class=\"math\">15 ÷ 5 = 3</span> and <span class=\"math\">25 ÷ 5 = 5</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>So 15 : 25 is equal to <strong>3 : 5</strong>. No whole number bigger than 1 divides into both 3 and 5, so these are the smallest whole numbers.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Which mix is sweeter?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Mix P has 1 cup of syrup and 3 cups of water. Mix Q has 2 cups of syrup and 5 cups of water.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Make the syrup the same. Double Mix P: 2 cups of syrup and 6 cups of water.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>For the same 2 cups of syrup, Mix Q has less water (5 and not 6). So <strong>Mix Q</strong> is sweeter.</span></div></div><div class=\"g4-sim\" id=\"g6-s1003\"><h4>🎮 Fair Shares</h4><p class=\"how\">Share the beads in the given ratio.</p><p data-k=\"task\" style=\"font-size:19px;margin:6px 0\"></p><div data-k=\"pic\"></div><div style=\"display:flex;align-items:center;gap:8px;margin:5px 0;font-size:18px\"><span style=\"flex:1;max-width:210px\">Number of parts</span><input class=\"g4-input\" data-k=\"n\" inputmode=\"numeric\" aria-label=\"Number of parts\" style=\"width:84px;padding:8px 6px;text-align:center\"></div><div style=\"display:flex;align-items:center;gap:8px;margin:5px 0;font-size:18px\"><span style=\"flex:1;max-width:210px\">Beads in one part</span><input class=\"g4-input\" data-k=\"one\" inputmode=\"numeric\" aria-label=\"Beads in one part\" style=\"width:84px;padding:8px 6px;text-align:center\"></div><div style=\"display:flex;align-items:center;gap:8px;margin:5px 0;font-size:18px\"><span style=\"flex:1;max-width:210px\">Round beads</span><input class=\"g4-input\" data-k=\"a\" inputmode=\"numeric\" aria-label=\"Round beads\" style=\"width:84px;padding:8px 6px;text-align:center\"></div><div style=\"display:flex;align-items:center;gap:8px;margin:5px 0;font-size:18px\"><span style=\"flex:1;max-width:210px\">Square beads</span><input class=\"g4-input\" data-k=\"b\" inputmode=\"numeric\" aria-label=\"Square beads\" style=\"width:84px;padding:8px 6px;text-align:center\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const pic = q(root, 'pic'), task = q(root, 'task'), out = q(root, 'out'), I = ['n', 'one', 'a', 'b'].map(k => q(root, k)); let a = 1, b = 2, u = 3;\n  const gcd = (x, y) => y ? gcd(y, x % y) : x;\n  function fresh() {\n    do { a = rnd(1, 7); b = rnd(1, 7); } while (a === b || gcd(a, b) > 1); u = rnd(3, 12); if (rnd(0, 2) === 0) u = rnd(2, 9) * 10;\n    task.innerHTML = L.task((a + b) * u, a, b); pic.innerHTML = L.beads(a, b, 1); I.forEach(i => { i.value = ''; i.style.borderColor = ''; }); out.className = 'g4-out'; out.innerHTML = L.ask(a, b);\n  }\n  function check() {\n    const want = [a + b, u, a * u, b * u]; let first = -1; I.forEach((i, j) => { const ok = num(i.value) === want[j]; i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = j; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.good(a * u, b * u, (a + b) * u) : L.bad(first, a, b, (a + b) * u);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"beads\":{\"__fn\":\"function (a, b, groups) {\\n  let x = 14, g = '';\\n  for (let k = 0; k < groups; k++) { const x0 = x - 12; for (let i = 0; i < a + b; i++) { g += i < a ? '<circle cx=\\\"' + x + '\\\" cy=\\\"18\\\" r=\\\"10\\\" fill=\\\"#f59e0b\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1.5\\\"/>' : '<rect x=\\\"' + (x - 9) + '\\\" y=\\\"9\\\" width=\\\"18\\\" height=\\\"18\\\" fill=\\\"#38bdf8\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1.5\\\"/>'; x += 24; } if (groups > 1) g += '<rect x=\\\"' + x0 + '\\\" y=\\\"3\\\" width=\\\"' + (x - x0 - 12) + '\\\" height=\\\"30\\\" rx=\\\"6\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-dasharray=\\\"4 3\\\"/>'; x += 12; }\\n  return '<svg viewBox=\\\"0 0 ' + (x - 20) + ' 36\\\" style=\\\"width:' + (x - 20) * 1.15 + 'px;max-width:100%;display:block;margin:8px 0\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\n}\"},\"task\":{\"__fn\":\"(N, a, b) => `There are <b>${N}</b> beads. Round to square is <b>${a} : ${b}</b>.`\"},\"ask\":{\"__fn\":\"(a, b) => `For every ${a} round, there ${b === 1 ? 'is' : 'are'} ${b} square. How many parts is that altogether?`\"},\"good\":{\"__fn\":\"(x, y, N) => `Correct! Check: ${x} + ${y} = ${N}`\"},\"bad\":{\"__fn\":\"(i, a, b, N) => [`Add the parts: ${a} + ${b}.`, `Divide the beads by the number of parts: ${N} ÷ ${a + b}.`, `The round beads get ${a} part${a > 1 ? 's' : ''}. Multiply ${a} by the size of one part.`, `The square beads get ${b} part${b > 1 ? 's' : ''}. Multiply ${b} by the size of one part.`][i]\"}}), document.getElementById('g6-s1003')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Ratio is about multiplying, not adding. If 2 : 3 becomes 4 : □, the answer is 6 (× 2), not 5 (+ 2).</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "What is the ratio of round beads to square beads?<svg viewBox=\"0 0 126 36\" style=\"width:144.89999999999998px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><circle cx=\"14\" cy=\"18\" r=\"10\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"18\" r=\"10\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"62\" cy=\"18\" r=\"10\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"77\" y=\"9\" width=\"18\" height=\"18\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"101\" y=\"9\" width=\"18\" height=\"18\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>",
     "options": [
      "5 : 2",
      "3 : 2",
      "2 : 3",
      "3 : 5"
     ],
     "answer": 1,
     "topic": "Ratio"
    },
    {
     "type": "input",
     "text": "A drink has 4 cups of water for every 1 cup of juice. How many cups of water do you need for 3 cups of juice?",
     "answer": "12",
     "topic": "Ratio"
    },
    {
     "type": "mc",
     "text": "A box has 12 red pens and 8 green pens. Which ratio of red to green is equal to this?",
     "options": [
      "3 : 2",
      "12 : 20",
      "4 : 3",
      "2 : 3"
     ],
     "answer": 0,
     "topic": "Ratio"
    },
    {
     "type": "input",
     "text": "The ratio of boys to girls in a choir is 4 : 5. There are 20 girls. How many boys are there?",
     "answer": "16",
     "topic": "Ratio"
    },
    {
     "type": "input",
     "text": "Two friends share 24 sweets in the ratio 1 : 3. How many sweets are in the bigger share?",
     "answer": "18",
     "topic": "Ratio"
    },
    {
     "type": "mc",
     "text": "Mix A has 2 cups of syrup and 5 cups of water. Mix B has 3 cups of syrup and 10 cups of water. Which mix is sweeter?",
     "options": [
      "We cannot know.",
      "Mix B",
      "They are equally sweet.",
      "Mix A"
     ],
     "answer": 3,
     "topic": "Ratio"
    },
    {
     "type": "input",
     "text": "Share R420 in the ratio 3 : 4. How much is the smaller share?",
     "answer": "R180",
     "altAnswers": [
      "180"
     ],
     "topic": "Ratio"
    },
    {
     "type": "input",
     "text": "Naledi works for 5 hours and Pieter works for 3 hours. Together they earn R640. They share it fairly. How much must Naledi get?",
     "answer": "R400",
     "altAnswers": [
      "400"
     ],
     "topic": "Ratio"
    }
   ]
  },
  {
   "id": 1004,
   "chapter": 10,
   "name": "Rate",
   "fullName": "Rate: how much for one?",
   "lesson": {
    "heading": "Rate: how much for one?",
    "sub": "Chapter 10 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/tomato.webp\" srcset=\"/assets/stickers/tomato@2x.webp 2x\" alt=\"\"><p>Tomatoes cost R24 <strong>per</strong> kilogram. A taxi drives 80 km <strong>per</strong> hour. The word “per” means “for each one”. These are <strong>rates</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Rate</div><p>A rate compares two amounts of <strong>different kinds</strong>, such as rand and kilograms, or kilometres and hours.<br>To solve a rate problem, <strong>find 1 first</strong>:<br>divide to find the amount for 1, and then multiply.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 6 pens cost R54. What do 15 pens cost?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>1 pen: R54 ÷ 6 = R9</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>15 pens: 15 × R9 = R135</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Which is the better buy: 4 rolls for R28 or 6 rolls for R36?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>4 rolls: R28 ÷ 4 = R7 per roll</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>6 rolls: R36 ÷ 6 = R6 per roll</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>The pack of 6 is cheaper per roll.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ How many, or how long? Divide by the amount for 1</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A machine fills 36 bottles in 4 minutes. In 1 minute it fills <span class=\"math\">36 ÷ 4 = 9</span> bottles.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>How long does it take to fill 90 bottles? See how many times 9 goes into 90: <span class=\"math\">90 ÷ 9 = 10</span> minutes.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>3 cakes cost R36, so 1 cake costs R12. With R84 you can buy <span class=\"math\">84 ÷ 12 = 7</span> cakes.</span></div></div><div class=\"g4-sim\" id=\"g6-s1004\"><h4>🎮 Find One First</h4><p class=\"how\">Work out the amount for 1. Then use it.</p><p data-k=\"story\" style=\"font-size:19px;margin:6px 0\"></p><div style=\"display:flex;align-items:center;gap:8px;margin:6px 0;font-size:18px\"><span data-k=\"l1\" style=\"flex:1;max-width:210px\"></span><input class=\"g4-input\" data-k=\"one\" inputmode=\"numeric\" aria-label=\"amount for 1\" style=\"width:100px;padding:8px 6px;text-align:center\"></div><div style=\"display:flex;align-items:center;gap:8px;margin:6px 0;font-size:18px\"><span data-k=\"lm\" style=\"flex:1;max-width:210px\"></span><input class=\"g4-input\" data-k=\"many\" inputmode=\"numeric\" aria-label=\"amount for many\" style=\"width:100px;padding:8px 6px;text-align:center\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const story = q(root, 'story'), out = q(root, 'out'), i1 = q(root, 'one'), im = q(root, 'many'); let k = 0, n = 4, r = 9, m = 10, last = -1;\n  function fresh() {\n    do k = rnd(0, 4); while (k === last); last = k; r = [rnd(6, 45), rnd(12, 25), rnd(6, 11) * 10, rnd(6, 24), rnd(35, 95)][k]; n = rnd(3, k === 2 ? 6 : 12); do m = k === 2 ? rnd(2, 12) : rnd(5, 30); while (m === n);\n    story.innerHTML = L.story(k, n, fmt(n * r), m); q(root, 'l1').innerHTML = L.one(k); q(root, 'lm').innerHTML = L.many(k, m);\n    [i1, im].forEach(i => { i.value = ''; i.style.borderColor = ''; }); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const v = i => num(i.value.replace(/^\\s*R/i, '')), a = v(i1) === r, b = v(im) === r * m; i1.style.borderColor = a ? '#22c55e' : '#f43f5e'; im.style.borderColor = b ? '#22c55e' : '#f43f5e';\n    out.className = 'g4-out ' + (a && b ? 'good' : 'bad'); out.innerHTML = a && b ? L.good(m, r, fmt(m * r)) : !a ? L.bad1(fmt(n * r), n) : L.badM(r, m);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"story\":{\"__fn\":\"(k, n, t, m) => [`${n} notebooks cost R${t}. What do ${m} notebooks cost?`, `${n} bags of rice have a mass of ${t} kg. What is the mass of ${m} bags?`, `A car drives ${t} km in ${n} hours at the same speed. How far does it drive in ${m} hours?`, `A tap gives ${t} litres of water in ${n} minutes. How many litres does it give in ${m} minutes?`, `A worker earns R${t} for ${n} hours. What does the worker earn for ${m} hours?`][k]\"},\"one\":{\"__fn\":\"k => ['1 notebook (R)', '1 bag (kg)', '1 hour (km)', '1 minute (litres)', '1 hour (R)'][k]\"},\"many\":{\"__fn\":\"(k, m) => [m + ' notebooks (R)', m + ' bags (kg)', m + ' hours (km)', m + ' minutes (litres)', m + ' hours (R)'][k]\"},\"ask\":\"First divide to find the amount for 1.\",\"good\":{\"__fn\":\"(m, r, t) => `Correct! ${m} × ${r} = ${t}`\"},\"bad1\":{\"__fn\":\"(t, n) => `To find 1, share the total equally: ${t} ÷ ${n}.`\"},\"badM\":{\"__fn\":\"(r, m) => `${r} for one is right. Now multiply: ${m} × ${r}.`\"}}), document.getElementById('g6-s1004')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>In a shop, look at the price per kilogram or per litre on the shelf label. The biggest pack is not always the cheapest per kilogram.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "One loaf of bread costs R18. What do 7 loaves cost?",
     "answer": "R126",
     "altAnswers": [
      "126"
     ],
     "topic": "Rate"
    },
    {
     "type": "input",
     "text": "A car drives 320 km in 4 hours. How many kilometres does it drive per hour?",
     "answer": "80",
     "altAnswers": [
      "80 km"
     ],
     "topic": "Rate"
    },
    {
     "type": "input",
     "text": "The mass of 15 equal bags of maize meal is 375 kg. What is the mass of 1 bag in kg?",
     "answer": "25",
     "altAnswers": [
      "25 kg"
     ],
     "topic": "Rate"
    },
    {
     "type": "input",
     "text": "8 pencils cost R56. What do 20 of these pencils cost?",
     "answer": "R140",
     "altAnswers": [
      "140"
     ],
     "topic": "Rate"
    },
    {
     "type": "input",
     "text": "A tap gives 45 litres in 5 minutes. How many litres does it give in 12 minutes?",
     "answer": "108",
     "topic": "Rate"
    },
    {
     "type": "mc",
     "text": "Which bag of rice is the cheapest per kilogram?",
     "options": [
      "2 kg for R46",
      "5 kg for R100",
      "10 kg for R190",
      "1 kg for R25"
     ],
     "answer": 2,
     "topic": "Rate"
    },
    {
     "type": "input",
     "text": "A printer prints 24 pages in 3 minutes. How many minutes does it take to print 120 pages?",
     "answer": "15",
     "topic": "Rate"
    },
    {
     "type": "input",
     "text": "16 chairs cost R7 200. How much do 124 of the same chairs cost?",
     "answer": "R55 800",
     "altAnswers": [
      "55 800"
     ],
     "topic": "Rate"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 10,
  "chapterName": "Multiplication, Ratio and Rate",
  "topics": [
   {
    "name": "Long multiplication",
    "questions": [
     {
      "num": "1",
      "text": "Calculate in columns.",
      "parts": [
       {
        "label": "a)",
        "text": "1 432 × 231",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "2 607 × 408",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "5 290 × 126",
        "marks": 3
       }
      ]
     },
     {
      "num": "2",
      "text": "Look at 3 890 × 212.",
      "parts": [
       {
        "label": "a)",
        "text": "Estimate: round both numbers.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Calculate the answer.",
        "marks": 3
       }
      ]
     },
     {
      "num": "3",
      "text": "A bakery bakes 2 350 loaves a day. How many loaves does it bake in 365 days?",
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
    "name": "Clever multiplying",
    "questions": [
     {
      "num": "4",
      "text": "Use a clever way. Show your steps.",
      "parts": [
       {
        "label": "a)",
        "text": "428 × 99",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "84 × 25",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "512 × 105",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "37 × 98",
        "marks": 2
       }
      ]
     },
     {
      "num": "5",
      "text": "Use factors to calculate 236 × 24.",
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
      "text": "Is this true: 8 × 53 = 8 × 50 + 8 × 3? Explain.",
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
    "name": "Ratio",
    "questions": [
     {
      "num": "7",
      "text": "A recipe uses flour and milk in the ratio 3 : 2. How many cups of milk do you need for this flour?",
      "parts": [
       {
        "label": "a)",
        "text": "6 cups",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "15 cups",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "30 cups",
        "marks": 1
       }
      ]
     },
     {
      "num": "8",
      "text": "Share 72 marbles in the ratio 5 : 4.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     },
     {
      "num": "9",
      "text": "Kagiso has 60 stickers and Anna has 15.",
      "parts": [
       {
        "label": "a)",
        "text": "How many times as many stickers does Kagiso have?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Write the ratio of Kagiso's stickers to Anna's stickers with the smallest whole numbers.",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Rate",
    "questions": [
     {
      "num": "10",
      "text": "9 notebooks cost R117.",
      "parts": [
       {
        "label": "a)",
        "text": "What does 1 notebook cost?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "What do 25 notebooks cost?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "How many notebooks can you buy for R182?",
        "marks": 2
       }
      ]
     },
     {
      "num": "11",
      "text": "A runner runs 1 200 m in 6 minutes and keeps the same speed.",
      "parts": [
       {
        "label": "a)",
        "text": "How far does the runner go in 1 minute?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "How many kilometres in 30 minutes?",
        "marks": 2
       }
      ]
     },
     {
      "num": "12",
      "text": "Which is the better buy: 3 ℓ of milk for R54 or 5 ℓ of milk for R85? Show why.",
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
  "chapter": 10,
  "chapterName": "Chapter 10 — Multiplication, Ratio and Rate",
  "topics": [
   {
    "name": "Long multiplication",
    "answers": [
     {
      "num": "Q1a",
      "ans": "330 792",
      "note": "1 432 + 42 960 + 286 400 = 330 792"
     },
     {
      "num": "Q1b",
      "ans": "1 063 656",
      "note": "20 856 + 1 042 800 = 1 063 656"
     },
     {
      "num": "Q1c",
      "ans": "666 540",
      "note": "31 740 + 105 800 + 529 000 = 666 540"
     },
     {
      "num": "Q2a",
      "ans": "800 000",
      "note": "4 000 × 200 = 800 000"
     },
     {
      "num": "Q2b",
      "ans": "824 680",
      "note": "7 780 + 38 900 + 778 000 = 824 680"
     },
     {
      "num": "Q3",
      "ans": "857 750",
      "note": "11 750 + 141 000 + 705 000 = 857 750"
     }
    ]
   },
   {
    "name": "Clever multiplying",
    "answers": [
     {
      "num": "Q4a",
      "ans": "42 372",
      "note": "42 800 − 428 = 42 372"
     },
     {
      "num": "Q4b",
      "ans": "2 100",
      "note": "42 × 50 = 21 × 100 = 2 100"
     },
     {
      "num": "Q4c",
      "ans": "53 760",
      "note": "51 200 + 2 560 = 53 760"
     },
     {
      "num": "Q4d",
      "ans": "3 626",
      "note": "3 700 − 74 = 3 626"
     },
     {
      "num": "Q5",
      "ans": "5 664",
      "note": "For example: 236 × 4 = 944; 944 × 6 = 5 664"
     },
     {
      "num": "Q6",
      "ans": "Yes",
      "note": "53 = 50 + 3, so 8 groups of 53 are 400 + 24 = 424"
     }
    ]
   },
   {
    "name": "Ratio",
    "answers": [
     {
      "num": "Q7a",
      "ans": "4",
      "note": ""
     },
     {
      "num": "Q7b",
      "ans": "10",
      "note": ""
     },
     {
      "num": "Q7c",
      "ans": "20",
      "note": ""
     },
     {
      "num": "Q8",
      "ans": "40; 32",
      "note": "72 ÷ 9 = 8; 5 × 8 = 40; 4 × 8 = 32"
     },
     {
      "num": "Q9a",
      "ans": "4",
      "note": "60 ÷ 15 = 4"
     },
     {
      "num": "Q9b",
      "ans": "4 : 1",
      "note": ""
     }
    ]
   },
   {
    "name": "Rate",
    "answers": [
     {
      "num": "Q10a",
      "ans": "R13",
      "note": "117 ÷ 9 = 13"
     },
     {
      "num": "Q10b",
      "ans": "R325",
      "note": "25 × 13 = 325"
     },
     {
      "num": "Q10c",
      "ans": "14",
      "note": "182 ÷ 13 = 14"
     },
     {
      "num": "Q11a",
      "ans": "200 m",
      "note": "1 200 ÷ 6 = 200"
     },
     {
      "num": "Q11b",
      "ans": "6 km",
      "note": "30 × 200 = 6 000 m"
     },
     {
      "num": "Q12",
      "ans": "5 ℓ",
      "note": "R54 ÷ 3 = R18 per litre; R85 ÷ 5 = R17 per litre"
     }
    ]
   }
  ]
 }
});
