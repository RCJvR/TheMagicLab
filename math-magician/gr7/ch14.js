// Math Magician — Grade 7, Chapter 14 (Algebraic Expressions and Number Sentences)
// Generated from one bilingual source (scripts/math-gr7/gen_ch14.js); edit both languages there.
MathMagician.registerChapter(14, {
 "topics": [
  {
   "id": 1401,
   "chapter": 14,
   "name": "Variables and constants",
   "fullName": "Algebraic language: variables and constants",
   "lesson": {
    "heading": "Algebraic language: variables and constants",
    "sub": "Chapter 14 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/child.webp\" srcset=\"/assets/stickers/child@2x.webp 2x\" alt=\"\"><p>Sipho is x years old. His mother is x + 25 years old. Every birthday x changes, but the 25 never does. In algebra, x is a <strong>variable</strong> and 25 is a <strong>constant</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 The words you need</div><p><strong>Variable:</strong> a letter for a number that can change or that you do not know yet<br><strong>Constant:</strong> a number that stays the same<br><strong>Expression:</strong> numbers, letters and operations without an equal sign, for example 3n + 1<br><strong>Formula:</strong> a rule with an equal sign, for example P = 4s</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 How we write it</div><p><div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">We write</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">5n</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">ab</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">n²</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">n ÷ 4</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">It means</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">5 × n</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">a × b</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">n × n</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">n divided by 4</td></tr></table></div>We leave out the × sign. The number comes before the letter: 5n, not n5. We write n, not 1n.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Read the rule 2n − 1</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>n is the variable: it stands for the position of a term.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>2 and 1 are constants.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>n = 1, 2, 3, 4 gives the terms 1; 3; 5; 7.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>So 2n − 1 describes the odd numbers.</span></div></div><div class=\"g4-sim\" id=\"g7-s1401\"><h4>🎮 Read the Algebra</h4><p class=\"how\">Say what every part of the expression does.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const t = rnd(0, 3), m = rnd(2, 9), v = t === 2 ? m * rnd(2, 8) : rnd(2, 9), c = t === 1 ? m * v + rnd(1, 30) : rnd(2, 30), L = 'xnptk'[rnd(0, 4)], f = [m + L + ' + ' + c, c + ' − ' + m + L, L + ' ÷ ' + m + ' + ' + c, L + '² + ' + c][t], y = [m * v + c, c - m * v, v / m + c, v * v + c][t]; return { k: t + '-' + c, t, m, c, v, L, f, w: [c * 100, (t === 1 ? 1 : t === 0 ? 1 : t === 2 ? 2 : 3) * 100, y * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"sel\":{\"__fn\":\"(i, t, opts) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><select class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" style=\\\"width:auto;min-width:92px;padding:8px 4px\\\"><option value=\\\"\\\">?</option>' + opts.map((o, k) => '<option value=\\\"' + (k + 1) + '\\\">' + o + '</option>').join('') + '</select></label>'\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\" style=\\\"font-size:30px\\\">' + d.f + '</div>' + L.inp(0, L.f(0)) + L.sel(1, L.f(1, d.L), [L.f(2, d.m), L.f(3, d.m), L.f(4)]) + L.inp(2, L.f(5, d.L, d.v))\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(6) : i === 1 ? L.f(7 + d.t, d.m + d.L, d.m, d.L) : L.f(11, d.v, d.L)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(12, d.L, d.v, d.w[2] / 100)\"},\"ask\":\"Which part changes, and which part stays the same?\",\"t\":[\"Number that is added, or that you subtract from\",\"What happens to {0}?\",\"multiplied by {0}\",\"divided by {0}\",\"multiplied by itself\",\"Value if {0} = {1}\",\"Look for the number that stands alone, without the letter.\",\"{0} is a short way to write {1} × {2}.\",\"{0} is a short way to write {1} × {2}.\",\"÷ {1} means divide by {1}.\",\"The small 2 means {2} × {2}.\",\"Write {0} in the place of {1}. Multiply or divide first, then add or subtract.\",\"Correct! If {0} = {1}, the value is {2}.\"]}), document.getElementById('g7-s1401')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>A letter stands for a number, not for a thing. In 3a the a is not “apples”; it is how many apples or what one apple costs.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "What is the variable in 7 + 3k?",
     "options": [
      "k",
      "+",
      "7",
      "3"
     ],
     "answer": 0,
     "topic": "Variables and constants"
    },
    {
     "type": "mc",
     "text": "Which one means 6 × y?",
     "options": [
      "6 + y",
      "y⁶",
      "66y",
      "6y"
     ],
     "answer": 3,
     "topic": "Variables and constants"
    },
    {
     "type": "mc",
     "text": "A taxi ride costs 15 + 12d rand for d kilometres. What does the 15 mean?",
     "options": [
      "the distance",
      "the total price",
      "the fixed amount, R15",
      "the price per km"
     ],
     "answer": 2,
     "topic": "Variables and constants"
    },
    {
     "type": "input",
     "text": "A boy is x years old and his mother is x + 25. How old is she when he is 11?",
     "answer": "36",
     "topic": "Variables and constants"
    },
    {
     "type": "input",
     "text": "How many different variables are in 4a + 3b + a + 9?",
     "answer": "2",
     "topic": "Variables and constants"
    },
    {
     "type": "mc",
     "text": "The rule for a sequence is 5n − 2. Which sequence is it?",
     "options": [
      "5; 10; 15",
      "3; 8; 13",
      "5; 3; 1",
      "7; 12; 17"
     ],
     "answer": 1,
     "topic": "Variables and constants"
    },
    {
     "type": "input",
     "text": "What is the difference between n² and 2n if n = 9?",
     "answer": "63",
     "topic": "Variables and constants"
    },
    {
     "type": "input",
     "text": "For which value of n, apart from 0, are n² and 2n equal?",
     "answer": "2",
     "topic": "Variables and constants"
    }
   ]
  },
  {
   "id": 1402,
   "chapter": 14,
   "name": "Writing expressions",
   "fullName": "From words to algebraic expressions",
   "lesson": {
    "heading": "From words to algebraic expressions",
    "sub": "Chapter 14 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/guitar.webp\" srcset=\"/assets/stickers/guitar@2x.webp 2x\" alt=\"\"><p>A ticket for a concert costs p rand. What do 4 tickets cost? Nobody has told you the price, but you can still write the answer: <strong>4p</strong> rand.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Words and signs</div><p><div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Words</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">Expression</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">7 more than x</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">x + 7</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">7 less than x</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">x − 7</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">x less than 7</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">7 − x</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">7 times x</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">7x</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">x shared by 7</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">x ÷ 7</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">the square of x, plus 7</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">x² + 7</td></tr></table></div>Be careful: “7 less than x” starts with x.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Build it step by step</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A pencil costs p rand and a pen costs R3 more.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The pen costs p + 3 rand.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Two pens cost 2 × (p + 3) rand. You need brackets, because the whole price is doubled.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Not sure? Use a number first</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>There are n learners in a class and 4 are absent. How many are here?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>With 30 learners it is 30 − 4 = 26.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>So with n learners it is n − 4.</span></div></div><div class=\"g4-sim\" id=\"g7-s1402\"><h4>🎮 Say It in Algebra</h4><p class=\"how\">Choose the expression that fits every sentence.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const c = rnd(3, 12), E = ['x + ' + c, 'x − ' + c, c + ' − x', c + 'x', 'x ÷ ' + c, 'x² + ' + c], mix = n => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; }, o = mix(6), p = mix(6).slice(0, 3); return { k: c + '-' + p, c, p, o: o.map(i => E[i]), e: p.map(i => E[i]), w: p.map(i => (o.indexOf(i) + 1) * 100) }; }\"},\"sel\":{\"__fn\":\"(i, t, opts) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><select class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" style=\\\"width:auto;min-width:92px;padding:8px 4px\\\"><option value=\\\"\\\">?</option>' + opts.map((o, k) => '<option value=\\\"' + (k + 1) + '\\\">' + o + '</option>').join('') + '</select></label>'\"},\"show\":{\"__fn\":\"(d, L) => d.p.map((p, i) => L.sel(i, L.f(p, d.c), d.o)).join('')\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(6 + d.p[i], d.c)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(12) + ' ' + d.e.join('; ')\"},\"ask\":\"Try it with a number first, for example x = 20.\",\"t\":[\"A dog weighs x kg. A bigger dog weighs {0} kg more.\",\"You have x rand and spend {0} rand.\",\"A {0} m rope loses a piece of x m.\",\"One bag holds x oranges. {0} bags hold …\",\"{0} friends share x sweets equally.\",\"Multiply x by itself and add {0}.\",\"“More” means add.\",\"Start with x and take {0} away.\",\"Start with {0} and take x away.\",\"{0} equal groups of x\",\"Share x into {0} equal parts.\",\"x × x is x². Then add {0}.\",\"Correct!\"]}), document.getElementById('g7-s1402')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>x − 7 and 7 − x are not the same. Test x = 10: 10 − 7 = 3, but 7 − 10 does not give a counting number.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Which expression means “9 more than y”?",
     "options": [
      "9y",
      "y + 9",
      "y − 9",
      "y⁹"
     ],
     "answer": 1,
     "topic": "Writing expressions"
    },
    {
     "type": "mc",
     "text": "Which expression means “5 less than m”?",
     "options": [
      "m − 5",
      "5 − m",
      "5m",
      "m ÷ 5"
     ],
     "answer": 0,
     "topic": "Writing expressions"
    },
    {
     "type": "mc",
     "text": "A bus has b seats. How many seats do 6 buses have?",
     "options": [
      "b + 6",
      "b ÷ 6",
      "6 − b",
      "6b"
     ],
     "answer": 3,
     "topic": "Writing expressions"
    },
    {
     "type": "mc",
     "text": "A rectangle is w cm wide and 4 cm longer than that. Which expression gives its length?",
     "options": [
      "4w",
      "w − 4",
      "w + 4",
      "4 − w"
     ],
     "answer": 2,
     "topic": "Writing expressions"
    },
    {
     "type": "mc",
     "text": "Which expression means “add 2 to n, then multiply by 5”?",
     "options": [
      "2n + 5",
      "n + 10",
      "5 × (n + 2)",
      "5n + 2"
     ],
     "answer": 2,
     "topic": "Writing expressions"
    },
    {
     "type": "input",
     "text": "Thandi has t rand. Her brother has R20 more than double her money. How much does he have if t = 45, in rand?",
     "answer": "110",
     "topic": "Writing expressions"
    },
    {
     "type": "mc",
     "text": "A plank is L cm long. You saw off 30 cm and cut the rest into 4 equal pieces. How long is one piece?",
     "options": [
      "L − 30 ÷ 4",
      "(L − 30) ÷ 4",
      "L ÷ 4 − 30",
      "4 × (L − 30)"
     ],
     "answer": 1,
     "topic": "Writing expressions"
    },
    {
     "type": "input",
     "text": "Three numbers follow on each other: n, n + 1 and n + 2. What is their sum if n = 48?",
     "answer": "147",
     "topic": "Writing expressions"
    }
   ]
  },
  {
   "id": 1403,
   "chapter": 14,
   "name": "Substitution",
   "fullName": "Finding the value of an expression by substitution",
   "lesson": {
    "heading": "Finding the value of an expression by substitution",
    "sub": "Chapter 14 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/bicycle.webp\" srcset=\"/assets/stickers/bicycle@2x.webp 2x\" alt=\"\"><p>In soccer the coach takes one player off and puts another player in the same place. In algebra you take the letter out and put a number in its place. That is <strong>substitution</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Three steps</div><p>Find the value of 3a + 2b if a = 5 and b = 4.<br>1. Write the hidden × signs: 3 × a + 2 × b<br>2. Put the numbers in: 3 × 5 + 2 × 4<br>3. Use the order of operations: 15 + 8 = <strong>23</strong></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Squares and cubes</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Find 2n² + 1 if n = 3.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Only the n is squared: 2 × 3 × 3 + 1</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>18 + 1 = 19</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Formulas are expressions too</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The area of a triangle is A = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> × b × h.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>If b = 8 cm and h = 4,5 cm, then A = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> × 8 × 4,5 = 18 cm²</span></div></div><div class=\"g4-sim\" id=\"g7-s1403\"><h4>🎮 Swap the Letters</h4><p class=\"how\">Put the values of a and b into every expression.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const a = rnd(3, 9), b = rnd(2, 9), m = rnd(2, 6), n = rnd(2, 5); return { k: a + '-' + b, a, b, m, n, E: [m + 'a + ' + n + 'b', 'ab', n + 'a² − b'], S: [m + ' × ' + a + ' + ' + n + ' × ' + b, a + ' × ' + b, n + ' × ' + a + ' × ' + a + ' − ' + b], w: [(m * a + n * b) * 100, a * b * 100, (n * a * a - b) * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\" style=\\\"font-size:28px\\\">a = ' + d.a + ', b = ' + d.b + '</div>' + d.E.map((e, i) => L.inp(i, e + ' =')).join('')\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(i, d.S[i])\"},\"ok\":{\"__fn\":\"(d, L) => L.f(3, d.w[0] / 100, d.w[1] / 100, d.w[2] / 100)\"},\"ask\":\"Write the hidden × signs first.\",\"t\":[\"That is {0}. Multiply before you add.\",\"ab means a × b: {0}\",\"Only a is multiplied by itself: {0}\",\"Correct! The values are {0}, {1} and {2}.\"]}), document.getElementById('g7-s1403')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>If a = 5 and b = 4, then ab is 5 × 4 = 20. It is never 54.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "What is 6n if n = 7?",
     "answer": "42",
     "topic": "Substitution"
    },
    {
     "type": "mc",
     "text": "What is x + 13 if x = 8?",
     "options": [
      "21",
      "813",
      "104",
      "5"
     ],
     "answer": 0,
     "topic": "Substitution"
    },
    {
     "type": "input",
     "text": "What is 4a − b if a = 9 and b = 11?",
     "answer": "25",
     "topic": "Substitution"
    },
    {
     "type": "mc",
     "text": "What is 3m² if m = 4?",
     "options": [
      "19",
      "144",
      "24",
      "48"
     ],
     "answer": 3,
     "topic": "Substitution"
    },
    {
     "type": "input",
     "text": "What is 10p + q if p = 2,5 and q = 0,75?",
     "answer": "25,75",
     "topic": "Substitution"
    },
    {
     "type": "input",
     "text": "y = x³ + 2x. What is y if x = 5?",
     "answer": "135",
     "topic": "Substitution"
    },
    {
     "type": "mc",
     "text": "Which expression has the biggest value if n = 10?",
     "options": [
      "n + 50",
      "200 ÷ n",
      "8n + 5",
      "n²"
     ],
     "answer": 3,
     "topic": "Substitution"
    },
    {
     "type": "input",
     "text": "a + b = 12 and ab = 35. Both are whole numbers and a is bigger than b. What is 2a + b?",
     "answer": "19",
     "topic": "Substitution"
    }
   ]
  },
  {
   "id": 1404,
   "chapter": 14,
   "name": "Writing number sentences",
   "fullName": "Number sentences that describe a problem",
   "lesson": {
    "heading": "Number sentences that describe a problem",
    "sub": "Chapter 14 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/ice-cream.webp\" srcset=\"/assets/stickers/ice-cream@2x.webp 2x\" alt=\"\"><p>You buy 3 ice creams and a R12 drink. Together they cost R87. What does one ice cream cost? Turn the story into a <strong>number sentence</strong>, and half of the work is done: 3x + 12 = 87.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 From story to sentence</div><p>1. Choose a letter for what you do not know: let x be the price of one ice cream.<br>2. Write what happens: 3 ice creams cost 3x, and the drink adds 12.<br>3. Say what it is equal to: <strong>3x + 12 = 87</strong><br>4. Solve: 87 − 12 = 75 and 75 ÷ 3 = 25, so x = 25<br>5. Check with the story: 3 × 25 + 12 = 87 ✓</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Read a number sentence</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>200 − 4x = 60</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>It can say: you had R200, bought 4 equal items and have R60 left.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>The 4 items cost 200 − 60 = 140, so one costs 140 ÷ 4 = 35.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ A rectangle</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The area is 24 cm² and the length is 8 cm.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Formula: l × b = A, so 8b = 24</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>8 × 3 = 24, so b = 3 cm</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Two unknown numbers</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Thandi and Sam have R70 together. Sam has R20 more than Thandi.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Let x be Thandi's money in rand. Then Sam has x + 20.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Together: x + x + 20 = 70</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>70 − 20 = 50 and that is two equal parts: 50 ÷ 2 = 25, so x = 25</span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>Thandi has R25 and Sam has 25 + 20 = 45, so R45. Check: 25 + 45 = 70 ✓</span></div></div><div class=\"g4-sim\" id=\"g7-s1404\"><h4>🎮 Story to Sentence</h4><p class=\"how\">Choose the number sentence that tells the story. Then find x.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const t = rnd(0, 3), m = rnd(3, 9), x = t === 3 ? rnd(6, 25) : rnd(5, 30), c = t === 2 ? m * x + rnd(5, 40) : t === 3 ? rnd(2, 9) : rnd(11, 60), T = t < 2 ? m * x + c : t === 2 ? c - m * x : m * (x + c), O = [m + 'x + ' + c + ' = ' + T, c + ' − ' + m + 'x = ' + T, m + ' × (x + ' + c + ') = ' + T, c + 'x + ' + m + ' = ' + T], g = t < 2 ? 0 : t - 1, r = rnd(0, 3), o = O.map((_, i) => O[(i + r) % 4]); return { k: t + '-' + m, t, m, c, x, T, o, s: O[g], w: [(o.indexOf(O[g]) + 1) * 100, x * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"sel\":{\"__fn\":\"(i, t, opts) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><select class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" style=\\\"width:auto;min-width:92px;padding:8px 4px\\\"><option value=\\\"\\\">?</option>' + opts.map((o, k) => '<option value=\\\"' + (k + 1) + '\\\">' + o + '</option>').join('') + '</select></label>'\"},\"show\":{\"__fn\":\"(d, L) => '<p>' + L.f(d.t, d.m, d.c, d.T) + '</p>' + L.sel(0, L.f(4), d.o) + L.inp(1, 'x =')\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(d.t < 2 ? 5 : d.t + 4, d.m, d.c) : L.f(d.t < 2 ? 8 : d.t + 7, d.T, d.c, d.m)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(11, d.s, d.x)\"},\"ask\":\"What is x in this story?\",\"t\":[\"You buy {0} pens of x rand each and a book of R{1}. You pay R{2}.\",\"A plant is {1} cm tall. It grows x cm every week. After {0} weeks it is {2} cm tall.\",\"You have R{1}. You buy {0} cool drinks of x rand each and have R{2} left.\",\"{0} boxes are packed the same: each has x apples and {1} pears. There are {2} pieces of fruit.\",\"Number sentence\",\"{0} equal parts of x, and then {1} is added.\",\"You start with {1} and take {0} equal parts of x away.\",\"Every box has x + {1} pieces, and there are {0} boxes. Use brackets.\",\"{0} − {1}, then ÷ {2}\",\"You spent {1} − {0}. Divide that by {2}.\",\"One box has {0} ÷ {2} pieces. Then − {1}.\",\"Correct! {0} is true if x = {1}.\"]}), document.getElementById('g7-s1404')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Always say what the letter stands for, with its unit: “Let x be the price of one pen in rand.”</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "A number plus 14 is 33. Which number sentence says this?",
     "options": [
      "x − 14 = 33",
      "14x = 33",
      "x + 14 = 33",
      "x + 33 = 14"
     ],
     "answer": 2,
     "topic": "Writing number sentences"
    },
    {
     "type": "mc",
     "text": "5 equal boxes weigh 40 kg. Which number sentence says this if one box weighs x kg?",
     "options": [
      "x ÷ 5 = 40",
      "5x = 40",
      "40x = 5",
      "x + 5 = 40"
     ],
     "answer": 1,
     "topic": "Writing number sentences"
    },
    {
     "type": "input",
     "text": "4 tickets and R30 for parking cost R270. What does one ticket cost, in rand?",
     "answer": "60",
     "topic": "Writing number sentences"
    },
    {
     "type": "mc",
     "text": "Which story belongs to x ÷ 6 = 12?",
     "options": [
      "6 friends share x sweets and get 12 each",
      "6 bags have x sweets each, 12 altogether",
      "You have x sweets and eat 6; 12 are left",
      "12 friends share 6 sweets"
     ],
     "answer": 0,
     "topic": "Writing number sentences"
    },
    {
     "type": "input",
     "text": "A candle is 24 cm long and burns 3 cm every hour. After how many hours is it 9 cm long?",
     "answer": "5",
     "topic": "Writing number sentences"
    },
    {
     "type": "mc",
     "text": "A rectangle is 4,5 cm long and 2 cm wide. Which number sentence gives its area?",
     "options": [
      "4,5 × 2 = 9",
      "2 × (4,5 + 2) = 13",
      "4,5 + 2 = 6,5",
      "4,5 ÷ 2 = 2,25"
     ],
     "answer": 0,
     "topic": "Writing number sentences"
    },
    {
     "type": "input",
     "text": "Lebo is x years old. Her dad is 4 times as old. Together they are 60. How old is her dad?",
     "answer": "48",
     "topic": "Writing number sentences"
    },
    {
     "type": "input",
     "text": "Two numbers differ by 8 and their sum is 50. What is the bigger number?",
     "answer": "29",
     "topic": "Writing number sentences"
    }
   ]
  },
  {
   "id": 1405,
   "chapter": 14,
   "name": "Solving number sentences",
   "fullName": "Solving by inspection and by trial and improvement",
   "lesson": {
    "heading": "Solving by inspection and by trial and improvement",
    "sub": "Chapter 14 · Topic 5",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/owl.webp\" srcset=\"/assets/stickers/owl@2x.webp 2x\" alt=\"\"><p>x + 4 = 7. You can see the answer at once: x is 3. That is solving by <strong>inspection</strong>. If you cannot see it, try a number, check it and <strong>improve</strong> it.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Inspection: ask a question</div><p><strong>x + 4 = 7:</strong> what plus 4 is 7? x = 3<br><strong>2x = 30:</strong> 2 times what is 30? x = 15<br><strong>3x + 5 = 26:</strong> cover 3x with your hand. What plus 5 is 26? It is 21. Now 3 times what is 21? x = 7<br><strong>x² = 49:</strong> what times itself is 49? x = 7</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Trial and improvement</div><p>Solve x² + x = 72.<div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Try x</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">x² + x</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">Verdict</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">5</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">25 + 5 = 30</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">too small</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">9</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">81 + 9 = 90</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">too big</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">8</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">64 + 8 = 72</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">✓</td></tr></table></div>So x = 8.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Always check</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Solve 60 ÷ x = 12.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>60 divided by what is 12? x = 5</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Check: 60 ÷ 5 = 12 ✓</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ What kind of number may x be?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>2x = 7 has no answer if x must be a natural number (1, 2, 3 …).</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>If fractions are allowed, x = <span style=\"white-space:nowrap;font-weight:800\">3<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span></span>, because 2 × <span style=\"white-space:nowrap;font-weight:800\">3<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span></span> = 7.</span></div></div><div class=\"g4-sim\" id=\"g7-s1405\"><h4>🎮 Find the Mystery Number</h4><p class=\"how\">Which number makes each sentence true? Every sentence has its own x.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const a = rnd(4, 30), b = rnd(8, 40), m = rnd(2, 9), x = rnd(3, 12), c = rnd(2, 20), e = rnd(0, 2) ? 2 : 3, z = e === 2 ? rnd(3, 12) : rnd(2, 5), k = rnd(1, 9); return { k: a + '-' + x, a, b, m, x, c, e, z, K: k, A: a + b, B: m * x + c, C: z ** e + k, w: [a * 100, x * 100, z * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"show\":{\"__fn\":\"(d, L) => ['x + ' + d.b + ' = ' + d.A, d.m + 'x + ' + d.c + ' = ' + d.B, (d.e === 2 ? 'x² + ' : 'x³ + ') + d.K + ' = ' + d.C].map((s, i) => L.inp(i, '<strong>' + s + '</strong>', '', 80)).join('')\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(0, d.b, d.A) : i === 1 ? L.f(1, d.c, d.B, d.m) : L.f(d.e, d.K, d.C)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(4, d.a, d.x, d.z)\"},\"ask\":\"The answers are natural numbers.\",\"t\":[\"What plus {0} is {1}?\",\"What plus {0} is {1}? That is {2}x. Then divide by {2}.\",\"What plus {0} is {1}? Which number times itself gives that?\",\"What plus {0} is {1}? Which number gives that if you write it three times and multiply?\",\"Correct! x is {0}, {1} and {2}.\"]}), document.getElementById('g7-s1405')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Put your answer back into the number sentence. If both sides are equal, you are right.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Solve: x + 19 = 45",
     "answer": "26",
     "altAnswers": [
      "x = 26"
     ],
     "topic": "Solving number sentences"
    },
    {
     "type": "mc",
     "text": "Solve: 9x = 63",
     "options": [
      "x = 54",
      "x = 72",
      "x = 567",
      "x = 7"
     ],
     "answer": 3,
     "topic": "Solving number sentences"
    },
    {
     "type": "input",
     "text": "Solve: 4x − 6 = 30",
     "answer": "9",
     "altAnswers": [
      "x = 9"
     ],
     "topic": "Solving number sentences"
    },
    {
     "type": "input",
     "text": "Solve: x² = 121, where x is a natural number",
     "answer": "11",
     "altAnswers": [
      "x = 11"
     ],
     "topic": "Solving number sentences"
    },
    {
     "type": "mc",
     "text": "Solve: x ÷ 8 + 3 = 10",
     "options": [
      "x = 104",
      "x = 7",
      "x = 56",
      "x = 80"
     ],
     "answer": 2,
     "topic": "Solving number sentences"
    },
    {
     "type": "input",
     "text": "Solve: x³ + 4 = 68",
     "answer": "4",
     "altAnswers": [
      "x = 4"
     ],
     "topic": "Solving number sentences"
    },
    {
     "type": "mc",
     "text": "Which number sentence has no answer if x must be a natural number?",
     "options": [
      "x² = 36",
      "2x = 11",
      "x + 7 = 15",
      "3x = 15"
     ],
     "answer": 1,
     "topic": "Solving number sentences"
    },
    {
     "type": "input",
     "text": "Use trial and improvement to solve x² + 3x = 180.",
     "answer": "12",
     "altAnswers": [
      "x = 12"
     ],
     "topic": "Solving number sentences"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 14,
  "chapterName": "Algebraic Expressions and Number Sentences",
  "topics": [
   {
    "name": "Variables and constants",
    "questions": [
     {
      "num": "1",
      "text": "Write without × where you can.",
      "parts": [
       {
        "label": "a)",
        "text": "8 × p",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "a × b × 4",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "t × t + 6",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "1 × m",
        "marks": 1
       }
      ]
     },
     {
      "num": "2",
      "text": "A gym costs K = 150 + 20v rand a month for v visits.",
      "parts": [
       {
        "label": "a)",
        "text": "Which letters are variables?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "What does the 20 mean?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "What does a month with 8 visits cost?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Writing expressions",
    "questions": [
     {
      "num": "3",
      "text": "Write an expression.",
      "parts": [
       {
        "label": "a)",
        "text": "12 more than k",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "k shared by 12",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "three times k, minus 8",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "add 1 to k, then multiply by itself",
        "marks": 2
       }
      ]
     },
     {
      "num": "4",
      "text": "An adult pays a rand and a child pays c rand to enter a park.",
      "parts": [
       {
        "label": "a)",
        "text": "Write an expression for 2 adults and 3 children.",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "What do they pay if a = 60 and c = 25?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "What does the expression 10c + 50 tell you?",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Substitution",
    "questions": [
     {
      "num": "5",
      "text": "Find the value if p = 6 and q = 2.",
      "parts": [
       {
        "label": "a)",
        "text": "5p + 3q",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "pq + 7",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "p² − q³",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "p ÷ q + <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span>",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "Distance = speed × time, or d = st.",
      "parts": [
       {
        "label": "a)",
        "text": "Find d if s = 80 km/h and t = 2,5 h.",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Copy and complete the table for s = 15.<div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">t</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">2</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">3</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">4</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">d</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\"> </td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\"> </td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\"> </td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\"> </td></tr></table></div>",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Writing number sentences",
    "questions": [
     {
      "num": "7",
      "text": "Write a number sentence with x. Then solve it.",
      "parts": [
       {
        "label": "a)",
        "text": "Half of a number is 37.",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "8 equal tiles make a row of 2 m (200 cm).",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "You save R45 a week and already have R120. When do you have R480?",
        "marks": 3
       }
      ]
     },
     {
      "num": "8",
      "text": "Write a story for 5x + 10 = 85 and solve it.",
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
    "name": "Solving number sentences",
    "questions": [
     {
      "num": "9",
      "text": "Solve by inspection and check.",
      "parts": [
       {
        "label": "a)",
        "text": "x − 17 = 25",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "7x + 2 = 51",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "100 ÷ x = 25",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "0,5x = 8",
        "marks": 2
       }
      ]
     },
     {
      "num": "10",
      "text": "Use trial and improvement. Make a table.",
      "parts": [
       {
        "label": "a)",
        "text": "x² − x = 110",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "x³ + x = 222",
        "marks": 3
       }
      ]
     },
     {
      "num": "11",
      "text": "y = x² + 1",
      "parts": [
       {
        "label": "a)",
        "text": "Find y if x = 3.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Find x if y = 170.",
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
  "chapterName": "Chapter 14 — Algebraic Expressions and Number Sentences",
  "topics": [
   {
    "name": "Variables and constants",
    "answers": [
     {
      "num": "Q1a",
      "ans": "8p",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "4ab",
      "note": ""
     },
     {
      "num": "Q1c",
      "ans": "t² + 6",
      "note": ""
     },
     {
      "num": "Q1d",
      "ans": "m",
      "note": ""
     },
     {
      "num": "Q2a",
      "ans": "K and v",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "Every visit costs R20.",
      "note": ""
     },
     {
      "num": "Q2c",
      "ans": "R310",
      "note": "150 + 20 × 8 = 310"
     }
    ]
   },
   {
    "name": "Writing expressions",
    "answers": [
     {
      "num": "Q3a",
      "ans": "k + 12",
      "note": ""
     },
     {
      "num": "Q3b",
      "ans": "k ÷ 12",
      "note": ""
     },
     {
      "num": "Q3c",
      "ans": "3k − 8",
      "note": ""
     },
     {
      "num": "Q3d",
      "ans": "(k + 1)²",
      "note": ""
     },
     {
      "num": "Q4a",
      "ans": "2a + 3c",
      "note": ""
     },
     {
      "num": "Q4b",
      "ans": "R195",
      "note": "2 × 60 + 3 × 25 = 195"
     },
     {
      "num": "Q4c",
      "ans": "For example: 10 children and R50 extra, such as parking",
      "note": ""
     }
    ]
   },
   {
    "name": "Substitution",
    "answers": [
     {
      "num": "Q5a",
      "ans": "36",
      "note": "5 × 6 + 3 × 2 = 36"
     },
     {
      "num": "Q5b",
      "ans": "19",
      "note": "6 × 2 + 7 = 19"
     },
     {
      "num": "Q5c",
      "ans": "28",
      "note": "36 − 8 = 28"
     },
     {
      "num": "Q5d",
      "ans": "<span style=\"white-space:nowrap;font-weight:800\">3<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span></span>",
      "note": "6 ÷ 2 + <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> = <span style=\"white-space:nowrap;font-weight:800\">3<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span></span>"
     },
     {
      "num": "Q6a",
      "ans": "200 km",
      "note": "80 × 2,5 = 200"
     },
     {
      "num": "Q6b",
      "ans": "15; 30; 45; 60",
      "note": ""
     }
    ]
   },
   {
    "name": "Writing number sentences",
    "answers": [
     {
      "num": "Q7a",
      "ans": "x ÷ 2 = 37; x = 74",
      "note": ""
     },
     {
      "num": "Q7b",
      "ans": "8x = 200; x = 25 cm",
      "note": ""
     },
     {
      "num": "Q7c",
      "ans": "45x + 120 = 480; 8 weeks",
      "note": "480 − 120 = 360; 360 ÷ 45 = 8"
     },
     {
      "num": "Q8",
      "ans": "x = 15",
      "note": "85 − 10 = 75; 75 ÷ 5 = 15"
     }
    ]
   },
   {
    "name": "Solving number sentences",
    "answers": [
     {
      "num": "Q9a",
      "ans": "x = 42",
      "note": "42 − 17 = 25"
     },
     {
      "num": "Q9b",
      "ans": "x = 7",
      "note": "7 × 7 + 2 = 51"
     },
     {
      "num": "Q9c",
      "ans": "x = 4",
      "note": "100 ÷ 4 = 25"
     },
     {
      "num": "Q9d",
      "ans": "x = 16",
      "note": "0,5 × 16 = 8"
     },
     {
      "num": "Q10a",
      "ans": "x = 11",
      "note": "11 × 11 − 11 = 110"
     },
     {
      "num": "Q10b",
      "ans": "x = 6",
      "note": "216 + 6 = 222"
     },
     {
      "num": "Q11a",
      "ans": "10",
      "note": "3 × 3 + 1 = 10"
     },
     {
      "num": "Q11b",
      "ans": "13",
      "note": "170 − 1 = 169 = 13 × 13"
     }
    ]
   }
  ]
 }
});
