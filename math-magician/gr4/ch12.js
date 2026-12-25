// Math Magician — Grade 4, Chapter 12 (Patterns and Input-Output)
// Generated from one bilingual source (scripts/math-gr4/gen_ch12.js); edit both languages there.
MathMagician.registerChapter(12, {
 "topics": [
  {
   "id": 1201,
   "chapter": 12,
   "name": "Number sequences",
   "fullName": "Number sequences: add or subtract the same number",
   "lesson": {
    "heading": "Number sequences: add or subtract the same number",
    "sub": "Chapter 12 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/snail.webp\" srcset=\"/assets/stickers/snail@2x.webp 2x\" alt=\"\"><p>A <strong>sequence</strong> is a list of numbers that follow a <strong>rule</strong>. Find the rule and you can find any number in the list.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Constant difference</div><p>In many sequences we <strong>add</strong> or <strong>subtract</strong> the same number every time. Find it by working out how much each number changes: the change from one number to the next is the same all along.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Write the next 3 numbers and the rule</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>4 ; 7 ; 10 ; … Each number is 3 more than the one before: 7 − 4 = 3 and 10 − 7 = 3.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Rule: <strong>add 3</strong>. Next: 10 + 3 = <strong>13</strong>, then <strong>16</strong>, then <strong>19</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>36 ; 32 ; 28 ; … The numbers get smaller by 4. Rule: <strong>subtract 4</strong>. Next: <strong>24 ; 20 ; 16</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Describe the rule in your own words</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>3 ; 6 ; 9 ; … \"Add 3 each time.\" You can also say: \"These are the multiples of 3\", or \"count in 3s\".</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>11 ; 22 ; 33 ; … \"Add 11 each time\", or \"the multiples of 11\".</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Always check your rule with EVERY number you are given, not only the first two.</span></div></div><div class=\"g4-sim\" id=\"g4-s1201\"><h4>🎮 Rule Finder</h4><p class=\"how\">Find the rule that makes the sequence. When your rule works, the next three numbers appear.</p><div class=\"g4-stage\" data-k=\"stage\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"plus\" style=\"font-size:24px;min-width:46px;padding:6px 10px\">+</button><button class=\"g4-btn ghost\" data-k=\"minus\" style=\"font-size:24px;min-width:46px;padding:6px 10px\">−</button><button class=\"g4-btn ghost\" data-k=\"down\" aria-label=\"smaller\">◀</button><span class=\"g4-big\" data-k=\"rule\" style=\"min-width:56px;text-align:center\"></span><button class=\"g4-btn ghost\" data-k=\"up\" aria-label=\"bigger\">▶</button></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"try\">Try my rule</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4;\n  const out = q(root, 'out'), st = q(root, 'stage');\n  let seq = [], op = '+', step = 1, tried = false, good = false;\n  const app = v => op === '+' ? v + step : v - step;\n  function draw() {\n    const W = 98; let g = '';\n    for (let i = 0; i < 6; i++) {\n      const x = 14 + i * (W + 6), known = i < 3, show = known || good;\n      g += '<rect x=\"' + x + '\" y=\"70\" width=\"' + W + '\" height=\"64\" rx=\"12\" fill=\"' + (known ? 'rgba(59,130,246,.18)' : good ? 'rgba(34,197,94,.22)' : 'rgba(148,163,184,.08)') + '\" stroke=\"' + (known ? '#3b82f6' : good ? '#22c55e' : '#64748b') + '\" stroke-width=\"2.5\"/>';\n      g += '<text x=\"' + (x + W / 2) + '\" y=\"115\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"900\" fill=\"currentColor\" font-family=\"sans-serif\">' + (show ? seq[i] : '?') + '</text>';\n      if (tried && i < (good ? 5 : 2)) {\n        const ok = app(seq[i]) === seq[i + 1], c = ok ? '#22c55e' : '#f43f5e', x2 = x + W + 6;\n        g += '<path d=\"M' + (x + W / 2) + ' 66 Q' + (x + W / 2 + (W + 6) / 2) + ' 20 ' + (x2 + W / 2) + ' 66\" fill=\"none\" stroke=\"' + c + '\" stroke-width=\"3\"/>';\n        g += '<text x=\"' + (x + W + 3) + '\" y=\"34\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"900\" fill=\"' + c + '\" font-family=\"sans-serif\">' + op + step + '</text>';\n      }\n    }\n    st.innerHTML = '<svg viewBox=\"0 0 640 140\" role=\"img\" aria-label=\"' + L.aria + '\">' + g + '</svg>';\n    q(root, 'rule').innerHTML = op + ' ' + step;\n    q(root, 'plus').setAttribute('aria-pressed', op === '+'); q(root, 'minus').setAttribute('aria-pressed', op === '−');\n  }\n  function fresh() {\n    const d = rnd(2, 12), down = rnd(0, 2) === 0;\n    let a = down ? rnd(5 * d + 1, 5 * d + 60) : rnd(0, 2) === 0 ? d : rnd(1, 40);\n    seq = Array.from({ length: 6 }, (_, i) => down ? a - i * d : a + i * d);\n    tried = false; good = false; step = 1; op = '+';\n    out.className = 'g4-out'; out.innerHTML = L.ask; draw();\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    const k = t.dataset.k;\n    if (k === 'new') return fresh();\n    if (good && k !== 'new') return;\n    if (k === 'plus') op = '+'; else if (k === 'minus') op = '−';\n    else if (k === 'up') step = Math.min(20, step + 1); else if (k === 'down') step = Math.max(1, step - 1);\n    if (k !== 'try') { tried = false; out.className = 'g4-out'; out.innerHTML = L.ask; draw(); return; }\n    tried = true;\n    const bad = [0, 1].find(i => app(seq[i]) !== seq[i + 1]);\n    good = bad === undefined;\n    draw();\n    out.className = 'g4-out ' + (good ? 'good' : 'bad');\n    out.innerHTML = good ? L.yes(op, step, seq[3], seq[4], seq[5]) : L.no(seq[bad], op, step, app(seq[bad]), seq[bad + 1]);\n  });\n  fresh();\n})(__rev({\"aria\":\"A number sequence\",\"ask\":\"Choose + or − and set the number, then tap Try my rule.\",\"yes\":{\"__fn\":\"(o, s, a, b, c) => 'Your rule works! The rule is <b>' + o + ' ' + s + '</b> each time, so the next three numbers are <b>' + a + ' ; ' + b + ' ; ' + c + '</b>.'\"},\"no\":{\"__fn\":\"(x, o, s, got, want) => 'Not this rule: ' + x + ' ' + o + ' ' + s + ' = ' + got + ', but the next number is ' + want + '. Look at how much the numbers change, and try again.'\"}}), document.getElementById('g4-s1201')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Write the change between each pair of numbers above the sequence (+3, +3, +3). If the changes are all the same, the rule is to add (or subtract) that number.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "What is the next number?<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">5 ; 9 ; 13 ; …</div>",
     "answer": "17",
     "topic": "Number sequences"
    },
    {
     "type": "input",
     "text": "Write the next three numbers. (Type them like 5; 6; 7.)<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">58 ; 53 ; 48 ; …</div>",
     "answer": "43; 38; 33",
     "topic": "Number sequences"
    },
    {
     "type": "mc",
     "text": "Which rule describes this sequence?<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">3 ; 6 ; 9 ; 12 ; …</div>",
     "options": [
      "add 3",
      "multiply by 3",
      "subtract 3",
      "add 6"
     ],
     "answer": 0,
     "topic": "Number sequences"
    },
    {
     "type": "input",
     "text": "Write the next three numbers. (Type them like 5; 6; 7.)<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">12 ; 24 ; 36 ; …</div>",
     "answer": "48; 60; 72",
     "topic": "Number sequences"
    },
    {
     "type": "input",
     "text": "What is the next number?<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">100 ; 93 ; 86 ; …</div>",
     "answer": "79",
     "topic": "Number sequences"
    },
    {
     "type": "input",
     "text": "What is the missing number?<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0\">8 ; __ ; 20 ; 26</div>",
     "answer": "14",
     "topic": "Number sequences"
    },
    {
     "type": "input",
     "text": "The sequence 5 ; 10 ; 15 ; 20 ; … carries on. What is the 10th number?<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">5 ; 10 ; 15 ; 20 ; …</div>",
     "answer": "50",
     "topic": "Number sequences"
    },
    {
     "type": "input",
     "text": "Lebo has R20 in her money box. She adds R5 every week. How much money is in the box after 6 weeks?",
     "answer": "R50",
     "topic": "Number sequences"
    }
   ]
  },
  {
   "id": 1202,
   "chapter": 12,
   "name": "Other number patterns",
   "fullName": "Other number patterns: doubling, growing gaps and more",
   "lesson": {
    "heading": "Other number patterns: doubling, growing gaps and more",
    "sub": "Chapter 12 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/rabbit.webp\" srcset=\"/assets/stickers/rabbit@2x.webp 2x\" alt=\"\"><p>Not every pattern adds the same number. Some numbers <strong>double</strong>, some gaps <strong>grow</strong>, and some numbers are made from the numbers before them.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Look for the rule</div><p>First look at the <strong>gaps</strong> (differences) between the numbers. If the gaps are not the same, check whether each number is <strong>double</strong> (or 3 times) the one before, whether the gaps <strong>grow</strong> in a pattern, or whether each number is the <strong>sum of the two before</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Four kinds of patterns</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>1 ; 2 ; 4 ; 8 ; … each number is <strong>doubled</strong>: next 16, 32, 64.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>1 ; 2 ; 4 ; 7 ; 11 ; … the gaps are 1, 2, 3, 4: they <strong>grow by 1</strong>. Next gap 5: 11 + 5 = 16.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>1 ; 1 ; 2 ; 3 ; 5 ; … <strong>add the two numbers before</strong>: 3 + 5 = 8, then 5 + 8 = 13.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>64 ; 32 ; 16 ; … each number is <strong>halved</strong>: next 8, 4, 2.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Why we write the rule</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>1 ; 2 ; 4 ; … could be doubling (next 8) OR gaps growing by 1 (next 7).</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>With only three numbers, both rules fit. So always write down the rule you used.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>With more numbers you can tell: 1 ; 2 ; 4 ; 8 is doubling, and 1 ; 2 ; 4 ; 7 has growing gaps.</span></div></div><div class=\"g4-sim\" id=\"g4-s1202\"><h4>🎮 Pattern Detective</h4><p class=\"how\">These patterns do not add the same number each time. Find the next number.</p><div class=\"g4-stage\" data-k=\"stage\"></div><div class=\"g4-row\" data-k=\"opts\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"gaps\" aria-pressed=\"false\">Show the gaps</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, shuffle } = window.G4;\n  const out = q(root, 'out'), st = q(root, 'stage'), opts = q(root, 'opts');\n  const TYPES = ['dbl', 'fib', 'grow', 'half', 'tri3', 'grow', 'dbl', 'fib'];\n  let t = '', s = [], nx = 0, gaps = false, done = false, turn = rnd(0, 7);\n  function draw() {\n    const n = s.length + 1, W = Math.min(98, 600 / n - 8); let g = '';\n    for (let i = 0; i < n; i++) {\n      const x = 14 + i * (W + 8), last = i === n - 1, show = !last || done;\n      g += '<rect x=\"' + x + '\" y=\"62\" width=\"' + W + '\" height=\"60\" rx=\"12\" fill=\"' + (last ? (done ? 'rgba(34,197,94,.22)' : 'rgba(245,158,11,.16)') : 'rgba(59,130,246,.18)') + '\" stroke=\"' + (last ? (done ? '#22c55e' : '#f59e0b') : '#3b82f6') + '\" stroke-width=\"2.5\"/>';\n      g += '<text x=\"' + (x + W / 2) + '\" y=\"103\" text-anchor=\"middle\" font-size=\"' + (W < 80 ? 28 : 32) + '\" font-weight=\"900\" fill=\"currentColor\" font-family=\"sans-serif\">' + (show ? (last ? nx : s[i]) : '?') + '</text>';\n      if (gaps && i < n - 2) {\n        const d = s[i + 1] - s[i];\n        g += '<path d=\"M' + (x + W / 2) + ' 58 Q' + (x + W + 4) + ' 12 ' + (x + W * 1.5 + 8) + ' 58\" fill=\"none\" stroke=\"#a78bfa\" stroke-width=\"3\"/><text x=\"' + (x + W + 4) + '\" y=\"30\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"900\" fill=\"#c4b5fd\" font-family=\"sans-serif\">' + (d >= 0 ? '+' : '−') + Math.abs(d) + '</text>';\n      }\n    }\n    st.innerHTML = '<svg viewBox=\"0 0 640 130\" role=\"img\" aria-label=\"' + L.aria + '\">' + g + '</svg>';\n  }\n  function fresh() {\n    t = TYPES[turn++ % TYPES.length];\n    if (t === 'dbl') { const a = rnd(1, 5); s = [a, 2 * a, 4 * a, 8 * a, 16 * a]; nx = 32 * a; }\n    if (t === 'half') { const a = rnd(1, 3) * 32; s = [a * 2, a, a / 2, a / 4, a / 8]; nx = a / 16; }\n    if (t === 'fib') { let a = rnd(1, 4), b = rnd(a, a + 3); s = [a, b]; while (s.length < 5) s.push(s[s.length - 1] + s[s.length - 2]); nx = s[3] + s[4]; }\n    if (t === 'grow') { const a = rnd(1, 15), g0 = rnd(1, 3); s = [a]; for (let i = 0; i < 4; i++) s.push(s[i] + g0 + i); nx = s[4] + g0 + 4; }\n    if (t === 'tri3') { const a = rnd(1, 3); s = [a, 3 * a, 9 * a, 27 * a]; nx = 81 * a; }\n    const last = s[s.length - 1], d = last - s[s.length - 2];\n    const set = new Set([nx]); [last + d, last + d + 1, nx + 1, nx - 1, last * 2, last + 2 * d].forEach(v => { if (set.size < 4 && v > 0 && Number.isInteger(v)) set.add(v); });\n    opts.innerHTML = shuffle([...set]).map(v => '<button class=\"g4-btn ghost\" data-v=\"' + v + '\" style=\"min-width:76px;font-size:20px\">' + v + '</button>').join('');\n    gaps = false; done = false; out.className = 'g4-out'; out.innerHTML = L.ask; draw();\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('[data-v]');\n    if (b && !done) {\n      const v = +b.getAttribute('data-v'), ok = v === nx, n = s.length;\n      if (ok) done = true;\n      b.style.borderColor = ok ? '#22c55e' : '#f43f5e';\n      out.className = 'g4-out ' + (ok ? 'good' : 'bad');\n      out.innerHTML = (ok ? L.right : L.tryAgain(v)) + (ok ? ' ' + L.why(t, s[n - 2], s[n - 1], nx) : '');\n      draw(); return;\n    }\n    const t2 = e.target.closest('button'); if (!t2) return;\n    if (t2.dataset.k === 'gaps') { gaps = !gaps; t2.setAttribute('aria-pressed', gaps); draw(); }\n    if (t2.dataset.k === 'new') { q(root, 'gaps').setAttribute('aria-pressed', 'false'); fresh(); }\n  });\n  fresh();\n})(__rev({\"aria\":\"A number pattern\",\"ask\":\"Which number comes next? Tap Show the gaps if you need a clue.\",\"right\":\"Correct!\",\"tryAgain\":{\"__fn\":\"v => v + ' does not fit. Look at the gaps, or try multiplying.'\"},\"why\":{\"__fn\":\"(t, p, l, n) => t === 'dbl' ? 'Each number is double the one before: ' + l + ' × 2 = ' + n + '.' : t === 'half' ? 'Each number is half of the one before: ' + l + ' ÷ 2 = ' + n + '.' : t === 'tri3' ? 'Each number is 3 times the one before: ' + l + ' × 3 = ' + n + '.' : t === 'fib' ? 'Add the two numbers before: ' + p + ' + ' + l + ' = ' + n + '.' : 'The gaps grow by 1 each time. The last gap was ' + (l - p) + ', so add ' + (l - p + 1) + ': ' + l + ' + ' + (l - p + 1) + ' = ' + n + '.'\"}}), document.getElementById('g4-s1202')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Gaps all the same: add or subtract. Gaps doubling too: the numbers double. Gaps growing by 1: add one more each time.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "What is the next number?<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">5 ; 10 ; 20 ; 40 ; …</div>",
     "answer": "80",
     "topic": "Other number patterns"
    },
    {
     "type": "input",
     "text": "What is the next number?<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">2 ; 2 ; 4 ; 6 ; 10 ; …</div>",
     "answer": "16",
     "topic": "Other number patterns"
    },
    {
     "type": "input",
     "text": "What is the next number?<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">5 ; 6 ; 8 ; 11 ; 15 ; …</div>",
     "answer": "20",
     "topic": "Other number patterns"
    },
    {
     "type": "input",
     "text": "What is the next number?<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">80 ; 40 ; 20 ; …</div>",
     "answer": "10",
     "topic": "Other number patterns"
    },
    {
     "type": "mc",
     "text": "Which rule describes this pattern?<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">2 ; 6 ; 18 ; 54 ; …</div>",
     "options": [
      "multiply by 2",
      "add 4",
      "add 12",
      "multiply by 3"
     ],
     "answer": 3,
     "topic": "Other number patterns"
    },
    {
     "type": "input",
     "text": "What is the next number?<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">3 ; 4 ; 6 ; 9 ; 13 ; …</div>",
     "answer": "18",
     "topic": "Other number patterns"
    },
    {
     "type": "mc",
     "text": "Which sequence follows the rule \"double the number each time\"?",
     "options": [
      "3 ; 5 ; 7 ; 9",
      "3 ; 4 ; 6 ; 9",
      "3 ; 6 ; 12 ; 24",
      "3 ; 6 ; 9 ; 12"
     ],
     "answer": 2,
     "topic": "Other number patterns"
    },
    {
     "type": "input",
     "text": "On day 1, one learner knows a secret. Every day, each learner who knows it tells one new learner, so the number who know doubles. How many learners know the secret on day 6?",
     "answer": "32",
     "topic": "Other number patterns"
    }
   ]
  },
  {
   "id": 1203,
   "chapter": 12,
   "name": "Geometric patterns",
   "fullName": "Geometric patterns: matchsticks, dots and tiles",
   "lesson": {
    "heading": "Geometric patterns: matchsticks, dots and tiles",
    "sub": "Chapter 12 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/bee.webp\" srcset=\"/assets/stickers/bee@2x.webp 2x\" alt=\"\"><p>Patterns can be made of shapes too. Count the parts of each picture and a number pattern appears.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Geometric pattern</div><p>In a <strong>geometric pattern</strong> each picture grows by the same rule. Count the matchsticks, dots or tiles in each picture, write the numbers in a <strong>table</strong>, and look for the rule.</p></div><svg viewBox=\"0 0 328 78\" style=\"display:block;width:100%;max-width:426px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(23.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"41.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 1</text><g transform=\"translate(106.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"142.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 2</text><g transform=\"translate(208.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"0.0\" x2=\"104.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"36.0\" x2=\"104.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"108.0\" y1=\"4.0\" x2=\"108.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"108.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"262.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 3</text></svg><div class=\"example-box\"><div class=\"example-box-title\">✏️ Squares of matchsticks</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Pattern 1 has 4 matchsticks, pattern 2 has 7, pattern 3 has 10.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Each new square shares one side, so it needs only <strong>3 more</strong> matchsticks.<table style=\"border-collapse:collapse;margin:12px auto;font-size:18px\"><tr><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">Pattern</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">1</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">2</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">3</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">4</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">5</td></tr><tr><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">Matchsticks</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">4</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">7</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">10</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">13</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">16</td></tr></table></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Rule in words: \"Start with 4 and add 3 for every new square.\"</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Squares of dots</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Pattern 1: 1 dot. Pattern 2: 2 rows of 2 = 4 dots. Pattern 3: 3 rows of 3 = 9 dots.<svg viewBox=\"0 0 388 112.4\" style=\"display:block;width:100%;max-width:505px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(32.2,60.8)\"><circle cx=\"8.8\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/></g><text x=\"41.0\" y=\"104.4\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 1</text><g transform=\"translate(123.4,43.2)\"><circle cx=\"8.8\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/></g><text x=\"141.0\" y=\"104.4\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 2</text><g transform=\"translate(214.6,25.6)\"><circle cx=\"8.8\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/></g><text x=\"241.0\" y=\"104.4\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 3</text><g transform=\"translate(306.0,8.0)\"><circle cx=\"8.8\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"61.6\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"61.6\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"61.6\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"61.6\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"61.6\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"61.6\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"61.6\" cy=\"61.6\" r=\"5.6\" fill=\"#3b82f6\"/></g><text x=\"341.2\" y=\"104.4\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 4</text></svg></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The gaps are 3, 5, 7: they grow by 2 each time.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Pattern 5 has 5 rows of 5 dots: 5 × 5 = <strong>25</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ A pattern far ahead, and working back</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Squares of matchsticks start with 4, and each new pattern adds 3. How many matchsticks are in pattern 15?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>From pattern 1 to pattern 15 there are 14 steps: 14 × 3 = 42. Then 4 + 42 = <strong>46</strong> matchsticks.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Which pattern has 34 matchsticks? Take away the first 4: 34 − 4 = 30. Then 30 ÷ 3 = 10 steps after pattern 1, so it is <strong>pattern 11</strong>.</span></div></div><div class=\"g4-sim\" id=\"g4-s1203\"><h4>🎮 Pattern Builder</h4><p class=\"how\">Predict how big a later pattern will be. Build the next pattern to check your thinking.</p><div data-k=\"goal\" style=\"font-size:19px;font-weight:700\"></div><div class=\"g4-stage\" data-k=\"stage\"></div><div data-k=\"count\" style=\"font-size:17px;font-weight:700\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"build\">Build the next pattern</button></div><div class=\"g4-row\"><input class=\"g4-input\" data-k=\"ans\" inputmode=\"numeric\" aria-label=\"Answer\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const out = q(root, 'out'), st = q(root, 'stage'), inp = q(root, 'ans');\n  const KINDS = ['sq', 'tri', 'dot', 'L'], CNT = { sq: n => 3 * n + 1, tri: n => 2 * n + 1, dot: n => n * n, L: n => 2 * n + 1 };\n  let kind = 'sq', m = 3, N = 5, turn = rnd(0, 3);\n  function draw() {\n    const from = Math.max(1, m - 2), ns = []; for (let i = from; i <= m; i++) ns.push(i);\n    st.innerHTML = L.pat(kind, ns, kind === 'dot' ? 34 : 38, L.patW);\n    q(root, 'count').innerHTML = L.counts(kind, ns.map(n => n + ' → ' + CNT[kind](n)).join(' · '));\n  }\n  function fresh() {\n    kind = KINDS[turn++ % 4]; m = 3; N = kind === 'dot' ? rnd(5, 6) : rnd(5, 8);\n    q(root, 'goal').innerHTML = L.goal(kind, N); inp.value = '';\n    q(root, 'build').disabled = false;\n    out.className = 'g4-out'; out.innerHTML = L.ask; draw();\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    const k = t.dataset.k;\n    if (k === 'new') fresh();\n    else if (k === 'build' && m < N) { m++; t.disabled = m >= N; out.className = 'g4-out'; out.innerHTML = L.built(m); draw(); }\n    else if (k === 'check') {\n      const v = num(inp.value), c = CNT[kind](N);\n      if (v === null) { out.className = 'g4-out bad'; out.innerHTML = L.empty; return; }\n      out.className = 'g4-out ' + (v === c ? 'good' : 'bad');\n      out.innerHTML = v === c ? L.yes(kind, N, c) : L.no(kind, v);\n    }\n  });\n  inp.addEventListener('keydown', e => { if (e.key === 'Enter') q(root, 'check').click(); });\n  fresh();\n})(__rev({\"pat\":{\"__fn\":\"function (kind, ns, u, lab) {\\n  u = u || 34; let g = '', X = 6; const H = [];\\n  const stick = (x1, y1, x2, y2) => '<line x1=\\\"' + x1.toFixed(1) + '\\\" y1=\\\"' + y1.toFixed(1) + '\\\" x2=\\\"' + x2.toFixed(1) + '\\\" y2=\\\"' + y2.toFixed(1) + '\\\" stroke=\\\"#d97706\\\" stroke-width=\\\"5\\\" stroke-linecap=\\\"round\\\"/><circle cx=\\\"' + x2.toFixed(1) + '\\\" cy=\\\"' + y2.toFixed(1) + '\\\" r=\\\"4.5\\\" fill=\\\"#dc2626\\\"/>';\\n  const cut = (a, b, p) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return stick(a[0] + dx / l * p, a[1] + dy / l * p, b[0] - dx / l * p, b[1] - dy / l * p); };\\n  const shapes = ns.map(n => {\\n    let s = '', w = 0, h = 0;\\n    if (kind === 'sq') { const P = (i, j) => [i * u, j * u]; for (let i = 0; i < n; i++) s += cut(P(i, 0), P(i + 1, 0), 4) + cut(P(i, 1), P(i + 1, 1), 4); for (let i = 0; i <= n; i++) s += cut(P(i, 0), P(i, 1), 4); w = n * u; h = u; }\\n    if (kind === 'tri') {\\n      const th = u * 0.866, B = i => [i * u, th], T = i => [u / 2 + i * u, 0];\\n      for (let k = 0; k < n; k++) s += k % 2 ? cut(T((k - 1) / 2), T((k + 1) / 2), 4) : cut(B(k / 2), B(k / 2 + 1), 4);\\n      for (let m = 0; m <= n; m++) s += m % 2 ? cut(T((m - 1) / 2), B((m + 1) / 2), 4) : cut(B(m / 2), T(m / 2), 4);\\n      w = Math.max(Math.ceil(n / 2) * u, u / 2 + Math.floor(n / 2) * u); h = th;\\n    }\\n    if (kind === 'dot') { const sp = u * 0.55; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += '<circle cx=\\\"' + (i * sp + sp / 2).toFixed(1) + '\\\" cy=\\\"' + (j * sp + sp / 2).toFixed(1) + '\\\" r=\\\"' + (sp * 0.32).toFixed(1) + '\\\" fill=\\\"#3b82f6\\\"/>'; w = n * sp; h = n * sp; }\\n    if (kind === 'L') { const t = u * 0.6, sq = (i, j, f) => '<rect x=\\\"' + (i * t) + '\\\" y=\\\"' + (j * t) + '\\\" width=\\\"' + t + '\\\" height=\\\"' + t + '\\\" fill=\\\"' + f + '\\\" stroke=\\\"#1e3a8a\\\" stroke-width=\\\"2\\\"/>'; for (let k = 0; k <= n; k++) s += sq(0, k, k === n ? '#f59e0b' : '#60a5fa'); for (let k = 1; k <= n; k++) s += sq(k, n, '#60a5fa'); w = (n + 1) * t; h = (n + 1) * t; }\\n    return { n: n, s: s, w: w, h: h };\\n  });\\n  const top = Math.max(...shapes.map(o => o.h));\\n  shapes.forEach(o => {\\n    const cw = Math.max(o.w, 70);\\n    g += '<g transform=\\\"translate(' + (X + (cw - o.w) / 2).toFixed(1) + ',' + (8 + top - o.h).toFixed(1) + ')\\\">' + o.s + '</g>';\\n    if (lab) g += '<text x=\\\"' + (X + cw / 2).toFixed(1) + '\\\" y=\\\"' + (top + 34) + '\\\" text-anchor=\\\"middle\\\" font-size=\\\"15\\\" font-weight=\\\"800\\\" fill=\\\"currentColor\\\" font-family=\\\"sans-serif\\\">' + lab + ' ' + o.n + '</text>';\\n    X += cw + 30;\\n  });\\n  return '<svg viewBox=\\\"0 0 ' + (X - 18).toFixed(0) + ' ' + (top + (lab ? 42 : 18)) + '\\\" style=\\\"display:block;width:100%;max-width:' + Math.min(560, (X - 18) * 1.3).toFixed(0) + 'px;margin:12px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\n}\"},\"patW\":\"Pattern\",\"counts\":{\"__fn\":\"(k, s) => (k === 'sq' || k === 'tri' ? 'Matchsticks: ' : k === 'dot' ? 'Dots: ' : 'Tiles: ') + s\"},\"goal\":{\"__fn\":\"(k, n) => 'How many ' + (k === 'sq' || k === 'tri' ? 'matchsticks' : k === 'dot' ? 'dots' : 'tiles') + ' are in <b>pattern ' + n + '</b>?'\"},\"ask\":\"Find the rule, or build more patterns and count. Type your answer and tap Check.\",\"built\":{\"__fn\":\"n => 'Pattern ' + n + ' is built. Count it, and look at how much it grew.'\"},\"empty\":\"Type a number first.\",\"yes\":{\"__fn\":\"(k, n, c) => 'Correct! Pattern ' + n + ' has ' + c + '. ' + (k === 'sq' ? 'Each new square needs 3 more matchsticks: 4 ; 7 ; 10 ; 13 ; …' : k === 'tri' ? 'Each new triangle needs 2 more matchsticks: 3 ; 5 ; 7 ; 9 ; …' : k === 'dot' ? 'Pattern ' + n + ' is a square of ' + n + ' rows of ' + n + ' dots: ' + n + ' × ' + n + ' = ' + c + '.' : 'Each pattern adds one tile to each arm: 3 ; 5 ; 7 ; 9 ; …')\"},\"no\":{\"__fn\":\"(k, v) => v + ' is not right. ' + (k === 'sq' ? 'Look at how many matchsticks each new square adds.' : k === 'tri' ? 'Look at how many matchsticks each new triangle adds.' : k === 'dot' ? 'How many rows and how many dots in each row?' : 'How many tiles does each new pattern add?') + ' Tap Build the next pattern to check.'\"}}), document.getElementById('g4-s1203')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Make a table: pattern number in the top row, the count in the bottom row. Then look at how much the count grows from one pattern to the next.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "How many matchsticks are in pattern 6?<svg viewBox=\"0 0 328 78\" style=\"display:block;width:100%;max-width:426px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(23.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"41.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 1</text><g transform=\"translate(106.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"142.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 2</text><g transform=\"translate(208.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"0.0\" x2=\"104.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"36.0\" x2=\"104.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"108.0\" y1=\"4.0\" x2=\"108.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"108.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"262.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 3</text></svg>",
     "answer": "19",
     "topic": "Geometric patterns"
    },
    {
     "type": "input",
     "text": "How many matchsticks are in pattern 4?<svg viewBox=\"0 0 290 73.176\" style=\"display:block;width:100%;max-width:377px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(23.0,8.0)\"><line x1=\"4.0\" y1=\"31.2\" x2=\"32.0\" y2=\"31.2\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"31.2\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"2.0\" y1=\"27.7\" x2=\"16.0\" y2=\"3.5\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"16.0\" cy=\"3.5\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"20.0\" y1=\"3.5\" x2=\"34.0\" y2=\"27.7\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"34.0\" cy=\"27.7\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"41.0\" y=\"65.176\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 1</text><g transform=\"translate(114.0,8.0)\"><line x1=\"4.0\" y1=\"31.2\" x2=\"32.0\" y2=\"31.2\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"31.2\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"22.0\" y1=\"0.0\" x2=\"50.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"2.0\" y1=\"27.7\" x2=\"16.0\" y2=\"3.5\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"16.0\" cy=\"3.5\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"20.0\" y1=\"3.5\" x2=\"34.0\" y2=\"27.7\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"34.0\" cy=\"27.7\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"38.0\" y1=\"27.7\" x2=\"52.0\" y2=\"3.5\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"52.0\" cy=\"3.5\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"141.0\" y=\"65.176\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 2</text><g transform=\"translate(206.0,8.0)\"><line x1=\"4.0\" y1=\"31.2\" x2=\"32.0\" y2=\"31.2\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"31.2\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"22.0\" y1=\"0.0\" x2=\"50.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"31.2\" x2=\"68.0\" y2=\"31.2\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"31.2\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"2.0\" y1=\"27.7\" x2=\"16.0\" y2=\"3.5\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"16.0\" cy=\"3.5\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"20.0\" y1=\"3.5\" x2=\"34.0\" y2=\"27.7\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"34.0\" cy=\"27.7\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"38.0\" y1=\"27.7\" x2=\"52.0\" y2=\"3.5\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"52.0\" cy=\"3.5\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"56.0\" y1=\"3.5\" x2=\"70.0\" y2=\"27.7\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"70.0\" cy=\"27.7\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"242.0\" y=\"65.176\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 3</text></svg>",
     "answer": "9",
     "topic": "Geometric patterns"
    },
    {
     "type": "input",
     "text": "How many dots are in pattern 6?<svg viewBox=\"0 0 288 94.80000000000001\" style=\"display:block;width:100%;max-width:374px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(32.2,43.2)\"><circle cx=\"8.8\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/></g><text x=\"41.0\" y=\"86.80000000000001\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 1</text><g transform=\"translate(123.4,25.6)\"><circle cx=\"8.8\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/></g><text x=\"141.0\" y=\"86.80000000000001\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 2</text><g transform=\"translate(214.6,8.0)\"><circle cx=\"8.8\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/></g><text x=\"241.0\" y=\"86.80000000000001\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 3</text></svg>",
     "answer": "36",
     "topic": "Geometric patterns"
    },
    {
     "type": "input",
     "text": "How many tiles are in pattern 5?<svg viewBox=\"0 0 304 128.39999999999998\" style=\"display:block;width:100%;max-width:396px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(19.4,51.2)\"><rect x=\"0\" y=\"0\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"0\" y=\"21.599999999999998\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#f59e0b\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"21.599999999999998\" y=\"21.599999999999998\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/></g><text x=\"41.0\" y=\"120.39999999999999\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 1</text><g transform=\"translate(108.6,29.6)\"><rect x=\"0\" y=\"0\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"0\" y=\"21.599999999999998\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"0\" y=\"43.199999999999996\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#f59e0b\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"21.599999999999998\" y=\"43.199999999999996\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"43.199999999999996\" y=\"43.199999999999996\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/></g><text x=\"141.0\" y=\"120.39999999999999\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 2</text><g transform=\"translate(206.0,8.0)\"><rect x=\"0\" y=\"0\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"0\" y=\"21.599999999999998\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"0\" y=\"43.199999999999996\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"0\" y=\"64.8\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#f59e0b\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"21.599999999999998\" y=\"64.8\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"43.199999999999996\" y=\"64.8\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"64.8\" y=\"64.8\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/></g><text x=\"249.2\" y=\"120.39999999999999\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 3</text></svg>",
     "answer": "11",
     "topic": "Geometric patterns"
    },
    {
     "type": "mc",
     "text": "Which sentence describes this pattern?<svg viewBox=\"0 0 328 78\" style=\"display:block;width:100%;max-width:426px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(23.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"41.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 1</text><g transform=\"translate(106.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"142.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 2</text><g transform=\"translate(208.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"0.0\" x2=\"104.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"36.0\" x2=\"104.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"108.0\" y1=\"4.0\" x2=\"108.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"108.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"262.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 3</text></svg>",
     "options": [
      "Add 4 matchsticks each time.",
      "Add 3 matchsticks each time.",
      "Double the matchsticks each time.",
      "Add 1 matchstick each time."
     ],
     "answer": 1,
     "topic": "Geometric patterns"
    },
    {
     "type": "input",
     "text": "Look at the table. How many tiles are in pattern 10?<table style=\"border-collapse:collapse;margin:12px auto;font-size:18px\"><tr><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">Pattern</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">1</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">2</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">3</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">4</td></tr><tr><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">Tiles</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">3</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">5</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">7</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">9</td></tr></table>",
     "answer": "21",
     "topic": "Geometric patterns"
    },
    {
     "type": "input",
     "text": "Pattern 10 of the matchstick squares: how many matchsticks?<svg viewBox=\"0 0 328 78\" style=\"display:block;width:100%;max-width:426px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(23.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"41.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 1</text><g transform=\"translate(106.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"142.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 2</text><g transform=\"translate(208.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"0.0\" x2=\"104.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"36.0\" x2=\"104.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"108.0\" y1=\"4.0\" x2=\"108.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"108.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"262.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 3</text></svg>",
     "answer": "31",
     "topic": "Geometric patterns"
    },
    {
     "type": "input",
     "text": "Sam uses 22 matchsticks to make one of these patterns. Which pattern number did he make?<svg viewBox=\"0 0 328 78\" style=\"display:block;width:100%;max-width:426px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(23.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"41.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 1</text><g transform=\"translate(106.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"142.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 2</text><g transform=\"translate(208.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"0.0\" x2=\"104.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"36.0\" x2=\"104.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"108.0\" y1=\"4.0\" x2=\"108.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"108.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"262.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 3</text></svg>",
     "answer": "7",
     "topic": "Geometric patterns"
    }
   ]
  },
  {
   "id": 1204,
   "chapter": 12,
   "name": "Input and output",
   "fullName": "Input and output: rules and flow diagrams",
   "lesson": {
    "heading": "Input and output: rules and flow diagrams",
    "sub": "Chapter 12 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/robot.webp\" srcset=\"/assets/stickers/robot@2x.webp 2x\" alt=\"\"><p>A number machine follows a <strong>rule</strong>. A number goes <strong>in</strong> (the input), the rule works on it, and a new number comes <strong>out</strong> (the output).</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Input, rule, output</div><p>The <strong>input</strong> is the number that goes in. The <strong>rule</strong> tells you what to do to it. The <strong>output</strong> is the answer that comes out. A <strong>flow diagram</strong> shows this with arrows.</p></div><svg viewBox=\"0 0 270 152\" style=\"display:block;width:100%;max-width:297px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><text x=\"40\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">input</text><rect x=\"8\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(59,130,246,.14)\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">2</text><text x=\"40\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">5</text><text x=\"40\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">8</text><line x1=\"72\" y1=\"87\" x2=\"94\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"92,81 102,87 92,93\" fill=\"currentColor\"/><rect x=\"102\" y=\"63\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"135\" y=\"95\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">× 3</text><line x1=\"168\" y1=\"87\" x2=\"190\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"188,81 198,87 188,93\" fill=\"currentColor\"/><text x=\"230\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">output</text><rect x=\"198\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(34,197,94,.14)\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"230\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">6</text><text x=\"230\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">15</text><text x=\"230\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">24</text></svg><div class=\"example-box\"><div class=\"example-box-title\">✏️ A rule in words</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Rule: \"Add 5 to the input.\"</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Input 7: 7 + 5 = <strong>12</strong>. Input 20: 20 + 5 = <strong>25</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Input 0: 0 + 5 = <strong>5</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ A flow diagram with two steps</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Do the steps in order: first × 2, then + 1.<svg viewBox=\"0 0 366 152\" style=\"display:block;width:100%;max-width:380px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><text x=\"40\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">input</text><rect x=\"8\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(59,130,246,.14)\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">3</text><text x=\"40\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">5</text><text x=\"40\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">10</text><line x1=\"72\" y1=\"87\" x2=\"94\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"92,81 102,87 92,93\" fill=\"currentColor\"/><rect x=\"102\" y=\"63\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"135\" y=\"95\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">× 2</text><line x1=\"168\" y1=\"87\" x2=\"190\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"188,81 198,87 188,93\" fill=\"currentColor\"/><rect x=\"198\" y=\"63\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"231\" y=\"95\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">+ 1</text><line x1=\"264\" y1=\"87\" x2=\"286\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"284,81 294,87 284,93\" fill=\"currentColor\"/><text x=\"326\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">output</text><rect x=\"294\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(34,197,94,.14)\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"326\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text><text x=\"326\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text><text x=\"326\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text></svg></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Input 3: 3 × 2 = 6, then 6 + 1 = <strong>7</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Input 5: 5 × 2 = 10, 10 + 1 = <strong>11</strong>. Input 10: 10 × 2 = 20, 20 + 1 = <strong>21</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Find the rule</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Inputs 2, 3, 4 give outputs 10, 15, 20.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Try a rule on the first pair: 2 × 5 = 10. Does it work for the others? 3 × 5 = 15 ✓, 4 × 5 = 20 ✓</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>The rule is <strong>× 5</strong>. (Add 8 also turns 2 into 10, but 3 + 8 = 11, not 15, so it does not work.)</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Backwards through the machine</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The rule is × 6 and the output is 42. Undo the rule: 42 ÷ 6 = 7, so the input was <strong>7</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>With two steps, undo the last step first.<svg viewBox=\"0 0 366 76\" style=\"display:block;width:100%;max-width:380px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><text x=\"40\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">input</text><rect x=\"8\" y=\"26\" width=\"64\" height=\"38\" rx=\"10\" fill=\"rgba(59,130,246,.14)\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">?</text><line x1=\"72\" y1=\"49\" x2=\"94\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"92,43 102,49 92,55\" fill=\"currentColor\"/><rect x=\"102\" y=\"25\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"135\" y=\"57\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">× 2</text><line x1=\"168\" y1=\"49\" x2=\"190\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"188,43 198,49 188,55\" fill=\"currentColor\"/><rect x=\"198\" y=\"25\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"231\" y=\"57\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">+ 1</text><line x1=\"264\" y1=\"49\" x2=\"286\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"284,43 294,49 284,55\" fill=\"currentColor\"/><text x=\"326\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">output</text><rect x=\"294\" y=\"26\" width=\"64\" height=\"38\" rx=\"10\" fill=\"rgba(34,197,94,.14)\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"326\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">19</text></svg></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Undo + 1: 19 − 1 = 18. Undo × 2: 18 ÷ 2 = 9. The input was <strong>9</strong>.</span></div></div><div class=\"g4-sim\" id=\"g4-s1204\"><h4>🎮 Function Machine</h4><p class=\"how\">Numbers go in, the rule works on them, and new numbers come out.</p><div data-k=\"goal\" style=\"font-size:19px;font-weight:700\"></div><div class=\"g4-stage\" data-k=\"stage\"></div><div class=\"g4-row\" data-k=\"feed\"></div><div class=\"g4-row\" data-k=\"pick\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, shuffle } = window.G4;\n  const out = q(root, 'out'), st = q(root, 'stage');\n  let ops = [], mode = 'flow', ins = [], fed = [], choices = [], done = false, turn = 0;\n  const run = (v, o) => o.reduce((a, p) => p[0] === '+' ? a + p[1] : p[0] === '−' ? a - p[1] : a * p[1], v);\n  const txt = o => o.map(p => p[0] + ' ' + p[1]).join(' → ');\n  function rule() {\n    const r = rnd(0, 4);\n    if (r === 0) return [['+', rnd(2, 15)]];\n    if (r === 1) return [['−', rnd(1, 9)]];\n    if (r === 2) return [['×', rnd(2, 10)]];\n    if (r === 3) return [['×', rnd(2, 5)], ['+', rnd(1, 9)]];\n    return [['×', rnd(2, 5)], ['−', 1]];\n  }\n  function draw() {\n    const box = (s, c) => '<span style=\"display:inline-block;padding:8px 14px;border-radius:10px;border:2px solid ' + c + ';font-weight:900;font-size:22px;margin:2px\">' + s + '</span>';\n    const strip = '<div style=\"text-align:center;margin:6px 0 10px\">' + box(L.inW, '#3b82f6') + ' → ' + (mode === 'flow' || done ? ops.map(p => box(p[0] + ' ' + p[1], '#f59e0b')).join(' → ') : box('? ? ?', '#f59e0b')) + ' → ' + box(L.outW, '#22c55e') + '</div>';\n    let rows = '';\n    if (mode === 'flow') rows = ins.map((v, i) => '<tr><td>' + v + '</td><td style=\"background:none;font-size:22px\">→</td><td style=\"padding:4px\"><input class=\"g4-input\" data-k=\"o' + i + '\" inputmode=\"numeric\" style=\"width:100px;text-align:center\" aria-label=\"' + L.outW + ' ' + v + '\"></td></tr>').join('');\n    else rows = fed.map(v => '<tr><td>' + v + '</td><td style=\"background:none;font-size:22px\">→</td><td>' + run(v, ops) + '</td></tr>').join('') || '<tr><td colspan=\"3\" style=\"font-size:16px;font-weight:600;background:none\">' + L.feedMe + '</td></tr>';\n    st.innerHTML = strip + '<table class=\"g4-chart\" style=\"margin:0 auto\"><tr><th>' + L.inW + '</th><th></th><th>' + L.outW + '</th></tr>' + rows + '</table>';\n    q(root, 'feed').innerHTML = mode === 'mystery' ? ins.map(v => '<button class=\"g4-btn ghost\" data-in=\"' + v + '\" style=\"min-width:56px\">' + v + '</button>').join('') : '';\n    q(root, 'pick').innerHTML = mode === 'mystery' ? '<span style=\"font-weight:800;margin-right:4px\">' + L.which + '</span>' + choices.map((c, i) => '<button class=\"g4-btn\" data-c=\"' + i + '\">' + txt(c) + '</button>').join('') : '';\n    q(root, 'check').style.display = mode === 'flow' ? '' : 'none';\n  }\n  function fresh() {\n    mode = turn++ % 2 ? 'mystery' : 'flow'; ops = rule(); done = false; fed = [];\n    const pool = shuffle(Array.from({ length: 12 }, (_, i) => i + 1)).filter(v => run(v, ops) >= 0);\n    ins = pool.slice(0, mode === 'flow' ? 3 : 6).sort((a, b) => a - b);\n    if (mode === 'mystery') {\n      const key = o => JSON.stringify(o), seen = new Set([key(ops)]); choices = [ops]; let g = 0;\n      while (choices.length < 4 && g++ < 200) { const c = rule(); if (!seen.has(key(c)) && ins.some(v => run(v, c) !== run(v, ops)) && ins.every(v => run(v, c) >= 0)) { seen.add(key(c)); choices.push(c); } }\n      choices = shuffle(choices);\n    }\n    q(root, 'goal').innerHTML = mode === 'flow' ? L.goalFlow : L.goalMyst;\n    out.className = 'g4-out'; out.innerHTML = mode === 'flow' ? L.askFlow : L.askMyst; draw();\n  }\n  root.addEventListener('click', e => {\n    const f = e.target.closest('[data-in]');\n    if (f && !done) { const v = +f.getAttribute('data-in'); if (!fed.includes(v)) fed.push(v); draw(); return; }\n    const c = e.target.closest('[data-c]');\n    if (c && !done) {\n      const ch = choices[+c.getAttribute('data-c')], ok = JSON.stringify(ch) === JSON.stringify(ops);\n      if (fed.length < 2) { out.className = 'g4-out bad'; out.innerHTML = L.feedFirst; return; }\n      const miss = fed.find(v => run(v, ch) !== run(v, ops));\n      if (ok) { done = true; draw(); }\n      out.className = 'g4-out ' + (ok ? 'good' : 'bad');\n      out.innerHTML = ok ? L.yesMyst(txt(ops)) : miss !== undefined ? L.noMyst(txt(ch), miss, run(miss, ch), run(miss, ops)) : L.notSure(txt(ch));\n      return;\n    }\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'new') fresh();\n    else if (t.dataset.k === 'check' && mode === 'flow') {\n      let wrong = null;\n      ins.forEach((v, i) => { const el = q(root, 'o' + i), a = num(el.value), ok = a === run(v, ops); el.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && wrong === null) wrong = v; });\n      out.className = 'g4-out ' + (wrong === null ? 'good' : 'bad');\n      if (wrong === null) out.innerHTML = L.yesFlow;\n      else { let a = wrong; out.innerHTML = L.noFlow + ' ' + ops.map(p => { const b = run(a, [p]), s = a + ' ' + p[0] + ' ' + p[1] + ' = ' + b; a = b; return s; }).join(', ') + '.'; }\n    }\n  });\n  fresh();\n})(__rev({\"inW\":\"input\",\"outW\":\"output\",\"goalFlow\":\"Work out the output for each input.\",\"goalMyst\":\"Mystery machine! Feed it numbers and find its rule.\",\"askFlow\":\"Type the outputs, then tap Check.\",\"askMyst\":\"Tap at least two input numbers to see what comes out, then choose the rule.\",\"feedMe\":\"Tap an input number below.\",\"which\":\"The rule is:\",\"feedFirst\":\"Feed the machine at least two numbers first, so you can test the rule.\",\"yesFlow\":\"All correct! Each input went through the rule to make its output.\",\"noFlow\":\"Check the red boxes. For example:\",\"yesMyst\":{\"__fn\":\"r => 'Yes! The rule is <b>' + r + '</b>. It works for every input you tried.'\"},\"noMyst\":{\"__fn\":\"(r, v, got, want) => 'Not that one: the rule ' + r + ' turns ' + v + ' into ' + got + ', but the machine turned ' + v + ' into ' + want + '.'\"},\"notSure\":{\"__fn\":\"r => 'The rule ' + r + ' fits the numbers you tried, but it is not the machine\\\\'s rule. Feed it another number to test it.'\"}}), document.getElementById('g4-s1204')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Test a rule with every input–output pair. A rule that works for only one pair is not the rule.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "The rule is \"add 8\". What is the output when the input is 6?",
     "answer": "14",
     "topic": "Input and output"
    },
    {
     "type": "input",
     "text": "Write the three outputs in order. (Type them like 5; 6; 7.)<svg viewBox=\"0 0 270 152\" style=\"display:block;width:100%;max-width:297px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><text x=\"40\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">input</text><rect x=\"8\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(59,130,246,.14)\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">2</text><text x=\"40\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">4</text><text x=\"40\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">6</text><line x1=\"72\" y1=\"87\" x2=\"94\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"92,81 102,87 92,93\" fill=\"currentColor\"/><rect x=\"102\" y=\"63\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"135\" y=\"95\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">× 3</text><line x1=\"168\" y1=\"87\" x2=\"190\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"188,81 198,87 188,93\" fill=\"currentColor\"/><text x=\"230\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">output</text><rect x=\"198\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(34,197,94,.14)\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"230\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text><text x=\"230\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text><text x=\"230\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text></svg>",
     "answer": "6; 12; 18",
     "topic": "Input and output"
    },
    {
     "type": "input",
     "text": "What is the output?<svg viewBox=\"0 0 366 76\" style=\"display:block;width:100%;max-width:380px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><text x=\"40\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">input</text><rect x=\"8\" y=\"26\" width=\"64\" height=\"38\" rx=\"10\" fill=\"rgba(59,130,246,.14)\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">8</text><line x1=\"72\" y1=\"49\" x2=\"94\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"92,43 102,49 92,55\" fill=\"currentColor\"/><rect x=\"102\" y=\"25\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"135\" y=\"57\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">× 3</text><line x1=\"168\" y1=\"49\" x2=\"190\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"188,43 198,49 188,55\" fill=\"currentColor\"/><rect x=\"198\" y=\"25\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"231\" y=\"57\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">+ 2</text><line x1=\"264\" y1=\"49\" x2=\"286\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"284,43 294,49 284,55\" fill=\"currentColor\"/><text x=\"326\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">output</text><rect x=\"294\" y=\"26\" width=\"64\" height=\"38\" rx=\"10\" fill=\"rgba(34,197,94,.14)\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"326\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text></svg>",
     "answer": "26",
     "topic": "Input and output"
    },
    {
     "type": "mc",
     "text": "Which rule changes each input into its output?<svg viewBox=\"0 0 270 152\" style=\"display:block;width:100%;max-width:297px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><text x=\"40\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">input</text><rect x=\"8\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(59,130,246,.14)\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">3</text><text x=\"40\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">5</text><text x=\"40\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">8</text><line x1=\"72\" y1=\"87\" x2=\"94\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"92,81 102,87 92,93\" fill=\"currentColor\"/><rect x=\"102\" y=\"63\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"135\" y=\"95\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">?</text><line x1=\"168\" y1=\"87\" x2=\"190\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"188,81 198,87 188,93\" fill=\"currentColor\"/><text x=\"230\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">output</text><rect x=\"198\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(34,197,94,.14)\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"230\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">9</text><text x=\"230\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">11</text><text x=\"230\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">14</text></svg>",
     "options": [
      "subtract 6",
      "add 6",
      "multiply by 3",
      "add 3"
     ],
     "answer": 1,
     "topic": "Input and output"
    },
    {
     "type": "input",
     "text": "The rule is \"multiply by 4\". The output is 20. What was the input?",
     "answer": "5",
     "topic": "Input and output"
    },
    {
     "type": "input",
     "text": "Write the three outputs in order. (Type them like 5; 6; 7.)<svg viewBox=\"0 0 270 152\" style=\"display:block;width:100%;max-width:297px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><text x=\"40\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">input</text><rect x=\"8\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(59,130,246,.14)\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">10</text><text x=\"40\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">15</text><text x=\"40\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">24</text><line x1=\"72\" y1=\"87\" x2=\"94\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"92,81 102,87 92,93\" fill=\"currentColor\"/><rect x=\"102\" y=\"63\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"135\" y=\"95\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">− 4</text><line x1=\"168\" y1=\"87\" x2=\"190\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"188,81 198,87 188,93\" fill=\"currentColor\"/><text x=\"230\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">output</text><rect x=\"198\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(34,197,94,.14)\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"230\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text><text x=\"230\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text><text x=\"230\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text></svg>",
     "answer": "6; 11; 20",
     "topic": "Input and output"
    },
    {
     "type": "input",
     "text": "What is the output?<svg viewBox=\"0 0 366 76\" style=\"display:block;width:100%;max-width:380px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><text x=\"40\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">input</text><rect x=\"8\" y=\"26\" width=\"64\" height=\"38\" rx=\"10\" fill=\"rgba(59,130,246,.14)\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">6</text><line x1=\"72\" y1=\"49\" x2=\"94\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"92,43 102,49 92,55\" fill=\"currentColor\"/><rect x=\"102\" y=\"25\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"135\" y=\"57\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">× 10</text><line x1=\"168\" y1=\"49\" x2=\"190\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"188,43 198,49 188,55\" fill=\"currentColor\"/><rect x=\"198\" y=\"25\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"231\" y=\"57\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">− 5</text><line x1=\"264\" y1=\"49\" x2=\"286\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"284,43 294,49 284,55\" fill=\"currentColor\"/><text x=\"326\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">output</text><rect x=\"294\" y=\"26\" width=\"64\" height=\"38\" rx=\"10\" fill=\"rgba(34,197,94,.14)\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"326\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text></svg>",
     "answer": "55",
     "topic": "Input and output"
    },
    {
     "type": "input",
     "text": "A taxi trip costs R10 to get in plus R5 for every kilometre. The flow diagram shows the rule. How much does a 7 km trip cost?<svg viewBox=\"0 0 366 76\" style=\"display:block;width:100%;max-width:380px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><text x=\"40\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">input</text><rect x=\"8\" y=\"26\" width=\"64\" height=\"38\" rx=\"10\" fill=\"rgba(59,130,246,.14)\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">7</text><line x1=\"72\" y1=\"49\" x2=\"94\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"92,43 102,49 92,55\" fill=\"currentColor\"/><rect x=\"102\" y=\"25\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"135\" y=\"57\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">× 5</text><line x1=\"168\" y1=\"49\" x2=\"190\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"188,43 198,49 188,55\" fill=\"currentColor\"/><rect x=\"198\" y=\"25\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"231\" y=\"57\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">+ 10</text><line x1=\"264\" y1=\"49\" x2=\"286\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"284,43 294,49 284,55\" fill=\"currentColor\"/><text x=\"326\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">output</text><rect x=\"294\" y=\"26\" width=\"64\" height=\"38\" rx=\"10\" fill=\"rgba(34,197,94,.14)\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"326\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text></svg>",
     "answer": "R45",
     "topic": "Input and output"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 12,
  "chapterName": "Patterns and Input-Output",
  "topics": [
   {
    "name": "Number sequences",
    "questions": [
     {
      "num": "1",
      "text": "Write the next three numbers in each sequence and write the rule you used.",
      "parts": [
       {
        "label": "a)",
        "text": "4 ; 7 ; 10 ; …",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "36 ; 32 ; 28 ; …",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "15 ; 30 ; 45 ; …",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "250 ; 240 ; 230 ; …",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Describe the rule of each sequence in your own words.",
      "parts": [
       {
        "label": "a)",
        "text": "3 ; 6 ; 9 ; …",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "11 ; 22 ; 33 ; …",
        "marks": 1
       }
      ]
     },
     {
      "num": "3",
      "text": "Fill in the missing numbers.",
      "parts": [
       {
        "label": "a)",
        "text": "7 ; 12 ; __ ; 22 ; __",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "90 ; __ ; 72 ; 63 ; __",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Other number patterns",
    "questions": [
     {
      "num": "4",
      "text": "Write the next three numbers in each pattern and write the rule you used.",
      "parts": [
       {
        "label": "a)",
        "text": "1 ; 2 ; 4 ; 8 ; …",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "1 ; 1 ; 2 ; 3 ; 5 ; …",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "1 ; 2 ; 4 ; 7 ; 11 ; …",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "96 ; 48 ; 24 ; …",
        "marks": 2
       }
      ]
     },
     {
      "num": "5",
      "text": "The pattern starts 1 ; 2 ; 4 ; …",
      "parts": [
       {
        "label": "a)",
        "text": "Write the next number if the rule is \"double the number\".",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Write the next number if the rule is \"the gaps grow by 1\".",
        "marks": 1
       }
      ]
     },
     {
      "num": "6",
      "text": "Make your own pattern.",
      "parts": [
       {
        "label": "",
        "text": "Write a pattern of 5 numbers where the gaps grow by 2 each time. Start at 5.",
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
      "num": "7",
      "text": "Look at the matchstick pattern.<svg viewBox=\"0 0 328 78\" style=\"display:block;width:100%;max-width:426px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(23.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"41.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 1</text><g transform=\"translate(106.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"142.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 2</text><g transform=\"translate(208.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"0.0\" x2=\"104.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"36.0\" x2=\"104.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"108.0\" y1=\"4.0\" x2=\"108.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"108.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"262.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 3</text></svg>",
      "parts": [
       {
        "label": "a)",
        "text": "Draw pattern 4.",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "How many matchsticks are in pattern 5?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Describe the rule in your own words.",
        "marks": 2
       }
      ]
     },
     {
      "num": "8",
      "text": "Look at the dot pattern. Copy and complete the table: pattern 1 to 5.<svg viewBox=\"0 0 288 94.80000000000001\" style=\"display:block;width:100%;max-width:374px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(32.2,43.2)\"><circle cx=\"8.8\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/></g><text x=\"41.0\" y=\"86.80000000000001\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 1</text><g transform=\"translate(123.4,25.6)\"><circle cx=\"8.8\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/></g><text x=\"141.0\" y=\"86.80000000000001\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 2</text><g transform=\"translate(214.6,8.0)\"><circle cx=\"8.8\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/></g><text x=\"241.0\" y=\"86.80000000000001\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 3</text></svg>",
      "parts": [
       {
        "label": "a)",
        "text": "How many dots are in pattern 5?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "How many dots are in pattern 7?",
        "marks": 1
       }
      ]
     },
     {
      "num": "9",
      "text": "Look at the triangle pattern.<svg viewBox=\"0 0 290 73.176\" style=\"display:block;width:100%;max-width:377px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(23.0,8.0)\"><line x1=\"4.0\" y1=\"31.2\" x2=\"32.0\" y2=\"31.2\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"31.2\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"2.0\" y1=\"27.7\" x2=\"16.0\" y2=\"3.5\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"16.0\" cy=\"3.5\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"20.0\" y1=\"3.5\" x2=\"34.0\" y2=\"27.7\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"34.0\" cy=\"27.7\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"41.0\" y=\"65.176\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 1</text><g transform=\"translate(114.0,8.0)\"><line x1=\"4.0\" y1=\"31.2\" x2=\"32.0\" y2=\"31.2\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"31.2\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"22.0\" y1=\"0.0\" x2=\"50.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"2.0\" y1=\"27.7\" x2=\"16.0\" y2=\"3.5\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"16.0\" cy=\"3.5\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"20.0\" y1=\"3.5\" x2=\"34.0\" y2=\"27.7\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"34.0\" cy=\"27.7\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"38.0\" y1=\"27.7\" x2=\"52.0\" y2=\"3.5\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"52.0\" cy=\"3.5\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"141.0\" y=\"65.176\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 2</text><g transform=\"translate(206.0,8.0)\"><line x1=\"4.0\" y1=\"31.2\" x2=\"32.0\" y2=\"31.2\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"31.2\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"22.0\" y1=\"0.0\" x2=\"50.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"31.2\" x2=\"68.0\" y2=\"31.2\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"31.2\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"2.0\" y1=\"27.7\" x2=\"16.0\" y2=\"3.5\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"16.0\" cy=\"3.5\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"20.0\" y1=\"3.5\" x2=\"34.0\" y2=\"27.7\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"34.0\" cy=\"27.7\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"38.0\" y1=\"27.7\" x2=\"52.0\" y2=\"3.5\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"52.0\" cy=\"3.5\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"56.0\" y1=\"3.5\" x2=\"70.0\" y2=\"27.7\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"70.0\" cy=\"27.7\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"242.0\" y=\"65.176\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Pattern 3</text></svg>",
      "parts": [
       {
        "label": "a)",
        "text": "How many matchsticks are in pattern 5?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "How many matchsticks are in pattern 10?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Input and output",
    "questions": [
     {
      "num": "10",
      "text": "Copy and complete the flow diagram.<svg viewBox=\"0 0 270 190\" style=\"display:block;width:100%;max-width:297px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><text x=\"40\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">input</text><rect x=\"8\" y=\"26\" width=\"64\" height=\"152\" rx=\"10\" fill=\"rgba(59,130,246,.14)\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">3</text><text x=\"40\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">5</text><text x=\"40\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">9</text><text x=\"40\" y=\"168\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">12</text><line x1=\"72\" y1=\"106\" x2=\"94\" y2=\"106\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"92,100 102,106 92,112\" fill=\"currentColor\"/><rect x=\"102\" y=\"82\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"135\" y=\"114\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">× 4</text><line x1=\"168\" y1=\"106\" x2=\"190\" y2=\"106\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"188,100 198,106 188,112\" fill=\"currentColor\"/><text x=\"230\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">output</text><rect x=\"198\" y=\"26\" width=\"64\" height=\"152\" rx=\"10\" fill=\"rgba(34,197,94,.14)\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"230\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text><text x=\"230\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text><text x=\"230\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text><text x=\"230\" y=\"168\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text></svg>",
      "parts": [
       {
        "label": "",
        "text": "Write the four outputs.",
        "marks": 4
       }
      ]
     },
     {
      "num": "11",
      "text": "Copy and complete the flow diagram.<svg viewBox=\"0 0 366 152\" style=\"display:block;width:100%;max-width:380px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><text x=\"40\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">input</text><rect x=\"8\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(59,130,246,.14)\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">1</text><text x=\"40\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">4</text><text x=\"40\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">10</text><line x1=\"72\" y1=\"87\" x2=\"94\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"92,81 102,87 92,93\" fill=\"currentColor\"/><rect x=\"102\" y=\"63\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"135\" y=\"95\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">× 2</text><line x1=\"168\" y1=\"87\" x2=\"190\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"188,81 198,87 188,93\" fill=\"currentColor\"/><rect x=\"198\" y=\"63\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"231\" y=\"95\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">+ 3</text><line x1=\"264\" y1=\"87\" x2=\"286\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"284,81 294,87 284,93\" fill=\"currentColor\"/><text x=\"326\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">output</text><rect x=\"294\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(34,197,94,.14)\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"326\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text><text x=\"326\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text><text x=\"326\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text></svg>",
      "parts": [
       {
        "label": "",
        "text": "Write the three outputs.",
        "marks": 3
       }
      ]
     },
     {
      "num": "12",
      "text": "Find the rule.<table style=\"border-collapse:collapse;margin:12px auto;font-size:18px\"><tr><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">input</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">2</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">3</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">4</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">6</td></tr><tr><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">output</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">10</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">15</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">20</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">30</td></tr></table>",
      "parts": [
       {
        "label": "a)",
        "text": "Write the rule.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "What is the output when the input is 9?",
        "marks": 1
       }
      ]
     },
     {
      "num": "13",
      "text": "The rule is \"multiply by 3 and then subtract 1\".",
      "parts": [
       {
        "label": "a)",
        "text": "What is the output when the input is 6?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "What is the output when the input is 10?",
        "marks": 1
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 12,
  "chapterName": "Chapter 12 — Patterns and Input-Output",
  "topics": [
   {
    "name": "Number sequences",
    "answers": [
     {
      "num": "Q1a",
      "ans": "13 ; 16 ; 19",
      "note": "add 3"
     },
     {
      "num": "Q1b",
      "ans": "24 ; 20 ; 16",
      "note": "subtract 4"
     },
     {
      "num": "Q1c",
      "ans": "60 ; 75 ; 90",
      "note": "add 15"
     },
     {
      "num": "Q1d",
      "ans": "220 ; 210 ; 200",
      "note": "subtract 10"
     },
     {
      "num": "Q2a",
      "ans": "+ 3",
      "note": "add 3 each time (multiples of 3)"
     },
     {
      "num": "Q2b",
      "ans": "+ 11",
      "note": "add 11 each time (multiples of 11)"
     },
     {
      "num": "Q3a",
      "ans": "17 ; 27",
      "note": "rule: add 5"
     },
     {
      "num": "Q3b",
      "ans": "81 ; 54",
      "note": "rule: subtract 9"
     }
    ]
   },
   {
    "name": "Other number patterns",
    "answers": [
     {
      "num": "Q4a",
      "ans": "16 ; 32 ; 64",
      "note": "double each time"
     },
     {
      "num": "Q4b",
      "ans": "8 ; 13 ; 21",
      "note": "add the two numbers before"
     },
     {
      "num": "Q4c",
      "ans": "16 ; 22 ; 29",
      "note": "gaps grow by 1: +5, +6, +7"
     },
     {
      "num": "Q4d",
      "ans": "12 ; 6 ; 3",
      "note": "halve each time"
     },
     {
      "num": "Q5a",
      "ans": "8",
      "note": "4 × 2"
     },
     {
      "num": "Q5b",
      "ans": "7",
      "note": "4 + 3"
     },
     {
      "num": "Q6",
      "ans": "5 ; 7 ; 11 ; 17 ; 25",
      "note": "e.g. gaps 2, 4, 6, 8 (other starting gaps are fine if they grow by 2)"
     }
    ]
   },
   {
    "name": "Geometric patterns",
    "answers": [
     {
      "num": "Q7a",
      "ans": "—",
      "note": "4 squares in a row, 13 matchsticks"
     },
     {
      "num": "Q7b",
      "ans": "16",
      "note": "4 ; 7 ; 10 ; 13 ; 16"
     },
     {
      "num": "Q7c",
      "ans": "+ 3",
      "note": "start with 4 and add 3 for each new square"
     },
     {
      "num": "Q8a",
      "ans": "25",
      "note": "1 ; 4 ; 9 ; 16 ; 25"
     },
     {
      "num": "Q8b",
      "ans": "49",
      "note": "7 × 7"
     },
     {
      "num": "Q9a",
      "ans": "11",
      "note": "3 ; 5 ; 7 ; 9 ; 11"
     },
     {
      "num": "Q9b",
      "ans": "21",
      "note": "3 + 9 × 2"
     }
    ]
   },
   {
    "name": "Input and output",
    "answers": [
     {
      "num": "Q10",
      "ans": "12 ; 20 ; 36 ; 48",
      "note": "× 4"
     },
     {
      "num": "Q11",
      "ans": "5 ; 11 ; 23",
      "note": "× 2, then + 3"
     },
     {
      "num": "Q12a",
      "ans": "× 5",
      "note": "multiply by 5"
     },
     {
      "num": "Q12b",
      "ans": "45",
      "note": "9 × 5"
     },
     {
      "num": "Q13a",
      "ans": "17",
      "note": "6 × 3 = 18, 18 − 1 = 17"
     },
     {
      "num": "Q13b",
      "ans": "29",
      "note": "10 × 3 = 30, 30 − 1 = 29"
     }
    ]
   }
  ]
 }
});
