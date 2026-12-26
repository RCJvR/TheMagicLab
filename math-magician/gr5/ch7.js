// Math Magician — Grade 5, Chapter 7 (Length, Mass, Capacity and Temperature)
// Generated from one bilingual source (scripts/math-gr5/gen_ch7.js); edit both languages there.
MathMagician.registerChapter(7, {
 "topics": [
  {
   "id": 701,
   "chapter": 7,
   "name": "Length",
   "fullName": "Length: mm, cm, m and km",
   "lesson": {
    "heading": "Length: mm, cm, m and km",
    "sub": "Chapter 7 · Topic 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/giraffe.webp\" srcset=\"/assets/stickers/giraffe@2x.webp 2x\" alt=\"\"><p>We measure short lengths in <strong>millimetres (mm)</strong> and <strong>centimetres (cm)</strong>, longer lengths in <strong>metres (m)</strong> and distances in <strong>kilometres (km)</strong>. Use a ruler, a metre stick, a tape measure or a trundle wheel.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Converting</div><p>10 mm = 1 cm · 100 cm = 1 m · 1&nbsp;000 m = 1 km<br>×10: cm → mm · ×100: m → cm · ×1&nbsp;000: km → m. Go back with ÷.<br>We do not use decimals yet, so we write mixed units: 526 cm = <strong>5 m 26 cm</strong>, or fractions: 35 mm = 3 cm 5 mm = <strong>3 ½ cm</strong>; 4 ½ km = <strong>4&nbsp;500 m</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Choose the unit and the instrument</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A nail: <strong>mm</strong>, with a ruler.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>A desk: <strong>cm</strong>, with a ruler or tape measure. A classroom: <strong>m</strong>, with a tape measure. A rugby field: <strong>m</strong>, with a trundle wheel.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>The distance to the next town: <strong>km</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s701\"><h4>🎮 Builder's Tape</h4><p class=\"how\">A long tape shows only the centimetres in big numbers. You must also know how many metres have been pulled out.</p><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 160\" role=\"img\" aria-label=\"part of a tape measure\"></svg></div><div class=\"g4-row\" style=\"font-size:20px;align-items:center\"><span style=\"white-space:nowrap\"><input class=\"g4-input\" data-k=\"m\" inputmode=\"numeric\" aria-label=\"metres\" style=\"width:52px\"> m <input class=\"g4-input\" data-k=\"c\" inputmode=\"numeric\" aria-label=\"centimetres\" style=\"width:60px\"> cm</span> <span style=\"white-space:nowrap\">= <input class=\"g4-input\" data-k=\"t\" inputmode=\"numeric\" aria-label=\"length in centimetres\" style=\"width:80px\"> cm</span></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const svg = q(root, 'svg'), out = q(root, 'out'), im = q(root, 'm'), ic = q(root, 'c'), it = q(root, 't');\n  let R = 0;\n  function draw() {\n    const P = 15, x0 = 20, start = R - 17; // cm at the left edge\n    let s = '<rect x=\"0\" y=\"40\" width=\"400\" height=\"74\" fill=\"#facc15\"/>';\n    for (let c = start; c <= start + 25; c++) {\n      const x = x0 + (c - start) * P, cm = ((c % 100) + 100) % 100, isM = cm === 0;\n      s += '<line x1=\"' + x + '\" y1=\"40\" x2=\"' + x + '\" y2=\"' + (40 + (isM ? 50 : c % 5 === 0 ? 30 : 16)) + '\" stroke=\"#111\" stroke-width=\"' + (isM ? 3.5 : c % 5 ? 1.5 : 2.5) + '\"/>';\n      if (c % 5 === 0 && !isM && x < 375) s += '<text x=\"' + x + '\" y=\"104\" font-size=\"19\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">' + cm + '</text>';\n      if (isM) s += '<text x=\"' + (x > 355 ? x - 5 : x + 4) + '\" y=\"106\" font-size=\"21\" font-weight=\"900\"' + (x > 355 ? ' text-anchor=\"end\"' : '') + ' fill=\"#dc2626\">' + (c / 100) + ' m</text>';\n      else if (c % 10 === 0 && x < 375) s += '<text x=\"' + (x + 3) + '\" y=\"82\" font-size=\"15\" font-weight=\"800\" fill=\"#dc2626\">' + Math.floor(c / 100) + 'm</text>';\n    }\n    const xa = x0 + 17 * P;\n    s += '<rect x=\"' + xa + '\" y=\"14\" width=\"140\" height=\"130\" fill=\"rgba(13,16,22,.7)\"/><line x1=\"' + xa + '\" y1=\"10\" x2=\"' + xa + '\" y2=\"148\" stroke=\"#22c55e\" stroke-width=\"4\"/><text x=\"' + (xa + 10) + '\" y=\"30\" font-size=\"17\" fill=\"#e2e8f0\">' + L.end + '</text>';\n    svg.innerHTML = s;\n  }\n  function fresh() {\n    R = rnd(1, 9) * 100 + rnd(3, 96);\n    [im, ic, it].forEach(i => { i.value = ''; i.style.borderColor = ''; });\n    draw(); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const m = Math.floor(R / 100), c = R % 100, okM = num(im.value) === m, okC = num(ic.value) === c, okT = num(it.value) === R;\n    [[im, okM], [ic, okC], [it, okT]].forEach(([i, ok]) => { i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; });\n    if (okM && okC && okT) { out.className = 'g4-out good'; out.innerHTML = L.good(m, c, R); }\n    else { out.className = 'g4-out bad'; out.innerHTML = !okM ? L.badM : !okC ? L.badC : L.badT(m); }\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"end\":\"end\",\"ask\":\"The tape is pulled out to the green line. Read the metres (the red labels) and the centimetres. Then write the whole length in centimetres.\",\"good\":{\"__fn\":\"(m, c, R) => 'Correct! ' + m + ' m ' + c + ' cm = ' + m + ' × 100 + ' + c + ' = ' + R + ' cm.'\"},\"badM\":\"Check the metres: look at the small red labels, or the big red metre mark.\",\"badC\":\"Check the centimetres: count on from the nearest number before the green line.\",\"badT\":{\"__fn\":\"m => 'Your metres and centimetres are right. Now: ' + m + ' m = ' + m + ' × 100 cm, then add the centimetres.'\"}}), document.getElementById('g5-s701')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>To compare lengths in different units, first change them to the same unit: 1 km 50 m = 1&nbsp;050 m, which is less than 1&nbsp;200 m.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Which unit would you use for the distance to the next town?",
     "options": [
      "km",
      "mm",
      "cm",
      "m"
     ],
     "answer": 0,
     "topic": "Length"
    },
    {
     "type": "mc",
     "text": "Which instrument is best for measuring the length of a rugby field?",
     "options": [
      "a kitchen scale",
      "a thermometer",
      "a ruler",
      "a trundle wheel"
     ],
     "answer": 3,
     "topic": "Length"
    },
    {
     "type": "input",
     "text": "4 m 78 cm = ? cm",
     "answer": "478",
     "topic": "Length"
    },
    {
     "type": "input",
     "text": "3 ½ km = ? m",
     "answer": "3 500",
     "topic": "Length"
    },
    {
     "type": "mc",
     "text": "62 mm is the same as …",
     "options": [
      "6 m 2 cm",
      "60 cm 2 mm",
      "6 cm 2 mm",
      "62 cm"
     ],
     "answer": 2,
     "topic": "Length"
    },
    {
     "type": "mc",
     "text": "Which is the longest?",
     "options": [
      "205 000 cm",
      "2 100 m",
      "2 km",
      "1 950 m"
     ],
     "answer": 1,
     "topic": "Length"
    },
    {
     "type": "input",
     "text": "A pencil is 11 cm 3 mm long. How long is it in millimetres?",
     "answer": "113",
     "topic": "Length"
    },
    {
     "type": "input",
     "text": "A ribbon is 5 m long. Nomvula cuts it into pieces of 25 cm each. How many pieces does she get?",
     "answer": "20",
     "topic": "Length"
    }
   ]
  },
  {
   "id": 702,
   "chapter": 7,
   "name": "Mass",
   "fullName": "Mass: grams and kilograms",
   "lesson": {
    "heading": "Mass: grams and kilograms",
    "sub": "Chapter 7 · Topic 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/scales.webp\" srcset=\"/assets/stickers/scales@2x.webp 2x\" alt=\"\"><p>Mass tells us how heavy something is. Light things are measured in <strong>grams (g)</strong>; heavier things in <strong>kilograms (kg)</strong>. <strong>1 kg = 1&nbsp;000 g</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Writing masses</div><p>We can write a mass in kilograms (5 kg), in grams (250 g), in both (3 kg 45 g) or with a fraction (2 ¾ kg = 2&nbsp;750 g). A bag that says <strong>2,5 kg</strong> holds 2 ½ kg = 2&nbsp;500 g.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Converting and solving</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>4&nbsp;250 g = 4&nbsp;000 g + 250 g = <strong>4 kg 250 g</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>1 ¼ kg = 1&nbsp;000 g + 250 g = <strong>1&nbsp;250 g</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Potatoes cost R15 per kilogram. 4 kg cost 4 × R15 = <strong>R60</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Making a recipe bigger or smaller</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A recipe for 5 people uses 200 g of pasta. For 20 people: <span class=\"math\">20 ÷ 5 = 4</span>, so you need 4 times as much: <span class=\"math\">4 × 200 = 800</span> <strong>g</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>For 1 person you need 5 times less: <span class=\"math\">200 ÷ 5 = 40</span> <strong>g</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s702\"><h4>🎮 Balance the Parcel</h4><p class=\"how\">A balance scale is level when both sides have the same mass.</p><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 220\" role=\"img\" aria-label=\"balance scale\"></svg></div><p data-k=\"pan\" style=\"font-size:17px;margin:2px 0;text-align:center\"></p><div class=\"g4-row\" data-k=\"pieces\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"undo\">↶ Take off</button></div><div class=\"g4-row\" style=\"font-size:20px;align-items:center\"><input class=\"g4-input\" data-k=\"kg\" inputmode=\"numeric\" aria-label=\"kg\" style=\"width:56px\"> kg <input class=\"g4-input\" data-k=\"g\" inputmode=\"numeric\" aria-label=\"grams\" style=\"width:72px\"> g</div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const svg = q(root, 'svg'), out = q(root, 'out'), ik = q(root, 'kg'), ig = q(root, 'g'), pan = q(root, 'pan');\n  const PIECES = [2000, 1000, 500, 200, 100, 50];\n  let X = 0, on = [];\n  const lab = v => v >= 1000 ? (v / 1000) + ' kg' : v + ' g';\n  function draw() {\n    const W = on.reduce((a, b) => a + b, 0), ang = W === X ? 0 : Math.sign(W - X) * Math.max(3, Math.min(8, Math.abs(W - X) / X * 20)), r = ang * Math.PI / 180;\n    // a hanging balance: beam turns about (200, 46); each pan hangs straight down from a beam end\n    let s = '<rect x=\"194\" y=\"46\" width=\"12\" height=\"160\" fill=\"#94a3b8\"/><rect x=\"150\" y=\"204\" width=\"100\" height=\"10\" rx=\"4\" fill=\"#94a3b8\"/>';\n    s += '<g transform=\"rotate(' + ang.toFixed(1) + ' 200 46)\"><rect x=\"50\" y=\"41\" width=\"300\" height=\"10\" rx=\"5\" fill=\"#e2e8f0\"/></g><circle cx=\"200\" cy=\"46\" r=\"7\" fill=\"#fff\"/>';\n    const hangPan = (x, inner) => { const ex = 200 + (x - 200) * Math.cos(r), ey = 46 + (x - 200) * Math.sin(r); return '<g transform=\"translate(' + (ex - x).toFixed(1) + ' ' + (ey - 46).toFixed(1) + ')\"><line x1=\"' + x + '\" y1=\"46\" x2=\"' + (x - 50) + '\" y2=\"176\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"' + x + '\" y1=\"46\" x2=\"' + (x + 50) + '\" y2=\"176\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"' + (x - 58) + '\" y=\"176\" width=\"116\" height=\"8\" rx=\"4\" fill=\"#e2e8f0\"/>' + inner + '</g>'; };\n    s += hangPan(60, '<rect x=\"30\" y=\"130\" width=\"60\" height=\"46\" rx=\"6\" fill=\"#b45309\" stroke=\"#fbbf24\" stroke-width=\"2\"/><text x=\"60\" y=\"161\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#fff\">?</text>');\n    let stack = '';\n    on.slice().sort((a, b) => b - a).forEach((v, i) => { const cx = 340 + (i % 2 ? 27 : -27), y = 176 - 19 * (Math.floor(i / 2) + 1); stack += '<rect x=\"' + (cx - 26) + '\" y=\"' + y + '\" width=\"52\" height=\"18\" rx=\"4\" fill=\"#64748b\" stroke=\"#cbd5e1\"/><text x=\"' + cx + '\" y=\"' + (y + 14) + '\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#fff\">' + lab(v) + '</text>'; });\n    s += hangPan(340, stack);\n    svg.innerHTML = s;\n    pan.textContent = L.onPan(on.length ? fmt(W) + ' g' : '0 g');\n  }\n  function fresh() {\n    X = rnd(3, 99) * 50; on = []; ik.value = ''; ig.value = ''; draw();\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.p) { if (on.length < 12) on.push(+b.dataset.p); draw(); const W = on.reduce((a, c) => a + c, 0); out.className = 'g4-out'; out.innerHTML = W === X ? L.balanced : W > X ? L.heavy : L.light; return; }\n    if (b.dataset.k === 'undo') { on.pop(); draw(); return; }\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.k !== 'check') return;\n    const W = on.reduce((a, c) => a + c, 0);\n    if (W !== X) { out.className = 'g4-out bad'; out.innerHTML = L.notYet; return; }\n    const kg = num(ik.value) || 0, g = num(ig.value) || 0, ok = kg === Math.floor(X / 1000) && g === X % 1000;\n    out.className = 'g4-out ' + (ok ? 'good' : 'bad');\n    out.innerHTML = ok ? L.good(Math.floor(X / 1000), X % 1000, fmt(X)) : L.bad(fmt(X));\n  });\n  q(root, 'pieces').innerHTML = PIECES.map(v => '<button class=\"g4-btn ghost\" data-p=\"' + v + '\">+ ' + lab(v) + '</button>').join('');\n  fresh();\n})(__rev({\"onPan\":{\"__fn\":\"w => 'On the right pan: ' + w\"},\"ask\":\"Add mass pieces to the right pan until the scale is level.\",\"balanced\":\"Level! The pieces balance the parcel. Now write its mass in kilograms and grams.\",\"heavy\":\"The right pan goes down: too heavy. Take a piece off.\",\"light\":\"The parcel side is still lower: add more.\",\"notYet\":\"Balance the scale first: it is not level yet.\",\"good\":{\"__fn\":\"(kg, g, X) => 'Correct! The parcel is ' + kg + ' kg ' + g + ' g = ' + X + ' g.'\"},\"bad\":{\"__fn\":\"X => 'Not quite. The pieces add up to ' + X + ' g. How many whole kilograms is that, and how many grams are left?'\"}}), document.getElementById('g5-s702')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Kitchen scales show grams; bathroom scales show kilograms. Read the marks between the numbers carefully.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "1 kg = ? g",
     "answer": "1 000",
     "topic": "Mass"
    },
    {
     "type": "mc",
     "text": "6 380 g is the same as …",
     "options": [
      "6 kg 38 g",
      "6 kg 380 g",
      "63 kg 80 g",
      "638 kg"
     ],
     "answer": 1,
     "topic": "Mass"
    },
    {
     "type": "input",
     "text": "3 ¾ kg = ? g",
     "answer": "3 750",
     "topic": "Mass"
    },
    {
     "type": "mc",
     "text": "Which unit would you use for the mass of a bag of potatoes?",
     "options": [
      "kg",
      "mℓ",
      "km",
      "g"
     ],
     "answer": 0,
     "topic": "Mass"
    },
    {
     "type": "mc",
     "text": "Which is the heaviest?",
     "options": [
      "1 050 g",
      "1 ½ kg",
      "1 450 g",
      "1 kg 600 g"
     ],
     "answer": 3,
     "topic": "Mass"
    },
    {
     "type": "input",
     "text": "A bag of flour has \"3,5 kg\" printed on it. How many grams of flour is that?",
     "answer": "3 500",
     "topic": "Mass"
    },
    {
     "type": "input",
     "text": "Tomatoes cost R18 per kilogram. How much do 3 kg cost, in rand?",
     "answer": "54",
     "topic": "Mass"
    },
    {
     "type": "input",
     "text": "A recipe for 4 people uses 250 g of rice. How many grams of rice are needed for 12 people?",
     "answer": "750",
     "topic": "Mass"
    }
   ]
  },
  {
   "id": 703,
   "chapter": 7,
   "name": "Capacity",
   "fullName": "Capacity: millilitres and litres",
   "lesson": {
    "heading": "Capacity: millilitres and litres",
    "sub": "Chapter 7 · Topic 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/kettle.webp\" srcset=\"/assets/stickers/kettle@2x.webp 2x\" alt=\"\"><p><strong>Capacity</strong> is how much a container can hold. Small amounts are measured in <strong>millilitres (mℓ)</strong>; bigger amounts in <strong>litres (ℓ)</strong>. <strong>1 ℓ = 1&nbsp;000 mℓ</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Writing capacities</div><p>We write 5 ℓ, 250 mℓ, 2 ℓ 80 mℓ or 2 ¾ ℓ. A bottle marked <strong>1,5 ℓ</strong> holds 1 ½ ℓ = 1&nbsp;500 mℓ. A tall container does not always hold more than a short, wide one.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Reading a jug and converting</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 220 330\" style=\"width:130px;display:inline-block;margin:6px 10px;vertical-align:middle\" role=\"img\" aria-label=\"jug\"><path d=\"M40 24 V300 Q40 316 56 316 H164 Q180 316 180 300 V24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\"/><rect x=\"42\" y=\"118.0\" width=\"136\" height=\"196.0\" fill=\"rgba(56,189,248,.45)\"/><line x1=\"180\" y1=\"274.0\" x2=\"164\" y2=\"274.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"248.0\" x2=\"164\" y2=\"248.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"222.0\" x2=\"164\" y2=\"222.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"196.0\" x2=\"164\" y2=\"196.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"170.0\" x2=\"152\" y2=\"170.0\" stroke=\"currentColor\" stroke-width=\"3\"/><text x=\"148\" y=\"177\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">500</text><line x1=\"180\" y1=\"144.0\" x2=\"164\" y2=\"144.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"118.0\" x2=\"164\" y2=\"118.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"92.0\" x2=\"164\" y2=\"92.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"66.0\" x2=\"164\" y2=\"66.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"40.0\" x2=\"152\" y2=\"40.0\" stroke=\"currentColor\" stroke-width=\"3\"/><text x=\"148\" y=\"47\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">1 ℓ</text><text x=\"186\" y=\"20\" font-size=\"16\" fill=\"currentColor\">mℓ</text></svg>Each small mark is 100 mℓ. The water is 2 marks above 500 mℓ: <strong>700 mℓ</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>3&nbsp;750 mℓ = <strong>3 ℓ 750 mℓ</strong>; 4 ½ ℓ = <strong>4&nbsp;500 mℓ</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Mix juice 1 part to 4 parts water: 200 mℓ juice needs 4 × 200 = <strong>800 mℓ</strong> water.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ How many glasses can you fill?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>You pour 3 ℓ of water into glasses of 500 mℓ. Use the same unit first: 3 ℓ = 3&nbsp;000 mℓ.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Then divide: <span class=\"math\">3&nbsp;000 ÷ 500 = 6</span>. You can fill <strong>6 glasses</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s703\"><h4>🎮 Least to Most</h4><p class=\"how\">The labels use different units. The pictures do not show the size: read the labels.</p><div class=\"g4-row\" data-k=\"cards\" style=\"flex-wrap:wrap;justify-content:center\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"clear\">Start again</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt, shuffle, stk } = window.G4;\n  const box = q(root, 'cards'), out = q(root, 'out');\n  let items = [], order = [];\n  const FR = { 250: '¼', 500: '½', 750: '¾' };\n  function form(v) {\n    const l = Math.floor(v / 1000), r = v % 1000, k = rnd(0, 2);\n    if (r === 0) return l + ' ℓ';\n    if (r === 500 && k === 0) return l + L.dec + '5 ℓ';\n    if (FR[r] && k < 2) return (l ? l + ' ' : '') + FR[r] + ' ℓ';\n    if (l && k === 1) return l + ' ℓ ' + r + ' mℓ';\n    return fmt(v) + ' mℓ';\n  }\n  function draw() {\n    box.innerHTML = items.map((it, i) => { const n = order.indexOf(i); return '<button class=\"g4-btn ghost\" data-i=\"' + i + '\" aria-pressed=\"' + (n >= 0) + '\" style=\"display:flex;flex-direction:column;align-items:center;gap:4px;min-width:130px;padding:10px 8px;position:relative\">' + stk(it.s, '') + '<span style=\"font-size:22px;font-weight:800\">' + it.f + '</span>' + (n >= 0 ? '<span style=\"position:absolute;top:4px;left:8px;font-size:20px;font-weight:900;color:#fbbf24\">' + (n + 1) + '</span>' : '') + '</button>'; }).join('');\n    box.querySelectorAll('.g4-stk').forEach(im => { im.style.width = '56px'; im.style.height = '56px'; });\n  }\n  function fresh() {\n    const pool = new Set();\n    while (pool.size < 4) { const v = rnd(1, 12) * 250 + (Math.random() < 0.5 ? rnd(1, 9) * 10 : 0); pool.add(v); }\n    const ST = shuffle(['plastic-bottle', 'juice-box', 'milk', 'glass-jar']);\n    items = shuffle([...pool]).map((v, i) => ({ v, f: form(v), s: ST[i] })); order = []; draw();\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.i !== undefined) {\n      const i = +b.dataset.i, n = order.indexOf(i);\n      if (n >= 0) order.splice(n, 1); else order.push(i);\n      draw();\n      if (order.length === 4) {\n        const ok = order.every((i, k) => k === 0 || items[order[k - 1]].v < items[i].v);\n        const list = items.slice().sort((a, b) => a.v - b.v).map(it => /ℓ/.test(it.f) ? it.f + ' = ' + fmt(it.v) + ' mℓ' : it.f).join('; ');\n        out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = (ok ? L.good : L.bad) + ' ' + list;\n      }\n      return;\n    }\n    if (b.dataset.k === 'new') fresh(); else if (b.dataset.k === 'clear') { order = []; draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  });\n  fresh();\n})(__rev({\"dec\":\",\",\"ask\":\"Tap the containers in order: the one that holds the least first.\",\"good\":\"Correct order!\",\"bad\":\"Not quite. Change them all to millilitres to compare:\"}), document.getElementById('g5-s703')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>To compare, change everything to millilitres: ¾ ℓ = 750 mℓ, 1 ℓ 80 mℓ = 1&nbsp;080 mℓ.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "1 ℓ = ? mℓ",
     "answer": "1 000",
     "topic": "Capacity"
    },
    {
     "type": "mc",
     "text": "2 640 mℓ is the same as …",
     "options": [
      "264 ℓ",
      "2 ℓ 64 mℓ",
      "2 ℓ 640 mℓ",
      "26 ℓ 40 mℓ"
     ],
     "answer": 2,
     "topic": "Capacity"
    },
    {
     "type": "input",
     "text": "6 ½ ℓ = ? mℓ",
     "answer": "6 500",
     "topic": "Capacity"
    },
    {
     "type": "input",
     "text": "How much water is in the jug, in mℓ?<svg viewBox=\"0 0 220 330\" style=\"width:130px;display:inline-block;margin:6px 10px;vertical-align:middle\" role=\"img\" aria-label=\"jug\"><path d=\"M40 24 V300 Q40 316 56 316 H164 Q180 316 180 300 V24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\"/><rect x=\"42\" y=\"144.0\" width=\"136\" height=\"170.0\" fill=\"rgba(56,189,248,.45)\"/><line x1=\"180\" y1=\"274.0\" x2=\"164\" y2=\"274.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"248.0\" x2=\"164\" y2=\"248.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"222.0\" x2=\"164\" y2=\"222.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"196.0\" x2=\"164\" y2=\"196.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"170.0\" x2=\"152\" y2=\"170.0\" stroke=\"currentColor\" stroke-width=\"3\"/><text x=\"148\" y=\"177\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">500</text><line x1=\"180\" y1=\"144.0\" x2=\"164\" y2=\"144.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"118.0\" x2=\"164\" y2=\"118.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"92.0\" x2=\"164\" y2=\"92.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"66.0\" x2=\"164\" y2=\"66.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"40.0\" x2=\"152\" y2=\"40.0\" stroke=\"currentColor\" stroke-width=\"3\"/><text x=\"148\" y=\"47\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">1 ℓ</text><text x=\"186\" y=\"20\" font-size=\"16\" fill=\"currentColor\">mℓ</text></svg>",
     "answer": "600",
     "topic": "Capacity"
    },
    {
     "type": "mc",
     "text": "Which bottle holds the most?",
     "options": [
      "1 ℓ 80 mℓ",
      "1 ¼ ℓ",
      "1,5 ℓ",
      "1 450 mℓ"
     ],
     "answer": 2,
     "topic": "Capacity"
    },
    {
     "type": "mc",
     "text": "Which unit would you use for a dose of cough medicine?",
     "options": [
      "km",
      "mℓ",
      "ℓ",
      "kg"
     ],
     "answer": 1,
     "topic": "Capacity"
    },
    {
     "type": "input",
     "text": "A 2 ℓ bottle of juice is poured into glasses that hold 250 mℓ each. How many glasses can be filled?",
     "answer": "8",
     "topic": "Capacity"
    },
    {
     "type": "input",
     "text": "Cool-drink syrup is mixed 1 part syrup to 4 parts water. How many mℓ of water are needed for 300 mℓ of syrup?",
     "answer": "1 200",
     "topic": "Capacity"
    }
   ]
  },
  {
   "id": 704,
   "chapter": 7,
   "name": "Temperature",
   "fullName": "Temperature in degrees Celsius",
   "lesson": {
    "heading": "Temperature in degrees Celsius",
    "sub": "Chapter 7 · Topic 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/ice-cubes.webp\" srcset=\"/assets/stickers/ice-cubes@2x.webp 2x\" alt=\"\"><p>A <strong>thermometer</strong> measures how hot or cold something is, in <strong>degrees Celsius (°C)</strong>. The liquid in the tube rises when it gets warmer.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Temperatures to remember</div><p>Pure water freezes at <strong>0 °C</strong> and boils at <strong>100 °C</strong>. A healthy person's body is about <strong>37 °C</strong>. A warm summer day is about 30 °C; a cold winter morning about 5 °C.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Reading a thermometer</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 140 384\" style=\"width:96px;display:inline-block;margin:6px 10px;vertical-align:middle\" role=\"img\" aria-label=\"thermometer\"><rect x=\"44\" y=\"18\" width=\"24\" height=\"326\" rx=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"56\" cy=\"356\" r=\"20\" fill=\"#ef4444\"/><rect x=\"50\" y=\"157.5\" width=\"12\" height=\"192.5\" fill=\"#ef4444\"/><line x1=\"70\" y1=\"330.0\" x2=\"88\" y2=\"330.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"337\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">0</text><line x1=\"70\" y1=\"322.5\" x2=\"78\" y2=\"322.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"315.0\" x2=\"78\" y2=\"315.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"307.5\" x2=\"78\" y2=\"307.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"300.0\" x2=\"78\" y2=\"300.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"292.5\" x2=\"83\" y2=\"292.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"285.0\" x2=\"78\" y2=\"285.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"277.5\" x2=\"78\" y2=\"277.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"270.0\" x2=\"78\" y2=\"270.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"262.5\" x2=\"78\" y2=\"262.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"255.0\" x2=\"88\" y2=\"255.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"262\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">10</text><line x1=\"70\" y1=\"247.5\" x2=\"78\" y2=\"247.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"240.0\" x2=\"78\" y2=\"240.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"232.5\" x2=\"78\" y2=\"232.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"225.0\" x2=\"78\" y2=\"225.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"217.5\" x2=\"83\" y2=\"217.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"210.0\" x2=\"78\" y2=\"210.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"202.5\" x2=\"78\" y2=\"202.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"195.0\" x2=\"78\" y2=\"195.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"187.5\" x2=\"78\" y2=\"187.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"180.0\" x2=\"88\" y2=\"180.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"187\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">20</text><line x1=\"70\" y1=\"172.5\" x2=\"78\" y2=\"172.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"165.0\" x2=\"78\" y2=\"165.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"157.5\" x2=\"78\" y2=\"157.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"150.0\" x2=\"78\" y2=\"150.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"142.5\" x2=\"83\" y2=\"142.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"135.0\" x2=\"78\" y2=\"135.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"127.5\" x2=\"78\" y2=\"127.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"120.0\" x2=\"78\" y2=\"120.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"112.5\" x2=\"78\" y2=\"112.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"105.0\" x2=\"88\" y2=\"105.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"112\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">30</text><line x1=\"70\" y1=\"97.5\" x2=\"78\" y2=\"97.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"90.0\" x2=\"78\" y2=\"90.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"82.5\" x2=\"78\" y2=\"82.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"75.0\" x2=\"78\" y2=\"75.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"67.5\" x2=\"83\" y2=\"67.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"60.0\" x2=\"78\" y2=\"60.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"52.5\" x2=\"78\" y2=\"52.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"45.0\" x2=\"78\" y2=\"45.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"37.5\" x2=\"78\" y2=\"37.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"30.0\" x2=\"88\" y2=\"30.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"37\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">40</text><text x=\"94\" y=\"372\" font-size=\"18\" fill=\"currentColor\">°C</text></svg>The numbers go up in tens. Each small mark is 1 °C. The red line is 3 marks above 20: <strong>23 °C</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>At 08:00 it was 9 °C; at 14:00 it was 26 °C. It got 26 − 9 = <strong>17 °C</strong> warmer.</span></div></div><div class=\"g4-sim\" id=\"g5-s704\"><h4>🎮 Morning and Afternoon</h4><p class=\"how\">Two thermometers in the same place, at 08:00 and at 14:00.</p><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 370\" style=\"max-width:320px\" role=\"img\" aria-label=\"two thermometers\"></svg></div><div class=\"g4-row\" style=\"font-size:19px;align-items:center\"><span style=\"white-space:nowrap\">08:00: <input class=\"g4-input\" data-k=\"a\" inputmode=\"numeric\" aria-label=\"morning temperature\" style=\"width:56px\"> °C</span> <span style=\"white-space:nowrap\">14:00: <input class=\"g4-input\" data-k=\"b\" inputmode=\"numeric\" aria-label=\"afternoon temperature\" style=\"width:56px\"> °C</span></div><div class=\"g4-row\" style=\"font-size:19px;align-items:center\">Difference: <input class=\"g4-input\" data-k=\"d\" inputmode=\"numeric\" aria-label=\"difference\" style=\"width:60px\"> °C</div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Check</button><button class=\"g4-btn ghost\" data-k=\"new\">New one</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const svg = q(root, 'svg'), out = q(root, 'out'), ia = q(root, 'a'), ib = q(root, 'b'), id = q(root, 'd');\n  let A = 0, B = 0;\n  const top = 36, bot = 316, Y = v => bot - v / 40 * (bot - top);\n  function th(x, t, lab) {\n    let s = '<text x=\"' + (x + 40) + '\" y=\"22\" font-size=\"19\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#e2e8f0\">' + lab + '</text>';\n    s += '<rect x=\"' + (x + 28) + '\" y=\"' + (top - 10) + '\" width=\"24\" height=\"' + (bot - top + 24) + '\" rx=\"12\" fill=\"rgba(255,255,255,.06)\" stroke=\"#e2e8f0\" stroke-width=\"3\"/><circle cx=\"' + (x + 40) + '\" cy=\"' + (bot + 26) + '\" r=\"19\" fill=\"#ef4444\"/><rect x=\"' + (x + 34) + '\" y=\"' + Y(t).toFixed(1) + '\" width=\"12\" height=\"' + (bot + 14 - Y(t)).toFixed(1) + '\" fill=\"#ef4444\"/>';\n    for (let v = 0; v <= 40; v++) { const yy = Y(v).toFixed(1), w = v % 10 === 0 ? 18 : v % 5 === 0 ? 13 : 8; s += '<line x1=\"' + (x + 54) + '\" y1=\"' + yy + '\" x2=\"' + (x + 54 + w) + '\" y2=\"' + yy + '\" stroke=\"#e2e8f0\" stroke-width=\"' + (v % 5 ? 1.5 : 2.5) + '\"/>'; if (v % 10 === 0) s += '<text x=\"' + (x + 78) + '\" y=\"' + (+yy + 7) + '\" font-size=\"20\" font-weight=\"700\" fill=\"#e2e8f0\">' + v + '</text>'; }\n    return s;\n  }\n  function fresh() {\n    A = rnd(4, 22); B = A + rnd(3, 16); if (B > 39) B = 39;\n    svg.innerHTML = th(30, A, L.morning) + th(220, B, L.afternoon);\n    [ia, ib, id].forEach(i => { i.value = ''; i.style.borderColor = ''; });\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const oa = num(ia.value) === A, ob = num(ib.value) === B, od = num(id.value) === B - A;\n    [[ia, oa], [ib, ob], [id, od]].forEach(([i, ok]) => { i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; });\n    if (oa && ob && od) { out.className = 'g4-out good'; out.innerHTML = L.good(A, B, B - A); }\n    else { out.className = 'g4-out bad'; out.innerHTML = !oa || !ob ? L.badRead : L.badDiff(num(ia.value), num(ib.value)); }\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"morning\":\"08:00\",\"afternoon\":\"14:00\",\"ask\":\"Read both thermometers, then work out how much warmer it got.\",\"good\":{\"__fn\":\"(a, b, d) => 'Correct! ' + b + ' − ' + a + ' = ' + d + ' °C warmer.'\"},\"badRead\":\"Check your readings: each small mark is 1 °C. Count up from the nearest number.\",\"badDiff\":{\"__fn\":\"(a, b) => 'Your readings are right. The difference is the bigger temperature minus the smaller one.'\"}}), document.getElementById('g5-s704')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Read with your eye level with the top of the red line, and check what one small mark stands for.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "What temperature does the thermometer show, in °C?<svg viewBox=\"0 0 140 384\" style=\"width:96px;display:inline-block;margin:6px 10px;vertical-align:middle\" role=\"img\" aria-label=\"thermometer\"><rect x=\"44\" y=\"18\" width=\"24\" height=\"326\" rx=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"56\" cy=\"356\" r=\"20\" fill=\"#ef4444\"/><rect x=\"50\" y=\"195.0\" width=\"12\" height=\"155.0\" fill=\"#ef4444\"/><line x1=\"70\" y1=\"330.0\" x2=\"88\" y2=\"330.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"337\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">0</text><line x1=\"70\" y1=\"322.5\" x2=\"78\" y2=\"322.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"315.0\" x2=\"78\" y2=\"315.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"307.5\" x2=\"78\" y2=\"307.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"300.0\" x2=\"78\" y2=\"300.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"292.5\" x2=\"83\" y2=\"292.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"285.0\" x2=\"78\" y2=\"285.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"277.5\" x2=\"78\" y2=\"277.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"270.0\" x2=\"78\" y2=\"270.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"262.5\" x2=\"78\" y2=\"262.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"255.0\" x2=\"88\" y2=\"255.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"262\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">10</text><line x1=\"70\" y1=\"247.5\" x2=\"78\" y2=\"247.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"240.0\" x2=\"78\" y2=\"240.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"232.5\" x2=\"78\" y2=\"232.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"225.0\" x2=\"78\" y2=\"225.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"217.5\" x2=\"83\" y2=\"217.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"210.0\" x2=\"78\" y2=\"210.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"202.5\" x2=\"78\" y2=\"202.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"195.0\" x2=\"78\" y2=\"195.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"187.5\" x2=\"78\" y2=\"187.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"180.0\" x2=\"88\" y2=\"180.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"187\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">20</text><line x1=\"70\" y1=\"172.5\" x2=\"78\" y2=\"172.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"165.0\" x2=\"78\" y2=\"165.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"157.5\" x2=\"78\" y2=\"157.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"150.0\" x2=\"78\" y2=\"150.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"142.5\" x2=\"83\" y2=\"142.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"135.0\" x2=\"78\" y2=\"135.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"127.5\" x2=\"78\" y2=\"127.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"120.0\" x2=\"78\" y2=\"120.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"112.5\" x2=\"78\" y2=\"112.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"105.0\" x2=\"88\" y2=\"105.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"112\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">30</text><line x1=\"70\" y1=\"97.5\" x2=\"78\" y2=\"97.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"90.0\" x2=\"78\" y2=\"90.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"82.5\" x2=\"78\" y2=\"82.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"75.0\" x2=\"78\" y2=\"75.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"67.5\" x2=\"83\" y2=\"67.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"60.0\" x2=\"78\" y2=\"60.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"52.5\" x2=\"78\" y2=\"52.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"45.0\" x2=\"78\" y2=\"45.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"37.5\" x2=\"78\" y2=\"37.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"30.0\" x2=\"88\" y2=\"30.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"37\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">40</text><text x=\"94\" y=\"372\" font-size=\"18\" fill=\"currentColor\">°C</text></svg>",
     "answer": "18",
     "topic": "Temperature"
    },
    {
     "type": "mc",
     "text": "At what temperature does pure water boil?",
     "options": [
      "100 °C",
      "0 °C",
      "37 °C",
      "50 °C"
     ],
     "answer": 0,
     "topic": "Temperature"
    },
    {
     "type": "mc",
     "text": "At what temperature does pure water freeze?",
     "options": [
      "10 °C",
      "37 °C",
      "100 °C",
      "0 °C"
     ],
     "answer": 3,
     "topic": "Temperature"
    },
    {
     "type": "mc",
     "text": "What is the normal body temperature of a healthy person?",
     "options": [
      "47 °C",
      "100 °C",
      "25 °C",
      "37 °C"
     ],
     "answer": 3,
     "topic": "Temperature"
    },
    {
     "type": "input",
     "text": "In the morning it was 7 °C. In the afternoon it was 23 °C. How many degrees warmer was the afternoon?",
     "answer": "16",
     "topic": "Temperature"
    },
    {
     "type": "mc",
     "text": "What is the most likely temperature of a cup of hot tea?",
     "options": [
      "7 °C",
      "20 °C",
      "70 °C",
      "170 °C"
     ],
     "answer": 2,
     "topic": "Temperature"
    },
    {
     "type": "input",
     "text": "The temperature rises by 8 °C from what this thermometer shows. What is the temperature then, in °C?<svg viewBox=\"0 0 140 384\" style=\"width:96px;display:inline-block;margin:6px 10px;vertical-align:middle\" role=\"img\" aria-label=\"thermometer\"><rect x=\"44\" y=\"18\" width=\"24\" height=\"326\" rx=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"56\" cy=\"356\" r=\"20\" fill=\"#ef4444\"/><rect x=\"50\" y=\"127.5\" width=\"12\" height=\"222.5\" fill=\"#ef4444\"/><line x1=\"70\" y1=\"330.0\" x2=\"88\" y2=\"330.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"337\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">0</text><line x1=\"70\" y1=\"322.5\" x2=\"78\" y2=\"322.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"315.0\" x2=\"78\" y2=\"315.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"307.5\" x2=\"78\" y2=\"307.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"300.0\" x2=\"78\" y2=\"300.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"292.5\" x2=\"83\" y2=\"292.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"285.0\" x2=\"78\" y2=\"285.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"277.5\" x2=\"78\" y2=\"277.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"270.0\" x2=\"78\" y2=\"270.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"262.5\" x2=\"78\" y2=\"262.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"255.0\" x2=\"88\" y2=\"255.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"262\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">10</text><line x1=\"70\" y1=\"247.5\" x2=\"78\" y2=\"247.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"240.0\" x2=\"78\" y2=\"240.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"232.5\" x2=\"78\" y2=\"232.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"225.0\" x2=\"78\" y2=\"225.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"217.5\" x2=\"83\" y2=\"217.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"210.0\" x2=\"78\" y2=\"210.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"202.5\" x2=\"78\" y2=\"202.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"195.0\" x2=\"78\" y2=\"195.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"187.5\" x2=\"78\" y2=\"187.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"180.0\" x2=\"88\" y2=\"180.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"187\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">20</text><line x1=\"70\" y1=\"172.5\" x2=\"78\" y2=\"172.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"165.0\" x2=\"78\" y2=\"165.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"157.5\" x2=\"78\" y2=\"157.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"150.0\" x2=\"78\" y2=\"150.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"142.5\" x2=\"83\" y2=\"142.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"135.0\" x2=\"78\" y2=\"135.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"127.5\" x2=\"78\" y2=\"127.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"120.0\" x2=\"78\" y2=\"120.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"112.5\" x2=\"78\" y2=\"112.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"105.0\" x2=\"88\" y2=\"105.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"112\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">30</text><line x1=\"70\" y1=\"97.5\" x2=\"78\" y2=\"97.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"90.0\" x2=\"78\" y2=\"90.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"82.5\" x2=\"78\" y2=\"82.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"75.0\" x2=\"78\" y2=\"75.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"67.5\" x2=\"83\" y2=\"67.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"60.0\" x2=\"78\" y2=\"60.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"52.5\" x2=\"78\" y2=\"52.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"45.0\" x2=\"78\" y2=\"45.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"37.5\" x2=\"78\" y2=\"37.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"30.0\" x2=\"88\" y2=\"30.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"37\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">40</text><text x=\"94\" y=\"372\" font-size=\"18\" fill=\"currentColor\">°C</text></svg>",
     "answer": "35",
     "topic": "Temperature"
    },
    {
     "type": "input",
     "text": "One day it was 19 °C in Cape Town, 34 °C in Upington and 27 °C in Bloemfontein. How many degrees warmer was the warmest town than the coolest town?",
     "answer": "15",
     "topic": "Temperature"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 7,
  "chapterName": "Length, Mass, Capacity and Temperature",
  "topics": [
   {
    "name": "Length",
    "questions": [
     {
      "num": "1",
      "text": "Convert.",
      "parts": [
       {
        "label": "a)",
        "text": "6 m = ? cm",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "2 km = ? m",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "85 mm = ? cm ? mm",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "526 cm = ? m ? cm",
        "marks": 1
       },
       {
        "label": "e)",
        "text": "3 ½ cm = ? mm",
        "marks": 1
       },
       {
        "label": "f)",
        "text": "4 ½ km = ? m",
        "marks": 1
       }
      ]
     },
     {
      "num": "2",
      "text": "Write from the shortest to the longest: 1 km 50 m; 1 200 m; ¾ km; 1 ½ km",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     },
     {
      "num": "3",
      "text": "Which unit would you use: mm, cm, m or km?",
      "parts": [
       {
        "label": "a)",
        "text": "the length of a nail",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "the height of a door",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "the distance from Durban to Johannesburg",
        "marks": 1
       }
      ]
     },
     {
      "num": "4",
      "text": "A builder needs 8 planks, each 1 m 25 cm long. What is their total length in metres?",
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
    "name": "Mass",
    "questions": [
     {
      "num": "5",
      "text": "Convert.",
      "parts": [
       {
        "label": "a)",
        "text": "3 kg = ? g",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "6 500 g = ? kg ? g",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "1 ¼ kg = ? g",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "2,5 kg = ? g",
        "marks": 1
       }
      ]
     },
     {
      "num": "6",
      "text": "Write from the heaviest to the lightest: 2 kg 50 g; 2 ½ kg; 2 300 g; 1 950 g",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     },
     {
      "num": "7",
      "text": "Apples cost R24 per kilogram. What do these cost?",
      "parts": [
       {
        "label": "a)",
        "text": "3 kg",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "½ kg",
        "marks": 1
       }
      ]
     },
     {
      "num": "8",
      "text": "A recipe for 6 muffins uses 150 g of flour. How much flour is needed for:",
      "parts": [
       {
        "label": "a)",
        "text": "18 muffins?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "2 muffins?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Capacity",
    "questions": [
     {
      "num": "9",
      "text": "Convert.",
      "parts": [
       {
        "label": "a)",
        "text": "5 ℓ = ? mℓ",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "2 080 mℓ = ? ℓ ? mℓ",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "¾ ℓ = ? mℓ",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "1,5 ℓ = ? mℓ",
        "marks": 1
       }
      ]
     },
     {
      "num": "10",
      "text": "A 1 ℓ bottle of milk is poured into cups of 200 mℓ. How many cups can be filled?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     },
     {
      "num": "11",
      "text": "Juice is mixed 1 part concentrate to 4 parts water.",
      "parts": [
       {
        "label": "a)",
        "text": "How much water is needed for 250 mℓ concentrate?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "How much juice is that altogether? Write it in ℓ and mℓ.",
        "marks": 2
       }
      ]
     },
     {
      "num": "12",
      "text": "Thabo says a tall glass always holds more than a short glass. Is he right? Explain.",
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
    "name": "Temperature",
    "questions": [
     {
      "num": "13",
      "text": "Write the temperature in °C.",
      "parts": [
       {
        "label": "a)",
        "text": "Pure water freezes at …",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Pure water boils at …",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "A healthy body is about …",
        "marks": 1
       }
      ]
     },
     {
      "num": "14",
      "text": "The table shows the lowest and highest temperatures on three days: Monday 8 °C and 21 °C; Tuesday 11 °C and 26 °C; Wednesday 6 °C and 19 °C.",
      "parts": [
       {
        "label": "a)",
        "text": "What was the difference on Monday?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "What was the difference on Tuesday?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "What was the difference on Wednesday?",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "What was the highest temperature of the three days?",
        "marks": 1
       }
      ]
     },
     {
      "num": "15",
      "text": "Estimate the temperature of each in °C.",
      "parts": [
       {
        "label": "a)",
        "text": "a cold drink straight from the fridge",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "warm bath water",
        "marks": 1
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 7,
  "chapterName": "Chapter 7 — Length, Mass, Capacity and Temperature",
  "topics": [
   {
    "name": "Length",
    "answers": [
     {
      "num": "Q1a",
      "ans": "600 cm",
      "note": "6 × 100"
     },
     {
      "num": "Q1b",
      "ans": "2 000 m",
      "note": "2 × 1 000"
     },
     {
      "num": "Q1c",
      "ans": "8 cm 5 mm",
      "note": "85 ÷ 10 = 8 r 5"
     },
     {
      "num": "Q1d",
      "ans": "5 m 26 cm",
      "note": "526 ÷ 100 = 5 r 26"
     },
     {
      "num": "Q1e",
      "ans": "35 mm",
      "note": "3 × 10 + 5"
     },
     {
      "num": "Q1f",
      "ans": "4 500 m",
      "note": "4 000 + 500"
     },
     {
      "num": "Q2",
      "ans": "¾ km; 1 km 50 m; 1 200 m; 1 ½ km",
      "note": "750 m; 1 050 m; 1 200 m; 1 500 m"
     },
     {
      "num": "Q3a",
      "ans": "mm",
      "note": ""
     },
     {
      "num": "Q3b",
      "ans": "m",
      "note": "about 2 m (cm is also fine)"
     },
     {
      "num": "Q3c",
      "ans": "km",
      "note": ""
     },
     {
      "num": "Q4",
      "ans": "10 m",
      "note": "8 × 125 cm = 1 000 cm = 10 m"
     }
    ]
   },
   {
    "name": "Mass",
    "answers": [
     {
      "num": "Q5a",
      "ans": "3 000 g",
      "note": ""
     },
     {
      "num": "Q5b",
      "ans": "6 kg 500 g",
      "note": ""
     },
     {
      "num": "Q5c",
      "ans": "1 250 g",
      "note": "1 000 + 250"
     },
     {
      "num": "Q5d",
      "ans": "2 500 g",
      "note": "2,5 kg = 2 ½ kg"
     },
     {
      "num": "Q6",
      "ans": "2 ½ kg; 2 300 g; 2 kg 50 g; 1 950 g",
      "note": "2 500 g; 2 300 g; 2 050 g; 1 950 g"
     },
     {
      "num": "Q7a",
      "ans": "R72",
      "note": "3 × R24"
     },
     {
      "num": "Q7b",
      "ans": "R12",
      "note": "half of R24"
     },
     {
      "num": "Q8a",
      "ans": "450 g",
      "note": "18 ÷ 6 = 3; 3 × 150 g"
     },
     {
      "num": "Q8b",
      "ans": "50 g",
      "note": "6 ÷ 2 = 3; 150 g ÷ 3"
     }
    ]
   },
   {
    "name": "Capacity",
    "answers": [
     {
      "num": "Q9a",
      "ans": "5 000 mℓ",
      "note": ""
     },
     {
      "num": "Q9b",
      "ans": "2 ℓ 80 mℓ",
      "note": ""
     },
     {
      "num": "Q9c",
      "ans": "750 mℓ",
      "note": ""
     },
     {
      "num": "Q9d",
      "ans": "1 500 mℓ",
      "note": "1,5 ℓ = 1 ½ ℓ"
     },
     {
      "num": "Q10",
      "ans": "5",
      "note": "1 000 ÷ 200"
     },
     {
      "num": "Q11a",
      "ans": "1 000 mℓ",
      "note": "4 × 250"
     },
     {
      "num": "Q11b",
      "ans": "1 ℓ 250 mℓ",
      "note": "250 + 1 000 = 1 250 mℓ"
     },
     {
      "num": "Q12",
      "ans": "✗",
      "note": "no: a short, wide glass can hold more than a tall, thin one; the width matters too"
     }
    ]
   },
   {
    "name": "Temperature",
    "answers": [
     {
      "num": "Q13a",
      "ans": "0 °C",
      "note": ""
     },
     {
      "num": "Q13b",
      "ans": "100 °C",
      "note": ""
     },
     {
      "num": "Q13c",
      "ans": "37 °C",
      "note": ""
     },
     {
      "num": "Q14a",
      "ans": "13 °C",
      "note": "21 − 8"
     },
     {
      "num": "Q14b",
      "ans": "15 °C",
      "note": "26 − 11"
     },
     {
      "num": "Q14c",
      "ans": "13 °C",
      "note": "19 − 6"
     },
     {
      "num": "Q14d",
      "ans": "26 °C",
      "note": "Tuesday"
     },
     {
      "num": "Q15a",
      "ans": "± 5 °C",
      "note": "anything from about 2 °C to 8 °C"
     },
     {
      "num": "Q15b",
      "ans": "± 40 °C",
      "note": "anything from about 35 °C to 45 °C"
     }
    ]
   }
  ]
 }
});
