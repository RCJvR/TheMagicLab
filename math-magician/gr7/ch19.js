// Math Magician — Grade 7, Chapter 19 (Patterns and Algebra with Integers)
// Generated from one bilingual source (scripts/math-gr7/gen_ch19.js); edit both languages there.
MathMagician.registerChapter(19, {
 "topics": [
  {
   "id": 1901,
   "chapter": 19,
   "name": "Patterns that go below zero",
   "fullName": "Number patterns with integers",
   "lesson": {
    "heading": "Number patterns with integers",
    "sub": "Chapter 19 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/caterpillar.webp\" srcset=\"/assets/stickers/caterpillar@2x.webp 2x\" alt=\"\"><p>A freezer is switched on at 20 °C. Every 10 minutes it gets 6 degrees colder: 20; 14; 8; 2; … A pattern does not stop at zero. It just carries on: −4; −10; −16.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Find the constant difference</div><p>constant difference = a term − the term before it<br>9; 5; 1; −3: 5 − 9 = −4 and −3 − 1 = −4. The difference is <strong>−4</strong>.<br>−14; −9; −4; 1: −9 − (−14) = 5. The difference is <strong>5</strong>.<br>Add the difference to get the next term: −3 + (−4) = −7</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ A rule for any term</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Sequence: 7; 4; 1; −2; …</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The difference is −3, so every step takes 3 away.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Term 1 = 10 − 3 × 1 = 7 and term 2 = 10 − 3 × 2 = 4</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Rule: term = 10 − 3n</span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>Term 20 = 10 − 3 × 20 = 10 − 60 = −50</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Not always a constant difference</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>5; 4; 2; −1; −5; …</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The steps are −1, −2, −3, −4.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>The next step is −5: −5 + (−5) = −10</span></div></div><div class=\"g4-sim\" id=\"g7-s1901\"><h4>🎮 Through Zero</h4><p class=\"how\">Find the constant difference and the next two terms.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(/[−–—]/g, '-').replace(/^\\+/, '').replace(',', '.'); return /^-?(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const n = rnd(2, 12) * (rnd(0, 2) ? -1 : 1), k = rnd(1, 4), a = -n * k + (n < 0 ? 1 : -1) * rnd(0, 3), v = Array.from({ length: 6 }, (_, i) => a + i * n); return { k: n + '/' + a, n, v, w: [n * 100, v[4] * 100, v[5] * 100] }; }\"},\"inpn\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"text\\\" autocomplete=\\\"off\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"z\":{\"__fn\":\"n => (n < 0 ? '−' : '') + String(Math.abs(n)).replace('.', ',').replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ')\"},\"zb\":{\"__fn\":\"n => n < 0 ? '(−' + String(-n).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ') + ')' : String(n).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ')\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\" style=\\\"font-size:26px\\\">' + d.v.slice(0, 4).map(L.z).join('; ') + '; A; B</div>' + L.inpn(0, L.f(0)) + L.inpn(1, 'A =') + L.inpn(2, 'B =')\"},\"err\":{\"__fn\":\"(i, d, L) => i ? L.f(2, L.z(d.v[2 + i]), L.zb(d.n)) : L.f(1, L.z(d.v[1]), L.zb(d.v[0]))\"},\"ok\":{\"__fn\":\"(d, L) => L.f(3, L.z(d.n), d.v.map(L.z).join('; '))\"},\"ask\":\"Does the pattern go up or down?\",\"t\":[\"Constant difference\",\"Work out {0} − {1}. Going down gives a negative difference.\",\"{0} + {1}\",\"Correct! Add {0} every time: {1}\"]}), document.getElementById('g7-s1901')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>A sequence of negative numbers can go up: −20; −15; −10 is increasing, even though 20; 15; 10 is decreasing.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "What is the next term? 8; 5; 2; −1; …",
     "answer": "−4",
     "topic": "Patterns that go below zero"
    },
    {
     "type": "mc",
     "text": "What is the constant difference? −17; −11; −5; 1; …",
     "options": [
      "6",
      "5",
      "−16",
      "−6"
     ],
     "answer": 0,
     "topic": "Patterns that go below zero"
    },
    {
     "type": "input",
     "text": "What is the next term? −3; −10; −17; −24; …",
     "answer": "−31",
     "topic": "Patterns that go below zero"
    },
    {
     "type": "input",
     "text": "One term is missing: 11; …; −5; −13. What is it?",
     "answer": "3",
     "topic": "Patterns that go below zero"
    },
    {
     "type": "mc",
     "text": "What is the next term? 10; 9; 7; 4; 0; …",
     "options": [
      "−1",
      "−4",
      "−6",
      "−5"
     ],
     "answer": 3,
     "topic": "Patterns that go below zero"
    },
    {
     "type": "input",
     "text": "The rule is: term = 20 − 6n. What is term 10?",
     "answer": "−40",
     "topic": "Patterns that go below zero"
    },
    {
     "type": "mc",
     "text": "Which rule gives −3; −1; 1; 3 for n = 1, 2, 3, 4?",
     "options": [
      "2n − 1",
      "−2n − 1",
      "2n − 5",
      "n − 4"
     ],
     "answer": 2,
     "topic": "Patterns that go below zero"
    },
    {
     "type": "input",
     "text": "A sequence starts at 50 and goes down by 7 every time. What is the first negative term?",
     "answer": "−6",
     "topic": "Patterns that go below zero"
    }
   ]
  },
  {
   "id": 1902,
   "chapter": 19,
   "name": "Inputs and outputs",
   "fullName": "Tables, flow diagrams and formulas with integers",
   "lesson": {
    "heading": "Tables, flow diagrams and formulas with integers",
    "sub": "Chapter 19 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/robot.webp\" srcset=\"/assets/stickers/robot@2x.webp 2x\" alt=\"\"><p>A robot has one rule: subtract 8. Give it 10 and it gives 2. Give it 3 and it gives −5. Give it −4 and it gives −12. Now both the <strong>input</strong> and the <strong>output</strong> can be negative.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 One rule, four ways to say it</div><p><strong>In words:</strong> subtract 8 from the input<br><strong>Formula:</strong> y = x − 8<br><strong>Flow diagram:</strong> x → − 8 → y<br><strong>Table:</strong><div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">x</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−4</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">0</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">3</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">10</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">y</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−12</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−8</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−5</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">2</td></tr></table></div></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Find an input</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>y = x − 8 and the output is −20. What was the input?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Go backwards: do the opposite of − 8.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>−20 + 8 = −12, so x = −12. Check: −12 − 8 = −20 ✓</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Two operations</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>y = 3x − 10 with x = 2</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>3 × 2 − 10 = 6 − 10 = −4</span></div></div><div class=\"g4-sim\" id=\"g7-s1902\"><h4>🎮 Robot Rules</h4><p class=\"how\">Use the formula to find the missing numbers.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(/[−–—]/g, '-').replace(/^\\+/, '').replace(',', '.'); return /^-?(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const t = rnd(0, 2), m = rnd(2, 5), c = t === 2 ? rnd(8, 20) : rnd(3, 12), g = v => t === 0 ? v + c : t === 1 ? v - c : m * v - c; let x; do x = t === 2 ? [0, 1, rnd(2, 4), rnd(5, 8)] : [-rnd(8, 15), -rnd(3, 7), rnd(0, 2), rnd(3, 9)]; while (new Set(x).size < 4); return { k: t + '/' + c, t, m, c, x, y: x.map(g), f: ['x + ' + c, 'x − ' + c, m + 'x − ' + c][t], w: [g(x[1]) * 100, g(x[2]) * 100, x[3] * 100] }; }\"},\"inpn\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"text\\\" autocomplete=\\\"off\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"tab\":{\"__fn\":\"rows => '<div style=\\\"overflow-x:auto;margin:8px 0\\\"><table style=\\\"border-collapse:collapse\\\">' + rows.map(r => '<tr>' + r.map((c, j) => '<' + (j ? 'td' : 'th') + ' style=\\\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:' + (j ? 600 : 800) + '\\\">' + c + '</' + (j ? 'td' : 'th') + '>').join('') + '</tr>').join('') + '</table></div>'\"},\"z\":{\"__fn\":\"n => (n < 0 ? '−' : '') + String(Math.abs(n)).replace('.', ',').replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ')\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\" style=\\\"font-size:26px\\\">y = ' + d.f + '</div>' + L.tab([['x', L.z(d.x[0]), L.z(d.x[1]), L.z(d.x[2]), 'C'], ['y', L.z(d.y[0]), 'A', 'B', L.z(d.y[3])]]) + L.inpn(0, 'A =') + L.inpn(1, 'B =') + L.inpn(2, 'C =')\"},\"err\":{\"__fn\":\"(i, d, L) => i < 2 ? (d.t === 2 ? L.f(0, d.m, d.x[1 + i], d.c) : L.f(1, L.z(d.x[1 + i]), d.t ? '−' : '+', d.c)) : L.f(d.t === 0 ? 2 : d.t === 1 ? 3 : 4, L.z(d.y[3]), d.c, d.m)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(5, L.z(d.x[3]), L.z(d.y[3]))\"},\"ask\":\"Write the x-value in the place of x.\",\"t\":[\"{0} × {1} − {2}\",\"{0} {1} {2}\",\"Go backwards: {0} − {1}\",\"Go backwards: {0} + {1}\",\"Go backwards: {0} + {1}, then ÷ {2}\",\"Correct! If x = {0}, then y = {1}.\"]}), document.getElementById('g7-s1902')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>To find an input, go backwards through the rule and use inverse operations.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "y = x + 5. What is y if x = −9?",
     "answer": "−4",
     "topic": "Inputs and outputs"
    },
    {
     "type": "mc",
     "text": "y = x − 6. What is y if x = 2?",
     "options": [
      "−8",
      "−4",
      "8",
      "4"
     ],
     "answer": 1,
     "topic": "Inputs and outputs"
    },
    {
     "type": "input",
     "text": "y = 4x − 15. What is y if x = 3?",
     "answer": "−3",
     "topic": "Inputs and outputs"
    },
    {
     "type": "mc",
     "text": "Which formula fits the table?<div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">x</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−5</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−1</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">0</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">4</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">y</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−8</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−4</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−3</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1</td></tr></table></div>",
     "options": [
      "y = 2x − 3",
      "y = x − 3",
      "y = x + 3",
      "y = 3x"
     ],
     "answer": 1,
     "topic": "Inputs and outputs"
    },
    {
     "type": "input",
     "text": "y = x + 12 and the output is 5. What is the input?",
     "answer": "−7",
     "topic": "Inputs and outputs"
    },
    {
     "type": "input",
     "text": "y = 2x − 30. For which input is the output −10?",
     "answer": "10",
     "topic": "Inputs and outputs"
    },
    {
     "type": "mc",
     "text": "Which description does <strong>not</strong> match the others?",
     "options": [
      "subtract the input from 4",
      "y = x − 4",
      "subtract 4 from the input",
      "y = x + (−4)"
     ],
     "answer": 0,
     "topic": "Inputs and outputs"
    },
    {
     "type": "input",
     "text": "In the table y = ax − b. What is b?<div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">x</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">0</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">2</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">3</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">y</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−9</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−4</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">6</td></tr></table></div>",
     "answer": "9",
     "topic": "Inputs and outputs"
    }
   ]
  },
  {
   "id": 1903,
   "chapter": 19,
   "name": "Expressions with integers",
   "fullName": "Algebraic expressions and substitution with integers",
   "lesson": {
    "heading": "Algebraic expressions and substitution with integers",
    "sub": "Chapter 19 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/horse.webp\" srcset=\"/assets/stickers/horse@2x.webp 2x\" alt=\"\"><p>“The temperature is t °C now. Tonight it will be 12 degrees colder.” In algebra: t − 12. If t = 9, the night will be 9 − 12 = −3 °C. If t = −2, it will be −2 − 12 = −14 °C. One expression for every day!</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Use brackets when you substitute</div><p>Find the value of a − b if a = −3 and b = −8.<br>1. Put every negative number in brackets: (−3) − (−8)<br>2. Change the subtraction: −3 + 8<br>3. Work it out: −3 + 8 = <strong>5</strong><br>The letters are variables. A number such as 12 in t − 12 is a constant.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Two variables</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Find 5p − q if p = 2 and q = −6.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>5 × 2 − (−6)</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>10 + 6 = 16</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ From words to algebra</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>“A diver is at d metres and goes 15 m deeper”: d − 15</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>“My balance is b rand and I put in R200”: b + 200</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>With b = −80: −80 + 200 = 120</span></div></div><div class=\"g4-sim\" id=\"g7-s1903\"><h4>🎮 Put It in Brackets</h4><p class=\"how\">Put the values of p and q into every expression.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(/[−–—]/g, '-').replace(/^\\+/, '').replace(',', '.'); return /^-?(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const p = -rnd(2, 12), q = rnd(2, 12), m = rnd(2, 6); return { k: p + '/' + q, p, q, m, w: [(p + q) * 100, (p - q) * 100, (m * q - p) * 100] }; }\"},\"inpn\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"text\\\" autocomplete=\\\"off\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"z\":{\"__fn\":\"n => (n < 0 ? '−' : '') + String(Math.abs(n)).replace('.', ',').replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ')\"},\"zb\":{\"__fn\":\"n => n < 0 ? '(−' + String(-n).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ') + ')' : String(n).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ')\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\" style=\\\"font-size:28px\\\">p = ' + L.z(d.p) + ', q = ' + d.q + '</div>' + L.inpn(0, 'p + q =') + L.inpn(1, 'p − q =') + L.inpn(2, d.m + 'q − p =')\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.z(d.p) + ' + ' + d.q : i === 1 ? L.f(0, L.z(d.p), d.q) : L.f(1, d.m, d.q, L.z(d.p), -d.p)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(2, d.w.map(v => L.z(v / 100)).join('; '))\"},\"ask\":\"Write brackets around a negative number.\",\"t\":[\"{0} − {1}: start at {0} and go {1} to the left.\",\"{0} × {1} − ({2}) is the same as {0} × {1} + {3}.\",\"Correct! The values are {0}.\"]}), document.getElementById('g7-s1903')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>A letter can hide a negative number. If x = −4, then −x means “the opposite of x”, and that is 4.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "What is n + 6 if n = −10?",
     "answer": "−4",
     "topic": "Expressions with integers"
    },
    {
     "type": "mc",
     "text": "The temperature is t °C. It gets 5 degrees colder. Which expression gives the new temperature?",
     "options": [
      "−5t",
      "t + 5",
      "5 − t",
      "t − 5"
     ],
     "answer": 3,
     "topic": "Expressions with integers"
    },
    {
     "type": "input",
     "text": "What is a − b if a = 4 and b = −7?",
     "answer": "11",
     "topic": "Expressions with integers"
    },
    {
     "type": "mc",
     "text": "What is 2c − 9 if c = 1?",
     "options": [
      "−11",
      "12",
      "−7",
      "7"
     ],
     "answer": 2,
     "topic": "Expressions with integers"
    },
    {
     "type": "input",
     "text": "What is x + y + 10 if x = −8 and y = −5?",
     "answer": "−3",
     "topic": "Expressions with integers"
    },
    {
     "type": "input",
     "text": "What is m² − k if m = 3 and k = 20?",
     "answer": "−11",
     "topic": "Expressions with integers"
    },
    {
     "type": "mc",
     "text": "p = −6. Which expression has the biggest value?",
     "options": [
      "p + 4",
      "p − 4",
      "4 − p",
      "p + 0"
     ],
     "answer": 2,
     "topic": "Expressions with integers"
    },
    {
     "type": "input",
     "text": "a = −2 and a + b = −9. What is a − b?",
     "answer": "5",
     "topic": "Expressions with integers"
    }
   ]
  },
  {
   "id": 1904,
   "chapter": 19,
   "name": "Number sentences with integers",
   "fullName": "Writing and solving number sentences with integers",
   "lesson": {
    "heading": "Writing and solving number sentences with integers",
    "sub": "Chapter 19 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/rocket.webp\" srcset=\"/assets/stickers/rocket@2x.webp 2x\" alt=\"\"><p>The countdown for a rocket runs from −10 to 0. Now the clock shows −4. How many seconds have passed? Write −10 + x = −4 and ask: what must I add to −10 to get −4?</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Solve by inspection</div><p><strong>x + 9 = 2:</strong> what plus 9 is 2? x = −7, because −7 + 9 = 2 ✓<br><strong>x − 4 = −6:</strong> what minus 4 is −6? x = −2, because −2 − 4 = −6 ✓<br><strong>3 − x = 8:</strong> 3 minus what is 8? x = −5, because 3 − (−5) = 8 ✓<br>If you do not see it, draw a number line or try a number and improve it.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Trial and improvement: 3x − 20 = −5</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Try x = 2: 3 × 2 − 20 = −14, too small</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Try x = 6: 3 × 6 − 20 = −2, too big</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Try x = 5: 3 × 5 − 20 = −5 ✓</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ From a story</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>At noon it was x °C. By midnight it was 13 degrees colder: −4 °C.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>x − 13 = −4</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>9 − 13 = −4, so x = 9: it was 9 °C at noon.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Two number sentences at once</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>x + y = 1 and x − y = 7. What are x and y?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Try pairs with a sum of 1 and look at the difference.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>2 and −1: 2 − (−1) = 3, too small</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>3 and −2: 3 − (−2) = 5, too small</span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>4 and −3: 4 − (−3) = 7 ✓ So x = 4 and y = −3.</span></div></div><div class=\"g4-sim\" id=\"g7-s1904\"><h4>🎮 Solve and Check</h4><p class=\"how\">Which integer makes each sentence true? Every sentence has its own x.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(/[−–—]/g, '-').replace(/^\\+/, '').replace(',', '.'); return /^-?(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const x = rnd(-9, -1), a = rnd(2, 12), y = rnd(-9, 6), c = rnd(2, 12), v = rnd(-9, 9) || -3, f = rnd(-5, 9); return { k: x + '/' + y, x, a, b: x + a, y, c, e: y - c, v, f, g: f - v, w: [x * 100, y * 100, v * 100] }; }\"},\"inpn\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"text\\\" autocomplete=\\\"off\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"z\":{\"__fn\":\"n => (n < 0 ? '−' : '') + String(Math.abs(n)).replace('.', ',').replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ')\"},\"zb\":{\"__fn\":\"n => n < 0 ? '(−' + String(-n).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ') + ')' : String(n).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ')\"},\"show\":{\"__fn\":\"(d, L) => ['x + ' + d.a + ' = ' + L.z(d.b), 'x − ' + d.c + ' = ' + L.z(d.e), L.z(d.f) + ' − x = ' + L.z(d.g)].map((s, i) => L.inpn(i, '<strong>' + s + '</strong>', '', 80)).join('')\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(0, d.a, L.z(d.b)) : i === 1 ? L.f(1, d.c, L.z(d.e)) : L.f(d.v < 0 ? 2 : 3, L.z(d.f), L.z(d.g))\"},\"ok\":{\"__fn\":\"(d, L) => L.f(4, L.zb(d.x) + ' + ' + d.a + ' = ' + L.z(d.b), L.zb(d.y) + ' − ' + d.c + ' = ' + L.z(d.e), L.z(d.f) + ' − ' + L.zb(d.v) + ' = ' + L.z(d.g))\"},\"ask\":\"Put your answer back to check it.\",\"t\":[\"What plus {0} is {1}? On the number line, go {0} to the left from {1}.\",\"What minus {0} is {1}? On the number line, go {0} to the right from {1}.\",\"You subtract x from {0} and the answer {1} is bigger. So x must be negative.\",\"From {0} you go down to {1}. How far is that?\",\"Correct! {0}; {1}; {2}\"]}), document.getElementById('g7-s1904')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>If you subtract a number and the answer gets bigger, that number was negative.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Solve: x + 8 = 3",
     "answer": "−5",
     "altAnswers": [
      "x = −5"
     ],
     "topic": "Number sentences with integers"
    },
    {
     "type": "mc",
     "text": "Solve: x − 2 = −9",
     "options": [
      "11",
      "−7",
      "−11",
      "7"
     ],
     "answer": 1,
     "topic": "Number sentences with integers"
    },
    {
     "type": "input",
     "text": "Solve: −6 + x = 10",
     "answer": "16",
     "altAnswers": [
      "x = 16"
     ],
     "topic": "Number sentences with integers"
    },
    {
     "type": "input",
     "text": "Solve: 5 − x = 9",
     "answer": "−4",
     "altAnswers": [
      "x = −4"
     ],
     "topic": "Number sentences with integers"
    },
    {
     "type": "mc",
     "text": "“The balance was x rand. After spending R90 it was −R35.” Which number sentence fits?",
     "options": [
      "x − 90 = −35",
      "x − 35 = 90",
      "x + 90 = −35",
      "90 − x = −35"
     ],
     "answer": 0,
     "topic": "Number sentences with integers"
    },
    {
     "type": "input",
     "text": "Solve: 2x − 11 = −3",
     "answer": "4",
     "altAnswers": [
      "x = 4"
     ],
     "topic": "Number sentences with integers"
    },
    {
     "type": "mc",
     "text": "For which number sentence is x = −3 the answer?",
     "options": [
      "5 − x = 2",
      "x − 5 = −2",
      "x + 5 = 8",
      "x − 5 = −8"
     ],
     "answer": 3,
     "topic": "Number sentences with integers"
    },
    {
     "type": "input",
     "text": "x and y are integers. x + y = −2 and x − y = 8. What is y?",
     "answer": "−5",
     "topic": "Number sentences with integers"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 19,
  "chapterName": "Patterns and Algebra with Integers",
  "topics": [
   {
    "name": "Patterns that go below zero",
    "questions": [
     {
      "num": "1",
      "text": "Write the next three terms and the constant difference.",
      "parts": [
       {
        "label": "a)",
        "text": "6; 2; −2; …",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "−40; −29; −18; …",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "−1; −16; −31; …",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Term = 12 − 5n",
      "parts": [
       {
        "label": "a)",
        "text": "Write the first four terms.",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "What is term 30?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Which term is −48?",
        "marks": 2
       }
      ]
     },
     {
      "num": "3",
      "text": "Make your own pattern that starts at 4 and has only negative terms after that.",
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
    "name": "Inputs and outputs",
    "questions": [
     {
      "num": "4",
      "text": "Copy and complete.",
      "parts": [
       {
        "label": "a)",
        "text": "y = x − 10<div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">x</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−6</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">0</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">7</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">☐</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">y</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">☐</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">☐</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">☐</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−1</td></tr></table></div>",
        "marks": 4
       },
       {
        "label": "b)",
        "text": "y = 5x − 8<div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">x</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">0</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">4</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">☐</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">y</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">☐</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">☐</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">☐</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">22</td></tr></table></div>",
        "marks": 4
       }
      ]
     },
     {
      "num": "5",
      "text": "Write the rule y = x + (−7) in words, and draw its flow diagram.",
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
    "name": "Expressions with integers",
    "questions": [
     {
      "num": "6",
      "text": "Find the value if r = −5, s = 3 and t = −12.",
      "parts": [
       {
        "label": "a)",
        "text": "r + s",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "r − t",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "4s + t",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "s − r − 10",
        "marks": 2
       }
      ]
     },
     {
      "num": "7",
      "text": "A submarine is at d metres. Write an expression.",
      "parts": [
       {
        "label": "a)",
        "text": "It rises 30 m.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "It goes down 45 m.",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Where is it after both moves if d = −100?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Number sentences with integers",
    "questions": [
     {
      "num": "8",
      "text": "Solve and check.",
      "parts": [
       {
        "label": "a)",
        "text": "x + 14 = 6",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "x − 7 = −7",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "−3 − x = 1",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "4x − 25 = −1",
        "marks": 2
       }
      ]
     },
     {
      "num": "9",
      "text": "Write a number sentence and solve it.",
      "parts": [
       {
        "label": "a)",
        "text": "A number plus 20 is −5.",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "A lift went up 9 floors and is now at floor 6. Where did it start?",
        "marks": 2
       }
      ]
     },
     {
      "num": "10",
      "text": "Write a story for x − 8 = −2.",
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
  "chapter": 19,
  "chapterName": "Chapter 19 — Patterns and Algebra with Integers",
  "topics": [
   {
    "name": "Patterns that go below zero",
    "answers": [
     {
      "num": "Q1a",
      "ans": "−6; −10; −14",
      "note": "difference −4"
     },
     {
      "num": "Q1b",
      "ans": "−7; 4; 15",
      "note": "difference 11"
     },
     {
      "num": "Q1c",
      "ans": "−46; −61; −76",
      "note": "difference −15"
     },
     {
      "num": "Q2a",
      "ans": "7; 2; −3; −8",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "−138",
      "note": "12 − 5 × 30 = −138"
     },
     {
      "num": "Q2c",
      "ans": "term 12",
      "note": "12 − 60 = −48; 60 ÷ 5 = 12"
     },
     {
      "num": "Q3",
      "ans": "for example 4; −1; −6; −11 (difference −5)",
      "note": ""
     }
    ]
   },
   {
    "name": "Inputs and outputs",
    "answers": [
     {
      "num": "Q4a",
      "ans": "y = −16; −10; −3 and x = 9",
      "note": ""
     },
     {
      "num": "Q4b",
      "ans": "y = −8; −3; 12 and x = 6",
      "note": "22 + 8 = 30; 30 ÷ 5 = 6"
     },
     {
      "num": "Q5",
      "ans": "Add −7 to the input, or: subtract 7 from the input. x → − 7 → y",
      "note": ""
     }
    ]
   },
   {
    "name": "Expressions with integers",
    "answers": [
     {
      "num": "Q6a",
      "ans": "−2",
      "note": "−5 + 3 = −2"
     },
     {
      "num": "Q6b",
      "ans": "7",
      "note": "−5 − (−12) = 7"
     },
     {
      "num": "Q6c",
      "ans": "0",
      "note": "4 × 3 + (−12) = 0"
     },
     {
      "num": "Q6d",
      "ans": "−2",
      "note": "3 − (−5) = 8; 8 − 10 = −2"
     },
     {
      "num": "Q7a",
      "ans": "d + 30",
      "note": ""
     },
     {
      "num": "Q7b",
      "ans": "d − 45",
      "note": ""
     },
     {
      "num": "Q7c",
      "ans": "−115 m",
      "note": "−100 + 30 = −70; −70 − 45 = −115"
     }
    ]
   },
   {
    "name": "Number sentences with integers",
    "answers": [
     {
      "num": "Q8a",
      "ans": "x = −8",
      "note": "−8 + 14 = 6"
     },
     {
      "num": "Q8b",
      "ans": "x = 0",
      "note": "0 − 7 = −7"
     },
     {
      "num": "Q8c",
      "ans": "x = −4",
      "note": "−3 − (−4) = 1"
     },
     {
      "num": "Q8d",
      "ans": "x = 6",
      "note": "4 × 6 − 25 = −1"
     },
     {
      "num": "Q9a",
      "ans": "x + 20 = −5; x = −25",
      "note": ""
     },
     {
      "num": "Q9b",
      "ans": "x + 9 = 6; floor −3",
      "note": "−3 + 9 = 6"
     },
     {
      "num": "Q10",
      "ans": "for example: The temperature dropped 8 degrees to −2 °C. At first it was 6 °C.",
      "note": ""
     }
    ]
   }
  ]
 }
});
