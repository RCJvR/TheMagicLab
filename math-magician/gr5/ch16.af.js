// Math Magician — Grade 5, Chapter 16 (Datahantering en Waarskynlikheid) — Afrikaans
// Generated from one bilingual source (scripts/math-gr5/gen_ch16.js); edit both languages there.
MathMagician.registerChapter(16, {
 "topics": [
  {
   "id": 1601,
   "chapter": 16,
   "name": "Telmerke en die modus",
   "fullName": "Data insamel en organiseer: telmerke, orden en die modus",
   "lesson": {
    "heading": "Data insamel en organiseer: telmerke, orden en die modus",
    "sub": "Hoofstuk 16 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/ant.webp\" srcset=\"/assets/stickers/ant@2x.webp 2x\" alt=\"\"><p>Om 'n vraag met data te beantwoord, <strong>samel</strong> ons dit <strong>in</strong> (dikwels met telmerke), <strong>organiseer</strong> dit in 'n tabel, wys dit in 'n grafiek en <strong>lees</strong> dan wat dit vir ons sê.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die modus</div><p>Die <strong>modus</strong> is die waarde wat die <strong>meeste</strong> in 'n stel data voorkom. Skoengroottes 4, 5, 5, 6, 5, 7, 4, 5: grootte 5 kom 4 keer voor, so die modus is <strong>5</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Data organiseer</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Telmerke word in groepe van vyf gemaak: vier strepies en 'n vyfde daaroor. 2 groepe van vyf en nog 3 = <strong>13</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Om die data te orden, skryf die groepe van die kleinste tot die grootste: visse 3, voëls 5, honde 8, katte 12.</span></div></div><div class=\"g4-sim\" id=\"g5-s1601\"><h4>🎮 Vind die Modus</h4><p class=\"how\">Wenk: maak 'n telmerk vir elke waarde terwyl jy deur die lys gaan.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:19px\"></div><div data-k=\"list\" style=\"text-align:center;margin:6px 0\"></div><div class=\"g4-row\" style=\"font-size:18px;align-items:center\">modus <input class=\"g4-input\" data-k=\"mode\" inputmode=\"numeric\" aria-label=\"modus\" style=\"width:64px\"> kom voor <input class=\"g4-input\" data-k=\"count\" inputmode=\"numeric\" aria-label=\"hoeveel keer\" style=\"width:56px\"> keer</div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div data-k=\"tally\"></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, shuffle } = window.G4;\n  const list = q(root, 'list'), task = q(root, 'task'), tally = q(root, 'tally'), out = q(root, 'out'), im = q(root, 'mode'), ic = q(root, 'count');\n  let data = [], mode = 0, cnt = 0, ctx = 0;\n  function fresh() {\n    ctx = rnd(0, L.ctx.length - 1); const [lo, hi] = [[2, 8], [9, 13], [1, 6], [20, 28]][ctx];\n    const vals = []; for (let v = lo; v <= hi; v++) vals.push(v);\n    mode = vals[rnd(0, vals.length - 1)]; cnt = rnd(4, 6);\n    data = Array(cnt).fill(mode);\n    while (data.length < rnd(15, 20)) { const v = vals[rnd(0, vals.length - 1)]; if (v !== mode && data.filter(x => x === v).length < cnt - 1) data.push(v); }\n    data = shuffle(data);\n    task.textContent = L.ctx[ctx]; list.innerHTML = data.map(v => '<span style=\"display:inline-block;margin:3px;padding:4px 9px;border-radius:8px;background:rgba(255,255,255,.07);font-size:19px;font-weight:800\">' + v + '</span>').join('');\n    tally.innerHTML = ''; im.value = ''; ic.value = ''; out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const okM = num(im.value) === mode, okC = num(ic.value) === cnt;\n    im.style.borderColor = okM ? '#22c55e' : '#f43f5e'; ic.style.borderColor = okC ? '#22c55e' : '#f43f5e';\n    const vals = [...new Set(data)].sort((a, b) => a - b);\n    tally.innerHTML = '<table style=\"margin:6px auto;border-collapse:collapse;font-size:17px\">' + vals.map(v => { const n = data.filter(x => x === v).length; return '<tr><td style=\"padding:2px 10px;font-weight:800\">' + v + '</td><td style=\"padding:2px 10px;letter-spacing:2px\">' + '𝍸'.repeat(Math.floor(n / 5)) + ' ' + '|'.repeat(n % 5) + '</td><td style=\"padding:2px 10px\">' + n + '</td></tr>'; }).join('') + '</table>';\n    out.className = 'g4-out ' + (okM && okC ? 'good' : 'bad'); out.innerHTML = okM && okC ? L.good(mode, cnt) : L.bad;\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"ctx\":[\"Skoengroottes van leerders in 'n klas\",\"Ouderdomme van kinders by 'n partytjie\",\"Getal mense wat in elke huis woon\",\"Getal leerders in elke klas\"],\"ask\":\"Watter waarde kom die meeste voor? Tik die modus en hoeveel keer dit voorkom.\",\"good\":{\"__fn\":\"(m, c) => 'Reg! Die modus is ' + m + ': dit kom ' + c + ' keer voor, meer as enige ander waarde.'\"},\"bad\":\"Nie heeltemal nie. Kyk na die telmerktabel: watter waarde het die meeste merke?\"}), document.getElementById('g5-s1601')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Die modus is 'n waarde uit die data (soos grootte 5), nie die getal kere wat dit voorkom nie.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Skoengroottes: 3, 6, 4, 6, 5, 6, 3, 6. Wat is die modus?",
     "answer": "6",
     "topic": "Telmerke en die modus"
    },
    {
     "type": "input",
     "text": "Wat is die modus van 12, 15, 12, 18, 15, 12, 20?",
     "answer": "12",
     "topic": "Telmerke en die modus"
    },
    {
     "type": "mc",
     "text": "Wat sê die modus van 'n stel data vir jou?",
     "options": [
      "die waarde wat die meeste voorkom",
      "die grootste waarde",
      "die middelste waarde",
      "die totaal van al die waardes"
     ],
     "answer": 0,
     "topic": "Telmerke en die modus"
    },
    {
     "type": "input",
     "text": "'n Telling wys 3 groepe van vyf en nog 4 strepies. Watter getal is dit?",
     "answer": "19",
     "topic": "Telmerke en die modus"
    },
    {
     "type": "mc",
     "text": "Gunstelingvrugte in 'n klas: appels 9, piesangs 14, pere 4, druiwe 6. Orden hulle van die kleinste groep tot die grootste.",
     "options": [
      "piesangs, appels, druiwe, pere",
      "druiwe, pere, appels, piesangs",
      "pere, appels, druiwe, piesangs",
      "pere, druiwe, appels, piesangs"
     ],
     "answer": 3,
     "topic": "Telmerke en die modus"
    },
    {
     "type": "input",
     "text": "7 leerders hou die meeste van sokker, 12 van netbal, 5 van krieket en 6 van rugby. Hoeveel leerders is gevra?",
     "answer": "30",
     "topic": "Telmerke en die modus"
    },
    {
     "type": "mc",
     "text": "Jy wil uitvind hoe leerders skool toe reis. Watter vraag moet jy vra?",
     "options": [
      "Wat is jou naam?",
      "Reën dit vandag?",
      "Hoe kom jy by die skool?",
      "Hou jy van skool?"
     ],
     "answer": 2,
     "topic": "Telmerke en die modus"
    },
    {
     "type": "input",
     "text": "Ouderdomme: 10, 11, 10, 12, 11, 10, 11, 11. Hoeveel meer leerders is 11 jaar oud as 12 jaar oud?",
     "answer": "3",
     "topic": "Telmerke en die modus"
    }
   ]
  },
  {
   "id": 1602,
   "chapter": 16,
   "name": "Piktogramme en staafgrafieke",
   "fullName": "Piktogramme met 'n sleutel, en staafgrafieke",
   "lesson": {
    "heading": "Piktogramme met 'n sleutel, en staafgrafieke",
    "sub": "Hoofstuk 16 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/apple.webp\" srcset=\"/assets/stickers/apple@2x.webp 2x\" alt=\"\"><p>'n <strong>Piktogram</strong> gebruik prentjies om data te wys. As die getalle groot is, kan een prentjie vir <strong>baie</strong> items staan: die <strong>sleutel</strong> sê vir jou hoeveel.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 'n Sleutel lees</div><p>Sleutel: een ⚽ = 5 leerders. 'n Ry met 4 ⚽ staan vir 4 × 5 = <strong>20</strong> leerders. 'n Halwe prentjie staan vir die helfte van die sleutel: as een 🍎 = 10 appels, beteken 'n halwe 🍎 5 appels.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Staafgrafiek</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 306 190\" style=\"width:280px;display:block;margin:8px 0\" role=\"img\" aria-label=\"gunstelingkleure\"><line x1=\"40\" y1=\"160\" x2=\"296\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"40\" y1=\"10\" x2=\"40\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"36\" y1=\"160\" x2=\"296\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"165\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"36\" y1=\"136.66666666666666\" x2=\"296\" y2=\"136.66666666666666\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"141.66666666666666\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"36\" y1=\"113.33333333333334\" x2=\"296\" y2=\"113.33333333333334\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"118.33333333333334\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"36\" y1=\"90\" x2=\"296\" y2=\"90\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"95\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"36\" y1=\"66.66666666666667\" x2=\"296\" y2=\"66.66666666666667\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"71.66666666666667\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"36\" y1=\"43.33333333333333\" x2=\"296\" y2=\"43.33333333333333\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"48.33333333333333\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"36\" y1=\"20\" x2=\"296\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"25\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">12</text><rect x=\"46\" y=\"66.66666666666667\" width=\"46\" height=\"93.33333333333333\" fill=\"#38bdf8\"/><text x=\"69\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">rooi</text><rect x=\"110\" y=\"20\" width=\"46\" height=\"140\" fill=\"#38bdf8\"/><text x=\"133\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">blou</text><rect x=\"174\" y=\"101.66666666666666\" width=\"46\" height=\"58.333333333333336\" fill=\"#38bdf8\"/><text x=\"197\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">groen</text><rect x=\"238\" y=\"78.33333333333333\" width=\"46\" height=\"81.66666666666667\" fill=\"#38bdf8\"/><text x=\"261\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">geel</text></svg>Gunstelingkleure: rooi 8, blou 12, groen 5, geel 7. Blou is die gewildste; 12 − 5 = <strong>7</strong> meer leerders het blou as groen gekies.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Gevolgtrekking: die meeste leerders in hierdie klas hou van blou. Voorspelling: as ons 'n ander klas vra, kan blou ook gewild wees, maar ons kan nie seker wees nie.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Hoeveel prentjies moet jy teken?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Sleutel: een 📕 = 6 boeke. Jy wil 33 boeke wys, so deel deur die sleutel: 33 ÷ 6 = 5 res 3.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Die 3 boeke wat oorbly, is die helfte van 6, so teken 'n <strong>halwe</strong> prentjie daarvoor. Jy het <strong>5 ½</strong> prentjies nodig.</span></div></div><div class=\"g4-sim\" id=\"g5-s1602\"><h4>🎮 Lees die Piktogram</h4><p class=\"how\">Een prentjie staan vir meer as een item. Lees eers die sleutel.</p><div data-k=\"pic\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const pic = q(root, 'pic'), out = q(root, 'out');\n  let key = 5, vals = [], set = 0;\n  const icon = (half, col) => '<svg viewBox=\"0 0 30 30\" width=\"22\" height=\"22\" style=\"vertical-align:middle\" aria-hidden=\"true\">' + (half ? '<path d=\"M15 3 A12 12 0 0 0 15 27 Z\" fill=\"' + col + '\"/><circle cx=\"15\" cy=\"15\" r=\"12\" fill=\"none\" stroke=\"' + col + '\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/>' : '<circle cx=\"15\" cy=\"15\" r=\"12\" fill=\"' + col + '\"/>') + '</svg>';\n  function fresh() {\n    key = [2, 4, 5, 10][rnd(0, 3)]; set = rnd(0, L.sets.length - 1);\n    vals = L.sets[set].cats.map(() => (rnd(1, 7) + (key % 2 === 0 && Math.random() < 0.45 ? 0.5 : 0)) * key); // half a picture only when the key is even\n    const col = ['#f59e0b', '#22c55e', '#38bdf8', '#f472b6'][set];\n    pic.innerHTML = '<p style=\"text-align:center;font-weight:800;margin:4px 0\">' + L.sets[set].title + '</p><table style=\"margin:0 auto;border-collapse:collapse\">' + L.sets[set].cats.map((c, i) => { const n = vals[i] / key; return '<tr><td style=\"padding:4px 8px;font-weight:700;font-size:16px\">' + c + '</td><td style=\"padding:4px 4px;min-width:160px\">' + Array.from({ length: Math.floor(n) }, () => icon(false, col)).join('') + (n % 1 ? icon(true, col) : '') + '</td><td><input class=\"g4-input\" data-i=\"' + i + '\" inputmode=\"numeric\" aria-label=\"' + c + '\" style=\"width:62px\"></td></tr>'; }).join('') + '</table><p style=\"text-align:center;margin:6px 0;font-size:17px\">' + L.key(icon(false, col), key) + '</p>';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    let bad = 0; vals.forEach((v, i) => { const inp = pic.querySelector('[data-i=\"' + i + '\"]'), ok = num(inp.value) === v; inp.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok) bad++; });\n    const most = vals.indexOf(Math.max(...vals));\n    out.className = 'g4-out ' + (bad ? 'bad' : 'good'); out.innerHTML = bad ? L.bad(key, key / 2) : L.good(L.sets[set].cats[most], vals.reduce((a, b) => a + b, 0));\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"sets\":[{\"title\":\"Vrugte by die snoepie verkoop\",\"cats\":[\"appels\",\"piesangs\",\"lemoene\",\"pere\"]},{\"title\":\"Leerders wat skool toe stap\",\"cats\":[\"Graad 4\",\"Graad 5\",\"Graad 6\",\"Graad 7\"]},{\"title\":\"Motors wat by die skool verbyry\",\"cats\":[\"Maandag\",\"Dinsdag\",\"Woensdag\",\"Donderdag\"]},{\"title\":\"Boeke vanjaar gelees\",\"cats\":[\"Klas A\",\"Klas B\",\"Klas C\",\"Klas D\"]}],\"key\":{\"__fn\":\"(ic, k) => 'Sleutel: ' + ic + ' = ' + k + ' (\\\\'n halwe prentjie = ' + (k / 2) + ')'\"},\"ask\":\"Gebruik die sleutel: skryf hoeveel elke ry voorstel.\",\"bad\":{\"__fn\":\"(k, h) => 'Nie heeltemal nie. Elke hele prentjie staan vir ' + k + ' en elke halwe prentjie vir ' + h + '.'\"},\"good\":{\"__fn\":\"(c, t) => 'Reg! Die meeste was ' + c + ', en die totaal is ' + t + '.'\"}}), document.getElementById('g5-s1602')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Lees altyd die titel, die etikette en die sleutel voordat jy vrae oor 'n grafiek beantwoord.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "In 'n piktogram staan een ⚽ vir 4 leerders. 'n Ry het ⚽⚽⚽⚽⚽⚽. Hoeveel leerders is dit?",
     "answer": "24",
     "topic": "Piktogramme en staafgrafieke"
    },
    {
     "type": "input",
     "text": "Een 🍎 staan vir 10 appels. 'n Ry het 3 en 'n half 🍎. Hoeveel appels is dit?",
     "answer": "35",
     "topic": "Piktogramme en staafgrafieke"
    },
    {
     "type": "mc",
     "text": "Waarom gebruik 'n piktogram soms een prentjie vir baie items?",
     "options": [
      "om van die data weg te steek",
      "sodat groot getalle op die grafiek pas",
      "om dit kleurvol te maak",
      "omdat prentjies goedkoop is"
     ],
     "answer": 1,
     "topic": "Piktogramme en staafgrafieke"
    },
    {
     "type": "input",
     "text": "Hoeveel leerders het blou gekies?<svg viewBox=\"0 0 306 190\" style=\"width:280px;display:block;margin:8px 0\" role=\"img\" aria-label=\"gunstelingkleure\"><line x1=\"40\" y1=\"160\" x2=\"296\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"40\" y1=\"10\" x2=\"40\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"36\" y1=\"160\" x2=\"296\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"165\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"36\" y1=\"136.66666666666666\" x2=\"296\" y2=\"136.66666666666666\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"141.66666666666666\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"36\" y1=\"113.33333333333334\" x2=\"296\" y2=\"113.33333333333334\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"118.33333333333334\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"36\" y1=\"90\" x2=\"296\" y2=\"90\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"95\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"36\" y1=\"66.66666666666667\" x2=\"296\" y2=\"66.66666666666667\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"71.66666666666667\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"36\" y1=\"43.33333333333333\" x2=\"296\" y2=\"43.33333333333333\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"48.33333333333333\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"36\" y1=\"20\" x2=\"296\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"25\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">12</text><rect x=\"46\" y=\"90\" width=\"46\" height=\"70\" fill=\"#38bdf8\"/><text x=\"69\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">rooi</text><rect x=\"110\" y=\"55\" width=\"46\" height=\"105\" fill=\"#38bdf8\"/><text x=\"133\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">blou</text><rect x=\"174\" y=\"113.33333333333334\" width=\"46\" height=\"46.666666666666664\" fill=\"#38bdf8\"/><text x=\"197\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">groen</text><rect x=\"238\" y=\"20\" width=\"46\" height=\"140\" fill=\"#38bdf8\"/><text x=\"261\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">geel</text></svg>",
     "answer": "9",
     "topic": "Piktogramme en staafgrafieke"
    },
    {
     "type": "input",
     "text": "Hoeveel meer leerders het blou as groen gekies?<svg viewBox=\"0 0 306 190\" style=\"width:280px;display:block;margin:8px 0\" role=\"img\" aria-label=\"gunstelingkleure\"><line x1=\"40\" y1=\"160\" x2=\"296\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"40\" y1=\"10\" x2=\"40\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"36\" y1=\"160\" x2=\"296\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"165\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"36\" y1=\"136.66666666666666\" x2=\"296\" y2=\"136.66666666666666\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"141.66666666666666\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"36\" y1=\"113.33333333333334\" x2=\"296\" y2=\"113.33333333333334\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"118.33333333333334\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"36\" y1=\"90\" x2=\"296\" y2=\"90\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"95\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"36\" y1=\"66.66666666666667\" x2=\"296\" y2=\"66.66666666666667\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"71.66666666666667\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"36\" y1=\"43.33333333333333\" x2=\"296\" y2=\"43.33333333333333\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"48.33333333333333\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"36\" y1=\"20\" x2=\"296\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"25\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">12</text><rect x=\"46\" y=\"90\" width=\"46\" height=\"70\" fill=\"#38bdf8\"/><text x=\"69\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">rooi</text><rect x=\"110\" y=\"55\" width=\"46\" height=\"105\" fill=\"#38bdf8\"/><text x=\"133\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">blou</text><rect x=\"174\" y=\"113.33333333333334\" width=\"46\" height=\"46.666666666666664\" fill=\"#38bdf8\"/><text x=\"197\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">groen</text><rect x=\"238\" y=\"20\" width=\"46\" height=\"140\" fill=\"#38bdf8\"/><text x=\"261\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">geel</text></svg>",
     "answer": "5",
     "topic": "Piktogramme en staafgrafieke"
    },
    {
     "type": "input",
     "text": "Hoeveel leerders is altesaam gevra?<svg viewBox=\"0 0 306 190\" style=\"width:280px;display:block;margin:8px 0\" role=\"img\" aria-label=\"gunstelingkleure\"><line x1=\"40\" y1=\"160\" x2=\"296\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"40\" y1=\"10\" x2=\"40\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"36\" y1=\"160\" x2=\"296\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"165\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"36\" y1=\"136.66666666666666\" x2=\"296\" y2=\"136.66666666666666\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"141.66666666666666\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"36\" y1=\"113.33333333333334\" x2=\"296\" y2=\"113.33333333333334\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"118.33333333333334\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"36\" y1=\"90\" x2=\"296\" y2=\"90\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"95\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"36\" y1=\"66.66666666666667\" x2=\"296\" y2=\"66.66666666666667\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"71.66666666666667\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"36\" y1=\"43.33333333333333\" x2=\"296\" y2=\"43.33333333333333\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"48.33333333333333\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"36\" y1=\"20\" x2=\"296\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"25\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">12</text><rect x=\"46\" y=\"90\" width=\"46\" height=\"70\" fill=\"#38bdf8\"/><text x=\"69\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">rooi</text><rect x=\"110\" y=\"55\" width=\"46\" height=\"105\" fill=\"#38bdf8\"/><text x=\"133\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">blou</text><rect x=\"174\" y=\"113.33333333333334\" width=\"46\" height=\"46.666666666666664\" fill=\"#38bdf8\"/><text x=\"197\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">groen</text><rect x=\"238\" y=\"20\" width=\"46\" height=\"140\" fill=\"#38bdf8\"/><text x=\"261\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">geel</text></svg>",
     "answer": "31",
     "topic": "Piktogramme en staafgrafieke"
    },
    {
     "type": "mc",
     "text": "Watter gevolgtrekking kan jy uit die staafgrafiek maak?<svg viewBox=\"0 0 306 190\" style=\"width:280px;display:block;margin:8px 0\" role=\"img\" aria-label=\"gunstelingkleure\"><line x1=\"40\" y1=\"160\" x2=\"296\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"40\" y1=\"10\" x2=\"40\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"36\" y1=\"160\" x2=\"296\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"165\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"36\" y1=\"136.66666666666666\" x2=\"296\" y2=\"136.66666666666666\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"141.66666666666666\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"36\" y1=\"113.33333333333334\" x2=\"296\" y2=\"113.33333333333334\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"118.33333333333334\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"36\" y1=\"90\" x2=\"296\" y2=\"90\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"95\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"36\" y1=\"66.66666666666667\" x2=\"296\" y2=\"66.66666666666667\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"71.66666666666667\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"36\" y1=\"43.33333333333333\" x2=\"296\" y2=\"43.33333333333333\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"48.33333333333333\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"36\" y1=\"20\" x2=\"296\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".25\"/><text x=\"30\" y=\"25\" font-size=\"13\" text-anchor=\"end\" fill=\"currentColor\">12</text><rect x=\"46\" y=\"90\" width=\"46\" height=\"70\" fill=\"#38bdf8\"/><text x=\"69\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">rooi</text><rect x=\"110\" y=\"55\" width=\"46\" height=\"105\" fill=\"#38bdf8\"/><text x=\"133\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">blou</text><rect x=\"174\" y=\"113.33333333333334\" width=\"46\" height=\"46.666666666666664\" fill=\"#38bdf8\"/><text x=\"197\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">groen</text><rect x=\"238\" y=\"20\" width=\"46\" height=\"140\" fill=\"#38bdf8\"/><text x=\"261\" y=\"180\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">geel</text></svg>",
     "options": [
      "Rooi is die minste gewilde kleur.",
      "Geel is die gewildste kleur in hierdie groep.",
      "Almal hou van blou.",
      "Niemand hou van groen nie."
     ],
     "answer": 1,
     "topic": "Piktogramme en staafgrafieke"
    },
    {
     "type": "input",
     "text": "In 'n piktogram staan een 🚗 vir 4 motors. 26 motors het by die skool verbygery. Hoeveel prentjies is nodig? (Tik dit soos 4 1/2.)",
     "answer": "6 1/2",
     "altAnswers": [
      "6,5",
      "6.5",
      "13/2"
     ],
     "topic": "Piktogramme en staafgrafieke"
    }
   ]
  },
  {
   "id": 1603,
   "chapter": 16,
   "name": "Sirkelgrafieke",
   "fullName": "Sirkelgrafieke in breuke lees",
   "lesson": {
    "heading": "Sirkelgrafieke in breuke lees",
    "sub": "Hoofstuk 16 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/pap-bowl.webp\" srcset=\"/assets/stickers/pap-bowl@2x.webp 2x\" alt=\"\"><p>'n <strong>Sirkelgrafiek</strong> is 'n sirkel wat in snye verdeel is. Die hele sirkel staan vir die hele groep, en elke sny wys watter <strong>breuk</strong> van die groep in daardie kategorie is.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Van breuk na getal</div><p><svg viewBox=\"0 0 160 160\" style=\"width:170px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 80.0 150.0 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"124.0\" y=\"85.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">stap</text><path d=\"M80 80 L80.0 150.0 A70 70 0 0 1 10.0 80.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"48.9\" y=\"116.1\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">taxi</text><path d=\"M80 80 L10.0 80.0 A70 70 0 0 1 30.5 30.5 Z\" fill=\"#22c55e\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"39.3\" y=\"68.2\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">bus</text><path d=\"M80 80 L30.5 30.5 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"63.2\" y=\"44.3\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">motor</text></svg>40 leerders is gevra hoe hulle skool toe kom. ½ stap: ½ van 40 = <strong>20</strong>. ¼ neem 'n taxi: 40 ÷ 4 = <strong>10</strong>. ⅛ neem 'n bus: 40 ÷ 8 = <strong>5</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Snye vergelyk</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 160 160\" style=\"width:170px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 140.6 115.0 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"118.1\" y=\"63.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">sokker</text><path d=\"M80 80 L140.6 115.0 A70 70 0 0 1 19.4 115.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"80.0\" y=\"129.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">netbal</text><path d=\"M80 80 L19.4 115.0 A70 70 0 0 1 19.4 45.0 Z\" fill=\"#22c55e\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"36.0\" y=\"85.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">krieket</text><path d=\"M80 80 L19.4 45.0 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"58.0\" y=\"46.9\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">skaak</text></svg>60 leerders: ⅓ speel sokker (20) en ⅙ speel krieket (10). Twee keer soveel speel sokker as krieket.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>\"¼ van huise gebruik gas\" beteken 1 uit elke 4 huise, nie 4 huise nie.</span></div></div><div class=\"g4-sim\" id=\"g5-s1603\"><h4>🎮 Sirkelgrafiekleser</h4><p class=\"how\">Die hele sirkel is die hele groep. Elke sny is 'n breuk daarvan.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:19px\"></div><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 280 280\" style=\"max-width:240px\" role=\"img\" aria-label=\"sirkelgrafiek\"></svg></div><div data-k=\"leg\" style=\"text-align:center\"></div><div class=\"g4-row\"><input class=\"g4-input\" data-k=\"ans\" inputmode=\"numeric\" aria-label=\"antwoord\" style=\"width:90px\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, shuffle } = window.G4;\n  const svg = q(root, 'svg'), task = q(root, 'task'), leg = q(root, 'leg'), out = q(root, 'out'), inp = q(root, 'ans');\n  const SPLITS = [[[1, 2], [1, 4], [1, 8], [1, 8]], [[1, 3], [1, 3], [1, 6], [1, 6]], [[1, 4], [1, 4], [1, 4], [1, 4]], [[1, 2], [1, 4], [1, 4]], [[1, 2], [1, 6], [1, 6], [1, 6]], [[3, 8], [3, 8], [1, 8], [1, 8]]];\n  const COL = ['#f59e0b', '#38bdf8', '#22c55e', '#f472b6'];\n  let parts = [], N = 0, ask = 0, set = 0;\n  const fr = (n, d) => '<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:900;margin:0 2px;font-size:15px\"><span style=\"border-bottom:2px solid currentColor;padding:0 2px\">' + n + '</span><span>' + d + '</span></span>';\n  function fresh() {\n    set = rnd(0, L.sets.length - 1); parts = shuffle(SPLITS[rnd(0, SPLITS.length - 1)].slice());\n    const den = parts.reduce((m, [, d]) => Math.max(m, d), 1), lcm = [2, 3, 4, 6, 8].includes(den) ? (parts.some(p => p[1] === 3 || p[1] === 6) ? 6 : 8) : den;\n    N = lcm * rnd(2, 10); ask = rnd(0, parts.length - 1);\n    let a0 = -90, g = '';\n    parts.forEach(([n, d], i) => {\n      const a1 = a0 + 360 * n / d, r = 120, c = 140, t0 = a0 * Math.PI / 180, t1 = a1 * Math.PI / 180, mid = (a0 + a1) / 2 * Math.PI / 180;\n      g += '<path d=\"M' + c + ' ' + c + ' L' + (c + r * Math.cos(t0)).toFixed(1) + ' ' + (c + r * Math.sin(t0)).toFixed(1) + ' A' + r + ' ' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' + (c + r * Math.cos(t1)).toFixed(1) + ' ' + (c + r * Math.sin(t1)).toFixed(1) + ' Z\" fill=\"' + COL[i] + '\" stroke=\"#0d1016\" stroke-width=\"3\"/>';\n      g += '<text x=\"' + (c + 74 * Math.cos(mid)).toFixed(1) + '\" y=\"' + (c + 74 * Math.sin(mid) + 8).toFixed(1) + '\" font-size=\"22\" font-weight=\"900\" text-anchor=\"middle\" fill=\"#111\">' + n + '/' + d + '</text>';\n      a0 = a1;\n    });\n    svg.innerHTML = g;\n    leg.innerHTML = parts.map((p, i) => '<span style=\"display:inline-flex;align-items:center;gap:5px;margin:3px 8px;font-size:16px\"><span style=\"width:16px;height:16px;border-radius:4px;background:' + COL[i] + ';display:inline-block\"></span>' + L.sets[set].cats[i] + '</span>').join('');\n    task.innerHTML = L.task(L.sets[set].title, N, L.sets[set].cats[ask]);\n    inp.value = ''; out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const [n, d] = parts[ask], want = N / d * n, v = num(inp.value); if (v === null) return;\n    out.className = 'g4-out ' + (v === want ? 'good' : 'bad');\n    out.innerHTML = v === want ? L.good(fr(n, d), N, want) : L.bad(fr(n, d), N, d);\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });\n  fresh();\n})(__rev({\"sets\":[{\"title\":\"Hoe leerders skool toe kom\",\"cats\":[\"stap\",\"taxi\",\"bus\",\"motor\"]},{\"title\":\"Gunstelingsport\",\"cats\":[\"sokker\",\"netbal\",\"krieket\",\"skaak\"]},{\"title\":\"Hoe huise verhit word\",\"cats\":[\"elektrisiteit\",\"gas\",\"hout\",\"paraffien\"]},{\"title\":\"Herwinningsmateriaal ingesamel\",\"cats\":[\"papier\",\"plastiek\",\"glas\",\"blikkies\"]}],\"task\":{\"__fn\":\"(t, N, c) => t + ': ' + N + ' altesaam. Hoeveel is in die \\\"' + c + '\\\"-sny?'\"},\"ask\":\"Vind die breuk vir daardie sny, en vind dan daardie breuk van die totaal.\",\"good\":{\"__fn\":\"(f, N, w) => 'Reg! ' + f + ' van ' + N + ' = ' + w + '.'\"},\"bad\":{\"__fn\":\"(f, N, d) => 'Nie heeltemal nie. Vind eers 1/' + d + ' van ' + N + ' (' + N + ' ÷ ' + d + '), en vermenigvuldig dan met die teller van ' + f + '.'\"}}), document.getElementById('g5-s1603')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Die snye van 'n sirkelgrafiek tel altyd op tot een heel: ½ + ¼ + ⅛ + ⅛ = 1.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Watter breuk van die leerders stap skool toe?<svg viewBox=\"0 0 160 160\" style=\"width:170px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 80.0 150.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"124.0\" y=\"85.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">taxi</text><path d=\"M80 80 L80.0 150.0 A70 70 0 0 1 10.0 80.0 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"48.9\" y=\"116.1\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">stap</text><path d=\"M80 80 L10.0 80.0 A70 70 0 0 1 30.5 30.5 Z\" fill=\"#22c55e\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"39.3\" y=\"68.2\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">bus</text><path d=\"M80 80 L30.5 30.5 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"63.2\" y=\"44.3\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">motor</text></svg>",
     "options": [
      "¼",
      "⅛",
      "⅓",
      "½"
     ],
     "answer": 0,
     "topic": "Sirkelgrafieke"
    },
    {
     "type": "input",
     "text": "72 leerders is gevra. Hoeveel stap skool toe?<svg viewBox=\"0 0 160 160\" style=\"width:170px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 80.0 150.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"124.0\" y=\"85.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">taxi</text><path d=\"M80 80 L80.0 150.0 A70 70 0 0 1 10.0 80.0 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"48.9\" y=\"116.1\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">stap</text><path d=\"M80 80 L10.0 80.0 A70 70 0 0 1 30.5 30.5 Z\" fill=\"#22c55e\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"39.3\" y=\"68.2\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">bus</text><path d=\"M80 80 L30.5 30.5 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"63.2\" y=\"44.3\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">motor</text></svg>",
     "answer": "18",
     "topic": "Sirkelgrafieke"
    },
    {
     "type": "input",
     "text": "72 leerders is gevra. Hoeveel kom per taxi?<svg viewBox=\"0 0 160 160\" style=\"width:170px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 80.0 150.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"124.0\" y=\"85.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">taxi</text><path d=\"M80 80 L80.0 150.0 A70 70 0 0 1 10.0 80.0 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"48.9\" y=\"116.1\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">stap</text><path d=\"M80 80 L10.0 80.0 A70 70 0 0 1 30.5 30.5 Z\" fill=\"#22c55e\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"39.3\" y=\"68.2\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">bus</text><path d=\"M80 80 L30.5 30.5 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"63.2\" y=\"44.3\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">motor</text></svg>",
     "answer": "36",
     "topic": "Sirkelgrafieke"
    },
    {
     "type": "input",
     "text": "72 leerders is gevra. Hoeveel kom altesaam per bus of per motor?<svg viewBox=\"0 0 160 160\" style=\"width:170px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 80.0 150.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"124.0\" y=\"85.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">taxi</text><path d=\"M80 80 L80.0 150.0 A70 70 0 0 1 10.0 80.0 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"48.9\" y=\"116.1\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">stap</text><path d=\"M80 80 L10.0 80.0 A70 70 0 0 1 30.5 30.5 Z\" fill=\"#22c55e\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"39.3\" y=\"68.2\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">bus</text><path d=\"M80 80 L30.5 30.5 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"63.2\" y=\"44.3\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">motor</text></svg>",
     "answer": "18",
     "topic": "Sirkelgrafieke"
    },
    {
     "type": "mc",
     "text": "Watter een is die grootste groep?<svg viewBox=\"0 0 160 160\" style=\"width:170px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 80.0 150.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"124.0\" y=\"85.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">taxi</text><path d=\"M80 80 L80.0 150.0 A70 70 0 0 1 10.0 80.0 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"48.9\" y=\"116.1\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">stap</text><path d=\"M80 80 L10.0 80.0 A70 70 0 0 1 30.5 30.5 Z\" fill=\"#22c55e\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"39.3\" y=\"68.2\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">bus</text><path d=\"M80 80 L30.5 30.5 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"63.2\" y=\"44.3\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">motor</text></svg>",
     "options": [
      "stap",
      "bus",
      "motor",
      "taxi"
     ],
     "answer": 3,
     "topic": "Sirkelgrafieke"
    },
    {
     "type": "input",
     "text": "90 leerders het 'n sport gekies. Hoeveel het skaak gekies?<svg viewBox=\"0 0 160 160\" style=\"width:170px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 140.6 115.0 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"118.1\" y=\"63.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">sokker</text><path d=\"M80 80 L140.6 115.0 A70 70 0 0 1 19.4 115.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"80.0\" y=\"129.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">netbal</text><path d=\"M80 80 L19.4 115.0 A70 70 0 0 1 19.4 45.0 Z\" fill=\"#22c55e\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"36.0\" y=\"85.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">krieket</text><path d=\"M80 80 L19.4 45.0 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"58.0\" y=\"46.9\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">skaak</text></svg>",
     "answer": "15",
     "topic": "Sirkelgrafieke"
    },
    {
     "type": "mc",
     "text": "'n Sirkelgrafiek wys dat ⅕ van die leerders in 'n skool bril dra. Wat is waar?",
     "options": [
      "Presies 20 leerders dra bril.",
      "Vier vyfdes van die leerders dra bril.",
      "1 uit elke 5 leerders dra bril.",
      "Presies 5 leerders dra bril."
     ],
     "answer": 2,
     "topic": "Sirkelgrafieke"
    },
    {
     "type": "input",
     "text": "In 'n sirkelgrafiek van 48 leerders hou ⅜ die meeste van appels en die res die meeste van piesangs. Hoeveel hou die meeste van piesangs?",
     "answer": "30",
     "topic": "Sirkelgrafieke"
    }
   ]
  },
  {
   "id": 1604,
   "chapter": 16,
   "name": "Waarskynlikheid",
   "fullName": "Waarskynlikheid: uitkomste en eksperimente",
   "lesson": {
    "heading": "Waarskynlikheid: uitkomste en eksperimente",
    "sub": "Hoofstuk 16 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/shaker.webp\" srcset=\"/assets/stickers/shaker@2x.webp 2x\" alt=\"\"><p><strong>Waarskynlikheid</strong> gaan oor hoe waarskynlik dit is dat iets sal gebeur. Lys voor 'n eksperiment al die moontlike <strong>uitkomste</strong>. Doen dit dan baie keer en tel hoe dikwels elke uitkoms gebeur.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Moontlike uitkomste</div><p>'n Muntstuk: kop of munt (2 uitkomste). 'n Dobbelsteen: 1, 2, 3, 4, 5 of 6 (6 uitkomste). 'n Tolletjie: een uitkoms vir elke kleur of getal daarop. As al die dele ewe groot is, is die uitkomste <strong>ewe waarskynlik</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 20 proewe</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Thabo gooi 'n muntstuk 20 keer en kry 9 keer kop en 11 keer munt. Ons verwag omtrent 10 van elk, en 9 en 11 is naby daaraan.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>'n Tolletjie wat die helfte rooi, 'n kwart blou en 'n kwart groen is, behoort omtrent 10 keer in 20 draaie op rooi te land.</span></div></div><div class=\"g4-sim\" id=\"g5-s1604\"><h4>🎮 Kanseksperiment</h4><p class=\"how\">Lys die moontlike uitkomste, voorspel, en toets dan jou voorspelling.</p><div class=\"g4-row\" data-k=\"tools\"><button class=\"g4-btn ghost\" data-t=\"coin\">🪙 Muntstuk</button><button class=\"g4-btn ghost\" data-t=\"die\">🎲 Dobbelsteen</button><button class=\"g4-btn ghost\" data-t=\"spin\">🎯 Tolletjie</button></div><div data-k=\"vis\" style=\"text-align:center;margin:4px 0\"></div><p style=\"text-align:center;margin:4px 0;font-weight:700\">Waarskynlikste:</p><div class=\"g4-row\" data-k=\"pred\" style=\"flex-wrap:wrap\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"run\">Doen 20 proewe</button><button class=\"g4-btn ghost\" data-k=\"new\">Begin weer</button></div><div data-k=\"tb\"></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4;\n  const tools = q(root, 'tools'), pred = q(root, 'pred'), tb = q(root, 'tb'), out = q(root, 'out'), vis = q(root, 'vis');\n  const SP = [['red', 'red', 'blue', 'green']]; // red is half the spinner\n  let tool = 'coin', counts = {}, trials = 0, guess = null;\n  const outcomes = () => tool === 'coin' ? ['H', 'T'] : tool === 'die' ? ['1', '2', '3', '4', '5', '6'] : ['red', 'blue', 'green'];\n  const fair = () => tool !== 'spin';\n  function draw() {\n    tools.querySelectorAll('[data-t]').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === tool));\n    pred.innerHTML = outcomes().map(o => '<button class=\"g4-btn ghost\" data-p=\"' + o + '\" aria-pressed=\"' + (guess === o) + '\">' + L.out[o] + '</button>').join('') + '<button class=\"g4-btn ghost\" data-p=\"eq\" aria-pressed=\"' + (guess === 'eq') + '\">' + L.equal + '</button>';\n    const max = Math.max(1, ...outcomes().map(o => counts[o] || 0));\n    tb.innerHTML = '<table style=\"margin:6px auto;border-collapse:collapse;font-size:17px\">' + outcomes().map(o => { const n = counts[o] || 0; return '<tr><td style=\"padding:2px 8px;font-weight:800\">' + L.out[o] + '</td><td style=\"padding:2px 6px;min-width:120px\"><div style=\"height:16px;width:' + (n / max * 120) + 'px;background:#fbbf24;border-radius:4px\"></div></td><td style=\"padding:2px 8px\">' + n + '</td></tr>'; }).join('') + '</table><p style=\"text-align:center;margin:2px 0\">' + L.trials(trials) + '</p>';\n    vis.innerHTML = tool === 'spin' ? '<svg viewBox=\"0 0 100 100\" width=\"90\" aria-label=\"' + L.spinLab + '\"><path d=\"M50 50 L50 5 A45 45 0 0 1 50 95 Z\" fill=\"#ef4444\"/><path d=\"M50 50 L50 95 A45 45 0 0 1 5 50 Z\" fill=\"#3b82f6\"/><path d=\"M50 50 L5 50 A45 45 0 0 1 50 5 Z\" fill=\"#22c55e\"/></svg>' : tool === 'coin' ? '<span style=\"font-size:48px\">🪙</span>' : '<span style=\"font-size:48px\">🎲</span>';\n  }\n  function setTool(t) { tool = t; counts = {}; trials = 0; guess = null; draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function run() {\n    if (!guess) { out.className = 'g4-out'; out.innerHTML = L.predictFirst; return; }\n    for (let i = 0; i < 20; i++) { const o = tool === 'coin' ? ['H', 'T'][rnd(0, 1)] : tool === 'die' ? String(rnd(1, 6)) : SP[0][rnd(0, 3)]; counts[o] = (counts[o] || 0) + 1; }\n    trials += 20; draw();\n    const right = fair() ? 'eq' : 'red', ok = guess === right;\n    out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = (ok ? L.yes : L.no) + ' ' + (fair() ? L.whyFair(tool) : L.whySpin) + ' ' + L.more;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.t) return setTool(b.dataset.t);\n    if (b.dataset.p) { guess = b.dataset.p; draw(); return; }\n    if (b.dataset.k === 'run') run(); else if (b.dataset.k === 'new') setTool(tool);\n  });\n  setTool(['coin', 'die', 'spin'][rnd(0, 2)]);\n})(__rev({\"out\":{\"1\":\"1\",\"2\":\"2\",\"3\":\"3\",\"4\":\"4\",\"5\":\"5\",\"6\":\"6\",\"H\":\"kop\",\"T\":\"munt\",\"red\":\"rooi\",\"blue\":\"blou\",\"green\":\"groen\"},\"equal\":\"Almal ewe waarskynlik\",\"spinLab\":\"tolletjie: die helfte rooi, 'n kwart blou, 'n kwart groen\",\"trials\":{\"__fn\":\"n => 'Proewe tot dusver: ' + n\"},\"ask\":\"Kies 'n muntstuk, 'n dobbelsteen of die tolletjie. Voorspel watter uitkoms die waarskynlikste is, en doen dan 20 proewe.\",\"predictFirst\":\"Maak eers 'n voorspelling: tik op 'n uitkoms (of \\\"Almal ewe waarskynlik\\\").\",\"yes\":\"Jou voorspelling was reg.\",\"no\":\"Nie heeltemal nie.\",\"whyFair\":{\"__fn\":\"t => t === 'coin' ? 'Kop en munt is ewe waarskynlik, maar in 20 gooie is die tellings selde presies gelyk.' : \\\"Elke getal van 1 tot 6 is ewe waarskynlik, maar in 'n paar proewe kom party getalle toevallig meer dikwels op.\\\"\"},\"whySpin\":\"Rooi bedek die helfte van die tolletjie, so rooi is die waarskynlikste kleur: omtrent die helfte van die draaie.\",\"more\":\"Doen nog 20 proewe: hoe meer proewe, hoe nader kom die uitslae aan wat ons verwag.\"}), document.getElementById('g5-s1604')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Teken uitslae met telmerke in 'n tabel aan, en vergelyk jou uitslae met jou klasmaats s'n.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Wat is die moontlike uitkomste as jy 'n muntstuk gooi?",
     "options": [
      "rooi, blou of groen",
      "net kop",
      "kop of munt",
      "1, 2, 3, 4, 5 of 6"
     ],
     "answer": 2,
     "topic": "Waarskynlikheid"
    },
    {
     "type": "input",
     "text": "Hoeveel moontlike uitkomste is daar as jy 'n dobbelsteen gooi?",
     "answer": "6",
     "topic": "Waarskynlikheid"
    },
    {
     "type": "mc",
     "text": "'n Tolletjie is die helfte rooi, 'n kwart blou en 'n kwart groen. Watter kleur is die waarskynlikste?",
     "options": [
      "hulle is almal ewe waarskynlik",
      "rooi",
      "blou",
      "groen"
     ],
     "answer": 1,
     "topic": "Waarskynlikheid"
    },
    {
     "type": "mc",
     "text": "Thabo gooi 'n muntstuk 20 keer. Omtrent hoeveel keer kop kan hy verwag?",
     "options": [
      "omtrent 10",
      "presies 20",
      "0",
      "presies 5"
     ],
     "answer": 0,
     "topic": "Waarskynlikheid"
    },
    {
     "type": "input",
     "text": "In 20 gooie met 'n dobbelsteen het 1 drie keer opgekom, 2 vier keer, 3 twee keer, 4 vyf keer en 5 drie keer. Hoeveel keer het 6 opgekom?",
     "answer": "3",
     "topic": "Waarskynlikheid"
    },
    {
     "type": "mc",
     "text": "Lindi gooi 'n muntstuk 20 keer en kry 13 keer kop. Bewys dit dat die muntstuk oneerlik is?",
     "options": [
      "Ja, beslis.",
      "Ja: kop is nou meer waarskynlik.",
      "Nee: munt moet volgende opkom.",
      "Nee: uitslae wissel as daar net 'n paar proewe is."
     ],
     "answer": 3,
     "topic": "Waarskynlikheid"
    },
    {
     "type": "input",
     "text": "'n Tolletjie is 'n kwart blou. Omtrent hoeveel keer sou jy in 20 draaie blou verwag?",
     "answer": "5",
     "topic": "Waarskynlikheid"
    },
    {
     "type": "input",
     "text": "Twee groepe het elk 'n muntstuk 20 keer gegooi. Een groep het 9 keer kop gekry en die ander 12 keer. Hoeveel keer munt het hulle altesaam gekry?",
     "answer": "19",
     "topic": "Waarskynlikheid"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 16,
  "chapterName": "Datahantering en Waarskynlikheid",
  "topics": [
   {
    "name": "Telmerke en die modus",
    "questions": [
     {
      "num": "1",
      "text": "Getal doele aangeteken in 10 wedstryde: 3, 5, 4, 5, 6, 5, 3, 4, 5, 7",
      "parts": [
       {
        "label": "a)",
        "text": "Wat is die modus?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Hoeveel keer is dit aangeteken?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Wat was die hoogste getal doele?",
        "marks": 1
       }
      ]
     },
     {
      "num": "2",
      "text": "Vra 20 mense in jou klas of gesin wat hul gunstelingvrug is. Teken die antwoorde met telmerke in 'n tabel aan, en orden die groepe van kleinste tot grootste.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 4
       }
      ]
     }
    ]
   },
   {
    "name": "Piktogramme en staafgrafieke",
    "questions": [
     {
      "num": "3",
      "text": "In 'n piktogram staan een 📕 vir 2 boeke. Hoeveel boeke wys hierdie rye?",
      "parts": [
       {
        "label": "a)",
        "text": "📕📕📕 en 'n halwe 📕",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "📕📕📕📕📕",
        "marks": 1
       }
      ]
     },
     {
      "num": "4",
      "text": "Teken 'n staafgrafiek van hierdie data: gunstelingsport: sokker 9, netbal 7, krieket 4, swem 6. Gee dit 'n titel en benoem die asse. Skryf een gevolgtrekking.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 5
       }
      ]
     }
    ]
   },
   {
    "name": "Sirkelgrafieke",
    "questions": [
     {
      "num": "5",
      "text": "36 leerders is oor hul gunstelingvrug gevra. ½ het lemoene gekies, ¼ appels en ¼ piesangs. Hoeveel het gekies:",
      "parts": [
       {
        "label": "a)",
        "text": "lemoene?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "appels?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "piesangs?",
        "marks": 1
       }
      ]
     },
     {
      "num": "6",
      "text": "Teken 'n sirkelgrafiek vir hierdie data en kleur elke sny in.",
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
    "name": "Waarskynlikheid",
    "questions": [
     {
      "num": "7",
      "text": "'n Tolletjie het 4 ewe groot dele: rooi, blou, groen en geel.",
      "parts": [
       {
        "label": "a)",
        "text": "Lys die moontlike uitkomste.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Is die uitkomste ewe waarskynlik? Verduidelik.",
        "marks": 2
       }
      ]
     },
     {
      "num": "8",
      "text": "Gooi 'n muntstuk 20 keer en teken die uitslae met telmerke aan. Vergelyk jou uitslae met wat jy verwag het.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 4
       }
      ]
     },
     {
      "num": "9",
      "text": "Hoeveel van die uitkomste as jy 'n dobbelsteen gooi, is ewe getalle?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 1
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 16,
  "chapterName": "Hoofstuk 16 — Datahantering en Waarskynlikheid",
  "topics": [
   {
    "name": "Telmerke en die modus",
    "answers": [
     {
      "num": "Q1a",
      "ans": "5",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "4",
      "note": ""
     },
     {
      "num": "Q1c",
      "ans": "7",
      "note": ""
     },
     {
      "num": "Q2",
      "ans": "—",
      "note": "telmerke in groepe van vyf; totale tel op tot 20"
     }
    ]
   },
   {
    "name": "Piktogramme en staafgrafieke",
    "answers": [
     {
      "num": "Q3a",
      "ans": "7",
      "note": "3 × 2 + 1"
     },
     {
      "num": "Q3b",
      "ans": "10",
      "note": "5 × 2"
     },
     {
      "num": "Q4",
      "ans": "—",
      "note": "vier stawe van die regte hoogtes, 'n titel, benoemde asse; bv. sokker is die gewildste"
     }
    ]
   },
   {
    "name": "Sirkelgrafieke",
    "answers": [
     {
      "num": "Q5a",
      "ans": "18",
      "note": "36 ÷ 2"
     },
     {
      "num": "Q5b",
      "ans": "9",
      "note": "36 ÷ 4"
     },
     {
      "num": "Q5c",
      "ans": "9",
      "note": "36 ÷ 4"
     },
     {
      "num": "Q6",
      "ans": "—",
      "note": "die helfte van die sirkel vir lemoene en elk 'n kwart vir appels en piesangs"
     }
    ]
   },
   {
    "name": "Waarskynlikheid",
    "answers": [
     {
      "num": "Q7a",
      "ans": "—",
      "note": "rooi, blou, groen, geel"
     },
     {
      "num": "Q7b",
      "ans": "✓",
      "note": "ja: die vier dele is ewe groot"
     },
     {
      "num": "Q8",
      "ans": "—",
      "note": "omtrent 10 kop en 10 munt verwag; klein verskille is normaal"
     },
     {
      "num": "Q9",
      "ans": "3",
      "note": "2, 4 en 6"
     }
    ]
   }
  ]
 }
});
