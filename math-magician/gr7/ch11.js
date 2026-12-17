// Math Magician — Grade 7, Chapter 11 (Perimeter and Area)
// Generated from one bilingual source (scripts/math-gr7/gen_ch11.js); edit both languages there.
MathMagician.registerChapter(11, {
 "topics": [
  {
   "id": 1101,
   "chapter": 11,
   "name": "Perimeter with formulas",
   "fullName": "Perimeter of squares, rectangles and other polygons",
   "lesson": {
    "heading": "Perimeter of squares, rectangles and other polygons",
    "sub": "Chapter 11 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/kraal.webp\" srcset=\"/assets/stickers/kraal@2x.webp 2x\" alt=\"\"><p>A farmer wants a fence around a rectangular camp of 85 m by 40 m. How much wire does one strand need? Adding four sides works, but a <strong>formula</strong> is quicker.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 The formulas</div><p>The <strong>perimeter</strong> (P) is the distance around a shape.<svg viewBox=\"0 0 386.0 170.2\" style=\"width:100%;max-width:340px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,30.0 308.0,30.0 308.0,138.2 78.0,138.2\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M91.0 138.2 v-13 h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"193.0\" y=\"161.2\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">l = 85 m</text><text x=\"318.0\" y=\"90.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">b = 40 m</text></svg>Rectangle: P = 2 × (l + b)<br>P = 2 × (85 + 40) = 2 × 125 = <strong>250 m</strong><br>Square with side s: P = 4 × s<br>Regular polygon with n equal sides: P = n × s</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Find a side</div><p>The perimeter of a square is 32 cm.<br>Write: 4 × s = 32<br>Ask: 4 times what is 32? So s = 8 cm.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ A regular octagon</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 326.0 232.0\" style=\"width:100%;max-width:220px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"127.8,200.0 78.0,150.2 78.0,79.8 127.8,30.0 198.2,30.0 248.0,79.8 248.0,150.2 198.2,200.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"163.0\" y=\"223.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">17 cm</text></svg></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>All 8 sides are equal.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>P = 8 × 17 = 136 cm</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Find the width of a rectangle</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>P = 54 cm and l = 16 cm</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>2 × (16 + b) = 54, so 16 + b = 27</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>b = 27 − 16 = 11 cm</span></div></div><div class=\"g4-sim\" id=\"g7-s1101\"><h4>🎮 All the Way Around</h4><p class=\"how\">Use the formula to find the perimeter. Then work backwards to find a side.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const t = rnd(0, 2), n = [5, 6, 8][rnd(0, 2)], l = rnd(12, 40) * 25, b = rnd(8, Math.floor(l / 25) - 1) * 25, s = rnd(3, 25) * 50, P = t === 0 ? 2 * (l + b) : t === 1 ? 4 * s : n * s, z = rnd(3, 30) * 50, m = t === 2 ? n : 4; return { k: t + '-' + n + l, t, n, l, b, s, z, m, w: [P, z] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"d2\":{\"__fn\":\"h => { const s = String(Math.floor(h / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), r = h % 100; return r ? s + ',' + (r % 10 ? String(r).padStart(2, '0') : r / 10) : s; }\"},\"shp\":{\"__fn\":\"(polys, labels, lines, right, w) => {\\r\\n  const A = polys.flatMap(p => p[0]), xs = A.map(p => p[0]), ys = A.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), W = Math.max(...xs) - x0, H = Math.max(...ys) - y0, s = Math.min(230 / W, 170 / H), X = x => 78 + (x - x0) * s, Y = y => 30 + (y - y0) * s, f = v => v.toFixed(1); let g = '';\\r\\n  polys.forEach(([P, c, o]) => { g += '<polygon points=\\\"' + P.map(p => f(X(p[0])) + ',' + f(Y(p[1]))).join(' ') + '\\\" fill=\\\"' + (c || '#f59e0b') + '\\\" fill-opacity=\\\"' + (o || '.35') + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"3\\\" stroke-linejoin=\\\"round\\\"/>'; });\\r\\n  (lines || []).forEach(l => { g += '<line x1=\\\"' + f(X(l[0])) + '\\\" y1=\\\"' + f(Y(l[1])) + '\\\" x2=\\\"' + f(X(l[2])) + '\\\" y2=\\\"' + f(Y(l[3])) + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\"' + (l[4] ? ' stroke-dasharray=\\\"6 5\\\"' : '') + '/>'; });\\r\\n  (right || []).forEach(r => { g += '<path d=\\\"M' + f(X(r[0]) + r[2] * 13) + ' ' + f(Y(r[1])) + ' v' + r[3] * 13 + ' h' + -r[2] * 13 + '\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\"/>'; });\\r\\n  (labels || []).forEach(([x, y, t, dx, dy]) => { g += '<text x=\\\"' + f(X(x) + (dx || 0)) + '\\\" y=\\\"' + f(Y(y) + 6 + (dy || 0)) + '\\\" font-size=\\\"18\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + (dx > 6 ? 'start' : dx < -6 ? 'end' : 'middle') + '\\\" fill=\\\"currentColor\\\">' + t + '</text>'; });\\r\\n  return '<svg viewBox=\\\"0 0 ' + f(156 + W * s) + ' ' + f(62 + H * s) + '\\\" style=\\\"width:100%;max-width:' + (w || 340) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\r\\n}\"},\"rec\":{\"__fn\":\"function (l, b, t1, t2, w, t3) { return (this && this.shp || exports.shp)([[[[0, 0], [l, 0], [l, b], [0, b]]]], [[l / 2, b, t1, 0, 17], [l, b / 2, t2, 10, 0], ...(t3 ? [[l / 2, b / 2, t3]] : [])], [], [[0, b, 1, -1]], w); }\"},\"reg\":{\"__fn\":\"function (n, t, w) { const P = []; for (let i = 0; i < n; i++) { const a = Math.PI / 2 + (i + 0.5) * 2 * Math.PI / n; P.push([Math.cos(a), Math.sin(a)]); } const y = Math.max(...P.map(p => p[1])); return (this && this.shp || exports.shp)([[P]], [[0, y, t, 0, 17]], [], [], w || 250); }\"},\"show\":{\"__fn\":\"(d, L) => { const s = L.d2(d.s) + ' cm'; return (d.t === 0 ? L.rec(d.l, d.b, L.d2(d.l) + ' cm', L.d2(d.b) + ' cm') : d.t === 1 ? L.rec(1, 1, s, s, 240) : L.reg(d.n, s)) + (d.t === 2 ? '<p>' + L.f(0) + '</p>' : '') + L.inp(0, L.f(1), 'cm') + '<p>' + L.f(d.t === 2 ? 2 : 3, L.d2(d.m * d.z), d.n) + '</p>' + L.inp(1, L.f(4), 'cm'); }\"},\"err\":{\"__fn\":\"(i, d, L) => i ? L.f(8, d.m, L.d2(d.m * d.z)) : d.t === 0 ? L.f(5, L.d2(d.l), L.d2(d.b)) : L.f(6, d.m, L.d2(d.s))\"},\"ok\":{\"__fn\":\"(d, L) => L.f(7, L.d2(d.w[0]))\"},\"ask\":\"Which formula fits this shape?\",\"t\":[\"All the sides are equal.\",\"Perimeter\",\"Another regular shape with {1} sides has a perimeter of {0} cm.\",\"Another square has a perimeter of {0} cm.\",\"Length of one side\",\"P = 2 × (l + b) = 2 × ({0} + {1})\",\"All {0} sides are equal: {0} × {1}.\",\"Correct! The perimeter is {0} cm.\",\"{0} times what is {1}? Divide.\"]}), document.getElementById('g7-s1101')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Perimeter is a length, so the unit is mm, cm, m or km. Never cm².</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "What is the perimeter of a square with sides of 9 cm, in cm?",
     "answer": "36",
     "topic": "Perimeter with formulas"
    },
    {
     "type": "mc",
     "text": "What is the perimeter of a rectangle 24 cm long and 18 cm wide?",
     "options": [
      "84 cm",
      "432 cm",
      "42 cm",
      "66 cm"
     ],
     "answer": 0,
     "topic": "Perimeter with formulas"
    },
    {
     "type": "input",
     "text": "The perimeter of a regular hexagon is 45 cm. How long is one side, in cm?",
     "answer": "7,5",
     "topic": "Perimeter with formulas"
    },
    {
     "type": "input",
     "text": "The perimeter of a rectangle is 70 m. It is 22 m long. How wide is it, in m?",
     "answer": "13",
     "topic": "Perimeter with formulas"
    },
    {
     "type": "mc",
     "text": "A triangle has sides of 4,8 cm, 65 mm and 7 cm. What is its perimeter?",
     "options": [
      "76,8 cm",
      "17,3 cm",
      "12,45 cm",
      "18,3 cm"
     ],
     "answer": 3,
     "topic": "Perimeter with formulas"
    },
    {
     "type": "input",
     "text": "A rectangular garden is 12,5 m by 8 m. It gets a fence with a gate of 1,5 m that needs no wire. How many metres of wire are needed for 4 strands?",
     "answer": "158",
     "topic": "Perimeter with formulas"
    },
    {
     "type": "mc",
     "text": "The sides of a square are doubled. What happens to the perimeter?",
     "options": [
      "It grows by 4 cm.",
      "It stays the same.",
      "It doubles.",
      "It becomes 4 times as long."
     ],
     "answer": 2,
     "topic": "Perimeter with formulas"
    },
    {
     "type": "mc",
     "text": "A rectangle is three times as long as it is wide. Its perimeter is 64 cm. How long is it?",
     "options": [
      "21 cm",
      "24 cm",
      "8 cm",
      "16 cm"
     ],
     "answer": 1,
     "topic": "Perimeter with formulas"
    }
   ]
  },
  {
   "id": 1102,
   "chapter": 11,
   "name": "Area of rectangles",
   "fullName": "Area of squares and rectangles",
   "lesson": {
    "heading": "Area of squares and rectangles",
    "sub": "Chapter 11 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/paint.webp\" srcset=\"/assets/stickers/paint@2x.webp 2x\" alt=\"\"><p>You want to paint a wall that is 6 m long and 2,5 m high. One litre of paint covers 5 m². How much paint do you need? First find the <strong>area</strong> of the wall.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 The formulas</div><p><svg viewBox=\"0 0 386.0 157.8\" style=\"width:100%;max-width:340px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,30.0 308.0,30.0 308.0,125.8 78.0,125.8\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M91.0 125.8 v-13 h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"193.0\" y=\"148.8\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">l = 6 m</text><text x=\"318.0\" y=\"83.9\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">b = 2,5 m</text></svg>Rectangle: A = l × b<br>A = 6 × 2,5 = <strong>15 m²</strong>, so you need 3 litres of paint.<br>Square with side l: A = l × l = l²<br>A square with sides of 7 cm: A = 7 × 7 = 49 cm²</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Find a side</div><p>The area is 200 cm² and the length is 50 cm.<br>Write: 50 × b = 200<br>Ask: 50 times what is 200? So b = 4 cm.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ From area to perimeter</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The area of a square is 225 cm². What is its perimeter?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>l × l = 225, so l = 15 cm</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>P = 4 × 15 = 60 cm</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Same perimeter, other area</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A rectangle of 9 m by 1 m: P = 20 m and A = 9 m²</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>A square of 5 m by 5 m: P = 20 m and A = 25 m²</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Equal perimeters do not mean equal areas.</span></div></div><div class=\"g4-sim\" id=\"g7-s1102\"><h4>🎮 Cover It</h4><p class=\"how\">Find the area and the perimeter. Then find a missing width.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const sq = rnd(0, 2) === 0, l = rnd(6, 16) * 50, b = sq ? l : rnd(4, l / 50 - 1) * 50, L = rnd(4, 15), B = rnd(2, 12); return { k: l + '-' + b, l, b, sq, L, B, w: [l * b / 100, 2 * (l + b), B * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"d2\":{\"__fn\":\"h => { const s = String(Math.floor(h / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), r = h % 100; return r ? s + ',' + (r % 10 ? String(r).padStart(2, '0') : r / 10) : s; }\"},\"shp\":{\"__fn\":\"(polys, labels, lines, right, w) => {\\r\\n  const A = polys.flatMap(p => p[0]), xs = A.map(p => p[0]), ys = A.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), W = Math.max(...xs) - x0, H = Math.max(...ys) - y0, s = Math.min(230 / W, 170 / H), X = x => 78 + (x - x0) * s, Y = y => 30 + (y - y0) * s, f = v => v.toFixed(1); let g = '';\\r\\n  polys.forEach(([P, c, o]) => { g += '<polygon points=\\\"' + P.map(p => f(X(p[0])) + ',' + f(Y(p[1]))).join(' ') + '\\\" fill=\\\"' + (c || '#f59e0b') + '\\\" fill-opacity=\\\"' + (o || '.35') + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"3\\\" stroke-linejoin=\\\"round\\\"/>'; });\\r\\n  (lines || []).forEach(l => { g += '<line x1=\\\"' + f(X(l[0])) + '\\\" y1=\\\"' + f(Y(l[1])) + '\\\" x2=\\\"' + f(X(l[2])) + '\\\" y2=\\\"' + f(Y(l[3])) + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\"' + (l[4] ? ' stroke-dasharray=\\\"6 5\\\"' : '') + '/>'; });\\r\\n  (right || []).forEach(r => { g += '<path d=\\\"M' + f(X(r[0]) + r[2] * 13) + ' ' + f(Y(r[1])) + ' v' + r[3] * 13 + ' h' + -r[2] * 13 + '\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\"/>'; });\\r\\n  (labels || []).forEach(([x, y, t, dx, dy]) => { g += '<text x=\\\"' + f(X(x) + (dx || 0)) + '\\\" y=\\\"' + f(Y(y) + 6 + (dy || 0)) + '\\\" font-size=\\\"18\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + (dx > 6 ? 'start' : dx < -6 ? 'end' : 'middle') + '\\\" fill=\\\"currentColor\\\">' + t + '</text>'; });\\r\\n  return '<svg viewBox=\\\"0 0 ' + f(156 + W * s) + ' ' + f(62 + H * s) + '\\\" style=\\\"width:100%;max-width:' + (w || 340) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\r\\n}\"},\"rec\":{\"__fn\":\"function (l, b, t1, t2, w, t3) { return (this && this.shp || exports.shp)([[[[0, 0], [l, 0], [l, b], [0, b]]]], [[l / 2, b, t1, 0, 17], [l, b / 2, t2, 10, 0], ...(t3 ? [[l / 2, b / 2, t3]] : [])], [], [[0, b, 1, -1]], w); }\"},\"show\":{\"__fn\":\"(d, L) => L.rec(d.l, d.b, L.d2(d.l) + ' cm', L.d2(d.b) + ' cm') + L.inp(0, L.f(0), 'cm²') + L.inp(1, L.f(1), 'cm') + '<p>' + L.f(2, d.L * d.B, d.L) + '</p>' + L.inp(2, L.f(3), 'cm')\"},\"err\":{\"__fn\":\"(i, d, L) => i === 2 ? L.f(6, d.L, d.L * d.B) : L.f(4 + i, L.d2(d.l), L.d2(d.b))\"},\"ok\":{\"__fn\":\"(d, L) => L.f(7, L.d2(d.w[0]), L.d2(d.w[1]))\"},\"ask\":\"Area: how many square centimetres cover the shape?\",\"t\":[\"Area\",\"Perimeter\",\"Another rectangle has an area of {0} cm² and a length of {1} cm.\",\"Width\",\"A = l × b = {0} × {1}\",\"P = 2 × (l + b) = 2 × ({0} + {1})\",\"{0} times what is {1}?\",\"Correct! Area {0} cm² and perimeter {1} cm.\"]}), document.getElementById('g7-s1102')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>7² is 7 × 7 = 49 and not 7 × 2. Both sides must be in the same unit before you multiply.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "What is the area of a rectangle 15 cm long and 8 cm wide, in cm²?",
     "answer": "120",
     "topic": "Area of rectangles"
    },
    {
     "type": "mc",
     "text": "Which formula gives the area of a square with side l?",
     "options": [
      "A = l + l",
      "A = l²",
      "A = 4 × l",
      "A = 2 × l"
     ],
     "answer": 1,
     "topic": "Area of rectangles"
    },
    {
     "type": "input",
     "text": "What is the area of a rectangle 6,4 m by 5 m, in m²?",
     "answer": "32",
     "topic": "Area of rectangles"
    },
    {
     "type": "input",
     "text": "The area of a rectangle is 91 cm² and its width is 7 cm. How long is it, in cm?",
     "answer": "13",
     "topic": "Area of rectangles"
    },
    {
     "type": "mc",
     "text": "A strip is 2 m long and 15 cm wide. What is its area?",
     "options": [
      "3 000 cm²",
      "300 cm²",
      "30 m²",
      "30 cm²"
     ],
     "answer": 0,
     "topic": "Area of rectangles"
    },
    {
     "type": "input",
     "text": "The perimeter of a square is 48 cm. What is its area, in cm²?",
     "answer": "144",
     "topic": "Area of rectangles"
    },
    {
     "type": "mc",
     "text": "The length of the side of a square is doubled. What happens to the area?",
     "options": [
      "It becomes 8 times as big.",
      "It doubles.",
      "It stays the same.",
      "It becomes 4 times as big."
     ],
     "answer": 3,
     "topic": "Area of rectangles"
    },
    {
     "type": "input",
     "text": "You have 36 m of fence for a rectangular vegetable garden. What is the biggest area you can make, in m²?",
     "answer": "81",
     "topic": "Area of rectangles"
    }
   ]
  },
  {
   "id": 1103,
   "chapter": 11,
   "name": "Area of triangles",
   "fullName": "Area of a triangle: half of base times height",
   "lesson": {
    "heading": "Area of a triangle: half of base times height",
    "sub": "Chapter 11 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/sa-flag.webp\" srcset=\"/assets/stickers/sa-flag@2x.webp 2x\" alt=\"\"><p>Fold a rectangular sheet of paper along its diagonal and cut. You get two equal triangles. So a triangle is <strong>half</strong> of a rectangle. Does that work for every triangle?</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Half of base × height</div><p><svg viewBox=\"0 0 382.7 232.0\" style=\"width:100%;max-width:340px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,200.0 304.7,200.0 153.6,30.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><line x1=\"153.6\" y1=\"30.0\" x2=\"153.6\" y2=\"200.0\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-dasharray=\"6 5\"/><path d=\"M166.6 200.0 v-13 h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"191.3\" y=\"223.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">12 cm</text><text x=\"161.6\" y=\"125.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">9 cm</text></svg>A = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> × b × h<br>A = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> × 12 × 9 = 54 cm²<br><strong>b</strong> is the base and <strong>h</strong> is the perpendicular height: it makes a right angle with the base.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Where is the height?</div><p>In a right-angled triangle the height is one of the sides.<svg viewBox=\"0 0 386.0 226.3\" style=\"width:100%;max-width:260px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,194.3 308.0,194.3 78.0,30.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><line x1=\"78.0\" y1=\"30.0\" x2=\"78.0\" y2=\"194.3\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-dasharray=\"6 5\"/><path d=\"M91.0 194.3 v-13 h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"193.0\" y=\"217.3\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">7 cm</text><text x=\"68.0\" y=\"122.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">5 cm</text></svg>In an obtuse triangle the height can fall outside the triangle.<svg viewBox=\"0 0 386.0 205.8\" style=\"width:100%;max-width:300px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,173.8 221.8,173.8 308.0,30.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><line x1=\"308.0\" y1=\"30.0\" x2=\"308.0\" y2=\"173.8\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-dasharray=\"6 5\"/><line x1=\"221.8\" y1=\"173.8\" x2=\"308.0\" y2=\"173.8\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-dasharray=\"6 5\"/><path d=\"M295.0 173.8 v-13 h13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"149.9\" y=\"196.8\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">5 cm</text><text x=\"316.0\" y=\"111.9\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">5 cm</text></svg>Every triangle has three bases, and each base has its own height.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Find the height</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A = 30 cm² and b = 10 cm</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> × 10 × h = 30, so 5 × h = 30</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>h = 6 cm</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Which side do you use?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A right-angled triangle has sides of 6 cm, 8 cm and 10 cm.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The 6 cm and 8 cm sides make the right angle.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>A = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> × 6 × 8 = 24 cm². You do not use the 10 cm.</span></div></div><div class=\"g4-sim\" id=\"g7-s1103\"><h4>🎮 Slide the Top</h4><p class=\"how\">Drag C along the blue line, or use the arrows. Watch the base and the height. Every block is 1 cm wide.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\r\n  const { q, rnd } = window.G4, st = q(root, 'st'), out = q(root, 'out'); let d, x, drag = false, last = '';\r\n  const u = 26, X = v => 30 + v * u, G = 12;\r\n  function draw() {\r\n    const H = d.h * u, y0 = 24, yb = y0 + H; let g = '';\r\n    for (let i = 0; i <= G; i++) g += '<line x1=\"' + X(i) + '\" y1=\"' + y0 + '\" x2=\"' + X(i) + '\" y2=\"' + yb + '\" stroke=\"currentColor\" stroke-opacity=\".18\"/>'; for (let j = 0; j <= d.h; j++) g += '<line x1=\"' + X(0) + '\" y1=\"' + (y0 + j * u) + '\" x2=\"' + X(G) + '\" y2=\"' + (y0 + j * u) + '\" stroke=\"currentColor\" stroke-opacity=\".18\"/>';\r\n    g += '<line x1=\"' + X(0) + '\" y1=\"' + y0 + '\" x2=\"' + X(G) + '\" y2=\"' + y0 + '\" stroke=\"#38bdf8\" stroke-width=\"2\" stroke-dasharray=\"7 5\"/><polygon points=\"' + X(d.a) + ',' + yb + ' ' + X(d.a + d.b) + ',' + yb + ' ' + X(x) + ',' + y0 + '\" fill=\"#f59e0b\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><line x1=\"' + X(x) + '\" y1=\"' + y0 + '\" x2=\"' + X(x) + '\" y2=\"' + yb + '\" stroke=\"#38bdf8\" stroke-width=\"3\" stroke-dasharray=\"6 4\"/>';\r\n    g += '<circle cx=\"' + X(x) + '\" cy=\"' + y0 + '\" r=\"11\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/>' + [['A', d.a, yb + 20], ['B', d.a + d.b, yb + 20], ['C', x, 9]].map(t => '<text x=\"' + X(t[1]) + '\" y=\"' + t[2] + '\" font-size=\"17\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">' + t[0] + '</text>').join('');\r\n    const s = q(root, 'svg'); s.setAttribute('viewBox', '0 -8 ' + (X(G) + 30) + ' ' + (yb + 34)); s.innerHTML = g;\r\n  }\r\n  function fresh() {\r\n    do { d = { b: rnd(3, 8), h: rnd(3, 6), side: rnd(0, 1) }; d.a = rnd(1, 11 - d.b); } while (d.b + '-' + d.h === last); last = d.b + '-' + d.h; do x = rnd(0, G); while (x === d.a || x === d.a + d.b);\r\n    st.innerHTML = '<p>' + L.f(0, d.side ? 'B' : 'A') + '</p><svg data-k=\"svg\" style=\"width:100%;max-width:460px;display:block;touch-action:none;cursor:ew-resize\" role=\"img\" aria-label=\"' + L.f(1) + '\"></svg><div class=\"g4-row\"><button class=\"g4-btn\" data-m=\"-1\" aria-label=\"' + L.f(2) + '\">◀</button><button class=\"g4-btn\" data-m=\"1\" aria-label=\"' + L.f(3) + '\">▶</button></div>' + L.inp(0, L.f(4), 'cm') + L.inp(1, L.f(5), 'cm') + L.inp(2, L.f(6), 'cm²');\r\n    draw(); out.className = 'g4-out'; out.innerHTML = L.f(7);\r\n    const s = q(root, 'svg'), mv = e => { const r = s.getBoundingClientRect(), v = Math.max(0, Math.min(G, Math.round(((e.clientX - r.left) / r.width * (X(G) + 30) - 30) / u))); if (v !== x) { x = v; draw(); } };\r\n    s.addEventListener('pointerdown', e => { drag = true; try { s.setPointerCapture(e.pointerId); } catch (_) {} mv(e); }); s.addEventListener('pointermove', e => { if (drag) mv(e); }); ['pointerup', 'pointercancel'].forEach(n => s.addEventListener(n, () => { drag = false; }));\r\n  }\r\n  function check() {\r\n    const w = [d.b, d.h, d.b * d.h / 2]; let bad = -1; st.querySelectorAll('[data-i]').forEach((e, i) => { const ok = e.value.trim() !== '' && +e.value.replace(',', '.') === w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && bad < 0) bad = i; });\r\n    const t = x === (d.side ? d.a + d.b : d.a), say = (g, m) => { out.className = 'g4-out ' + (g ? 'good' : 'bad'); out.innerHTML = m; };\r\n    if (bad >= 0) say(0, bad === 2 ? L.f(10, d.b, d.h) : L.f(8 + bad)); else if (!t) say(0, L.f(11, d.side ? 'B' : 'A')); else say(1, L.f(12, d.b, d.h, String(w[2]).replace('.', ',')));\r\n  }\r\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.m) { x = Math.max(0, Math.min(G, x + +t.dataset.m)); draw(); } else if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\r\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); }); fresh();\r\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"t\":[\"Make a right angle at {0}. Then fill in the base, the height and the area.\",\"Triangle ABC on a grid\",\"Move C to the left\",\"Move C to the right\",\"Base AB\",\"Height\",\"Area\",\"C can also move past A or B.\",\"Count the blocks from A to B.\",\"Count the blocks along the dashed blue line, from the base up to C.\",\"Halve base × height: {0} × {1} ÷ 2.\",\"The numbers are right. Now slide C until it is straight above {0}.\",\"Correct! 1/2 × {0} × {1} = {2} cm². Slide C again: base and height stay the same, so the area stays the same.\"]}), document.getElementById('g7-s1103')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Look for the small square. The base and the height must meet at 90°. A slanted side is not the height.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "What is the area of this triangle, in cm²?<svg viewBox=\"0 0 386.0 200.0\" style=\"width:100%;max-width:280px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,168.0 308.0,168.0 147.0,30.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><line x1=\"147.0\" y1=\"30.0\" x2=\"147.0\" y2=\"168.0\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-dasharray=\"6 5\"/><path d=\"M160.0 168.0 v-13 h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"193.0\" y=\"191.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">10 cm</text><text x=\"155.0\" y=\"109.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">6 cm</text></svg>",
     "answer": "30",
     "topic": "Area of triangles"
    },
    {
     "type": "mc",
     "text": "What is the area of this triangle?<svg viewBox=\"0 0 386.0 164.2\" style=\"width:100%;max-width:280px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,132.2 308.0,132.2 78.0,30.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><line x1=\"78.0\" y1=\"30.0\" x2=\"78.0\" y2=\"132.2\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-dasharray=\"6 5\"/><path d=\"M91.0 132.2 v-13 h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"193.0\" y=\"155.2\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">9 cm</text><text x=\"68.0\" y=\"91.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">4 cm</text></svg>",
     "options": [
      "26 cm²",
      "36 cm²",
      "18 cm²",
      "13 cm²"
     ],
     "answer": 2,
     "topic": "Area of triangles"
    },
    {
     "type": "input",
     "text": "A triangle has a base of 7 m and a height of 5 m. What is its area, in m²?",
     "answer": "17,5",
     "topic": "Area of triangles"
    },
    {
     "type": "input",
     "text": "What is the area of this triangle, in cm²?<svg viewBox=\"0 0 347.3 232.0\" style=\"width:100%;max-width:290px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,200.0 205.5,200.0 269.3,30.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><line x1=\"269.3\" y1=\"30.0\" x2=\"269.3\" y2=\"200.0\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-dasharray=\"6 5\"/><line x1=\"205.5\" y1=\"200.0\" x2=\"269.3\" y2=\"200.0\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-dasharray=\"6 5\"/><path d=\"M256.3 200.0 v-13 h13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"141.8\" y=\"223.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">6 cm</text><text x=\"277.3\" y=\"125.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">8 cm</text></svg>",
     "answer": "24",
     "topic": "Area of triangles"
    },
    {
     "type": "mc",
     "text": "The area of a triangle is 36 cm² and its base is 12 cm. What is its height?",
     "options": [
      "24 cm",
      "12 cm",
      "6 cm",
      "3 cm"
     ],
     "answer": 2,
     "topic": "Area of triangles"
    },
    {
     "type": "input",
     "text": "A triangle and a rectangle have the same base and the same height. The area of the rectangle is 58 cm². What is the area of the triangle, in cm²?",
     "answer": "29",
     "topic": "Area of triangles"
    },
    {
     "type": "mc",
     "text": "A triangle has sides of 13 cm, 14 cm and 15 cm. The height onto the 14 cm side is 12 cm. What is its area?",
     "options": [
      "168 cm²",
      "84 cm²",
      "78 cm²",
      "90 cm²"
     ],
     "answer": 1,
     "topic": "Area of triangles"
    },
    {
     "type": "input",
     "text": "The area of a triangle is 84 cm². What is the height onto the 15 cm side, in cm?",
     "answer": "11,2",
     "topic": "Area of triangles"
    }
   ]
  },
  {
   "id": 1104,
   "chapter": 11,
   "name": "Composite shapes",
   "fullName": "Area and perimeter of composite shapes",
   "lesson": {
    "heading": "Area and perimeter of composite shapes",
    "sub": "Chapter 11 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/hen-house.webp\" srcset=\"/assets/stickers/hen-house@2x.webp 2x\" alt=\"\"><p>Most floors, gardens and walls are not simple rectangles. The front of a house is a rectangle with a triangle on top. <strong>Cut</strong> the shape into parts that you know, or <strong>take away</strong> a part.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Add the parts</div><p><svg viewBox=\"0 0 386.0 223.0\" style=\"width:100%;max-width:340px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,99.0 308.0,99.0 308.0,191.0 78.0,191.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polygon points=\"78.0,30.0 216.0,30.0 216.0,99.0 78.0,99.0\" fill=\"#38bdf8\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"193.0\" y=\"214.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">10 m</text><text x=\"318.0\" y=\"151.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">4 m</text><text x=\"147.0\" y=\"21.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">6 m</text><text x=\"68.0\" y=\"116.5\" font-size=\"18\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">7 m</text><text x=\"193.0\" y=\"151.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">A</text><text x=\"147.0\" y=\"70.5\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">B</text></svg>The whole left side is 7 m, so B is 7 − 4 = 3 m high.<br>A: 10 × 4 = 40 m²<br>B: 6 × 3 = 18 m²<br>Total: 40 + 18 = <strong>58 m²</strong></p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Take a part away</div><p><svg viewBox=\"0 0 386.0 215.3\" style=\"width:100%;max-width:340px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,30.0 308.0,30.0 308.0,183.3 78.0,183.3\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polygon points=\"97.2,49.2 193.0,49.2 193.0,125.8 97.2,125.8\" fill=\"#38bdf8\" fill-opacity=\".6\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"193.0\" y=\"206.3\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">12 m</text><text x=\"318.0\" y=\"112.7\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">8 m</text><text x=\"145.1\" y=\"69.2\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">5 m</text><text x=\"201.0\" y=\"93.5\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">4 m</text><text x=\"87.6\" y=\"177.8\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">A</text><text x=\"125.9\" y=\"107.3\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">B</text></svg>A is a wall and B is a window. How much must you paint?<br>Wall: 12 × 8 = 96 m²<br>Window: 5 × 4 = 20 m²<br>Paint: 96 − 20 = <strong>76 m²</strong></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Perimeter of the L-shape</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Go around the outside only. The line between A and B does not count.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Missing sides: 10 − 6 = 4 m and 7 − 4 = 3 m</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>P = 10 + 4 + 4 + 3 + 6 + 7 = 34 m</span></div></div><div class=\"g4-sim\" id=\"g7-s1104\"><h4>🎮 Cut or Take Away</h4><p class=\"how\">Find the area of A and of B. Then find the area of the orange and blue shape together, or of the orange part if B is a hole.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const t = rnd(0, 2), W = rnd(7, 14); let a, b, c, A, B; if (t === 0) { a = rnd(3, W - 3); b = rnd(2, 5); c = rnd(2, 5); A = W * b; B = a * c; } else if (t === 1) { b = rnd(4, 7); c = rnd(2, 5); a = W; A = W * b; B = W * c / 2; } else { b = rnd(6, 9); a = rnd(2, W - 3); c = rnd(2, b - 3); A = W * b; B = a * c; } return { k: t + '-' + W, t, W, a, b, c, w: [A * 100, B * 100, (t === 2 ? A - B : A + B) * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"d2\":{\"__fn\":\"h => { const s = String(Math.floor(h / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), r = h % 100; return r ? s + ',' + (r % 10 ? String(r).padStart(2, '0') : r / 10) : s; }\"},\"shp\":{\"__fn\":\"(polys, labels, lines, right, w) => {\\r\\n  const A = polys.flatMap(p => p[0]), xs = A.map(p => p[0]), ys = A.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), W = Math.max(...xs) - x0, H = Math.max(...ys) - y0, s = Math.min(230 / W, 170 / H), X = x => 78 + (x - x0) * s, Y = y => 30 + (y - y0) * s, f = v => v.toFixed(1); let g = '';\\r\\n  polys.forEach(([P, c, o]) => { g += '<polygon points=\\\"' + P.map(p => f(X(p[0])) + ',' + f(Y(p[1]))).join(' ') + '\\\" fill=\\\"' + (c || '#f59e0b') + '\\\" fill-opacity=\\\"' + (o || '.35') + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"3\\\" stroke-linejoin=\\\"round\\\"/>'; });\\r\\n  (lines || []).forEach(l => { g += '<line x1=\\\"' + f(X(l[0])) + '\\\" y1=\\\"' + f(Y(l[1])) + '\\\" x2=\\\"' + f(X(l[2])) + '\\\" y2=\\\"' + f(Y(l[3])) + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\"' + (l[4] ? ' stroke-dasharray=\\\"6 5\\\"' : '') + '/>'; });\\r\\n  (right || []).forEach(r => { g += '<path d=\\\"M' + f(X(r[0]) + r[2] * 13) + ' ' + f(Y(r[1])) + ' v' + r[3] * 13 + ' h' + -r[2] * 13 + '\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\"/>'; });\\r\\n  (labels || []).forEach(([x, y, t, dx, dy]) => { g += '<text x=\\\"' + f(X(x) + (dx || 0)) + '\\\" y=\\\"' + f(Y(y) + 6 + (dy || 0)) + '\\\" font-size=\\\"18\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + (dx > 6 ? 'start' : dx < -6 ? 'end' : 'middle') + '\\\" fill=\\\"currentColor\\\">' + t + '</text>'; });\\r\\n  return '<svg viewBox=\\\"0 0 ' + f(156 + W * s) + ' ' + f(62 + H * s) + '\\\" style=\\\"width:100%;max-width:' + (w || 340) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\r\\n}\"},\"fig\":{\"__fn\":\"(d, L) => { const { t, W, a, b, c } = d, m = v => v + ' m', O = '#f59e0b', U = '#38bdf8'; return t === 0 ? L.shp([[[[0, c], [W, c], [W, c + b], [0, c + b]], O], [[[0, 0], [a, 0], [a, c], [0, c]], U]], [[W / 2, c + b, m(W), 0, 17], [W, c + b / 2, m(b), 10, 0], [a / 2, 0, m(a), 0, -15], [0, (b + c) / 2, m(b + c), -10, 0], [W / 2, c + b / 2, 'A'], [a / 2, c / 2, 'B']]) : t === 1 ? L.shp([[[[0, c], [W, c], [W, c + b], [0, c + b]], O], [[[0, c], [W, c], [W * 0.4, 0]], U]], [[W / 2, c + b, m(W), 0, 17], [W, c + b / 2, m(b), 10, 0], [W * 0.4, c * 0.6, m(c), 8, 2], [W / 2, c + b / 2, 'A'], [W * 0.24, c * 0.74, 'B']], [[W * 0.4, 0, W * 0.4, c, 1]], [[W * 0.4, c, 1, -1]]) : L.shp([[[[0, 0], [W, 0], [W, b], [0, b]], O], [[[1, 1], [1 + a, 1], [1 + a, 1 + c], [1, 1 + c]], U, '.6']], [[W / 2, b, m(W), 0, 17], [W, b / 2, m(b), 10, 0], [1 + a / 2, 1, m(a), 0, 14], [1 + a, 1 + c / 2, m(c), 8, 0], [0.5, b - 0.6, 'A'], [1 + a * 0.3, 1 + c * 0.68, 'B']]); }\"},\"show\":{\"__fn\":\"(d, L) => '<p>' + L.f(d.t) + '</p>' + L.fig(d, L) + L.inp(0, L.f(d.t === 2 ? 3 : 4), 'm²') + L.inp(1, L.f(5), 'm²') + L.inp(2, L.f(d.t === 2 ? 6 : 7), 'm²')\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(8, d.W, d.b) : i === 1 ? L.f(d.t === 0 ? 9 : d.t === 1 ? 10 : 8, d.t === 1 ? d.W : d.a, d.c, d.b + d.c, d.b) : L.f(d.t === 2 ? 12 : 11, L.d2(d.w[0]), L.d2(d.w[1]))\"},\"ok\":{\"__fn\":\"(d, L) => L.f(13, L.d2(d.w[0]), d.t === 2 ? '−' : '+', L.d2(d.w[1]), L.d2(d.w[2]))\"},\"ask\":\"Which lengths belong to A, and which to B?\",\"t\":[\"An L-shaped floor\",\"The front of a house\",\"A wall with a window B\",\"Whole wall with the window\",\"Area of A\",\"Area of B\",\"Wall without the window\",\"Total area\",\"A rectangle: length × width = {0} × {1}.\",\"B is {2} − {3} = {1} m high, so {0} × {1}.\",\"B is a triangle: half of {0} × {1}.\",\"Add the two parts: {0} + {1}.\",\"Take the window away: {0} − {1}.\",\"Correct! {0} {1} {2} = {3} m²\"]}), document.getElementById('g7-s1104')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Draw the cutting line and write all the missing lengths on the sketch before you calculate.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "A shape is made of a rectangle of 8 cm by 5 cm and a square with sides of 3 cm. What is its area, in cm²?",
     "answer": "49",
     "topic": "Composite shapes"
    },
    {
     "type": "mc",
     "text": "A square hole with sides of 2 m is cut out of a rectangle of 9 m by 6 m. What area is left?",
     "options": [
      "50 m²",
      "26 m²",
      "58 m²",
      "52 m²"
     ],
     "answer": 0,
     "topic": "Composite shapes"
    },
    {
     "type": "input",
     "text": "What is the area of the L-shape, in cm²?<svg viewBox=\"0 0 347.3 232.0\" style=\"width:100%;max-width:300px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,136.3 269.3,136.3 269.3,200.0 78.0,200.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polygon points=\"78.0,30.0 163.0,30.0 163.0,136.3 78.0,136.3\" fill=\"#38bdf8\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"173.6\" y=\"223.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">9 cm</text><text x=\"279.3\" y=\"174.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">3 cm</text><text x=\"120.5\" y=\"21.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">4 cm</text><text x=\"68.0\" y=\"121.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">8 cm</text><text x=\"173.6\" y=\"174.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">A</text><text x=\"120.5\" y=\"89.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">B</text></svg>",
     "answer": "47",
     "topic": "Composite shapes"
    },
    {
     "type": "mc",
     "text": "What is the perimeter of this L-shape?<svg viewBox=\"0 0 347.3 232.0\" style=\"width:100%;max-width:300px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,136.3 269.3,136.3 269.3,200.0 78.0,200.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polygon points=\"78.0,30.0 163.0,30.0 163.0,136.3 78.0,136.3\" fill=\"#38bdf8\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"173.6\" y=\"223.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">9 cm</text><text x=\"279.3\" y=\"174.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">3 cm</text><text x=\"120.5\" y=\"21.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">4 cm</text><text x=\"68.0\" y=\"121.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">8 cm</text><text x=\"173.6\" y=\"174.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">A</text><text x=\"120.5\" y=\"89.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">B</text></svg>",
     "options": [
      "47 cm",
      "29 cm",
      "24 cm",
      "34 cm"
     ],
     "answer": 3,
     "topic": "Composite shapes"
    },
    {
     "type": "input",
     "text": "The front of a shed is a rectangle 4 m wide and 3 m high with a triangle 1,5 m high on top. What is its area, in m²?",
     "answer": "15",
     "topic": "Composite shapes"
    },
    {
     "type": "mc",
     "text": "ABCD is a rectangle, 18 cm by 8 cm. A triangle inside it has the 18 cm side as base and its top on the opposite side. What area of the rectangle is <strong>outside</strong> the triangle?",
     "options": [
      "144 cm²",
      "36 cm²",
      "118 cm²",
      "72 cm²"
     ],
     "answer": 3,
     "topic": "Composite shapes"
    },
    {
     "type": "input",
     "text": "A pool of 10 m by 4 m has a path 1 m wide all around it. What is the area of the path, in m²?",
     "answer": "32",
     "topic": "Composite shapes"
    },
    {
     "type": "mc",
     "text": "Two squares with sides of 6 cm overlap. The overlap is a square with sides of 2 cm. What area do they cover together?",
     "options": [
      "76 cm²",
      "64 cm²",
      "68 cm²",
      "72 cm²"
     ],
     "answer": 2,
     "topic": "Composite shapes"
    }
   ]
  },
  {
   "id": 1105,
   "chapter": 11,
   "name": "Square units and problems",
   "fullName": "Converting square units and solving problems",
   "lesson": {
    "heading": "Converting square units and solving problems",
    "sub": "Chapter 11 · Topic 5",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/clay.webp\" srcset=\"/assets/stickers/clay@2x.webp 2x\" alt=\"\"><p>1 m is 100 cm. So is 1 m² also 100 cm²? Think of a square of 1 m by 1 m, covered with small squares of 1 cm by 1 cm. There are 100 rows of 100!</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Square the factor</div><p><svg viewBox=\"0 0 326.0 232.0\" style=\"width:100%;max-width:250px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,30.0 248.0,30.0 248.0,200.0 78.0,200.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M91.0 200.0 v-13 h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"163.0\" y=\"223.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">1 cm = 10 mm</text><text x=\"258.0\" y=\"121.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">10 mm</text></svg>1 cm² = 10 mm × 10 mm = <strong>100 mm²</strong><br>1 m² = 100 cm × 100 cm = <strong>10 000 cm²</strong><br>To a smaller unit: multiply. To a bigger unit: divide.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Convert</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>3,5 cm² to mm²: 3,5 × 100 = 350 mm²</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>2,4 m² to cm²: 2,4 × 10 000 = 24 000 cm²</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>65 000 cm² to m²: 65 000 ÷ 10 000 = 6,5 m²</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ How many tiles?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A floor is 18,4 m². The square tiles have sides of 20 cm.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Floor: 18,4 × 10 000 = 184 000 cm²</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>One tile: 20 × 20 = 400 cm²</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>184 000 ÷ 400 = 460 tiles</span></div></div><div class=\"g4-sim\" id=\"g7-s1105\"><h4>🎮 Tile the Floor</h4><p class=\"how\">How many square tiles cover the floor? Work step by step. You may use a calculator.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const t = [10, 20, 25, 50][rnd(0, 3)], u = t === 20 ? 100 : 50, l = rnd(200 / u, 600 / u) * u, b = rnd(200 / u, 450 / u | 0) * u; return { k: t + '-' + l, t, l, b, w: [l * b / 100, l * b * 100, t * t * 100, l * b / t / t * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"d2\":{\"__fn\":\"h => { const s = String(Math.floor(h / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), r = h % 100; return r ? s + ',' + (r % 10 ? String(r).padStart(2, '0') : r / 10) : s; }\"},\"shp\":{\"__fn\":\"(polys, labels, lines, right, w) => {\\r\\n  const A = polys.flatMap(p => p[0]), xs = A.map(p => p[0]), ys = A.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), W = Math.max(...xs) - x0, H = Math.max(...ys) - y0, s = Math.min(230 / W, 170 / H), X = x => 78 + (x - x0) * s, Y = y => 30 + (y - y0) * s, f = v => v.toFixed(1); let g = '';\\r\\n  polys.forEach(([P, c, o]) => { g += '<polygon points=\\\"' + P.map(p => f(X(p[0])) + ',' + f(Y(p[1]))).join(' ') + '\\\" fill=\\\"' + (c || '#f59e0b') + '\\\" fill-opacity=\\\"' + (o || '.35') + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"3\\\" stroke-linejoin=\\\"round\\\"/>'; });\\r\\n  (lines || []).forEach(l => { g += '<line x1=\\\"' + f(X(l[0])) + '\\\" y1=\\\"' + f(Y(l[1])) + '\\\" x2=\\\"' + f(X(l[2])) + '\\\" y2=\\\"' + f(Y(l[3])) + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\"' + (l[4] ? ' stroke-dasharray=\\\"6 5\\\"' : '') + '/>'; });\\r\\n  (right || []).forEach(r => { g += '<path d=\\\"M' + f(X(r[0]) + r[2] * 13) + ' ' + f(Y(r[1])) + ' v' + r[3] * 13 + ' h' + -r[2] * 13 + '\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\"/>'; });\\r\\n  (labels || []).forEach(([x, y, t, dx, dy]) => { g += '<text x=\\\"' + f(X(x) + (dx || 0)) + '\\\" y=\\\"' + f(Y(y) + 6 + (dy || 0)) + '\\\" font-size=\\\"18\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + (dx > 6 ? 'start' : dx < -6 ? 'end' : 'middle') + '\\\" fill=\\\"currentColor\\\">' + t + '</text>'; });\\r\\n  return '<svg viewBox=\\\"0 0 ' + f(156 + W * s) + ' ' + f(62 + H * s) + '\\\" style=\\\"width:100%;max-width:' + (w || 340) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\r\\n}\"},\"rec\":{\"__fn\":\"function (l, b, t1, t2, w, t3) { return (this && this.shp || exports.shp)([[[[0, 0], [l, 0], [l, b], [0, b]]]], [[l / 2, b, t1, 0, 17], [l, b / 2, t2, 10, 0], ...(t3 ? [[l / 2, b / 2, t3]] : [])], [], [[0, b, 1, -1]], w); }\"},\"show\":{\"__fn\":\"(d, L) => L.rec(d.l, d.b, L.d2(d.l) + ' m', L.d2(d.b) + ' m') + '<p>' + L.f(0, d.t) + '</p>' + L.inp(0, L.f(1), 'm²') + L.inp(1, L.f(2), 'cm²', 110) + L.inp(2, L.f(3), 'cm²') + L.inp(3, L.f(4))\"},\"err\":{\"__fn\":\"(i, d, L) => [L.f(5, L.d2(d.l), L.d2(d.b)), L.f(6, L.d2(d.w[0])), L.f(7, d.t), L.f(8, L.d2(d.w[1]), L.d2(d.w[2]))][i]\"},\"ok\":{\"__fn\":\"(d, L) => L.f(9, L.d2(d.w[3]))\"},\"ask\":\"Start with the area of the floor in square metres.\",\"t\":[\"One tile: {0} cm by {0} cm\",\"Area of the floor\",\"Area of the floor\",\"Area of one tile\",\"Number of tiles\",\"length × width = {0} × {1}\",\"1 m² = 10 000 cm², so {0} × 10 000.\",\"{0} × {0}\",\"How many tiles fit? {0} ÷ {1}\",\"Correct! You need {0} tiles.\"]}), document.getElementById('g7-s1105')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>You can also change the lengths first. 0,5 m by 0,3 m is 50 cm by 30 cm, so the area is 1 500 cm².</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "How many mm² are in 1 cm²?",
     "options": [
      "10",
      "100",
      "1 000",
      "20"
     ],
     "answer": 1,
     "topic": "Square units and problems"
    },
    {
     "type": "input",
     "text": "Change 7 m² to cm².",
     "answer": "70 000",
     "altAnswers": [
      "70 000 cm²"
     ],
     "topic": "Square units and problems"
    },
    {
     "type": "input",
     "text": "Change 450 mm² to cm².",
     "answer": "4,5",
     "altAnswers": [
      "4,5 cm²",
      "4.5 cm²"
     ],
     "topic": "Square units and problems"
    },
    {
     "type": "mc",
     "text": "Change 0,25 m² to cm².",
     "options": [
      "2 500",
      "25",
      "250",
      "25 000"
     ],
     "answer": 0,
     "topic": "Square units and problems"
    },
    {
     "type": "input",
     "text": "A poster is 1,2 m by 80 cm. What is its area in m²?",
     "answer": "0,96",
     "altAnswers": [
      "0,96 m²",
      "0.96 m²"
     ],
     "topic": "Square units and problems"
    },
    {
     "type": "mc",
     "text": "Which area is the biggest?",
     "options": [
      "0,05 m²",
      "480 cm²",
      "5 600 mm²",
      "50 cm²"
     ],
     "answer": 0,
     "topic": "Square units and problems"
    },
    {
     "type": "input",
     "text": "How many square tiles with sides of 25 cm cover a bathroom floor of 3 m by 2 m?",
     "answer": "96",
     "topic": "Square units and problems"
    },
    {
     "type": "mc",
     "text": "A photo of 10 cm by 15 cm is enlarged so that every side is 3 times as long. How many times bigger is its area?",
     "options": [
      "45",
      "3",
      "6",
      "9"
     ],
     "answer": 3,
     "topic": "Square units and problems"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 11,
  "chapterName": "Perimeter and Area",
  "topics": [
   {
    "name": "Perimeter with formulas",
    "questions": [
     {
      "num": "1",
      "text": "Find the perimeter. Write the formula first.",
      "parts": [
       {
        "label": "a)",
        "text": "a rectangle of 7,2 cm by 4,5 cm",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "a square with sides of <span style=\"white-space:nowrap;font-weight:800\">3<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>4</span></span></span> m",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "a regular pentagon with sides of 64 mm",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "A soccer field is 100 m by 64 m.",
      "parts": [
       {
        "label": "a)",
        "text": "How far do you run in one lap around the field?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "The coach wants you to run at least 2 km. How many full laps is that?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Area of rectangles",
    "questions": [
     {
      "num": "3",
      "text": "Complete.",
      "parts": [
       {
        "label": "a)",
        "text": "rectangle: l = 14 cm, b = 6,5 cm, A = …",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "square: A = 64 m², l = …",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "rectangle: A = 4,2 m², l = 3 m, b = …",
        "marks": 2
       }
      ]
     },
     {
      "num": "4",
      "text": "A classroom floor is 9 m by 7 m. Carpet costs R110 per square metre.",
      "parts": [
       {
        "label": "a)",
        "text": "What is the area of the floor?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "What does the carpet cost?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "A wooden strip goes around the floor, but not across the 1 m door. How long is it?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Area of triangles",
    "questions": [
     {
      "num": "5",
      "text": "Find the area of each triangle.",
      "parts": [
       {
        "label": "a)",
        "text": "b = 18 cm, h = 11 cm",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "b = 6,4 m, h = 5 m",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "b = 25 mm, h = 3 cm",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "Draw three different triangles on squared paper. Each one must have an area of 12 blocks.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     },
     {
      "num": "7",
      "text": "A triangular sail has a base of 3,5 m and a height of 6 m. Sailcloth costs R240 per m².",
      "parts": [
       {
        "label": "a)",
        "text": "What is the area of the sail?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "What does the cloth cost?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Composite shapes",
    "questions": [
     {
      "num": "8",
      "text": "Find the area and the perimeter of this shape.<svg viewBox=\"0 0 382.7 232.0\" style=\"width:100%;max-width:320px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,105.6 304.7,105.6 304.7,200.0 78.0,200.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polygon points=\"78.0,30.0 210.2,30.0 210.2,105.6 78.0,105.6\" fill=\"#38bdf8\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"191.3\" y=\"223.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">12 cm</text><text x=\"314.7\" y=\"158.8\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">5 cm</text><text x=\"144.1\" y=\"21.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">7 cm</text><text x=\"68.0\" y=\"121.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">9 cm</text><text x=\"191.3\" y=\"158.8\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">A</text><text x=\"144.1\" y=\"73.8\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">B</text></svg>",
      "parts": [
       {
        "label": "a)",
        "text": "area",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "perimeter",
        "marks": 3
       }
      ]
     },
     {
      "num": "9",
      "text": "A lawn is 20 m by 15 m. In it are a rectangular flower bed of 6 m by 2,5 m and a triangular pond with a base of 4 m and a height of 3 m.",
      "parts": [
       {
        "label": "a)",
        "text": "What is the area of the flower bed and the pond together?",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "What area is grass?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "One bag of fertiliser is enough for 50 m². How many bags must you buy?",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Square units and problems",
    "questions": [
     {
      "num": "10",
      "text": "Convert.",
      "parts": [
       {
        "label": "a)",
        "text": "8 cm² = … mm²",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "3 200 mm² = … cm²",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "1,75 m² = … cm²",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "600 cm² = … m²",
        "marks": 1
       }
      ]
     },
     {
      "num": "11",
      "text": "A kitchen wall of 3,6 m by 1,5 m gets square tiles with sides of 15 cm.",
      "parts": [
       {
        "label": "a)",
        "text": "How many tiles are needed?",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "Buy 10% extra for tiles that break. Tiles come in boxes of 20. How many boxes?",
        "marks": 3
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 11,
  "chapterName": "Chapter 11 — Perimeter and Area",
  "topics": [
   {
    "name": "Perimeter with formulas",
    "answers": [
     {
      "num": "Q1a",
      "ans": "23,4 cm",
      "note": "2 × (7,2 + 4,5) = 23,4"
     },
     {
      "num": "Q1b",
      "ans": "13 m",
      "note": "4 × <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">13</span><span>4</span></span> = 13"
     },
     {
      "num": "Q1c",
      "ans": "320 mm",
      "note": "5 × 64 = 320"
     },
     {
      "num": "Q2a",
      "ans": "328 m",
      "note": "2 × (100 + 64) = 328"
     },
     {
      "num": "Q2b",
      "ans": "7",
      "note": "6 × 328 = 1 968; 7 × 328 = 2 296"
     }
    ]
   },
   {
    "name": "Area of rectangles",
    "answers": [
     {
      "num": "Q3a",
      "ans": "91 cm²",
      "note": "14 × 6,5 = 91"
     },
     {
      "num": "Q3b",
      "ans": "8 m",
      "note": "8 × 8 = 64"
     },
     {
      "num": "Q3c",
      "ans": "1,4 m",
      "note": "4,2 ÷ 3 = 1,4"
     },
     {
      "num": "Q4a",
      "ans": "63 m²",
      "note": "9 × 7 = 63"
     },
     {
      "num": "Q4b",
      "ans": "R6 930",
      "note": "63 × 110 = 6 930"
     },
     {
      "num": "Q4c",
      "ans": "31 m",
      "note": "2 × (9 + 7) = 32; 32 − 1 = 31"
     }
    ]
   },
   {
    "name": "Area of triangles",
    "answers": [
     {
      "num": "Q5a",
      "ans": "99 cm²",
      "note": "9 × 11 = 99"
     },
     {
      "num": "Q5b",
      "ans": "16 m²",
      "note": "3,2 × 5 = 16"
     },
     {
      "num": "Q5c",
      "ans": "375 mm²",
      "note": "25 × 30 ÷ 2 = 375"
     },
     {
      "num": "Q6",
      "ans": "base × height must be 24, for example 6 × 4, 8 × 3 and 12 × 2",
      "note": ""
     },
     {
      "num": "Q7a",
      "ans": "10,5 m²",
      "note": "3,5 × 6 ÷ 2 = 10,5"
     },
     {
      "num": "Q7b",
      "ans": "R2 520",
      "note": "10,5 × 240 = 2 520"
     }
    ]
   },
   {
    "name": "Composite shapes",
    "answers": [
     {
      "num": "Q8a",
      "ans": "88 cm²",
      "note": "12 × 5 + 7 × 4 = 88"
     },
     {
      "num": "Q8b",
      "ans": "42 cm",
      "note": "12 + 5 + 5 + 4 + 7 + 9 = 42"
     },
     {
      "num": "Q9a",
      "ans": "21 m²",
      "note": "6 × 2,5 = 15; 4 × 3 ÷ 2 = 6; 15 + 6 = 21"
     },
     {
      "num": "Q9b",
      "ans": "279 m²",
      "note": "20 × 15 = 300; 300 − 21 = 279"
     },
     {
      "num": "Q9c",
      "ans": "6",
      "note": "5 × 50 = 250; 6 × 50 = 300"
     }
    ]
   },
   {
    "name": "Square units and problems",
    "answers": [
     {
      "num": "Q10a",
      "ans": "800",
      "note": ""
     },
     {
      "num": "Q10b",
      "ans": "32",
      "note": ""
     },
     {
      "num": "Q10c",
      "ans": "17 500",
      "note": ""
     },
     {
      "num": "Q10d",
      "ans": "0,06",
      "note": ""
     },
     {
      "num": "Q11a",
      "ans": "240",
      "note": "360 ÷ 15 = 24; 150 ÷ 15 = 10; 24 × 10 = 240"
     },
     {
      "num": "Q11b",
      "ans": "14",
      "note": "240 + 24 = 264; 264 ÷ 20 = 13,2"
     }
    ]
   }
  ]
 }
});
