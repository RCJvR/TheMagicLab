// Math Magician — Grade 7, Chapter 9 (Decimal Fractions)
// Generated from one bilingual source (scripts/math-gr7/gen_ch9.js); edit both languages there.
MathMagician.registerChapter(9, {
 "topics": [
  {
   "id": 901,
   "chapter": 9,
   "name": "Place value and comparing",
   "fullName": "Decimal place value, ordering and comparing",
   "lesson": {
    "heading": "Decimal place value, ordering and comparing",
    "sub": "Chapter 9 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/cheetah.webp\" srcset=\"/assets/stickers/cheetah@2x.webp 2x\" alt=\"\"><p>Two runners finish in 10,045 seconds and 10,05 seconds. Who wins? The difference is only 5 <strong>thousandths</strong> of a second. To see it, you must know what every digit is worth.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Tenths, hundredths, thousandths</div><p><table style=\"border-collapse:collapse;margin:8px 0\"><tr><th style=\"border:1.5px solid currentColor;padding:5px 10px;text-align:center;font-size:13px\">tens</th><th style=\"border:1.5px solid currentColor;padding:5px 10px;text-align:center;font-size:13px\">units</th><th style=\"border:1.5px solid currentColor;padding:5px 10px;text-align:center;font-size:13px\">tenths</th><th style=\"border:1.5px solid currentColor;padding:5px 10px;text-align:center;font-size:13px\">hun-<br>dredths</th><th style=\"border:1.5px solid currentColor;padding:5px 10px;text-align:center;font-size:13px\">thou-<br>sandths</th></tr><tr><td style=\"border:1.5px solid currentColor;padding:5px 10px;text-align:center;font-size:19px\">3</td><td style=\"border:1.5px solid currentColor;padding:5px 10px;text-align:center;font-size:19px\">6,</td><td style=\"border:1.5px solid currentColor;padding:5px 10px;text-align:center;font-size:19px\">2</td><td style=\"border:1.5px solid currentColor;padding:5px 10px;text-align:center;font-size:19px\">0</td><td style=\"border:1.5px solid currentColor;padding:5px 10px;text-align:center;font-size:19px\">7</td></tr></table>36,207 = 30 + 6 + 0,2 + 0,007<br>The 7 is worth <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">7</span><span>1000</span></span> = 0,007.<br>Say “thirty-six comma two zero seven”.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Zoom in on the number line</div><p>Cut the space between two hundredths into 10 equal parts. Each part is one thousandth.<br><svg viewBox=\"0 0 400 94\" style=\"width:100%;max-width:440px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><line x1=\"30\" y1=\"52\" x2=\"370\" y2=\"52\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"30\" y1=\"40\" x2=\"30\" y2=\"64\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"64\" y1=\"46\" x2=\"64\" y2=\"58\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"98\" y1=\"46\" x2=\"98\" y2=\"58\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"132\" y1=\"46\" x2=\"132\" y2=\"58\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"166\" y1=\"46\" x2=\"166\" y2=\"58\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"200\" y1=\"40\" x2=\"200\" y2=\"64\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"234\" y1=\"46\" x2=\"234\" y2=\"58\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"268\" y1=\"46\" x2=\"268\" y2=\"58\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"302\" y1=\"46\" x2=\"302\" y2=\"58\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"336\" y1=\"46\" x2=\"336\" y2=\"58\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"370\" y1=\"40\" x2=\"370\" y2=\"64\" stroke=\"currentColor\" stroke-width=\"3\"/><text x=\"30\" y=\"86\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">10,04</text><text x=\"370\" y=\"86\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">10,05</text><path d=\"M200 44 l-8 -16 h16 z\" fill=\"#f59e0b\"/><text x=\"200\" y=\"22\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">A</text></svg>A = 10,045<br>So 10,045 &lt; 10,05 and the first runner wins.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Which is bigger: 0,4 or 0,385?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Give both the same number of places: 0,400 and 0,385.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>400 thousandths &gt; 385 thousandths</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>So 0,4 &gt; 0,385. More digits does not mean bigger.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Count in 0,005</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>0,985; 0,99; 0,995; 1; 1,005</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Each step adds 5 thousandths.</span></div></div><div class=\"g4-sim\" id=\"g7-s901\"><h4>🎮 Zoom to the Thousandth</h4><p class=\"how\">Read the number at A. Then compare it with the other number.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const a = rnd(10, 890) * 10, i = rnd(1, 9), n = a + i, c = [n, Math.round(n / 10) * 10, Math.floor(n / 100) * 100 + rnd(0, 99), n + 1][rnd(0, 3)] || 5; return { k: n, a, n, i, c, w: [n / 10, i * 100, n < c ? 100 : n > c ? 300 : 200] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"sel\":{\"__fn\":\"(i, t, opts) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><select class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" style=\\\"width:auto;min-width:92px;padding:8px 4px\\\"><option value=\\\"\\\">?</option>' + opts.map((o, k) => '<option value=\\\"' + (k + 1) + '\\\">' + o + '</option>').join('') + '</select></label>'\"},\"D\":{\"__fn\":\"(n, p, keep) => { const s = String(n).padStart(p + 1, '0'), a = s.slice(0, s.length - p).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), b = p ? s.slice(-p) : '', c = keep ? b : b.replace(/0+$/, ''); return c ? a + ',' + c : a; }\"},\"zoom\":{\"__fn\":\"(a, n, la, lb, w) => { const X = i => 30 + i * 34; let g = '<line x1=\\\"30\\\" y1=\\\"52\\\" x2=\\\"370\\\" y2=\\\"52\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"3\\\"/>'; for (let i = 0; i <= 10; i++) g += '<line x1=\\\"' + X(i) + '\\\" y1=\\\"' + (i % 5 ? 46 : 40) + '\\\" x2=\\\"' + X(i) + '\\\" y2=\\\"' + (i % 5 ? 58 : 64) + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"' + (i % 10 ? 2 : 3) + '\\\"/>'; g += '<text x=\\\"30\\\" y=\\\"86\\\" font-size=\\\"19\\\" font-weight=\\\"700\\\" text-anchor=\\\"middle\\\" fill=\\\"currentColor\\\">' + la + '</text><text x=\\\"370\\\" y=\\\"86\\\" font-size=\\\"19\\\" font-weight=\\\"700\\\" text-anchor=\\\"middle\\\" fill=\\\"currentColor\\\">' + lb + '</text>'; if (n !== null) g += '<path d=\\\"M' + X(n - a) + ' 44 l-8 -16 h16 z\\\" fill=\\\"#f59e0b\\\"/><text x=\\\"' + X(n - a) + '\\\" y=\\\"22\\\" font-size=\\\"20\\\" font-weight=\\\"800\\\" text-anchor=\\\"middle\\\" fill=\\\"currentColor\\\">A</text>'; return '<svg viewBox=\\\"0 0 400 94\\\" style=\\\"width:100%;max-width:' + (w || 440) + 'px;display:block;margin:8px 0\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>'; }\"},\"show\":{\"__fn\":\"(d, L) => L.zoom(d.a, d.n, L.D(d.a, 3), L.D(d.a + 10, 3)) + L.inp(0, 'A =') + L.inp(1, L.f(0)) + L.sel(2, 'A □ ' + L.D(d.c, 3), ['&lt;', '=', '&gt;'])\"},\"err\":{\"__fn\":\"(i, d, L) => [L.f(1, L.D(d.a, 3, 1), d.i), L.f(2, L.D(d.n, 3)), L.f(3, L.D(d.n, 3, 1), L.D(d.c, 3, 1))][i]\"},\"ok\":{\"__fn\":\"(d, L) => L.f(4, L.D(d.n, 3), d.n < d.c ? '&lt;' : d.n > d.c ? '&gt;' : '=', L.D(d.c, 3))\"},\"ask\":\"The line is cut into ten equal parts. Each part is 0,001.\",\"t\":[\"Digit in the thousandths place of A\",\"Start at {0} and count {1} thousandths on.\",\"A is {0}. The thousandths digit is the third one after the comma.\",\"Write both with three places: {0} and {1}.\",\"Correct! A = {0} and {0} {1} {2}\"]}), document.getElementById('g7-s901')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Zeros at the end do not change a decimal: 2,5 = 2,50 = 2,500. Zeros in the middle do: 2,05 is not 2,5.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "What is the value of the 8 in 4,738?",
     "options": [
      "0,008",
      "8",
      "0,8",
      "0,08"
     ],
     "answer": 0,
     "topic": "Place value and comparing"
    },
    {
     "type": "input",
     "text": "Write as a decimal: 5 + <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">3</span><span>10</span></span> + <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">6</span><span>1000</span></span>",
     "answer": "5,306",
     "topic": "Place value and comparing"
    },
    {
     "type": "mc",
     "text": "Which sign belongs in the box? 0,4 □ 0,04",
     "options": [
      "&lt;",
      "=",
      "≈",
      "&gt;"
     ],
     "answer": 3,
     "topic": "Place value and comparing"
    },
    {
     "type": "input",
     "text": "What is the next number? 2,97; 2,98; 2,99; □",
     "answer": "3",
     "topic": "Place value and comparing"
    },
    {
     "type": "mc",
     "text": "Which list goes from the smallest to the biggest?",
     "options": [
      "0,601; 0,616; 0,61; 0,66",
      "0,66; 0,616; 0,61; 0,601",
      "0,601; 0,61; 0,616; 0,66",
      "0,61; 0,66; 0,601; 0,616"
     ],
     "answer": 2,
     "topic": "Place value and comparing"
    },
    {
     "type": "input",
     "text": "Which number lies exactly halfway between 3,2 and 3,21?",
     "answer": "3,205",
     "topic": "Place value and comparing"
    },
    {
     "type": "mc",
     "text": "Four learners jump 3,08 m; 3,8 m; 3,18 m and 3,108 m. Which jump is second best?",
     "options": [
      "3,108 m",
      "3,18 m",
      "3,8 m",
      "3,08 m"
     ],
     "answer": 1,
     "topic": "Place value and comparing"
    },
    {
     "type": "input",
     "text": "Use each of the digits 0, 3, 5 and 7 once. What is the smallest number with the form □,□□□ that is bigger than 3,1?",
     "answer": "3,507",
     "topic": "Place value and comparing"
    }
   ]
  },
  {
   "id": 902,
   "chapter": 9,
   "name": "Rounding off decimals",
   "fullName": "Rounding off decimal fractions",
   "lesson": {
    "heading": "Rounding off decimal fractions",
    "sub": "Chapter 9 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/coins.webp\" srcset=\"/assets/stickers/coins@2x.webp 2x\" alt=\"\"><p>Three friends share R50. The calculator shows 16,66666667. You cannot pay that! Round off to <strong>two decimal places</strong> to get rand and cents: R16,67.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Look one place further</div><p>1. Find the place you must keep.<br>2. Look at the <strong>next</strong> digit.<br>3. 0, 1, 2, 3, 4: leave the digit. 5, 6, 7, 8, 9: make it one bigger.<br>4,273 to 1 decimal place: keep the 2, look at the 7 → <strong>4,3</strong><br>4,273 to 2 decimal places: keep the 7, look at the 3 → <strong>4,27</strong></p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 See it on the line</div><p><svg viewBox=\"0 0 400 94\" style=\"width:100%;max-width:440px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><line x1=\"30\" y1=\"52\" x2=\"370\" y2=\"52\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"30\" y1=\"40\" x2=\"30\" y2=\"64\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"64\" y1=\"46\" x2=\"64\" y2=\"58\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"98\" y1=\"46\" x2=\"98\" y2=\"58\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"132\" y1=\"46\" x2=\"132\" y2=\"58\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"166\" y1=\"46\" x2=\"166\" y2=\"58\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"200\" y1=\"40\" x2=\"200\" y2=\"64\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"234\" y1=\"46\" x2=\"234\" y2=\"58\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"268\" y1=\"46\" x2=\"268\" y2=\"58\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"302\" y1=\"46\" x2=\"302\" y2=\"58\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"336\" y1=\"46\" x2=\"336\" y2=\"58\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"370\" y1=\"40\" x2=\"370\" y2=\"64\" stroke=\"currentColor\" stroke-width=\"3\"/><text x=\"30\" y=\"86\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">4,27</text><text x=\"370\" y=\"86\" font-size=\"19\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">4,28</text><path d=\"M132 44 l-8 -16 h16 z\" fill=\"#f59e0b\"/><text x=\"132\" y=\"22\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">A</text></svg>A = 4,273 is closer to 4,27 than to 4,28.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ When a 9 goes up</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Round 7,498 to 2 decimal places.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Keep the 9, look at the 8: the 9 becomes 10.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Write 0 and carry 1: 7,50</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Keep the zero. It shows that you rounded to 2 places.</span></div></div><div class=\"g4-sim\" id=\"g7-s902\"><h4>🎮 Three Ways to Round</h4><p class=\"how\">Round the number off to a whole number, to 1 place and to 2 places.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { let n; do n = rnd(1000, 49999); while (n % 10 === 0); const r = s => Math.floor(n / s + 0.5) * s; return { k: n, n, w: [r(1000) / 10, r(100) / 10, r(10) / 10] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"D\":{\"__fn\":\"(n, p, keep) => { const s = String(n).padStart(p + 1, '0'), a = s.slice(0, s.length - p).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), b = p ? s.slice(-p) : '', c = keep ? b : b.replace(/0+$/, ''); return c ? a + ',' + c : a; }\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\">' + L.D(d.n, 3, 1) + '</div>' + L.inp(0, L.f(0)) + L.inp(1, L.f(1)) + L.inp(2, L.f(2))\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(3 + i, String(d.n).slice(-3 + i)[0])\"},\"ok\":{\"__fn\":\"(d, L) => L.f(6, L.D(d.n, 3, 1), L.D(d.w[2], 2, 1))\"},\"ask\":\"For a whole number, look at the first digit after the comma.\",\"t\":[\"To a whole number\",\"To 1 decimal place\",\"To 2 decimal places\",\"Look at the tenths digit, {0}. Is it 5 or more?\",\"Look at the hundredths digit, {0}. Is it 5 or more?\",\"Look at the thousandths digit, {0}. Is it 5 or more?\",\"Correct! {0} ≈ {1} to 2 decimal places.\"]}), document.getElementById('g7-s902')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Always round the original number. 2,346 to 1 place is 2,3. If you first write 2,35 you get 2,4, and that is wrong.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Round 6,38 off to 1 decimal place.",
     "answer": "6,4",
     "topic": "Rounding off decimals"
    },
    {
     "type": "mc",
     "text": "Round 12,473 off to the nearest whole number.",
     "options": [
      "13",
      "12",
      "12,5",
      "10"
     ],
     "answer": 1,
     "topic": "Rounding off decimals"
    },
    {
     "type": "input",
     "text": "Round 0,745 off to 2 decimal places.",
     "answer": "0,75",
     "topic": "Rounding off decimals"
    },
    {
     "type": "mc",
     "text": "Round 9,961 off to 1 decimal place.",
     "options": [
      "10,0",
      "9,96",
      "9,9",
      "9,10"
     ],
     "answer": 0,
     "topic": "Rounding off decimals"
    },
    {
     "type": "input",
     "text": "A calculator shows 23,456789. Write the amount in rand and cents.",
     "answer": "R23,46",
     "topic": "Rounding off decimals"
    },
    {
     "type": "mc",
     "text": "Which number does <strong>not</strong> round off to 3,7?",
     "options": [
      "3,65",
      "3,749",
      "3,699",
      "3,75"
     ],
     "answer": 3,
     "topic": "Rounding off decimals"
    },
    {
     "type": "input",
     "text": "Estimate 19,87 × 4,12 by rounding off to whole numbers.",
     "answer": "80",
     "topic": "Rounding off decimals"
    },
    {
     "type": "input",
     "text": "A number has 2 decimal places. Rounded to 1 place it is 5,3. What is the smallest the number can be?",
     "answer": "5,25",
     "topic": "Rounding off decimals"
    }
   ]
  },
  {
   "id": 903,
   "chapter": 9,
   "name": "Adding and subtracting decimals",
   "fullName": "Adding and subtracting decimal fractions",
   "lesson": {
    "heading": "Adding and subtracting decimal fractions",
    "sub": "Chapter 9 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/scales.webp\" srcset=\"/assets/stickers/scales@2x.webp 2x\" alt=\"\"><p>An empty jar weighs 0,385 kg. Full of honey it weighs 1,2 kg. How much honey is inside? Write the commas <strong>under each other</strong> and fill the empty places with zeros.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Comma under comma</div><p><pre style=\"font-family:ui-monospace,Consolas,monospace;font-size:19px;line-height:1.45;font-weight:700;margin:8px 0;padding:8px 12px;border:1.5px solid currentColor;border-radius:8px;display:inline-block;background:none;color:inherit\">  1,200\n− 0,385\n───────\n  0,815</pre><br>1,2 = 1,200, so now every number has three places.<br>There is 0,815 kg of honey in the jar.<br>Check: 0,815 + 0,385 = 1,2</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Estimate first</div><p>Round off to whole numbers before you start.<br>14,75 + 8,306 is about 15 + 8 = 23.<br>The exact answer is 14,750 + 8,306 = 23,056. That is close to 23, so it makes sense.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ A whole number and a decimal</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Calculate 20 − 6,48.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Write 20 as 20,00.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>20,00 − 6,48 = 13,52</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Check: 13,52 + 6,48 = 20</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Two parts with a known difference</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A plank of 6,5 m is cut into two pieces. One piece is 1,3 m longer than the other. How long is each piece?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Take the extra 1,3 m away: 6,5 − 1,3 = 5,2</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Now the two pieces are equal: 5,2 ÷ 2 = 2,6</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>The short piece is 2,6 m and the long piece is 2,6 + 1,3 = 3,9 m.</span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>Check: 2,6 + 3,9 = 6,5 ✓</span></div></div><div class=\"g4-sim\" id=\"g7-s903\"><h4>🎮 Commas in Line</h4><p class=\"how\">Estimate with whole numbers. Then calculate in columns on paper.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const sub = rnd(0, 1), z = [1, 10, 100][rnd(0, 2)], y = z === 1 ? [10, 100, 1000][rnd(0, 2)] : 1; let a, b; do { a = rnd(2000, 40000); a -= a % z; b = rnd(1000, 30000); b -= b % y; } while ((sub && a - b < 1500) || a % 1000 === 500 || b % 1000 === 500 || (z > 1 && a % (z * 10) === 0)); const r = v => Math.round(v / 1000), N = sub ? a - b : a + b; return { k: sub + '-' + z + y, sub, a, b, ra: r(a), rb: r(b), w: [(sub ? r(a) - r(b) : r(a) + r(b)) * 100, N / 10] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"D\":{\"__fn\":\"(n, p, keep) => { const s = String(n).padStart(p + 1, '0'), a = s.slice(0, s.length - p).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), b = p ? s.slice(-p) : '', c = keep ? b : b.replace(/0+$/, ''); return c ? a + ',' + c : a; }\"},\"col9\":{\"__fn\":\"(a, b, op, c) => { const L = Math.max(a.length, b.length, (c || '').length), p = s => s.padStart(L, ' '); return '<pre style=\\\"font-family:ui-monospace,Consolas,monospace;font-size:19px;line-height:1.45;font-weight:700;margin:8px 0;padding:8px 12px;border:1.5px solid currentColor;border-radius:8px;display:inline-block;background:none;color:inherit\\\">  ' + p(a).replace(/ /g, ' ') + '\\\\n' + op + ' ' + p(b).replace(/ /g, ' ') + '\\\\n' + '─'.repeat(L + 2) + '\\\\n  ' + (c ? p(c).replace(/ /g, ' ') : '?') + '</pre>'; }\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\" style=\\\"font-size:26px\\\">' + L.D(d.a, 3) + (d.sub ? ' − ' : ' + ') + L.D(d.b, 3) + '</div>' + L.inp(0, L.f(0)) + L.inp(1, L.f(1), '', 110)\"},\"err\":{\"__fn\":\"(i, d, L) => i ? L.f(3) + '<br>' + L.col9(L.D(d.a, 3, 1), L.D(d.b, 3, 1), d.sub ? '−' : '+') : L.f(2, d.ra, d.rb)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(4) + '<br>' + L.col9(L.D(d.a, 3, 1), L.D(d.b, 3, 1), d.sub ? '−' : '+', L.D(d.sub ? d.a - d.b : d.a + d.b, 3, 1))\"},\"ask\":\"Round each number off to a whole number for the estimate.\",\"t\":[\"Estimate\",\"Exact answer\",\"Round off: the numbers become {0} and {1}.\",\"Put the commas under each other and fill in zeros:\",\"Correct! Is it close to your estimate?\"]}), document.getElementById('g7-s903')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Line up the commas, not the last digits. 3,5 + 0,25 is 3,75 and not 0,60.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Calculate: 4,25 + 3,5",
     "answer": "7,75",
     "topic": "Adding and subtracting decimals"
    },
    {
     "type": "mc",
     "text": "Calculate: 0,8 − 0,35",
     "options": [
      "0,27",
      "0,53",
      "0,45",
      "0,55"
     ],
     "answer": 2,
     "topic": "Adding and subtracting decimals"
    },
    {
     "type": "input",
     "text": "Calculate: 12,406 + 7,98",
     "answer": "20,386",
     "topic": "Adding and subtracting decimals"
    },
    {
     "type": "input",
     "text": "Calculate: 10 − 3,725",
     "answer": "6,275",
     "topic": "Adding and subtracting decimals"
    },
    {
     "type": "mc",
     "text": "Which is the best estimate for 48,97 − 21,08?",
     "options": [
      "27",
      "30",
      "28",
      "70"
     ],
     "answer": 2,
     "topic": "Adding and subtracting decimals"
    },
    {
     "type": "input",
     "text": "A relay team runs 11,42 s; 10,987 s; 11,3 s and 10,605 s. What is the total time in seconds?",
     "answer": "44,312",
     "altAnswers": [
      "44,312 s",
      "44.312 s"
     ],
     "topic": "Adding and subtracting decimals"
    },
    {
     "type": "mc",
     "text": "Lindi calculates 5,6 + 0,24 and gets 8,0. What went wrong?",
     "options": [
      "Lindi subtracted.",
      "The commas were not under each other.",
      "Lindi rounded off.",
      "Nothing. It is right."
     ],
     "answer": 1,
     "topic": "Adding and subtracting decimals"
    },
    {
     "type": "input",
     "text": "The sum of two numbers is 9,3. Their difference is 2,14. What is the bigger number?",
     "answer": "5,72",
     "topic": "Adding and subtracting decimals"
    }
   ]
  },
  {
   "id": 904,
   "chapter": 9,
   "name": "Multiplying decimals",
   "fullName": "Multiplying decimal fractions",
   "lesson": {
    "heading": "Multiplying decimal fractions",
    "sub": "Chapter 9 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/cotton-tshirt.webp\" srcset=\"/assets/stickers/cotton-tshirt@2x.webp 2x\" alt=\"\"><p>Cloth costs R62,50 a metre and you need 1,4 m. Multiply as if there are <strong>no commas</strong>, and then put the comma in the right place.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 See the pattern</div><p>15 × 3 = 45<br>1,5 × 3 = 4,5<br>0,15 × 3 = 0,45<br>0,15 × 0,3 = 0,045<br>The digits stay the same. Count the decimal places in the question: the answer has just as many.<br>0,15 (two places) × 0,3 (one place) → three places</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Multiply by 10, 100 and 1 000</div><p>Every digit moves to a bigger place.<br>3,025 × 10 = 30,25<br>3,025 × 100 = 302,5<br>3,025 × 1 000 = 3 025</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ The cloth: 62,50 × 1,4</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Use 62,5 × 1,4. Without commas: 625 × 14 = 8 750</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>One place + one place = two places: 87,50</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Estimate: 60 × 1,5 = 90, so R87,50 makes sense.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Zeros in front: 0,02 × 0,4</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>2 × 4 = 8</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Two places + one place = three places</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>0,02 × 0,4 = 0,008</span></div></div><div class=\"g4-sim\" id=\"g7-s904\"><h4>🎮 Where Does the Comma Go?</h4><p class=\"how\">Multiply the whole numbers. Count the decimal places. Then write the answer.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const A = rnd(0, 1) ? rnd(11, 25) : rnd(3, 9), B = rnd(2, 9), [p, q] = [[1, 0], [2, 0], [3, 0], [1, 1], [2, 1], [2, 1]][rnd(0, 5)]; return { k: A + '-' + B, A, B, p, q, w: [A * B * 100, (p + q) * 100, A * B * 100 / 10 ** (p + q)] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"D\":{\"__fn\":\"(n, p, keep) => { const s = String(n).padStart(p + 1, '0'), a = s.slice(0, s.length - p).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), b = p ? s.slice(-p) : '', c = keep ? b : b.replace(/0+$/, ''); return c ? a + ',' + c : a; }\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\" style=\\\"font-size:26px\\\">' + L.D(d.A, d.p) + ' × ' + L.D(d.B, d.q) + '</div>' + L.inp(0, L.f(0, d.A, d.B)) + L.inp(1, L.f(1)) + L.inp(2, L.f(2))\"},\"err\":{\"__fn\":\"(i, d, L) => [L.f(3, d.A, d.B), L.f(4, L.D(d.A, d.p), d.p, L.D(d.B, d.q), d.q), L.f(5, d.A * d.B, d.p + d.q)][i]\"},\"ok\":{\"__fn\":\"(d, L) => L.f(6, L.D(d.A, d.p), L.D(d.B, d.q), L.D(d.A * d.B, d.p + d.q))\"},\"ask\":\"First forget about the commas.\",\"t\":[\"{0} × {1}\",\"Decimal places altogether\",\"Answer\",\"Forget the commas: {0} × {1}.\",\"{0} has {1} and {2} has {3}. Add them.\",\"Start with {0}. The answer needs {1} places after the comma. Put zeros in front if you run out of digits.\",\"Correct! {0} × {1} = {2}\"]}), document.getElementById('g7-s904')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Multiplying by a number smaller than 1 makes the answer smaller: 8 × 0,5 = 4.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Calculate: 0,7 × 6",
     "answer": "4,2",
     "topic": "Multiplying decimals"
    },
    {
     "type": "mc",
     "text": "Calculate: 4,06 × 100",
     "options": [
      "406",
      "40,6",
      "4,0600",
      "4 060"
     ],
     "answer": 0,
     "topic": "Multiplying decimals"
    },
    {
     "type": "input",
     "text": "Calculate: 0,3 × 0,2",
     "answer": "0,06",
     "topic": "Multiplying decimals"
    },
    {
     "type": "input",
     "text": "Calculate: 2,135 × 4",
     "answer": "8,54",
     "topic": "Multiplying decimals"
    },
    {
     "type": "mc",
     "text": "You know that 47 × 12 = 564. What is 4,7 × 0,12?",
     "options": [
      "56,4",
      "0,0564",
      "5,64",
      "0,564"
     ],
     "answer": 3,
     "topic": "Multiplying decimals"
    },
    {
     "type": "mc",
     "text": "Which answer is the biggest?",
     "options": [
      "35 × 0,99",
      "35 × 0,2",
      "35 × 0,102",
      "35 × 1,02"
     ],
     "answer": 3,
     "topic": "Multiplying decimals"
    },
    {
     "type": "input",
     "text": "Apples cost R24,60 per kg. What do 1,5 kg cost?",
     "answer": "R36,90",
     "topic": "Multiplying decimals"
    },
    {
     "type": "input",
     "text": "Multiply a number by 0,5 and then by 0,2. Which single number gives the same result?",
     "answer": "0,1",
     "topic": "Multiplying decimals"
    }
   ]
  },
  {
   "id": 905,
   "chapter": 9,
   "name": "Dividing decimals",
   "fullName": "Dividing decimals by whole numbers, and problems",
   "lesson": {
    "heading": "Dividing decimals by whole numbers, and problems",
    "sub": "Chapter 9 · Topic 5",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/copper-wire.webp\" srcset=\"/assets/stickers/copper-wire@2x.webp 2x\" alt=\"\"><p>A 7,5 m wire is cut into 6 equal pieces. How long is each piece? Divide as usual, and keep the comma of the answer <strong>above</strong> the comma in the question.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Divide place by place</div><p>7,5 ÷ 6<br>7 units ÷ 6 = 1, remainder 1 unit. That is 10 tenths.<br>10 + 5 = 15 tenths; 15 ÷ 6 gives 2 tenths, remainder 3 tenths. That is 30 hundredths.<br>30 hundredths ÷ 6 = 5 hundredths<br>Answer: <strong>1,25 m</strong>. Check: 1,25 × 6 = 7,5</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Divide by 10, 100 and 1 000</div><p>Every digit moves to a smaller place.<br>42,5 ÷ 10 = 4,25<br>42,5 ÷ 100 = 0,425<br>425 ÷ 1 000 = 0,425</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Use what you know: 0,056 ÷ 8</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>56 ÷ 8 = 7</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>56 thousandths ÷ 8 = 7 thousandths</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>0,056 ÷ 8 = 0,007</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ A fraction is a division</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">3</span><span>8</span></span> = 3 ÷ 8</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>3,000 ÷ 8 = 0,375</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>So <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">3</span><span>8</span></span> = 0,375</span></div></div><div class=\"g4-sim\" id=\"g7-s905\"><h4>🎮 Share the Wire</h4><p class=\"how\">Divide the length of the wire. Work on paper.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const m = rnd(3, 9), t = rnd(15, 900) * 10, n = t * m; return { k: m + '-' + n, m, t, n, w: [n / 100, n / 1000, t / 10] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"D\":{\"__fn\":\"(n, p, keep) => { const s = String(n).padStart(p + 1, '0'), a = s.slice(0, s.length - p).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), b = p ? s.slice(-p) : '', c = keep ? b : b.replace(/0+$/, ''); return c ? a + ',' + c : a; }\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\" style=\\\"font-size:24px\\\">' + L.f(0, L.D(d.n, 3)) + '</div>' + L.inp(0, L.D(d.n, 3) + ' ÷ 10', 'm', 100) + L.inp(1, L.D(d.n, 3) + ' ÷ 100', 'm', 100) + L.inp(2, L.D(d.n, 3) + ' ÷ ' + d.m, 'm', 100)\"},\"err\":{\"__fn\":\"(i, d, L) => i < 2 ? L.f(1 + i) : L.f(3, '□', d.m, L.D(d.n, 3)) + ' ' + L.f(4, d.n / 10, d.m)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(5, L.D(d.t, 3), d.m, L.D(d.n, 3))\"},\"ask\":\"Every digit moves one place smaller when you divide by 10.\",\"t\":[\"Wire: {0} m\",\"Every digit moves one place to the right.\",\"Every digit moves two places to the right.\",\"Think: {0} × {1} = {2}.\",\"In hundredths: {0} ÷ {1}.\",\"Correct! Check: {0} × {1} = {2}\"]}), document.getElementById('g7-s905')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>If there is a remainder, add a zero after the last decimal and keep on dividing: 7,5 = 7,50.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Calculate: 8,4 ÷ 4",
     "answer": "2,1",
     "topic": "Dividing decimals"
    },
    {
     "type": "mc",
     "text": "Calculate: 36,2 ÷ 100",
     "options": [
      "3,62",
      "3 620",
      "0,362",
      "0,0362"
     ],
     "answer": 2,
     "topic": "Dividing decimals"
    },
    {
     "type": "input",
     "text": "Calculate: 0,315 ÷ 5",
     "answer": "0,063",
     "topic": "Dividing decimals"
    },
    {
     "type": "input",
     "text": "Calculate: 9 ÷ 4",
     "answer": "2,25",
     "topic": "Dividing decimals"
    },
    {
     "type": "mc",
     "text": "6 bottles of water cost R81. What does one bottle cost?",
     "options": [
      "R14",
      "R13,50",
      "R13,30",
      "R13,05"
     ],
     "answer": 1,
     "topic": "Dividing decimals"
    },
    {
     "type": "input",
     "text": "8 identical books in a box weigh 5 kg altogether. The box weighs 0,2 kg of that. How many kg does one book weigh?",
     "answer": "0,6",
     "altAnswers": [
      "0,6 kg",
      "0.6 kg"
     ],
     "topic": "Dividing decimals"
    },
    {
     "type": "mc",
     "text": "Which pack is the cheapest per 100 g?",
     "options": [
      "1,5 kg for R84",
      "200 g for R12,50",
      "500 g for R30",
      "1 kg for R57"
     ],
     "answer": 0,
     "topic": "Dividing decimals"
    },
    {
     "type": "input",
     "text": "A stack of 250 sheets of paper is 2,75 cm thick. How thick is one sheet, in mm?",
     "answer": "0,11",
     "altAnswers": [
      "0,11 mm",
      "0.11 mm"
     ],
     "topic": "Dividing decimals"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 9,
  "chapterName": "Decimal Fractions",
  "topics": [
   {
    "name": "Place value and comparing",
    "questions": [
     {
      "num": "1",
      "text": "Write as a decimal.",
      "parts": [
       {
        "label": "a)",
        "text": "12 + <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">4</span><span>100</span></span> + <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">9</span><span>1000</span></span>",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">27</span><span>1000</span></span>",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "three hundred and five thousandths",
        "marks": 1
       }
      ]
     },
     {
      "num": "2",
      "text": "Fill in &lt;, = or &gt;.",
      "parts": [
       {
        "label": "a)",
        "text": "7,09 □ 7,1",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "0,650 □ 0,65",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "2,031 □ 2,013",
        "marks": 1
       }
      ]
     },
     {
      "num": "3",
      "text": "Count on. Write the next three numbers.",
      "parts": [
       {
        "label": "a)",
        "text": "0,992; 0,995; 0,998; …",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "5,04; 5,03; 5,02; …",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Rounding off decimals",
    "questions": [
     {
      "num": "4",
      "text": "Copy the table. Round each number off to a whole number, to 1 place and to 2 places.",
      "parts": [
       {
        "label": "a)",
        "text": "8,627",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "0,905",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "39,996",
        "marks": 3
       }
      ]
     },
     {
      "num": "5",
      "text": "7 friends share a bill of R500 equally.",
      "parts": [
       {
        "label": "a)",
        "text": "How much must each one pay? Use a calculator and round off to cents.",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Will they collect exactly R500? Explain.",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Adding and subtracting decimals",
    "questions": [
     {
      "num": "6",
      "text": "Estimate first. Then calculate.",
      "parts": [
       {
        "label": "a)",
        "text": "34,7 + 8,056",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "60,02 − 18,4",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "0,999 + 0,09 + 0,9",
        "marks": 3
       }
      ]
     },
     {
      "num": "7",
      "text": "A plank is 3,6 m long. You saw off pieces of 1,25 m and 0,875 m.",
      "parts": [
       {
        "label": "a)",
        "text": "How long are the two pieces together?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "How much of the plank is left?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Multiplying decimals",
    "questions": [
     {
      "num": "8",
      "text": "Calculate:",
      "parts": [
       {
        "label": "a)",
        "text": "0,045 × 10",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "3,6 × 7",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "1,25 × 0,8",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "0,34 × 2,6",
        "marks": 3
       }
      ]
     },
     {
      "num": "9",
      "text": "Use 23 × 16 = 368 to write the answers.",
      "parts": [
       {
        "label": "a)",
        "text": "2,3 × 16",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "2,3 × 1,6",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "0,23 × 1,6",
        "marks": 1
       }
      ]
     },
     {
      "num": "10",
      "text": "A car uses 0,075 litres of petrol per kilometre. Petrol costs R22,40 per litre.",
      "parts": [
       {
        "label": "a)",
        "text": "How many litres does it use for 200 km?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "What does the petrol for the trip cost?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Dividing decimals",
    "questions": [
     {
      "num": "11",
      "text": "Calculate:",
      "parts": [
       {
        "label": "a)",
        "text": "14,7 ÷ 7",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "0,096 ÷ 8",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "5,1 ÷ 4",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "608 ÷ 1 000",
        "marks": 1
       }
      ]
     },
     {
      "num": "12",
      "text": "Write as a decimal. You may divide.",
      "parts": [
       {
        "label": "a)",
        "text": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">5</span><span>8</span></span>",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "<span style=\"white-space:nowrap;font-weight:800\">2<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">3</span><span>4</span></span></span>",
        "marks": 1
       }
      ]
     },
     {
      "num": "13",
      "text": "A tin holds 1,5 litres of paint. Three learners share 4 tins equally.",
      "parts": [
       {
        "label": "a)",
        "text": "How much paint is there altogether?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "How much paint does each one get?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Each one uses 0,35 litres. How much paint is left altogether?",
        "marks": 3
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 9,
  "chapterName": "Chapter 9 — Decimal Fractions",
  "topics": [
   {
    "name": "Place value and comparing",
    "answers": [
     {
      "num": "Q1a",
      "ans": "12,049",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "0,027",
      "note": ""
     },
     {
      "num": "Q1c",
      "ans": "0,305",
      "note": ""
     },
     {
      "num": "Q2a",
      "ans": "&lt;",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "=",
      "note": ""
     },
     {
      "num": "Q2c",
      "ans": "&gt;",
      "note": ""
     },
     {
      "num": "Q3a",
      "ans": "1,001; 1,004; 1,007",
      "note": "+ 0,003"
     },
     {
      "num": "Q3b",
      "ans": "5,01; 5; 4,99",
      "note": "− 0,01"
     }
    ]
   },
   {
    "name": "Rounding off decimals",
    "answers": [
     {
      "num": "Q4a",
      "ans": "9; 8,6; 8,63",
      "note": ""
     },
     {
      "num": "Q4b",
      "ans": "1; 0,9; 0,91",
      "note": ""
     },
     {
      "num": "Q4c",
      "ans": "40; 40,0; 40,00",
      "note": ""
     },
     {
      "num": "Q5a",
      "ans": "R71,43",
      "note": ""
     },
     {
      "num": "Q5b",
      "ans": "No, 1c too much",
      "note": "7 × 71,43 = 500,01"
     }
    ]
   },
   {
    "name": "Adding and subtracting decimals",
    "answers": [
     {
      "num": "Q6a",
      "ans": "42,756",
      "note": "35 + 8 = 43"
     },
     {
      "num": "Q6b",
      "ans": "41,62",
      "note": "60 − 18 = 42"
     },
     {
      "num": "Q6c",
      "ans": "1,989",
      "note": "1 + 0 + 1 = 2"
     },
     {
      "num": "Q7a",
      "ans": "2,125 m",
      "note": "1,250 + 0,875 = 2,125"
     },
     {
      "num": "Q7b",
      "ans": "1,475 m",
      "note": "3,600 − 2,125 = 1,475"
     }
    ]
   },
   {
    "name": "Multiplying decimals",
    "answers": [
     {
      "num": "Q8a",
      "ans": "0,45",
      "note": ""
     },
     {
      "num": "Q8b",
      "ans": "25,2",
      "note": ""
     },
     {
      "num": "Q8c",
      "ans": "1",
      "note": "125 × 8 = 1 000"
     },
     {
      "num": "Q8d",
      "ans": "0,884",
      "note": "34 × 26 = 884"
     },
     {
      "num": "Q9a",
      "ans": "36,8",
      "note": ""
     },
     {
      "num": "Q9b",
      "ans": "3,68",
      "note": ""
     },
     {
      "num": "Q9c",
      "ans": "0,368",
      "note": ""
     },
     {
      "num": "Q10a",
      "ans": "15 litres",
      "note": "0,075 × 200 = 15"
     },
     {
      "num": "Q10b",
      "ans": "R336",
      "note": "15 × 22,4 = 336"
     }
    ]
   },
   {
    "name": "Dividing decimals",
    "answers": [
     {
      "num": "Q11a",
      "ans": "2,1",
      "note": ""
     },
     {
      "num": "Q11b",
      "ans": "0,012",
      "note": ""
     },
     {
      "num": "Q11c",
      "ans": "1,275",
      "note": "5,100 ÷ 4"
     },
     {
      "num": "Q11d",
      "ans": "0,608",
      "note": ""
     },
     {
      "num": "Q12a",
      "ans": "0,625",
      "note": "5,000 ÷ 8 = 0,625"
     },
     {
      "num": "Q12b",
      "ans": "2,75",
      "note": ""
     },
     {
      "num": "Q13a",
      "ans": "6 litres",
      "note": "1,5 × 4 = 6"
     },
     {
      "num": "Q13b",
      "ans": "2 litres",
      "note": "6 ÷ 3 = 2"
     },
     {
      "num": "Q13c",
      "ans": "4,95 litres",
      "note": "3 × 0,35 = 1,05; 6 − 1,05 = 4,95"
     }
    ]
   }
  ]
 }
});
