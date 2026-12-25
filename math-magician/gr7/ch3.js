// Math Magician — Grade 7, Chapter 3 (Ratio, Rate and Financial Maths)
// Generated from one bilingual source (scripts/math-gr7/gen_ch3.js); edit both languages there.
MathMagician.registerChapter(3, {
 "topics": [
  {
   "id": 301,
   "chapter": 3,
   "name": "Ratio",
   "fullName": "Comparing amounts with a ratio",
   "lesson": {
    "heading": "Comparing amounts with a ratio",
    "sub": "Chapter 3 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/cool-drink.webp\" srcset=\"/assets/stickers/cool-drink@2x.webp 2x\" alt=\"\"><p>To make juice you mix 1 cup of syrup with 4 cups of water. For a party you use 5 cups of syrup and 20 cups of water. The taste stays the same, because the <strong>ratio</strong> stays the same.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 What is a ratio?</div><p>A <strong>ratio</strong> compares two amounts of the same kind.<br>Syrup to water is 1 to 4. We write <strong>1 : 4</strong>.<svg viewBox=\"0 0 400 82\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><rect x=\"8.0\" y=\"6\" width=\"76.8\" height=\"46\" fill=\"#f59e0b\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"46.4\" y=\"74\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">syrup</text><rect x=\"84.8\" y=\"6\" width=\"76.8\" height=\"46\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2\"/><rect x=\"161.6\" y=\"6\" width=\"76.8\" height=\"46\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2\"/><rect x=\"238.4\" y=\"6\" width=\"76.8\" height=\"46\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2\"/><rect x=\"315.2\" y=\"6\" width=\"76.8\" height=\"46\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"238.4\" y=\"74\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">water</text></svg>The order matters: water to syrup is 4 : 1.<br>A ratio has no units. If the units differ, make them the same first: 50 cm to 2 m is 50 : 200 = 1 : 4.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Simplest form</div><p>Divide both numbers by their HCF. 18 : 24 → divide both by 6 → <strong>3 : 4</strong>.<br>Multiplying both numbers by the same number also keeps the ratio: 3 : 4 is the same as 30 : 40.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Find the missing amount</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Cement and sand are mixed 2 : 5. You have 8 buckets of cement. How much sand do you need?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>2 became 8, so the factor is 8 ÷ 2 = 4.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Sand: 5 × 4 = 20 buckets</span></div></div><div class=\"g4-sim\" id=\"g7-s301\"><h4>🎮 Bead Ratio</h4><p class=\"how\">Count the beads. Write the ratio in its simplest form.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const gcd = (x, y) => y ? gcd(y, x % y) : x; let p, q, m; do { p = rnd(1, 5); q = rnd(1, 7); m = rnd(2, 6); } while (p === q || gcd(p, q) > 1 || (p + q) * m > 36); return { k: p + '-' + q, p, q, m, a: p * m, b: q * m, w: [m * 100, p * 100, q * 100, (p + q) * m * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"beads\":{\"__fn\":\"(a, b, w) => { let g = ''; for (let i = 0; i < a + b; i++) g += '<circle cx=\\\"' + (18 + (i % 12) * 33) + '\\\" cy=\\\"' + (18 + Math.floor(i / 12) * 34) + '\\\" r=\\\"13\\\" fill=\\\"' + (i < a ? '#f59e0b' : '#38bdf8') + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\"/>'; return '<svg viewBox=\\\"0 0 400 ' + (Math.ceil((a + b) / 12) * 34 + 4) + '\\\" style=\\\"width:100%;max-width:' + (w || 440) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>'; }\"},\"show\":{\"__fn\":\"(d, L) => L.beads(d.a, d.b) + '<p>' + L.f(0, d.a, d.b) + '</p>' + L.inp(0, L.f(1, d.a, d.b)) + L.inp(1, L.f(2)) + L.inp(2, L.f(3)) + L.inp(3, L.f(4))\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(5, d.a, d.b) : i === 3 ? L.f(6) : L.f(7, d.m)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(8, d.a, d.b, d.p, d.q)\"},\"ask\":\"Start with the HCF.\",\"t\":[\"Orange to blue is {0} : {1}.\",\"HCF of {0} and {1}\",\"Simplest form: orange\",\"Simplest form: blue\",\"How many beads altogether?\",\"What is the biggest number that goes into both {0} and {1}?\",\"Add the orange and the blue beads.\",\"Divide the number of beads by the HCF, {0}.\",\"Correct! {0} : {1} = {2} : {3}\"]}), document.getElementById('g7-s301')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Read the order in the question. “Girls to boys” and “boys to girls” are different ratios.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "What is the ratio of orange beads to blue beads?<svg viewBox=\"0 0 400 38\" style=\"width:100%;max-width:300px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><circle cx=\"18\" cy=\"18\" r=\"13\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"51\" cy=\"18\" r=\"13\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"84\" cy=\"18\" r=\"13\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"117\" cy=\"18\" r=\"13\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"150\" cy=\"18\" r=\"13\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"183\" cy=\"18\" r=\"13\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"216\" cy=\"18\" r=\"13\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"249\" cy=\"18\" r=\"13\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/></svg>",
     "options": [
      "3 : 5",
      "5 : 3",
      "3 : 8",
      "5 : 8"
     ],
     "answer": 0,
     "topic": "Ratio"
    },
    {
     "type": "mc",
     "text": "Write 20 : 45 in its simplest form.",
     "options": [
      "9 : 4",
      "2 : 4",
      "10 : 22",
      "4 : 9"
     ],
     "answer": 3,
     "topic": "Ratio"
    },
    {
     "type": "input",
     "text": "Complete: 3 : 7 = 15 : □",
     "answer": "35",
     "topic": "Ratio"
    },
    {
     "type": "mc",
     "text": "Write 40 cm to 3 m as a ratio in its simplest form.",
     "options": [
      "4 : 3",
      "3 : 40",
      "2 : 15",
      "40 : 3"
     ],
     "answer": 2,
     "topic": "Ratio"
    },
    {
     "type": "mc",
     "text": "A class has 12 boys and 16 girls. What is the ratio of girls to all the learners?",
     "options": [
      "4 : 3",
      "4 : 7",
      "3 : 7",
      "3 : 4"
     ],
     "answer": 1,
     "topic": "Ratio"
    },
    {
     "type": "input",
     "text": "Red and yellow paint are mixed 5 : 3. You use 12 litres of yellow. How many litres of red do you need?",
     "answer": "20",
     "altAnswers": [
      "20 ℓ",
      "20 l"
     ],
     "topic": "Ratio"
    },
    {
     "type": "mc",
     "text": "Juice A is mixed 2 : 7 (syrup to water). Juice B is mixed 3 : 12. Which one is sweeter?",
     "options": [
      "You cannot tell.",
      "A",
      "B",
      "They taste the same."
     ],
     "answer": 1,
     "topic": "Ratio"
    },
    {
     "type": "input",
     "text": "The ratio of cats to dogs is 2 : 5. There are 18 more dogs than cats. How many dogs are there?",
     "answer": "30",
     "topic": "Ratio"
    }
   ]
  },
  {
   "id": 302,
   "chapter": 3,
   "name": "Sharing in a ratio",
   "fullName": "Sharing an amount in a given ratio",
   "lesson": {
    "heading": "Sharing an amount in a given ratio",
    "sub": "Chapter 3 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/car.webp\" srcset=\"/assets/stickers/car@2x.webp 2x\" alt=\"\"><p>Lebo washed cars for 3 hours and Dani for 2 hours. They earned R450 together. Is it fair if each gets half? It is fairer to share the money in the ratio <strong>3 : 2</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Three steps</div><p>1. <strong>Add</strong> the parts: 3 + 2 = 5 parts.<br>2. Find <strong>one part</strong>: 450 ÷ 5 = 90.<br>3. <strong>Multiply</strong>: Lebo gets 3 × 90 = R270 and Dani gets 2 × 90 = R180.<svg viewBox=\"0 0 400 82\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><rect x=\"8.0\" y=\"6\" width=\"76.8\" height=\"46\" fill=\"#f59e0b\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"46.4\" y=\"35\" font-size=\"17\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">R90</text><rect x=\"84.8\" y=\"6\" width=\"76.8\" height=\"46\" fill=\"#f59e0b\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"123.2\" y=\"35\" font-size=\"17\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">R90</text><rect x=\"161.6\" y=\"6\" width=\"76.8\" height=\"46\" fill=\"#f59e0b\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"200.0\" y=\"35\" font-size=\"17\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">R90</text><text x=\"123.2\" y=\"74\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Lebo R270</text><rect x=\"238.4\" y=\"6\" width=\"76.8\" height=\"46\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"276.8\" y=\"35\" font-size=\"17\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">R90</text><rect x=\"315.2\" y=\"6\" width=\"76.8\" height=\"46\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"353.6\" y=\"35\" font-size=\"17\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">R90</text><text x=\"315.2\" y=\"74\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Dani R180</text></svg>Check: 270 + 180 = 450</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Three shares</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Share 84 sweets in the ratio 1 : 2 : 4.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>1 + 2 + 4 = 7 parts</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>84 ÷ 7 = 12 sweets in one part</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>The shares are 12, 24 and 48. Check: 12 + 24 + 48 = 84</span></div></div><div class=\"g4-sim\" id=\"g7-s302\"><h4>🎮 Share It Fairly</h4><p class=\"how\">Share the money in the given ratio.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const gcd = (x, y) => y ? gcd(y, x % y) : x; let p, q; do { p = rnd(1, 7); q = rnd(1, 7); } while (p === q || gcd(p, q) > 1 || p + q > 10); const u = [6, 8, 12, 15, 20, 25, 30, 45, 50, 60][rnd(0, 9)]; return { k: p + '-' + q, p, q, u, T: (p + q) * u, w: [(p + q) * 100, u * 100, p * u * 100, q * u * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"bars\":{\"__fn\":\"(cnt, labels, t, w) => { const n = cnt.reduce((a, b) => a + b, 0), u = 384 / n, C = ['#f59e0b', '#38bdf8', '#9ed43c']; let x = 8, g = ''; cnt.forEach((c, i) => { const x0 = x; for (let k = 0; k < c; k++) { g += '<rect x=\\\"' + x.toFixed(1) + '\\\" y=\\\"6\\\" width=\\\"' + u.toFixed(1) + '\\\" height=\\\"46\\\" fill=\\\"' + C[i] + '\\\" fill-opacity=\\\".45\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\"/>' + (t ? '<text x=\\\"' + (x + u / 2).toFixed(1) + '\\\" y=\\\"35\\\" font-size=\\\"17\\\" font-weight=\\\"800\\\" text-anchor=\\\"middle\\\" fill=\\\"currentColor\\\">' + t + '</text>' : ''); x += u; } g += '<text x=\\\"' + ((x0 + x) / 2).toFixed(1) + '\\\" y=\\\"74\\\" font-size=\\\"18\\\" font-weight=\\\"700\\\" text-anchor=\\\"middle\\\" fill=\\\"currentColor\\\">' + labels[i] + '</text>'; }); return '<svg viewBox=\\\"0 0 400 82\\\" style=\\\"width:100%;max-width:' + (w || 440) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>'; }\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\" style=\\\"font-size:24px\\\">' + L.f(0, d.T, d.p, d.q) + '</div>' + L.bars([d.p, d.q], ['Ayanda', 'Sam'], '?') + L.inp(0, L.f(1)) + L.inp(1, L.f(2)) + L.inp(2, L.f(3)) + L.inp(3, L.f(4))\"},\"err\":{\"__fn\":\"(i, d, L) => [L.f(5, d.p, d.q), L.f(6, d.T, d.p + d.q), L.f(7, d.p, d.u), L.f(7, d.q, d.u)][i]\"},\"ok\":{\"__fn\":\"(d, L) => L.f(8, d.p * d.u, d.q * d.u, d.T)\"},\"ask\":\"How many equal parts are there?\",\"t\":[\"Share R{0} in the ratio {1} : {2}\",\"Number of parts\",\"One part: R\",\"Ayanda gets R\",\"Sam gets R\",\"Add the parts: {0} + {1}.\",\"Divide the money by the number of parts: {0} ÷ {1}.\",\"Multiply: {0} parts × R{1}.\",\"Correct! Check: {0} + {1} = {2}\"]}), document.getElementById('g7-s302')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Do not divide the total by 3 and then by 2. Always add the parts first.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "R60 is shared in the ratio 1 : 2. How many equal parts are there?",
     "answer": "3",
     "topic": "Sharing in a ratio"
    },
    {
     "type": "input",
     "text": "Share R200 in the ratio 3 : 1. What is the bigger share?",
     "answer": "R150",
     "altAnswers": [
      "150"
     ],
     "topic": "Sharing in a ratio"
    },
    {
     "type": "mc",
     "text": "Share 72 stickers in the ratio 4 : 5. What are the shares?",
     "options": [
      "32 and 40",
      "28 and 44",
      "18 and 14",
      "36 and 36"
     ],
     "answer": 0,
     "topic": "Sharing in a ratio"
    },
    {
     "type": "input",
     "text": "Concrete is made of cement, sand and stone in the ratio 1 : 2 : 3. How many kilograms of sand are in 90 kg of concrete?",
     "answer": "30",
     "altAnswers": [
      "30 kg"
     ],
     "topic": "Sharing in a ratio"
    },
    {
     "type": "mc",
     "text": "Money is shared in the ratio 2 : 7. What fraction does the first person get?",
     "options": [
      "2/7",
      "7/9",
      "1/2",
      "2/9"
     ],
     "answer": 3,
     "topic": "Sharing in a ratio"
    },
    {
     "type": "input",
     "text": "A team won 5 games for every 3 it lost. It played 40 games. How many did it win?",
     "answer": "25",
     "topic": "Sharing in a ratio"
    },
    {
     "type": "input",
     "text": "Two friends share money in the ratio 3 : 4. The smaller share is R96. How much money is there altogether?",
     "answer": "R224",
     "altAnswers": [
      "224"
     ],
     "topic": "Sharing in a ratio"
    },
    {
     "type": "input",
     "text": "Ana, Ben and Cele share a prize in the ratio 2 : 3 : 5. Cele gets R180 more than Ana. How much does Ben get?",
     "answer": "R180",
     "altAnswers": [
      "180"
     ],
     "topic": "Sharing in a ratio"
    }
   ]
  },
  {
   "id": 303,
   "chapter": 3,
   "name": "Rate and speed",
   "fullName": "Rate: speed, distance and time",
   "lesson": {
    "heading": "Rate: speed, distance and time",
    "sub": "Chapter 3 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/motorbike.webp\" srcset=\"/assets/stickers/motorbike@2x.webp 2x\" alt=\"\"><p>A motorbike travels 240 km in 3 hours. How far does it go in <strong>one</strong> hour? That number is the speed. It is a <strong>rate</strong>: it compares two different kinds of things.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Rate</div><p>A <strong>rate</strong> compares two amounts of different kinds, so it always has units: km <strong>per</strong> hour, rand <strong>per</strong> kilogram, litres <strong>per</strong> minute.<br>To find a rate, work out the amount for <strong>one</strong>.<br>240 km in 3 hours → 240 ÷ 3 = 80 km per hour. We write <strong>80 km/h</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Speed, distance and time</div><p>speed = distance ÷ time<br>distance = speed × time<br>time = distance ÷ speed<br>Think of one hour: at 80 km/h you drive 80 km in 1 hour, 160 km in 2 hours and 40 km in half an hour.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Which is the better buy?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>3 kg of rice costs R54. 5 kg costs R85.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>54 ÷ 3 = 18, so R18 per kg</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>85 ÷ 5 = 17, so R17 per kg</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>The 5 kg bag is cheaper per kilogram.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ How long does it take?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>You cycle at 15 km/h. The shop is 45 km away.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>45 ÷ 15 = 3</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>It takes 3 hours.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ The average speed of a trip</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>You cycle for 2 hours at 15 km/h and then for 1 hour at 12 km/h.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Total distance: 2 × 15 + 1 × 12 = 42 km</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Total time: 2 + 1 = 3 hours</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Average speed = total distance ÷ total time: 42 ÷ 3 = 14 km/h</span></div></div><div class=\"g4-sim\" id=\"g7-s303\"><h4>🎮 On the Road</h4><p class=\"how\">Find the missing number. Then find the distance in half an hour.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const find = rnd(0, 2), v = rnd(8, 22) * 5, t = rnd(2, 6); return { k: find, find, v, t, s: v * t, w: [[v, v * t, t][find] * 100, v * 50] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"slip\":{\"__fn\":\"(rows, bold, w) => '<table style=\\\"border-collapse:collapse;margin:8px auto;width:100%;max-width:' + (w || 320) + 'px;border:1.5px dashed currentColor\\\">' + rows.map((r, i) => '<tr style=\\\"' + (i >= rows.length - (bold || 0) ? 'font-weight:800;border-top:1.5px solid currentColor' : '') + '\\\">' + r.map((c, j) => '<td style=\\\"padding:6px 10px;' + (j ? 'text-align:right;white-space:nowrap' : '') + '\\\">' + c + '</td>').join('') + '</tr>').join('') + '</table>'\"},\"show\":{\"__fn\":\"(d, L) => L.slip([[L.f(0), d.find === 0 ? '?' : d.v + ' km/h'], [L.f(1), d.find === 1 ? '?' : d.s + ' km'], [L.f(2), d.find === 2 ? '?' : d.t + ' h']]) + L.inp(0, L.f(d.find), ['km/h', 'km', 'h'][d.find]) + L.inp(1, L.f(3), 'km')\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(4 + d.find, d.s, d.t, d.v) : L.f(7, d.v)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(8, d.v, d.t, d.s)\"},\"ask\":\"Think of what happens in one hour.\",\"t\":[\"Speed\",\"Distance\",\"Time\",\"Distance in half an hour\",\"Share the distance over the hours: {0} ÷ {1}.\",\"In each of the {1} hours it goes {2} km. Multiply.\",\"How many times does {2} km fit into {0} km?\",\"In one hour it goes {0} km. Halve it.\",\"Correct! {0} × {1} = {2}\"]}), document.getElementById('g7-s303')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Look at the units: km/h means kilometres divided by hours. The units tell you what to divide.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "A car travels 350 km in 5 hours. What is its speed in km/h?",
     "answer": "70",
     "altAnswers": [
      "70 km/h"
     ],
     "topic": "Rate and speed"
    },
    {
     "type": "mc",
     "text": "Which one is a rate?",
     "options": [
      "3 red beads to 4 blue beads",
      "25 kg",
      "R22 per litre",
      "12 boys to 14 girls"
     ],
     "answer": 2,
     "topic": "Rate and speed"
    },
    {
     "type": "input",
     "text": "A bus drives at 85 km/h for 4 hours. How many kilometres is that?",
     "answer": "340",
     "altAnswers": [
      "340 km"
     ],
     "topic": "Rate and speed"
    },
    {
     "type": "input",
     "text": "A plane flies at 800 km/h. How many hours does it take to fly 5 600 km?",
     "answer": "7",
     "altAnswers": [
      "7 h",
      "7 hours",
      "7 uur"
     ],
     "topic": "Rate and speed"
    },
    {
     "type": "input",
     "text": "A tap fills 45 litres in 3 minutes. How many litres does it fill in 10 minutes?",
     "answer": "150",
     "altAnswers": [
      "150 ℓ",
      "150 l"
     ],
     "topic": "Rate and speed"
    },
    {
     "type": "mc",
     "text": "Which pack of juice is the cheapest per litre?",
     "options": [
      "1 litre for R21",
      "2 litres for R40",
      "3 litres for R54",
      "5 litres for R95"
     ],
     "answer": 2,
     "topic": "Rate and speed"
    },
    {
     "type": "input",
     "text": "You walk at 6 km/h. How many kilometres do you walk in 20 minutes?",
     "answer": "2",
     "altAnswers": [
      "2 km"
     ],
     "topic": "Rate and speed"
    },
    {
     "type": "input",
     "text": "A truck drives 2 hours at 60 km/h and then 3 hours at 80 km/h. What is its average speed for the whole trip in km/h?",
     "answer": "72",
     "altAnswers": [
      "72 km/h"
     ],
     "topic": "Rate and speed"
    }
   ]
  },
  {
   "id": 304,
   "chapter": 3,
   "name": "Profit, loss and discount",
   "fullName": "Profit, loss and discount",
   "lesson": {
    "heading": "Profit, loss and discount",
    "sub": "Chapter 3 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/leather-shoe.webp\" srcset=\"/assets/stickers/leather-shoe@2x.webp 2x\" alt=\"\"><p>A shop buys shoes for R400 and marks them at R600. Then there is a sale: 25% off. Does the shop still make a profit? You need two steps to find out.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 The words</div><p><strong>Cost price</strong>: what the shop pays. <strong>Selling price</strong>: what the customer pays.<br>Profit = selling price − cost price<br>Loss = cost price − selling price<br><strong>Discount</strong>: an amount taken off the marked price.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Finding a percentage</div><p>10% → divide by 10. 25% → divide by 4. 50% → divide by 2. 1% → divide by 100.<br>15% is 10% plus half of 10%. 15% of R80 is 8 + 4 = R12.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ The shoes</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>25% of 600: 600 ÷ 4 = 150, so the discount is R150.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Sale price: 600 − 150 = 450</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Profit: 450 − 400 = 50</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>The shop still makes a profit of R50.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ The price before the discount</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A jacket costs R320 after a 20% discount. What was the marked price?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>You pay 100 − 20 = 80 out of every 100, so R320 is 80% of the marked price.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>10% of the marked price: 320 ÷ 8 = 40</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>100% of the marked price: 10 × 40 = 400, so it was R400.</span></div></div><div class=\"g4-sim\" id=\"g7-s304\"><h4>🎮 Sale Day</h4><p class=\"how\">Find the discount and the sale price. Does the shop make a profit?</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { let c, m, p, d; do { c = rnd(3, 20) * 20; m = c * (100 + [10, 25, 50, 100][rnd(0, 3)]) / 100; p = [10, 20, 25, 30][rnd(0, 3)]; d = m * p / 100; } while (m % 1 || d % 1); const s = m - d; return { k: c + '-' + p, c, m, p, d, w: [d * 100, s * 100, s > c ? 100 : s < c ? 200 : 300, Math.abs(s - c) * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"sel\":{\"__fn\":\"(i, t, opts) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><select class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" style=\\\"width:auto;min-width:92px;padding:8px 4px\\\"><option value=\\\"\\\">?</option>' + opts.map((o, k) => '<option value=\\\"' + (k + 1) + '\\\">' + o + '</option>').join('') + '</select></label>'\"},\"slip\":{\"__fn\":\"(rows, bold, w) => '<table style=\\\"border-collapse:collapse;margin:8px auto;width:100%;max-width:' + (w || 320) + 'px;border:1.5px dashed currentColor\\\">' + rows.map((r, i) => '<tr style=\\\"' + (i >= rows.length - (bold || 0) ? 'font-weight:800;border-top:1.5px solid currentColor' : '') + '\\\">' + r.map((c, j) => '<td style=\\\"padding:6px 10px;' + (j ? 'text-align:right;white-space:nowrap' : '') + '\\\">' + c + '</td>').join('') + '</tr>').join('') + '</table>'\"},\"show\":{\"__fn\":\"(d, L) => L.slip([[L.f(0), 'R' + d.c], [L.f(1), 'R' + d.m], [L.f(2), d.p + '%']]) + L.inp(0, L.f(3)) + L.inp(1, L.f(4)) + L.sel(2, L.f(5), L.opt) + L.inp(3, L.f(6))\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(d.p === 25 ? 7 : 8, d.m, d.p / 10) : L.f(8 + i, d.m, d.d, d.c)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(12, d.m, d.d, d.m - d.d)\"},\"ask\":\"Start with the discount.\",\"opt\":[\"profit\",\"loss\",\"neither\"],\"t\":[\"The shop paid\",\"Marked price\",\"Discount\",\"Discount in rand: R\",\"Sale price: R\",\"Profit or loss?\",\"How much? R\",\"25% is a quarter: {0} ÷ 4.\",\"10% of R{0} is the price ÷ 10. You need {1} times that.\",\"Subtract the discount: {0} − {1}.\",\"Compare the sale price with the cost price, R{2}.\",\"Find the difference between the sale price and R{2}.\",\"Correct! {0} − {1} = {2}\"]}), document.getElementById('g7-s304')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>A quick way: 20% off means you pay 80%. So R250 with 20% off is 80% of 250 = R200.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "A phone cover costs R45 to make and sells for R79. What is the profit?",
     "answer": "R34",
     "altAnswers": [
      "34"
     ],
     "topic": "Profit, loss and discount"
    },
    {
     "type": "input",
     "text": "What is 10% of R350?",
     "answer": "R35",
     "altAnswers": [
      "35"
     ],
     "topic": "Profit, loss and discount"
    },
    {
     "type": "input",
     "text": "A jacket of R640 has a discount of 25%. What do you pay?",
     "answer": "R480",
     "altAnswers": [
      "480"
     ],
     "topic": "Profit, loss and discount"
    },
    {
     "type": "mc",
     "text": "A farmer buys a calf for R4 200 and sells it for R3 750. What happened?",
     "options": [
      "a profit of R450",
      "a loss of R450",
      "a loss of R550",
      "a profit of R550"
     ],
     "answer": 1,
     "topic": "Profit, loss and discount"
    },
    {
     "type": "input",
     "text": "A book costs R120. The shop adds 30% profit. What is the selling price?",
     "answer": "R156",
     "altAnswers": [
      "156"
     ],
     "topic": "Profit, loss and discount"
    },
    {
     "type": "mc",
     "text": "Shop A sells a ball for R200 with 15% off. Shop B sells the same ball for R190 with R15 off. Which is cheaper?",
     "options": [
      "Shop A, by R5",
      "Shop B, by R5",
      "They are the same.",
      "Shop A, by R15"
     ],
     "answer": 0,
     "topic": "Profit, loss and discount"
    },
    {
     "type": "input",
     "text": "Zama buys 40 oranges for R100 and sells them at R4 each. 5 go bad. What is the profit?",
     "answer": "R40",
     "altAnswers": [
      "40"
     ],
     "topic": "Profit, loss and discount"
    },
    {
     "type": "input",
     "text": "A lamp costs R270 after a 10% discount. What was the price before the discount?",
     "answer": "R300",
     "altAnswers": [
      "300"
     ],
     "topic": "Profit, loss and discount"
    }
   ]
  },
  {
   "id": 305,
   "chapter": 3,
   "name": "Budgets and accounts",
   "fullName": "Budgets and accounts",
   "lesson": {
    "heading": "Budgets and accounts",
    "sub": "Chapter 3 · Topic 5",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/light-switch.webp\" srcset=\"/assets/stickers/light-switch@2x.webp 2x\" alt=\"\"><p>An electricity account arrives. It shows a fixed amount and a price for every unit that the family used. Can you check that the total is right?</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 An account</div><p><table style=\"border-collapse:collapse;margin:8px auto;width:100%;max-width:320px;border:1.5px dashed currentColor\"><tr style=\"\"><td style=\"padding:6px 10px;\">320 units at R2,50</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R800</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Fixed amount</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R150</td></tr><tr style=\"font-weight:800;border-top:1.5px solid currentColor\"><td style=\"padding:6px 10px;\">Total</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R950</td></tr></table>Many accounts have two parts: a <strong>fixed amount</strong> that stays the same, and an amount that depends on how much you <strong>use</strong>.<br>320 × 2,50 = 800 and 800 + 150 = 950</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 A budget</div><p>A budget is a plan. Write down the <strong>income</strong> (money in) and all the <strong>expenses</strong> (money out).<br>Income more than expenses → there is a <strong>surplus</strong>: money left to save.<br>Expenses more than income → there is a <strong>shortfall</strong>: you must spend less or earn more.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Check a family budget</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><table style=\"border-collapse:collapse;margin:8px auto;width:100%;max-width:320px;border:1.5px dashed currentColor\"><tr style=\"\"><td style=\"padding:6px 10px;\">Income</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R14 500</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Rent</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R5 200</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Food</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R4 350</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Transport</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R2 100</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Electricity</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R950</td></tr></table></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>5 200 + 4 350 + 2 100 + 950 = 12 600</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>14 500 − 12 600 = 1 900. The surplus is R1 900.</span></div></div><div class=\"g4-sim\" id=\"g7-s305\"><h4>🎮 Pay the Account</h4><p class=\"how\">Work out the account and the change.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const b = rnd(0, 1), n = b ? rnd(40, 180) : rnd(12, 60) * 10, r = b ? [75, 90, 120, 150][rnd(0, 3)] : [210, 225, 250, 280, 310][rnd(0, 4)], f = rnd(9, 30) * 1000, pay = Math.ceil((n * r + f) / 50000) * 50000; return { k: b + '-' + n, b, n, r, f, pay, w: [n * r, n * r + f, pay - n * r - f] }; }\"},\"R\":{\"__fn\":\"c => { const s = 'R' + String(Math.floor(c / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '); return c % 100 ? s + ',' + String(c % 100).padStart(2, '0') : s; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"slip\":{\"__fn\":\"(rows, bold, w) => '<table style=\\\"border-collapse:collapse;margin:8px auto;width:100%;max-width:' + (w || 320) + 'px;border:1.5px dashed currentColor\\\">' + rows.map((r, i) => '<tr style=\\\"' + (i >= rows.length - (bold || 0) ? 'font-weight:800;border-top:1.5px solid currentColor' : '') + '\\\">' + r.map((c, j) => '<td style=\\\"padding:6px 10px;' + (j ? 'text-align:right;white-space:nowrap' : '') + '\\\">' + c + '</td>').join('') + '</tr>').join('') + '</table>'\"},\"show\":{\"__fn\":\"(d, L) => L.slip([[L.f(d.b, d.n), L.R(d.r)], [L.f(2), L.R(d.f)], [L.f(3), L.R(d.pay)]]) + L.inp(0, L.f(4), '', 100) + L.inp(1, L.f(5), '', 100) + L.inp(2, L.f(6), '', 100)\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(7 + i, d.n, L.R(d.r), L.R(d.f), L.R(d.pay))\"},\"ok\":{\"__fn\":\"(d, L) => L.f(10, L.R(d.w[0]), L.R(d.f), L.R(d.w[1]))\"},\"ask\":\"Type cents after a comma, like 12,50.\",\"t\":[\"{0} units of electricity, each\",\"{0} minutes of calls, each\",\"Fixed amount\",\"You pay with\",\"Cost of what was used: R\",\"Total: R\",\"Change: R\",\"Multiply: {0} × {1}.\",\"Add the fixed amount of {2}.\",\"Subtract the total from {3}.\",\"Correct! {0} + {1} = {2}\"]}), document.getElementById('g7-s305')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Pay the things you need first: a home, food, transport and electricity. Then save. Then spend on things you want.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Your income is R800 and your expenses are R645. What is left?",
     "answer": "R155",
     "altAnswers": [
      "155"
     ],
     "topic": "Budgets and accounts"
    },
    {
     "type": "mc",
     "text": "Which one is income?",
     "options": [
      "school shoes",
      "bus fare",
      "a birthday present for a friend",
      "money for washing cars"
     ],
     "answer": 3,
     "topic": "Budgets and accounts"
    },
    {
     "type": "input",
     "text": "Electricity costs R2,40 per unit. A family uses 350 units. How much is that?",
     "answer": "R840",
     "altAnswers": [
      "840"
     ],
     "topic": "Budgets and accounts"
    },
    {
     "type": "input",
     "text": "A phone account has a fixed amount of R99 and costs R1,50 per minute. What do you pay for 60 minutes?",
     "answer": "R189",
     "altAnswers": [
      "189"
     ],
     "topic": "Budgets and accounts"
    },
    {
     "type": "mc",
     "text": "A family earns R16 000. Rent is R6 500, food R5 200, transport R2 900 and other things R1 750. What is true?",
     "options": [
      "a shortfall of R1 350",
      "a surplus of R350",
      "a surplus of R1 350",
      "a shortfall of R350"
     ],
     "answer": 3,
     "topic": "Budgets and accounts"
    },
    {
     "type": "input",
     "text": "You save R120 a month. A bicycle costs R2 500 and you already have R700. How many months must you save?",
     "answer": "15",
     "topic": "Budgets and accounts"
    },
    {
     "type": "input",
     "text": "A water account is R530. The fixed amount is R170 and each kilolitre costs R24. How many kilolitres were used?",
     "answer": "15",
     "topic": "Budgets and accounts"
    },
    {
     "type": "input",
     "text": "Plan A: R150 fixed and R1 per minute. Plan B: no fixed amount and R2,50 per minute. For how many minutes do the two plans cost the same?",
     "answer": "100",
     "topic": "Budgets and accounts"
    }
   ]
  },
  {
   "id": 306,
   "chapter": 3,
   "name": "Loans and simple interest",
   "fullName": "Loans, savings and simple interest",
   "lesson": {
    "heading": "Loans, savings and simple interest",
    "sub": "Chapter 3 · Topic 6",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/coins.webp\" srcset=\"/assets/stickers/coins@2x.webp 2x\" alt=\"\"><p>You borrow R2&nbsp;000 for a laptop. The lender asks 12% interest every year. How much do you really pay if you need 3 years to pay it back?</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Simple interest</div><p><strong>Interest</strong> is the price of using somebody's money. When you borrow, you pay it. When you save, the bank pays it to you.<br>With <strong>simple interest</strong> the amount is the same every year, because it is always worked out on the amount you started with.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Three steps</div><p>1. Find the interest for <strong>one year</strong>.<br>2. Multiply by the number of <strong>years</strong>.<br>3. <strong>Add</strong> it to the amount you started with.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ The laptop</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>1% of 2 000 is 20, so 12% is 12 × 20 = 240. One year: R240</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>3 years: 3 × 240 = 720</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>You pay back 2 000 + 720 = R2 720.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>In equal payments over 36 months it is about R75,56 a month.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Part of a year</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>R6 000 is saved at 5% a year for 6 months.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>One year: 5 × 60 = 300</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>6 months is half a year: 300 ÷ 2 = 150. The interest is R150.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Find the interest rate</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>R5 000 earns R600 simple interest in 2 years. What is the rate?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>One year: 600 ÷ 2 = 300</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>1% of 5 000 is 50.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>300 ÷ 50 = 6, so the rate is 6% a year.</span></div></div><div class=\"g4-sim\" id=\"g7-s306\"><h4>🎮 Year by Year</h4><p class=\"how\">Find the interest for one year, then for all the years.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const P = rnd(2, 20) * 500, r = [4, 5, 6, 8, 10, 12, 15, 20][rnd(0, 7)], y = rnd(2, 4), loan = rnd(0, 1), one = P * r / 100; return { k: P + '-' + r, P, r, y, loan, one, w: [one * 100, one * y * 100, (P + one * y) * 100] }; }\"},\"R\":{\"__fn\":\"c => { const s = 'R' + String(Math.floor(c / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '); return c % 100 ? s + ',' + String(c % 100).padStart(2, '0') : s; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"show\":{\"__fn\":\"(d, L) => '<p style=\\\"font-size:19px\\\">' + L.f(d.loan, L.R(d.P * 100), d.r, d.y) + '</p>' + L.inp(0, L.f(2)) + L.inp(1, L.f(3, d.y)) + L.inp(2, L.f(4 + d.loan))\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(6 + i, d.P / 100, d.r, d.one, d.y, L.R(d.P * 100))\"},\"ok\":{\"__fn\":\"(d, L) => L.f(9, L.R(d.P * 100), L.R(d.one * d.y * 100), L.R((d.P + d.one * d.y) * 100))\"},\"ask\":\"First find 1%.\",\"t\":[\"You save {0} at {1}% simple interest a year for {2} years.\",\"You borrow {0} at {1}% simple interest a year for {2} years.\",\"Interest for 1 year: R\",\"Interest for {0} years: R\",\"You have at the end: R\",\"You pay back: R\",\"1% is R{0}. Multiply it by {1}.\",\"It is the same every year: {3} × R{2}.\",\"Add the interest to {4}.\",\"Correct! {0} + {1} = {2}\"]}), document.getElementById('g7-s306')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>A long loan with small payments looks cheap, but you pay interest every year. Always ask: how much do I pay in total?</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "What is the interest for one year on R500 at 8%?",
     "answer": "R40",
     "altAnswers": [
      "40"
     ],
     "topic": "Loans and simple interest"
    },
    {
     "type": "mc",
     "text": "Who pays the interest when you save money in a bank?",
     "options": [
      "nobody",
      "you pay the bank",
      "the bank pays you",
      "the shop pays you"
     ],
     "answer": 2,
     "topic": "Loans and simple interest"
    },
    {
     "type": "input",
     "text": "R3 000 is saved at 6% simple interest a year. How much interest is there after 4 years?",
     "answer": "R720",
     "altAnswers": [
      "720"
     ],
     "topic": "Loans and simple interest"
    },
    {
     "type": "input",
     "text": "You borrow R1 500 at 10% simple interest a year for 2 years. How much must you pay back?",
     "answer": "R1 800",
     "altAnswers": [
      "1800",
      "1 800"
     ],
     "topic": "Loans and simple interest"
    },
    {
     "type": "mc",
     "text": "R8 000 is saved at 9% a year. How much interest is there for 6 months?",
     "options": [
      "R4 320",
      "R360",
      "R180",
      "R720"
     ],
     "answer": 1,
     "topic": "Loans and simple interest"
    },
    {
     "type": "input",
     "text": "A fridge costs R4 800 cash, or R450 a month for 12 months. How much more do you pay if you do not pay cash?",
     "answer": "R600",
     "altAnswers": [
      "600"
     ],
     "topic": "Loans and simple interest"
    },
    {
     "type": "input",
     "text": "R2 000 earns R480 simple interest in 3 years. What is the interest rate per year?",
     "answer": "8%",
     "altAnswers": [
      "8"
     ],
     "topic": "Loans and simple interest"
    },
    {
     "type": "input",
     "text": "You save R1 000 at 10% simple interest a year. After how many years will you have R2 000?",
     "answer": "10",
     "altAnswers": [
      "10 years",
      "10 jaar"
     ],
     "topic": "Loans and simple interest"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 3,
  "chapterName": "Ratio, Rate and Financial Maths",
  "topics": [
   {
    "name": "Ratio",
    "questions": [
     {
      "num": "1",
      "text": "Write in simplest form.",
      "parts": [
       {
        "label": "a)",
        "text": "14 : 35",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "72 : 48",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "R2 : 50c",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "25 minutes : 2 hours",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "A recipe for 4 people uses 300 g of rice and 500 g of chicken.",
      "parts": [
       {
        "label": "a)",
        "text": "Write rice to chicken in simplest form.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "How much rice do you need for 10 people?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "You have 2 kg of chicken. How many people can you feed?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Sharing in a ratio",
    "questions": [
     {
      "num": "3",
      "text": "Share:",
      "parts": [
       {
        "label": "a)",
        "text": "R350 in the ratio 2 : 5",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "132 kg in the ratio 5 : 6",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "480 ml in the ratio 1 : 3 : 4",
        "marks": 3
       }
      ]
     },
     {
      "num": "4",
      "text": "Three farmers rent a tractor. They use it for 6, 9 and 15 hours. The rent is R6 000.",
      "parts": [
       {
        "label": "a)",
        "text": "Write the ratio in simplest form.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "How much must each one pay?",
        "marks": 3
       }
      ]
     }
    ]
   },
   {
    "name": "Rate and speed",
    "questions": [
     {
      "num": "5",
      "text": "Work out the rate.",
      "parts": [
       {
        "label": "a)",
        "text": "R91 for 7 kg",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "480 words in 8 minutes",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "36 litres for 450 km: how far on 1 litre?",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "A train leaves at 08:00 and arrives at 13:00. It travels 475 km.",
      "parts": [
       {
        "label": "a)",
        "text": "What is its average speed?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "How far does it travel in 2 hours at this speed?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "How long would it take to travel 760 km?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Profit, loss and discount",
    "questions": [
     {
      "num": "7",
      "text": "Find the sale price.",
      "parts": [
       {
        "label": "a)",
        "text": "R480 with 10% off",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "R1 500 with 20% off",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "R260 with 15% off",
        "marks": 2
       }
      ]
     },
     {
      "num": "8",
      "text": "A school makes 150 hot dogs. The total cost is R1 350. It sells each hot dog for R15.",
      "parts": [
       {
        "label": "a)",
        "text": "What does one hot dog cost to make?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "What is the profit if all are sold?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "How many must be sold to cover the cost?",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Budgets and accounts",
    "questions": [
     {
      "num": "9",
      "text": "Complete the account.<table style=\"border-collapse:collapse;margin:8px auto;width:100%;max-width:320px;border:1.5px dashed currentColor\"><tr style=\"\"><td style=\"padding:6px 10px;\">410 units at R2,20</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">a</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Fixed amount</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R185</td></tr><tr style=\"font-weight:800;border-top:1.5px solid currentColor\"><td style=\"padding:6px 10px;\">Total</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">b</td></tr><tr style=\"font-weight:800;border-top:1.5px solid currentColor\"><td style=\"padding:6px 10px;\">Paid</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R1 100</td></tr><tr style=\"font-weight:800;border-top:1.5px solid currentColor\"><td style=\"padding:6px 10px;\">Change</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">c</td></tr></table>",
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
       }
      ]
     },
     {
      "num": "10",
      "text": "Thabo earns R1 200 in the holidays. Thabo spends R350 on clothes, R280 on food and R190 on transport.",
      "parts": [
       {
        "label": "a)",
        "text": "What are the total expenses?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "How much can be saved?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Thabo wants to save R500. How much less must Thabo spend?",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Loans and simple interest",
    "questions": [
     {
      "num": "11",
      "text": "Find the simple interest.",
      "parts": [
       {
        "label": "a)",
        "text": "R700 at 5% for 1 year",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "R4 000 at 7% for 3 years",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "R12 000 at 11% for 2 years",
        "marks": 2
       }
      ]
     },
     {
      "num": "12",
      "text": "Sipho borrows R9 000 at 14% simple interest a year for 2 years. Sipho pays it back in equal monthly payments.",
      "parts": [
       {
        "label": "a)",
        "text": "How much interest is there in total?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "How much must be paid back?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "What is one monthly payment?",
        "marks": 2
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 3,
  "chapterName": "Chapter 3 — Ratio, Rate and Financial Maths",
  "topics": [
   {
    "name": "Ratio",
    "answers": [
     {
      "num": "Q1a",
      "ans": "2 : 5",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "3 : 2",
      "note": ""
     },
     {
      "num": "Q1c",
      "ans": "4 : 1",
      "note": "200 : 50"
     },
     {
      "num": "Q1d",
      "ans": "5 : 24",
      "note": "25 : 120"
     },
     {
      "num": "Q2a",
      "ans": "3 : 5",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "750 g",
      "note": "300 ÷ 4 = 75; 75 × 10 = 750"
     },
     {
      "num": "Q2c",
      "ans": "16",
      "note": "2 000 ÷ 500 = 4; 4 × 4 = 16"
     }
    ]
   },
   {
    "name": "Sharing in a ratio",
    "answers": [
     {
      "num": "Q3a",
      "ans": "R100; R250",
      "note": "350 ÷ 7 = 50"
     },
     {
      "num": "Q3b",
      "ans": "60 kg; 72 kg",
      "note": "132 ÷ 11 = 12"
     },
     {
      "num": "Q3c",
      "ans": "60 ml; 180 ml; 240 ml",
      "note": "480 ÷ 8 = 60"
     },
     {
      "num": "Q4a",
      "ans": "2 : 3 : 5",
      "note": ""
     },
     {
      "num": "Q4b",
      "ans": "R1 200; R1 800; R3 000",
      "note": "6 000 ÷ 10 = 600"
     }
    ]
   },
   {
    "name": "Rate and speed",
    "answers": [
     {
      "num": "Q5a",
      "ans": "R13 per kg",
      "note": ""
     },
     {
      "num": "Q5b",
      "ans": "60 words per minute",
      "note": ""
     },
     {
      "num": "Q5c",
      "ans": "12,5 km per litre",
      "note": "450 ÷ 36 = 12,5"
     },
     {
      "num": "Q6a",
      "ans": "95 km/h",
      "note": "475 ÷ 5 = 95"
     },
     {
      "num": "Q6b",
      "ans": "190 km",
      "note": "95 × 2 = 190"
     },
     {
      "num": "Q6c",
      "ans": "8 h",
      "note": "760 ÷ 95 = 8"
     }
    ]
   },
   {
    "name": "Profit, loss and discount",
    "answers": [
     {
      "num": "Q7a",
      "ans": "R432",
      "note": "480 − 48 = 432"
     },
     {
      "num": "Q7b",
      "ans": "R1 200",
      "note": "1 500 − 300 = 1 200"
     },
     {
      "num": "Q7c",
      "ans": "R221",
      "note": "26 + 13 = 39; 260 − 39 = 221"
     },
     {
      "num": "Q8a",
      "ans": "R9",
      "note": "1 350 ÷ 150 = 9"
     },
     {
      "num": "Q8b",
      "ans": "R900",
      "note": "150 × 15 = 2 250; 2 250 − 1 350 = 900"
     },
     {
      "num": "Q8c",
      "ans": "90",
      "note": "1 350 ÷ 15 = 90"
     }
    ]
   },
   {
    "name": "Budgets and accounts",
    "answers": [
     {
      "num": "Q9a",
      "ans": "R902",
      "note": "410 × 2,20 = 902"
     },
     {
      "num": "Q9b",
      "ans": "R1 087",
      "note": "902 + 185 = 1 087"
     },
     {
      "num": "Q9c",
      "ans": "R13",
      "note": "1 100 − 1 087 = 13"
     },
     {
      "num": "Q10a",
      "ans": "R820",
      "note": "350 + 280 + 190 = 820"
     },
     {
      "num": "Q10b",
      "ans": "R380",
      "note": "1 200 − 820 = 380"
     },
     {
      "num": "Q10c",
      "ans": "R120",
      "note": "500 − 380 = 120"
     }
    ]
   },
   {
    "name": "Loans and simple interest",
    "answers": [
     {
      "num": "Q11a",
      "ans": "R35",
      "note": "5 × 7 = 35"
     },
     {
      "num": "Q11b",
      "ans": "R840",
      "note": "7 × 40 = 280; 3 × 280 = 840"
     },
     {
      "num": "Q11c",
      "ans": "R2 640",
      "note": "11 × 120 = 1 320; 2 × 1 320 = 2 640"
     },
     {
      "num": "Q12a",
      "ans": "R2 520",
      "note": "14 × 90 = 1 260; 2 × 1 260 = 2 520"
     },
     {
      "num": "Q12b",
      "ans": "R11 520",
      "note": "9 000 + 2 520 = 11 520"
     },
     {
      "num": "Q12c",
      "ans": "R480",
      "note": "11 520 ÷ 24 = 480"
     }
    ]
   }
  ]
 }
});
