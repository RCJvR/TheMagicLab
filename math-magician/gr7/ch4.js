// Math Magician — Grade 7, Chapter 4 (Exponents)
// Generated from one bilingual source (scripts/math-gr7/gen_ch4.js); edit both languages there.
MathMagician.registerChapter(4, {
 "topics": [
  {
   "id": 401,
   "chapter": 4,
   "name": "Exponential form",
   "fullName": "Writing repeated multiplication in exponential form",
   "lesson": {
    "heading": "Writing repeated multiplication in exponential form",
    "sub": "Chapter 4 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/mosquito.webp\" srcset=\"/assets/stickers/mosquito@2x.webp 2x\" alt=\"\"><p>Fold a sheet of paper in half and it has 2 layers. Fold again: 4 layers. After 5 folds there are 2 × 2 × 2 × 2 × 2 layers. That is a lot to write. Mathematicians write it as <strong>2<sup>5</sup></strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Base and exponent</div><p><div style=\"font-size:34px;font-weight:800;margin:4px 0\">2<sup>5</sup> = 32</div>The <strong>base</strong> is 2: the number you multiply.<br>The <strong>exponent</strong> (or index) is 5: how many times you write the base.<br>2<sup>5</sup> = 2 × 2 × 2 × 2 × 2 = 32. We say “2 to the power of 5”.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Two special ones</div><p>A number with exponent 1 stays the same: 7<sup>1</sup> = 7.<br>1 to any power is 1: 1<sup>3</sup> = 1 × 1 × 1 = 1.<br>The powers of 10 are easy: 10<sup>4</sup> = 10 000. The exponent tells you how many zeros there are.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Do not multiply the base by the exponent</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>3<sup>4</sup> is not 3 × 4.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>3<sup>4</sup> = 3 × 3 × 3 × 3</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>9 × 9 = 81</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Prime factors with exponents</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>72 = 2 × 2 × 2 × 3 × 3</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>In exponential form: 72 = 2<sup>3</sup> × 3<sup>2</sup></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Check: 8 × 9 = 72</span></div></div><div class=\"g4-sim\" id=\"g7-s401\"><h4>🎮 Power Builder</h4><p class=\"how\">Change the base and the exponent until you make the target number. Use an exponent of 2 or more.</p><p data-k=\"task\" style=\"font-size:20px\"></p><div class=\"g4-big\" data-k=\"big\" style=\"font-size:44px\"></div><p data-k=\"long\" style=\"font-size:19px\"></p><div class=\"g4-row\" style=\"gap:10px;align-items:center\"><span style=\"min-width:90px;font-size:18px\">Base</span><button class=\"g4-btn\" data-b=\"-1\" aria-label=\"Base −1\" style=\"min-width:52px\">−</button><strong data-k=\"b\" style=\"min-width:34px;text-align:center;font-size:22px\"></strong><button class=\"g4-btn\" data-b=\"1\" aria-label=\"Base +1\" style=\"min-width:52px\">+</button></div><div class=\"g4-row\" style=\"gap:10px;align-items:center\"><span style=\"min-width:90px;font-size:18px\">Exponent</span><button class=\"g4-btn\" data-e=\"-1\" aria-label=\"Exponent −1\" style=\"min-width:52px\">−</button><strong data-k=\"e\" style=\"min-width:34px;text-align:center;font-size:22px\"></strong><button class=\"g4-btn\" data-e=\"1\" aria-label=\"Exponent +1\" style=\"min-width:52px\">+</button></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4; const big = q(root, 'big'), long = q(root, 'long'), task = q(root, 'task'), out = q(root, 'out'); let b = 2, e = 2, T = 8, last = 0;\n  const pw = (x, n) => { let r = 1; for (let i = 0; i < n; i++) r *= x; return r; };\n  function draw() { big.innerHTML = b + '<sup>' + e + '</sup>'; q(root, 'b').textContent = b; q(root, 'e').textContent = e; long.textContent = e === 1 ? L.one(b) : Array(e).fill(b).join(' × ') + ' = ' + (pw(b, e) > 1e4 ? L.huge : fmt(pw(b, e))); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function fresh() { do { const x = rnd(2, 10), n = rnd(2, x < 4 ? 5 : x < 7 ? 3 : 2); T = x === 10 ? pw(10, rnd(2, 4)) : pw(x, n); } while (T === last); last = T; b = 2; e = 1; task.innerHTML = L.task(fmt(T)); draw(); }\n  root.addEventListener('click', ev => {\n    const t = ev.target.closest('button'); if (!t) return; if (t.dataset.k === 'new') return fresh();\n    if (t.dataset.b) { b = Math.max(1, Math.min(10, b + +t.dataset.b)); return draw(); } if (t.dataset.e) { e = Math.max(1, Math.min(5, e + +t.dataset.e)); return draw(); }\n    if (t.dataset.k !== 'check') return; const v = pw(b, e);\n    if (v !== T) { out.className = 'g4-out bad'; out.innerHTML = v < T ? L.small(fmt(v)) : L.big(fmt(v)); return; }\n    const more = []; for (let x = 2; x <= 10; x++) for (let n = 2; n <= 5; n++) if (pw(x, n) === T && x !== b) more.push(x + '<sup>' + n + '</sup>');\n    out.className = 'g4-out good'; out.innerHTML = L.good(b + '<sup>' + e + '</sup>', fmt(T)) + (more.length ? ' ' + L.more(more.join(L.and)) : '');\n  });\n  fresh();\n})(__rev({\"huge\":\"a very big number!\",\"and\":\" and \",\"task\":{\"__fn\":\"n => 'Make <strong>' + n + '</strong>'\"},\"one\":{\"__fn\":\"b => b + ' (written once)'\"},\"ask\":\"Press Check when you have it.\",\"small\":{\"__fn\":\"v => v + ' is too small. Make the base or the exponent bigger.'\"},\"big\":{\"__fn\":\"v => v + ' is too big. Make the base or the exponent smaller.'\"},\"good\":{\"__fn\":\"(p, t) => 'Yes! ' + p + ' = ' + t + '.'\"},\"more\":{\"__fn\":\"s => 'You can also write ' + s + '.'\"}}), document.getElementById('g7-s401')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Multiply step by step and keep count: 2, 4, 8, 16, 32. You have used the base five times when you say the fifth number.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Write 6 × 6 × 6 × 6 in exponential form.",
     "options": [
      "6<sup>4</sup>",
      "6 × 4",
      "6<sup>3</sup>",
      "4<sup>6</sup>"
     ],
     "answer": 0,
     "topic": "Exponential form"
    },
    {
     "type": "input",
     "text": "What is the exponent in 9<sup>5</sup>?",
     "answer": "5",
     "topic": "Exponential form"
    },
    {
     "type": "input",
     "text": "Work out: 2<sup>4</sup>",
     "answer": "16",
     "topic": "Exponential form"
    },
    {
     "type": "input",
     "text": "Work out: 5<sup>3</sup>",
     "answer": "125",
     "topic": "Exponential form"
    },
    {
     "type": "mc",
     "text": "Which one is the biggest?",
     "options": [
      "2<sup>5</sup>",
      "5<sup>2</sup>",
      "10<sup>1</sup>",
      "6<sup>2</sup>"
     ],
     "answer": 3,
     "topic": "Exponential form"
    },
    {
     "type": "input",
     "text": "Which number is 2<sup>2</sup> × 3<sup>2</sup> × 5?",
     "answer": "180",
     "topic": "Exponential form"
    },
    {
     "type": "input",
     "text": "10 is written to a power and the answer is 100 000. What is the exponent?",
     "answer": "5",
     "topic": "Exponential form"
    },
    {
     "type": "input",
     "text": "A number to the power of 4 is 81. What is the same number to the power of 5?",
     "answer": "243",
     "topic": "Exponential form"
    }
   ]
  },
  {
   "id": 402,
   "chapter": 4,
   "name": "Squares and square roots",
   "fullName": "Square numbers and square roots",
   "lesson": {
    "heading": "Square numbers and square roots",
    "sub": "Chapter 4 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/window.webp\" srcset=\"/assets/stickers/window@2x.webp 2x\" alt=\"\"><p>You have 49 square tiles. Can you lay them in one perfect square? Yes: 7 rows of 7. But 50 tiles do not work. Numbers like 49 are <strong>square numbers</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Square numbers</div><p><svg viewBox=\"0 0 250 250\" style=\"width:150px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><g fill=\"rgba(56,189,248,.28)\" stroke=\"currentColor\" stroke-width=\"1.6\"><rect x=\"5.0\" y=\"5.0\" width=\"34.3\" height=\"34.3\"/><rect x=\"39.3\" y=\"5.0\" width=\"34.3\" height=\"34.3\"/><rect x=\"73.6\" y=\"5.0\" width=\"34.3\" height=\"34.3\"/><rect x=\"107.9\" y=\"5.0\" width=\"34.3\" height=\"34.3\"/><rect x=\"142.1\" y=\"5.0\" width=\"34.3\" height=\"34.3\"/><rect x=\"176.4\" y=\"5.0\" width=\"34.3\" height=\"34.3\"/><rect x=\"210.7\" y=\"5.0\" width=\"34.3\" height=\"34.3\"/><rect x=\"5.0\" y=\"39.3\" width=\"34.3\" height=\"34.3\"/><rect x=\"39.3\" y=\"39.3\" width=\"34.3\" height=\"34.3\"/><rect x=\"73.6\" y=\"39.3\" width=\"34.3\" height=\"34.3\"/><rect x=\"107.9\" y=\"39.3\" width=\"34.3\" height=\"34.3\"/><rect x=\"142.1\" y=\"39.3\" width=\"34.3\" height=\"34.3\"/><rect x=\"176.4\" y=\"39.3\" width=\"34.3\" height=\"34.3\"/><rect x=\"210.7\" y=\"39.3\" width=\"34.3\" height=\"34.3\"/><rect x=\"5.0\" y=\"73.6\" width=\"34.3\" height=\"34.3\"/><rect x=\"39.3\" y=\"73.6\" width=\"34.3\" height=\"34.3\"/><rect x=\"73.6\" y=\"73.6\" width=\"34.3\" height=\"34.3\"/><rect x=\"107.9\" y=\"73.6\" width=\"34.3\" height=\"34.3\"/><rect x=\"142.1\" y=\"73.6\" width=\"34.3\" height=\"34.3\"/><rect x=\"176.4\" y=\"73.6\" width=\"34.3\" height=\"34.3\"/><rect x=\"210.7\" y=\"73.6\" width=\"34.3\" height=\"34.3\"/><rect x=\"5.0\" y=\"107.9\" width=\"34.3\" height=\"34.3\"/><rect x=\"39.3\" y=\"107.9\" width=\"34.3\" height=\"34.3\"/><rect x=\"73.6\" y=\"107.9\" width=\"34.3\" height=\"34.3\"/><rect x=\"107.9\" y=\"107.9\" width=\"34.3\" height=\"34.3\"/><rect x=\"142.1\" y=\"107.9\" width=\"34.3\" height=\"34.3\"/><rect x=\"176.4\" y=\"107.9\" width=\"34.3\" height=\"34.3\"/><rect x=\"210.7\" y=\"107.9\" width=\"34.3\" height=\"34.3\"/><rect x=\"5.0\" y=\"142.1\" width=\"34.3\" height=\"34.3\"/><rect x=\"39.3\" y=\"142.1\" width=\"34.3\" height=\"34.3\"/><rect x=\"73.6\" y=\"142.1\" width=\"34.3\" height=\"34.3\"/><rect x=\"107.9\" y=\"142.1\" width=\"34.3\" height=\"34.3\"/><rect x=\"142.1\" y=\"142.1\" width=\"34.3\" height=\"34.3\"/><rect x=\"176.4\" y=\"142.1\" width=\"34.3\" height=\"34.3\"/><rect x=\"210.7\" y=\"142.1\" width=\"34.3\" height=\"34.3\"/><rect x=\"5.0\" y=\"176.4\" width=\"34.3\" height=\"34.3\"/><rect x=\"39.3\" y=\"176.4\" width=\"34.3\" height=\"34.3\"/><rect x=\"73.6\" y=\"176.4\" width=\"34.3\" height=\"34.3\"/><rect x=\"107.9\" y=\"176.4\" width=\"34.3\" height=\"34.3\"/><rect x=\"142.1\" y=\"176.4\" width=\"34.3\" height=\"34.3\"/><rect x=\"176.4\" y=\"176.4\" width=\"34.3\" height=\"34.3\"/><rect x=\"210.7\" y=\"176.4\" width=\"34.3\" height=\"34.3\"/><rect x=\"5.0\" y=\"210.7\" width=\"34.3\" height=\"34.3\"/><rect x=\"39.3\" y=\"210.7\" width=\"34.3\" height=\"34.3\"/><rect x=\"73.6\" y=\"210.7\" width=\"34.3\" height=\"34.3\"/><rect x=\"107.9\" y=\"210.7\" width=\"34.3\" height=\"34.3\"/><rect x=\"142.1\" y=\"210.7\" width=\"34.3\" height=\"34.3\"/><rect x=\"176.4\" y=\"210.7\" width=\"34.3\" height=\"34.3\"/><rect x=\"210.7\" y=\"210.7\" width=\"34.3\" height=\"34.3\"/></g><rect x=\"5\" y=\"5\" width=\"240\" height=\"240\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/></svg>7 rows of 7: 7<sup>2</sup> = 7 × 7 = 49. We say “7 squared”.<br>The square numbers up to 12<sup>2</sup>: 1; 4; 9; 16; 25; 36; 49; 64; 81; 100; 121; 144</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 The square root goes back</div><p>The <strong>square root</strong> asks: which number times itself gives this number?<br>√49 = 7, because 7 × 7 = 49.<br>Squaring and taking the square root undo each other.<br>In a drawing: the area of the square is 49 and its side is 7.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ A square root with prime factors</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Find √144.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>144 = 2 × 2 × 2 × 2 × 3 × 3</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Make two equal groups: (2 × 2 × 3) × (2 × 2 × 3)</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Each group is 12, so √144 = 12</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Between two whole numbers</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>√30 is not a whole number.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>25 &lt; 30 &lt; 36, so √30 lies between 5 and 6.</span></div></div><div class=\"g4-sim\" id=\"g7-s402\"><h4>🎮 Tile Squares</h4><p class=\"how\">Look at the square. Then work forwards and backwards.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const n = rnd(3, 12); let m; do m = rnd(2, 12); while (m === n); return { k: n, n, m, w: [n * n * 100, n * 100, m * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"sq\":{\"__fn\":\"(n, w) => { const u = 240 / n; let g = ''; for (let i = 0; i < n * n; i++) g += '<rect x=\\\"' + (5 + (i % n) * u).toFixed(1) + '\\\" y=\\\"' + (5 + Math.floor(i / n) * u).toFixed(1) + '\\\" width=\\\"' + u.toFixed(1) + '\\\" height=\\\"' + u.toFixed(1) + '\\\"/>'; return '<svg viewBox=\\\"0 0 250 250\\\" style=\\\"width:' + (w || 190) + 'px;max-width:100%;display:block;margin:8px 0\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\"><g fill=\\\"rgba(56,189,248,.28)\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1.6\\\">' + g + '</g><rect x=\\\"5\\\" y=\\\"5\\\" width=\\\"240\\\" height=\\\"240\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"3\\\"/></svg>'; }\"},\"show\":{\"__fn\":\"(d, L) => L.sq(d.n) + L.inp(0, d.n + '<sup>2</sup> =') + L.inp(1, '√' + d.n * d.n + ' =') + L.inp(2, '√' + d.m * d.m + ' =')\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(i, d.n, d.m * d.m)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(3, d.n, d.n * d.n)\"},\"ask\":\"How many small squares are in the big one?\",\"t\":[\"There are {0} rows of {0} small squares. Multiply.\",\"The square root is the side of the square. How many small squares are in one row?\",\"Which number times itself gives {1}?\",\"Correct! {0} × {0} = {1}, so √{1} = {0}.\"]}), document.getElementById('g7-s402')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Learn the squares up to 12<sup>2</sup> by heart. You will use them every week from now on. And remember: √36 is 6, not 18.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Work out: 9<sup>2</sup>",
     "answer": "81",
     "topic": "Squares and square roots"
    },
    {
     "type": "mc",
     "text": "Work out: √64",
     "options": [
      "32",
      "16",
      "8",
      "6"
     ],
     "answer": 2,
     "topic": "Squares and square roots"
    },
    {
     "type": "mc",
     "text": "Which number is a square number?",
     "options": [
      "111",
      "121",
      "50",
      "80"
     ],
     "answer": 1,
     "topic": "Squares and square roots"
    },
    {
     "type": "input",
     "text": "Work out: 12<sup>2</sup> − √100",
     "answer": "134",
     "topic": "Squares and square roots"
    },
    {
     "type": "input",
     "text": "A square field has an area of 10 000 m². How long is one side in metres?",
     "answer": "100",
     "altAnswers": [
      "100 m"
     ],
     "topic": "Squares and square roots"
    },
    {
     "type": "mc",
     "text": "Between which two whole numbers does √90 lie?",
     "options": [
      "10 and 11",
      "9 and 10",
      "8 and 9",
      "44 and 46"
     ],
     "answer": 1,
     "topic": "Squares and square roots"
    },
    {
     "type": "input",
     "text": "225 = 3 × 3 × 5 × 5. What is √225?",
     "answer": "15",
     "topic": "Squares and square roots"
    },
    {
     "type": "input",
     "text": "Two square numbers have a sum of 100. Neither is 0 or 100. What is the bigger one?",
     "answer": "64",
     "topic": "Squares and square roots"
    }
   ]
  },
  {
   "id": 403,
   "chapter": 4,
   "name": "Cubes and cube roots",
   "fullName": "Cube numbers and cube roots",
   "lesson": {
    "heading": "Cube numbers and cube roots",
    "sub": "Chapter 4 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/ice-cubes.webp\" srcset=\"/assets/stickers/ice-cubes@2x.webp 2x\" alt=\"\"><p>A puzzle cube has 3 layers. Each layer has 3 rows of 3 small blocks. How many blocks are needed to build the whole cube? Not 9, but three times as many.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Cube numbers</div><p><svg viewBox=\"15 12 190 216\" style=\"width:140px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\"><polygon points=\"110.0,220.0 138.9,203.3 138.9,170.0 110.0,186.7\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"110.0,220.0 81.1,203.3 81.1,170.0 110.0,186.7\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"110.0,120.0 138.9,103.3 110.0,86.7 81.1,103.3\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"110.0,186.7 138.9,170.0 138.9,136.7 110.0,153.3\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"110.0,186.7 81.1,170.0 81.1,136.7 110.0,153.3\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"81.1,103.3 110.0,86.7 81.1,70.0 52.3,86.7\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"110.0,153.3 138.9,136.7 138.9,103.3 110.0,120.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"110.0,153.3 81.1,136.7 81.1,103.3 110.0,120.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"52.3,86.7 81.1,70.0 52.3,53.3 23.4,70.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"138.9,203.3 167.7,186.7 167.7,153.3 138.9,170.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"81.1,203.3 52.3,186.7 52.3,153.3 81.1,170.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"138.9,103.3 167.7,86.7 138.9,70.0 110.0,86.7\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"138.9,170.0 167.7,153.3 167.7,120.0 138.9,136.7\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"81.1,170.0 52.3,153.3 52.3,120.0 81.1,136.7\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"110.0,86.7 138.9,70.0 110.0,53.3 81.1,70.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"138.9,136.7 167.7,120.0 167.7,86.7 138.9,103.3\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"81.1,136.7 52.3,120.0 52.3,86.7 81.1,103.3\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"81.1,70.0 110.0,53.3 81.1,36.7 52.3,53.3\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"167.7,186.7 196.6,170.0 196.6,136.7 167.7,153.3\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"52.3,186.7 23.4,170.0 23.4,136.7 52.3,153.3\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"167.7,86.7 196.6,70.0 167.7,53.3 138.9,70.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"167.7,153.3 196.6,136.7 196.6,103.3 167.7,120.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"52.3,153.3 23.4,136.7 23.4,103.3 52.3,120.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"138.9,70.0 167.7,53.3 138.9,36.7 110.0,53.3\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"167.7,120.0 196.6,103.3 196.6,70.0 167.7,86.7\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"52.3,120.0 23.4,103.3 23.4,70.0 52.3,86.7\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"110.0,53.3 138.9,36.7 110.0,20.0 81.1,36.7\" fill=\"rgba(158,212,60,.4)\"/></g></svg>One layer: 3 × 3 = 9 blocks. Three layers: 3 × 9 = 27 blocks.<br>3<sup>3</sup> = 3 × 3 × 3 = 27. We say “3 cubed”.<br>The cube numbers up to 6<sup>3</sup>: 1; 8; 27; 64; 125; 216</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 The cube root goes back</div><p>The <strong>cube root</strong> asks: which number, written three times and multiplied, gives this number?<br>∛27 = 3, because 3 × 3 × 3 = 27.<br>The small 3 in ∛ is important. Without it the sign means square root.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Find ∛216 with prime factors</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>216 = 2 × 2 × 2 × 3 × 3 × 3</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Make three equal groups: (2 × 3) × (2 × 3) × (2 × 3)</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Each group is 6, so ∛216 = 6</span></div></div><div class=\"g4-sim\" id=\"g7-s403\"><h4>🎮 Build a Cube</h4><p class=\"how\">Count the blocks in one layer. Then find the whole cube.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const n = rnd(2, 6); let m; do m = rnd(1, 6); while (m === n); return { k: n, n, m, w: [n * n * 100, n * n * n * 100, m * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"cube\":{\"__fn\":\"(n, w) => { const u = 100 / n, A = [0.866, -0.5], B = [-0.866, -0.5], O = [110, 220]; const P = (a, b, c) => (O[0] + (a * A[0] + b * B[0]) * u).toFixed(1) + ',' + (O[1] + (a * A[1] + b * B[1] - c) * u).toFixed(1); let g = ''; const f = (p, c) => { g += '<polygon points=\\\"' + p.join(' ') + '\\\" fill=\\\"' + c + '\\\"/>'; }; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { f([P(i, 0, j), P(i + 1, 0, j), P(i + 1, 0, j + 1), P(i, 0, j + 1)], 'rgba(245,158,11,.5)'); f([P(0, i, j), P(0, i + 1, j), P(0, i + 1, j + 1), P(0, i, j + 1)], 'rgba(245,158,11,.25)'); f([P(i, j, n), P(i + 1, j, n), P(i + 1, j + 1, n), P(i, j + 1, n)], 'rgba(158,212,60,.4)'); } return '<svg viewBox=\\\"15 12 190 216\\\" style=\\\"width:' + (w || 180) + 'px;max-width:100%;display:block;margin:8px 0\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\"><g stroke=\\\"currentColor\\\" stroke-width=\\\"1.8\\\" stroke-linejoin=\\\"round\\\">' + g + '</g></svg>'; }\"},\"show\":{\"__fn\":\"(d, L) => L.cube(d.n) + L.inp(0, L.f(0)) + L.inp(1, d.n + '<sup>3</sup> =') + L.inp(2, '∛' + d.m * d.m * d.m + ' =')\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(i + 1, d.n, d.n * d.n, d.m * d.m * d.m)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(4, d.n, d.n * d.n * d.n)\"},\"ask\":\"Look at the green top: that is one layer.\",\"t\":[\"Blocks in one layer\",\"One layer has {0} rows of {0} blocks.\",\"There are {0} layers of {1} blocks. Multiply.\",\"Which number times itself times itself again gives {2}?\",\"Correct! {0} × {0} × {0} = {1}, so ∛{1} = {0}.\"]}), document.getElementById('g7-s403')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>4<sup>3</sup> is not 4 × 3 = 12. It is 4 × 4 × 4 = 64. Think of blocks, not of a times table.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Work out: 2<sup>3</sup>",
     "answer": "8",
     "topic": "Cubes and cube roots"
    },
    {
     "type": "mc",
     "text": "Work out: ∛64",
     "options": [
      "4",
      "8",
      "16",
      "32"
     ],
     "answer": 0,
     "topic": "Cubes and cube roots"
    },
    {
     "type": "input",
     "text": "How many small blocks are in this cube?<svg viewBox=\"15 12 190 216\" style=\"width:150px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\"><polygon points=\"110.0,220.0 127.3,210.0 127.3,190.0 110.0,200.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"110.0,220.0 92.7,210.0 92.7,190.0 110.0,200.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"110.0,120.0 127.3,110.0 110.0,100.0 92.7,110.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"110.0,200.0 127.3,190.0 127.3,170.0 110.0,180.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"110.0,200.0 92.7,190.0 92.7,170.0 110.0,180.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"92.7,110.0 110.0,100.0 92.7,90.0 75.4,100.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"110.0,180.0 127.3,170.0 127.3,150.0 110.0,160.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"110.0,180.0 92.7,170.0 92.7,150.0 110.0,160.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"75.4,100.0 92.7,90.0 75.4,80.0 58.0,90.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"110.0,160.0 127.3,150.0 127.3,130.0 110.0,140.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"110.0,160.0 92.7,150.0 92.7,130.0 110.0,140.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"58.0,90.0 75.4,80.0 58.0,70.0 40.7,80.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"110.0,140.0 127.3,130.0 127.3,110.0 110.0,120.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"110.0,140.0 92.7,130.0 92.7,110.0 110.0,120.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"40.7,80.0 58.0,70.0 40.7,60.0 23.4,70.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"127.3,210.0 144.6,200.0 144.6,180.0 127.3,190.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"92.7,210.0 75.4,200.0 75.4,180.0 92.7,190.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"127.3,110.0 144.6,100.0 127.3,90.0 110.0,100.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"127.3,190.0 144.6,180.0 144.6,160.0 127.3,170.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"92.7,190.0 75.4,180.0 75.4,160.0 92.7,170.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"110.0,100.0 127.3,90.0 110.0,80.0 92.7,90.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"127.3,170.0 144.6,160.0 144.6,140.0 127.3,150.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"92.7,170.0 75.4,160.0 75.4,140.0 92.7,150.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"92.7,90.0 110.0,80.0 92.7,70.0 75.4,80.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"127.3,150.0 144.6,140.0 144.6,120.0 127.3,130.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"92.7,150.0 75.4,140.0 75.4,120.0 92.7,130.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"75.4,80.0 92.7,70.0 75.4,60.0 58.0,70.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"127.3,130.0 144.6,120.0 144.6,100.0 127.3,110.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"92.7,130.0 75.4,120.0 75.4,100.0 92.7,110.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"58.0,70.0 75.4,60.0 58.0,50.0 40.7,60.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"144.6,200.0 162.0,190.0 162.0,170.0 144.6,180.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"75.4,200.0 58.0,190.0 58.0,170.0 75.4,180.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"144.6,100.0 162.0,90.0 144.6,80.0 127.3,90.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"144.6,180.0 162.0,170.0 162.0,150.0 144.6,160.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"75.4,180.0 58.0,170.0 58.0,150.0 75.4,160.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"127.3,90.0 144.6,80.0 127.3,70.0 110.0,80.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"144.6,160.0 162.0,150.0 162.0,130.0 144.6,140.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"75.4,160.0 58.0,150.0 58.0,130.0 75.4,140.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"110.0,80.0 127.3,70.0 110.0,60.0 92.7,70.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"144.6,140.0 162.0,130.0 162.0,110.0 144.6,120.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"75.4,140.0 58.0,130.0 58.0,110.0 75.4,120.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"92.7,70.0 110.0,60.0 92.7,50.0 75.4,60.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"144.6,120.0 162.0,110.0 162.0,90.0 144.6,100.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"75.4,120.0 58.0,110.0 58.0,90.0 75.4,100.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"75.4,60.0 92.7,50.0 75.4,40.0 58.0,50.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"162.0,190.0 179.3,180.0 179.3,160.0 162.0,170.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"58.0,190.0 40.7,180.0 40.7,160.0 58.0,170.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"162.0,90.0 179.3,80.0 162.0,70.0 144.6,80.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"162.0,170.0 179.3,160.0 179.3,140.0 162.0,150.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"58.0,170.0 40.7,160.0 40.7,140.0 58.0,150.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"144.6,80.0 162.0,70.0 144.6,60.0 127.3,70.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"162.0,150.0 179.3,140.0 179.3,120.0 162.0,130.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"58.0,150.0 40.7,140.0 40.7,120.0 58.0,130.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"127.3,70.0 144.6,60.0 127.3,50.0 110.0,60.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"162.0,130.0 179.3,120.0 179.3,100.0 162.0,110.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"58.0,130.0 40.7,120.0 40.7,100.0 58.0,110.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"110.0,60.0 127.3,50.0 110.0,40.0 92.7,50.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"162.0,110.0 179.3,100.0 179.3,80.0 162.0,90.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"58.0,110.0 40.7,100.0 40.7,80.0 58.0,90.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"92.7,50.0 110.0,40.0 92.7,30.0 75.4,40.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"179.3,180.0 196.6,170.0 196.6,150.0 179.3,160.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"40.7,180.0 23.4,170.0 23.4,150.0 40.7,160.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"179.3,80.0 196.6,70.0 179.3,60.0 162.0,70.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"179.3,160.0 196.6,150.0 196.6,130.0 179.3,140.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"40.7,160.0 23.4,150.0 23.4,130.0 40.7,140.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"162.0,70.0 179.3,60.0 162.0,50.0 144.6,60.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"179.3,140.0 196.6,130.0 196.6,110.0 179.3,120.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"40.7,140.0 23.4,130.0 23.4,110.0 40.7,120.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"144.6,60.0 162.0,50.0 144.6,40.0 127.3,50.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"179.3,120.0 196.6,110.0 196.6,90.0 179.3,100.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"40.7,120.0 23.4,110.0 23.4,90.0 40.7,100.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"127.3,50.0 144.6,40.0 127.3,30.0 110.0,40.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"179.3,100.0 196.6,90.0 196.6,70.0 179.3,80.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"40.7,100.0 23.4,90.0 23.4,70.0 40.7,80.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"110.0,40.0 127.3,30.0 110.0,20.0 92.7,30.0\" fill=\"rgba(158,212,60,.4)\"/></g></svg>",
     "answer": "125",
     "topic": "Cubes and cube roots"
    },
    {
     "type": "mc",
     "text": "Which number is both a square number and a cube number?",
     "options": [
      "100",
      "27",
      "49",
      "64"
     ],
     "answer": 3,
     "topic": "Cubes and cube roots"
    },
    {
     "type": "input",
     "text": "Work out: 3<sup>3</sup> + ∛125",
     "answer": "32",
     "topic": "Cubes and cube roots"
    },
    {
     "type": "input",
     "text": "What is the difference between 5<sup>3</sup> and 5<sup>2</sup>?",
     "answer": "100",
     "topic": "Cubes and cube roots"
    },
    {
     "type": "input",
     "text": "A cube-shaped box is 6 cm long. How many cubes with sides of 1 cm fit into it?",
     "answer": "216",
     "topic": "Cubes and cube roots"
    },
    {
     "type": "input",
     "text": "You have 100 small blocks. You build the biggest solid cube you can. How many blocks are left over?",
     "answer": "36",
     "topic": "Cubes and cube roots"
    }
   ]
  },
  {
   "id": 404,
   "chapter": 4,
   "name": "Order of operations",
   "fullName": "Order of operations with exponents and roots",
   "lesson": {
    "heading": "Order of operations with exponents and roots",
    "sub": "Chapter 4 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/traffic-light.webp\" srcset=\"/assets/stickers/traffic-light@2x.webp 2x\" alt=\"\"><p>Two learners work out 2 + 3 × 4<sup>2</sup>. One gets 80 and the other gets 50. Only one is right. Like traffic lights, the <strong>order of operations</strong> tells everybody who goes first.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 The order</div><p>1. <strong>Brackets</strong> first.<br>2. <strong>Powers and roots</strong>.<br>3. <strong>× and ÷</strong> from left to right.<br>4. <strong>+ and −</strong> from left to right.<br>2 + 3 × 4<sup>2</sup> = 2 + 3 × 16 = 2 + 48 = 50</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Two traps</div><p>(7 − 4)<sup>3</sup> = 3<sup>3</sup> = 27. Work out the bracket first. Do <strong>not</strong> work out 7<sup>3</sup> − 4<sup>3</sup>.<br>√(16 + 9) = √25 = 5. The root sign works like a bracket. Do <strong>not</strong> work out √16 + √9, because that is 4 + 3 = 7.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Step by step</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Work out: 5<sup>2</sup> − (9 − 6) × √49</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Brackets: 9 − 6 = 3</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Powers and roots: 5<sup>2</sup> = 25 and √49 = 7</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Multiply: 3 × 7 = 21</span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>Subtract: 25 − 21 = 4</span></div></div><div class=\"g4-sim\" id=\"g7-s404\"><h4>🎮 One Step at a Time</h4><p class=\"how\">Fill in each step in the right order.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => {\\n  const k = rnd(0, 3), p = (b, e) => b + '<sup>' + e + '</sup>';\\n  if (k === 0) { const b = rnd(2, 6), i = rnd(2, 5), e = rnd(2, 3); return { k, h: '(' + (b + i) + ' − ' + b + ')<sup>' + e + '</sup>', s: [(b + i) + ' − ' + b, p(i, e)], w: [i * 100, i ** e * 100] }; }\\n  if (k === 1) { const t = [[9, 16], [36, 64], [25, 144], [81, 144]][rnd(0, 3)], s = t[0] + t[1]; return { k, h: '√(' + t[0] + ' + ' + t[1] + ')', s: [t[0] + ' + ' + t[1], '√' + s], w: [s * 100, Math.sqrt(s) * 100] }; }\\n  if (k === 2) { const a = rnd(5, 40), b = rnd(2, 6), c = rnd(2, 5), s = b * b; return { k, h: a + ' + ' + c + ' × ' + p(b, 2), s: [p(b, 2), c + ' × ' + s, a + ' + ' + c * s], w: [s * 100, c * s * 100, (a + c * s) * 100] }; }\\n  const r = rnd(4, 10), b = rnd(2, 4), c = rnd(2, 5), o = b ** 3 + r * c; return { k, h: '√' + r * r + ' × ' + c + ' + ' + p(b, 3), s: ['√' + r * r, p(b, 3), r * c + ' + ' + b ** 3], w: [r * 100, b ** 3 * 100, o * 100] };\\n}\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\">' + d.h + '</div>' + d.s.map((s, i) => L.inp(i, L.f(i === d.s.length - 1 ? 1 : 0) + ' ' + (i ? (d.k < 2 ? '' : '') : s + ' ='))).join('')\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(2 + Math.min(d.k, 2)) : i === 1 && d.k === 3 ? L.f(6, d.s[1]) : i === d.s.length - 1 ? L.f(5, d.s[i]) : L.f(7, d.s[i])\"},\"ok\":{\"__fn\":\"(d, L) => L.f(8, d.h, d.w[d.w.length - 1] / 100)\"},\"ask\":\"What must be done first?\",\"t\":[\"Step:\",\"Answer:\",\"Work out the bracket first.\",\"The root sign works like a bracket: add first.\",\"Powers and roots come before × and +.\",\"Last step: work out {0}.\",\"Now the other power: {0}.\",\"Next: {0}. Multiply before you add.\",\"Correct! {0} = {1}\"]}), document.getElementById('g7-s404')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Write one step on each line and copy everything you have not used yet. Most mistakes happen when two steps are done at once.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Which step comes first in 20 − 2 × 3<sup>2</sup>?",
     "options": [
      "3 × 2",
      "20 − 2",
      "3<sup>2</sup>",
      "2 × 3"
     ],
     "answer": 2,
     "topic": "Order of operations"
    },
    {
     "type": "input",
     "text": "Work out: (8 − 3)<sup>2</sup>",
     "answer": "25",
     "topic": "Order of operations"
    },
    {
     "type": "mc",
     "text": "Work out: √(36 + 64)",
     "options": [
      "50",
      "100",
      "10",
      "14"
     ],
     "answer": 2,
     "topic": "Order of operations"
    },
    {
     "type": "input",
     "text": "Work out: 20 − 2 × 3<sup>2</sup>",
     "answer": "2",
     "topic": "Order of operations"
    },
    {
     "type": "input",
     "text": "Work out: √81 × 2<sup>3</sup> − 12",
     "answer": "60",
     "topic": "Order of operations"
    },
    {
     "type": "mc",
     "text": "Which one is true?",
     "options": [
      "2<sup>3</sup> = 3<sup>2</sup>",
      "√(9 × 4) = √9 × √4",
      "√(9 + 16) = √9 + √16",
      "(5 + 2)<sup>2</sup> = 5<sup>2</sup> + 2<sup>2</sup>"
     ],
     "answer": 1,
     "topic": "Order of operations"
    },
    {
     "type": "input",
     "text": "Work out: (4<sup>2</sup> + ∛8) ÷ √9",
     "answer": "6",
     "topic": "Order of operations"
    },
    {
     "type": "input",
     "text": "Find the missing number: □ + 2 × 5<sup>2</sup> = 4<sup>3</sup>",
     "answer": "14",
     "topic": "Order of operations"
    }
   ]
  },
  {
   "id": 405,
   "chapter": 4,
   "name": "Problems with exponents",
   "fullName": "Solving problems with powers and roots",
   "lesson": {
    "heading": "Solving problems with powers and roots",
    "sub": "Chapter 4 · Topic 5",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/mouse.webp\" srcset=\"/assets/stickers/mouse@2x.webp 2x\" alt=\"\"><p>You send a message to 3 friends. Each of them sends it to 3 new people, and so on. After only 5 rounds, 243 people receive it in that round. Powers grow <strong>very</strong> fast.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 A chain of threes</div><p><svg viewBox=\"0 0 400 124\" style=\"width:100%;max-width:420px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"200\" y1=\"18\" x2=\"86.7\" y2=\"64\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"86.7\" y1=\"64\" x2=\"48.9\" y2=\"112\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"48.9\" cy=\"112\" r=\"6\" fill=\"#9ed43c\"/><line x1=\"86.7\" y1=\"64\" x2=\"86.7\" y2=\"112\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"86.7\" cy=\"112\" r=\"6\" fill=\"#9ed43c\"/><line x1=\"86.7\" y1=\"64\" x2=\"124.4\" y2=\"112\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"124.4\" cy=\"112\" r=\"6\" fill=\"#9ed43c\"/><circle cx=\"86.7\" cy=\"64\" r=\"9\" fill=\"#38bdf8\"/><line x1=\"200\" y1=\"18\" x2=\"200.0\" y2=\"64\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"200.0\" y1=\"64\" x2=\"162.2\" y2=\"112\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"162.2\" cy=\"112\" r=\"6\" fill=\"#9ed43c\"/><line x1=\"200.0\" y1=\"64\" x2=\"200.0\" y2=\"112\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"200.0\" cy=\"112\" r=\"6\" fill=\"#9ed43c\"/><line x1=\"200.0\" y1=\"64\" x2=\"237.8\" y2=\"112\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"237.8\" cy=\"112\" r=\"6\" fill=\"#9ed43c\"/><circle cx=\"200.0\" cy=\"64\" r=\"9\" fill=\"#38bdf8\"/><line x1=\"200\" y1=\"18\" x2=\"313.3\" y2=\"64\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"313.3\" y1=\"64\" x2=\"275.6\" y2=\"112\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"275.6\" cy=\"112\" r=\"6\" fill=\"#9ed43c\"/><line x1=\"313.3\" y1=\"64\" x2=\"313.3\" y2=\"112\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"313.3\" cy=\"112\" r=\"6\" fill=\"#9ed43c\"/><line x1=\"313.3\" y1=\"64\" x2=\"351.1\" y2=\"112\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"351.1\" cy=\"112\" r=\"6\" fill=\"#9ed43c\"/><circle cx=\"313.3\" cy=\"64\" r=\"9\" fill=\"#38bdf8\"/><circle cx=\"200\" cy=\"18\" r=\"11\" fill=\"#f59e0b\"/></svg>Round 1: 3 people = 3<sup>1</sup><br>Round 2: 3 × 3 = 9 people = 3<sup>2</sup><br>Round 3: 3 × 9 = 27 people = 3<sup>3</sup><br>Round 5: 3<sup>5</sup> = 243 people</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Which tool do I need?</div><p>Something <strong>doubles or triples</strong> again and again → a power.<br>The area of a square → squaring. The side of a square with a known area → square root.<br>The number of blocks in a cube → cubing. The side of a cube → cube root.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Pocket money that doubles</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Week 1: R2. Every week the amount doubles. How much is it in week 6?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Week 2 is 2<sup>2</sup> and week 3 is 2<sup>3</sup>, so week 6 is 2<sup>6</sup>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>2 × 2 × 2 × 2 × 2 × 2 = 64, so it is R64.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Count the choices</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A flag has 3 stripes. Each stripe can be red, blue, green or white, and a colour may be used again. How many different flags can you make?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The first stripe has 4 choices. For each of them the second stripe has 4 choices again: 4 × 4 = 16</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>With the third stripe: 4 × 4 × 4 = 64 flags</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>The same number of choices again and again gives a power: 4<sup>3</sup></span></div></div><div class=\"g4-sim\" id=\"g7-s405\"><h4>🎮 Message Chain</h4><p class=\"how\">Each person sends the message to the same number of new people.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const n = rnd(2, 6), r = n < 4 ? rnd(4, 5) : 3; let tot = 0; for (let i = 1; i <= r; i++) tot += n ** i; return { k: n + '-' + r, n, r, tot, w: [n * n * 100, n ** r * 100, tot * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"chain\":{\"__fn\":\"(n, w) => { let g = '', x = i => 200 + (i - (n - 1) / 2) * (340 / n); for (let i = 0; i < n; i++) { g += '<line x1=\\\"200\\\" y1=\\\"18\\\" x2=\\\"' + x(i).toFixed(1) + '\\\" y2=\\\"64\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\"/>'; for (let j = 0; j < n; j++) { const y = x(i) + (j - (n - 1) / 2) * (340 / n / n); g += '<line x1=\\\"' + x(i).toFixed(1) + '\\\" y1=\\\"64\\\" x2=\\\"' + y.toFixed(1) + '\\\" y2=\\\"112\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1.5\\\"/><circle cx=\\\"' + y.toFixed(1) + '\\\" cy=\\\"112\\\" r=\\\"' + (n > 4 ? 4 : 6) + '\\\" fill=\\\"#9ed43c\\\"/>'; } g += '<circle cx=\\\"' + x(i).toFixed(1) + '\\\" cy=\\\"64\\\" r=\\\"9\\\" fill=\\\"#38bdf8\\\"/>'; } return '<svg viewBox=\\\"0 0 400 124\\\" style=\\\"width:100%;max-width:' + (w || 420) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '<circle cx=\\\"200\\\" cy=\\\"18\\\" r=\\\"11\\\" fill=\\\"#f59e0b\\\"/></svg>'; }\"},\"show\":{\"__fn\":\"(d, L) => L.chain(d.n) + '<p>' + L.f(0, d.n) + '</p>' + L.inp(0, L.f(1, 2)) + L.inp(1, L.f(1, d.r)) + L.inp(2, L.f(2, d.r))\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(3 + i, d.n, d.r, Array.from({ length: d.r }, (_, k) => d.n + '<sup>' + (k + 1) + '</sup>').join(' + '))\"},\"ok\":{\"__fn\":\"(d, L) => L.f(6, d.n, d.r, d.w[1] / 100, d.tot)\"},\"ask\":\"The picture shows rounds 1 and 2.\",\"t\":[\"You send it to {0} people. Each of them sends it to {0} new people.\",\"New people in round {0}\",\"All the people after {0} rounds (without you)\",\"Count the green dots, or work out {0} × {0}.\",\"Multiply by {0} in every round: work out {0}<sup>{1}</sup>.\",\"Add all the rounds: {2}.\",\"Correct! {0}<sup>{1}</sup> = {2}, and {3} people altogether.\"]}), document.getElementById('g7-s405')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Make a small table with the first few rounds. Once you see the pattern, the power is easy to write down.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "A street has 4 houses. Each house has 4 cats. Each cat has 4 kittens. How many kittens are there?",
     "answer": "64",
     "topic": "Problems with exponents"
    },
    {
     "type": "mc",
     "text": "Bacteria double every hour. You start with 1. How many are there after 5 hours?",
     "options": [
      "32",
      "64",
      "10",
      "25"
     ],
     "answer": 0,
     "topic": "Problems with exponents"
    },
    {
     "type": "input",
     "text": "144 learners stand in a square: as many rows as learners in a row. How many learners are in a row?",
     "answer": "12",
     "topic": "Problems with exponents"
    },
    {
     "type": "input",
     "text": "A cube is built of 125 sugar cubes. How many sugar cubes high is it?",
     "answer": "5",
     "topic": "Problems with exponents"
    },
    {
     "type": "mc",
     "text": "A lock has 3 rings. Each ring has the digits 0 to 9. How many different codes are there?",
     "options": [
      "999",
      "100",
      "30",
      "1 000"
     ],
     "answer": 3,
     "topic": "Problems with exponents"
    },
    {
     "type": "input",
     "text": "A square kitchen has sides of 6 m. Tiles cost R150 per square metre. What do the tiles cost?",
     "answer": "R5 400",
     "altAnswers": [
      "5400",
      "5 400"
     ],
     "topic": "Problems with exponents"
    },
    {
     "type": "input",
     "text": "A paper has 1 layer. You fold it in half again and again. How many folds give 128 layers?",
     "answer": "7",
     "topic": "Problems with exponents"
    },
    {
     "type": "input",
     "text": "A square photo has an area of 64 cm². It gets a frame that is 2 cm wide on every side. What is the area of the photo and frame together in cm²?",
     "answer": "144",
     "altAnswers": [
      "144 cm²"
     ],
     "topic": "Problems with exponents"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 4,
  "chapterName": "Exponents",
  "topics": [
   {
    "name": "Exponential form",
    "questions": [
     {
      "num": "1",
      "text": "Write in exponential form.",
      "parts": [
       {
        "label": "a)",
        "text": "8 × 8 × 8",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "2 × 2 × 2 × 7 × 7",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "200 as a product of prime factors",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Work out.",
      "parts": [
       {
        "label": "a)",
        "text": "3<sup>3</sup>",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "4<sup>4</sup>",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "1<sup>5</sup>",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "45<sup>1</sup>",
        "marks": 1
       }
      ]
     },
     {
      "num": "3",
      "text": "Write from small to big: 2<sup>6</sup>; 6<sup>2</sup>; 3<sup>4</sup>; 4<sup>3</sup>. What do you notice?",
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
    "name": "Squares and square roots",
    "questions": [
     {
      "num": "4",
      "text": "Work out.",
      "parts": [
       {
        "label": "a)",
        "text": "11<sup>2</sup>",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "√36",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "√144 + 5<sup>2</sup>",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "√1",
        "marks": 1
       }
      ]
     },
     {
      "num": "5",
      "text": "A square garden has an area of 81 m².",
      "parts": [
       {
        "label": "a)",
        "text": "How long is one side?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Fencing costs R95 per metre. What does it cost to fence the whole garden?",
        "marks": 3
       }
      ]
     },
     {
      "num": "6",
      "text": "Use prime factors to find √196.",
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
    "name": "Cubes and cube roots",
    "questions": [
     {
      "num": "7",
      "text": "Work out.",
      "parts": [
       {
        "label": "a)",
        "text": "6<sup>3</sup>",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "∛8",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "4<sup>3</sup> − 4<sup>2</sup>",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "∛1 + 1<sup>3</sup>",
        "marks": 1
       }
      ]
     },
     {
      "num": "8",
      "text": "A solid cube of 4 × 4 × 4 small blocks is painted red on the outside. Then it is taken apart.",
      "parts": [
       {
        "label": "a)",
        "text": "How many small blocks are there?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "How many of them have no paint at all?",
        "marks": 2
       }
      ]
     },
     {
      "num": "9",
      "text": "Find ∛1 000 and show how you know.",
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
    "name": "Order of operations",
    "questions": [
     {
      "num": "10",
      "text": "Work out. Show every step.",
      "parts": [
       {
        "label": "a)",
        "text": "6<sup>2</sup> + 4 × √25",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "(10 − 6)<sup>3</sup> ÷ √64",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "100 − (3 + 2<sup>2</sup>)<sup>2</sup>",
        "marks": 3
       },
       {
        "label": "d)",
        "text": "√(5<sup>2</sup> − 3<sup>2</sup>)",
        "marks": 2
       }
      ]
     },
     {
      "num": "11",
      "text": "Lindi writes: (2 + 3)<sup>2</sup> = 2<sup>2</sup> + 3<sup>2</sup> = 13. Explain the mistake and give the right answer.",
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
    "name": "Problems with exponents",
    "questions": [
     {
      "num": "12",
      "text": "A virus spreads: one sick person infects 5 people every week, and each new person infects 5 others in the next week.",
      "parts": [
       {
        "label": "a)",
        "text": "How many new people are infected in week 3?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "In which week are 625 new people infected?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "How many people were infected altogether in the first 3 weeks (without the first person)?",
        "marks": 2
       }
      ]
     },
     {
      "num": "13",
      "text": "Would you rather get R100 a week for 10 weeks, or R2 in week 1 that doubles every week for 10 weeks? Look only at week 10. Which offer pays more in that week, and how much more?",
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
  "chapter": 4,
  "chapterName": "Chapter 4 — Exponents",
  "topics": [
   {
    "name": "Exponential form",
    "answers": [
     {
      "num": "Q1a",
      "ans": "8<sup>3</sup>",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "2<sup>3</sup> × 7<sup>2</sup>",
      "note": ""
     },
     {
      "num": "Q1c",
      "ans": "2<sup>3</sup> × 5<sup>2</sup>",
      "note": "8 × 25 = 200"
     },
     {
      "num": "Q2a",
      "ans": "27",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "256",
      "note": "16 × 16 = 256"
     },
     {
      "num": "Q2c",
      "ans": "1",
      "note": ""
     },
     {
      "num": "Q2d",
      "ans": "45",
      "note": ""
     },
     {
      "num": "Q3",
      "ans": "6<sup>2</sup>; 2<sup>6</sup> and 4<sup>3</sup> (equal); 3<sup>4</sup>",
      "note": "36; 64; 64; 81"
     }
    ]
   },
   {
    "name": "Squares and square roots",
    "answers": [
     {
      "num": "Q4a",
      "ans": "121",
      "note": ""
     },
     {
      "num": "Q4b",
      "ans": "6",
      "note": ""
     },
     {
      "num": "Q4c",
      "ans": "37",
      "note": "12 + 25 = 37"
     },
     {
      "num": "Q4d",
      "ans": "1",
      "note": ""
     },
     {
      "num": "Q5a",
      "ans": "9 m",
      "note": "√81 = 9"
     },
     {
      "num": "Q5b",
      "ans": "R3 420",
      "note": "4 × 9 = 36; 36 × 95 = 3 420"
     },
     {
      "num": "Q6",
      "ans": "14",
      "note": "196 = 2 × 2 × 7 × 7; 2 × 7 = 14"
     }
    ]
   },
   {
    "name": "Cubes and cube roots",
    "answers": [
     {
      "num": "Q7a",
      "ans": "216",
      "note": ""
     },
     {
      "num": "Q7b",
      "ans": "2",
      "note": ""
     },
     {
      "num": "Q7c",
      "ans": "48",
      "note": "64 − 16 = 48"
     },
     {
      "num": "Q7d",
      "ans": "2",
      "note": "1 + 1 = 2"
     },
     {
      "num": "Q8a",
      "ans": "64",
      "note": ""
     },
     {
      "num": "Q8b",
      "ans": "8",
      "note": "The inside is a cube of 2 × 2 × 2 = 8."
     },
     {
      "num": "Q9",
      "ans": "10",
      "note": "10 × 10 × 10 = 1 000"
     }
    ]
   },
   {
    "name": "Order of operations",
    "answers": [
     {
      "num": "Q10a",
      "ans": "56",
      "note": "36 + 20 = 56"
     },
     {
      "num": "Q10b",
      "ans": "8",
      "note": "64 ÷ 8 = 8"
     },
     {
      "num": "Q10c",
      "ans": "51",
      "note": "3 + 4 = 7; 100 − 49 = 51"
     },
     {
      "num": "Q10d",
      "ans": "4",
      "note": "25 − 9 = 16; √16 = 4"
     },
     {
      "num": "Q11",
      "ans": "25",
      "note": "The bracket comes first: 2 + 3 = 5 and 5<sup>2</sup> = 25."
     }
    ]
   },
   {
    "name": "Problems with exponents",
    "answers": [
     {
      "num": "Q12a",
      "ans": "125",
      "note": "5 × 5 × 5 = 125"
     },
     {
      "num": "Q12b",
      "ans": "4",
      "note": "5<sup>4</sup> = 625"
     },
     {
      "num": "Q12c",
      "ans": "155",
      "note": "5 + 25 + 125 = 155"
     },
     {
      "num": "Q13",
      "ans": "The doubling one: R924 more",
      "note": "Week 10: 2<sup>10</sup> = 1 024; 1 024 − 100 = 924"
     }
    ]
   }
  ]
 }
});
