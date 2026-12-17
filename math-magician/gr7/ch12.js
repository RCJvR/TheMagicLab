// Math Magician — Grade 7, Chapter 12 (Surface Area and Volume)
// Generated from one bilingual source (scripts/math-gr7/gen_ch12.js); edit both languages there.
MathMagician.registerChapter(12, {
 "topics": [
  {
   "id": 1201,
   "chapter": 12,
   "name": "Surface area of a cube",
   "fullName": "Nets and the surface area of a cube",
   "lesson": {
    "heading": "Nets and the surface area of a cube",
    "sub": "Chapter 12 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/ice-cubes.webp\" srcset=\"/assets/stickers/ice-cubes@2x.webp 2x\" alt=\"\"><p>You want to cover a cube-shaped box with coloured paper. How much paper do you need if nothing overlaps? Open the box flat. Now you see its <strong>net</strong>: 6 equal squares.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Six equal faces</div><p><svg viewBox=\"0 0 382.7 264.0\" style=\"width:100%;max-width:330px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><rect x=\"62.0\" y=\"84.7\" width=\"76.7\" height=\"76.7\" fill=\"#f59e0b\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"100.3\" y=\"129.0\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">1</text><rect x=\"138.7\" y=\"84.7\" width=\"76.7\" height=\"76.7\" fill=\"#38bdf8\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"177.0\" y=\"129.0\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">2</text><rect x=\"215.3\" y=\"84.7\" width=\"76.7\" height=\"76.7\" fill=\"#f59e0b\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"253.7\" y=\"129.0\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">3</text><rect x=\"292.0\" y=\"84.7\" width=\"76.7\" height=\"76.7\" fill=\"#38bdf8\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"330.3\" y=\"129.0\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">4</text><rect x=\"62.0\" y=\"8.0\" width=\"76.7\" height=\"76.7\" fill=\"#9ed43c\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"100.3\" y=\"52.3\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">5</text><rect x=\"62.0\" y=\"161.3\" width=\"76.7\" height=\"76.7\" fill=\"#9ed43c\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"100.3\" y=\"205.7\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">6</text><text x=\"100.3\" y=\"256.0\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">5 cm</text><text x=\"54.0\" y=\"52.3\" font-size=\"16\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\"></text><text x=\"54.0\" y=\"129.0\" font-size=\"16\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">5 cm</text></svg>The <strong>surface area</strong> is the area of all the faces together.<br>One face: 5 × 5 = 25 cm²<br>Surface area: 6 × 25 = <strong>150 cm²</strong><br>Formula for a cube with edge l: surface area = 6 × l²</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Find the edge</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>The surface area of a cube is 294 cm².</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>One face: 294 ÷ 6 = 49 cm²</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>7 × 7 = 49, so the edge is 7 cm.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ An open box</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A cube-shaped box without a lid has edges of 20 cm.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>It has only 5 faces: 5 × 20 × 20 = 2 000 cm²</span></div></div><div class=\"g4-sim\" id=\"g7-s1201\"><h4>🎮 Wrap the Cube</h4><p class=\"how\">Find the area of one face and of the whole net. Then find the edge of another cube.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const s = rnd(0, 1) ? rnd(2, 12) * 100 : rnd(3, 15) * 50, e = rnd(2, 10); return { k: s, s, e, w: [s * s / 100, s * s * 6 / 100, e * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"d2\":{\"__fn\":\"h => { const s = String(Math.floor(h / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), r = h % 100; return r ? s + ',' + (r % 10 ? String(r).padStart(2, '0') : r / 10) : s; }\"},\"netb\":{\"__fn\":\"(l, b, h, t, n, w) => {\\n  const s = Math.min(320 / (2 * l + 2 * b), 230 / (h + 2 * b)), f = v => v.toFixed(1), X = [0, l, l + b, 2 * l + b], R = [[X[0], b, l, h, '#f59e0b'], [X[1], b, b, h, '#38bdf8'], [X[2], b, l, h, '#f59e0b'], [X[3], b, b, h, '#38bdf8'], [0, 0, l, b, '#9ed43c'], [0, b + h, l, b, '#9ed43c']], tx = (x, y, v, a) => '<text x=\\\"' + f(x) + '\\\" y=\\\"' + f(y) + '\\\" font-size=\\\"16\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + (a || 'middle') + '\\\" fill=\\\"currentColor\\\">' + v + '</text>';\\n  let g = R.map((r, i) => '<rect x=\\\"' + f(62 + r[0] * s) + '\\\" y=\\\"' + f(8 + r[1] * s) + '\\\" width=\\\"' + f(r[2] * s) + '\\\" height=\\\"' + f(r[3] * s) + '\\\" fill=\\\"' + r[4] + '\\\" fill-opacity=\\\".4\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\"/>' + (n ? tx(62 + (r[0] + r[2] / 2) * s, 14 + (r[1] + r[3] / 2) * s, n[i]) : '')).join('');\\n  if (t) g += tx(62 + l / 2 * s, 26 + (2 * b + h) * s, t[0]) + tx(54, 14 + b / 2 * s, t[1], 'end') + tx(54, 14 + (b + h / 2) * s, t[2], 'end');\\n  return '<svg viewBox=\\\"0 0 ' + f(76 + (2 * l + 2 * b) * s) + ' ' + f(34 + (2 * b + h) * s) + '\\\" style=\\\"width:100%;max-width:' + (w || 400) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\n}\"},\"show\":{\"__fn\":\"(d, L) => L.netb(1, 1, 1, [L.d2(d.s) + ' cm', '', ''], null, 320) + L.inp(0, L.f(0), 'cm²') + L.inp(1, L.f(1), 'cm²') + '<p>' + L.f(2, 6 * d.e * d.e) + '</p>' + L.inp(2, L.f(3), 'cm')\"},\"err\":{\"__fn\":\"(i, d, L) => [L.f(4, L.d2(d.s)), L.f(5, L.d2(d.w[0])), L.f(6, 6 * d.e * d.e, d.e * d.e)][i]\"},\"ok\":{\"__fn\":\"(d, L) => L.f(7, L.d2(d.w[0]), L.d2(d.w[1]))\"},\"ask\":\"Every face is a square.\",\"t\":[\"Area of one face\",\"Surface area\",\"Another cube has a surface area of {0} cm².\",\"Length of its edge\",\"A square: {0} × {0}.\",\"There are 6 equal faces: 6 × {0}.\",\"One face: {0} ÷ 6 = {1}. Which number times itself gives {1}?\",\"Correct! 6 × {0} = {1} cm²\"]}), document.getElementById('g7-s1201')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Surface area is measured in square units (cm²), because you are covering flat faces.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "How many faces does a cube have?",
     "answer": "6",
     "topic": "Surface area of a cube"
    },
    {
     "type": "mc",
     "text": "What is the surface area of a cube with edges of 3 cm?",
     "options": [
      "54 cm²",
      "36 cm²",
      "9 cm²",
      "27 cm²"
     ],
     "answer": 0,
     "topic": "Surface area of a cube"
    },
    {
     "type": "input",
     "text": "What is the surface area of a cube with edges of 10 cm, in cm²?",
     "answer": "600",
     "topic": "Surface area of a cube"
    },
    {
     "type": "input",
     "text": "What is the surface area of a cube with edges of 1,5 m, in m²?",
     "answer": "13,5",
     "topic": "Surface area of a cube"
    },
    {
     "type": "mc",
     "text": "The surface area of a cube is 96 cm². How long is an edge?",
     "options": [
      "16 cm",
      "8 cm",
      "24 cm",
      "4 cm"
     ],
     "answer": 3,
     "topic": "Surface area of a cube"
    },
    {
     "type": "input",
     "text": "A cube-shaped tank without a lid has edges of 2 m. One litre of paint covers 8 m². How many litres do you need to paint the outside, with the bottom?",
     "answer": "2,5",
     "altAnswers": [
      "2,5 ℓ",
      "2.5 ℓ",
      "2,5 l",
      "2.5 l"
     ],
     "topic": "Surface area of a cube"
    },
    {
     "type": "mc",
     "text": "The edge of a cube is doubled. What happens to its surface area?",
     "options": [
      "It becomes 8 times as big.",
      "It doubles.",
      "It becomes 4 times as big.",
      "It becomes 6 times as big."
     ],
     "answer": 2,
     "topic": "Surface area of a cube"
    },
    {
     "type": "input",
     "text": "Two cubes with edges of 4 cm are glued together, face to face. What is the surface area of the new solid, in cm²?",
     "answer": "160",
     "topic": "Surface area of a cube"
    }
   ]
  },
  {
   "id": 1202,
   "chapter": 12,
   "name": "Surface area of prisms",
   "fullName": "Surface area of a rectangular prism",
   "lesson": {
    "heading": "Surface area of a rectangular prism",
    "sub": "Chapter 12 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/juice-box.webp\" srcset=\"/assets/stickers/juice-box@2x.webp 2x\" alt=\"\"><p>A cereal box is a <strong>rectangular prism</strong>. Its front and back are equal, its two sides are equal, and its top and bottom are equal. So you need only three areas, and then you double.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Three pairs of faces</div><p><svg viewBox=\"0 0 340 176\" style=\"width:100%;max-width:320px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M73.2,122.5 L250.0,122.5\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M73.2,122.5 L40.0,147.7\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M73.2,122.5 L73.2,12.0\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><polygon points=\"40.0,147.7 216.8,147.7 216.8,37.2 40.0,37.2\" fill=\"#f59e0b\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,37.2 216.8,37.2 250.0,12.0 73.2,12.0\" fill=\"#9ed43c\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"216.8,147.7 250.0,122.5 250.0,12.0 216.8,37.2\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"128.4\" y=\"167.7\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">8 cm</text><text x=\"241.4\" y=\"149.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">3 cm</text><text x=\"258.0\" y=\"73.3\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">5 cm</text></svg><svg viewBox=\"0 0 396.0 194.0\" style=\"width:100%;max-width:400px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><rect x=\"62.0\" y=\"51.6\" width=\"116.4\" height=\"72.7\" fill=\"#f59e0b\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><rect x=\"178.4\" y=\"51.6\" width=\"43.6\" height=\"72.7\" fill=\"#38bdf8\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><rect x=\"222.0\" y=\"51.6\" width=\"116.4\" height=\"72.7\" fill=\"#f59e0b\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><rect x=\"338.4\" y=\"51.6\" width=\"43.6\" height=\"72.7\" fill=\"#38bdf8\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><rect x=\"62.0\" y=\"8.0\" width=\"116.4\" height=\"43.6\" fill=\"#9ed43c\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><rect x=\"62.0\" y=\"124.4\" width=\"116.4\" height=\"43.6\" fill=\"#9ed43c\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"120.2\" y=\"186.0\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">8 cm</text><text x=\"54.0\" y=\"35.8\" font-size=\"16\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">3 cm</text><text x=\"54.0\" y=\"94.0\" font-size=\"16\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">5 cm</text></svg>Orange (front and back): 8 × 5 = 40 cm²<br>Blue (sides): 3 × 5 = 15 cm²<br>Green (top and bottom): 8 × 3 = 24 cm²<br>Surface area = 2 × (40 + 15 + 24) = 2 × 79 = <strong>158 cm²</strong></p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 The formula</div><p>surface area = 2 × l × b + 2 × l × h + 2 × b × h<br>You do not have to learn it if you can see the three pairs.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Paint a room</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A room is 5 m long, 4 m wide and 3 m high. You paint the four walls.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Walls: 2 × 5 × 3 = 30 m² and 2 × 4 × 3 = 24 m²</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Together: 30 + 24 = 54 m². The floor and the ceiling are not painted.</span></div></div><div class=\"g4-sim\" id=\"g7-s1202\"><h4>🎮 Three Pairs</h4><p class=\"how\">Find the area of one orange, one blue and one green face. Then find the surface area of the box.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const l = rnd(5, 15), b = rnd(2, l - 1), h = rnd(2, 10); return { k: l + '-' + b, l, b, h, w: [l * h * 100, b * h * 100, l * b * 100, 200 * (l * h + b * h + l * b)] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"cub\":{\"__fn\":\"(l, b, h, t, w, fill) => {\\n  const kx = b * 0.5, ky = b * 0.38, s = Math.min(210 / (l + kx), 150 / (h + ky)), P = (x, d, z) => (40 + (x + d * 0.5) * s).toFixed(1) + ',' + (12 + (b * 0.38 + h - z - d * 0.38) * s).toFixed(1), pg = (a, f, o) => '<polygon points=\\\"' + a.join(' ') + '\\\" fill=\\\"' + f + '\\\" fill-opacity=\\\"' + (o || '.45') + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\" stroke-linejoin=\\\"round\\\"/>', tx = (x, y, a, v) => '<text x=\\\"' + x.toFixed(1) + '\\\" y=\\\"' + y.toFixed(1) + '\\\" font-size=\\\"18\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + a + '\\\" fill=\\\"currentColor\\\">' + v + '</text>';\\n  const ln = (a, c) => '<path d=\\\"M' + a + ' L' + c + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1.5\\\" stroke-dasharray=\\\"5 4\\\" opacity=\\\".6\\\"/>'; let g = ln(P(0, b, 0), P(l, b, 0)) + ln(P(0, b, 0), P(0, 0, 0)) + ln(P(0, b, 0), P(0, b, h));\\n  if (fill) { const z = h * fill; g += pg([P(0, 0, 0), P(l, 0, 0), P(l, 0, z), P(0, 0, z)], '#38bdf8') + pg([P(0, 0, z), P(l, 0, z), P(l, b, z), P(0, b, z)], '#38bdf8', '.65') + pg([P(l, 0, 0), P(l, b, 0), P(l, b, z), P(l, 0, z)], '#38bdf8') + pg([P(0, 0, 0), P(l, 0, 0), P(l, 0, h), P(0, 0, h)], 'none') + pg([P(l, 0, 0), P(l, b, 0), P(l, b, h), P(l, 0, h)], 'none') + pg([P(0, 0, h), P(l, 0, h), P(l, b, h), P(0, b, h)], 'none'); }\\n  else g += pg([P(0, 0, 0), P(l, 0, 0), P(l, 0, h), P(0, 0, h)], '#f59e0b') + pg([P(0, 0, h), P(l, 0, h), P(l, b, h), P(0, b, h)], '#9ed43c') + pg([P(l, 0, 0), P(l, b, 0), P(l, b, h), P(l, 0, h)], '#38bdf8');\\n  const Y = 12 + (ky + h) * s; g += tx(40 + l * s / 2, Y + 20, 'middle', t[0]) + tx(48 + (l + kx / 2) * s, Y - ky * s / 2 + 14, 'start', t[1]) + tx(48 + (l + kx) * s, 12 + h * s / 2 + 6, 'start', t[2]);\\n  return '<svg viewBox=\\\"0 0 ' + (130 + (l + kx) * s).toFixed(0) + ' ' + (Y + 28).toFixed(0) + '\\\" style=\\\"width:100%;max-width:' + (w || 320) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\n}\"},\"netb\":{\"__fn\":\"(l, b, h, t, n, w) => {\\n  const s = Math.min(320 / (2 * l + 2 * b), 230 / (h + 2 * b)), f = v => v.toFixed(1), X = [0, l, l + b, 2 * l + b], R = [[X[0], b, l, h, '#f59e0b'], [X[1], b, b, h, '#38bdf8'], [X[2], b, l, h, '#f59e0b'], [X[3], b, b, h, '#38bdf8'], [0, 0, l, b, '#9ed43c'], [0, b + h, l, b, '#9ed43c']], tx = (x, y, v, a) => '<text x=\\\"' + f(x) + '\\\" y=\\\"' + f(y) + '\\\" font-size=\\\"16\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + (a || 'middle') + '\\\" fill=\\\"currentColor\\\">' + v + '</text>';\\n  let g = R.map((r, i) => '<rect x=\\\"' + f(62 + r[0] * s) + '\\\" y=\\\"' + f(8 + r[1] * s) + '\\\" width=\\\"' + f(r[2] * s) + '\\\" height=\\\"' + f(r[3] * s) + '\\\" fill=\\\"' + r[4] + '\\\" fill-opacity=\\\".4\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\"/>' + (n ? tx(62 + (r[0] + r[2] / 2) * s, 14 + (r[1] + r[3] / 2) * s, n[i]) : '')).join('');\\n  if (t) g += tx(62 + l / 2 * s, 26 + (2 * b + h) * s, t[0]) + tx(54, 14 + b / 2 * s, t[1], 'end') + tx(54, 14 + (b + h / 2) * s, t[2], 'end');\\n  return '<svg viewBox=\\\"0 0 ' + f(76 + (2 * l + 2 * b) * s) + ' ' + f(34 + (2 * b + h) * s) + '\\\" style=\\\"width:100%;max-width:' + (w || 400) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\n}\"},\"show\":{\"__fn\":\"(d, L) => L.cub(d.l, d.b, d.h, [d.l + ' cm', d.b + ' cm', d.h + ' cm'], 300) + L.netb(d.l, d.b, d.h, null, null, 320) + L.inp(0, L.f(0), 'cm²') + L.inp(1, L.f(1), 'cm²') + L.inp(2, L.f(2), 'cm²') + L.inp(3, L.f(3), 'cm²')\"},\"err\":{\"__fn\":\"(i, d, L) => [L.f(4, d.l, d.h), L.f(5, d.b, d.h), L.f(6, d.l, d.b), L.f(7, d.l * d.h, d.b * d.h, d.l * d.b)][i]\"},\"ok\":{\"__fn\":\"(d, L) => L.f(8, d.l * d.h, d.b * d.h, d.l * d.b, d.w[3] / 100)\"},\"ask\":\"Which two lengths belong to each colour?\",\"t\":[\"One orange face (front)\",\"One blue face (side)\",\"One green face (top)\",\"Surface area\",\"The front is length × height: {0} × {1}.\",\"The side is width × height: {0} × {1}.\",\"The top is length × width: {0} × {1}.\",\"Every face comes twice: 2 × ({0} + {1} + {2}).\",\"Correct! 2 × ({0} + {1} + {2}) = {3} cm²\"]}), document.getElementById('g7-s1202')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Read the question: does the box have a lid? Must the bottom be painted? Sometimes you do not need all 6 faces.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "How many different sizes of faces does this box have?<svg viewBox=\"0 0 340 167\" style=\"width:100%;max-width:260px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M77.1,110.8 L250.0,110.8\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M77.1,110.8 L40.0,139.0\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M77.1,110.8 L77.1,12.0\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><polygon points=\"40.0,139.0 212.9,139.0 212.9,40.2 40.0,40.2\" fill=\"#f59e0b\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,40.2 212.9,40.2 250.0,12.0 77.1,12.0\" fill=\"#9ed43c\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"212.9,139.0 250.0,110.8 250.0,12.0 212.9,40.2\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"126.5\" y=\"159.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">7 cm</text><text x=\"239.5\" y=\"138.9\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">3 cm</text><text x=\"258.0\" y=\"67.4\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">4 cm</text></svg>",
     "answer": "3",
     "topic": "Surface area of prisms"
    },
    {
     "type": "mc",
     "text": "What is the area of the top of this box?<svg viewBox=\"0 0 340 107\" style=\"width:100%;max-width:260px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M78.2,50.2 L250.0,50.2\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M78.2,50.2 L40.0,79.2\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M78.2,50.2 L78.2,12.0\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><polygon points=\"40.0,79.2 211.8,79.2 211.8,41.0 40.0,41.0\" fill=\"#f59e0b\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,41.0 211.8,41.0 250.0,12.0 78.2,12.0\" fill=\"#9ed43c\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"211.8,79.2 250.0,50.2 250.0,12.0 211.8,41.0\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"125.9\" y=\"99.2\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">9 cm</text><text x=\"238.9\" y=\"78.7\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">4 cm</text><text x=\"258.0\" y=\"37.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">2 cm</text></svg>",
     "options": [
      "18 cm²",
      "36 cm²",
      "8 cm²",
      "72 cm²"
     ],
     "answer": 1,
     "topic": "Surface area of prisms"
    },
    {
     "type": "input",
     "text": "What is the surface area of the box, in cm²?<svg viewBox=\"0 0 312 190\" style=\"width:100%;max-width:260px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M66.0,142.2 L222.3,142.2\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M66.0,142.2 L40.0,162.0\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M66.0,142.2 L66.0,12.0\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><polygon points=\"40.0,162.0 196.3,162.0 196.3,31.8 40.0,31.8\" fill=\"#f59e0b\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,31.8 196.3,31.8 222.3,12.0 66.0,12.0\" fill=\"#9ed43c\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"196.3,162.0 222.3,142.2 222.3,12.0 196.3,31.8\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"118.1\" y=\"182.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">6 cm</text><text x=\"217.3\" y=\"166.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">2 cm</text><text x=\"230.3\" y=\"83.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">5 cm</text></svg>",
     "answer": "104",
     "topic": "Surface area of prisms"
    },
    {
     "type": "mc",
     "text": "A prism is 10 cm long, 4 cm wide and 2,5 cm high. What is its surface area?",
     "options": [
      "130 cm²",
      "150 cm²",
      "75 cm²",
      "100 cm²"
     ],
     "answer": 1,
     "topic": "Surface area of prisms"
    },
    {
     "type": "input",
     "text": "An open tray (no lid) is 30 cm long, 20 cm wide and 5 cm high. What is the area of cardboard, in cm²?",
     "answer": "1 100",
     "topic": "Surface area of prisms"
    },
    {
     "type": "input",
     "text": "The four walls of a room (6 m by 4 m, 3 m high) are painted. The door and windows take 8 m². What area is painted, in m²?",
     "answer": "52",
     "topic": "Surface area of prisms"
    },
    {
     "type": "mc",
     "text": "A brick is 22 cm by 10 cm by 7 cm. Which face is the biggest?",
     "options": [
      "22 cm by 10 cm",
      "22 cm by 7 cm",
      "10 cm by 7 cm",
      "22 cm by 22 cm"
     ],
     "answer": 0,
     "topic": "Surface area of prisms"
    },
    {
     "type": "input",
     "text": "A prism with a square base of 5 cm by 5 cm has a surface area of 210 cm². How high is it, in cm?",
     "answer": "8",
     "topic": "Surface area of prisms"
    }
   ]
  },
  {
   "id": 1203,
   "chapter": 12,
   "name": "Volume with formulas",
   "fullName": "Volume of cubes and rectangular prisms",
   "lesson": {
    "heading": "Volume of cubes and rectangular prisms",
    "sub": "Chapter 12 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/cement-bag.webp\" srcset=\"/assets/stickers/cement-bag@2x.webp 2x\" alt=\"\"><p>A builder pours a concrete floor that is 6 m long, 4 m wide and 0,1 m thick. How much concrete is that? You need the <strong>volume</strong>: the space that the concrete fills.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Base area × height</div><p><svg viewBox=\"0 0 182 144\" style=\"width:191px;max-width:100%;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"6.0,136.0 40.0,136.0 40.0,102.0 6.0,102.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"6.0,102.0 40.0,102.0 40.0,68.0 6.0,68.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"6.0,68.0 40.0,68.0 40.0,34.0 6.0,34.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,136.0 74.0,136.0 74.0,102.0 40.0,102.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,102.0 74.0,102.0 74.0,68.0 40.0,68.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,68.0 74.0,68.0 74.0,34.0 40.0,34.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,136.0 108.0,136.0 108.0,102.0 74.0,102.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,102.0 108.0,102.0 108.0,68.0 74.0,68.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,68.0 108.0,68.0 108.0,34.0 74.0,34.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,136.0 142.0,136.0 142.0,102.0 108.0,102.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,102.0 142.0,102.0 142.0,68.0 108.0,68.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,68.0 142.0,68.0 142.0,34.0 108.0,34.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"6.0,34.0 40.0,34.0 57.0,21.0 23.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"23.0,21.0 57.0,21.0 74.0,8.0 40.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,34.0 74.0,34.0 91.0,21.0 57.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"57.0,21.0 91.0,21.0 108.0,8.0 74.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,34.0 108.0,34.0 125.0,21.0 91.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"91.0,21.0 125.0,21.0 142.0,8.0 108.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,34.0 142.0,34.0 159.0,21.0 125.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"125.0,21.0 159.0,21.0 176.0,8.0 142.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,136.0 159.0,123.0 159.0,89.0 142.0,102.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,102.0 159.0,89.0 159.0,55.0 142.0,68.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,68.0 159.0,55.0 159.0,21.0 142.0,34.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"159.0,123.0 176.0,110.0 176.0,76.0 159.0,89.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"159.0,89.0 176.0,76.0 176.0,42.0 159.0,55.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"159.0,55.0 176.0,42.0 176.0,8.0 159.0,21.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/></svg>One layer has 4 × 2 = 8 cubes. There are 3 layers: 8 × 3 = 24 cubes.<br><strong>Volume of a prism = area of the base × height</strong><br>Rectangular prism: V = l × b × h<br>Cube: V = l × l × l = l³<br>The floor: 6 × 4 × 0,1 = <strong>2,4 m³</strong></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ A cube</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A cube has edges of 6 cm.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>V = 6 × 6 × 6 = 216 cm³</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Find the height</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>V = 360 cm³, l = 12 cm and b = 5 cm</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The base is 12 × 5 = 60 cm²</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>60 × h = 360, so h = 6 cm</span></div></div><div class=\"g4-sim\" id=\"g7-s1203\"><h4>🎮 Layer on Layer</h4><p class=\"how\">Find the area of the base, then the volume. Then find a missing height.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const l = rnd(4, 15) * 100, b = rnd(2, 10) * 100, h = rnd(4, 20) * 50, B = [12, 15, 20, 24, 30, 35, 40][rnd(0, 6)], H = rnd(3, 15); return { k: l + '-' + b, l, b, h, B, H, w: [l * b / 100, l * b / 100 * h / 100, H * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"d2\":{\"__fn\":\"h => { const s = String(Math.floor(h / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), r = h % 100; return r ? s + ',' + (r % 10 ? String(r).padStart(2, '0') : r / 10) : s; }\"},\"cub\":{\"__fn\":\"(l, b, h, t, w, fill) => {\\n  const kx = b * 0.5, ky = b * 0.38, s = Math.min(210 / (l + kx), 150 / (h + ky)), P = (x, d, z) => (40 + (x + d * 0.5) * s).toFixed(1) + ',' + (12 + (b * 0.38 + h - z - d * 0.38) * s).toFixed(1), pg = (a, f, o) => '<polygon points=\\\"' + a.join(' ') + '\\\" fill=\\\"' + f + '\\\" fill-opacity=\\\"' + (o || '.45') + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\" stroke-linejoin=\\\"round\\\"/>', tx = (x, y, a, v) => '<text x=\\\"' + x.toFixed(1) + '\\\" y=\\\"' + y.toFixed(1) + '\\\" font-size=\\\"18\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + a + '\\\" fill=\\\"currentColor\\\">' + v + '</text>';\\n  const ln = (a, c) => '<path d=\\\"M' + a + ' L' + c + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1.5\\\" stroke-dasharray=\\\"5 4\\\" opacity=\\\".6\\\"/>'; let g = ln(P(0, b, 0), P(l, b, 0)) + ln(P(0, b, 0), P(0, 0, 0)) + ln(P(0, b, 0), P(0, b, h));\\n  if (fill) { const z = h * fill; g += pg([P(0, 0, 0), P(l, 0, 0), P(l, 0, z), P(0, 0, z)], '#38bdf8') + pg([P(0, 0, z), P(l, 0, z), P(l, b, z), P(0, b, z)], '#38bdf8', '.65') + pg([P(l, 0, 0), P(l, b, 0), P(l, b, z), P(l, 0, z)], '#38bdf8') + pg([P(0, 0, 0), P(l, 0, 0), P(l, 0, h), P(0, 0, h)], 'none') + pg([P(l, 0, 0), P(l, b, 0), P(l, b, h), P(l, 0, h)], 'none') + pg([P(0, 0, h), P(l, 0, h), P(l, b, h), P(0, b, h)], 'none'); }\\n  else g += pg([P(0, 0, 0), P(l, 0, 0), P(l, 0, h), P(0, 0, h)], '#f59e0b') + pg([P(0, 0, h), P(l, 0, h), P(l, b, h), P(0, b, h)], '#9ed43c') + pg([P(l, 0, 0), P(l, b, 0), P(l, b, h), P(l, 0, h)], '#38bdf8');\\n  const Y = 12 + (ky + h) * s; g += tx(40 + l * s / 2, Y + 20, 'middle', t[0]) + tx(48 + (l + kx / 2) * s, Y - ky * s / 2 + 14, 'start', t[1]) + tx(48 + (l + kx) * s, 12 + h * s / 2 + 6, 'start', t[2]);\\n  return '<svg viewBox=\\\"0 0 ' + (130 + (l + kx) * s).toFixed(0) + ' ' + (Y + 28).toFixed(0) + '\\\" style=\\\"width:100%;max-width:' + (w || 320) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\n}\"},\"show\":{\"__fn\":\"(d, L) => L.cub(d.l / 100, d.b / 100, d.h / 100, [L.d2(d.l) + ' cm', L.d2(d.b) + ' cm', L.d2(d.h) + ' cm'], 300) + L.inp(0, L.f(0), 'cm²') + L.inp(1, L.f(1), 'cm³') + '<p>' + L.f(2, d.B * d.H, d.B) + '</p>' + L.inp(2, L.f(3), 'cm')\"},\"err\":{\"__fn\":\"(i, d, L) => [L.f(4, L.d2(d.l), L.d2(d.b)), L.f(5, L.d2(d.w[0]), L.d2(d.h)), L.f(6, d.B, d.B * d.H)][i]\"},\"ok\":{\"__fn\":\"(d, L) => L.f(7, L.d2(d.l), L.d2(d.b), L.d2(d.h), L.d2(d.w[1]))\"},\"ask\":\"The base is the bottom of the box.\",\"t\":[\"Area of the base\",\"Volume\",\"Another prism has a volume of {0} cm³ and a base of {1} cm².\",\"Height\",\"length × width = {0} × {1}\",\"base × height = {0} × {1}\",\"{0} times what is {1}?\",\"Correct! {0} × {1} × {2} = {3} cm³\"]}), document.getElementById('g7-s1203')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>5³ is 5 × 5 × 5 = 125 and not 5 × 3 = 15.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "How many cubes are in this block?<svg viewBox=\"0 0 216 144\" style=\"width:227px;max-width:100%;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"6.0,136.0 40.0,136.0 40.0,102.0 6.0,102.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"6.0,102.0 40.0,102.0 40.0,68.0 6.0,68.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"6.0,68.0 40.0,68.0 40.0,34.0 6.0,34.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,136.0 74.0,136.0 74.0,102.0 40.0,102.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,102.0 74.0,102.0 74.0,68.0 40.0,68.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,68.0 74.0,68.0 74.0,34.0 40.0,34.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,136.0 108.0,136.0 108.0,102.0 74.0,102.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,102.0 108.0,102.0 108.0,68.0 74.0,68.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,68.0 108.0,68.0 108.0,34.0 74.0,34.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,136.0 142.0,136.0 142.0,102.0 108.0,102.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,102.0 142.0,102.0 142.0,68.0 108.0,68.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,68.0 142.0,68.0 142.0,34.0 108.0,34.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,136.0 176.0,136.0 176.0,102.0 142.0,102.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,102.0 176.0,102.0 176.0,68.0 142.0,68.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,68.0 176.0,68.0 176.0,34.0 142.0,34.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"6.0,34.0 40.0,34.0 57.0,21.0 23.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"23.0,21.0 57.0,21.0 74.0,8.0 40.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,34.0 74.0,34.0 91.0,21.0 57.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"57.0,21.0 91.0,21.0 108.0,8.0 74.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,34.0 108.0,34.0 125.0,21.0 91.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"91.0,21.0 125.0,21.0 142.0,8.0 108.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,34.0 142.0,34.0 159.0,21.0 125.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"125.0,21.0 159.0,21.0 176.0,8.0 142.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,34.0 176.0,34.0 193.0,21.0 159.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"159.0,21.0 193.0,21.0 210.0,8.0 176.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"176.0,136.0 193.0,123.0 193.0,89.0 176.0,102.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"176.0,102.0 193.0,89.0 193.0,55.0 176.0,68.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"176.0,68.0 193.0,55.0 193.0,21.0 176.0,34.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"193.0,123.0 210.0,110.0 210.0,76.0 193.0,89.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"193.0,89.0 210.0,76.0 210.0,42.0 193.0,55.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"193.0,55.0 210.0,42.0 210.0,8.0 193.0,21.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/></svg>",
     "answer": "30",
     "topic": "Volume with formulas"
    },
    {
     "type": "mc",
     "text": "What is the volume of a cube with edges of 4 cm?",
     "options": [
      "96 cm³",
      "12 cm³",
      "16 cm³",
      "64 cm³"
     ],
     "answer": 3,
     "topic": "Volume with formulas"
    },
    {
     "type": "input",
     "text": "What is the volume of this box, in cm³?<svg viewBox=\"0 0 340 141\" style=\"width:100%;max-width:270px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M88.5,76.6 L250.0,76.6\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M88.5,76.6 L40.0,113.4\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M88.5,76.6 L88.5,12.0\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><polygon points=\"40.0,113.4 201.5,113.4 201.5,48.8 40.0,48.8\" fill=\"#f59e0b\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,48.8 201.5,48.8 250.0,12.0 88.5,12.0\" fill=\"#9ed43c\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"201.5,113.4 250.0,76.6 250.0,12.0 201.5,48.8\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"120.8\" y=\"133.4\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">10 cm</text><text x=\"233.8\" y=\"109.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">6 cm</text><text x=\"258.0\" y=\"50.3\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">4 cm</text></svg>",
     "answer": "240",
     "topic": "Volume with formulas"
    },
    {
     "type": "input",
     "text": "The base of a prism is 35 cm² and its height is 8 cm. What is its volume, in cm³?",
     "answer": "280",
     "topic": "Volume with formulas"
    },
    {
     "type": "mc",
     "text": "The volume of a box is 480 cm³. It is 10 cm long and 8 cm wide. How high is it?",
     "options": [
      "48 cm",
      "5 cm",
      "6 cm",
      "60 cm"
     ],
     "answer": 2,
     "topic": "Volume with formulas"
    },
    {
     "type": "input",
     "text": "A trench is 12 m long, 50 cm wide and 1,2 m deep. How many m³ of soil must be dug out?",
     "answer": "7,2",
     "altAnswers": [
      "7,2 m³",
      "7.2 m³"
     ],
     "topic": "Volume with formulas"
    },
    {
     "type": "mc",
     "text": "How many cubes with edges of 2 cm fit into a box of 10 cm by 8 cm by 6 cm?",
     "options": [
      "480",
      "120",
      "60",
      "240"
     ],
     "answer": 2,
     "topic": "Volume with formulas"
    },
    {
     "type": "input",
     "text": "The volume of a cube is 1 000 cm³. What is its surface area, in cm²?",
     "answer": "600",
     "topic": "Volume with formulas"
    }
   ]
  },
  {
   "id": 1204,
   "chapter": 12,
   "name": "Cubic units and capacity",
   "fullName": "Converting cubic units; volume and capacity",
   "lesson": {
    "heading": "Converting cubic units; volume and capacity",
    "sub": "Chapter 12 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/water.webp\" srcset=\"/assets/stickers/water@2x.webp 2x\" alt=\"\"><p>How do you find the volume of a stone? It has no length, width or height to measure. Drop it into a tank of water: the water rises, and the stone <strong>displaces</strong> exactly its own volume.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Cube the factor</div><p>1 cm³ = 10 × 10 × 10 = <strong>1 000 mm³</strong><br>1 m³ = 100 × 100 × 100 = <strong>1 000 000 cm³</strong><br>To a smaller unit: multiply. To a bigger unit: divide.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Volume and capacity</div><p><svg viewBox=\"0 0 340 184\" style=\"width:100%;max-width:300px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M82.0,124.0 L250.0,124.0\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M82.0,124.0 L40.0,155.9\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M82.0,124.0 L82.0,12.0\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><polygon points=\"40.0,155.9 208.0,155.9 208.0,88.7 40.0,88.7\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,88.7 208.0,88.7 250.0,56.8 82.0,56.8\" fill=\"#38bdf8\" fill-opacity=\".65\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"208.0,155.9 250.0,124.0 250.0,56.8 208.0,88.7\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,155.9 208.0,155.9 208.0,43.9 40.0,43.9\" fill=\"none\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"208.0,155.9 250.0,124.0 250.0,12.0 208.0,43.9\" fill=\"none\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,43.9 208.0,43.9 250.0,12.0 82.0,12.0\" fill=\"none\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"124.0\" y=\"175.9\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">30 cm</text><text x=\"237.0\" y=\"154.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">20 cm</text><text x=\"258.0\" y=\"74.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">25 cm</text></svg><strong>Volume</strong> is the space that an object takes up. <strong>Capacity</strong> is the amount that fits inside.<br>1 cm³ holds <strong>1 ml</strong>. 1 000 cm³ holds 1 litre. 1 m³ holds <strong>1 kl</strong> (1 000 litres).<br>This tank: 30 × 20 × 25 = 15 000 cm³, so it holds 15 litres.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Convert</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>4,5 cm³ to mm³: 4,5 × 1 000 = 4 500 mm³</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>2 500 000 cm³ to m³: 2 500 000 ÷ 1 000 000 = 2,5 m³</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>750 cm³ of water is 750 ml.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ The volume of a stone</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A tank is 30 cm by 20 cm. A stone makes the water rise by 2 cm.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The stone moved a layer of 30 × 20 × 2 = 1 200 cm³ of water.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>So the volume of the stone is 1 200 cm³.</span></div></div><div class=\"g4-sim\" id=\"g7-s1204\"><h4>🎮 Stone in the Tank</h4><p class=\"how\">First find how much water is in the tank. Then drop in the stone and find its volume.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const l = rnd(4, 12) * 5, b = rnd(3, 8) * 5, h = rnd(4, 10) * 2, r = rnd(1, 4); return { k: l + '-' + b, l, b, h, r, w: [l * b * h * 100, l * b * h / 10, l * b * r * 100, l * b * r * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"cub\":{\"__fn\":\"(l, b, h, t, w, fill) => {\\n  const kx = b * 0.5, ky = b * 0.38, s = Math.min(210 / (l + kx), 150 / (h + ky)), P = (x, d, z) => (40 + (x + d * 0.5) * s).toFixed(1) + ',' + (12 + (b * 0.38 + h - z - d * 0.38) * s).toFixed(1), pg = (a, f, o) => '<polygon points=\\\"' + a.join(' ') + '\\\" fill=\\\"' + f + '\\\" fill-opacity=\\\"' + (o || '.45') + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\" stroke-linejoin=\\\"round\\\"/>', tx = (x, y, a, v) => '<text x=\\\"' + x.toFixed(1) + '\\\" y=\\\"' + y.toFixed(1) + '\\\" font-size=\\\"18\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + a + '\\\" fill=\\\"currentColor\\\">' + v + '</text>';\\n  const ln = (a, c) => '<path d=\\\"M' + a + ' L' + c + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1.5\\\" stroke-dasharray=\\\"5 4\\\" opacity=\\\".6\\\"/>'; let g = ln(P(0, b, 0), P(l, b, 0)) + ln(P(0, b, 0), P(0, 0, 0)) + ln(P(0, b, 0), P(0, b, h));\\n  if (fill) { const z = h * fill; g += pg([P(0, 0, 0), P(l, 0, 0), P(l, 0, z), P(0, 0, z)], '#38bdf8') + pg([P(0, 0, z), P(l, 0, z), P(l, b, z), P(0, b, z)], '#38bdf8', '.65') + pg([P(l, 0, 0), P(l, b, 0), P(l, b, z), P(l, 0, z)], '#38bdf8') + pg([P(0, 0, 0), P(l, 0, 0), P(l, 0, h), P(0, 0, h)], 'none') + pg([P(l, 0, 0), P(l, b, 0), P(l, b, h), P(l, 0, h)], 'none') + pg([P(0, 0, h), P(l, 0, h), P(l, b, h), P(0, b, h)], 'none'); }\\n  else g += pg([P(0, 0, 0), P(l, 0, 0), P(l, 0, h), P(0, 0, h)], '#f59e0b') + pg([P(0, 0, h), P(l, 0, h), P(l, b, h), P(0, b, h)], '#9ed43c') + pg([P(l, 0, 0), P(l, b, 0), P(l, b, h), P(l, 0, h)], '#38bdf8');\\n  const Y = 12 + (ky + h) * s; g += tx(40 + l * s / 2, Y + 20, 'middle', t[0]) + tx(48 + (l + kx / 2) * s, Y - ky * s / 2 + 14, 'start', t[1]) + tx(48 + (l + kx) * s, 12 + h * s / 2 + 6, 'start', t[2]);\\n  return '<svg viewBox=\\\"0 0 ' + (130 + (l + kx) * s).toFixed(0) + ' ' + (Y + 28).toFixed(0) + '\\\" style=\\\"width:100%;max-width:' + (w || 320) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\n}\"},\"d2\":{\"__fn\":\"h => { const s = String(Math.floor(h / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), r = h % 100; return r ? s + ',' + (r % 10 ? String(r).padStart(2, '0') : r / 10) : s; }\"},\"show\":{\"__fn\":\"(d, L) => L.cub(d.l, d.b, d.h + 8, [d.l + ' cm', d.b + ' cm', ''], 300, d.h / (d.h + 8)) + '<p>' + L.f(0, d.h) + '</p>' + L.inp(0, L.f(1), 'cm³', 110) + L.inp(1, L.f(1), L.f(2)) + '<p>' + L.f(3, d.r) + '</p>' + L.inp(2, L.f(4), 'cm³', 100) + L.inp(3, L.f(5), 'ml', 100)\"},\"err\":{\"__fn\":\"(i, d, L) => [L.f(6, d.l, d.b, d.h), L.f(7, L.d2(d.w[0])), L.f(6, d.l, d.b, d.r), L.f(8)][i]\"},\"ok\":{\"__fn\":\"(d, L) => L.f(9, L.d2(d.w[1]), L.d2(d.w[2]))\"},\"ask\":\"The water is also a rectangular prism.\",\"t\":[\"The water is {0} cm deep.\",\"Water in the tank\",\"litres\",\"A stone sinks to the bottom and the water rises by {0} cm.\",\"Volume of the stone\",\"Water that it displaces\",\"length × width × height = {0} × {1} × {2}\",\"1 000 cm³ is 1 litre: {0} ÷ 1 000.\",\"1 cm³ displaces 1 ml.\",\"Correct! The tank holds {0} litres of water, and the stone is {1} cm³.\"]}), document.getElementById('g7-s1204')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Length: × 10. Area: × 100. Volume: × 1 000. That is how you go from cm to mm, cm² to mm² and cm³ to mm³.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "How many ml of water fit into 1 cm³?",
     "answer": "1",
     "altAnswers": [
      "1 ml"
     ],
     "topic": "Cubic units and capacity"
    },
    {
     "type": "mc",
     "text": "How many cm³ are in 1 m³?",
     "options": [
      "10 000",
      "1 000 000",
      "100",
      "1 000"
     ],
     "answer": 1,
     "topic": "Cubic units and capacity"
    },
    {
     "type": "input",
     "text": "Change 3,2 cm³ to mm³.",
     "answer": "3 200",
     "altAnswers": [
      "3 200 mm³"
     ],
     "topic": "Cubic units and capacity"
    },
    {
     "type": "mc",
     "text": "A carton is 10 cm by 5 cm by 20 cm. How many litres of milk fit into it?",
     "options": [
      "1 litre",
      "10 litres",
      "100 litres",
      "0,1 litre"
     ],
     "answer": 0,
     "topic": "Cubic units and capacity"
    },
    {
     "type": "input",
     "text": "A stone makes the water in a tank of 40 cm by 25 cm rise by 3 cm. What is the volume of the stone, in cm³?",
     "answer": "3 000",
     "altAnswers": [
      "3 000 cm³"
     ],
     "topic": "Cubic units and capacity"
    },
    {
     "type": "input",
     "text": "A pool is 8 m by 4 m and the water is 1,5 m deep. How many kilolitres of water are in it?",
     "answer": "48",
     "altAnswers": [
      "48 kl"
     ],
     "topic": "Cubic units and capacity"
    },
    {
     "type": "mc",
     "text": "You pour 6 litres of water into a tank with a base of 30 cm by 20 cm. How deep is the water?",
     "options": [
      "12 cm",
      "1 cm",
      "6 cm",
      "10 cm"
     ],
     "answer": 3,
     "topic": "Cubic units and capacity"
    },
    {
     "type": "input",
     "text": "A tap drips 5 ml every minute. How many hours does it take to fill a cube-shaped tin with edges of 15 cm?",
     "answer": "11,25",
     "altAnswers": [
      "11,25 h",
      "11.25 h",
      "11 1/4"
     ],
     "topic": "Cubic units and capacity"
    }
   ]
  },
  {
   "id": 1205,
   "chapter": 12,
   "name": "Surface area and volume",
   "fullName": "How surface area and volume are related",
   "lesson": {
    "heading": "How surface area and volume are related",
    "sub": "Chapter 12 · Topic 5",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/chocolate.webp\" srcset=\"/assets/stickers/chocolate@2x.webp 2x\" alt=\"\"><p>A factory packs 24 cubes of chocolate in one box. It can make a long thin box or a short fat one. Both hold the same amount, but one needs much <strong>less cardboard</strong>. Which one?</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Same volume, different surface area</div><p>Both boxes hold 24 cubes.<svg viewBox=\"0 0 284 102\" style=\"width:298px;max-width:100%;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"6.0,94.0 40.0,94.0 40.0,60.0 6.0,60.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,94.0 74.0,94.0 74.0,60.0 40.0,60.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,94.0 108.0,94.0 108.0,60.0 74.0,60.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,94.0 142.0,94.0 142.0,60.0 108.0,60.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,94.0 176.0,94.0 176.0,60.0 142.0,60.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"176.0,94.0 210.0,94.0 210.0,60.0 176.0,60.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"6.0,60.0 40.0,60.0 57.0,47.0 23.0,47.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"23.0,47.0 57.0,47.0 74.0,34.0 40.0,34.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,34.0 74.0,34.0 91.0,21.0 57.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"57.0,21.0 91.0,21.0 108.0,8.0 74.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,60.0 74.0,60.0 91.0,47.0 57.0,47.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"57.0,47.0 91.0,47.0 108.0,34.0 74.0,34.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,34.0 108.0,34.0 125.0,21.0 91.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"91.0,21.0 125.0,21.0 142.0,8.0 108.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,60.0 108.0,60.0 125.0,47.0 91.0,47.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"91.0,47.0 125.0,47.0 142.0,34.0 108.0,34.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,34.0 142.0,34.0 159.0,21.0 125.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"125.0,21.0 159.0,21.0 176.0,8.0 142.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,60.0 142.0,60.0 159.0,47.0 125.0,47.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"125.0,47.0 159.0,47.0 176.0,34.0 142.0,34.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,34.0 176.0,34.0 193.0,21.0 159.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"159.0,21.0 193.0,21.0 210.0,8.0 176.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,60.0 176.0,60.0 193.0,47.0 159.0,47.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"159.0,47.0 193.0,47.0 210.0,34.0 176.0,34.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"176.0,34.0 210.0,34.0 227.0,21.0 193.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"193.0,21.0 227.0,21.0 244.0,8.0 210.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"176.0,60.0 210.0,60.0 227.0,47.0 193.0,47.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"193.0,47.0 227.0,47.0 244.0,34.0 210.0,34.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"210.0,34.0 244.0,34.0 261.0,21.0 227.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"227.0,21.0 261.0,21.0 278.0,8.0 244.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"210.0,94.0 227.0,81.0 227.0,47.0 210.0,60.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"227.0,81.0 244.0,68.0 244.0,34.0 227.0,47.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"244.0,68.0 261.0,55.0 261.0,21.0 244.0,34.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"261.0,55.0 278.0,42.0 278.0,8.0 261.0,21.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/></svg>6 by 4 by 1: V = 24 and surface area = 2 × (24 + 6 + 4) = 68<svg viewBox=\"0 0 199 123\" style=\"width:209px;max-width:100%;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"6.0,115.0 40.0,115.0 40.0,81.0 6.0,81.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"6.0,81.0 40.0,81.0 40.0,47.0 6.0,47.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,115.0 74.0,115.0 74.0,81.0 40.0,81.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,81.0 74.0,81.0 74.0,47.0 40.0,47.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,115.0 108.0,115.0 108.0,81.0 74.0,81.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,81.0 108.0,81.0 108.0,47.0 74.0,47.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,115.0 142.0,115.0 142.0,81.0 108.0,81.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,81.0 142.0,81.0 142.0,47.0 108.0,47.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"6.0,47.0 40.0,47.0 57.0,34.0 23.0,34.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"23.0,34.0 57.0,34.0 74.0,21.0 40.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,21.0 74.0,21.0 91.0,8.0 57.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,47.0 74.0,47.0 91.0,34.0 57.0,34.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"57.0,34.0 91.0,34.0 108.0,21.0 74.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,21.0 108.0,21.0 125.0,8.0 91.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,47.0 108.0,47.0 125.0,34.0 91.0,34.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"91.0,34.0 125.0,34.0 142.0,21.0 108.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,21.0 142.0,21.0 159.0,8.0 125.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,47.0 142.0,47.0 159.0,34.0 125.0,34.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"125.0,34.0 159.0,34.0 176.0,21.0 142.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,21.0 176.0,21.0 193.0,8.0 159.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,115.0 159.0,102.0 159.0,68.0 142.0,81.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,81.0 159.0,68.0 159.0,34.0 142.0,47.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"159.0,102.0 176.0,89.0 176.0,55.0 159.0,68.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"159.0,68.0 176.0,55.0 176.0,21.0 159.0,34.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"176.0,89.0 193.0,76.0 193.0,42.0 176.0,55.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"176.0,55.0 193.0,42.0 193.0,8.0 176.0,21.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/></svg>4 by 3 by 2: V = 24 and surface area = 2 × (12 + 8 + 6) = 52<br>The closer a box is to a <strong>cube</strong>, the smaller its surface area.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Double the edges</div><p>Cube of 2 cm: surface area 6 × 4 = 24 cm², volume 2 × 2 × 2 = 8 cm³<br>Cube of 4 cm: surface area 6 × 16 = 96 cm², volume 4 × 4 × 4 = 64 cm³<br>The surface area became <strong>4</strong> times as big, but the volume became <strong>8</strong> times as big.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Which one do you need?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Paint for a box: surface area</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Water in a tank: volume (capacity)</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Cardboard for a carton: surface area</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Sand for a sandpit: volume</span></div></div><div class=\"g4-sim\" id=\"g7-s1205\"><h4>🎮 Less Cardboard</h4><p class=\"how\">Build a box with the right number of cubes. Find the box with the smallest surface area.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4, st = q(root, 'st'), out = q(root, 'out'); let N, v, best, last = 0;\n  const sa = a => 2 * (a[0] * a[1] + a[0] * a[2] + a[1] * a[2]);\n  function draw() { const V = v[0] * v[1] * v[2]; q(root, 'fig').innerHTML = L.box(v[0], v[1], v[2], Math.min(380, 12 + v[0] * 34 + v[1] * 17)); v.forEach((x, i) => { q(root, 'v' + i).textContent = x; }); q(root, 'live').innerHTML = L.f(0, V, N) + (V === N ? ' ✓' : '') + '<br>' + L.f(1, sa(v)); }\n  function fresh() {\n    do N = [8, 12, 16, 18, 20, 24, 27, 30, 36][rnd(0, 8)]; while (N === last); last = N; best = 1e9; for (let a = 1; a <= N; a++) for (let b = 1; b <= N; b++) if (N % (a * b) === 0) best = Math.min(best, sa([a, b, N / a / b])); v = [N > 12 ? 6 : 4, 1, 1];\n    st.innerHTML = '<p>' + L.f(2, N) + '</p><div data-k=\"fig\" style=\"min-height:170px;display:flex;align-items:center\"></div>' + [3, 4, 5].map((t, i) => '<div class=\"g4-row\" style=\"font-size:18px\"><span style=\"min-width:90px\">' + L.f(t) + '</span><button class=\"g4-btn\" data-x=\"' + i + '\" data-s=\"-1\" aria-label=\"' + L.f(t) + ' −1\">−</button><strong data-k=\"v' + i + '\" style=\"min-width:34px;text-align:center\"></strong><button class=\"g4-btn\" data-x=\"' + i + '\" data-s=\"1\" aria-label=\"' + L.f(t) + ' +1\">+</button></div>').join('') + '<p data-k=\"live\" style=\"font-weight:700\"></p>';\n    draw(); out.className = 'g4-out'; out.innerHTML = L.f(6);\n  }\n  function check() { const V = v[0] * v[1] * v[2], a = sa(v), g = V === N && a === best; out.className = 'g4-out ' + (g ? 'good' : 'bad'); out.innerHTML = V !== N ? L.f(7, V, N) : g ? L.f(8, a, 4 * N + 2) : L.f(9, a); }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.x) { const i = +t.dataset.x; v[i] = Math.max(1, Math.min(9, v[i] + +t.dataset.s)); draw(); } else if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); }); fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"box\":{\"__fn\":\"function (l, b, h, w) {\\n  const u = 34, kx = 17, ky = 13, P = (x, d, z) => (6 + x * u + d * kx).toFixed(1) + ',' + (8 + b * ky + (h - z) * u - d * ky).toFixed(1), pg = (a, f) => '<polygon points=\\\"' + a.join(' ') + '\\\" fill=\\\"' + f + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1.6\\\" stroke-linejoin=\\\"round\\\"/>'; let g = '';\\n  for (let x = 0; x < l; x++) for (let z = 0; z < h; z++) g += pg([P(x, 0, z), P(x + 1, 0, z), P(x + 1, 0, z + 1), P(x, 0, z + 1)], '#f59e0b');\\n  for (let x = 0; x < l; x++) for (let d = 0; d < b; d++) g += pg([P(x, d, h), P(x + 1, d, h), P(x + 1, d + 1, h), P(x, d + 1, h)], '#a3d94a');\\n  for (let d = 0; d < b; d++) for (let z = 0; z < h; z++) g += pg([P(l, d, z), P(l, d + 1, z), P(l, d + 1, z + 1), P(l, d, z + 1)], '#0ea5e9');\\n  const W = 12 + l * u + b * kx, H = 16 + b * ky + h * u;\\n  return '<svg viewBox=\\\"0 0 ' + W + ' ' + H + '\\\" style=\\\"width:' + (w || Math.round(W * 1.05)) + 'px;max-width:100%;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\n}\"},\"t\":[\"Volume: {0} of the {1} cubes\",\"Surface area: {0} squares\",\"Pack {0} cubes in a box with as little cardboard as possible.\",\"Length\",\"Width\",\"Height\",\"Change the length, the width and the height.\",\"Your box holds {0} cubes, but it must hold {1}.\",\"Correct! Surface area {0} is the smallest. One long row would need {1}.\",\"The volume is right, but there is a box that needs less than {0}. Make the three lengths more equal.\"]}), document.getElementById('g7-s1205')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Surface area is for covering and uses square units. Volume is for filling and uses cubic units.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Which one needs the volume?",
     "options": [
      "Wrapping a present",
      "Tiling a wall",
      "Painting a gate",
      "Filling a pool with water"
     ],
     "answer": 3,
     "topic": "Surface area and volume"
    },
    {
     "type": "input",
     "text": "What is the volume of a box of 6 cm by 3 cm by 2 cm, in cm³?",
     "answer": "36",
     "topic": "Surface area and volume"
    },
    {
     "type": "input",
     "text": "What is the surface area of a box of 6 cm by 3 cm by 2 cm, in cm²?",
     "answer": "72",
     "topic": "Surface area and volume"
    },
    {
     "type": "mc",
     "text": "Which box with a volume of 64 cm³ has the smallest surface area?",
     "options": [
      "16 cm by 4 cm by 1 cm",
      "8 cm by 4 cm by 2 cm",
      "4 cm by 4 cm by 4 cm",
      "64 cm by 1 cm by 1 cm"
     ],
     "answer": 2,
     "topic": "Surface area and volume"
    },
    {
     "type": "input",
     "text": "Every edge of a cube becomes 3 times as long. How many times bigger is the volume?",
     "answer": "27",
     "topic": "Surface area and volume"
    },
    {
     "type": "mc",
     "text": "The length of a box is doubled. The width and the height stay the same. What happens to the volume?",
     "options": [
      "It stays the same.",
      "It doubles.",
      "It becomes 4 times as big.",
      "It becomes 8 times as big."
     ],
     "answer": 1,
     "topic": "Surface area and volume"
    },
    {
     "type": "input",
     "text": "A wooden cube with edges of 6 cm is cut into cubes with edges of 2 cm. How many small cubes are there?",
     "answer": "27",
     "topic": "Surface area and volume"
    },
    {
     "type": "mc",
     "text": "A big cube (edges of 6 cm) is cut into 27 small cubes (edges of 2 cm). How many times bigger is the total surface area now?",
     "options": [
      "3",
      "9",
      "1",
      "27"
     ],
     "answer": 0,
     "topic": "Surface area and volume"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 12,
  "chapterName": "Surface Area and Volume",
  "topics": [
   {
    "name": "Surface area of a cube",
    "questions": [
     {
      "num": "1",
      "text": "Find the surface area of a cube with edges of:",
      "parts": [
       {
        "label": "a)",
        "text": "8 cm",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "2,5 m",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> m",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Draw two different nets of a cube with edges of 2 cm. What is the area of each net?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 4
       }
      ]
     },
     {
      "num": "3",
      "text": "Gift paper costs R12 per m². You wrap 50 cube-shaped boxes with edges of 20 cm. Nothing overlaps.",
      "parts": [
       {
        "label": "a)",
        "text": "How much paper do you need in m²?",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "What does the paper cost?",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Surface area of prisms",
    "questions": [
     {
      "num": "4",
      "text": "Find the surface area of each rectangular prism.",
      "parts": [
       {
        "label": "a)",
        "text": "l = 12 cm, b = 5 cm, h = 4 cm",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "l = 2 m, b = 1,5 m, h = 1 m",
        "marks": 3
       }
      ]
     },
     {
      "num": "5",
      "text": "A fish tank of glass is 60 cm long, 30 cm wide and 40 cm high. It has no lid.",
      "parts": [
       {
        "label": "a)",
        "text": "Draw a net of the tank and write the lengths on it.",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "How much glass is needed, in m²?",
        "marks": 4
       }
      ]
     }
    ]
   },
   {
    "name": "Volume with formulas",
    "questions": [
     {
      "num": "6",
      "text": "Complete.",
      "parts": [
       {
        "label": "a)",
        "text": "l = 9 cm, b = 5 cm, h = 3 cm, V = …",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "l = 2,5 m, b = 2 m, h = 1,2 m, V = …",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "V = 343 cm³, cube, l = …",
        "marks": 2
       }
      ]
     },
     {
      "num": "7",
      "text": "A truck carries sand. The load space is 5 m long, 2 m wide and 1,5 m high.",
      "parts": [
       {
        "label": "a)",
        "text": "How many m³ of sand fit in it?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "A builder needs 80 m³ of sand. How many trips is that?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Cubic units and capacity",
    "questions": [
     {
      "num": "8",
      "text": "Convert.",
      "parts": [
       {
        "label": "a)",
        "text": "0,6 m³ = … cm³",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "8 500 mm³ = … cm³",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "2,4 litres = … cm³",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "5 m³ = … litres",
        "marks": 1
       }
      ]
     },
     {
      "num": "9",
      "text": "A rainwater tank is 1,2 m long, 80 cm wide and 1,5 m high.",
      "parts": [
       {
        "label": "a)",
        "text": "What is its capacity in litres?",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "It is three quarters full. How many buckets of 12 litres can you take out?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Surface area and volume",
    "questions": [
     {
      "num": "10",
      "text": "Copy and complete for boxes that hold 36 cubes of 1 cm³.",
      "parts": [
       {
        "label": "a)",
        "text": "36 by 1 by 1: surface area = …",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "9 by 2 by 2: surface area = …",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "4 by 3 by 3: surface area = …",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "Which box is the cheapest to make? Why?",
        "marks": 2
       }
      ]
     },
     {
      "num": "11",
      "text": "A cube has edges of 5 cm.",
      "parts": [
       {
        "label": "a)",
        "text": "Find its surface area and its volume.",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "Find both for a cube with edges of 10 cm. Compare.",
        "marks": 4
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 12,
  "chapterName": "Chapter 12 — Surface Area and Volume",
  "topics": [
   {
    "name": "Surface area of a cube",
    "answers": [
     {
      "num": "Q1a",
      "ans": "384 cm²",
      "note": "6 × 64 = 384"
     },
     {
      "num": "Q1b",
      "ans": "37,5 m²",
      "note": "6 × 6,25 = 37,5"
     },
     {
      "num": "Q1c",
      "ans": "<span style=\"white-space:nowrap;font-weight:800\">1<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span></span> m²",
      "note": "6 × <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>4</span></span> = <span style=\"white-space:nowrap;font-weight:800\">1<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span></span>"
     },
     {
      "num": "Q2",
      "ans": "24 cm²",
      "note": "6 × 4 = 24"
     },
     {
      "num": "Q3a",
      "ans": "12 m²",
      "note": "6 × 0,2 × 0,2 = 0,24; 50 × 0,24 = 12"
     },
     {
      "num": "Q3b",
      "ans": "R144",
      "note": "12 × 12 = 144"
     }
    ]
   },
   {
    "name": "Surface area of prisms",
    "answers": [
     {
      "num": "Q4a",
      "ans": "256 cm²",
      "note": "2 × (60 + 48 + 20) = 256"
     },
     {
      "num": "Q4b",
      "ans": "13 m²",
      "note": "2 × (3 + 2 + 1,5) = 13"
     },
     {
      "num": "Q5a",
      "ans": "One bottom of 60 by 30, two faces of 60 by 40 and two of 30 by 40",
      "note": ""
     },
     {
      "num": "Q5b",
      "ans": "0,9 m²",
      "note": "1 800 + 4 800 + 2 400 = 9 000; 9 000 ÷ 10 000 = 0,9"
     }
    ]
   },
   {
    "name": "Volume with formulas",
    "answers": [
     {
      "num": "Q6a",
      "ans": "135 cm³",
      "note": "9 × 5 × 3 = 135"
     },
     {
      "num": "Q6b",
      "ans": "6 m³",
      "note": "2,5 × 2 × 1,2 = 6"
     },
     {
      "num": "Q6c",
      "ans": "7 cm",
      "note": "7 × 7 × 7 = 343"
     },
     {
      "num": "Q7a",
      "ans": "15 m³",
      "note": "5 × 2 × 1,5 = 15"
     },
     {
      "num": "Q7b",
      "ans": "6",
      "note": "5 × 15 = 75; 6 × 15 = 90"
     }
    ]
   },
   {
    "name": "Cubic units and capacity",
    "answers": [
     {
      "num": "Q8a",
      "ans": "600 000",
      "note": ""
     },
     {
      "num": "Q8b",
      "ans": "8,5",
      "note": ""
     },
     {
      "num": "Q8c",
      "ans": "2 400",
      "note": ""
     },
     {
      "num": "Q8d",
      "ans": "5 000",
      "note": ""
     },
     {
      "num": "Q9a",
      "ans": "1 440 litres",
      "note": "1,2 × 0,8 × 1,5 = 1,44; 1,44 × 1 000 = 1 440"
     },
     {
      "num": "Q9b",
      "ans": "90",
      "note": "1 440 ÷ 4 × 3 = 1 080; 1 080 ÷ 12 = 90"
     }
    ]
   },
   {
    "name": "Surface area and volume",
    "answers": [
     {
      "num": "Q10a",
      "ans": "146 cm²",
      "note": "2 × (36 + 36 + 1) = 146"
     },
     {
      "num": "Q10b",
      "ans": "80 cm²",
      "note": "2 × (18 + 18 + 4) = 80"
     },
     {
      "num": "Q10c",
      "ans": "66 cm²",
      "note": "2 × (12 + 12 + 9) = 66"
     },
     {
      "num": "Q10d",
      "ans": "4 by 3 by 3",
      "note": "It has the smallest surface area, so it needs the least cardboard."
     },
     {
      "num": "Q11a",
      "ans": "150 cm²; 125 cm³",
      "note": "6 × 25 = 150; 5 × 5 × 5 = 125"
     },
     {
      "num": "Q11b",
      "ans": "600 cm²; 1 000 cm³",
      "note": "600 ÷ 150 = 4; 1 000 ÷ 125 = 8"
     }
    ]
   }
  ]
 }
});
