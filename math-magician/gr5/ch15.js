// Math Magician — Grade 5, Chapter 15 (Perimeter, Area and Volume)
// Generated from one bilingual source (scripts/math-gr5/gen_ch15.js); edit both languages there.
MathMagician.registerChapter(15, {
 "topics": [
  {
   "id": 1501,
   "chapter": 15,
   "name": "Perimeter",
   "fullName": "Perimeter: the distance around a shape",
   "lesson": {
    "heading": "Perimeter: the distance around a shape",
    "sub": "Chapter 15 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/kraal.webp\" srcset=\"/assets/stickers/kraal@2x.webp 2x\" alt=\"\"><p>The <strong>perimeter</strong> of a shape is the total distance around its edge. To find it, measure every side and add the lengths, in mm, cm or m.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Adding the sides</div><p>A rectangle 9 cm by 4 cm: 9 + 4 + 9 + 4 = <strong>26 cm</strong>.<br>Write all the sides in the same unit first: 1 m 20 cm + 80 cm + 1 m 20 cm + 80 cm = 120 + 80 + 120 + 80 = <strong>400 cm</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ On grid paper</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 120 120\" style=\"width:110px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"4\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"4\" y=\"60\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"60\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"60\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>Count the sides of the squares around the edge of the shape: <strong>12 units</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Only count along grid lines. A slanting line across a square is <strong>longer</strong> than 1 unit.</span></div></div><div class=\"g4-sim\" id=\"g5-s1501\"><h4>🎮 Rectangle Maker</h4><p class=\"how\">Each grid space is 1 m.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:20px\"></div><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 380 240\" role=\"img\" aria-label=\"rectangle on a grid\"></svg></div><p data-k=\"info\" style=\"text-align:center;font-size:17px;margin:4px 0\"></p><div class=\"g4-row\" style=\"align-items:center\"><span style=\"white-space:nowrap\">length <button class=\"g4-btn ghost\" data-l=\"-1\" style=\"min-width:48px\">−</button><button class=\"g4-btn ghost\" data-l=\"1\" style=\"min-width:48px\">+</button></span> <span style=\"white-space:nowrap\">width <button class=\"g4-btn ghost\" data-w=\"-1\" style=\"min-width:48px\">−</button><button class=\"g4-btn ghost\" data-w=\"1\" style=\"min-width:48px\">+</button></span></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"add\">Keep it</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><ul data-k=\"found\" style=\"font-size:17px;margin:4px 0 4px 18px\"></ul><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4;\n  const svg = q(root, 'svg'), info = q(root, 'info'), found = q(root, 'found'), task = q(root, 'task'), out = q(root, 'out');\n  let P = 20, l = 1, w = 1, list = [];\n  function draw() {\n    const s = Math.min(26, 360 / Math.max(l, 1), 220 / Math.max(w, 1)); let g = '';\n    for (let x = 0; x <= 13; x++) for (let y = 0; y <= 8; y++) g += '<circle cx=\"' + (20 + x * 26) + '\" cy=\"' + (20 + y * 26) + '\" r=\"1.6\" fill=\"rgba(226,232,240,0.62)\"/>';\n    g += '<rect x=\"20\" y=\"20\" width=\"' + l * 26 + '\" height=\"' + w * 26 + '\" fill=\"rgba(158,212,60,.25)\" stroke=\"#fbbf24\" stroke-width=\"4\"/>';\n    g += '<text x=\"' + (20 + l * 13) + '\" y=\"14\" font-size=\"16\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#fff\">' + l + ' m</text><text x=\"' + (26 + l * 26) + '\" y=\"' + (25 + w * 13) + '\" font-size=\"16\" font-weight=\"800\" fill=\"#fff\">' + w + ' m</text>';\n    svg.innerHTML = g; void s;\n    info.innerHTML = L.info(l, w, 2 * (l + w), l * w);\n    found.innerHTML = list.length ? list.map(([a, b]) => '<li>' + L.item(a, b, a * b) + '</li>').join('') : '';\n  }\n  function fresh() { P = [12, 14, 16, 18, 20, 22, 24][rnd(0, 6)]; l = 1; w = 1; list = []; task.textContent = L.task(P); draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.l) { l = Math.max(1, Math.min(13, l + +b.dataset.l)); draw(); return; }\n    if (b.dataset.w) { w = Math.max(1, Math.min(8, w + +b.dataset.w)); draw(); return; }\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.k !== 'add') return;\n    const per = 2 * (l + w);\n    if (per !== P) { out.className = 'g4-out bad'; out.innerHTML = L.notP(per, P); return; }\n    if (list.some(([a, c]) => (a === l && c === w) || (a === w && c === l))) { out.className = 'g4-out'; out.innerHTML = L.dup; return; }\n    list.push([l, w]); draw();\n    const need = 3; // every perimeter offered has at least 3 rectangles\n    out.className = 'g4-out ' + (list.length >= need ? 'good' : '');\n    out.innerHTML = list.length >= need ? L.good(list.length) : L.more(list.length, need);\n  });\n  fresh();\n})(__rev({\"task\":{\"__fn\":\"P => 'Find 3 different rectangles with a perimeter of ' + P + ' m.'\"},\"info\":{\"__fn\":\"(l, w, p, a) => 'Perimeter: ' + l + ' + ' + w + ' + ' + l + ' + ' + w + ' = <strong>' + p + ' m</strong> · Area: <strong>' + a + ' squares</strong>'\"},\"item\":{\"__fn\":\"(a, b, ar) => a + ' m by ' + b + ' m (area ' + ar + ' squares)'\"},\"ask\":\"Change the length and width, then tap \\\"Keep it\\\" when the perimeter is right.\",\"notP\":{\"__fn\":\"(p, P) => 'This perimeter is ' + p + ' m, not ' + P + ' m. Change the sides.'\"},\"dup\":\"You already have this rectangle (turned around it is the same).\",\"more\":{\"__fn\":\"(n, k) => 'Good! ' + n + ' found; find ' + (k - n) + ' more.'\"},\"good\":{\"__fn\":\"n => 'Well done! ' + n + ' rectangles with the same perimeter, but look: their areas are different.'\"}}), document.getElementById('g5-s1501')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Shapes with the same perimeter can have different areas: a 5 × 1 rectangle and a 3 × 3 square both have a perimeter of 12.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "A rectangle is 12 cm long and 5 cm wide. What is its perimeter, in cm?",
     "answer": "34",
     "topic": "Perimeter"
    },
    {
     "type": "input",
     "text": "A triangle has sides of 7 cm, 8 cm and 10 cm. What is its perimeter, in cm?",
     "answer": "25",
     "topic": "Perimeter"
    },
    {
     "type": "input",
     "text": "A square park has sides of 120 m. How far is it all the way around, in m?",
     "answer": "480",
     "topic": "Perimeter"
    },
    {
     "type": "input",
     "text": "What is the perimeter of this shape, in units? (Count the sides of the squares.)<svg viewBox=\"0 0 148 92\" style=\"width:150px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"88\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"4\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"88\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>",
     "answer": "14",
     "topic": "Perimeter"
    },
    {
     "type": "mc",
     "text": "Which rectangle has a perimeter of 20 cm?",
     "options": [
      "7 cm by 3 cm",
      "10 cm by 2 cm",
      "6 cm by 5 cm",
      "4 cm by 4 cm"
     ],
     "answer": 0,
     "topic": "Perimeter"
    },
    {
     "type": "input",
     "text": "A shape has sides of 1 m 35 cm, 90 cm, 1 m 35 cm and 90 cm. What is its perimeter, in cm?",
     "answer": "450",
     "topic": "Perimeter"
    },
    {
     "type": "mc",
     "text": "Why may you not count a slanting line across a grid square as 1 unit?",
     "options": [
      "It is shorter than the side of a square.",
      "It is exactly the same as a side.",
      "It is curved.",
      "It is longer than the side of a square."
     ],
     "answer": 3,
     "topic": "Perimeter"
    },
    {
     "type": "input",
     "text": "A garden is 12 m long and 8 m wide. Fencing costs R25 per metre. How many rand does it cost to fence the whole garden?",
     "answer": "1 000",
     "topic": "Perimeter"
    }
   ]
  },
  {
   "id": 1502,
   "chapter": 15,
   "name": "Area",
   "fullName": "Area: counting squares",
   "lesson": {
    "heading": "Area: counting squares",
    "sub": "Chapter 15 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/window.webp\" srcset=\"/assets/stickers/window@2x.webp 2x\" alt=\"\"><p>The <strong>area</strong> of a shape is the amount of flat surface it covers. In Grade 5 we measure area by <strong>counting the squares</strong> a shape covers on squared paper.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Whole and half squares</div><p><svg viewBox=\"0 0 148 120\" style=\"width:150px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"4\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"60\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polygon points=\"88,4 116,4 88,32\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polygon points=\"88,32 116,32 88,60\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>7 whole squares and 2 half squares. Two halves make one whole, so the area is 7 + 1 = <strong>8 squares</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Counting quickly</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A rectangle 6 squares long and 4 squares wide has 4 rows of 6: <strong>24 squares</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>For a shape with curved sides, count the whole squares, then count the parts that are about half a square or more as one each. Leave out tiny bits. This gives an <strong>estimate</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s1502\"><h4>🎮 Count the Squares</h4><p class=\"how\">Each blue triangle is exactly half a square.</p><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 380 260\" role=\"img\" aria-label=\"shape on squared paper\"></svg></div><div class=\"g4-row\" style=\"font-size:20px;align-items:center\"><input class=\"g4-input\" data-k=\"ans\" aria-label=\"area\" style=\"width:90px\"> squares</div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4;\n  const svg = q(root, 'svg'), out = q(root, 'out'), inp = q(root, 'ans');\n  let cells = [], halves = [];\n  function draw(show) {\n    const s = 40; let g = '';\n    for (let x = 0; x < 9; x++) for (let y = 0; y < 6; y++) g += '<rect x=\"' + (10 + x * s) + '\" y=\"' + (10 + y * s) + '\" width=\"' + s + '\" height=\"' + s + '\" fill=\"none\" stroke=\"rgba(226,232,240,.3)\"/>';\n    cells.forEach(([x, y], i) => { g += '<rect x=\"' + (10 + x * s) + '\" y=\"' + (10 + y * s) + '\" width=\"' + s + '\" height=\"' + s + '\" fill=\"rgba(245,158,11,.6)\" stroke=\"#fde68a\" stroke-width=\"1.5\"/>' + (show ? '<text x=\"' + (10 + x * s + s / 2) + '\" y=\"' + (10 + y * s + s / 2 + 6) + '\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#fff\">' + (i + 1) + '</text>' : ''); });\n    halves.forEach(([x, y, c]) => { const X = 10 + x * s, Y = 10 + y * s, P = [[X, Y], [X + s, Y], [X + s, Y + s], [X, Y + s]], t = [P[c], P[(c + 1) % 4], P[(c + 3) % 4]]; g += '<polygon points=\"' + t.map(p => p.join(',')).join(' ') + '\" fill=\"rgba(56,189,248,.65)\" stroke=\"#bae6fd\" stroke-width=\"1.5\"/>'; });\n    svg.innerHTML = g;\n  }\n  function fresh() {\n    const n = rnd(6, 12), has = (x, y) => cells.some(c => c[0] === x && c[1] === y);\n    cells = [[rnd(2, 5), rnd(1, 3)]];\n    while (cells.length < n) { const c = cells[rnd(0, cells.length - 1)], d = [[1, 0], [-1, 0], [0, 1], [0, -1]][rnd(0, 3)], x = c[0] + d[0], y = c[1] + d[1]; if (x >= 0 && y >= 0 && x < 9 && y < 6 && !has(x, y)) cells.push([x, y]); }\n    halves = []; const want = rnd(1, 4);\n    for (let t = 0; t < 60 && halves.length < want; t++) {\n      const c = cells[rnd(0, cells.length - 1)], d = [[1, 0], [-1, 0], [0, 1], [0, -1]][rnd(0, 3)], x = c[0] + d[0], y = c[1] + d[1];\n      if (x < 0 || y < 0 || x >= 9 || y >= 6 || has(x, y) || halves.some(h => h[0] === x && h[1] === y)) continue;\n      // the triangle's right-angle corner touches the full square it is next to\n      const corner = d[0] === 1 ? [0, 3][rnd(0, 1)] : d[0] === -1 ? [1, 2][rnd(0, 1)] : d[1] === 1 ? [0, 1][rnd(0, 1)] : [2, 3][rnd(0, 1)];\n      halves.push([x, y, corner]);\n    }\n    inp.value = ''; draw(false); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const v = inp.value.replace(/\\s+/g, ' ').trim().replace('½', ' 1/2').replace(/\\s+/g, ' '), m = v.match(/^(\\d+)(?: 1\\/2)?$/);\n    if (!m) { out.className = 'g4-out bad'; out.innerHTML = L.form; return; }\n    const got = +m[1] * 2 + (/1\\/2/.test(v) ? 1 : 0), want = cells.length * 2 + halves.length;\n    draw(true); out.className = 'g4-out ' + (got === want ? 'good' : 'bad');\n    out.innerHTML = got === want ? L.good(cells.length, halves.length) : L.bad(cells.length, halves.length);\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });\n  fresh();\n})(__rev({\"ask\":\"Count the whole squares (orange) and the half squares (blue). Type the area, like 9 or 9 1/2.\",\"form\":\"Type a whole number, or a whole number and 1/2, like 9 1/2.\",\"good\":{\"__fn\":\"(f, h) => 'Correct! ' + f + ' whole squares' + (h ? ' and ' + h + ' half square' + (h === 1 ? '' : 's') + ' (two halves make one whole)' : '') + '.'\"},\"bad\":{\"__fn\":\"(f, h) => 'Not quite. There are ' + f + ' whole squares (numbered) and ' + h + ' half square' + (h === 1 ? '' : 's') + '. Two halves make one whole.'\"}}), document.getElementById('g5-s1502')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Tick each square as you count it, so you do not count any square twice.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "What is the area of this shape, in squares?<svg viewBox=\"0 0 120 92\" style=\"width:120px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"4\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>",
     "answer": "6",
     "topic": "Area"
    },
    {
     "type": "input",
     "text": "What is the area of this shape, in squares?<svg viewBox=\"0 0 148 148\" style=\"width:150px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"116\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"116\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"116\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"116\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"116\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"4\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"4\" y=\"60\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"60\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"60\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"88\" y=\"60\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polygon points=\"88,4 116,4 88,32\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polygon points=\"88,32 116,32 88,60\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polygon points=\"4,88 32,88 4,116\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polygon points=\"32,88 60,88 32,116\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>",
     "answer": "12",
     "topic": "Area"
    },
    {
     "type": "mc",
     "text": "Two half squares make …",
     "options": [
      "a quarter of a square",
      "four squares",
      "one whole square",
      "two whole squares"
     ],
     "answer": 2,
     "topic": "Area"
    },
    {
     "type": "input",
     "text": "A rectangle on squared paper is 7 squares long and 5 squares wide. What is its area, in squares?",
     "answer": "35",
     "topic": "Area"
    },
    {
     "type": "input",
     "text": "What is the area of this shape, in squares? (Type it like 4 1/2.)<svg viewBox=\"0 0 120 120\" style=\"width:120px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"60\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polygon points=\"60,32 88,32 60,60\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>",
     "answer": "5 1/2",
     "altAnswers": [
      "5,5",
      "5.5",
      "11/2"
     ],
     "topic": "Area"
    },
    {
     "type": "mc",
     "text": "Two shapes each have a perimeter of 12 units. Do they have the same area?",
     "options": [
      "Only if they are both triangles.",
      "Not always: a 5 × 1 rectangle has area 5 and a 3 × 3 square has area 9.",
      "Yes, always.",
      "No, never."
     ],
     "answer": 1,
     "topic": "Area"
    },
    {
     "type": "mc",
     "text": "How can you find the area of a leaf on squared paper?",
     "options": [
      "Weigh the leaf.",
      "Count the whole squares, and the parts that are about half a square or more.",
      "Measure around it with a ruler.",
      "Count only the squares on the edge."
     ],
     "answer": 1,
     "topic": "Area"
    },
    {
     "type": "input",
     "text": "A floor is covered with 9 rows of 12 tiles. 15 tiles are broken. How many tiles are not broken?",
     "answer": "93",
     "topic": "Area"
    }
   ]
  },
  {
   "id": 1503,
   "chapter": 15,
   "name": "Volume",
   "fullName": "Volume: counting cubes",
   "lesson": {
    "heading": "Volume: counting cubes",
    "sub": "Chapter 15 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/oil-drum.webp\" srcset=\"/assets/stickers/oil-drum@2x.webp 2x\" alt=\"\"><p>The <strong>volume</strong> of an object is the amount of space it takes up. In Grade 5 we measure volume by counting how many <strong>cubes</strong> (or boxes) fill it or build it.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Layers of cubes</div><p><svg viewBox=\"20 0 170 170\" style=\"width:180px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><polygon points=\"85.0,135.0 100.0,120.0 100.0,90.0 85.0,105.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,105.0 85.0,105.0 100.0,90.0 70.0,90.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,135.0 85.0,135.0 85.0,105.0 55.0,105.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,105.0 100.0,90.0 100.0,60.0 85.0,75.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,75.0 85.0,75.0 100.0,60.0 70.0,60.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,105.0 85.0,105.0 85.0,75.0 55.0,75.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"115.0,135.0 130.0,120.0 130.0,90.0 115.0,105.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,105.0 115.0,105.0 130.0,90.0 100.0,90.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,135.0 115.0,135.0 115.0,105.0 85.0,105.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"115.0,105.0 130.0,90.0 130.0,60.0 115.0,75.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,75.0 115.0,75.0 130.0,60.0 100.0,60.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,105.0 115.0,105.0 115.0,75.0 85.0,75.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"145.0,135.0 160.0,120.0 160.0,90.0 145.0,105.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"115.0,105.0 145.0,105.0 160.0,90.0 130.0,90.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"115.0,135.0 145.0,135.0 145.0,105.0 115.0,105.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"145.0,105.0 160.0,90.0 160.0,60.0 145.0,75.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"115.0,75.0 145.0,75.0 160.0,60.0 130.0,60.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"115.0,105.0 145.0,105.0 145.0,75.0 115.0,75.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,150.0 85.0,135.0 85.0,105.0 70.0,120.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,120.0 70.0,120.0 85.0,105.0 55.0,105.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,150.0 70.0,150.0 70.0,120.0 40.0,120.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,120.0 85.0,105.0 85.0,75.0 70.0,90.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,90.0 70.0,90.0 85.0,75.0 55.0,75.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,120.0 70.0,120.0 70.0,90.0 40.0,90.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,150.0 115.0,135.0 115.0,105.0 100.0,120.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,120.0 100.0,120.0 115.0,105.0 85.0,105.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,150.0 100.0,150.0 100.0,120.0 70.0,120.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,120.0 115.0,105.0 115.0,75.0 100.0,90.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,90.0 100.0,90.0 115.0,75.0 85.0,75.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,120.0 100.0,120.0 100.0,90.0 70.0,90.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"130.0,150.0 145.0,135.0 145.0,105.0 130.0,120.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,120.0 130.0,120.0 145.0,105.0 115.0,105.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,150.0 130.0,150.0 130.0,120.0 100.0,120.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"130.0,120.0 145.0,105.0 145.0,75.0 130.0,90.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,90.0 130.0,90.0 145.0,75.0 115.0,75.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,120.0 130.0,120.0 130.0,90.0 100.0,90.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/></svg>This stack has 2 layers. Each layer has 2 rows of 3 = 6 cubes, so the volume is 6 + 6 = <strong>12 cubes</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Capacity and volume</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A box packed with 3 layers of 12 cubes holds 3 × 12 = <strong>36 cubes</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>A 1 ℓ bottle has a <strong>capacity</strong> of 1 ℓ (what it can hold). If it holds 250 mℓ of juice, the <strong>volume</strong> of juice is 250 mℓ.</span></div></div><div class=\"g4-sim\" id=\"g5-s1503\"><h4>🎮 Count the Cubes</h4><p class=\"how\">Some cubes are hidden behind others. Think about how tall each stack is.</p><div class=\"g4-stage\" data-k=\"pic\"></div><div class=\"g4-row\" style=\"font-size:20px;align-items:center\"><input class=\"g4-input\" data-k=\"ans\" inputmode=\"numeric\" aria-label=\"number of cubes\" style=\"width:80px\"> cubes</div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div data-k=\"top\"></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const pic = q(root, 'pic'), topv = q(root, 'top'), out = q(root, 'out'), inp = q(root, 'ans');\n  let H = [];\n  function fresh() {\n    const R = rnd(2, 3), Cn = rnd(2, 4);\n    do { H = Array.from({ length: R }, (_, r) => Array.from({ length: Cn }, () => rnd(0, 3))); } while (H.flat().reduce((a, b) => a + b, 0) < 5);\n    // back stacks are never shorter than the stack in front of them, so no stack is hidden\n    for (let x = 0; x < Cn; x++) { const col = H.map(r => r[x]).sort((p, q) => q - p); H.forEach((r, i) => { r[x] = col[i]; }); }\n    // make sure the front-left column is not empty so the stack looks grounded\n    if (!H[R - 1][0]) H[R - 1][0] = 1;\n    pic.innerHTML = L.stack(H, 300); topv.innerHTML = ''; inp.value = '';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const want = H.flat().reduce((a, b) => a + b, 0), v = num(inp.value); if (v === null) return;\n    topv.innerHTML = '<p style=\"text-align:center;margin:4px 0\">' + L.topLab + '</p><table style=\"margin:0 auto;border-collapse:collapse\">' + H.map(r => '<tr>' + r.map(h => '<td style=\"width:40px;height:40px;text-align:center;border:2px solid #94a3b8;font-size:20px;font-weight:900;background:' + (h ? 'rgba(59,130,246,.35)' : 'transparent') + '\">' + h + '</td>').join('') + '</tr>').join('') + '</table>';\n    out.className = 'g4-out ' + (v === want ? 'good' : 'bad'); out.innerHTML = v === want ? L.good(want) : L.bad(want);\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });\n  fresh();\n})(__rev({\"stack\":{\"__fn\":\"function (H, w) {\\n  const s = 30, k = 0.5 * s, R = H.length, Cn = H[0].length;\\n  const P = (x, d, z) => [40 + x * s + d * k, 150 - z * s - d * k];\\n  let g = '';\\n  const pg = (a, f) => { g += '<polygon points=\\\"' + a.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + '\\\" fill=\\\"' + f + '\\\" stroke=\\\"#1e3a8a\\\" stroke-width=\\\"1.5\\\" stroke-linejoin=\\\"round\\\"/>'; };\\n  for (let d = R - 1; d >= 0; d--) { const row = H[R - 1 - d]; for (let x = 0; x < Cn; x++) for (let z = 0; z < row[x]; z++) { pg([P(x + 1, d, z), P(x + 1, d + 1, z), P(x + 1, d + 1, z + 1), P(x + 1, d, z + 1)], '#3b82f6'); pg([P(x, d, z + 1), P(x + 1, d, z + 1), P(x + 1, d + 1, z + 1), P(x, d + 1, z + 1)], '#bfdbfe'); pg([P(x, d, z), P(x + 1, d, z), P(x + 1, d, z + 1), P(x, d, z + 1)], '#60a5fa'); } }\\n  return '<svg viewBox=\\\"20 0 ' + (Cn * s + R * k + 50) + ' 170\\\" style=\\\"width:' + (w || 200) + 'px;display:block;margin:8px 0\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\n}\"},\"topLab\":\"Seen from above, with the number of cubes in each stack:\",\"ask\":\"How many cubes are in the stack? There are no gaps under any cube.\",\"good\":{\"__fn\":\"n => 'Correct! The volume is ' + n + ' cubes.'\"},\"bad\":{\"__fn\":\"n => 'Not quite: the stack has ' + n + ' cubes. Add up the stacks in the top view.'\"}}), document.getElementById('g5-s1503')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Count layer by layer, from the bottom up, so you do not forget the hidden cubes.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "How many cubes are in this stack?<svg viewBox=\"20 0 140 170\" style=\"width:150px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><polygon points=\"85.0,135.0 100.0,120.0 100.0,90.0 85.0,105.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,105.0 85.0,105.0 100.0,90.0 70.0,90.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,135.0 85.0,135.0 85.0,105.0 55.0,105.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,105.0 100.0,90.0 100.0,60.0 85.0,75.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,75.0 85.0,75.0 100.0,60.0 70.0,60.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,105.0 85.0,105.0 85.0,75.0 55.0,75.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"115.0,135.0 130.0,120.0 130.0,90.0 115.0,105.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,105.0 115.0,105.0 130.0,90.0 100.0,90.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,135.0 115.0,135.0 115.0,105.0 85.0,105.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"115.0,105.0 130.0,90.0 130.0,60.0 115.0,75.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,75.0 115.0,75.0 130.0,60.0 100.0,60.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,105.0 115.0,105.0 115.0,75.0 85.0,75.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,150.0 85.0,135.0 85.0,105.0 70.0,120.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,120.0 70.0,120.0 85.0,105.0 55.0,105.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,150.0 70.0,150.0 70.0,120.0 40.0,120.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,120.0 85.0,105.0 85.0,75.0 70.0,90.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,90.0 70.0,90.0 85.0,75.0 55.0,75.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,120.0 70.0,120.0 70.0,90.0 40.0,90.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,150.0 115.0,135.0 115.0,105.0 100.0,120.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,120.0 100.0,120.0 115.0,105.0 85.0,105.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,150.0 100.0,150.0 100.0,120.0 70.0,120.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,120.0 115.0,105.0 115.0,75.0 100.0,90.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,90.0 100.0,90.0 115.0,75.0 85.0,75.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,120.0 100.0,120.0 100.0,90.0 70.0,90.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/></svg>",
     "answer": "8",
     "topic": "Volume"
    },
    {
     "type": "input",
     "text": "A box is packed with 4 layers of 14 cubes. How many cubes are in the box?",
     "answer": "56",
     "topic": "Volume"
    },
    {
     "type": "input",
     "text": "How many cubes are in this staircase?<svg viewBox=\"20 0 155 170\" style=\"width:150px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><polygon points=\"70.0,150.0 85.0,135.0 85.0,105.0 70.0,120.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,120.0 70.0,120.0 85.0,105.0 55.0,105.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,150.0 70.0,150.0 70.0,120.0 40.0,120.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,120.0 85.0,105.0 85.0,75.0 70.0,90.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,90.0 70.0,90.0 85.0,75.0 55.0,75.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,120.0 70.0,120.0 70.0,90.0 40.0,90.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,90.0 85.0,75.0 85.0,45.0 70.0,60.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,60.0 70.0,60.0 85.0,45.0 55.0,45.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,90.0 70.0,90.0 70.0,60.0 40.0,60.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,150.0 115.0,135.0 115.0,105.0 100.0,120.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,120.0 100.0,120.0 115.0,105.0 85.0,105.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,150.0 100.0,150.0 100.0,120.0 70.0,120.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,120.0 115.0,105.0 115.0,75.0 100.0,90.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,90.0 100.0,90.0 115.0,75.0 85.0,75.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,120.0 100.0,120.0 100.0,90.0 70.0,90.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"130.0,150.0 145.0,135.0 145.0,105.0 130.0,120.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,120.0 130.0,120.0 145.0,105.0 115.0,105.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,150.0 130.0,150.0 130.0,120.0 100.0,120.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/></svg>",
     "answer": "6",
     "topic": "Volume"
    },
    {
     "type": "mc",
     "text": "What is volume?",
     "options": [
      "the amount of space an object takes up",
      "the distance around a shape",
      "the flat surface inside a shape",
      "how heavy something is"
     ],
     "answer": 0,
     "topic": "Volume"
    },
    {
     "type": "input",
     "text": "Each layer of a box holds 4 rows of 5 cubes. The box has 3 layers. What is its volume, in cubes?",
     "answer": "60",
     "topic": "Volume"
    },
    {
     "type": "input",
     "text": "How many cubes are in this stack? There are no gaps underneath.<svg viewBox=\"20 0 140 170\" style=\"width:150px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><polygon points=\"85.0,135.0 100.0,120.0 100.0,90.0 85.0,105.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,105.0 85.0,105.0 100.0,90.0 70.0,90.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,135.0 85.0,135.0 85.0,105.0 55.0,105.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,105.0 100.0,90.0 100.0,60.0 85.0,75.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,75.0 85.0,75.0 100.0,60.0 70.0,60.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,105.0 85.0,105.0 85.0,75.0 55.0,75.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,75.0 100.0,60.0 100.0,30.0 85.0,45.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,45.0 85.0,45.0 100.0,30.0 70.0,30.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,75.0 85.0,75.0 85.0,45.0 55.0,45.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"115.0,135.0 130.0,120.0 130.0,90.0 115.0,105.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,105.0 115.0,105.0 130.0,90.0 100.0,90.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,135.0 115.0,135.0 115.0,105.0 85.0,105.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"115.0,105.0 130.0,90.0 130.0,60.0 115.0,75.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,75.0 115.0,75.0 130.0,60.0 100.0,60.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,105.0 115.0,105.0 115.0,75.0 85.0,75.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,150.0 85.0,135.0 85.0,105.0 70.0,120.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,120.0 70.0,120.0 85.0,105.0 55.0,105.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,150.0 70.0,150.0 70.0,120.0 40.0,120.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,120.0 85.0,105.0 85.0,75.0 70.0,90.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,90.0 70.0,90.0 85.0,75.0 55.0,75.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,120.0 70.0,120.0 70.0,90.0 40.0,90.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,150.0 115.0,135.0 115.0,105.0 100.0,120.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,120.0 100.0,120.0 115.0,105.0 85.0,105.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,150.0 100.0,150.0 100.0,120.0 70.0,120.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/></svg>",
     "answer": "8",
     "topic": "Volume"
    },
    {
     "type": "mc",
     "text": "A 2 ℓ bottle has 600 mℓ of juice in it. What is the capacity of the bottle?",
     "options": [
      "600 mℓ",
      "1 400 mℓ",
      "2 600 mℓ",
      "2 ℓ"
     ],
     "answer": 3,
     "topic": "Volume"
    },
    {
     "type": "input",
     "text": "A box has 2 layers of cubes, each 6 cubes by 4 cubes. How many more cubes are needed to make it 3 layers high?",
     "answer": "24",
     "topic": "Volume"
    }
   ]
  },
  {
   "id": 1504,
   "chapter": 15,
   "name": "Which measure?",
   "fullName": "Perimeter, area or volume? Solving problems",
   "lesson": {
    "heading": "Perimeter, area or volume? Solving problems",
    "sub": "Chapter 15 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/tractor.webp\" srcset=\"/assets/stickers/tractor@2x.webp 2x\" alt=\"\"><p>Before you measure, decide <strong>what</strong> you are measuring: the distance <strong>around</strong> (perimeter), the flat surface <strong>covered</strong> (area) or the space <strong>filled</strong> (volume).</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Three measures</div><p><strong>Perimeter</strong>: in mm, cm, m or km.<br><strong>Area</strong>: in squares (on grid paper).<br><strong>Volume</strong>: in cubes, or in mℓ and ℓ for liquids.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Problems</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A picture frame for a picture 30 cm by 20 cm needs 30 + 20 + 30 + 20 = <strong>100 cm</strong> of wood (perimeter).</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>A wall 5 tiles long and 3 tiles high needs 3 × 5 = <strong>15 tiles</strong> (area).</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ The side of a square from its perimeter</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A square has a perimeter of 52 cm. It has 4 equal sides, so divide by 4.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">52 ÷ 4 = 13</span>, so each side is <strong>13 cm</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ A path around a garden</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 300 208\" style=\"width:280px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><rect x=\"8\" y=\"8\" width=\"238\" height=\"170\" fill=\"rgba(245,158,11,.35)\" stroke=\"currentColor\" stroke-width=\"2\"/><rect x=\"42\" y=\"42\" width=\"170\" height=\"102\" fill=\"rgba(34,197,94,.45)\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"127\" y=\"98\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">garden</text><text x=\"127\" y=\"31\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">path</text><text x=\"127\" y=\"137\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">5 m</text><text x=\"204\" y=\"98\" font-size=\"15\" font-weight=\"800\" text-anchor=\"end\" fill=\"currentColor\">3 m</text><text x=\"127\" y=\"200\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">7 m</text><text x=\"254\" y=\"98\" font-size=\"15\" font-weight=\"800\" text-anchor=\"start\" fill=\"currentColor\">5 m</text><text x=\"25\" y=\"98\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">1 m</text></svg>The garden is 5 m by 3 m. A path 1 m wide goes all around it.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>The path adds 1 m on <strong>both</strong> ends of each side. The outside is <span class=\"math\">5 + 1 + 1 = 7</span> m long and <span class=\"math\">3 + 1 + 1 = 5</span> m wide.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>The perimeter of the outside edge is <span class=\"math\">7 + 5 + 7 + 5 = 24</span> <strong>m</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s1504\"><h4>🎮 Which Measure?</h4><p class=\"how\">Around the edge, covering a surface, or filling a space?</p><div class=\"g4-big\" data-k=\"card\" style=\"font-size:21px;min-height:60px\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-m=\"p\">Perimeter</button><button class=\"g4-btn ghost\" data-m=\"a\">Area</button><button class=\"g4-btn ghost\" data-m=\"v\">Volume</button></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"next\">Next</button><button class=\"g4-btn ghost\" data-k=\"new\">Play again</button></div><p data-k=\"score\" style=\"text-align:center;font-weight:700\"></p><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, shuffle } = window.G4;\n  const card = q(root, 'card'), out = q(root, 'out'), sc = q(root, 'score');\n  let order = [], i = 0, right = 0, done = false;\n  function show() { const j = L.jobs[order[i]]; card.textContent = j[0]; done = false; out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function fresh() { order = shuffle(L.jobs.map((_, k) => k)); i = 0; right = 0; sc.textContent = ''; show(); }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.k === 'next') { if (done) { i = (i + 1) % order.length; show(); } return; }\n    if (!b.dataset.m || done) return;\n    const j = L.jobs[order[i]], ok = b.dataset.m === j[1]; done = true; if (ok) right++;\n    out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = (ok ? L.yes : L.no) + ' ' + j[2];\n    sc.textContent = L.score(right, i + 1);\n  });\n  fresh();\n})(__rev({\"ask\":\"Do you need the perimeter, the area or the volume?\",\"yes\":\"Correct!\",\"no\":\"Not quite.\",\"score\":{\"__fn\":\"(a, b) => 'Score: ' + a + ' out of ' + b + '.'\"},\"jobs\":[[\"How much fence goes around a garden?\",\"p\",\"A fence goes around the edge: perimeter.\"],[\"How much carpet covers a floor?\",\"a\",\"Carpet covers a flat surface: area.\"],[\"How much sand fills a sandpit box?\",\"v\",\"Sand fills space: volume.\"],[\"How much ribbon goes around the edge of a card?\",\"p\",\"Around the edge: perimeter.\"],[\"How many tiles cover a wall?\",\"a\",\"Tiles cover a flat surface: area.\"],[\"How many blocks fit in a toy box?\",\"v\",\"Blocks fill space: volume.\"],[\"How much paint is needed for a door?\",\"a\",\"Paint covers a flat surface: area.\"],[\"How far does an athlete run around a field?\",\"p\",\"Around the field: perimeter.\"],[\"How much water does a fish tank hold?\",\"v\",\"Water fills space: volume (capacity).\"],[\"How much wood is needed for a picture frame?\",\"p\",\"The frame goes around the edge: perimeter.\"]]}), document.getElementById('g5-s1504')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Fence, frame, ribbon, border → perimeter. Carpet, paint, tiles → area. Sand, water, blocks → volume.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Which measure tells you how much fence goes around a field?",
     "options": [
      "volume",
      "mass",
      "perimeter",
      "area"
     ],
     "answer": 2,
     "topic": "Which measure?"
    },
    {
     "type": "mc",
     "text": "Which measure tells you how much carpet covers a floor?",
     "options": [
      "mass",
      "perimeter",
      "area",
      "volume"
     ],
     "answer": 2,
     "topic": "Which measure?"
    },
    {
     "type": "mc",
     "text": "Which measure tells you how much sand fills a sandpit box?",
     "options": [
      "area",
      "volume",
      "mass",
      "perimeter"
     ],
     "answer": 1,
     "topic": "Which measure?"
    },
    {
     "type": "input",
     "text": "A picture is 45 cm by 35 cm. How many cm of wood are needed for a frame around it?",
     "answer": "160",
     "topic": "Which measure?"
    },
    {
     "type": "input",
     "text": "A wall is 8 tiles long and 4 tiles high. How many tiles cover it?",
     "answer": "32",
     "topic": "Which measure?"
    },
    {
     "type": "mc",
     "text": "In Grade 5, in which unit do we give the area of a shape drawn on grid paper?",
     "options": [
      "squares",
      "cm",
      "mℓ",
      "kg"
     ],
     "answer": 0,
     "topic": "Which measure?"
    },
    {
     "type": "input",
     "text": "A square garden has a perimeter of 36 m. How long is one side, in m?",
     "answer": "9",
     "topic": "Which measure?"
    },
    {
     "type": "input",
     "text": "A pool is 10 m long and 6 m wide. Paving 1 m wide goes all around the outside of the pool. What is the perimeter of the outside edge of the paving, in m?",
     "answer": "40",
     "topic": "Which measure?"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 15,
  "chapterName": "Perimeter, Area and Volume",
  "topics": [
   {
    "name": "Perimeter",
    "questions": [
     {
      "num": "1",
      "text": "Find the perimeter.",
      "parts": [
       {
        "label": "a)",
        "text": "a rectangle 15 cm by 6 cm",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "a square with sides of 25 m",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "a triangle with sides of 9 cm, 12 cm and 15 cm",
        "marks": 1
       }
      ]
     },
     {
      "num": "2",
      "text": "On grid paper, draw two different rectangles that each have a perimeter of 16 units. Write the area of each.",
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
    "name": "Area",
    "questions": [
     {
      "num": "3",
      "text": "Find the area in squares.",
      "parts": [
       {
        "label": "a)",
        "text": "a rectangle 5 squares long and 3 squares wide",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "a rectangle 7 squares long and 2 squares wide",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "a shape made of 9 whole squares and 4 half squares",
        "marks": 2
       }
      ]
     },
     {
      "num": "4",
      "text": "On squared paper, draw a shape with an area of 6 ½ squares.",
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
    "name": "Volume",
    "questions": [
     {
      "num": "5",
      "text": "How many cubes fill each box?",
      "parts": [
       {
        "label": "a)",
        "text": "3 layers of 8 cubes",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "2 cubes long, 2 cubes wide and 2 cubes high",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "5 cubes long, 3 cubes wide and 2 cubes high",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "Explain the difference between the capacity of a cup and the volume of tea in it.",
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
    "name": "Which measure?",
    "questions": [
     {
      "num": "7",
      "text": "Which do you need: perimeter, area or volume?",
      "parts": [
       {
        "label": "a)",
        "text": "a fence around a soccer field",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "tiles for a bathroom floor",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "soil to fill a flower box",
        "marks": 1
       }
      ]
     },
     {
      "num": "8",
      "text": "A picture frame is for a picture 40 cm by 25 cm. How much wood is needed?",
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
  "chapter": 15,
  "chapterName": "Chapter 15 — Perimeter, Area and Volume",
  "topics": [
   {
    "name": "Perimeter",
    "answers": [
     {
      "num": "Q1a",
      "ans": "42 cm",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "100 m",
      "note": "4 × 25"
     },
     {
      "num": "Q1c",
      "ans": "36 cm",
      "note": ""
     },
     {
      "num": "Q2",
      "ans": "—",
      "note": "any two of 7 × 1 (area 7), 6 × 2 (12), 5 × 3 (15), 4 × 4 (16)"
     }
    ]
   },
   {
    "name": "Area",
    "answers": [
     {
      "num": "Q3a",
      "ans": "15",
      "note": "3 × 5"
     },
     {
      "num": "Q3b",
      "ans": "14",
      "note": "2 × 7"
     },
     {
      "num": "Q3c",
      "ans": "11",
      "note": "9 + 2"
     },
     {
      "num": "Q4",
      "ans": "—",
      "note": "e.g. 6 whole squares and 1 half square"
     }
    ]
   },
   {
    "name": "Volume",
    "answers": [
     {
      "num": "Q5a",
      "ans": "24",
      "note": ""
     },
     {
      "num": "Q5b",
      "ans": "8",
      "note": ""
     },
     {
      "num": "Q5c",
      "ans": "30",
      "note": "5 × 3 = 15 per layer; × 2"
     },
     {
      "num": "Q6",
      "ans": "—",
      "note": "capacity: how much the cup can hold; volume: how much tea is actually in it"
     }
    ]
   },
   {
    "name": "Which measure?",
    "answers": [
     {
      "num": "Q7a",
      "ans": "—",
      "note": "perimeter"
     },
     {
      "num": "Q7b",
      "ans": "—",
      "note": "area"
     },
     {
      "num": "Q7c",
      "ans": "—",
      "note": "volume"
     },
     {
      "num": "Q8",
      "ans": "130 cm",
      "note": "40 + 25 + 40 + 25"
     }
    ]
   }
  ]
 }
});
