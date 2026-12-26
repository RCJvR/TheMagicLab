// Math Magician — Grade 5, Chapter 7 (Lengte, Massa, Inhoudsmaat en Temperatuur) — Afrikaans
// Generated from one bilingual source (scripts/math-gr5/gen_ch7.js); edit both languages there.
MathMagician.registerChapter(7, {
 "topics": [
  {
   "id": 701,
   "chapter": 7,
   "name": "Lengte",
   "fullName": "Lengte: mm, cm, m en km",
   "lesson": {
    "heading": "Lengte: mm, cm, m en km",
    "sub": "Hoofstuk 7 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/giraffe.webp\" srcset=\"/assets/stickers/giraffe@2x.webp 2x\" alt=\"\"><p>Ons meet kort lengtes in <strong>millimeter (mm)</strong> en <strong>sentimeter (cm)</strong>, langer lengtes in <strong>meter (m)</strong> en afstande in <strong>kilometer (km)</strong>. Gebruik 'n liniaal, 'n meterstok, 'n maatband of 'n meetwiel.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Omskakel</div><p>10 mm = 1 cm · 100 cm = 1 m · 1&nbsp;000 m = 1 km<br>×10: cm → mm · ×100: m → cm · ×1&nbsp;000: km → m. Gaan terug met ÷.<br>Ons gebruik nog nie desimale nie, so ons skryf gemengde eenhede: 526 cm = <strong>5 m 26 cm</strong>, of breuke: 35 mm = 3 cm 5 mm = <strong>3 ½ cm</strong>; 4 ½ km = <strong>4&nbsp;500 m</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Kies die eenheid en die instrument</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n Spyker: <strong>mm</strong>, met 'n liniaal.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>'n Lessenaar: <strong>cm</strong>, met 'n liniaal of maatband. 'n Klaskamer: <strong>m</strong>, met 'n maatband. 'n Rugbyveld: <strong>m</strong>, met 'n meetwiel.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Die afstand na die volgende dorp: <strong>km</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s701\"><h4>🎮 Bouersmaatband</h4><p class=\"how\">'n Lang maatband wys net die sentimeter in groot getalle. Jy moet ook weet hoeveel meter uitgetrek is.</p><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 160\" role=\"img\" aria-label=\"deel van 'n maatband\"></svg></div><div class=\"g4-row\" style=\"font-size:20px;align-items:center\"><span style=\"white-space:nowrap\"><input class=\"g4-input\" data-k=\"m\" inputmode=\"numeric\" aria-label=\"meter\" style=\"width:52px\"> m <input class=\"g4-input\" data-k=\"c\" inputmode=\"numeric\" aria-label=\"sentimeter\" style=\"width:60px\"> cm</span> <span style=\"white-space:nowrap\">= <input class=\"g4-input\" data-k=\"t\" inputmode=\"numeric\" aria-label=\"lengte in sentimeter\" style=\"width:80px\"> cm</span></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const svg = q(root, 'svg'), out = q(root, 'out'), im = q(root, 'm'), ic = q(root, 'c'), it = q(root, 't');\n  let R = 0;\n  function draw() {\n    const P = 15, x0 = 20, start = R - 17; // cm at the left edge\n    let s = '<rect x=\"0\" y=\"40\" width=\"400\" height=\"74\" fill=\"#facc15\"/>';\n    for (let c = start; c <= start + 25; c++) {\n      const x = x0 + (c - start) * P, cm = ((c % 100) + 100) % 100, isM = cm === 0;\n      s += '<line x1=\"' + x + '\" y1=\"40\" x2=\"' + x + '\" y2=\"' + (40 + (isM ? 50 : c % 5 === 0 ? 30 : 16)) + '\" stroke=\"#111\" stroke-width=\"' + (isM ? 3.5 : c % 5 ? 1.5 : 2.5) + '\"/>';\n      if (c % 5 === 0 && !isM && x < 375) s += '<text x=\"' + x + '\" y=\"104\" font-size=\"19\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">' + cm + '</text>';\n      if (isM) s += '<text x=\"' + (x > 355 ? x - 5 : x + 4) + '\" y=\"106\" font-size=\"21\" font-weight=\"900\"' + (x > 355 ? ' text-anchor=\"end\"' : '') + ' fill=\"#dc2626\">' + (c / 100) + ' m</text>';\n      else if (c % 10 === 0 && x < 375) s += '<text x=\"' + (x + 3) + '\" y=\"82\" font-size=\"15\" font-weight=\"800\" fill=\"#dc2626\">' + Math.floor(c / 100) + 'm</text>';\n    }\n    const xa = x0 + 17 * P;\n    s += '<rect x=\"' + xa + '\" y=\"14\" width=\"140\" height=\"130\" fill=\"rgba(13,16,22,.7)\"/><line x1=\"' + xa + '\" y1=\"10\" x2=\"' + xa + '\" y2=\"148\" stroke=\"#22c55e\" stroke-width=\"4\"/><text x=\"' + (xa + 10) + '\" y=\"30\" font-size=\"17\" fill=\"#e2e8f0\">' + L.end + '</text>';\n    svg.innerHTML = s;\n  }\n  function fresh() {\n    R = rnd(1, 9) * 100 + rnd(3, 96);\n    [im, ic, it].forEach(i => { i.value = ''; i.style.borderColor = ''; });\n    draw(); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const m = Math.floor(R / 100), c = R % 100, okM = num(im.value) === m, okC = num(ic.value) === c, okT = num(it.value) === R;\n    [[im, okM], [ic, okC], [it, okT]].forEach(([i, ok]) => { i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; });\n    if (okM && okC && okT) { out.className = 'g4-out good'; out.innerHTML = L.good(m, c, R); }\n    else { out.className = 'g4-out bad'; out.innerHTML = !okM ? L.badM : !okC ? L.badC : L.badT(m); }\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"end\":\"einde\",\"ask\":\"Die maatband is tot by die groen lyn uitgetrek. Lees die meter (die rooi etikette) en die sentimeter. Skryf dan die hele lengte in sentimeter.\",\"good\":{\"__fn\":\"(m, c, R) => 'Reg! ' + m + ' m ' + c + ' cm = ' + m + ' × 100 + ' + c + ' = ' + R + ' cm.'\"},\"badM\":\"Kyk weer na die meter: kyk na die klein rooi etikette, of die groot rooi metermerk.\",\"badC\":\"Kyk weer na die sentimeter: tel aan van die naaste getal voor die groen lyn.\",\"badT\":{\"__fn\":\"m => 'Jou meter en sentimeter is reg. Nou: ' + m + ' m = ' + m + ' × 100 cm, en tel dan die sentimeter by.'\"}}), document.getElementById('g5-s701')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Om lengtes in verskillende eenhede te vergelyk, skakel hulle eers na dieselfde eenheid om: 1 km 50 m = 1&nbsp;050 m, wat minder as 1&nbsp;200 m is.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Watter eenheid sal jy vir die afstand na die volgende dorp gebruik?",
     "options": [
      "km",
      "mm",
      "cm",
      "m"
     ],
     "answer": 0,
     "topic": "Lengte"
    },
    {
     "type": "mc",
     "text": "Watter instrument is die beste om die lengte van 'n rugbyveld te meet?",
     "options": [
      "'n kombuisskaal",
      "'n termometer",
      "'n liniaal",
      "'n meetwiel"
     ],
     "answer": 3,
     "topic": "Lengte"
    },
    {
     "type": "input",
     "text": "4 m 78 cm = ? cm",
     "answer": "478",
     "topic": "Lengte"
    },
    {
     "type": "input",
     "text": "3 ½ km = ? m",
     "answer": "3 500",
     "topic": "Lengte"
    },
    {
     "type": "mc",
     "text": "62 mm is dieselfde as …",
     "options": [
      "6 m 2 cm",
      "60 cm 2 mm",
      "6 cm 2 mm",
      "62 cm"
     ],
     "answer": 2,
     "topic": "Lengte"
    },
    {
     "type": "mc",
     "text": "Watter een is die langste?",
     "options": [
      "205 000 cm",
      "2 100 m",
      "2 km",
      "1 950 m"
     ],
     "answer": 1,
     "topic": "Lengte"
    },
    {
     "type": "input",
     "text": "'n Potlood is 11 cm 3 mm lank. Hoe lank is dit in millimeter?",
     "answer": "113",
     "topic": "Lengte"
    },
    {
     "type": "input",
     "text": "'n Lint is 5 m lank. Nomvula knip dit in stukke van 25 cm elk. Hoeveel stukke kry sy?",
     "answer": "20",
     "topic": "Lengte"
    }
   ]
  },
  {
   "id": 702,
   "chapter": 7,
   "name": "Massa",
   "fullName": "Massa: gram en kilogram",
   "lesson": {
    "heading": "Massa: gram en kilogram",
    "sub": "Hoofstuk 7 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/scales.webp\" srcset=\"/assets/stickers/scales@2x.webp 2x\" alt=\"\"><p>Massa sê vir ons hoe swaar iets is. Ligte goed word in <strong>gram (g)</strong> gemeet; swaarder goed in <strong>kilogram (kg)</strong>. <strong>1 kg = 1&nbsp;000 g</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Massa skryf</div><p>Ons kan 'n massa in kilogram (5 kg), in gram (250 g), in albei (3 kg 45 g) of met 'n breuk (2 ¾ kg = 2&nbsp;750 g) skryf. 'n Sak waarop <strong>2,5 kg</strong> staan, hou 2 ½ kg = 2&nbsp;500 g.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Omskakel en oplos</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>4&nbsp;250 g = 4&nbsp;000 g + 250 g = <strong>4 kg 250 g</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>1 ¼ kg = 1&nbsp;000 g + 250 g = <strong>1&nbsp;250 g</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Aartappels kos R15 per kilogram. 4 kg kos 4 × R15 = <strong>R60</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Maak 'n resep groter of kleiner</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n Resep vir 5 mense gebruik 200 g pasta. Vir 20 mense: <span class=\"math\">20 ÷ 5 = 4</span>, so jy het 4 keer soveel nodig: <span class=\"math\">4 × 200 = 800</span> <strong>g</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Vir 1 mens het jy 5 keer minder nodig: <span class=\"math\">200 ÷ 5 = 40</span> <strong>g</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s702\"><h4>🎮 Balanseer die Pakkie</h4><p class=\"how\">'n Balansskaal is gelyk as albei kante dieselfde massa het.</p><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 220\" role=\"img\" aria-label=\"balansskaal\"></svg></div><p data-k=\"pan\" style=\"font-size:17px;margin:2px 0;text-align:center\"></p><div class=\"g4-row\" data-k=\"pieces\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"undo\">↶ Haal af</button></div><div class=\"g4-row\" style=\"font-size:20px;align-items:center\"><input class=\"g4-input\" data-k=\"kg\" inputmode=\"numeric\" aria-label=\"kg\" style=\"width:56px\"> kg <input class=\"g4-input\" data-k=\"g\" inputmode=\"numeric\" aria-label=\"gram\" style=\"width:72px\"> g</div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const svg = q(root, 'svg'), out = q(root, 'out'), ik = q(root, 'kg'), ig = q(root, 'g'), pan = q(root, 'pan');\n  const PIECES = [2000, 1000, 500, 200, 100, 50];\n  let X = 0, on = [];\n  const lab = v => v >= 1000 ? (v / 1000) + ' kg' : v + ' g';\n  function draw() {\n    const W = on.reduce((a, b) => a + b, 0), ang = W === X ? 0 : Math.sign(W - X) * Math.max(3, Math.min(8, Math.abs(W - X) / X * 20)), r = ang * Math.PI / 180;\n    // a hanging balance: beam turns about (200, 46); each pan hangs straight down from a beam end\n    let s = '<rect x=\"194\" y=\"46\" width=\"12\" height=\"160\" fill=\"#94a3b8\"/><rect x=\"150\" y=\"204\" width=\"100\" height=\"10\" rx=\"4\" fill=\"#94a3b8\"/>';\n    s += '<g transform=\"rotate(' + ang.toFixed(1) + ' 200 46)\"><rect x=\"50\" y=\"41\" width=\"300\" height=\"10\" rx=\"5\" fill=\"#e2e8f0\"/></g><circle cx=\"200\" cy=\"46\" r=\"7\" fill=\"#fff\"/>';\n    const hangPan = (x, inner) => { const ex = 200 + (x - 200) * Math.cos(r), ey = 46 + (x - 200) * Math.sin(r); return '<g transform=\"translate(' + (ex - x).toFixed(1) + ' ' + (ey - 46).toFixed(1) + ')\"><line x1=\"' + x + '\" y1=\"46\" x2=\"' + (x - 50) + '\" y2=\"176\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"' + x + '\" y1=\"46\" x2=\"' + (x + 50) + '\" y2=\"176\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"' + (x - 58) + '\" y=\"176\" width=\"116\" height=\"8\" rx=\"4\" fill=\"#e2e8f0\"/>' + inner + '</g>'; };\n    s += hangPan(60, '<rect x=\"30\" y=\"130\" width=\"60\" height=\"46\" rx=\"6\" fill=\"#b45309\" stroke=\"#fbbf24\" stroke-width=\"2\"/><text x=\"60\" y=\"161\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#fff\">?</text>');\n    let stack = '';\n    on.slice().sort((a, b) => b - a).forEach((v, i) => { const cx = 340 + (i % 2 ? 27 : -27), y = 176 - 19 * (Math.floor(i / 2) + 1); stack += '<rect x=\"' + (cx - 26) + '\" y=\"' + y + '\" width=\"52\" height=\"18\" rx=\"4\" fill=\"#64748b\" stroke=\"#cbd5e1\"/><text x=\"' + cx + '\" y=\"' + (y + 14) + '\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#fff\">' + lab(v) + '</text>'; });\n    s += hangPan(340, stack);\n    svg.innerHTML = s;\n    pan.textContent = L.onPan(on.length ? fmt(W) + ' g' : '0 g');\n  }\n  function fresh() {\n    X = rnd(3, 99) * 50; on = []; ik.value = ''; ig.value = ''; draw();\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.p) { if (on.length < 12) on.push(+b.dataset.p); draw(); const W = on.reduce((a, c) => a + c, 0); out.className = 'g4-out'; out.innerHTML = W === X ? L.balanced : W > X ? L.heavy : L.light; return; }\n    if (b.dataset.k === 'undo') { on.pop(); draw(); return; }\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.k !== 'check') return;\n    const W = on.reduce((a, c) => a + c, 0);\n    if (W !== X) { out.className = 'g4-out bad'; out.innerHTML = L.notYet; return; }\n    const kg = num(ik.value) || 0, g = num(ig.value) || 0, ok = kg === Math.floor(X / 1000) && g === X % 1000;\n    out.className = 'g4-out ' + (ok ? 'good' : 'bad');\n    out.innerHTML = ok ? L.good(Math.floor(X / 1000), X % 1000, fmt(X)) : L.bad(fmt(X));\n  });\n  q(root, 'pieces').innerHTML = PIECES.map(v => '<button class=\"g4-btn ghost\" data-p=\"' + v + '\">+ ' + lab(v) + '</button>').join('');\n  fresh();\n})(__rev({\"onPan\":{\"__fn\":\"w => 'Op die regterskaal: ' + w\"},\"ask\":\"Sit massastukke op die regterskaal totdat die skaal gelyk is.\",\"balanced\":\"Gelyk! Die stukke balanseer die pakkie. Skryf nou sy massa in kilogram en gram.\",\"heavy\":\"Die regterskaal sak: te swaar. Haal 'n stuk af.\",\"light\":\"Die pakkie se kant is steeds laer: sit meer by.\",\"notYet\":\"Balanseer eers die skaal: dit is nog nie gelyk nie.\",\"good\":{\"__fn\":\"(kg, g, X) => 'Reg! Die pakkie is ' + kg + ' kg ' + g + ' g = ' + X + ' g.'\"},\"bad\":{\"__fn\":\"X => 'Nie heeltemal nie. Die stukke tel op tot ' + X + ' g. Hoeveel hele kilogram is dit, en hoeveel gram bly oor?'\"}}), document.getElementById('g5-s702')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Kombuisskale wys gram; badkamerskale wys kilogram. Lees die merke tussen die getalle mooi.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "1 kg = ? g",
     "answer": "1 000",
     "topic": "Massa"
    },
    {
     "type": "mc",
     "text": "6 380 g is dieselfde as …",
     "options": [
      "6 kg 38 g",
      "6 kg 380 g",
      "63 kg 80 g",
      "638 kg"
     ],
     "answer": 1,
     "topic": "Massa"
    },
    {
     "type": "input",
     "text": "3 ¾ kg = ? g",
     "answer": "3 750",
     "topic": "Massa"
    },
    {
     "type": "mc",
     "text": "Watter eenheid sal jy vir die massa van 'n sak aartappels gebruik?",
     "options": [
      "kg",
      "mℓ",
      "km",
      "g"
     ],
     "answer": 0,
     "topic": "Massa"
    },
    {
     "type": "mc",
     "text": "Watter een is die swaarste?",
     "options": [
      "1 050 g",
      "1 ½ kg",
      "1 450 g",
      "1 kg 600 g"
     ],
     "answer": 3,
     "topic": "Massa"
    },
    {
     "type": "input",
     "text": "'n Sak meel het \"3,5 kg\" daarop gedruk. Hoeveel gram meel is dit?",
     "answer": "3 500",
     "topic": "Massa"
    },
    {
     "type": "input",
     "text": "Tamaties kos R18 per kilogram. Hoeveel kos 3 kg, in rand?",
     "answer": "54",
     "topic": "Massa"
    },
    {
     "type": "input",
     "text": "'n Resep vir 4 mense gebruik 250 g rys. Hoeveel gram rys is nodig vir 12 mense?",
     "answer": "750",
     "topic": "Massa"
    }
   ]
  },
  {
   "id": 703,
   "chapter": 7,
   "name": "Inhoudsmaat",
   "fullName": "Inhoudsmaat: milliliter en liter",
   "lesson": {
    "heading": "Inhoudsmaat: milliliter en liter",
    "sub": "Hoofstuk 7 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/kettle.webp\" srcset=\"/assets/stickers/kettle@2x.webp 2x\" alt=\"\"><p><strong>Inhoudsmaat</strong> is hoeveel 'n houer kan hou. Klein hoeveelhede word in <strong>milliliter (mℓ)</strong> gemeet; groter hoeveelhede in <strong>liter (ℓ)</strong>. <strong>1 ℓ = 1&nbsp;000 mℓ</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Inhoudsmaat skryf</div><p>Ons skryf 5 ℓ, 250 mℓ, 2 ℓ 80 mℓ of 2 ¾ ℓ. 'n Bottel gemerk <strong>1,5 ℓ</strong> hou 1 ½ ℓ = 1&nbsp;500 mℓ. 'n Hoë houer hou nie altyd meer as 'n kort, wye een nie.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Maatbeker lees en omskakel</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 220 330\" style=\"width:130px;display:inline-block;margin:6px 10px;vertical-align:middle\" role=\"img\" aria-label=\"maatbeker\"><path d=\"M40 24 V300 Q40 316 56 316 H164 Q180 316 180 300 V24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\"/><rect x=\"42\" y=\"118.0\" width=\"136\" height=\"196.0\" fill=\"rgba(56,189,248,.45)\"/><line x1=\"180\" y1=\"274.0\" x2=\"164\" y2=\"274.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"248.0\" x2=\"164\" y2=\"248.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"222.0\" x2=\"164\" y2=\"222.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"196.0\" x2=\"164\" y2=\"196.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"170.0\" x2=\"152\" y2=\"170.0\" stroke=\"currentColor\" stroke-width=\"3\"/><text x=\"148\" y=\"177\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">500</text><line x1=\"180\" y1=\"144.0\" x2=\"164\" y2=\"144.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"118.0\" x2=\"164\" y2=\"118.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"92.0\" x2=\"164\" y2=\"92.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"66.0\" x2=\"164\" y2=\"66.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"40.0\" x2=\"152\" y2=\"40.0\" stroke=\"currentColor\" stroke-width=\"3\"/><text x=\"148\" y=\"47\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">1 ℓ</text><text x=\"186\" y=\"20\" font-size=\"16\" fill=\"currentColor\">mℓ</text></svg>Elke klein merk is 100 mℓ. Die water is 2 merke bo 500 mℓ: <strong>700 mℓ</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>3&nbsp;750 mℓ = <strong>3 ℓ 750 mℓ</strong>; 4 ½ ℓ = <strong>4&nbsp;500 mℓ</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Meng sap 1 deel tot 4 dele water: 200 mℓ sap het 4 × 200 = <strong>800 mℓ</strong> water nodig.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Hoeveel glase kan jy vol maak?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Jy gooi 3 ℓ water in glase van 500 mℓ. Gebruik eers dieselfde eenheid: 3 ℓ = 3&nbsp;000 mℓ.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Deel dan: <span class=\"math\">3&nbsp;000 ÷ 500 = 6</span>. Jy kan <strong>6 glase</strong> vol maak.</span></div></div><div class=\"g4-sim\" id=\"g5-s703\"><h4>🎮 Minste tot Meeste</h4><p class=\"how\">Die etikette gebruik verskillende eenhede. Die prente wys nie die grootte nie: lees die etikette.</p><div class=\"g4-row\" data-k=\"cards\" style=\"flex-wrap:wrap;justify-content:center\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"clear\">Begin weer</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt, shuffle, stk } = window.G4;\n  const box = q(root, 'cards'), out = q(root, 'out');\n  let items = [], order = [];\n  const FR = { 250: '¼', 500: '½', 750: '¾' };\n  function form(v) {\n    const l = Math.floor(v / 1000), r = v % 1000, k = rnd(0, 2);\n    if (r === 0) return l + ' ℓ';\n    if (r === 500 && k === 0) return l + L.dec + '5 ℓ';\n    if (FR[r] && k < 2) return (l ? l + ' ' : '') + FR[r] + ' ℓ';\n    if (l && k === 1) return l + ' ℓ ' + r + ' mℓ';\n    return fmt(v) + ' mℓ';\n  }\n  function draw() {\n    box.innerHTML = items.map((it, i) => { const n = order.indexOf(i); return '<button class=\"g4-btn ghost\" data-i=\"' + i + '\" aria-pressed=\"' + (n >= 0) + '\" style=\"display:flex;flex-direction:column;align-items:center;gap:4px;min-width:130px;padding:10px 8px;position:relative\">' + stk(it.s, '') + '<span style=\"font-size:22px;font-weight:800\">' + it.f + '</span>' + (n >= 0 ? '<span style=\"position:absolute;top:4px;left:8px;font-size:20px;font-weight:900;color:#fbbf24\">' + (n + 1) + '</span>' : '') + '</button>'; }).join('');\n    box.querySelectorAll('.g4-stk').forEach(im => { im.style.width = '56px'; im.style.height = '56px'; });\n  }\n  function fresh() {\n    const pool = new Set();\n    while (pool.size < 4) { const v = rnd(1, 12) * 250 + (Math.random() < 0.5 ? rnd(1, 9) * 10 : 0); pool.add(v); }\n    const ST = shuffle(['plastic-bottle', 'juice-box', 'milk', 'glass-jar']);\n    items = shuffle([...pool]).map((v, i) => ({ v, f: form(v), s: ST[i] })); order = []; draw();\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.i !== undefined) {\n      const i = +b.dataset.i, n = order.indexOf(i);\n      if (n >= 0) order.splice(n, 1); else order.push(i);\n      draw();\n      if (order.length === 4) {\n        const ok = order.every((i, k) => k === 0 || items[order[k - 1]].v < items[i].v);\n        const list = items.slice().sort((a, b) => a.v - b.v).map(it => /ℓ/.test(it.f) ? it.f + ' = ' + fmt(it.v) + ' mℓ' : it.f).join('; ');\n        out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = (ok ? L.good : L.bad) + ' ' + list;\n      }\n      return;\n    }\n    if (b.dataset.k === 'new') fresh(); else if (b.dataset.k === 'clear') { order = []; draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  });\n  fresh();\n})(__rev({\"dec\":\",\",\"ask\":\"Tik op die houers in volgorde: die een wat die minste hou, eerste.\",\"good\":\"Korrekte volgorde!\",\"bad\":\"Nie heeltemal nie. Skakel hulle almal na milliliter om om te vergelyk:\"}), document.getElementById('g5-s703')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Om te vergelyk, skakel alles na milliliter om: ¾ ℓ = 750 mℓ, 1 ℓ 80 mℓ = 1&nbsp;080 mℓ.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "1 ℓ = ? mℓ",
     "answer": "1 000",
     "topic": "Inhoudsmaat"
    },
    {
     "type": "mc",
     "text": "2 640 mℓ is dieselfde as …",
     "options": [
      "264 ℓ",
      "2 ℓ 64 mℓ",
      "2 ℓ 640 mℓ",
      "26 ℓ 40 mℓ"
     ],
     "answer": 2,
     "topic": "Inhoudsmaat"
    },
    {
     "type": "input",
     "text": "6 ½ ℓ = ? mℓ",
     "answer": "6 500",
     "topic": "Inhoudsmaat"
    },
    {
     "type": "input",
     "text": "Hoeveel water is in die maatbeker, in mℓ?<svg viewBox=\"0 0 220 330\" style=\"width:130px;display:inline-block;margin:6px 10px;vertical-align:middle\" role=\"img\" aria-label=\"maatbeker\"><path d=\"M40 24 V300 Q40 316 56 316 H164 Q180 316 180 300 V24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\"/><rect x=\"42\" y=\"144.0\" width=\"136\" height=\"170.0\" fill=\"rgba(56,189,248,.45)\"/><line x1=\"180\" y1=\"274.0\" x2=\"164\" y2=\"274.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"248.0\" x2=\"164\" y2=\"248.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"222.0\" x2=\"164\" y2=\"222.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"196.0\" x2=\"164\" y2=\"196.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"170.0\" x2=\"152\" y2=\"170.0\" stroke=\"currentColor\" stroke-width=\"3\"/><text x=\"148\" y=\"177\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">500</text><line x1=\"180\" y1=\"144.0\" x2=\"164\" y2=\"144.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"118.0\" x2=\"164\" y2=\"118.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"92.0\" x2=\"164\" y2=\"92.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"66.0\" x2=\"164\" y2=\"66.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"180\" y1=\"40.0\" x2=\"152\" y2=\"40.0\" stroke=\"currentColor\" stroke-width=\"3\"/><text x=\"148\" y=\"47\" font-size=\"19\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">1 ℓ</text><text x=\"186\" y=\"20\" font-size=\"16\" fill=\"currentColor\">mℓ</text></svg>",
     "answer": "600",
     "topic": "Inhoudsmaat"
    },
    {
     "type": "mc",
     "text": "Watter bottel hou die meeste?",
     "options": [
      "1 ℓ 80 mℓ",
      "1 ¼ ℓ",
      "1,5 ℓ",
      "1 450 mℓ"
     ],
     "answer": 2,
     "topic": "Inhoudsmaat"
    },
    {
     "type": "mc",
     "text": "Watter eenheid sal jy vir 'n dosis hoesmedisyne gebruik?",
     "options": [
      "km",
      "mℓ",
      "ℓ",
      "kg"
     ],
     "answer": 1,
     "topic": "Inhoudsmaat"
    },
    {
     "type": "input",
     "text": "'n 2 ℓ-bottel sap word in glase gegooi wat elk 250 mℓ hou. Hoeveel glase kan vol gemaak word?",
     "answer": "8",
     "topic": "Inhoudsmaat"
    },
    {
     "type": "input",
     "text": "Koeldrankstroop word 1 deel stroop tot 4 dele water gemeng. Hoeveel mℓ water is nodig vir 300 mℓ stroop?",
     "answer": "1 200",
     "topic": "Inhoudsmaat"
    }
   ]
  },
  {
   "id": 704,
   "chapter": 7,
   "name": "Temperatuur",
   "fullName": "Temperatuur in grade Celsius",
   "lesson": {
    "heading": "Temperatuur in grade Celsius",
    "sub": "Hoofstuk 7 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/ice-cubes.webp\" srcset=\"/assets/stickers/ice-cubes@2x.webp 2x\" alt=\"\"><p>'n <strong>Termometer</strong> meet hoe warm of koud iets is, in <strong>grade Celsius (°C)</strong>. Die vloeistof in die buis styg as dit warmer word.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Temperature om te onthou</div><p>Suiwer water vries by <strong>0 °C</strong> en kook by <strong>100 °C</strong>. 'n Gesonde mens se liggaam is omtrent <strong>37 °C</strong>. 'n Warm somersdag is omtrent 30 °C; 'n koue wintersoggend omtrent 5 °C.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Termometer lees</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 140 384\" style=\"width:96px;display:inline-block;margin:6px 10px;vertical-align:middle\" role=\"img\" aria-label=\"termometer\"><rect x=\"44\" y=\"18\" width=\"24\" height=\"326\" rx=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"56\" cy=\"356\" r=\"20\" fill=\"#ef4444\"/><rect x=\"50\" y=\"157.5\" width=\"12\" height=\"192.5\" fill=\"#ef4444\"/><line x1=\"70\" y1=\"330.0\" x2=\"88\" y2=\"330.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"337\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">0</text><line x1=\"70\" y1=\"322.5\" x2=\"78\" y2=\"322.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"315.0\" x2=\"78\" y2=\"315.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"307.5\" x2=\"78\" y2=\"307.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"300.0\" x2=\"78\" y2=\"300.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"292.5\" x2=\"83\" y2=\"292.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"285.0\" x2=\"78\" y2=\"285.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"277.5\" x2=\"78\" y2=\"277.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"270.0\" x2=\"78\" y2=\"270.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"262.5\" x2=\"78\" y2=\"262.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"255.0\" x2=\"88\" y2=\"255.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"262\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">10</text><line x1=\"70\" y1=\"247.5\" x2=\"78\" y2=\"247.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"240.0\" x2=\"78\" y2=\"240.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"232.5\" x2=\"78\" y2=\"232.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"225.0\" x2=\"78\" y2=\"225.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"217.5\" x2=\"83\" y2=\"217.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"210.0\" x2=\"78\" y2=\"210.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"202.5\" x2=\"78\" y2=\"202.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"195.0\" x2=\"78\" y2=\"195.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"187.5\" x2=\"78\" y2=\"187.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"180.0\" x2=\"88\" y2=\"180.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"187\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">20</text><line x1=\"70\" y1=\"172.5\" x2=\"78\" y2=\"172.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"165.0\" x2=\"78\" y2=\"165.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"157.5\" x2=\"78\" y2=\"157.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"150.0\" x2=\"78\" y2=\"150.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"142.5\" x2=\"83\" y2=\"142.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"135.0\" x2=\"78\" y2=\"135.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"127.5\" x2=\"78\" y2=\"127.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"120.0\" x2=\"78\" y2=\"120.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"112.5\" x2=\"78\" y2=\"112.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"105.0\" x2=\"88\" y2=\"105.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"112\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">30</text><line x1=\"70\" y1=\"97.5\" x2=\"78\" y2=\"97.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"90.0\" x2=\"78\" y2=\"90.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"82.5\" x2=\"78\" y2=\"82.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"75.0\" x2=\"78\" y2=\"75.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"67.5\" x2=\"83\" y2=\"67.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"60.0\" x2=\"78\" y2=\"60.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"52.5\" x2=\"78\" y2=\"52.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"45.0\" x2=\"78\" y2=\"45.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"37.5\" x2=\"78\" y2=\"37.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"30.0\" x2=\"88\" y2=\"30.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"37\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">40</text><text x=\"94\" y=\"372\" font-size=\"18\" fill=\"currentColor\">°C</text></svg>Die getalle gaan op in tiene. Elke klein merk is 1 °C. Die rooi lyn is 3 merke bo 20: <strong>23 °C</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Om 08:00 was dit 9 °C; om 14:00 was dit 26 °C. Dit het 26 − 9 = <strong>17 °C</strong> warmer geword.</span></div></div><div class=\"g4-sim\" id=\"g5-s704\"><h4>🎮 Oggend en Middag</h4><p class=\"how\">Twee termometers op dieselfde plek, om 08:00 en om 14:00.</p><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 370\" style=\"max-width:320px\" role=\"img\" aria-label=\"twee termometers\"></svg></div><div class=\"g4-row\" style=\"font-size:19px;align-items:center\"><span style=\"white-space:nowrap\">08:00: <input class=\"g4-input\" data-k=\"a\" inputmode=\"numeric\" aria-label=\"oggendtemperatuur\" style=\"width:56px\"> °C</span> <span style=\"white-space:nowrap\">14:00: <input class=\"g4-input\" data-k=\"b\" inputmode=\"numeric\" aria-label=\"middagtemperatuur\" style=\"width:56px\"> °C</span></div><div class=\"g4-row\" style=\"font-size:19px;align-items:center\">Verskil: <input class=\"g4-input\" data-k=\"d\" inputmode=\"numeric\" aria-label=\"verskil\" style=\"width:60px\"> °C</div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const svg = q(root, 'svg'), out = q(root, 'out'), ia = q(root, 'a'), ib = q(root, 'b'), id = q(root, 'd');\n  let A = 0, B = 0;\n  const top = 36, bot = 316, Y = v => bot - v / 40 * (bot - top);\n  function th(x, t, lab) {\n    let s = '<text x=\"' + (x + 40) + '\" y=\"22\" font-size=\"19\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#e2e8f0\">' + lab + '</text>';\n    s += '<rect x=\"' + (x + 28) + '\" y=\"' + (top - 10) + '\" width=\"24\" height=\"' + (bot - top + 24) + '\" rx=\"12\" fill=\"rgba(255,255,255,.06)\" stroke=\"#e2e8f0\" stroke-width=\"3\"/><circle cx=\"' + (x + 40) + '\" cy=\"' + (bot + 26) + '\" r=\"19\" fill=\"#ef4444\"/><rect x=\"' + (x + 34) + '\" y=\"' + Y(t).toFixed(1) + '\" width=\"12\" height=\"' + (bot + 14 - Y(t)).toFixed(1) + '\" fill=\"#ef4444\"/>';\n    for (let v = 0; v <= 40; v++) { const yy = Y(v).toFixed(1), w = v % 10 === 0 ? 18 : v % 5 === 0 ? 13 : 8; s += '<line x1=\"' + (x + 54) + '\" y1=\"' + yy + '\" x2=\"' + (x + 54 + w) + '\" y2=\"' + yy + '\" stroke=\"#e2e8f0\" stroke-width=\"' + (v % 5 ? 1.5 : 2.5) + '\"/>'; if (v % 10 === 0) s += '<text x=\"' + (x + 78) + '\" y=\"' + (+yy + 7) + '\" font-size=\"20\" font-weight=\"700\" fill=\"#e2e8f0\">' + v + '</text>'; }\n    return s;\n  }\n  function fresh() {\n    A = rnd(4, 22); B = A + rnd(3, 16); if (B > 39) B = 39;\n    svg.innerHTML = th(30, A, L.morning) + th(220, B, L.afternoon);\n    [ia, ib, id].forEach(i => { i.value = ''; i.style.borderColor = ''; });\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const oa = num(ia.value) === A, ob = num(ib.value) === B, od = num(id.value) === B - A;\n    [[ia, oa], [ib, ob], [id, od]].forEach(([i, ok]) => { i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; });\n    if (oa && ob && od) { out.className = 'g4-out good'; out.innerHTML = L.good(A, B, B - A); }\n    else { out.className = 'g4-out bad'; out.innerHTML = !oa || !ob ? L.badRead : L.badDiff(num(ia.value), num(ib.value)); }\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"morning\":\"08:00\",\"afternoon\":\"14:00\",\"ask\":\"Lees albei termometers, en bereken dan hoeveel warmer dit geword het.\",\"good\":{\"__fn\":\"(a, b, d) => 'Reg! ' + b + ' − ' + a + ' = ' + d + ' °C warmer.'\"},\"badRead\":\"Kyk weer na jou lesings: elke klein merk is 1 °C. Tel op van die naaste getal.\",\"badDiff\":{\"__fn\":\"(a, b) => 'Jou lesings is reg. Die verskil is die groter temperatuur min die kleiner een.'\"}}), document.getElementById('g5-s704')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Lees met jou oog gelyk met die bopunt van die rooi lyn, en kyk wat een klein merk beteken.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Watter temperatuur wys die termometer, in °C?<svg viewBox=\"0 0 140 384\" style=\"width:96px;display:inline-block;margin:6px 10px;vertical-align:middle\" role=\"img\" aria-label=\"termometer\"><rect x=\"44\" y=\"18\" width=\"24\" height=\"326\" rx=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"56\" cy=\"356\" r=\"20\" fill=\"#ef4444\"/><rect x=\"50\" y=\"195.0\" width=\"12\" height=\"155.0\" fill=\"#ef4444\"/><line x1=\"70\" y1=\"330.0\" x2=\"88\" y2=\"330.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"337\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">0</text><line x1=\"70\" y1=\"322.5\" x2=\"78\" y2=\"322.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"315.0\" x2=\"78\" y2=\"315.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"307.5\" x2=\"78\" y2=\"307.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"300.0\" x2=\"78\" y2=\"300.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"292.5\" x2=\"83\" y2=\"292.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"285.0\" x2=\"78\" y2=\"285.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"277.5\" x2=\"78\" y2=\"277.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"270.0\" x2=\"78\" y2=\"270.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"262.5\" x2=\"78\" y2=\"262.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"255.0\" x2=\"88\" y2=\"255.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"262\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">10</text><line x1=\"70\" y1=\"247.5\" x2=\"78\" y2=\"247.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"240.0\" x2=\"78\" y2=\"240.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"232.5\" x2=\"78\" y2=\"232.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"225.0\" x2=\"78\" y2=\"225.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"217.5\" x2=\"83\" y2=\"217.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"210.0\" x2=\"78\" y2=\"210.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"202.5\" x2=\"78\" y2=\"202.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"195.0\" x2=\"78\" y2=\"195.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"187.5\" x2=\"78\" y2=\"187.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"180.0\" x2=\"88\" y2=\"180.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"187\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">20</text><line x1=\"70\" y1=\"172.5\" x2=\"78\" y2=\"172.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"165.0\" x2=\"78\" y2=\"165.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"157.5\" x2=\"78\" y2=\"157.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"150.0\" x2=\"78\" y2=\"150.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"142.5\" x2=\"83\" y2=\"142.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"135.0\" x2=\"78\" y2=\"135.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"127.5\" x2=\"78\" y2=\"127.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"120.0\" x2=\"78\" y2=\"120.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"112.5\" x2=\"78\" y2=\"112.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"105.0\" x2=\"88\" y2=\"105.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"112\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">30</text><line x1=\"70\" y1=\"97.5\" x2=\"78\" y2=\"97.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"90.0\" x2=\"78\" y2=\"90.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"82.5\" x2=\"78\" y2=\"82.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"75.0\" x2=\"78\" y2=\"75.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"67.5\" x2=\"83\" y2=\"67.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"60.0\" x2=\"78\" y2=\"60.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"52.5\" x2=\"78\" y2=\"52.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"45.0\" x2=\"78\" y2=\"45.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"37.5\" x2=\"78\" y2=\"37.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"30.0\" x2=\"88\" y2=\"30.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"37\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">40</text><text x=\"94\" y=\"372\" font-size=\"18\" fill=\"currentColor\">°C</text></svg>",
     "answer": "18",
     "topic": "Temperatuur"
    },
    {
     "type": "mc",
     "text": "By watter temperatuur kook suiwer water?",
     "options": [
      "100 °C",
      "0 °C",
      "37 °C",
      "50 °C"
     ],
     "answer": 0,
     "topic": "Temperatuur"
    },
    {
     "type": "mc",
     "text": "By watter temperatuur vries suiwer water?",
     "options": [
      "10 °C",
      "37 °C",
      "100 °C",
      "0 °C"
     ],
     "answer": 3,
     "topic": "Temperatuur"
    },
    {
     "type": "mc",
     "text": "Wat is die normale liggaamstemperatuur van 'n gesonde mens?",
     "options": [
      "47 °C",
      "100 °C",
      "25 °C",
      "37 °C"
     ],
     "answer": 3,
     "topic": "Temperatuur"
    },
    {
     "type": "input",
     "text": "In die oggend was dit 7 °C. In die middag was dit 23 °C. Hoeveel grade warmer was die middag?",
     "answer": "16",
     "topic": "Temperatuur"
    },
    {
     "type": "mc",
     "text": "Wat is die waarskynlikste temperatuur van 'n koppie warm tee?",
     "options": [
      "7 °C",
      "20 °C",
      "70 °C",
      "170 °C"
     ],
     "answer": 2,
     "topic": "Temperatuur"
    },
    {
     "type": "input",
     "text": "Die temperatuur styg met 8 °C van wat hierdie termometer wys. Wat is die temperatuur dan, in °C?<svg viewBox=\"0 0 140 384\" style=\"width:96px;display:inline-block;margin:6px 10px;vertical-align:middle\" role=\"img\" aria-label=\"termometer\"><rect x=\"44\" y=\"18\" width=\"24\" height=\"326\" rx=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"56\" cy=\"356\" r=\"20\" fill=\"#ef4444\"/><rect x=\"50\" y=\"127.5\" width=\"12\" height=\"222.5\" fill=\"#ef4444\"/><line x1=\"70\" y1=\"330.0\" x2=\"88\" y2=\"330.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"337\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">0</text><line x1=\"70\" y1=\"322.5\" x2=\"78\" y2=\"322.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"315.0\" x2=\"78\" y2=\"315.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"307.5\" x2=\"78\" y2=\"307.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"300.0\" x2=\"78\" y2=\"300.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"292.5\" x2=\"83\" y2=\"292.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"285.0\" x2=\"78\" y2=\"285.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"277.5\" x2=\"78\" y2=\"277.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"270.0\" x2=\"78\" y2=\"270.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"262.5\" x2=\"78\" y2=\"262.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"255.0\" x2=\"88\" y2=\"255.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"262\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">10</text><line x1=\"70\" y1=\"247.5\" x2=\"78\" y2=\"247.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"240.0\" x2=\"78\" y2=\"240.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"232.5\" x2=\"78\" y2=\"232.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"225.0\" x2=\"78\" y2=\"225.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"217.5\" x2=\"83\" y2=\"217.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"210.0\" x2=\"78\" y2=\"210.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"202.5\" x2=\"78\" y2=\"202.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"195.0\" x2=\"78\" y2=\"195.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"187.5\" x2=\"78\" y2=\"187.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"180.0\" x2=\"88\" y2=\"180.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"187\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">20</text><line x1=\"70\" y1=\"172.5\" x2=\"78\" y2=\"172.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"165.0\" x2=\"78\" y2=\"165.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"157.5\" x2=\"78\" y2=\"157.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"150.0\" x2=\"78\" y2=\"150.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"142.5\" x2=\"83\" y2=\"142.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"135.0\" x2=\"78\" y2=\"135.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"127.5\" x2=\"78\" y2=\"127.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"120.0\" x2=\"78\" y2=\"120.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"112.5\" x2=\"78\" y2=\"112.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"105.0\" x2=\"88\" y2=\"105.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"112\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">30</text><line x1=\"70\" y1=\"97.5\" x2=\"78\" y2=\"97.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"90.0\" x2=\"78\" y2=\"90.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"82.5\" x2=\"78\" y2=\"82.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"75.0\" x2=\"78\" y2=\"75.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"67.5\" x2=\"83\" y2=\"67.5\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"70\" y1=\"60.0\" x2=\"78\" y2=\"60.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"52.5\" x2=\"78\" y2=\"52.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"45.0\" x2=\"78\" y2=\"45.0\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"37.5\" x2=\"78\" y2=\"37.5\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"30.0\" x2=\"88\" y2=\"30.0\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"94\" y=\"37\" font-size=\"20\" font-weight=\"700\" fill=\"currentColor\">40</text><text x=\"94\" y=\"372\" font-size=\"18\" fill=\"currentColor\">°C</text></svg>",
     "answer": "35",
     "topic": "Temperatuur"
    },
    {
     "type": "input",
     "text": "Op een dag was dit 19 °C in Kaapstad, 34 °C in Upington en 27 °C in Bloemfontein. Hoeveel grade warmer was die warmste dorp as die koelste dorp?",
     "answer": "15",
     "topic": "Temperatuur"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 7,
  "chapterName": "Lengte, Massa, Inhoudsmaat en Temperatuur",
  "topics": [
   {
    "name": "Lengte",
    "questions": [
     {
      "num": "1",
      "text": "Skakel om.",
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
      "text": "Skryf van die kortste tot die langste: 1 km 50 m; 1 200 m; ¾ km; 1 ½ km",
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
      "text": "Watter eenheid sal jy gebruik: mm, cm, m of km?",
      "parts": [
       {
        "label": "a)",
        "text": "die lengte van 'n spyker",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "die hoogte van 'n deur",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "die afstand van Durban na Johannesburg",
        "marks": 1
       }
      ]
     },
     {
      "num": "4",
      "text": "'n Bouer het 8 planke nodig, elk 1 m 25 cm lank. Wat is hulle totale lengte in meter?",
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
    "name": "Massa",
    "questions": [
     {
      "num": "5",
      "text": "Skakel om.",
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
      "text": "Skryf van die swaarste tot die ligste: 2 kg 50 g; 2 ½ kg; 2 300 g; 1 950 g",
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
      "text": "Appels kos R24 per kilogram. Wat kos hierdie?",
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
      "text": "'n Resep vir 6 muffins gebruik 150 g meel. Hoeveel meel is nodig vir:",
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
    "name": "Inhoudsmaat",
    "questions": [
     {
      "num": "9",
      "text": "Skakel om.",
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
      "text": "'n 1 ℓ-bottel melk word in koppies van 200 mℓ gegooi. Hoeveel koppies kan vol gemaak word?",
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
      "text": "Sap word 1 deel konsentraat tot 4 dele water gemeng.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel water is nodig vir 250 mℓ konsentraat?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Hoeveel sap is dit altesaam? Skryf dit in ℓ en mℓ.",
        "marks": 2
       }
      ]
     },
     {
      "num": "12",
      "text": "Thabo sê 'n hoë glas hou altyd meer as 'n kort glas. Is hy reg? Verduidelik.",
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
    "name": "Temperatuur",
    "questions": [
     {
      "num": "13",
      "text": "Skryf die temperatuur in °C.",
      "parts": [
       {
        "label": "a)",
        "text": "Suiwer water vries by …",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Suiwer water kook by …",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "'n Gesonde liggaam is omtrent …",
        "marks": 1
       }
      ]
     },
     {
      "num": "14",
      "text": "Die tabel wys die laagste en hoogste temperature op drie dae: Maandag 8 °C en 21 °C; Dinsdag 11 °C en 26 °C; Woensdag 6 °C en 19 °C.",
      "parts": [
       {
        "label": "a)",
        "text": "Wat was die verskil op Maandag?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Wat was die verskil op Dinsdag?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Wat was die verskil op Woensdag?",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "Wat was die hoogste temperatuur van die drie dae?",
        "marks": 1
       }
      ]
     },
     {
      "num": "15",
      "text": "Skat die temperatuur van elkeen in °C.",
      "parts": [
       {
        "label": "a)",
        "text": "'n koue koeldrank reg uit die yskas",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "warm badwater",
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
  "chapterName": "Hoofstuk 7 — Lengte, Massa, Inhoudsmaat en Temperatuur",
  "topics": [
   {
    "name": "Lengte",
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
      "note": "85 ÷ 10 = 8 res 5"
     },
     {
      "num": "Q1d",
      "ans": "5 m 26 cm",
      "note": "526 ÷ 100 = 5 res 26"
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
      "note": "omtrent 2 m (cm is ook reg)"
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
    "name": "Massa",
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
      "note": "helfte van R24"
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
    "name": "Inhoudsmaat",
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
      "note": "nee: 'n kort, wye glas kan meer hou as 'n hoë, smal een; die wydte tel ook"
     }
    ]
   },
   {
    "name": "Temperatuur",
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
      "note": "Dinsdag"
     },
     {
      "num": "Q15a",
      "ans": "± 5 °C",
      "note": "enigiets van omtrent 2 °C tot 8 °C"
     },
     {
      "num": "Q15b",
      "ans": "± 40 °C",
      "note": "enigiets van omtrent 35 °C tot 45 °C"
     }
    ]
   }
  ]
 }
});
