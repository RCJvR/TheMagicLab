// Math Magician — Grade 5, Chapter 6 (2-D Shapes and Angles)
// Generated from one bilingual source (scripts/math-gr5/gen_ch6.js); edit both languages there.
MathMagician.registerChapter(6, {
 "topics": [
  {
   "id": 601,
   "chapter": 6,
   "name": "Naming 2-D shapes",
   "fullName": "Polygons and circles: sides, vertices and names",
   "lesson": {
    "heading": "Polygons and circles: sides, vertices and names",
    "sub": "Chapter 6 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/kraal.webp\" srcset=\"/assets/stickers/kraal@2x.webp 2x\" alt=\"\"><p>A <strong>2-D shape</strong> is flat. A closed shape with only <strong>straight sides</strong> is named by counting its sides. A <strong>circle</strong> has one curved side and no corners.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Names of shapes with straight sides</div><p>The corners are called <strong>vertices</strong>. A shape has as many vertices as sides.<table class=\"g4-tbl\" style=\"border-collapse:collapse;margin:8px 0;font-size:16px\"><tr><th style=\"padding:4px 10px;text-align:left\">Sides</th><th style=\"padding:4px 10px;text-align:left\">Name</th></tr><tr><td style=\"padding:4px 10px;border-top:1px solid rgba(128,128,128,.3)\">3</td><td style=\"padding:4px 10px;border-top:1px solid rgba(128,128,128,.3)\">triangle</td></tr><tr><td style=\"padding:4px 10px;border-top:1px solid rgba(128,128,128,.3)\">4</td><td style=\"padding:4px 10px;border-top:1px solid rgba(128,128,128,.3)\">quadrilateral (squares and rectangles too)</td></tr><tr><td style=\"padding:4px 10px;border-top:1px solid rgba(128,128,128,.3)\">5</td><td style=\"padding:4px 10px;border-top:1px solid rgba(128,128,128,.3)\">pentagon</td></tr><tr><td style=\"padding:4px 10px;border-top:1px solid rgba(128,128,128,.3)\">6</td><td style=\"padding:4px 10px;border-top:1px solid rgba(128,128,128,.3)\">hexagon</td></tr><tr><td style=\"padding:4px 10px;border-top:1px solid rgba(128,128,128,.3)\">7</td><td style=\"padding:4px 10px;border-top:1px solid rgba(128,128,128,.3)\"><strong>heptagon</strong> (new this year)</td></tr></table></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Sides do not have to be the same length</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 138 138\" style=\"width:130px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"heptagon\"><polygon points=\"36,14 80,14 124,36 124,80 80,124 36,102 14,58\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>Count the sides: 7. This is a <strong>heptagon</strong>, even though its sides are not all the same length.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><svg viewBox=\"0 0 116 94\" style=\"width:110px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"hexagon\"><polygon points=\"14,14 80,14 102,58 58,80 36,80 14,58\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>This shape has 6 sides and 6 vertices: a <strong>hexagon</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s601\"><h4>🎮 Shape Sort</h4><p class=\"how\">Read the rule. Tap the shapes that fit it (tap again to undo).</p><div class=\"g4-big\" data-k=\"rule\" style=\"font-size:22px\"></div><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 268\" role=\"group\" aria-label=\"six shapes\"></svg></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, shuffle } = window.G4;\n  const svg = q(root, 'svg'), rule = q(root, 'rule'), out = q(root, 'out');\n  let items = [], pick = new Set(), rk = '';\n  const fits = (k, it) => k === 'curved' ? it.kind !== 'poly' : k === 'straight' ? it.kind === 'poly' : k === 'circle' ? it.kind === 'circle' : it.kind === 'poly' && it.n === +k;\n  function polyPts(n, cx, cy, R) {\n    const reg = Math.random() < 0.4, rot = Math.random() * Math.PI * 2, pts = [];\n    for (let i = 0; i < n; i++) {\n      const a = rot + (i + (reg ? 0 : (Math.random() - 0.5) * 0.45)) * 2 * Math.PI / n, r = reg ? R : R * (0.72 + Math.random() * 0.28);\n      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);\n    }\n    return pts;\n  }\n  function shapeSvg(it, cx, cy) {\n    const st = ' fill=\"rgba(158,212,60,.16)\" stroke=\"#e2e8f0\" stroke-width=\"3\" stroke-linejoin=\"round\"';\n    if (it.kind === 'circle') return '<circle cx=\"' + cx + '\" cy=\"' + cy + '\" r=\"44\"' + st + '/>';\n    if (it.kind === 'oval') return '<ellipse cx=\"' + cx + '\" cy=\"' + cy + '\" rx=\"52\" ry=\"30\"' + st + '/>';\n    if (it.kind === 'semi') return '<path d=\"M' + (cx - 48) + ' ' + (cy + 20) + ' A48 48 0 0 1 ' + (cx + 48) + ' ' + (cy + 20) + ' Z\"' + st + '/>';\n    if (it.kind === 'arch') return '<path d=\"M' + (cx - 34) + ' ' + (cy + 42) + ' V' + (cy - 6) + ' A34 34 0 0 1 ' + (cx + 34) + ' ' + (cy - 6) + ' V' + (cy + 42) + ' Z\"' + st + '/>';\n    if (it.kind === 'sector') return '<path d=\"M' + (cx - 36) + ' ' + (cy + 36) + ' V' + (cy - 40) + ' A76 76 0 0 1 ' + (cx + 40) + ' ' + (cy + 36) + ' Z\"' + st + '/>';\n    const P = polyPts(it.n, cx, cy, 48);\n    return '<polygon points=\"' + P.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + '\"' + st + '/>' + P.map(p => '<circle cx=\"' + p[0].toFixed(1) + '\" cy=\"' + p[1].toFixed(1) + '\" r=\"3.5\" fill=\"#fbbf24\"/>').join('');\n  }\n  function draw() {\n    svg.innerHTML = items.map((it, i) => {\n      const cx = 67 + (i % 3) * 133, cy = 67 + Math.floor(i / 3) * 133, on = pick.has(i);\n      return '<g data-i=\"' + i + '\" style=\"cursor:pointer\" role=\"button\" aria-pressed=\"' + on + '\" aria-label=\"' + L.shapeN(i + 1) + '\"><rect x=\"' + (cx - 63) + '\" y=\"' + (cy - 63) + '\" width=\"126\" height=\"126\" rx=\"12\" fill=\"' + (on ? 'rgba(251,191,36,.18)' : 'rgba(255,255,255,.03)') + '\" stroke=\"' + (on ? '#fbbf24' : 'rgba(255,255,255,.15)') + '\" stroke-width=\"' + (on ? 4 : 1.5) + '\"/>' + it.svg + '</g>';\n    }).join('');\n  }\n  function fresh() {\n    const KEYS = ['3', '4', '5', '6', '7', 'circle', 'curved', 'straight'];\n    rk = KEYS[rnd(0, KEYS.length - 1)];\n    const pool = () => { const r = rnd(0, 10); return r < 6 ? { kind: 'poly', n: rnd(3, 7) } : { kind: ['circle', 'oval', 'semi', 'arch', 'sector'][r - 6] }; };\n    do { items = Array.from({ length: 6 }, pool); } while (!items.some(it => fits(rk, it)) || items.every(it => fits(rk, it)));\n    // make sure the named shape is often there more than once\n    if (/^\\d$/.test(rk) && Math.random() < 0.5) items[rnd(0, 5)] = { kind: 'poly', n: +rk };\n    items = shuffle(items);\n    items.forEach((it, i) => { it.svg = shapeSvg(it, 67 + (i % 3) * 133, 67 + Math.floor(i / 3) * 133); });\n    pick = new Set(); rule.textContent = L.rule[rk]; draw();\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const want = items.map((it, i) => fits(rk, it) ? i : -1).filter(i => i >= 0);\n    const missed = want.filter(i => !pick.has(i)).length, extra = [...pick].filter(i => !want.includes(i)).length;\n    if (!missed && !extra) { out.className = 'g4-out good'; out.innerHTML = L.good(want.length); }\n    else { out.className = 'g4-out bad'; out.innerHTML = L.bad(missed, extra); }\n  }\n  root.addEventListener('click', e => {\n    const g = e.target.closest('[data-i]');\n    if (g) { const i = +g.dataset.i; pick.has(i) ? pick.delete(i) : pick.add(i); draw(); return; }\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh();\n  });\n  fresh();\n})(__rev({\"ask\":\"Tap every shape that fits the rule, then tap Check.\",\"shapeN\":{\"__fn\":\"n => 'shape ' + n\"},\"rule\":{\"3\":\"Tap all the triangles.\",\"4\":\"Tap all the quadrilaterals.\",\"5\":\"Tap all the pentagons.\",\"6\":\"Tap all the hexagons.\",\"7\":\"Tap all the heptagons.\",\"circle\":\"Tap all the circles.\",\"curved\":\"Tap all the shapes with a curved side.\",\"straight\":\"Tap all the shapes with only straight sides.\"},\"good\":{\"__fn\":\"n => 'Correct! ' + (n === 1 ? 'There was only 1.' : 'You found all ' + n + '.') + ' Count the corners (the yellow dots) to name a polygon.'\"},\"bad\":{\"__fn\":\"(m, x) => 'Not yet. ' + (m ? 'You missed ' + m + '. ' : '') + (x ? (x === 1 ? '1 shape you chose does' : x + ' shapes you chose do') + ' not fit the rule. ' : '') + 'Count the sides carefully.'\"}}), document.getElementById('g5-s601')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Shapes with a curved side (like a semicircle) are not polygons. The only one you must name is the <strong>circle</strong>.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "How many sides does a heptagon have?",
     "options": [
      "7",
      "8",
      "5",
      "6"
     ],
     "answer": 0,
     "topic": "Naming 2-D shapes"
    },
    {
     "type": "mc",
     "text": "What is the name of this shape?<svg viewBox=\"0 0 148 148\" style=\"width:148px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"shape\"><polygon points=\"38,14 86,14 134,38 134,86 86,134 38,110 14,62\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
     "options": [
      "quadrilateral",
      "pentagon",
      "hexagon",
      "heptagon"
     ],
     "answer": 3,
     "topic": "Naming 2-D shapes"
    },
    {
     "type": "mc",
     "text": "Which shape has only a curved side?",
     "options": [
      "square",
      "semicircle",
      "circle",
      "hexagon"
     ],
     "answer": 2,
     "topic": "Naming 2-D shapes"
    },
    {
     "type": "input",
     "text": "How many vertices (corners) does this shape have?<svg viewBox=\"0 0 132 106\" style=\"width:132px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"shape\"><polygon points=\"14,14 92,14 118,66 66,92 40,92 14,66\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
     "answer": "6",
     "topic": "Naming 2-D shapes"
    },
    {
     "type": "mc",
     "text": "A shape has 5 straight sides that are not all the same length. What is it called?",
     "options": [
      "quadrilateral",
      "pentagon",
      "hexagon",
      "triangle"
     ],
     "answer": 1,
     "topic": "Naming 2-D shapes"
    },
    {
     "type": "mc",
     "text": "Which is true for every quadrilateral?",
     "options": [
      "It has a curved side.",
      "It has 4 straight sides.",
      "All its sides are the same length.",
      "It has 4 right angles."
     ],
     "answer": 1,
     "topic": "Naming 2-D shapes"
    },
    {
     "type": "mc",
     "text": "Which shape has one side more than a hexagon?",
     "options": [
      "heptagon",
      "quadrilateral",
      "triangle",
      "pentagon"
     ],
     "answer": 0,
     "topic": "Naming 2-D shapes"
    },
    {
     "type": "input",
     "text": "Thandi cuts out 2 triangles, 3 pentagons and 1 heptagon. How many straight sides do her shapes have altogether?",
     "answer": "28",
     "topic": "Naming 2-D shapes"
    }
   ]
  },
  {
   "id": 602,
   "chapter": 6,
   "name": "Squares and rectangles",
   "fullName": "Squares, rectangles and other quadrilaterals",
   "lesson": {
    "heading": "Squares, rectangles and other quadrilaterals",
    "sub": "Chapter 6 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/window.webp\" srcset=\"/assets/stickers/window@2x.webp 2x\" alt=\"\"><p>Every shape with 4 straight sides is a <strong>quadrilateral</strong>. Two quadrilaterals have their own names: the <strong>square</strong> and the <strong>rectangle</strong>. We tell them apart by their <strong>angles</strong> and the <strong>lengths of their sides</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Square or rectangle?</div><p>A <strong>rectangle</strong> has 4 right angles, and its opposite sides are the same length. A <strong>square</strong> also has 4 right angles, but <strong>all 4 sides</strong> are the same length. So a square is a special rectangle. Any other quadrilateral is just called a <strong>quadrilateral</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Look at the angles and the sides</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 138 94\" style=\"width:130px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"rectangle\"><polygon points=\"14,14 124,14 124,80 14,80\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polyline points=\"14.0,26.0 26.0,26.0 26.0,14.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"112.0,14.0 112.0,26.0 124.0,26.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"124.0,68.0 112.0,68.0 112.0,80.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"26.0,80.0 26.0,68.0 14.0,68.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/></svg>4 right angles; the long sides are 5 squares and the short sides 3 squares: a <strong>rectangle</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><svg viewBox=\"0 0 116 116\" style=\"width:100px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"square\"><polygon points=\"58,14 102,58 58,102 14,58\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polyline points=\"49.5,22.5 58.0,31.0 66.5,22.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"93.5,49.5 85.0,58.0 93.5,66.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"66.5,93.5 58.0,85.0 49.5,93.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"22.5,66.5 31.0,58.0 22.5,49.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/></svg>Standing on a corner, but all 4 sides are equal and all 4 angles are right angles: still a <strong>square</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><svg viewBox=\"0 0 138 94\" style=\"width:130px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"quadrilateral\"><polygon points=\"36,14 124,14 102,80 14,80\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>No right angles: a <strong>quadrilateral</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ The total length of all the sides</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A rectangle is 6 cm long and 4 cm wide. It has two long sides and two short sides: <span class=\"math\">6 + 4 + 6 + 4 = 20</span> <strong>cm</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>One side of a square is 9 cm. All 4 sides are the same: <span class=\"math\">4 × 9 = 36</span> <strong>cm</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s602\"><h4>🎮 Quadrilateral Lab</h4><p class=\"how\">Change the quadrilateral on the dotty paper until it matches the task.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:22px\"></div><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 310\" style=\"touch-action:none\" role=\"img\" aria-label=\"quadrilateral on dotty paper\"></svg></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, pt } = window.G4;\n  const svg = q(root, 'svg'), task = q(root, 'task'), out = q(root, 'out');\n  const S = 45, X0 = 20, Y0 = 20, COLS = 9, ROWS = 7;\n  let P = [], drag = -1, sel = -1, tk = '';\n  const geo = L.geo; // passed in from exports.geo by gen_ch6.js\n  const xy = p => [X0 + p[0] * S, Y0 + p[1] * S];\n  function draw() {\n    let s = '';\n    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) s += '<circle cx=\"' + (X0 + x * S) + '\" cy=\"' + (Y0 + y * S) + '\" r=\"3\" fill=\"rgba(226,232,240,0.62)\"/>';\n    const g = geo(P), Q = P.map(xy);\n    s += '<polygon points=\"' + Q.map(p => p.join(',')).join(' ') + '\" fill=\"rgba(158,212,60,.18)\" stroke=\"#e2e8f0\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/>';\n    if (!g.dup && !g.cross) {\n      // equal sides get the same number of ticks\n      const groups = {}; g.len2.forEach((l, i) => { (groups[l] = groups[l] || []).push(i); });\n      let tickN = 0;\n      Object.values(groups).filter(a => a.length > 1).forEach(a => { tickN++; a.forEach(i => {\n        const A = Q[i], B = Q[(i + 1) % 4], m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], d = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, u = [(B[0] - A[0]) / d, (B[1] - A[1]) / d], nrm = [-u[1], u[0]];\n        for (let t = 0; t < tickN; t++) { const o = (t - (tickN - 1) / 2) * 7, c = [m[0] + u[0] * o, m[1] + u[1] * o]; s += '<line x1=\"' + (c[0] - nrm[0] * 8).toFixed(1) + '\" y1=\"' + (c[1] - nrm[1] * 8).toFixed(1) + '\" x2=\"' + (c[0] + nrm[0] * 8).toFixed(1) + '\" y2=\"' + (c[1] + nrm[1] * 8).toFixed(1) + '\" stroke=\"#fbbf24\" stroke-width=\"3\"/>'; }\n      }); });\n      g.ra.forEach(i => {\n        const c = Q[i], a = Q[(i + 3) % 4], b = Q[(i + 1) % 4], k = 26, la = Math.hypot(a[0] - c[0], a[1] - c[1]), lb = Math.hypot(b[0] - c[0], b[1] - c[1]);\n        const p1 = [c[0] + (a[0] - c[0]) / la * k, c[1] + (a[1] - c[1]) / la * k], p3 = [c[0] + (b[0] - c[0]) / lb * k, c[1] + (b[1] - c[1]) / lb * k], p2 = [p1[0] + p3[0] - c[0], p1[1] + p3[1] - c[1]];\n        s += '<polyline points=\"' + [p1, p2, p3].map(p => p.map(v => v.toFixed(1)).join(',')).join(' ') + '\" fill=\"none\" stroke=\"#9ed43c\" stroke-width=\"3\"/>';\n      });\n    }\n    s += Q.map((p, i) => '<circle data-v=\"' + i + '\" cx=\"' + p[0] + '\" cy=\"' + p[1] + '\" r=\"15\" fill=\"' + (sel === i ? '#fbbf24' : 'rgba(251,191,36,.35)') + '\" stroke=\"#fbbf24\" stroke-width=\"2\" style=\"cursor:grab;touch-action:none\"/>').join('');\n    svg.innerHTML = s;\n  }\n  function kind(g) {\n    if (!g.ok) return 'none';\n    const eq = g.len2.every(l => l === g.len2[0]);\n    if (g.ra.length === 4) return eq ? 'square' : 'rect';\n    return 'quad' + g.ra.length;\n  }\n  function fresh() {\n    const TASKS = ['square', 'rect', 'quad0', 'quad1', 'quad2'];\n    tk = TASKS[rnd(0, TASKS.length - 1)];\n    do { P = [[rnd(1, 3), rnd(1, 2)], [rnd(5, 7), rnd(0, 2)], [rnd(5, 8), rnd(4, 6)], [rnd(0, 3), rnd(4, 6)]]; } while (!geo(P).ok || kind(geo(P)) === tk);\n    sel = -1; task.textContent = L.task[tk]; draw();\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function snap(e) { const p = pt(svg, e); return [Math.max(0, Math.min(COLS - 1, Math.round((p.x - X0) / S))), Math.max(0, Math.min(ROWS - 1, Math.round((p.y - Y0) / S)))]; }\n  svg.addEventListener('pointerdown', e => {\n    const v = e.target.closest('[data-v]');\n    if (v) { drag = sel = +v.dataset.v; svg.setPointerCapture(e.pointerId); e.preventDefault(); draw(); }\n    else if (sel >= 0) { P[sel] = snap(e); draw(); }\n  });\n  svg.addEventListener('pointermove', e => { if (drag < 0) return; const s = snap(e); if (s[0] !== P[drag][0] || s[1] !== P[drag][1]) { P[drag] = s; draw(); } });\n  svg.addEventListener('pointerup', () => { drag = -1; });\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.k !== 'check') return;\n    const g = geo(P), k = kind(g);\n    out.className = 'g4-out ' + (k === tk ? 'good' : 'bad');\n    out.innerHTML = k === tk ? L.good[tk] : L.bad(L.is[k], g.ra.length);\n  });\n  fresh();\n})(__rev({\"ask\":\"Drag the yellow corners to dots (or tap a corner, then tap a dot). Green marks show right angles; yellow ticks show sides of equal length.\",\"task\":{\"square\":\"Make a square.\",\"rect\":\"Make a rectangle that is not a square.\",\"quad0\":\"Make a quadrilateral with no right angles.\",\"quad1\":\"Make a quadrilateral with exactly 1 right angle.\",\"quad2\":\"Make a quadrilateral with exactly 2 right angles.\"},\"good\":{\"square\":\"Correct! 4 right angles and 4 sides of equal length: a square.\",\"rect\":\"Correct! 4 right angles, and only the opposite sides are equal: a rectangle.\",\"quad0\":\"Correct! No green marks: none of its angles is a right angle.\",\"quad1\":\"Correct! It has just 1 right angle, so it is neither a square nor a rectangle.\",\"quad2\":\"Correct! 2 right angles. To be a rectangle it would need all 4.\"},\"is\":{\"square\":\"a square\",\"rect\":\"a rectangle\",\"quad0\":\"a quadrilateral with no right angles\",\"quad1\":\"a quadrilateral with 1 right angle\",\"quad2\":\"a quadrilateral with 2 right angles\",\"quad3\":\"a quadrilateral with 3 right angles\",\"none\":\"not a quadrilateral (sides cross or a corner is flat)\"},\"bad\":{\"__fn\":\"(k, n) => 'Not yet. Your shape is ' + k + '. Count the green right-angle marks and look at the ticks on the sides.'\"},\"geo\":{\"__fn\":\"function (P) {\\n  const n = P.length, sub = (a, b) => [a[0] - b[0], a[1] - b[1]], cr = (a, b) => a[0] * b[1] - a[1] * b[0], dt = (a, b) => a[0] * b[0] + a[1] * b[1];\\n  let area = 0; for (let i = 0; i < n; i++) area += cr(P[i], P[(i + 1) % n]);\\n  const len2 = P.map((p, i) => { const d = sub(P[(i + 1) % n], p); return dt(d, d); });\\n  const corner = P.map((p, i) => { const a = sub(p, P[(i + n - 1) % n]), b = sub(P[(i + 1) % n], p); return { c: cr(a, b), d: dt(a, b) }; });\\n  const straight = corner.some(k => k.c === 0);\\n  const ra = corner.map((k, i) => k.d === 0 && k.c !== 0 && Math.sign(k.c) === Math.sign(area) ? i : -1).filter(i => i >= 0);\\n  const segX = (a, b, c, d) => { const d1 = cr(sub(b, a), sub(c, a)), d2 = cr(sub(b, a), sub(d, a)), d3 = cr(sub(d, c), sub(a, c)), d4 = cr(sub(d, c), sub(b, c)); return d1 * d2 < 0 && d3 * d4 < 0; };\\n  let cross = false;\\n  for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) { if (i === 0 && j === n - 1) continue; if (segX(P[i], P[(i + 1) % n], P[j], P[(j + 1) % n])) cross = true; }\\n  const dup = new Set(P.map(p => p.join(','))).size < n;\\n  return { area: Math.abs(area) / 2, len2, ra, straight, cross, dup, ok: !straight && !cross && !dup && area !== 0 };\\n}\"}}), document.getElementById('g5-s602')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Check for a right angle with the corner of a page. Check side lengths by counting grid squares or with a ruler.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Is this shape a square?<svg viewBox=\"0 0 132 132\" style=\"width:132px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"shape\"><polygon points=\"66,14 118,66 66,118 14,66\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
     "options": [
      "No: it stands on a corner.",
      "No: it is a rectangle.",
      "No: it has no right angles.",
      "Yes: it has 4 equal sides and 4 right angles."
     ],
     "answer": 3,
     "topic": "Squares and rectangles"
    },
    {
     "type": "mc",
     "text": "How are a square and a rectangle the same?",
     "options": [
      "Both have 5 sides.",
      "Both have a curved side.",
      "Both have 4 right angles.",
      "Both have all sides the same length."
     ],
     "answer": 2,
     "topic": "Squares and rectangles"
    },
    {
     "type": "mc",
     "text": "How is a rectangle (that is not a square) different from a square?",
     "options": [
      "It has 3 sides.",
      "It has more corners.",
      "Not all its sides are the same length.",
      "It has no right angles."
     ],
     "answer": 2,
     "topic": "Squares and rectangles"
    },
    {
     "type": "mc",
     "text": "What is the best name for this shape?<svg viewBox=\"0 0 158 106\" style=\"width:158px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"shape\"><polygon points=\"40,14 144,14 118,92 14,92\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
     "options": [
      "rectangle",
      "quadrilateral",
      "pentagon",
      "square"
     ],
     "answer": 1,
     "topic": "Squares and rectangles"
    },
    {
     "type": "input",
     "text": "A rectangle is 8 cm long and 5 cm wide. What is the total length of all its sides, in cm?",
     "answer": "26",
     "topic": "Squares and rectangles"
    },
    {
     "type": "input",
     "text": "One side of a square is 7 cm. What is the total length of all its sides, in cm?",
     "answer": "28",
     "topic": "Squares and rectangles"
    },
    {
     "type": "input",
     "text": "How many right angles does this quadrilateral have?<svg viewBox=\"0 0 158 106\" style=\"width:158px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"quadrilateral\"><polygon points=\"14,14 92,14 144,92 14,92\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
     "answer": "2",
     "topic": "Squares and rectangles"
    },
    {
     "type": "mc",
     "text": "Lindiwe has 4 sticks: 6 cm, 6 cm, 9 cm and 9 cm. She lays them to make a shape with 4 right angles. Which shape is it?",
     "options": [
      "rectangle",
      "square",
      "pentagon",
      "triangle"
     ],
     "answer": 0,
     "topic": "Squares and rectangles"
    }
   ]
  },
  {
   "id": 603,
   "chapter": 6,
   "name": "Angles",
   "fullName": "Right angles, and angles smaller or bigger than a right angle",
   "lesson": {
    "heading": "Right angles, and angles smaller or bigger than a right angle",
    "sub": "Chapter 6 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/paper.webp\" srcset=\"/assets/stickers/paper@2x.webp 2x\" alt=\"\"><p>An <strong>angle</strong> shows how much something has <strong>turned</strong> between two arms. A <strong>right angle</strong> is a quarter turn. The corner of a page is a right angle, so you can use it to test other angles.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Three kinds of angle (Grade 5)</div><p>We do not measure angles with numbers yet. We compare them with a right angle:<br><span style=\"display:inline-block;text-align:center;margin:4px 6px;vertical-align:top;width:116px\"><svg viewBox=\"0 0 140 140\" style=\"width:110px;display:inline-block;margin:4px 8px;vertical-align:middle\" role=\"img\" aria-label=\"smaller\"><line x1=\"70\" y1=\"70\" x2=\"128.0\" y2=\"70.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"70\" x2=\"111.0\" y2=\"29.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M88.0 70.0 A18 18 0 0 0 82.7 57.3\" fill=\"none\" stroke=\"#9ed43c\" stroke-width=\"2.5\"/></svg><br><span style=\"font-size:15px\">smaller than a right angle</span></span><span style=\"display:inline-block;text-align:center;margin:4px 6px;vertical-align:top;width:116px\"><svg viewBox=\"0 0 140 140\" style=\"width:110px;display:inline-block;margin:4px 8px;vertical-align:middle\" role=\"img\" aria-label=\"right angle\"><line x1=\"70\" y1=\"70\" x2=\"128.0\" y2=\"70.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"70\" x2=\"70.0\" y2=\"12.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><polyline points=\"88.0,70.0 88.0,52.0 70.0,52.0\" fill=\"none\" stroke=\"#9ed43c\" stroke-width=\"2.5\"/></svg><br><span style=\"font-size:15px\">a right angle</span></span><span style=\"display:inline-block;text-align:center;margin:4px 6px;vertical-align:top;width:116px\"><svg viewBox=\"0 0 140 140\" style=\"width:110px;display:inline-block;margin:4px 8px;vertical-align:middle\" role=\"img\" aria-label=\"bigger\"><line x1=\"70\" y1=\"70\" x2=\"128.0\" y2=\"70.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"70\" x2=\"29.0\" y2=\"29.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M88.0 70.0 A18 18 0 0 0 57.3 57.3\" fill=\"none\" stroke=\"#9ed43c\" stroke-width=\"2.5\"/></svg><br><span style=\"font-size:15px\">bigger than a right angle</span></span></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Using a paper corner</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Fold any piece of paper in half, then in half again. The folded corner is a right angle.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Put the corner on the angle with one edge along one arm. If the other arm is <strong>inside</strong> the paper, the angle is smaller. If it is <strong>outside</strong>, the angle is bigger.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>The hands of a clock at 3 o'clock make a right angle. At 1 o'clock the angle is smaller; at 5 o'clock it is bigger.</span></div></div><div class=\"g4-sim\" id=\"g5-s603\"><h4>🎮 Angle Turner</h4><p class=\"how\">Open or close the angle. Use the paper corner to compare it with a right angle.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:22px\"></div><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 300\" style=\"touch-action:none;max-width:340px\" role=\"img\" aria-label=\"an angle with two arms\"></svg></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-t=\"15\" aria-label=\"open a lot\" style=\"min-width:58px;font-size:20px\">↺↺</button><button class=\"g4-btn ghost\" data-t=\"5\" aria-label=\"open a little\" style=\"min-width:58px;font-size:20px\">↺</button><button class=\"g4-btn ghost\" data-t=\"-5\" aria-label=\"close a little\" style=\"min-width:58px;font-size:20px\">↻</button><button class=\"g4-btn ghost\" data-t=\"-15\" aria-label=\"close a lot\" style=\"min-width:58px;font-size:20px\">↻↻</button></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"corner\" aria-pressed=\"false\">📄 Paper corner</button><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, pt } = window.G4;\n  const svg = q(root, 'svg'), task = q(root, 'task'), out = q(root, 'out'), corner = q(root, 'corner');\n  let base = 0, deg = 30, tk = 'right', show = false, drag = false;\n  const C = [200, 150], R = 120, rad = Math.PI / 180, f = v => v.toFixed(1);\n  function draw() {\n    const a1 = -base * rad, a2 = -(base + deg) * rad;\n    const e1 = [C[0] + R * Math.cos(a1), C[1] + R * Math.sin(a1)], e2 = [C[0] + R * Math.cos(a2), C[1] + R * Math.sin(a2)];\n    const ar = 34, s1 = [C[0] + ar * Math.cos(a1), C[1] + ar * Math.sin(a1)], s2 = [C[0] + ar * Math.cos(a2), C[1] + ar * Math.sin(a2)];\n    let s = '';\n    if (show) { // paper corner: a quarter turn from the fixed arm\n      const b = -(base + 90) * rad, k = 92, p1 = [C[0] + k * Math.cos(a1), C[1] + k * Math.sin(a1)], p3 = [C[0] + k * Math.cos(b), C[1] + k * Math.sin(b)];\n      s += '<polygon points=\"' + C.join(',') + ' ' + f(p1[0]) + ',' + f(p1[1]) + ' ' + f(p1[0] + p3[0] - C[0]) + ',' + f(p1[1] + p3[1] - C[1]) + ' ' + f(p3[0]) + ',' + f(p3[1]) + '\" fill=\"rgba(255,255,255,.12)\" stroke=\"#fff\" stroke-width=\"2\" stroke-dasharray=\"7 5\"/>';\n    }\n    s += deg === 90 ? '<polyline points=\"' + f(s1[0]) + ',' + f(s1[1]) + ' ' + f(s1[0] + s2[0] - C[0]) + ',' + f(s1[1] + s2[1] - C[1]) + ' ' + f(s2[0]) + ',' + f(s2[1]) + '\" fill=\"none\" stroke=\"#9ed43c\" stroke-width=\"4\"/>'\n      : '<path d=\"M' + f(s1[0]) + ' ' + f(s1[1]) + ' A' + ar + ' ' + ar + ' 0 0 0 ' + f(s2[0]) + ' ' + f(s2[1]) + '\" fill=\"none\" stroke=\"#9ed43c\" stroke-width=\"4\"/>';\n    s += '<line x1=\"' + C[0] + '\" y1=\"' + C[1] + '\" x2=\"' + f(e1[0]) + '\" y2=\"' + f(e1[1]) + '\" stroke=\"#e2e8f0\" stroke-width=\"7\" stroke-linecap=\"round\"/>';\n    s += '<line x1=\"' + C[0] + '\" y1=\"' + C[1] + '\" x2=\"' + f(e2[0]) + '\" y2=\"' + f(e2[1]) + '\" stroke=\"#fbbf24\" stroke-width=\"7\" stroke-linecap=\"round\"/><circle data-h=\"1\" cx=\"' + f(e2[0]) + '\" cy=\"' + f(e2[1]) + '\" r=\"16\" fill=\"rgba(251,191,36,.45)\" stroke=\"#fbbf24\" stroke-width=\"2\" style=\"cursor:grab;touch-action:none\"/><circle cx=\"' + C[0] + '\" cy=\"' + C[1] + '\" r=\"7\" fill=\"#fff\"/>';\n    svg.innerHTML = s;\n    corner.setAttribute('aria-pressed', show);\n  }\n  function fresh() {\n    tk = ['right', 'small', 'big'][rnd(0, 2)]; base = rnd(0, 23) * 15; deg = [30, 45, 60, 120, 135, 150].filter(d => (tk === 'small' ? d > 90 : tk === 'big' ? d < 90 : true))[rnd(0, 2)];\n    show = false; task.textContent = L.task[tk]; draw(); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function setDeg(d) { deg = Math.max(5, Math.min(175, d)); draw(); }\n  svg.addEventListener('pointerdown', e => { if (e.target.closest('[data-h]')) { drag = true; svg.setPointerCapture(e.pointerId); e.preventDefault(); } });\n  svg.addEventListener('pointermove', e => {\n    if (!drag) return; const p = pt(svg, e);\n    let a = Math.atan2(-(p.y - C[1]), p.x - C[0]) / rad - base; a = ((a % 360) + 360) % 360;\n    if (a > 180) a = a > 270 ? 5 : 175;\n    setDeg(Math.round(a / 5) * 5);\n  });\n  svg.addEventListener('pointerup', () => { drag = false; });\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.t) return setDeg(deg + +b.dataset.t);\n    if (b.dataset.k === 'corner') { show = !show; return draw(); }\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.k !== 'check') return;\n    const k = deg === 90 ? 'right' : deg < 90 ? 'small' : 'big';\n    show = true; draw();\n    out.className = 'g4-out ' + (k === tk ? 'good' : 'bad');\n    out.innerHTML = (k === tk ? L.good : L.bad) + ' ' + L.is[k];\n  });\n  fresh();\n})(__rev({\"ask\":\"Turn the yellow arm with the buttons or drag its end. Then tap Check.\",\"task\":{\"right\":\"Make a right angle.\",\"small\":\"Make an angle smaller than a right angle.\",\"big\":\"Make an angle bigger than a right angle.\"},\"good\":\"Correct!\",\"bad\":\"Not yet.\",\"is\":{\"right\":\"This is a right angle: a quarter turn. The paper corner fits exactly.\",\"small\":\"This angle is smaller than a right angle: the yellow arm is inside the paper corner.\",\"big\":\"This angle is bigger than a right angle: the yellow arm is outside the paper corner.\"}}), document.getElementById('g5-s603')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>The length of the arms does not change the angle. Only the turn between them counts.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "A right angle is the same as …",
     "options": [
      "a half turn",
      "a full turn",
      "a three-quarter turn",
      "a quarter turn"
     ],
     "answer": 3,
     "topic": "Angles"
    },
    {
     "type": "mc",
     "text": "Compare this angle with a right angle.<svg viewBox=\"0 0 140 140\" style=\"width:110px;display:inline-block;margin:4px 8px;vertical-align:middle\" role=\"img\" aria-label=\"angle\"><line x1=\"70\" y1=\"70\" x2=\"124.5\" y2=\"89.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"70\" x2=\"122.6\" y2=\"45.5\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M86.9 76.2 A18 18 0 0 0 86.3 62.4\" fill=\"none\" stroke=\"#9ed43c\" stroke-width=\"2.5\"/></svg>",
     "options": [
      "a right angle",
      "bigger than a right angle",
      "a straight line",
      "smaller than a right angle"
     ],
     "answer": 3,
     "topic": "Angles"
    },
    {
     "type": "mc",
     "text": "Compare this angle with a right angle.<svg viewBox=\"0 0 140 140\" style=\"width:110px;display:inline-block;margin:4px 8px;vertical-align:middle\" role=\"img\" aria-label=\"angle\"><line x1=\"70\" y1=\"70\" x2=\"15.5\" y2=\"50.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"70\" x2=\"94.5\" y2=\"122.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M53.1 63.8 A18 18 0 0 0 77.6 86.3\" fill=\"none\" stroke=\"#9ed43c\" stroke-width=\"2.5\"/></svg>",
     "options": [
      "smaller than a right angle",
      "a right angle",
      "bigger than a right angle",
      "a straight line"
     ],
     "answer": 2,
     "topic": "Angles"
    },
    {
     "type": "mc",
     "text": "Compare this angle with a right angle.<svg viewBox=\"0 0 140 140\" style=\"width:110px;display:inline-block;margin:4px 8px;vertical-align:middle\" role=\"img\" aria-label=\"angle\"><line x1=\"70\" y1=\"70\" x2=\"99.0\" y2=\"120.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"70\" x2=\"120.2\" y2=\"41.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><polyline points=\"79.0,85.6 94.6,76.6 85.6,61.0\" fill=\"none\" stroke=\"#9ed43c\" stroke-width=\"2.5\"/></svg>",
     "options": [
      "smaller than a right angle",
      "a right angle",
      "bigger than a right angle",
      "a straight line"
     ],
     "answer": 1,
     "topic": "Angles"
    },
    {
     "type": "input",
     "text": "How many right angles make a half turn?",
     "answer": "2",
     "topic": "Angles"
    },
    {
     "type": "mc",
     "text": "Which of these has an angle smaller than a right angle?",
     "options": [
      "the tip of a slice of pizza",
      "the corner of a page",
      "the corner of a door",
      "the corner of a book"
     ],
     "answer": 0,
     "topic": "Angles"
    },
    {
     "type": "mc",
     "text": "What angle do the hands of a clock make at 3 o'clock?",
     "options": [
      "a right angle",
      "bigger than a right angle",
      "a straight line",
      "smaller than a right angle"
     ],
     "answer": 0,
     "topic": "Angles"
    },
    {
     "type": "input",
     "text": "The minute hand starts at 12. How many right angles does it turn through by quarter to (45 minutes later)?",
     "answer": "3",
     "topic": "Angles"
    }
   ]
  },
  {
   "id": 604,
   "chapter": 6,
   "name": "Shapes on grid paper",
   "fullName": "Drawing 2-D shapes on grid paper",
   "lesson": {
    "heading": "Drawing 2-D shapes on grid paper",
    "sub": "Chapter 6 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/wooden-chair.webp\" srcset=\"/assets/stickers/wooden-chair@2x.webp 2x\" alt=\"\"><p>Grid paper and dotty paper help you draw shapes neatly. Put every corner on a dot and use a ruler for the sides. Sides along the grid lines meet at <strong>right angles</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Planning a shape</div><p>Decide how many <strong>sides</strong> the shape needs, and how many <strong>right angles</strong>. Draw one side at a time from dot to dot, and finish where you started.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Two shapes on grid paper</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 116 138\" style=\"width:100px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"pentagon\"><polygon points=\"14,58 58,14 102,58 102,124 14,124\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polyline points=\"49.5,22.5 58.0,31.0 66.5,22.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"102.0,112.0 90.0,112.0 90.0,124.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"26.0,124.0 26.0,112.0 14.0,112.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/></svg>This house shape is a <strong>pentagon</strong>. The 2 bottom corners and the top corner are right angles; the 2 roof corners are bigger. So it has <strong>3</strong> right angles.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><svg viewBox=\"0 0 116 116\" style=\"width:100px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"hexagon\"><polygon points=\"14,14 58,14 58,58 102,58 102,102 14,102\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polyline points=\"14.0,26.0 26.0,26.0 26.0,14.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"46.0,14.0 46.0,26.0 58.0,26.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"90.0,58.0 90.0,70.0 102.0,70.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"102.0,90.0 90.0,90.0 90.0,102.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"26.0,102.0 26.0,90.0 14.0,90.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/></svg>An L shape is a <strong>hexagon</strong> with 5 right angles. The inside corner is bigger than a right angle.</span></div></div><div class=\"g4-sim\" id=\"g5-s604\"><h4>🎮 Geoboard</h4><p class=\"how\">Draw the shape in the task with straight sides from dot to dot.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:22px\"></div><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 310\" role=\"img\" aria-label=\"dotty grid paper\"></svg></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"undo\">↶ Undo</button><button class=\"g4-btn ghost\" data-k=\"clear\">Clear</button></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4;\n  const svg = q(root, 'svg'), task = q(root, 'task'), out = q(root, 'out');\n  const S = 45, X0 = 20, Y0 = 20, COLS = 9, ROWS = 7;\n  const geo = L.geo; // passed in from exports.geo by gen_ch6.js\n  const TASKS = [{ k: 't1', n: 3, ra: 1 }, { k: 'sq', n: 4, sq: 1 }, { k: 'rect', n: 4, rect: 1 }, { k: 'q0', n: 4, ra: 0 }, { k: 'p2', n: 5, ra: 2 }, { k: 'p0', n: 5, ra: 0 }, { k: 'h', n: 6 }, { k: 'h5', n: 6, ra: 5 }, { k: 'hept', n: 7 }];\n  let P = [], closed = false, T = TASKS[0];\n  function draw() {\n    let s = '';\n    if (P.length) {\n      const Q = P.map(p => [X0 + p[0] * S, Y0 + p[1] * S]);\n      s += closed ? '<polygon points=\"' + Q.map(p => p.join(',')).join(' ') + '\" fill=\"rgba(158,212,60,.2)\" stroke=\"#e2e8f0\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/>'\n        : '<polyline points=\"' + Q.map(p => p.join(',')).join(' ') + '\" fill=\"none\" stroke=\"#e2e8f0\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/>';\n      if (closed) {\n        const g = geo(P), n = P.length;\n        if (g.ok) g.ra.forEach(i => {\n          const c = Q[i], a = Q[(i + n - 1) % n], b = Q[(i + 1) % n], k = 18, la = Math.hypot(a[0] - c[0], a[1] - c[1]), lb = Math.hypot(b[0] - c[0], b[1] - c[1]);\n          const p1 = [c[0] + (a[0] - c[0]) / la * k, c[1] + (a[1] - c[1]) / la * k], p3 = [c[0] + (b[0] - c[0]) / lb * k, c[1] + (b[1] - c[1]) / lb * k];\n          s += '<polyline points=\"' + [p1, [p1[0] + p3[0] - c[0], p1[1] + p3[1] - c[1]], p3].map(p => p.map(v => v.toFixed(1)).join(',')).join(' ') + '\" fill=\"none\" stroke=\"#9ed43c\" stroke-width=\"3\"/>';\n        });\n      }\n    }\n    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {\n      const i = P.findIndex(p => p[0] === x && p[1] === y);\n      s += '<circle data-x=\"' + x + '\" data-y=\"' + y + '\" cx=\"' + (X0 + x * S) + '\" cy=\"' + (Y0 + y * S) + '\" r=\"' + (i >= 0 ? 9 : 5) + '\" fill=\"' + (i === 0 && !closed && P.length > 2 ? '#fbbf24' : i >= 0 ? '#9ed43c' : 'rgba(226,232,240,.5)') + '\"/><circle data-x=\"' + x + '\" data-y=\"' + y + '\" cx=\"' + (X0 + x * S) + '\" cy=\"' + (Y0 + y * S) + '\" r=\"20\" fill=\"transparent\" style=\"cursor:pointer\"/>';\n    }\n    svg.innerHTML = s;\n  }\n  function fresh() { T = TASKS[rnd(0, TASKS.length - 1)]; P = []; closed = false; task.textContent = L.task[T.k]; draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    if (!closed) { out.className = 'g4-out bad'; out.innerHTML = L.notClosed; return; }\n    const g = geo(P), n = P.length;\n    if (!g.ok) { out.className = 'g4-out bad'; out.innerHTML = g.straight ? L.straight : L.crossing; return; }\n    const probs = [];\n    if (n !== T.n) probs.push(L.sides(n, T.n));\n    if (T.ra !== undefined && g.ra.length !== T.ra) probs.push(L.rights(g.ra.length, T.ra));\n    if ((T.sq || T.rect) && g.ra.length !== 4) probs.push(L.rights(g.ra.length, 4));\n    const eq = g.len2.every(l => l === g.len2[0]);\n    if (T.sq && g.ra.length === 4 && !eq) probs.push(L.notEqual);\n    if (T.rect && g.ra.length === 4 && eq) probs.push(L.isSquare);\n    out.className = 'g4-out ' + (probs.length ? 'bad' : 'good');\n    out.innerHTML = probs.length ? probs.join(' ') : L.good(g.ra.length);\n  }\n  root.addEventListener('click', e => {\n    const d = e.target.closest('[data-x]');\n    if (d && !closed) {\n      const p = [+d.dataset.x, +d.dataset.y];\n      if (P.length > 2 && p[0] === P[0][0] && p[1] === P[0][1]) closed = true;\n      else if (!P.some(o => o[0] === p[0] && o[1] === p[1])) P.push(p);\n      draw(); if (closed) check(); return;\n    }\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.k === 'undo') { if (closed) closed = false; else P.pop(); draw(); }\n    else if (b.dataset.k === 'clear') { P = []; closed = false; draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }\n    else if (b.dataset.k === 'check') check();\n    else if (b.dataset.k === 'new') fresh();\n  });\n  fresh();\n})(__rev({\"ask\":\"Tap dots to draw the sides. Tap the first dot again to close the shape.\",\"task\":{\"t1\":\"Draw a triangle with a right angle.\",\"sq\":\"Draw a square.\",\"rect\":\"Draw a rectangle that is not a square.\",\"q0\":\"Draw a quadrilateral with no right angles.\",\"p2\":\"Draw a pentagon with exactly 2 right angles.\",\"p0\":\"Draw a pentagon with no right angles.\",\"h\":\"Draw a hexagon.\",\"h5\":\"Draw a hexagon with 5 right angles.\",\"hept\":\"Draw a heptagon.\"},\"notClosed\":\"Close the shape first: tap the yellow starting dot.\",\"straight\":\"One of your corners is not a real corner: the two sides go on in a straight line. Undo and try another dot.\",\"crossing\":\"Two of your sides cross. Undo and try again.\",\"sides\":{\"__fn\":\"(n, w) => 'Your shape has ' + n + ' sides; you need ' + w + '.'\"},\"rights\":{\"__fn\":\"(n, w) => 'It has ' + n + ' right angle' + (n === 1 ? '' : 's') + '; you need ' + w + '.'\"},\"notEqual\":\"The sides are not all the same length.\",\"isSquare\":\"All four sides are equal, so this is a square.\",\"good\":{\"__fn\":\"n => 'Correct! Well drawn. ' + (n ? 'Green marks show its ' + n + ' right angle' + (n === 1 ? '' : 's') + '.' : 'It has no right angles.')\"},\"geo\":{\"__fn\":\"function (P) {\\n  const n = P.length, sub = (a, b) => [a[0] - b[0], a[1] - b[1]], cr = (a, b) => a[0] * b[1] - a[1] * b[0], dt = (a, b) => a[0] * b[0] + a[1] * b[1];\\n  let area = 0; for (let i = 0; i < n; i++) area += cr(P[i], P[(i + 1) % n]);\\n  const len2 = P.map((p, i) => { const d = sub(P[(i + 1) % n], p); return dt(d, d); });\\n  const corner = P.map((p, i) => { const a = sub(p, P[(i + n - 1) % n]), b = sub(P[(i + 1) % n], p); return { c: cr(a, b), d: dt(a, b) }; });\\n  const straight = corner.some(k => k.c === 0);\\n  const ra = corner.map((k, i) => k.d === 0 && k.c !== 0 && Math.sign(k.c) === Math.sign(area) ? i : -1).filter(i => i >= 0);\\n  const segX = (a, b, c, d) => { const d1 = cr(sub(b, a), sub(c, a)), d2 = cr(sub(b, a), sub(d, a)), d3 = cr(sub(d, c), sub(a, c)), d4 = cr(sub(d, c), sub(b, c)); return d1 * d2 < 0 && d3 * d4 < 0; };\\n  let cross = false;\\n  for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) { if (i === 0 && j === n - 1) continue; if (segX(P[i], P[(i + 1) % n], P[j], P[(j + 1) % n])) cross = true; }\\n  const dup = new Set(P.map(p => p.join(','))).size < n;\\n  return { area: Math.abs(area) / 2, len2, ra, straight, cross, dup, ok: !straight && !cross && !dup && area !== 0 };\\n}\"}}), document.getElementById('g5-s604')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>A tilted side (going 1 across and 2 up, say) can still make a right angle with another tilted side. Test with a page corner.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "How many right angles does this pentagon have?<svg viewBox=\"0 0 132 132\" style=\"width:132px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"pentagon\"><polygon points=\"14,40 66,14 118,40 118,118 14,118\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
     "answer": "2",
     "topic": "Shapes on grid paper"
    },
    {
     "type": "input",
     "text": "How many right angles does this hexagon have?<svg viewBox=\"0 0 158 158\" style=\"width:158px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"hexagon\"><polygon points=\"14,14 92,14 92,66 144,118 144,144 14,144\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
     "answer": "4",
     "topic": "Shapes on grid paper"
    },
    {
     "type": "input",
     "text": "On grid paper, Sipho draws a rectangle 5 squares long and 3 squares wide. How many small squares are inside it?",
     "answer": "15",
     "topic": "Shapes on grid paper"
    },
    {
     "type": "mc",
     "text": "Which shape can NOT be drawn with all its corners on grid dots and straight sides?",
     "options": [
      "square",
      "rectangle",
      "hexagon",
      "circle"
     ],
     "answer": 3,
     "topic": "Shapes on grid paper"
    },
    {
     "type": "mc",
     "text": "Which sentence describes this triangle?<svg viewBox=\"0 0 132 106\" style=\"width:132px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"triangle\"><polygon points=\"14,14 14,92 118,92\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
     "options": [
      "It has no right angles.",
      "It has two right angles.",
      "It has one right angle.",
      "It has three right angles."
     ],
     "answer": 2,
     "topic": "Shapes on grid paper"
    },
    {
     "type": "mc",
     "text": "A shape on grid paper has 6 straight sides and 5 right angles. What is it?",
     "options": [
      "pentagon",
      "hexagon",
      "heptagon",
      "quadrilateral"
     ],
     "answer": 1,
     "topic": "Shapes on grid paper"
    },
    {
     "type": "input",
     "text": "How many dots does Ayanda use for the corners when she draws a heptagon?",
     "answer": "7",
     "topic": "Shapes on grid paper"
    },
    {
     "type": "input",
     "text": "Zola draws a square with sides of 4 grid squares. She makes two opposite sides 2 squares longer to get a rectangle. What is the total length of all the rectangle's sides, in grid squares?",
     "answer": "20",
     "topic": "Shapes on grid paper"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 6,
  "chapterName": "2-D Shapes and Angles",
  "topics": [
   {
    "name": "Naming 2-D shapes",
    "questions": [
     {
      "num": "1",
      "text": "How many sides does each shape have?",
      "parts": [
       {
        "label": "a)",
        "text": "a pentagon",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "a heptagon",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "a quadrilateral",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "a hexagon",
        "marks": 1
       }
      ]
     },
     {
      "num": "2",
      "text": "Look at these shapes: circle, square, semicircle, hexagon, oval, triangle, heptagon.",
      "parts": [
       {
        "label": "a)",
        "text": "How many of them have only straight sides?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "How many of them have at least one curved side?",
        "marks": 1
       }
      ]
     },
     {
      "num": "3",
      "text": "Draw a heptagon whose sides are not all the same length. Mark its vertices with dots.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     },
     {
      "num": "4",
      "text": "A pattern has 4 hexagons and 3 heptagons. How many sides is that altogether?",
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
    "name": "Squares and rectangles",
    "questions": [
     {
      "num": "5",
      "text": "Fill in the missing numbers.",
      "parts": [
       {
        "label": "a)",
        "text": "A square has ? right angles.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "A rectangle has ? right angles.",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "A square has ? sides of the same length.",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "A rectangle that is not a square has ? pairs of equal sides.",
        "marks": 1
       }
      ]
     },
     {
      "num": "6",
      "text": "A rectangle has sides of 12 cm and 7 cm.",
      "parts": [
       {
        "label": "a)",
        "text": "What is the total length of all its sides?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "How much longer is a long side than a short side?",
        "marks": 1
       }
      ]
     },
     {
      "num": "7",
      "text": "On grid paper, draw a quadrilateral with exactly one right angle. Mark the right angle.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     },
     {
      "num": "8",
      "text": "Explain why a square is also a rectangle.",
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
    "name": "Angles",
    "questions": [
     {
      "num": "9",
      "text": "Write = for a right angle, < for an angle smaller than a right angle and > for an angle bigger than a right angle.",
      "parts": [
       {
        "label": "a)",
        "text": "the corner of a page",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "the tip of a slice of pizza",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "the hands of a clock at 2 o'clock",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "the hands of a clock at 5 o'clock",
        "marks": 1
       },
       {
        "label": "e)",
        "text": "the hands of a clock at 9 o'clock",
        "marks": 1
       }
      ]
     },
     {
      "num": "10",
      "text": "How many right angles are there in:",
      "parts": [
       {
        "label": "a)",
        "text": "a half turn?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "a full turn?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "a three-quarter turn?",
        "marks": 1
       }
      ]
     },
     {
      "num": "11",
      "text": "Fold a piece of paper to make a right-angle tester. Find one angle in the classroom that is smaller than a right angle and one that is bigger. Draw and label them.",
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
    "name": "Shapes on grid paper",
    "questions": [
     {
      "num": "12",
      "text": "Use grid paper.",
      "parts": [
       {
        "label": "a)",
        "text": "Draw a rectangle 6 squares long and 2 squares wide. How many small squares are inside it?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Draw a square with sides of 3 squares. How many small squares are inside it?",
        "marks": 2
       }
      ]
     },
     {
      "num": "13",
      "text": "Draw these shapes on grid paper. Mark every right angle with a small square.",
      "parts": [
       {
        "label": "a)",
        "text": "a triangle with one right angle",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "a hexagon with 5 right angles",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "a pentagon with no right angles",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "a heptagon",
        "marks": 2
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 6,
  "chapterName": "Chapter 6 — 2-D Shapes and Angles",
  "topics": [
   {
    "name": "Naming 2-D shapes",
    "answers": [
     {
      "num": "Q1a",
      "ans": "5",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "7",
      "note": ""
     },
     {
      "num": "Q1c",
      "ans": "4",
      "note": ""
     },
     {
      "num": "Q1d",
      "ans": "6",
      "note": ""
     },
     {
      "num": "Q2a",
      "ans": "4",
      "note": "square, hexagon, triangle, heptagon"
     },
     {
      "num": "Q2b",
      "ans": "3",
      "note": "circle, semicircle, oval"
     },
     {
      "num": "Q3",
      "ans": "—",
      "note": "any closed shape with 7 straight sides and 7 vertices"
     },
     {
      "num": "Q4",
      "ans": "45",
      "note": "4 × 6 + 3 × 7 = 24 + 21"
     }
    ]
   },
   {
    "name": "Squares and rectangles",
    "answers": [
     {
      "num": "Q5a",
      "ans": "4",
      "note": ""
     },
     {
      "num": "Q5b",
      "ans": "4",
      "note": ""
     },
     {
      "num": "Q5c",
      "ans": "4",
      "note": ""
     },
     {
      "num": "Q5d",
      "ans": "2",
      "note": ""
     },
     {
      "num": "Q6a",
      "ans": "38 cm",
      "note": "12 + 7 + 12 + 7"
     },
     {
      "num": "Q6b",
      "ans": "5 cm",
      "note": "12 − 7"
     },
     {
      "num": "Q7",
      "ans": "—",
      "note": "any 4-sided shape with one corner exactly on the grid lines at a right angle and no other right angles"
     },
     {
      "num": "Q8",
      "ans": "—",
      "note": "it has 4 right angles and its opposite sides are equal, like every rectangle; its sides just happen to be all equal"
     }
    ]
   },
   {
    "name": "Angles",
    "answers": [
     {
      "num": "Q9a",
      "ans": "=",
      "note": ""
     },
     {
      "num": "Q9b",
      "ans": "<",
      "note": ""
     },
     {
      "num": "Q9c",
      "ans": "<",
      "note": "less than a quarter of the way around"
     },
     {
      "num": "Q9d",
      "ans": ">",
      "note": "more than a quarter turn (but less than half)"
     },
     {
      "num": "Q9e",
      "ans": "=",
      "note": "9 to 12 is a quarter turn"
     },
     {
      "num": "Q10a",
      "ans": "2",
      "note": ""
     },
     {
      "num": "Q10b",
      "ans": "4",
      "note": ""
     },
     {
      "num": "Q10c",
      "ans": "3",
      "note": ""
     },
     {
      "num": "Q11",
      "ans": "—",
      "note": "e.g. smaller: tip of a pair of open scissors; bigger: an open book lying flat-ish, a door opened wide"
     }
    ]
   },
   {
    "name": "Shapes on grid paper",
    "answers": [
     {
      "num": "Q12a",
      "ans": "12",
      "note": "2 × 6"
     },
     {
      "num": "Q12b",
      "ans": "9",
      "note": "3 × 3"
     },
     {
      "num": "Q13a",
      "ans": "—",
      "note": "two sides along grid lines meet at the right angle"
     },
     {
      "num": "Q13b",
      "ans": "—",
      "note": "an L shape"
     },
     {
      "num": "Q13c",
      "ans": "—",
      "note": "e.g. a pentagon with tilted sides; no corner fits a page corner exactly"
     },
     {
      "num": "Q13d",
      "ans": "—",
      "note": "7 straight sides, 7 corners on dots"
     }
    ]
   }
  ]
 }
});
