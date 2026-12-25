// Math Magician — Grade 7, Chapter 3 (Verhouding, Koers en Finansiële Wiskunde) — Afrikaans
// Generated from one bilingual source (scripts/math-gr7/gen_ch3.js); edit both languages there.
MathMagician.registerChapter(3, {
 "topics": [
  {
   "id": 301,
   "chapter": 3,
   "name": "Verhouding",
   "fullName": "Vergelyk hoeveelhede met 'n verhouding",
   "lesson": {
    "heading": "Vergelyk hoeveelhede met 'n verhouding",
    "sub": "Hoofstuk 3 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/cool-drink.webp\" srcset=\"/assets/stickers/cool-drink@2x.webp 2x\" alt=\"\"><p>Om koeldrank te maak, meng jy 1 koppie stroop met 4 koppies water. Vir 'n partytjie gebruik jy 5 koppies stroop en 20 koppies water. Die smaak bly dieselfde, want die <strong>verhouding</strong> bly dieselfde.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Wat is 'n verhouding?</div><p>'n <strong>Verhouding</strong> vergelyk twee hoeveelhede van dieselfde soort.<br>Stroop tot water is 1 tot 4. Ons skryf <strong>1 : 4</strong>.<svg viewBox=\"0 0 400 82\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><rect x=\"8.0\" y=\"6\" width=\"76.8\" height=\"46\" fill=\"#f59e0b\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"46.4\" y=\"74\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">stroop</text><rect x=\"84.8\" y=\"6\" width=\"76.8\" height=\"46\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2\"/><rect x=\"161.6\" y=\"6\" width=\"76.8\" height=\"46\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2\"/><rect x=\"238.4\" y=\"6\" width=\"76.8\" height=\"46\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2\"/><rect x=\"315.2\" y=\"6\" width=\"76.8\" height=\"46\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"238.4\" y=\"74\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">water</text></svg>Die volgorde is belangrik: water tot stroop is 4 : 1.<br>'n Verhouding het geen eenhede nie. As die eenhede verskil, maak hulle eers dieselfde: 50 cm tot 2 m is 50 : 200 = 1 : 4.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Eenvoudigste vorm</div><p>Deel albei getalle deur hulle GGF. 18 : 24 → deel albei deur 6 → <strong>3 : 4</strong>.<br>As jy albei getalle met dieselfde getal vermenigvuldig, bly die verhouding ook dieselfde: 3 : 4 is dieselfde as 30 : 40.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vind die ontbrekende hoeveelheid</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Sement en sand word 2 : 5 gemeng. Jy het 8 emmers sement. Hoeveel sand het jy nodig?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>2 het 8 geword, so die faktor is 8 ÷ 2 = 4.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Sand: 5 × 4 = 20 emmers</span></div></div><div class=\"g4-sim\" id=\"g7-s301\"><h4>🎮 Kraleverhouding</h4><p class=\"how\">Tel die krale. Skryf die verhouding in sy eenvoudigste vorm.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const gcd = (x, y) => y ? gcd(y, x % y) : x; let p, q, m; do { p = rnd(1, 5); q = rnd(1, 7); m = rnd(2, 6); } while (p === q || gcd(p, q) > 1 || (p + q) * m > 36); return { k: p + '-' + q, p, q, m, a: p * m, b: q * m, w: [m * 100, p * 100, q * 100, (p + q) * m * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"beads\":{\"__fn\":\"(a, b, w) => { let g = ''; for (let i = 0; i < a + b; i++) g += '<circle cx=\\\"' + (18 + (i % 12) * 33) + '\\\" cy=\\\"' + (18 + Math.floor(i / 12) * 34) + '\\\" r=\\\"13\\\" fill=\\\"' + (i < a ? '#f59e0b' : '#38bdf8') + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\"/>'; return '<svg viewBox=\\\"0 0 400 ' + (Math.ceil((a + b) / 12) * 34 + 4) + '\\\" style=\\\"width:100%;max-width:' + (w || 440) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>'; }\"},\"show\":{\"__fn\":\"(d, L) => L.beads(d.a, d.b) + '<p>' + L.f(0, d.a, d.b) + '</p>' + L.inp(0, L.f(1, d.a, d.b)) + L.inp(1, L.f(2)) + L.inp(2, L.f(3)) + L.inp(3, L.f(4))\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(5, d.a, d.b) : i === 3 ? L.f(6) : L.f(7, d.m)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(8, d.a, d.b, d.p, d.q)\"},\"ask\":\"Begin met die GGF.\",\"t\":[\"Oranje tot blou is {0} : {1}.\",\"GGF van {0} en {1}\",\"Eenvoudigste vorm: oranje\",\"Eenvoudigste vorm: blou\",\"Hoeveel krale is daar altesaam?\",\"Wat is die grootste getal wat in albei {0} en {1} ingaan?\",\"Tel die oranje en die blou krale op.\",\"Deel die getal krale deur die GGF, {0}.\",\"Reg! {0} : {1} = {2} : {3}\"]}), document.getElementById('g7-s301')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Lees die volgorde in die vraag. “Meisies tot seuns” en “seuns tot meisies” is verskillende verhoudings.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Wat is die verhouding van oranje krale tot blou krale?<svg viewBox=\"0 0 400 38\" style=\"width:100%;max-width:300px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><circle cx=\"18\" cy=\"18\" r=\"13\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"51\" cy=\"18\" r=\"13\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"84\" cy=\"18\" r=\"13\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"117\" cy=\"18\" r=\"13\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"150\" cy=\"18\" r=\"13\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"183\" cy=\"18\" r=\"13\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"216\" cy=\"18\" r=\"13\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"249\" cy=\"18\" r=\"13\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/></svg>",
     "options": [
      "3 : 5",
      "5 : 3",
      "3 : 8",
      "5 : 8"
     ],
     "answer": 0,
     "topic": "Verhouding"
    },
    {
     "type": "mc",
     "text": "Skryf 20 : 45 in sy eenvoudigste vorm.",
     "options": [
      "9 : 4",
      "2 : 4",
      "10 : 22",
      "4 : 9"
     ],
     "answer": 3,
     "topic": "Verhouding"
    },
    {
     "type": "input",
     "text": "Voltooi: 3 : 7 = 15 : □",
     "answer": "35",
     "topic": "Verhouding"
    },
    {
     "type": "mc",
     "text": "Skryf 40 cm tot 3 m as 'n verhouding in sy eenvoudigste vorm.",
     "options": [
      "4 : 3",
      "3 : 40",
      "2 : 15",
      "40 : 3"
     ],
     "answer": 2,
     "topic": "Verhouding"
    },
    {
     "type": "mc",
     "text": "'n Klas het 12 seuns en 16 meisies. Wat is die verhouding van meisies tot al die leerders?",
     "options": [
      "4 : 3",
      "4 : 7",
      "3 : 7",
      "3 : 4"
     ],
     "answer": 1,
     "topic": "Verhouding"
    },
    {
     "type": "input",
     "text": "Rooi en geel verf word 5 : 3 gemeng. Jy gebruik 12 liter geel. Hoeveel liter rooi het jy nodig?",
     "answer": "20",
     "altAnswers": [
      "20 ℓ",
      "20 l"
     ],
     "topic": "Verhouding"
    },
    {
     "type": "mc",
     "text": "Koeldrank A word 2 : 7 gemeng (stroop tot water). Koeldrank B word 3 : 12 gemeng. Watter een is soeter?",
     "options": [
      "'n Mens kan nie sê nie.",
      "A",
      "B",
      "Hulle smaak dieselfde."
     ],
     "answer": 1,
     "topic": "Verhouding"
    },
    {
     "type": "input",
     "text": "Die verhouding van katte tot honde is 2 : 5. Daar is 18 meer honde as katte. Hoeveel honde is daar?",
     "answer": "30",
     "topic": "Verhouding"
    }
   ]
  },
  {
   "id": 302,
   "chapter": 3,
   "name": "Deel in 'n verhouding",
   "fullName": "Verdeel 'n hoeveelheid in 'n gegewe verhouding",
   "lesson": {
    "heading": "Verdeel 'n hoeveelheid in 'n gegewe verhouding",
    "sub": "Hoofstuk 3 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/car.webp\" srcset=\"/assets/stickers/car@2x.webp 2x\" alt=\"\"><p>Lebo het 3 uur lank karre gewas en Dani 2 uur lank. Hulle het saam R450 verdien. Is dit regverdig as elkeen die helfte kry? Dit is billiker om die geld in die verhouding <strong>3 : 2</strong> te verdeel.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Drie stappe</div><p>1. <strong>Tel</strong> die dele op: 3 + 2 = 5 dele.<br>2. Vind <strong>een deel</strong>: 450 ÷ 5 = 90.<br>3. <strong>Vermenigvuldig</strong>: Lebo kry 3 × 90 = R270 en Dani kry 2 × 90 = R180.<svg viewBox=\"0 0 400 82\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><rect x=\"8.0\" y=\"6\" width=\"76.8\" height=\"46\" fill=\"#f59e0b\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"46.4\" y=\"35\" font-size=\"17\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">R90</text><rect x=\"84.8\" y=\"6\" width=\"76.8\" height=\"46\" fill=\"#f59e0b\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"123.2\" y=\"35\" font-size=\"17\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">R90</text><rect x=\"161.6\" y=\"6\" width=\"76.8\" height=\"46\" fill=\"#f59e0b\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"200.0\" y=\"35\" font-size=\"17\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">R90</text><text x=\"123.2\" y=\"74\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Lebo R270</text><rect x=\"238.4\" y=\"6\" width=\"76.8\" height=\"46\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"276.8\" y=\"35\" font-size=\"17\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">R90</text><rect x=\"315.2\" y=\"6\" width=\"76.8\" height=\"46\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"353.6\" y=\"35\" font-size=\"17\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">R90</text><text x=\"315.2\" y=\"74\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Dani R180</text></svg>Toets: 270 + 180 = 450</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Drie dele</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Verdeel 84 lekkers in die verhouding 1 : 2 : 4.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>1 + 2 + 4 = 7 dele</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>84 ÷ 7 = 12 lekkers in een deel</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Die dele is 12, 24 en 48. Toets: 12 + 24 + 48 = 84</span></div></div><div class=\"g4-sim\" id=\"g7-s302\"><h4>🎮 Verdeel dit billik</h4><p class=\"how\">Verdeel die geld in die gegewe verhouding.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const gcd = (x, y) => y ? gcd(y, x % y) : x; let p, q; do { p = rnd(1, 7); q = rnd(1, 7); } while (p === q || gcd(p, q) > 1 || p + q > 10); const u = [6, 8, 12, 15, 20, 25, 30, 45, 50, 60][rnd(0, 9)]; return { k: p + '-' + q, p, q, u, T: (p + q) * u, w: [(p + q) * 100, u * 100, p * u * 100, q * u * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"bars\":{\"__fn\":\"(cnt, labels, t, w) => { const n = cnt.reduce((a, b) => a + b, 0), u = 384 / n, C = ['#f59e0b', '#38bdf8', '#9ed43c']; let x = 8, g = ''; cnt.forEach((c, i) => { const x0 = x; for (let k = 0; k < c; k++) { g += '<rect x=\\\"' + x.toFixed(1) + '\\\" y=\\\"6\\\" width=\\\"' + u.toFixed(1) + '\\\" height=\\\"46\\\" fill=\\\"' + C[i] + '\\\" fill-opacity=\\\".45\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\"/>' + (t ? '<text x=\\\"' + (x + u / 2).toFixed(1) + '\\\" y=\\\"35\\\" font-size=\\\"17\\\" font-weight=\\\"800\\\" text-anchor=\\\"middle\\\" fill=\\\"currentColor\\\">' + t + '</text>' : ''); x += u; } g += '<text x=\\\"' + ((x0 + x) / 2).toFixed(1) + '\\\" y=\\\"74\\\" font-size=\\\"18\\\" font-weight=\\\"700\\\" text-anchor=\\\"middle\\\" fill=\\\"currentColor\\\">' + labels[i] + '</text>'; }); return '<svg viewBox=\\\"0 0 400 82\\\" style=\\\"width:100%;max-width:' + (w || 440) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>'; }\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\" style=\\\"font-size:24px\\\">' + L.f(0, d.T, d.p, d.q) + '</div>' + L.bars([d.p, d.q], ['Ayanda', 'Sam'], '?') + L.inp(0, L.f(1)) + L.inp(1, L.f(2)) + L.inp(2, L.f(3)) + L.inp(3, L.f(4))\"},\"err\":{\"__fn\":\"(i, d, L) => [L.f(5, d.p, d.q), L.f(6, d.T, d.p + d.q), L.f(7, d.p, d.u), L.f(7, d.q, d.u)][i]\"},\"ok\":{\"__fn\":\"(d, L) => L.f(8, d.p * d.u, d.q * d.u, d.T)\"},\"ask\":\"Hoeveel gelyke dele is daar?\",\"t\":[\"Verdeel R{0} in die verhouding {1} : {2}\",\"Getal dele\",\"Een deel: R\",\"Ayanda kry R\",\"Sam kry R\",\"Tel die dele op: {0} + {1}.\",\"Deel die geld deur die getal dele: {0} ÷ {1}.\",\"Vermenigvuldig: {0} dele × R{1}.\",\"Reg! Toets: {0} + {1} = {2}\"]}), document.getElementById('g7-s302')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Moenie die totaal deur 3 en dan deur 2 deel nie. Tel altyd eers die dele op.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "R60 word in die verhouding 1 : 2 verdeel. Hoeveel gelyke dele is daar?",
     "answer": "3",
     "topic": "Deel in 'n verhouding"
    },
    {
     "type": "input",
     "text": "Verdeel R200 in die verhouding 3 : 1. Wat is die groter deel?",
     "answer": "R150",
     "altAnswers": [
      "150"
     ],
     "topic": "Deel in 'n verhouding"
    },
    {
     "type": "mc",
     "text": "Verdeel 72 plakkers in die verhouding 4 : 5. Wat is die dele?",
     "options": [
      "32 en 40",
      "28 en 44",
      "18 en 14",
      "36 en 36"
     ],
     "answer": 0,
     "topic": "Deel in 'n verhouding"
    },
    {
     "type": "input",
     "text": "Beton word van sement, sand en klip in die verhouding 1 : 2 : 3 gemaak. Hoeveel kilogram sand is in 90 kg beton?",
     "answer": "30",
     "altAnswers": [
      "30 kg"
     ],
     "topic": "Deel in 'n verhouding"
    },
    {
     "type": "mc",
     "text": "Geld word in die verhouding 2 : 7 verdeel. Watter breuk kry die eerste persoon?",
     "options": [
      "2/7",
      "7/9",
      "1/2",
      "2/9"
     ],
     "answer": 3,
     "topic": "Deel in 'n verhouding"
    },
    {
     "type": "input",
     "text": "'n Span het 5 wedstryde gewen vir elke 3 wat dit verloor het. Dit het 40 wedstryde gespeel. Hoeveel het dit gewen?",
     "answer": "25",
     "topic": "Deel in 'n verhouding"
    },
    {
     "type": "input",
     "text": "Twee vriende verdeel geld in die verhouding 3 : 4. Die kleiner deel is R96. Hoeveel geld is daar altesaam?",
     "answer": "R224",
     "altAnswers": [
      "224"
     ],
     "topic": "Deel in 'n verhouding"
    },
    {
     "type": "input",
     "text": "Ana, Ben en Cele verdeel 'n prys in die verhouding 2 : 3 : 5. Cele kry R180 meer as Ana. Hoeveel kry Ben?",
     "answer": "R180",
     "altAnswers": [
      "180"
     ],
     "topic": "Deel in 'n verhouding"
    }
   ]
  },
  {
   "id": 303,
   "chapter": 3,
   "name": "Koers en spoed",
   "fullName": "Koers: spoed, afstand en tyd",
   "lesson": {
    "heading": "Koers: spoed, afstand en tyd",
    "sub": "Hoofstuk 3 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/motorbike.webp\" srcset=\"/assets/stickers/motorbike@2x.webp 2x\" alt=\"\"><p>'n Motorfiets ry 240 km in 3 uur. Hoe ver ry dit in <strong>een</strong> uur? Daardie getal is die spoed. Dit is 'n <strong>koers</strong>: dit vergelyk twee verskillende soorte dinge.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Koers</div><p>'n <strong>Koers</strong> vergelyk twee hoeveelhede van verskillende soorte, so dit het altyd eenhede: km <strong>per</strong> uur, rand <strong>per</strong> kilogram, liter <strong>per</strong> minuut.<br>Om 'n koers te vind, bereken die hoeveelheid vir <strong>een</strong>.<br>240 km in 3 uur → 240 ÷ 3 = 80 km per uur. Ons skryf <strong>80 km/h</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Spoed, afstand en tyd</div><p>spoed = afstand ÷ tyd<br>afstand = spoed × tyd<br>tyd = afstand ÷ spoed<br>Dink aan een uur: teen 80 km/h ry jy 80 km in 1 uur, 160 km in 2 uur en 40 km in 'n halfuur.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Wat is die beste koop?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>3 kg rys kos R54. 5 kg kos R85.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>54 ÷ 3 = 18, so R18 per kg</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>85 ÷ 5 = 17, so R17 per kg</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Die 5 kg-sak is goedkoper per kilogram.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Hoe lank neem dit?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Jy ry fiets teen 15 km/h. Die winkel is 45 km ver.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>45 ÷ 15 = 3</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Dit neem 3 uur.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Die gemiddelde spoed van 'n rit</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Jy ry 2 uur lank fiets teen 15 km/h en dan 1 uur lank teen 12 km/h.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Totale afstand: 2 × 15 + 1 × 12 = 42 km</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Totale tyd: 2 + 1 = 3 uur</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Gemiddelde spoed = totale afstand ÷ totale tyd: 42 ÷ 3 = 14 km/h</span></div></div><div class=\"g4-sim\" id=\"g7-s303\"><h4>🎮 Op die pad</h4><p class=\"how\">Vind die ontbrekende getal. Vind dan die afstand in 'n halfuur.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const find = rnd(0, 2), v = rnd(8, 22) * 5, t = rnd(2, 6); return { k: find, find, v, t, s: v * t, w: [[v, v * t, t][find] * 100, v * 50] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"slip\":{\"__fn\":\"(rows, bold, w) => '<table style=\\\"border-collapse:collapse;margin:8px auto;width:100%;max-width:' + (w || 320) + 'px;border:1.5px dashed currentColor\\\">' + rows.map((r, i) => '<tr style=\\\"' + (i >= rows.length - (bold || 0) ? 'font-weight:800;border-top:1.5px solid currentColor' : '') + '\\\">' + r.map((c, j) => '<td style=\\\"padding:6px 10px;' + (j ? 'text-align:right;white-space:nowrap' : '') + '\\\">' + c + '</td>').join('') + '</tr>').join('') + '</table>'\"},\"show\":{\"__fn\":\"(d, L) => L.slip([[L.f(0), d.find === 0 ? '?' : d.v + ' km/h'], [L.f(1), d.find === 1 ? '?' : d.s + ' km'], [L.f(2), d.find === 2 ? '?' : d.t + ' h']]) + L.inp(0, L.f(d.find), ['km/h', 'km', 'h'][d.find]) + L.inp(1, L.f(3), 'km')\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(4 + d.find, d.s, d.t, d.v) : L.f(7, d.v)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(8, d.v, d.t, d.s)\"},\"ask\":\"Dink aan wat in een uur gebeur.\",\"t\":[\"Spoed\",\"Afstand\",\"Tyd\",\"Afstand in 'n halfuur\",\"Verdeel die afstand oor die ure: {0} ÷ {1}.\",\"In elk van die {1} ure ry dit {2} km. Vermenigvuldig.\",\"Hoeveel keer pas {2} km in {0} km in?\",\"In een uur ry dit {0} km. Halveer dit.\",\"Reg! {0} × {1} = {2}\"]}), document.getElementById('g7-s303')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Kyk na die eenhede: km/h beteken kilometers gedeel deur ure. Die eenhede sê vir jou wat om te deel.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "'n Kar ry 350 km in 5 uur. Wat is sy spoed in km/h?",
     "answer": "70",
     "altAnswers": [
      "70 km/h"
     ],
     "topic": "Koers en spoed"
    },
    {
     "type": "mc",
     "text": "Watter een is 'n koers?",
     "options": [
      "3 rooi krale tot 4 blou krale",
      "25 kg",
      "R22 per liter",
      "12 seuns tot 14 meisies"
     ],
     "answer": 2,
     "topic": "Koers en spoed"
    },
    {
     "type": "input",
     "text": "'n Bus ry 4 uur lank teen 85 km/h. Hoeveel kilometer is dit?",
     "answer": "340",
     "altAnswers": [
      "340 km"
     ],
     "topic": "Koers en spoed"
    },
    {
     "type": "input",
     "text": "'n Vliegtuig vlieg teen 800 km/h. Hoeveel uur neem dit om 5 600 km te vlieg?",
     "answer": "7",
     "altAnswers": [
      "7 h",
      "7 hours",
      "7 uur"
     ],
     "topic": "Koers en spoed"
    },
    {
     "type": "input",
     "text": "'n Kraan vul 45 liter in 3 minute. Hoeveel liter vul dit in 10 minute?",
     "answer": "150",
     "altAnswers": [
      "150 ℓ",
      "150 l"
     ],
     "topic": "Koers en spoed"
    },
    {
     "type": "mc",
     "text": "Watter pak sap is die goedkoopste per liter?",
     "options": [
      "1 liter vir R21",
      "2 liter vir R40",
      "3 liter vir R54",
      "5 liter vir R95"
     ],
     "answer": 2,
     "topic": "Koers en spoed"
    },
    {
     "type": "input",
     "text": "Jy stap teen 6 km/h. Hoeveel kilometer stap jy in 20 minute?",
     "answer": "2",
     "altAnswers": [
      "2 km"
     ],
     "topic": "Koers en spoed"
    },
    {
     "type": "input",
     "text": "'n Trok ry 2 uur teen 60 km/h en dan 3 uur teen 80 km/h. Wat is sy gemiddelde spoed vir die hele rit in km/h?",
     "answer": "72",
     "altAnswers": [
      "72 km/h"
     ],
     "topic": "Koers en spoed"
    }
   ]
  },
  {
   "id": 304,
   "chapter": 3,
   "name": "Wins, verlies en afslag",
   "fullName": "Wins, verlies en afslag",
   "lesson": {
    "heading": "Wins, verlies en afslag",
    "sub": "Hoofstuk 3 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/leather-shoe.webp\" srcset=\"/assets/stickers/leather-shoe@2x.webp 2x\" alt=\"\"><p>'n Winkel koop skoene vir R400 en merk dit R600. Dan is daar 'n uitverkoping: 25% afslag. Maak die winkel nog 'n wins? Jy het twee stappe nodig om uit te vind.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die woorde</div><p><strong>Kosprys</strong>: wat die winkel betaal. <strong>Verkoopprys</strong>: wat die klant betaal.<br>Wins = verkoopprys − kosprys<br>Verlies = kosprys − verkoopprys<br><strong>Afslag</strong>: 'n bedrag wat van die gemerkte prys afgetrek word.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Vind 'n persentasie</div><p>10% → deel deur 10. 25% → deel deur 4. 50% → deel deur 2. 1% → deel deur 100.<br>15% is 10% plus die helfte van 10%. 15% van R80 is 8 + 4 = R12.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Die skoene</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>25% van 600: 600 ÷ 4 = 150, so die afslag is R150.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Uitverkoopprys: 600 − 150 = 450</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Wins: 450 − 400 = 50</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Die winkel maak nog 'n wins van R50.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Die prys voor die afslag</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n Baadjie kos R320 na 20% afslag. Wat was die gemerkte prys?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Jy betaal 100 − 20 = 80 uit elke 100, so R320 is 80% van die gemerkte prys.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>10% van die gemerkte prys: 320 ÷ 8 = 40</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>100% van die gemerkte prys: 10 × 40 = 400, so dit was R400.</span></div></div><div class=\"g4-sim\" id=\"g7-s304\"><h4>🎮 Uitverkopingsdag</h4><p class=\"how\">Vind die afslag en die uitverkoopprys. Maak die winkel 'n wins?</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { let c, m, p, d; do { c = rnd(3, 20) * 20; m = c * (100 + [10, 25, 50, 100][rnd(0, 3)]) / 100; p = [10, 20, 25, 30][rnd(0, 3)]; d = m * p / 100; } while (m % 1 || d % 1); const s = m - d; return { k: c + '-' + p, c, m, p, d, w: [d * 100, s * 100, s > c ? 100 : s < c ? 200 : 300, Math.abs(s - c) * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"sel\":{\"__fn\":\"(i, t, opts) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><select class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" style=\\\"width:auto;min-width:92px;padding:8px 4px\\\"><option value=\\\"\\\">?</option>' + opts.map((o, k) => '<option value=\\\"' + (k + 1) + '\\\">' + o + '</option>').join('') + '</select></label>'\"},\"slip\":{\"__fn\":\"(rows, bold, w) => '<table style=\\\"border-collapse:collapse;margin:8px auto;width:100%;max-width:' + (w || 320) + 'px;border:1.5px dashed currentColor\\\">' + rows.map((r, i) => '<tr style=\\\"' + (i >= rows.length - (bold || 0) ? 'font-weight:800;border-top:1.5px solid currentColor' : '') + '\\\">' + r.map((c, j) => '<td style=\\\"padding:6px 10px;' + (j ? 'text-align:right;white-space:nowrap' : '') + '\\\">' + c + '</td>').join('') + '</tr>').join('') + '</table>'\"},\"show\":{\"__fn\":\"(d, L) => L.slip([[L.f(0), 'R' + d.c], [L.f(1), 'R' + d.m], [L.f(2), d.p + '%']]) + L.inp(0, L.f(3)) + L.inp(1, L.f(4)) + L.sel(2, L.f(5), L.opt) + L.inp(3, L.f(6))\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(d.p === 25 ? 7 : 8, d.m, d.p / 10) : L.f(8 + i, d.m, d.d, d.c)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(12, d.m, d.d, d.m - d.d)\"},\"ask\":\"Begin met die afslag.\",\"opt\":[\"wins\",\"verlies\",\"geen\"],\"t\":[\"Die winkel het betaal\",\"Gemerkte prys\",\"Afslag\",\"Afslag in rand: R\",\"Uitverkoopprys: R\",\"Wins of verlies?\",\"Hoeveel? R\",\"25% is 'n kwart: {0} ÷ 4.\",\"10% van R{0} is die prys ÷ 10. Jy het {1} keer dit nodig.\",\"Trek die afslag af: {0} − {1}.\",\"Vergelyk die uitverkoopprys met die kosprys, R{2}.\",\"Vind die verskil tussen die uitverkoopprys en R{2}.\",\"Reg! {0} − {1} = {2}\"]}), document.getElementById('g7-s304')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>'n Vinnige manier: 20% afslag beteken jy betaal 80%. So R250 met 20% afslag is 80% van 250 = R200.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "'n Foonomhulsel kos R45 om te maak en word vir R79 verkoop. Wat is die wins?",
     "answer": "R34",
     "altAnswers": [
      "34"
     ],
     "topic": "Wins, verlies en afslag"
    },
    {
     "type": "input",
     "text": "Wat is 10% van R350?",
     "answer": "R35",
     "altAnswers": [
      "35"
     ],
     "topic": "Wins, verlies en afslag"
    },
    {
     "type": "input",
     "text": "'n Baadjie van R640 het 'n afslag van 25%. Wat betaal jy?",
     "answer": "R480",
     "altAnswers": [
      "480"
     ],
     "topic": "Wins, verlies en afslag"
    },
    {
     "type": "mc",
     "text": "'n Boer koop 'n kalf vir R4 200 en verkoop dit vir R3 750. Wat het gebeur?",
     "options": [
      "'n wins van R450",
      "'n verlies van R450",
      "'n verlies van R550",
      "'n wins van R550"
     ],
     "answer": 1,
     "topic": "Wins, verlies en afslag"
    },
    {
     "type": "input",
     "text": "'n Boek kos R120. Die winkel tel 30% wins by. Wat is die verkoopprys?",
     "answer": "R156",
     "altAnswers": [
      "156"
     ],
     "topic": "Wins, verlies en afslag"
    },
    {
     "type": "mc",
     "text": "Winkel A verkoop 'n bal vir R200 met 15% afslag. Winkel B verkoop dieselfde bal vir R190 met R15 afslag. Watter is goedkoper?",
     "options": [
      "Winkel A, met R5",
      "Winkel B, met R5",
      "Hulle is dieselfde.",
      "Winkel A, met R15"
     ],
     "answer": 0,
     "topic": "Wins, verlies en afslag"
    },
    {
     "type": "input",
     "text": "Zama koop 40 lemoene vir R100 en verkoop dit teen R4 elk. 5 word sleg. Wat is die wins?",
     "answer": "R40",
     "altAnswers": [
      "40"
     ],
     "topic": "Wins, verlies en afslag"
    },
    {
     "type": "input",
     "text": "'n Lamp kos R270 na 10% afslag. Wat was die prys voor die afslag?",
     "answer": "R300",
     "altAnswers": [
      "300"
     ],
     "topic": "Wins, verlies en afslag"
    }
   ]
  },
  {
   "id": 305,
   "chapter": 3,
   "name": "Begrotings en rekeninge",
   "fullName": "Begrotings en rekeninge",
   "lesson": {
    "heading": "Begrotings en rekeninge",
    "sub": "Hoofstuk 3 · Onderwerp 5",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/light-switch.webp\" srcset=\"/assets/stickers/light-switch@2x.webp 2x\" alt=\"\"><p>'n Elektrisiteitsrekening kom aan. Dit wys 'n vaste bedrag en 'n prys vir elke eenheid wat die gesin gebruik het. Kan jy toets of die totaal reg is?</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 'n Rekening</div><p><table style=\"border-collapse:collapse;margin:8px auto;width:100%;max-width:320px;border:1.5px dashed currentColor\"><tr style=\"\"><td style=\"padding:6px 10px;\">320 eenhede teen R2,50</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R800</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Vaste bedrag</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R150</td></tr><tr style=\"font-weight:800;border-top:1.5px solid currentColor\"><td style=\"padding:6px 10px;\">Totaal</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R950</td></tr></table>Baie rekeninge het twee dele: 'n <strong>vaste bedrag</strong> wat dieselfde bly, en 'n bedrag wat afhang van hoeveel jy <strong>gebruik</strong>.<br>320 × 2,50 = 800 en 800 + 150 = 950</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 'n Begroting</div><p>'n Begroting is 'n plan. Skryf die <strong>inkomste</strong> (geld in) en al die <strong>uitgawes</strong> (geld uit) neer.<br>Inkomste meer as uitgawes → daar is 'n <strong>surplus</strong>: geld oor om te spaar.<br>Uitgawes meer as inkomste → daar is 'n <strong>tekort</strong>: jy moet minder uitgee of meer verdien.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Toets 'n gesin se begroting</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><table style=\"border-collapse:collapse;margin:8px auto;width:100%;max-width:320px;border:1.5px dashed currentColor\"><tr style=\"\"><td style=\"padding:6px 10px;\">Inkomste</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R14 500</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Huur</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R5 200</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Kos</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R4 350</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Vervoer</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R2 100</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Elektrisiteit</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R950</td></tr></table></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>5 200 + 4 350 + 2 100 + 950 = 12 600</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>14 500 − 12 600 = 1 900. Die surplus is R1 900.</span></div></div><div class=\"g4-sim\" id=\"g7-s305\"><h4>🎮 Betaal die rekening</h4><p class=\"how\">Bereken die rekening en die kleingeld.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const b = rnd(0, 1), n = b ? rnd(40, 180) : rnd(12, 60) * 10, r = b ? [75, 90, 120, 150][rnd(0, 3)] : [210, 225, 250, 280, 310][rnd(0, 4)], f = rnd(9, 30) * 1000, pay = Math.ceil((n * r + f) / 50000) * 50000; return { k: b + '-' + n, b, n, r, f, pay, w: [n * r, n * r + f, pay - n * r - f] }; }\"},\"R\":{\"__fn\":\"c => { const s = 'R' + String(Math.floor(c / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '); return c % 100 ? s + ',' + String(c % 100).padStart(2, '0') : s; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"slip\":{\"__fn\":\"(rows, bold, w) => '<table style=\\\"border-collapse:collapse;margin:8px auto;width:100%;max-width:' + (w || 320) + 'px;border:1.5px dashed currentColor\\\">' + rows.map((r, i) => '<tr style=\\\"' + (i >= rows.length - (bold || 0) ? 'font-weight:800;border-top:1.5px solid currentColor' : '') + '\\\">' + r.map((c, j) => '<td style=\\\"padding:6px 10px;' + (j ? 'text-align:right;white-space:nowrap' : '') + '\\\">' + c + '</td>').join('') + '</tr>').join('') + '</table>'\"},\"show\":{\"__fn\":\"(d, L) => L.slip([[L.f(d.b, d.n), L.R(d.r)], [L.f(2), L.R(d.f)], [L.f(3), L.R(d.pay)]]) + L.inp(0, L.f(4), '', 100) + L.inp(1, L.f(5), '', 100) + L.inp(2, L.f(6), '', 100)\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(7 + i, d.n, L.R(d.r), L.R(d.f), L.R(d.pay))\"},\"ok\":{\"__fn\":\"(d, L) => L.f(10, L.R(d.w[0]), L.R(d.f), L.R(d.w[1]))\"},\"ask\":\"Tik sent na 'n komma, soos 12,50.\",\"t\":[\"{0} eenhede elektrisiteit, elk\",\"{0} minute se oproepe, elk\",\"Vaste bedrag\",\"Jy betaal met\",\"Koste van wat gebruik is: R\",\"Totaal: R\",\"Kleingeld: R\",\"Vermenigvuldig: {0} × {1}.\",\"Tel die vaste bedrag van {2} by.\",\"Trek die totaal van {3} af.\",\"Reg! {0} + {1} = {2}\"]}), document.getElementById('g7-s305')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Betaal eers die dinge wat jy nodig het: 'n huis, kos, vervoer en elektrisiteit. Spaar dan. Gee dan uit aan dinge wat jy wil hê.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Jou inkomste is R800 en jou uitgawes is R645. Wat bly oor?",
     "answer": "R155",
     "altAnswers": [
      "155"
     ],
     "topic": "Begrotings en rekeninge"
    },
    {
     "type": "mc",
     "text": "Watter een is inkomste?",
     "options": [
      "skoolskoene",
      "busgeld",
      "'n verjaardagpresent vir 'n vriend",
      "geld vir karre was"
     ],
     "answer": 3,
     "topic": "Begrotings en rekeninge"
    },
    {
     "type": "input",
     "text": "Elektrisiteit kos R2,40 per eenheid. 'n Gesin gebruik 350 eenhede. Hoeveel is dit?",
     "answer": "R840",
     "altAnswers": [
      "840"
     ],
     "topic": "Begrotings en rekeninge"
    },
    {
     "type": "input",
     "text": "'n Foonrekening het 'n vaste bedrag van R99 en kos R1,50 per minuut. Wat betaal jy vir 60 minute?",
     "answer": "R189",
     "altAnswers": [
      "189"
     ],
     "topic": "Begrotings en rekeninge"
    },
    {
     "type": "mc",
     "text": "'n Gesin verdien R16 000. Huur is R6 500, kos R5 200, vervoer R2 900 en ander dinge R1 750. Wat is waar?",
     "options": [
      "'n tekort van R1 350",
      "'n surplus van R350",
      "'n surplus van R1 350",
      "'n tekort van R350"
     ],
     "answer": 3,
     "topic": "Begrotings en rekeninge"
    },
    {
     "type": "input",
     "text": "Jy spaar R120 per maand. 'n Fiets kos R2 500 en jy het reeds R700. Hoeveel maande moet jy spaar?",
     "answer": "15",
     "topic": "Begrotings en rekeninge"
    },
    {
     "type": "input",
     "text": "'n Waterrekening is R530. Die vaste bedrag is R170 en elke kiloliter kos R24. Hoeveel kiloliter is gebruik?",
     "answer": "15",
     "topic": "Begrotings en rekeninge"
    },
    {
     "type": "input",
     "text": "Plan A: R150 vas en R1 per minuut. Plan B: geen vaste bedrag en R2,50 per minuut. Vir hoeveel minute kos die twee planne dieselfde?",
     "answer": "100",
     "topic": "Begrotings en rekeninge"
    }
   ]
  },
  {
   "id": 306,
   "chapter": 3,
   "name": "Lenings en enkelvoudige rente",
   "fullName": "Lenings, spaargeld en enkelvoudige rente",
   "lesson": {
    "heading": "Lenings, spaargeld en enkelvoudige rente",
    "sub": "Hoofstuk 3 · Onderwerp 6",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/coins.webp\" srcset=\"/assets/stickers/coins@2x.webp 2x\" alt=\"\"><p>Jy leen R2&nbsp;000 vir 'n skootrekenaar. Die geldskieter vra 12% rente elke jaar. Hoeveel betaal jy regtig as jy 3 jaar nodig het om dit terug te betaal?</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Enkelvoudige rente</div><p><strong>Rente</strong> is die prys om iemand se geld te gebruik. As jy leen, betaal jy dit. As jy spaar, betaal die bank dit aan jou.<br>Met <strong>enkelvoudige rente</strong> is die bedrag elke jaar dieselfde, want dit word altyd op die beginbedrag bereken.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Drie stappe</div><p>1. Vind die rente vir <strong>een jaar</strong>.<br>2. Vermenigvuldig met die getal <strong>jare</strong>.<br>3. <strong>Tel</strong> dit by die beginbedrag.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Die skootrekenaar</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>1% van 2 000 is 20, so 12% is 12 × 20 = 240. Een jaar: R240</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>3 jaar: 3 × 240 = 720</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Jy betaal 2 000 + 720 = R2 720 terug.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>In gelyke paaiemente oor 36 maande is dit omtrent R75,56 per maand.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Deel van 'n jaar</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>R6 000 word vir 6 maande teen 5% per jaar gespaar.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Een jaar: 5 × 60 = 300</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>6 maande is 'n halfjaar: 300 ÷ 2 = 150. Die rente is R150.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vind die rentekoers</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>R5 000 verdien R600 enkelvoudige rente in 2 jaar. Wat is die rentekoers?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Een jaar: 600 ÷ 2 = 300</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>1% van 5 000 is 50.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>300 ÷ 50 = 6, so die rentekoers is 6% per jaar.</span></div></div><div class=\"g4-sim\" id=\"g7-s306\"><h4>🎮 Jaar vir jaar</h4><p class=\"how\">Vind die rente vir een jaar, dan vir al die jare.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const P = rnd(2, 20) * 500, r = [4, 5, 6, 8, 10, 12, 15, 20][rnd(0, 7)], y = rnd(2, 4), loan = rnd(0, 1), one = P * r / 100; return { k: P + '-' + r, P, r, y, loan, one, w: [one * 100, one * y * 100, (P + one * y) * 100] }; }\"},\"R\":{\"__fn\":\"c => { const s = 'R' + String(Math.floor(c / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '); return c % 100 ? s + ',' + String(c % 100).padStart(2, '0') : s; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"show\":{\"__fn\":\"(d, L) => '<p style=\\\"font-size:19px\\\">' + L.f(d.loan, L.R(d.P * 100), d.r, d.y) + '</p>' + L.inp(0, L.f(2)) + L.inp(1, L.f(3, d.y)) + L.inp(2, L.f(4 + d.loan))\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(6 + i, d.P / 100, d.r, d.one, d.y, L.R(d.P * 100))\"},\"ok\":{\"__fn\":\"(d, L) => L.f(9, L.R(d.P * 100), L.R(d.one * d.y * 100), L.R((d.P + d.one * d.y) * 100))\"},\"ask\":\"Vind eers 1%.\",\"t\":[\"Jy spaar {0} teen {1}% enkelvoudige rente per jaar vir {2} jaar.\",\"Jy leen {0} teen {1}% enkelvoudige rente per jaar vir {2} jaar.\",\"Rente vir 1 jaar: R\",\"Rente vir {0} jaar: R\",\"Jy het aan die einde: R\",\"Jy betaal terug: R\",\"1% is R{0}. Vermenigvuldig dit met {1}.\",\"Dit is elke jaar dieselfde: {3} × R{2}.\",\"Tel die rente by {4}.\",\"Reg! {0} + {1} = {2}\"]}), document.getElementById('g7-s306')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>'n Lang lening met klein paaiemente lyk goedkoop, maar jy betaal elke jaar rente. Vra altyd: hoeveel betaal ek altesaam?</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Wat is die rente vir een jaar op R500 teen 8%?",
     "answer": "R40",
     "altAnswers": [
      "40"
     ],
     "topic": "Lenings en enkelvoudige rente"
    },
    {
     "type": "mc",
     "text": "Wie betaal die rente as jy geld in 'n bank spaar?",
     "options": [
      "niemand",
      "jy betaal die bank",
      "die bank betaal jou",
      "die winkel betaal jou"
     ],
     "answer": 2,
     "topic": "Lenings en enkelvoudige rente"
    },
    {
     "type": "input",
     "text": "R3 000 word teen 6% enkelvoudige rente per jaar gespaar. Hoeveel rente is daar na 4 jaar?",
     "answer": "R720",
     "altAnswers": [
      "720"
     ],
     "topic": "Lenings en enkelvoudige rente"
    },
    {
     "type": "input",
     "text": "Jy leen R1 500 teen 10% enkelvoudige rente per jaar vir 2 jaar. Hoeveel moet jy terugbetaal?",
     "answer": "R1 800",
     "altAnswers": [
      "1800",
      "1 800"
     ],
     "topic": "Lenings en enkelvoudige rente"
    },
    {
     "type": "mc",
     "text": "R8 000 word teen 9% per jaar gespaar. Hoeveel rente is daar vir 6 maande?",
     "options": [
      "R4 320",
      "R360",
      "R180",
      "R720"
     ],
     "answer": 1,
     "topic": "Lenings en enkelvoudige rente"
    },
    {
     "type": "input",
     "text": "'n Yskas kos R4 800 kontant, of R450 per maand vir 12 maande. Hoeveel meer betaal jy as jy nie kontant betaal nie?",
     "answer": "R600",
     "altAnswers": [
      "600"
     ],
     "topic": "Lenings en enkelvoudige rente"
    },
    {
     "type": "input",
     "text": "R2 000 verdien R480 enkelvoudige rente in 3 jaar. Wat is die rentekoers per jaar?",
     "answer": "8%",
     "altAnswers": [
      "8"
     ],
     "topic": "Lenings en enkelvoudige rente"
    },
    {
     "type": "input",
     "text": "Jy spaar R1 000 teen 10% enkelvoudige rente per jaar. Na hoeveel jaar sal jy R2 000 hê?",
     "answer": "10",
     "altAnswers": [
      "10 years",
      "10 jaar"
     ],
     "topic": "Lenings en enkelvoudige rente"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 3,
  "chapterName": "Verhouding, Koers en Finansiële Wiskunde",
  "topics": [
   {
    "name": "Verhouding",
    "questions": [
     {
      "num": "1",
      "text": "Skryf in eenvoudigste vorm.",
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
        "text": "25 minute : 2 uur",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "'n Resep vir 4 mense gebruik 300 g rys en 500 g hoender.",
      "parts": [
       {
        "label": "a)",
        "text": "Skryf rys tot hoender in eenvoudigste vorm.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Hoeveel rys het jy vir 10 mense nodig?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "Jy het 2 kg hoender. Vir hoeveel mense kan jy kos maak?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Deel in 'n verhouding",
    "questions": [
     {
      "num": "3",
      "text": "Verdeel:",
      "parts": [
       {
        "label": "a)",
        "text": "R350 in die verhouding 2 : 5",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "132 kg in die verhouding 5 : 6",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "480 ml in die verhouding 1 : 3 : 4",
        "marks": 3
       }
      ]
     },
     {
      "num": "4",
      "text": "Drie boere huur 'n trekker. Hulle gebruik dit 6, 9 en 15 uur lank. Die huur is R6 000.",
      "parts": [
       {
        "label": "a)",
        "text": "Skryf die verhouding in eenvoudigste vorm.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Hoeveel moet elkeen betaal?",
        "marks": 3
       }
      ]
     }
    ]
   },
   {
    "name": "Koers en spoed",
    "questions": [
     {
      "num": "5",
      "text": "Bereken die koers.",
      "parts": [
       {
        "label": "a)",
        "text": "R91 vir 7 kg",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "480 woorde in 8 minute",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "36 liter vir 450 km: hoe ver met 1 liter?",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "'n Trein vertrek om 08:00 en kom om 13:00 aan. Dit ry 475 km.",
      "parts": [
       {
        "label": "a)",
        "text": "Wat is sy gemiddelde spoed?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Hoe ver ry dit in 2 uur teen hierdie spoed?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Hoe lank sou dit neem om 760 km te ry?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Wins, verlies en afslag",
    "questions": [
     {
      "num": "7",
      "text": "Vind die uitverkoopprys.",
      "parts": [
       {
        "label": "a)",
        "text": "R480 met 10% afslag",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "R1 500 met 20% afslag",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "R260 met 15% afslag",
        "marks": 2
       }
      ]
     },
     {
      "num": "8",
      "text": "'n Skool maak 150 worsbroodjies. Die totale koste is R1 350. Dit verkoop elke worsbroodjie vir R15.",
      "parts": [
       {
        "label": "a)",
        "text": "Wat kos dit om een worsbroodjie te maak?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Wat is die wins as almal verkoop word?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "Hoeveel moet verkoop word om die koste te dek?",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Begrotings en rekeninge",
    "questions": [
     {
      "num": "9",
      "text": "Voltooi die rekening.<table style=\"border-collapse:collapse;margin:8px auto;width:100%;max-width:320px;border:1.5px dashed currentColor\"><tr style=\"\"><td style=\"padding:6px 10px;\">410 eenhede teen R2,20</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">a</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Vaste bedrag</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R185</td></tr><tr style=\"font-weight:800;border-top:1.5px solid currentColor\"><td style=\"padding:6px 10px;\">Totaal</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">b</td></tr><tr style=\"font-weight:800;border-top:1.5px solid currentColor\"><td style=\"padding:6px 10px;\">Betaal</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R1 100</td></tr><tr style=\"font-weight:800;border-top:1.5px solid currentColor\"><td style=\"padding:6px 10px;\">Kleingeld</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">c</td></tr></table>",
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
      "text": "Thabo verdien R1 200 in die vakansie. Thabo gee R350 aan klere, R280 aan kos en R190 aan vervoer uit.",
      "parts": [
       {
        "label": "a)",
        "text": "Wat is die totale uitgawes?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Hoeveel kan gespaar word?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Thabo wil R500 spaar. Hoeveel minder moet Thabo uitgee?",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Lenings en enkelvoudige rente",
    "questions": [
     {
      "num": "11",
      "text": "Vind die enkelvoudige rente.",
      "parts": [
       {
        "label": "a)",
        "text": "R700 teen 5% vir 1 jaar",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "R4 000 teen 7% vir 3 jaar",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "R12 000 teen 11% vir 2 jaar",
        "marks": 2
       }
      ]
     },
     {
      "num": "12",
      "text": "Sipho leen R9 000 teen 14% enkelvoudige rente per jaar vir 2 jaar. Sipho betaal dit in gelyke maandelikse paaiemente terug.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel rente is daar altesaam?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Hoeveel moet terugbetaal word?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Wat is een maandelikse paaiement?",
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
  "chapterName": "Hoofstuk 3 — Verhouding, Koers en Finansiële Wiskunde",
  "topics": [
   {
    "name": "Verhouding",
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
    "name": "Deel in 'n verhouding",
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
    "name": "Koers en spoed",
    "answers": [
     {
      "num": "Q5a",
      "ans": "R13 per kg",
      "note": ""
     },
     {
      "num": "Q5b",
      "ans": "60 woorde per minuut",
      "note": ""
     },
     {
      "num": "Q5c",
      "ans": "12,5 km per liter",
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
    "name": "Wins, verlies en afslag",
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
    "name": "Begrotings en rekeninge",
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
    "name": "Lenings en enkelvoudige rente",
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
