// Math Magician — Grade 7, Chapter 12 (Buiteoppervlakte en Volume) — Afrikaans
// Generated from one bilingual source (scripts/math-gr7/gen_ch12.js); edit both languages there.
MathMagician.registerChapter(12, {
 "topics": [
  {
   "id": 1201,
   "chapter": 12,
   "name": "Buiteoppervlakte van 'n kubus",
   "fullName": "Nette en die buiteoppervlakte van 'n kubus",
   "lesson": {
    "heading": "Nette en die buiteoppervlakte van 'n kubus",
    "sub": "Hoofstuk 12 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/ice-cubes.webp\" srcset=\"/assets/stickers/ice-cubes@2x.webp 2x\" alt=\"\"><p>Jy wil 'n kubusvormige boks met gekleurde papier oortrek. Hoeveel papier het jy nodig as niks oorvleuel nie? Vou die boks plat oop. Nou sien jy sy <strong>net</strong>: 6 gelyke vierkante.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Ses gelyke vlakke</div><p><svg viewBox=\"0 0 382.7 264.0\" style=\"width:100%;max-width:330px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><rect x=\"62.0\" y=\"84.7\" width=\"76.7\" height=\"76.7\" fill=\"#f59e0b\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"100.3\" y=\"129.0\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">1</text><rect x=\"138.7\" y=\"84.7\" width=\"76.7\" height=\"76.7\" fill=\"#38bdf8\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"177.0\" y=\"129.0\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">2</text><rect x=\"215.3\" y=\"84.7\" width=\"76.7\" height=\"76.7\" fill=\"#f59e0b\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"253.7\" y=\"129.0\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">3</text><rect x=\"292.0\" y=\"84.7\" width=\"76.7\" height=\"76.7\" fill=\"#38bdf8\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"330.3\" y=\"129.0\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">4</text><rect x=\"62.0\" y=\"8.0\" width=\"76.7\" height=\"76.7\" fill=\"#9ed43c\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"100.3\" y=\"52.3\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">5</text><rect x=\"62.0\" y=\"161.3\" width=\"76.7\" height=\"76.7\" fill=\"#9ed43c\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"100.3\" y=\"205.7\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">6</text><text x=\"100.3\" y=\"256.0\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">5 cm</text><text x=\"54.0\" y=\"52.3\" font-size=\"16\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\"></text><text x=\"54.0\" y=\"129.0\" font-size=\"16\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">5 cm</text></svg>Die <strong>buiteoppervlakte</strong> is die oppervlakte van al die vlakke saam.<br>Een vlak: 5 × 5 = 25 cm²<br>Buiteoppervlakte: 6 × 25 = <strong>150 cm²</strong><br>Formule vir 'n kubus met rib l: buiteoppervlakte = 6 × l²</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vind die rib</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Die buiteoppervlakte van 'n kubus is 294 cm².</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Een vlak: 294 ÷ 6 = 49 cm²</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>7 × 7 = 49, so die rib is 7 cm.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Oop boks</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n Kubusvormige boks sonder 'n deksel het ribbes van 20 cm.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Dit het net 5 vlakke: 5 × 20 × 20 = 2 000 cm²</span></div></div><div class=\"g4-sim\" id=\"g7-s1201\"><h4>🎮 Draai die kubus toe</h4><p class=\"how\">Vind die oppervlakte van een vlak en van die hele net. Vind dan die rib van 'n ander kubus.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const s = rnd(0, 1) ? rnd(2, 12) * 100 : rnd(3, 15) * 50, e = rnd(2, 10); return { k: s, s, e, w: [s * s / 100, s * s * 6 / 100, e * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"d2\":{\"__fn\":\"h => { const s = String(Math.floor(h / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), r = h % 100; return r ? s + ',' + (r % 10 ? String(r).padStart(2, '0') : r / 10) : s; }\"},\"netb\":{\"__fn\":\"(l, b, h, t, n, w) => {\\n  const s = Math.min(320 / (2 * l + 2 * b), 230 / (h + 2 * b)), f = v => v.toFixed(1), X = [0, l, l + b, 2 * l + b], R = [[X[0], b, l, h, '#f59e0b'], [X[1], b, b, h, '#38bdf8'], [X[2], b, l, h, '#f59e0b'], [X[3], b, b, h, '#38bdf8'], [0, 0, l, b, '#9ed43c'], [0, b + h, l, b, '#9ed43c']], tx = (x, y, v, a) => '<text x=\\\"' + f(x) + '\\\" y=\\\"' + f(y) + '\\\" font-size=\\\"16\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + (a || 'middle') + '\\\" fill=\\\"currentColor\\\">' + v + '</text>';\\n  let g = R.map((r, i) => '<rect x=\\\"' + f(62 + r[0] * s) + '\\\" y=\\\"' + f(8 + r[1] * s) + '\\\" width=\\\"' + f(r[2] * s) + '\\\" height=\\\"' + f(r[3] * s) + '\\\" fill=\\\"' + r[4] + '\\\" fill-opacity=\\\".4\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\"/>' + (n ? tx(62 + (r[0] + r[2] / 2) * s, 14 + (r[1] + r[3] / 2) * s, n[i]) : '')).join('');\\n  if (t) g += tx(62 + l / 2 * s, 26 + (2 * b + h) * s, t[0]) + tx(54, 14 + b / 2 * s, t[1], 'end') + tx(54, 14 + (b + h / 2) * s, t[2], 'end');\\n  return '<svg viewBox=\\\"0 0 ' + f(76 + (2 * l + 2 * b) * s) + ' ' + f(34 + (2 * b + h) * s) + '\\\" style=\\\"width:100%;max-width:' + (w || 400) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\n}\"},\"show\":{\"__fn\":\"(d, L) => L.netb(1, 1, 1, [L.d2(d.s) + ' cm', '', ''], null, 320) + L.inp(0, L.f(0), 'cm²') + L.inp(1, L.f(1), 'cm²') + '<p>' + L.f(2, 6 * d.e * d.e) + '</p>' + L.inp(2, L.f(3), 'cm')\"},\"err\":{\"__fn\":\"(i, d, L) => [L.f(4, L.d2(d.s)), L.f(5, L.d2(d.w[0])), L.f(6, 6 * d.e * d.e, d.e * d.e)][i]\"},\"ok\":{\"__fn\":\"(d, L) => L.f(7, L.d2(d.w[0]), L.d2(d.w[1]))\"},\"ask\":\"Elke vlak is 'n vierkant.\",\"t\":[\"Oppervlakte van een vlak\",\"Buiteoppervlakte\",\"'n Ander kubus het 'n buiteoppervlakte van {0} cm².\",\"Lengte van sy rib\",\"'n Vierkant: {0} × {0}.\",\"Daar is 6 gelyke vlakke: 6 × {0}.\",\"Een vlak: {0} ÷ 6 = {1}. Watter getal keer homself gee {1}?\",\"Reg! 6 × {0} = {1} cm²\"]}), document.getElementById('g7-s1201')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Buiteoppervlakte word in vierkante eenhede (cm²) gemeet, want jy bedek plat vlakke.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Hoeveel vlakke het 'n kubus?",
     "answer": "6",
     "topic": "Buiteoppervlakte van 'n kubus"
    },
    {
     "type": "mc",
     "text": "Wat is die buiteoppervlakte van 'n kubus met ribbes van 3 cm?",
     "options": [
      "54 cm²",
      "36 cm²",
      "9 cm²",
      "27 cm²"
     ],
     "answer": 0,
     "topic": "Buiteoppervlakte van 'n kubus"
    },
    {
     "type": "input",
     "text": "Wat is die buiteoppervlakte van 'n kubus met ribbes van 10 cm, in cm²?",
     "answer": "600",
     "topic": "Buiteoppervlakte van 'n kubus"
    },
    {
     "type": "input",
     "text": "Wat is die buiteoppervlakte van 'n kubus met ribbes van 1,5 m, in m²?",
     "answer": "13,5",
     "topic": "Buiteoppervlakte van 'n kubus"
    },
    {
     "type": "mc",
     "text": "Die buiteoppervlakte van 'n kubus is 96 cm². Hoe lank is 'n rib?",
     "options": [
      "16 cm",
      "8 cm",
      "24 cm",
      "4 cm"
     ],
     "answer": 3,
     "topic": "Buiteoppervlakte van 'n kubus"
    },
    {
     "type": "input",
     "text": "'n Kubusvormige tenk sonder 'n deksel het ribbes van 2 m. Een liter verf bedek 8 m². Hoeveel liter het jy nodig om die buitekant te verf, met die bodem?",
     "answer": "2,5",
     "altAnswers": [
      "2,5 ℓ",
      "2.5 ℓ",
      "2,5 l",
      "2.5 l"
     ],
     "topic": "Buiteoppervlakte van 'n kubus"
    },
    {
     "type": "mc",
     "text": "Die rib van 'n kubus word verdubbel. Wat gebeur met sy buiteoppervlakte?",
     "options": [
      "Dit word 8 keer so groot.",
      "Dit verdubbel.",
      "Dit word 4 keer so groot.",
      "Dit word 6 keer so groot."
     ],
     "answer": 2,
     "topic": "Buiteoppervlakte van 'n kubus"
    },
    {
     "type": "input",
     "text": "Twee kubusse met ribbes van 4 cm word vlak teen vlak vasgeplak. Wat is die buiteoppervlakte van die nuwe voorwerp, in cm²?",
     "answer": "160",
     "topic": "Buiteoppervlakte van 'n kubus"
    }
   ]
  },
  {
   "id": 1202,
   "chapter": 12,
   "name": "Buiteoppervlakte van prismas",
   "fullName": "Buiteoppervlakte van 'n reghoekige prisma",
   "lesson": {
    "heading": "Buiteoppervlakte van 'n reghoekige prisma",
    "sub": "Hoofstuk 12 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/juice-box.webp\" srcset=\"/assets/stickers/juice-box@2x.webp 2x\" alt=\"\"><p>'n Graanvlokkieboks is 'n <strong>reghoekige prisma</strong>. Die voor- en agterkant is gelyk, die twee sykante is gelyk, en die bo- en onderkant is gelyk. So jy het net drie oppervlaktes nodig, en dan verdubbel jy.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Drie pare vlakke</div><p><svg viewBox=\"0 0 340 176\" style=\"width:100%;max-width:320px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M73.2,122.5 L250.0,122.5\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M73.2,122.5 L40.0,147.7\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M73.2,122.5 L73.2,12.0\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><polygon points=\"40.0,147.7 216.8,147.7 216.8,37.2 40.0,37.2\" fill=\"#f59e0b\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,37.2 216.8,37.2 250.0,12.0 73.2,12.0\" fill=\"#9ed43c\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"216.8,147.7 250.0,122.5 250.0,12.0 216.8,37.2\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"128.4\" y=\"167.7\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">8 cm</text><text x=\"241.4\" y=\"149.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">3 cm</text><text x=\"258.0\" y=\"73.3\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">5 cm</text></svg><svg viewBox=\"0 0 396.0 194.0\" style=\"width:100%;max-width:400px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><rect x=\"62.0\" y=\"51.6\" width=\"116.4\" height=\"72.7\" fill=\"#f59e0b\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><rect x=\"178.4\" y=\"51.6\" width=\"43.6\" height=\"72.7\" fill=\"#38bdf8\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><rect x=\"222.0\" y=\"51.6\" width=\"116.4\" height=\"72.7\" fill=\"#f59e0b\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><rect x=\"338.4\" y=\"51.6\" width=\"43.6\" height=\"72.7\" fill=\"#38bdf8\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><rect x=\"62.0\" y=\"8.0\" width=\"116.4\" height=\"43.6\" fill=\"#9ed43c\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><rect x=\"62.0\" y=\"124.4\" width=\"116.4\" height=\"43.6\" fill=\"#9ed43c\" fill-opacity=\".4\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"120.2\" y=\"186.0\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">8 cm</text><text x=\"54.0\" y=\"35.8\" font-size=\"16\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">3 cm</text><text x=\"54.0\" y=\"94.0\" font-size=\"16\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">5 cm</text></svg>Oranje (voor en agter): 8 × 5 = 40 cm²<br>Blou (sykante): 3 × 5 = 15 cm²<br>Groen (bo en onder): 8 × 3 = 24 cm²<br>Buiteoppervlakte = 2 × (40 + 15 + 24) = 2 × 79 = <strong>158 cm²</strong></p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die formule</div><p>buiteoppervlakte = 2 × l × b + 2 × l × h + 2 × b × h<br>Jy hoef dit nie te leer as jy die drie pare kan sien nie.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Verf 'n kamer</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n Kamer is 5 m lank, 4 m breed en 3 m hoog. Jy verf die vier mure.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Mure: 2 × 5 × 3 = 30 m² en 2 × 4 × 3 = 24 m²</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Saam: 30 + 24 = 54 m². Die vloer en die plafon word nie geverf nie.</span></div></div><div class=\"g4-sim\" id=\"g7-s1202\"><h4>🎮 Drie pare</h4><p class=\"how\">Vind die oppervlakte van een oranje, een blou en een groen vlak. Vind dan die buiteoppervlakte van die boks.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const l = rnd(5, 15), b = rnd(2, l - 1), h = rnd(2, 10); return { k: l + '-' + b, l, b, h, w: [l * h * 100, b * h * 100, l * b * 100, 200 * (l * h + b * h + l * b)] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"cub\":{\"__fn\":\"(l, b, h, t, w, fill) => {\\n  const kx = b * 0.5, ky = b * 0.38, s = Math.min(210 / (l + kx), 150 / (h + ky)), P = (x, d, z) => (40 + (x + d * 0.5) * s).toFixed(1) + ',' + (12 + (b * 0.38 + h - z - d * 0.38) * s).toFixed(1), pg = (a, f, o) => '<polygon points=\\\"' + a.join(' ') + '\\\" fill=\\\"' + f + '\\\" fill-opacity=\\\"' + (o || '.45') + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\" stroke-linejoin=\\\"round\\\"/>', tx = (x, y, a, v) => '<text x=\\\"' + x.toFixed(1) + '\\\" y=\\\"' + y.toFixed(1) + '\\\" font-size=\\\"18\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + a + '\\\" fill=\\\"currentColor\\\">' + v + '</text>';\\n  const ln = (a, c) => '<path d=\\\"M' + a + ' L' + c + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1.5\\\" stroke-dasharray=\\\"5 4\\\" opacity=\\\".6\\\"/>'; let g = ln(P(0, b, 0), P(l, b, 0)) + ln(P(0, b, 0), P(0, 0, 0)) + ln(P(0, b, 0), P(0, b, h));\\n  if (fill) { const z = h * fill; g += pg([P(0, 0, 0), P(l, 0, 0), P(l, 0, z), P(0, 0, z)], '#38bdf8') + pg([P(0, 0, z), P(l, 0, z), P(l, b, z), P(0, b, z)], '#38bdf8', '.65') + pg([P(l, 0, 0), P(l, b, 0), P(l, b, z), P(l, 0, z)], '#38bdf8') + pg([P(0, 0, 0), P(l, 0, 0), P(l, 0, h), P(0, 0, h)], 'none') + pg([P(l, 0, 0), P(l, b, 0), P(l, b, h), P(l, 0, h)], 'none') + pg([P(0, 0, h), P(l, 0, h), P(l, b, h), P(0, b, h)], 'none'); }\\n  else g += pg([P(0, 0, 0), P(l, 0, 0), P(l, 0, h), P(0, 0, h)], '#f59e0b') + pg([P(0, 0, h), P(l, 0, h), P(l, b, h), P(0, b, h)], '#9ed43c') + pg([P(l, 0, 0), P(l, b, 0), P(l, b, h), P(l, 0, h)], '#38bdf8');\\n  const Y = 12 + (ky + h) * s; g += tx(40 + l * s / 2, Y + 20, 'middle', t[0]) + tx(48 + (l + kx / 2) * s, Y - ky * s / 2 + 14, 'start', t[1]) + tx(48 + (l + kx) * s, 12 + h * s / 2 + 6, 'start', t[2]);\\n  return '<svg viewBox=\\\"0 0 ' + (130 + (l + kx) * s).toFixed(0) + ' ' + (Y + 28).toFixed(0) + '\\\" style=\\\"width:100%;max-width:' + (w || 320) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\n}\"},\"netb\":{\"__fn\":\"(l, b, h, t, n, w) => {\\n  const s = Math.min(320 / (2 * l + 2 * b), 230 / (h + 2 * b)), f = v => v.toFixed(1), X = [0, l, l + b, 2 * l + b], R = [[X[0], b, l, h, '#f59e0b'], [X[1], b, b, h, '#38bdf8'], [X[2], b, l, h, '#f59e0b'], [X[3], b, b, h, '#38bdf8'], [0, 0, l, b, '#9ed43c'], [0, b + h, l, b, '#9ed43c']], tx = (x, y, v, a) => '<text x=\\\"' + f(x) + '\\\" y=\\\"' + f(y) + '\\\" font-size=\\\"16\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + (a || 'middle') + '\\\" fill=\\\"currentColor\\\">' + v + '</text>';\\n  let g = R.map((r, i) => '<rect x=\\\"' + f(62 + r[0] * s) + '\\\" y=\\\"' + f(8 + r[1] * s) + '\\\" width=\\\"' + f(r[2] * s) + '\\\" height=\\\"' + f(r[3] * s) + '\\\" fill=\\\"' + r[4] + '\\\" fill-opacity=\\\".4\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\"/>' + (n ? tx(62 + (r[0] + r[2] / 2) * s, 14 + (r[1] + r[3] / 2) * s, n[i]) : '')).join('');\\n  if (t) g += tx(62 + l / 2 * s, 26 + (2 * b + h) * s, t[0]) + tx(54, 14 + b / 2 * s, t[1], 'end') + tx(54, 14 + (b + h / 2) * s, t[2], 'end');\\n  return '<svg viewBox=\\\"0 0 ' + f(76 + (2 * l + 2 * b) * s) + ' ' + f(34 + (2 * b + h) * s) + '\\\" style=\\\"width:100%;max-width:' + (w || 400) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\n}\"},\"show\":{\"__fn\":\"(d, L) => L.cub(d.l, d.b, d.h, [d.l + ' cm', d.b + ' cm', d.h + ' cm'], 300) + L.netb(d.l, d.b, d.h, null, null, 320) + L.inp(0, L.f(0), 'cm²') + L.inp(1, L.f(1), 'cm²') + L.inp(2, L.f(2), 'cm²') + L.inp(3, L.f(3), 'cm²')\"},\"err\":{\"__fn\":\"(i, d, L) => [L.f(4, d.l, d.h), L.f(5, d.b, d.h), L.f(6, d.l, d.b), L.f(7, d.l * d.h, d.b * d.h, d.l * d.b)][i]\"},\"ok\":{\"__fn\":\"(d, L) => L.f(8, d.l * d.h, d.b * d.h, d.l * d.b, d.w[3] / 100)\"},\"ask\":\"Watter twee lengtes hoort by elke kleur?\",\"t\":[\"Een oranje vlak (voor)\",\"Een blou vlak (sykant)\",\"Een groen vlak (bo)\",\"Buiteoppervlakte\",\"Die voorkant is lengte × hoogte: {0} × {1}.\",\"Die sykant is breedte × hoogte: {0} × {1}.\",\"Die bokant is lengte × breedte: {0} × {1}.\",\"Elke vlak kom twee keer voor: 2 × ({0} + {1} + {2}).\",\"Reg! 2 × ({0} + {1} + {2}) = {3} cm²\"]}), document.getElementById('g7-s1202')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Lees die vraag: het die boks 'n deksel? Moet die bodem geverf word? Soms het jy nie al 6 vlakke nodig nie.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Hoeveel verskillende groottes vlakke het hierdie boks?<svg viewBox=\"0 0 340 167\" style=\"width:100%;max-width:260px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M77.1,110.8 L250.0,110.8\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M77.1,110.8 L40.0,139.0\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M77.1,110.8 L77.1,12.0\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><polygon points=\"40.0,139.0 212.9,139.0 212.9,40.2 40.0,40.2\" fill=\"#f59e0b\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,40.2 212.9,40.2 250.0,12.0 77.1,12.0\" fill=\"#9ed43c\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"212.9,139.0 250.0,110.8 250.0,12.0 212.9,40.2\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"126.5\" y=\"159.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">7 cm</text><text x=\"239.5\" y=\"138.9\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">3 cm</text><text x=\"258.0\" y=\"67.4\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">4 cm</text></svg>",
     "answer": "3",
     "topic": "Buiteoppervlakte van prismas"
    },
    {
     "type": "mc",
     "text": "Wat is die oppervlakte van die bokant van hierdie boks?<svg viewBox=\"0 0 340 107\" style=\"width:100%;max-width:260px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M78.2,50.2 L250.0,50.2\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M78.2,50.2 L40.0,79.2\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M78.2,50.2 L78.2,12.0\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><polygon points=\"40.0,79.2 211.8,79.2 211.8,41.0 40.0,41.0\" fill=\"#f59e0b\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,41.0 211.8,41.0 250.0,12.0 78.2,12.0\" fill=\"#9ed43c\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"211.8,79.2 250.0,50.2 250.0,12.0 211.8,41.0\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"125.9\" y=\"99.2\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">9 cm</text><text x=\"238.9\" y=\"78.7\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">4 cm</text><text x=\"258.0\" y=\"37.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">2 cm</text></svg>",
     "options": [
      "18 cm²",
      "36 cm²",
      "8 cm²",
      "72 cm²"
     ],
     "answer": 1,
     "topic": "Buiteoppervlakte van prismas"
    },
    {
     "type": "input",
     "text": "Wat is die buiteoppervlakte van die boks, in cm²?<svg viewBox=\"0 0 312 190\" style=\"width:100%;max-width:260px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M66.0,142.2 L222.3,142.2\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M66.0,142.2 L40.0,162.0\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M66.0,142.2 L66.0,12.0\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><polygon points=\"40.0,162.0 196.3,162.0 196.3,31.8 40.0,31.8\" fill=\"#f59e0b\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,31.8 196.3,31.8 222.3,12.0 66.0,12.0\" fill=\"#9ed43c\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"196.3,162.0 222.3,142.2 222.3,12.0 196.3,31.8\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"118.1\" y=\"182.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">6 cm</text><text x=\"217.3\" y=\"166.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">2 cm</text><text x=\"230.3\" y=\"83.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">5 cm</text></svg>",
     "answer": "104",
     "topic": "Buiteoppervlakte van prismas"
    },
    {
     "type": "mc",
     "text": "'n Prisma is 10 cm lank, 4 cm breed en 2,5 cm hoog. Wat is sy buiteoppervlakte?",
     "options": [
      "130 cm²",
      "150 cm²",
      "75 cm²",
      "100 cm²"
     ],
     "answer": 1,
     "topic": "Buiteoppervlakte van prismas"
    },
    {
     "type": "input",
     "text": "'n Oop skinkbord (geen deksel) is 30 cm lank, 20 cm breed en 5 cm hoog. Wat is die oppervlakte van die karton, in cm²?",
     "answer": "1 100",
     "topic": "Buiteoppervlakte van prismas"
    },
    {
     "type": "input",
     "text": "Die vier mure van 'n kamer (6 m by 4 m, 3 m hoog) word geverf. Die deur en vensters is 8 m². Watter oppervlakte word geverf, in m²?",
     "answer": "52",
     "topic": "Buiteoppervlakte van prismas"
    },
    {
     "type": "mc",
     "text": "'n Baksteen is 22 cm by 10 cm by 7 cm. Watter vlak is die grootste?",
     "options": [
      "22 cm by 10 cm",
      "22 cm by 7 cm",
      "10 cm by 7 cm",
      "22 cm by 22 cm"
     ],
     "answer": 0,
     "topic": "Buiteoppervlakte van prismas"
    },
    {
     "type": "input",
     "text": "'n Prisma met 'n vierkantige basis van 5 cm by 5 cm het 'n buiteoppervlakte van 210 cm². Hoe hoog is dit, in cm?",
     "answer": "8",
     "topic": "Buiteoppervlakte van prismas"
    }
   ]
  },
  {
   "id": 1203,
   "chapter": 12,
   "name": "Volume met formules",
   "fullName": "Volume van kubusse en reghoekige prismas",
   "lesson": {
    "heading": "Volume van kubusse en reghoekige prismas",
    "sub": "Hoofstuk 12 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/cement-bag.webp\" srcset=\"/assets/stickers/cement-bag@2x.webp 2x\" alt=\"\"><p>'n Bouer gooi 'n betonvloer wat 6 m lank, 4 m breed en 0,1 m dik is. Hoeveel beton is dit? Jy het die <strong>volume</strong> nodig: die ruimte wat die beton vul.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Basisoppervlakte × hoogte</div><p><svg viewBox=\"0 0 182 144\" style=\"width:191px;max-width:100%;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"6.0,136.0 40.0,136.0 40.0,102.0 6.0,102.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"6.0,102.0 40.0,102.0 40.0,68.0 6.0,68.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"6.0,68.0 40.0,68.0 40.0,34.0 6.0,34.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,136.0 74.0,136.0 74.0,102.0 40.0,102.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,102.0 74.0,102.0 74.0,68.0 40.0,68.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,68.0 74.0,68.0 74.0,34.0 40.0,34.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,136.0 108.0,136.0 108.0,102.0 74.0,102.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,102.0 108.0,102.0 108.0,68.0 74.0,68.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,68.0 108.0,68.0 108.0,34.0 74.0,34.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,136.0 142.0,136.0 142.0,102.0 108.0,102.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,102.0 142.0,102.0 142.0,68.0 108.0,68.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,68.0 142.0,68.0 142.0,34.0 108.0,34.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"6.0,34.0 40.0,34.0 57.0,21.0 23.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"23.0,21.0 57.0,21.0 74.0,8.0 40.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,34.0 74.0,34.0 91.0,21.0 57.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"57.0,21.0 91.0,21.0 108.0,8.0 74.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,34.0 108.0,34.0 125.0,21.0 91.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"91.0,21.0 125.0,21.0 142.0,8.0 108.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,34.0 142.0,34.0 159.0,21.0 125.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"125.0,21.0 159.0,21.0 176.0,8.0 142.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,136.0 159.0,123.0 159.0,89.0 142.0,102.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,102.0 159.0,89.0 159.0,55.0 142.0,68.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,68.0 159.0,55.0 159.0,21.0 142.0,34.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"159.0,123.0 176.0,110.0 176.0,76.0 159.0,89.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"159.0,89.0 176.0,76.0 176.0,42.0 159.0,55.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"159.0,55.0 176.0,42.0 176.0,8.0 159.0,21.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/></svg>Een laag het 4 × 2 = 8 kubusse. Daar is 3 lae: 8 × 3 = 24 kubusse.<br><strong>Volume van 'n prisma = oppervlakte van die basis × hoogte</strong><br>Reghoekige prisma: V = l × b × h<br>Kubus: V = l × l × l = l³<br>Die vloer: 6 × 4 × 0,1 = <strong>2,4 m³</strong></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Kubus</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n Kubus het ribbes van 6 cm.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>V = 6 × 6 × 6 = 216 cm³</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vind die hoogte</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>V = 360 cm³, l = 12 cm en b = 5 cm</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Die basis is 12 × 5 = 60 cm²</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>60 × h = 360, so h = 6 cm</span></div></div><div class=\"g4-sim\" id=\"g7-s1203\"><h4>🎮 Laag op laag</h4><p class=\"how\">Vind die oppervlakte van die basis, dan die volume. Vind dan 'n ontbrekende hoogte.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const l = rnd(4, 15) * 100, b = rnd(2, 10) * 100, h = rnd(4, 20) * 50, B = [12, 15, 20, 24, 30, 35, 40][rnd(0, 6)], H = rnd(3, 15); return { k: l + '-' + b, l, b, h, B, H, w: [l * b / 100, l * b / 100 * h / 100, H * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"d2\":{\"__fn\":\"h => { const s = String(Math.floor(h / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), r = h % 100; return r ? s + ',' + (r % 10 ? String(r).padStart(2, '0') : r / 10) : s; }\"},\"cub\":{\"__fn\":\"(l, b, h, t, w, fill) => {\\n  const kx = b * 0.5, ky = b * 0.38, s = Math.min(210 / (l + kx), 150 / (h + ky)), P = (x, d, z) => (40 + (x + d * 0.5) * s).toFixed(1) + ',' + (12 + (b * 0.38 + h - z - d * 0.38) * s).toFixed(1), pg = (a, f, o) => '<polygon points=\\\"' + a.join(' ') + '\\\" fill=\\\"' + f + '\\\" fill-opacity=\\\"' + (o || '.45') + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\" stroke-linejoin=\\\"round\\\"/>', tx = (x, y, a, v) => '<text x=\\\"' + x.toFixed(1) + '\\\" y=\\\"' + y.toFixed(1) + '\\\" font-size=\\\"18\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + a + '\\\" fill=\\\"currentColor\\\">' + v + '</text>';\\n  const ln = (a, c) => '<path d=\\\"M' + a + ' L' + c + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1.5\\\" stroke-dasharray=\\\"5 4\\\" opacity=\\\".6\\\"/>'; let g = ln(P(0, b, 0), P(l, b, 0)) + ln(P(0, b, 0), P(0, 0, 0)) + ln(P(0, b, 0), P(0, b, h));\\n  if (fill) { const z = h * fill; g += pg([P(0, 0, 0), P(l, 0, 0), P(l, 0, z), P(0, 0, z)], '#38bdf8') + pg([P(0, 0, z), P(l, 0, z), P(l, b, z), P(0, b, z)], '#38bdf8', '.65') + pg([P(l, 0, 0), P(l, b, 0), P(l, b, z), P(l, 0, z)], '#38bdf8') + pg([P(0, 0, 0), P(l, 0, 0), P(l, 0, h), P(0, 0, h)], 'none') + pg([P(l, 0, 0), P(l, b, 0), P(l, b, h), P(l, 0, h)], 'none') + pg([P(0, 0, h), P(l, 0, h), P(l, b, h), P(0, b, h)], 'none'); }\\n  else g += pg([P(0, 0, 0), P(l, 0, 0), P(l, 0, h), P(0, 0, h)], '#f59e0b') + pg([P(0, 0, h), P(l, 0, h), P(l, b, h), P(0, b, h)], '#9ed43c') + pg([P(l, 0, 0), P(l, b, 0), P(l, b, h), P(l, 0, h)], '#38bdf8');\\n  const Y = 12 + (ky + h) * s; g += tx(40 + l * s / 2, Y + 20, 'middle', t[0]) + tx(48 + (l + kx / 2) * s, Y - ky * s / 2 + 14, 'start', t[1]) + tx(48 + (l + kx) * s, 12 + h * s / 2 + 6, 'start', t[2]);\\n  return '<svg viewBox=\\\"0 0 ' + (130 + (l + kx) * s).toFixed(0) + ' ' + (Y + 28).toFixed(0) + '\\\" style=\\\"width:100%;max-width:' + (w || 320) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\n}\"},\"show\":{\"__fn\":\"(d, L) => L.cub(d.l / 100, d.b / 100, d.h / 100, [L.d2(d.l) + ' cm', L.d2(d.b) + ' cm', L.d2(d.h) + ' cm'], 300) + L.inp(0, L.f(0), 'cm²') + L.inp(1, L.f(1), 'cm³') + '<p>' + L.f(2, d.B * d.H, d.B) + '</p>' + L.inp(2, L.f(3), 'cm')\"},\"err\":{\"__fn\":\"(i, d, L) => [L.f(4, L.d2(d.l), L.d2(d.b)), L.f(5, L.d2(d.w[0]), L.d2(d.h)), L.f(6, d.B, d.B * d.H)][i]\"},\"ok\":{\"__fn\":\"(d, L) => L.f(7, L.d2(d.l), L.d2(d.b), L.d2(d.h), L.d2(d.w[1]))\"},\"ask\":\"Die basis is die onderkant van die boks.\",\"t\":[\"Oppervlakte van die basis\",\"Volume\",\"'n Ander prisma het 'n volume van {0} cm³ en 'n basis van {1} cm².\",\"Hoogte\",\"lengte × breedte = {0} × {1}\",\"basis × hoogte = {0} × {1}\",\"{0} keer wat is {1}?\",\"Reg! {0} × {1} × {2} = {3} cm³\"]}), document.getElementById('g7-s1203')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>5³ is 5 × 5 × 5 = 125 en nie 5 × 3 = 15 nie.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Hoeveel kubusse is in hierdie blok?<svg viewBox=\"0 0 216 144\" style=\"width:227px;max-width:100%;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"6.0,136.0 40.0,136.0 40.0,102.0 6.0,102.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"6.0,102.0 40.0,102.0 40.0,68.0 6.0,68.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"6.0,68.0 40.0,68.0 40.0,34.0 6.0,34.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,136.0 74.0,136.0 74.0,102.0 40.0,102.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,102.0 74.0,102.0 74.0,68.0 40.0,68.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,68.0 74.0,68.0 74.0,34.0 40.0,34.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,136.0 108.0,136.0 108.0,102.0 74.0,102.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,102.0 108.0,102.0 108.0,68.0 74.0,68.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,68.0 108.0,68.0 108.0,34.0 74.0,34.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,136.0 142.0,136.0 142.0,102.0 108.0,102.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,102.0 142.0,102.0 142.0,68.0 108.0,68.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,68.0 142.0,68.0 142.0,34.0 108.0,34.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,136.0 176.0,136.0 176.0,102.0 142.0,102.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,102.0 176.0,102.0 176.0,68.0 142.0,68.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,68.0 176.0,68.0 176.0,34.0 142.0,34.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"6.0,34.0 40.0,34.0 57.0,21.0 23.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"23.0,21.0 57.0,21.0 74.0,8.0 40.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,34.0 74.0,34.0 91.0,21.0 57.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"57.0,21.0 91.0,21.0 108.0,8.0 74.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,34.0 108.0,34.0 125.0,21.0 91.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"91.0,21.0 125.0,21.0 142.0,8.0 108.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,34.0 142.0,34.0 159.0,21.0 125.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"125.0,21.0 159.0,21.0 176.0,8.0 142.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,34.0 176.0,34.0 193.0,21.0 159.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"159.0,21.0 193.0,21.0 210.0,8.0 176.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"176.0,136.0 193.0,123.0 193.0,89.0 176.0,102.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"176.0,102.0 193.0,89.0 193.0,55.0 176.0,68.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"176.0,68.0 193.0,55.0 193.0,21.0 176.0,34.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"193.0,123.0 210.0,110.0 210.0,76.0 193.0,89.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"193.0,89.0 210.0,76.0 210.0,42.0 193.0,55.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"193.0,55.0 210.0,42.0 210.0,8.0 193.0,21.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/></svg>",
     "answer": "30",
     "topic": "Volume met formules"
    },
    {
     "type": "mc",
     "text": "Wat is die volume van 'n kubus met ribbes van 4 cm?",
     "options": [
      "96 cm³",
      "12 cm³",
      "16 cm³",
      "64 cm³"
     ],
     "answer": 3,
     "topic": "Volume met formules"
    },
    {
     "type": "input",
     "text": "Wat is die volume van hierdie boks, in cm³?<svg viewBox=\"0 0 340 141\" style=\"width:100%;max-width:270px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M88.5,76.6 L250.0,76.6\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M88.5,76.6 L40.0,113.4\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M88.5,76.6 L88.5,12.0\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><polygon points=\"40.0,113.4 201.5,113.4 201.5,48.8 40.0,48.8\" fill=\"#f59e0b\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,48.8 201.5,48.8 250.0,12.0 88.5,12.0\" fill=\"#9ed43c\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"201.5,113.4 250.0,76.6 250.0,12.0 201.5,48.8\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"120.8\" y=\"133.4\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">10 cm</text><text x=\"233.8\" y=\"109.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">6 cm</text><text x=\"258.0\" y=\"50.3\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">4 cm</text></svg>",
     "answer": "240",
     "topic": "Volume met formules"
    },
    {
     "type": "input",
     "text": "Die basis van 'n prisma is 35 cm² en sy hoogte is 8 cm. Wat is sy volume, in cm³?",
     "answer": "280",
     "topic": "Volume met formules"
    },
    {
     "type": "mc",
     "text": "Die volume van 'n boks is 480 cm³. Dit is 10 cm lank en 8 cm breed. Hoe hoog is dit?",
     "options": [
      "48 cm",
      "5 cm",
      "6 cm",
      "60 cm"
     ],
     "answer": 2,
     "topic": "Volume met formules"
    },
    {
     "type": "input",
     "text": "'n Sloot is 12 m lank, 50 cm breed en 1,2 m diep. Hoeveel m³ grond moet uitgegrawe word?",
     "answer": "7,2",
     "altAnswers": [
      "7,2 m³",
      "7.2 m³"
     ],
     "topic": "Volume met formules"
    },
    {
     "type": "mc",
     "text": "Hoeveel kubusse met ribbes van 2 cm pas in 'n boks van 10 cm by 8 cm by 6 cm?",
     "options": [
      "480",
      "120",
      "60",
      "240"
     ],
     "answer": 2,
     "topic": "Volume met formules"
    },
    {
     "type": "input",
     "text": "Die volume van 'n kubus is 1 000 cm³. Wat is sy buiteoppervlakte, in cm²?",
     "answer": "600",
     "topic": "Volume met formules"
    }
   ]
  },
  {
   "id": 1204,
   "chapter": 12,
   "name": "Kubieke eenhede en kapasiteit",
   "fullName": "Skakel kubieke eenhede om; volume en kapasiteit",
   "lesson": {
    "heading": "Skakel kubieke eenhede om; volume en kapasiteit",
    "sub": "Hoofstuk 12 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/water.webp\" srcset=\"/assets/stickers/water@2x.webp 2x\" alt=\"\"><p>Hoe vind jy die volume van 'n klip? Dit het geen lengte, breedte of hoogte om te meet nie. Laat dit in 'n tenk water sak: die water styg, en die klip <strong>verplaas</strong> presies sy eie volume.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die faktor tot die derde mag</div><p>1 cm³ = 10 × 10 × 10 = <strong>1 000 mm³</strong><br>1 m³ = 100 × 100 × 100 = <strong>1 000 000 cm³</strong><br>Na 'n kleiner eenheid: vermenigvuldig. Na 'n groter eenheid: deel.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Volume en kapasiteit</div><p><svg viewBox=\"0 0 340 184\" style=\"width:100%;max-width:300px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M82.0,124.0 L250.0,124.0\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M82.0,124.0 L40.0,155.9\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><path d=\"M82.0,124.0 L82.0,12.0\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" opacity=\".6\"/><polygon points=\"40.0,155.9 208.0,155.9 208.0,88.7 40.0,88.7\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,88.7 208.0,88.7 250.0,56.8 82.0,56.8\" fill=\"#38bdf8\" fill-opacity=\".65\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"208.0,155.9 250.0,124.0 250.0,56.8 208.0,88.7\" fill=\"#38bdf8\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,155.9 208.0,155.9 208.0,43.9 40.0,43.9\" fill=\"none\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"208.0,155.9 250.0,124.0 250.0,12.0 208.0,43.9\" fill=\"none\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,43.9 208.0,43.9 250.0,12.0 82.0,12.0\" fill=\"none\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><text x=\"124.0\" y=\"175.9\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">30 cm</text><text x=\"237.0\" y=\"154.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">20 cm</text><text x=\"258.0\" y=\"74.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">25 cm</text></svg><strong>Volume</strong> is die ruimte wat 'n voorwerp inneem. <strong>Kapasiteit</strong> is die hoeveelheid wat binne-in pas.<br>1 cm³ hou <strong>1 ml</strong>. 1 000 cm³ hou 1 liter. 1 m³ hou <strong>1 kl</strong> (1 000 liter).<br>Hierdie tenk: 30 × 20 × 25 = 15 000 cm³, so dit hou 15 liter.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Skakel om</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>4,5 cm³ na mm³: 4,5 × 1 000 = 4 500 mm³</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>2 500 000 cm³ na m³: 2 500 000 ÷ 1 000 000 = 2,5 m³</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>750 cm³ water is 750 ml.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Die volume van 'n klip</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n Tenk is 30 cm by 20 cm. 'n Klip laat die water met 2 cm styg.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Die klip het 'n laag van 30 × 20 × 2 = 1 200 cm³ water verplaas.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>So die volume van die klip is 1 200 cm³.</span></div></div><div class=\"g4-sim\" id=\"g7-s1204\"><h4>🎮 Klip in die tenk</h4><p class=\"how\">Vind eers hoeveel water in die tenk is. Laat sak dan die klip en vind sy volume.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const l = rnd(4, 12) * 5, b = rnd(3, 8) * 5, h = rnd(4, 10) * 2, r = rnd(1, 4); return { k: l + '-' + b, l, b, h, r, w: [l * b * h * 100, l * b * h / 10, l * b * r * 100, l * b * r * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"cub\":{\"__fn\":\"(l, b, h, t, w, fill) => {\\n  const kx = b * 0.5, ky = b * 0.38, s = Math.min(210 / (l + kx), 150 / (h + ky)), P = (x, d, z) => (40 + (x + d * 0.5) * s).toFixed(1) + ',' + (12 + (b * 0.38 + h - z - d * 0.38) * s).toFixed(1), pg = (a, f, o) => '<polygon points=\\\"' + a.join(' ') + '\\\" fill=\\\"' + f + '\\\" fill-opacity=\\\"' + (o || '.45') + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\" stroke-linejoin=\\\"round\\\"/>', tx = (x, y, a, v) => '<text x=\\\"' + x.toFixed(1) + '\\\" y=\\\"' + y.toFixed(1) + '\\\" font-size=\\\"18\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + a + '\\\" fill=\\\"currentColor\\\">' + v + '</text>';\\n  const ln = (a, c) => '<path d=\\\"M' + a + ' L' + c + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1.5\\\" stroke-dasharray=\\\"5 4\\\" opacity=\\\".6\\\"/>'; let g = ln(P(0, b, 0), P(l, b, 0)) + ln(P(0, b, 0), P(0, 0, 0)) + ln(P(0, b, 0), P(0, b, h));\\n  if (fill) { const z = h * fill; g += pg([P(0, 0, 0), P(l, 0, 0), P(l, 0, z), P(0, 0, z)], '#38bdf8') + pg([P(0, 0, z), P(l, 0, z), P(l, b, z), P(0, b, z)], '#38bdf8', '.65') + pg([P(l, 0, 0), P(l, b, 0), P(l, b, z), P(l, 0, z)], '#38bdf8') + pg([P(0, 0, 0), P(l, 0, 0), P(l, 0, h), P(0, 0, h)], 'none') + pg([P(l, 0, 0), P(l, b, 0), P(l, b, h), P(l, 0, h)], 'none') + pg([P(0, 0, h), P(l, 0, h), P(l, b, h), P(0, b, h)], 'none'); }\\n  else g += pg([P(0, 0, 0), P(l, 0, 0), P(l, 0, h), P(0, 0, h)], '#f59e0b') + pg([P(0, 0, h), P(l, 0, h), P(l, b, h), P(0, b, h)], '#9ed43c') + pg([P(l, 0, 0), P(l, b, 0), P(l, b, h), P(l, 0, h)], '#38bdf8');\\n  const Y = 12 + (ky + h) * s; g += tx(40 + l * s / 2, Y + 20, 'middle', t[0]) + tx(48 + (l + kx / 2) * s, Y - ky * s / 2 + 14, 'start', t[1]) + tx(48 + (l + kx) * s, 12 + h * s / 2 + 6, 'start', t[2]);\\n  return '<svg viewBox=\\\"0 0 ' + (130 + (l + kx) * s).toFixed(0) + ' ' + (Y + 28).toFixed(0) + '\\\" style=\\\"width:100%;max-width:' + (w || 320) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\n}\"},\"d2\":{\"__fn\":\"h => { const s = String(Math.floor(h / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), r = h % 100; return r ? s + ',' + (r % 10 ? String(r).padStart(2, '0') : r / 10) : s; }\"},\"show\":{\"__fn\":\"(d, L) => L.cub(d.l, d.b, d.h + 8, [d.l + ' cm', d.b + ' cm', ''], 300, d.h / (d.h + 8)) + '<p>' + L.f(0, d.h) + '</p>' + L.inp(0, L.f(1), 'cm³', 110) + L.inp(1, L.f(1), L.f(2)) + '<p>' + L.f(3, d.r) + '</p>' + L.inp(2, L.f(4), 'cm³', 100) + L.inp(3, L.f(5), 'ml', 100)\"},\"err\":{\"__fn\":\"(i, d, L) => [L.f(6, d.l, d.b, d.h), L.f(7, L.d2(d.w[0])), L.f(6, d.l, d.b, d.r), L.f(8)][i]\"},\"ok\":{\"__fn\":\"(d, L) => L.f(9, L.d2(d.w[1]), L.d2(d.w[2]))\"},\"ask\":\"Die water is ook 'n reghoekige prisma.\",\"t\":[\"Die water is {0} cm diep.\",\"Water in die tenk\",\"liter\",\"'n Klip sink na die bodem en die water styg met {0} cm.\",\"Volume van die klip\",\"Water wat dit verplaas\",\"lengte × breedte × hoogte = {0} × {1} × {2}\",\"1 000 cm³ is 1 liter: {0} ÷ 1 000.\",\"1 cm³ verplaas 1 ml.\",\"Reg! Daar is {0} liter water in die tenk, en die klip is {1} cm³.\"]}), document.getElementById('g7-s1204')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Lengte: × 10. Oppervlakte: × 100. Volume: × 1 000. So gaan jy van cm na mm, cm² na mm² en cm³ na mm³.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Hoeveel ml water pas in 1 cm³?",
     "answer": "1",
     "altAnswers": [
      "1 ml"
     ],
     "topic": "Kubieke eenhede en kapasiteit"
    },
    {
     "type": "mc",
     "text": "Hoeveel cm³ is in 1 m³?",
     "options": [
      "10 000",
      "1 000 000",
      "100",
      "1 000"
     ],
     "answer": 1,
     "topic": "Kubieke eenhede en kapasiteit"
    },
    {
     "type": "input",
     "text": "Verander 3,2 cm³ na mm³.",
     "answer": "3 200",
     "altAnswers": [
      "3 200 mm³"
     ],
     "topic": "Kubieke eenhede en kapasiteit"
    },
    {
     "type": "mc",
     "text": "'n Karton is 10 cm by 5 cm by 20 cm. Hoeveel liter melk pas daarin?",
     "options": [
      "1 liter",
      "10 liter",
      "100 liter",
      "0,1 liter"
     ],
     "answer": 0,
     "topic": "Kubieke eenhede en kapasiteit"
    },
    {
     "type": "input",
     "text": "'n Klip laat die water in 'n tenk van 40 cm by 25 cm met 3 cm styg. Wat is die volume van die klip, in cm³?",
     "answer": "3 000",
     "altAnswers": [
      "3 000 cm³"
     ],
     "topic": "Kubieke eenhede en kapasiteit"
    },
    {
     "type": "input",
     "text": "'n Swembad is 8 m by 4 m en die water is 1,5 m diep. Hoeveel kiloliter water is daarin?",
     "answer": "48",
     "altAnswers": [
      "48 kl"
     ],
     "topic": "Kubieke eenhede en kapasiteit"
    },
    {
     "type": "mc",
     "text": "Jy gooi 6 liter water in 'n tenk met 'n basis van 30 cm by 20 cm. Hoe diep is die water?",
     "options": [
      "12 cm",
      "1 cm",
      "6 cm",
      "10 cm"
     ],
     "answer": 3,
     "topic": "Kubieke eenhede en kapasiteit"
    },
    {
     "type": "input",
     "text": "'n Kraan drup 5 ml elke minuut. Hoeveel uur neem dit om 'n kubusvormige blik met ribbes van 15 cm vol te maak?",
     "answer": "11,25",
     "altAnswers": [
      "11,25 h",
      "11.25 h",
      "11 1/4"
     ],
     "topic": "Kubieke eenhede en kapasiteit"
    }
   ]
  },
  {
   "id": 1205,
   "chapter": 12,
   "name": "Buiteoppervlakte en volume",
   "fullName": "Hoe buiteoppervlakte en volume verwant is",
   "lesson": {
    "heading": "Hoe buiteoppervlakte en volume verwant is",
    "sub": "Hoofstuk 12 · Onderwerp 5",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/chocolate.webp\" srcset=\"/assets/stickers/chocolate@2x.webp 2x\" alt=\"\"><p>'n Fabriek pak 24 blokkies sjokolade in een boks. Dit kan 'n lang dun boks of 'n kort dik een maak. Albei hou ewe veel, maar een het baie <strong>minder karton</strong> nodig. Watter een?</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Selfde volume, ander buiteoppervlakte</div><p>Albei bokse hou 24 blokkies.<svg viewBox=\"0 0 284 102\" style=\"width:298px;max-width:100%;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"6.0,94.0 40.0,94.0 40.0,60.0 6.0,60.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,94.0 74.0,94.0 74.0,60.0 40.0,60.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,94.0 108.0,94.0 108.0,60.0 74.0,60.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,94.0 142.0,94.0 142.0,60.0 108.0,60.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,94.0 176.0,94.0 176.0,60.0 142.0,60.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"176.0,94.0 210.0,94.0 210.0,60.0 176.0,60.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"6.0,60.0 40.0,60.0 57.0,47.0 23.0,47.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"23.0,47.0 57.0,47.0 74.0,34.0 40.0,34.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,34.0 74.0,34.0 91.0,21.0 57.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"57.0,21.0 91.0,21.0 108.0,8.0 74.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,60.0 74.0,60.0 91.0,47.0 57.0,47.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"57.0,47.0 91.0,47.0 108.0,34.0 74.0,34.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,34.0 108.0,34.0 125.0,21.0 91.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"91.0,21.0 125.0,21.0 142.0,8.0 108.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,60.0 108.0,60.0 125.0,47.0 91.0,47.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"91.0,47.0 125.0,47.0 142.0,34.0 108.0,34.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,34.0 142.0,34.0 159.0,21.0 125.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"125.0,21.0 159.0,21.0 176.0,8.0 142.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,60.0 142.0,60.0 159.0,47.0 125.0,47.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"125.0,47.0 159.0,47.0 176.0,34.0 142.0,34.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,34.0 176.0,34.0 193.0,21.0 159.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"159.0,21.0 193.0,21.0 210.0,8.0 176.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,60.0 176.0,60.0 193.0,47.0 159.0,47.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"159.0,47.0 193.0,47.0 210.0,34.0 176.0,34.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"176.0,34.0 210.0,34.0 227.0,21.0 193.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"193.0,21.0 227.0,21.0 244.0,8.0 210.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"176.0,60.0 210.0,60.0 227.0,47.0 193.0,47.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"193.0,47.0 227.0,47.0 244.0,34.0 210.0,34.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"210.0,34.0 244.0,34.0 261.0,21.0 227.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"227.0,21.0 261.0,21.0 278.0,8.0 244.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"210.0,94.0 227.0,81.0 227.0,47.0 210.0,60.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"227.0,81.0 244.0,68.0 244.0,34.0 227.0,47.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"244.0,68.0 261.0,55.0 261.0,21.0 244.0,34.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"261.0,55.0 278.0,42.0 278.0,8.0 261.0,21.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/></svg>6 by 4 by 1: V = 24 en buiteoppervlakte = 2 × (24 + 6 + 4) = 68<svg viewBox=\"0 0 199 123\" style=\"width:209px;max-width:100%;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"6.0,115.0 40.0,115.0 40.0,81.0 6.0,81.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"6.0,81.0 40.0,81.0 40.0,47.0 6.0,47.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,115.0 74.0,115.0 74.0,81.0 40.0,81.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,81.0 74.0,81.0 74.0,47.0 40.0,47.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,115.0 108.0,115.0 108.0,81.0 74.0,81.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,81.0 108.0,81.0 108.0,47.0 74.0,47.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,115.0 142.0,115.0 142.0,81.0 108.0,81.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,81.0 142.0,81.0 142.0,47.0 108.0,47.0\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"6.0,47.0 40.0,47.0 57.0,34.0 23.0,34.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"23.0,34.0 57.0,34.0 74.0,21.0 40.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,21.0 74.0,21.0 91.0,8.0 57.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"40.0,47.0 74.0,47.0 91.0,34.0 57.0,34.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"57.0,34.0 91.0,34.0 108.0,21.0 74.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,21.0 108.0,21.0 125.0,8.0 91.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"74.0,47.0 108.0,47.0 125.0,34.0 91.0,34.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"91.0,34.0 125.0,34.0 142.0,21.0 108.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,21.0 142.0,21.0 159.0,8.0 125.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"108.0,47.0 142.0,47.0 159.0,34.0 125.0,34.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"125.0,34.0 159.0,34.0 176.0,21.0 142.0,21.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,21.0 176.0,21.0 193.0,8.0 159.0,8.0\" fill=\"#a3d94a\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,115.0 159.0,102.0 159.0,68.0 142.0,81.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"142.0,81.0 159.0,68.0 159.0,34.0 142.0,47.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"159.0,102.0 176.0,89.0 176.0,55.0 159.0,68.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"159.0,68.0 176.0,55.0 176.0,21.0 159.0,34.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"176.0,89.0 193.0,76.0 193.0,42.0 176.0,55.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"176.0,55.0 193.0,42.0 193.0,8.0 176.0,21.0\" fill=\"#0ea5e9\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/></svg>4 by 3 by 2: V = 24 en buiteoppervlakte = 2 × (12 + 8 + 6) = 52<br>Hoe nader 'n boks aan 'n <strong>kubus</strong> is, hoe kleiner is sy buiteoppervlakte.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Verdubbel die ribbes</div><p>Kubus van 2 cm: buiteoppervlakte 6 × 4 = 24 cm², volume 2 × 2 × 2 = 8 cm³<br>Kubus van 4 cm: buiteoppervlakte 6 × 16 = 96 cm², volume 4 × 4 × 4 = 64 cm³<br>Die buiteoppervlakte het <strong>4</strong> keer so groot geword, maar die volume <strong>8</strong> keer so groot.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Watter een het jy nodig?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Verf vir 'n boks: buiteoppervlakte</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Water in 'n tenk: volume (kapasiteit)</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Karton vir 'n houer: buiteoppervlakte</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Sand vir 'n sandput: volume</span></div></div><div class=\"g4-sim\" id=\"g7-s1205\"><h4>🎮 Minder karton</h4><p class=\"how\">Bou 'n boks met die regte getal blokkies. Vind die boks met die kleinste buiteoppervlakte.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4, st = q(root, 'st'), out = q(root, 'out'); let N, v, best, last = 0;\n  const sa = a => 2 * (a[0] * a[1] + a[0] * a[2] + a[1] * a[2]);\n  function draw() { const V = v[0] * v[1] * v[2]; q(root, 'fig').innerHTML = L.box(v[0], v[1], v[2], Math.min(380, 12 + v[0] * 34 + v[1] * 17)); v.forEach((x, i) => { q(root, 'v' + i).textContent = x; }); q(root, 'live').innerHTML = L.f(0, V, N) + (V === N ? ' ✓' : '') + '<br>' + L.f(1, sa(v)); }\n  function fresh() {\n    do N = [8, 12, 16, 18, 20, 24, 27, 30, 36][rnd(0, 8)]; while (N === last); last = N; best = 1e9; for (let a = 1; a <= N; a++) for (let b = 1; b <= N; b++) if (N % (a * b) === 0) best = Math.min(best, sa([a, b, N / a / b])); v = [N > 12 ? 6 : 4, 1, 1];\n    st.innerHTML = '<p>' + L.f(2, N) + '</p><div data-k=\"fig\" style=\"min-height:170px;display:flex;align-items:center\"></div>' + [3, 4, 5].map((t, i) => '<div class=\"g4-row\" style=\"font-size:18px\"><span style=\"min-width:90px\">' + L.f(t) + '</span><button class=\"g4-btn\" data-x=\"' + i + '\" data-s=\"-1\" aria-label=\"' + L.f(t) + ' −1\">−</button><strong data-k=\"v' + i + '\" style=\"min-width:34px;text-align:center\"></strong><button class=\"g4-btn\" data-x=\"' + i + '\" data-s=\"1\" aria-label=\"' + L.f(t) + ' +1\">+</button></div>').join('') + '<p data-k=\"live\" style=\"font-weight:700\"></p>';\n    draw(); out.className = 'g4-out'; out.innerHTML = L.f(6);\n  }\n  function check() { const V = v[0] * v[1] * v[2], a = sa(v), g = V === N && a === best; out.className = 'g4-out ' + (g ? 'good' : 'bad'); out.innerHTML = V !== N ? L.f(7, V, N) : g ? L.f(8, a, 4 * N + 2) : L.f(9, a); }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.x) { const i = +t.dataset.x; v[i] = Math.max(1, Math.min(9, v[i] + +t.dataset.s)); draw(); } else if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); }); fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"box\":{\"__fn\":\"function (l, b, h, w) {\\n  const u = 34, kx = 17, ky = 13, P = (x, d, z) => (6 + x * u + d * kx).toFixed(1) + ',' + (8 + b * ky + (h - z) * u - d * ky).toFixed(1), pg = (a, f) => '<polygon points=\\\"' + a.join(' ') + '\\\" fill=\\\"' + f + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1.6\\\" stroke-linejoin=\\\"round\\\"/>'; let g = '';\\n  for (let x = 0; x < l; x++) for (let z = 0; z < h; z++) g += pg([P(x, 0, z), P(x + 1, 0, z), P(x + 1, 0, z + 1), P(x, 0, z + 1)], '#f59e0b');\\n  for (let x = 0; x < l; x++) for (let d = 0; d < b; d++) g += pg([P(x, d, h), P(x + 1, d, h), P(x + 1, d + 1, h), P(x, d + 1, h)], '#a3d94a');\\n  for (let d = 0; d < b; d++) for (let z = 0; z < h; z++) g += pg([P(l, d, z), P(l, d + 1, z), P(l, d + 1, z + 1), P(l, d, z + 1)], '#0ea5e9');\\n  const W = 12 + l * u + b * kx, H = 16 + b * ky + h * u;\\n  return '<svg viewBox=\\\"0 0 ' + W + ' ' + H + '\\\" style=\\\"width:' + (w || Math.round(W * 1.05)) + 'px;max-width:100%;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\n}\"},\"t\":[\"Volume: {0} van die {1} blokkies\",\"Buiteoppervlakte: {0} vierkante\",\"Pak {0} blokkies in 'n boks met so min karton as moontlik.\",\"Lengte\",\"Breedte\",\"Hoogte\",\"Verander die lengte, die breedte en die hoogte.\",\"Jou boks hou {0} blokkies, maar dit moet {1} hou.\",\"Reg! Buiteoppervlakte {0} is die kleinste. Een lang ry sou {1} nodig hê.\",\"Die volume is reg, maar daar is 'n boks wat minder as {0} nodig het. Maak die drie lengtes meer gelyk.\"]}), document.getElementById('g7-s1205')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Buiteoppervlakte is vir bedek en gebruik vierkante eenhede. Volume is vir vul en gebruik kubieke eenhede.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Watter een het die volume nodig?",
     "options": [
      "Om 'n geskenk toe te draai",
      "Om 'n muur te teël",
      "Om 'n hek te verf",
      "Om 'n swembad vol water te maak"
     ],
     "answer": 3,
     "topic": "Buiteoppervlakte en volume"
    },
    {
     "type": "input",
     "text": "Wat is die volume van 'n boks van 6 cm by 3 cm by 2 cm, in cm³?",
     "answer": "36",
     "topic": "Buiteoppervlakte en volume"
    },
    {
     "type": "input",
     "text": "Wat is die buiteoppervlakte van 'n boks van 6 cm by 3 cm by 2 cm, in cm²?",
     "answer": "72",
     "topic": "Buiteoppervlakte en volume"
    },
    {
     "type": "mc",
     "text": "Watter boks met 'n volume van 64 cm³ het die kleinste buiteoppervlakte?",
     "options": [
      "16 cm by 4 cm by 1 cm",
      "8 cm by 4 cm by 2 cm",
      "4 cm by 4 cm by 4 cm",
      "64 cm by 1 cm by 1 cm"
     ],
     "answer": 2,
     "topic": "Buiteoppervlakte en volume"
    },
    {
     "type": "input",
     "text": "Elke rib van 'n kubus word 3 keer so lank. Hoeveel keer groter is die volume?",
     "answer": "27",
     "topic": "Buiteoppervlakte en volume"
    },
    {
     "type": "mc",
     "text": "Die lengte van 'n boks word verdubbel. Die breedte en die hoogte bly dieselfde. Wat gebeur met die volume?",
     "options": [
      "Dit bly dieselfde.",
      "Dit verdubbel.",
      "Dit word 4 keer so groot.",
      "Dit word 8 keer so groot."
     ],
     "answer": 1,
     "topic": "Buiteoppervlakte en volume"
    },
    {
     "type": "input",
     "text": "'n Houtkubus met ribbes van 6 cm word in kubusse met ribbes van 2 cm gesny. Hoeveel klein kubusse is daar?",
     "answer": "27",
     "topic": "Buiteoppervlakte en volume"
    },
    {
     "type": "mc",
     "text": "'n Groot kubus (ribbes van 6 cm) word in 27 klein kubusse (ribbes van 2 cm) gesny. Hoeveel keer groter is die totale buiteoppervlakte nou?",
     "options": [
      "3",
      "9",
      "1",
      "27"
     ],
     "answer": 0,
     "topic": "Buiteoppervlakte en volume"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 12,
  "chapterName": "Buiteoppervlakte en Volume",
  "topics": [
   {
    "name": "Buiteoppervlakte van 'n kubus",
    "questions": [
     {
      "num": "1",
      "text": "Vind die buiteoppervlakte van 'n kubus met ribbes van:",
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
      "text": "Teken twee verskillende nette van 'n kubus met ribbes van 2 cm. Wat is die oppervlakte van elke net?",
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
      "text": "Geskenkpapier kos R12 per m². Jy draai 50 kubusvormige bokse met ribbes van 20 cm toe. Niks oorvleuel nie.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel papier het jy nodig, in m²?",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "Wat kos die papier?",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Buiteoppervlakte van prismas",
    "questions": [
     {
      "num": "4",
      "text": "Vind die buiteoppervlakte van elke reghoekige prisma.",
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
      "text": "'n Vistenk van glas is 60 cm lank, 30 cm breed en 40 cm hoog. Dit het geen deksel nie.",
      "parts": [
       {
        "label": "a)",
        "text": "Teken 'n net van die tenk en skryf die lengtes daarop.",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "Hoeveel glas is nodig, in m²?",
        "marks": 4
       }
      ]
     }
    ]
   },
   {
    "name": "Volume met formules",
    "questions": [
     {
      "num": "6",
      "text": "Voltooi.",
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
        "text": "V = 343 cm³, kubus, l = …",
        "marks": 2
       }
      ]
     },
     {
      "num": "7",
      "text": "'n Vragmotor vervoer sand. Die laairuimte is 5 m lank, 2 m breed en 1,5 m hoog.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel m³ sand pas daarin?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "'n Bouer het 80 m³ sand nodig. Hoeveel ritte is dit?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Kubieke eenhede en kapasiteit",
    "questions": [
     {
      "num": "8",
      "text": "Skakel om.",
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
        "text": "2,4 liter = … cm³",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "5 m³ = … liter",
        "marks": 1
       }
      ]
     },
     {
      "num": "9",
      "text": "'n Reënwatertenk is 1,2 m lank, 80 cm breed en 1,5 m hoog.",
      "parts": [
       {
        "label": "a)",
        "text": "Wat is sy kapasiteit in liter?",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "Dit is driekwart vol. Hoeveel emmers van 12 liter kan jy uithaal?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Buiteoppervlakte en volume",
    "questions": [
     {
      "num": "10",
      "text": "Skryf oor en voltooi vir bokse wat 36 kubusse van 1 cm³ hou.",
      "parts": [
       {
        "label": "a)",
        "text": "36 by 1 by 1: buiteoppervlakte = …",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "9 by 2 by 2: buiteoppervlakte = …",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "4 by 3 by 3: buiteoppervlakte = …",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "Watter boks is die goedkoopste om te maak? Hoekom?",
        "marks": 2
       }
      ]
     },
     {
      "num": "11",
      "text": "'n Kubus het ribbes van 5 cm.",
      "parts": [
       {
        "label": "a)",
        "text": "Vind sy buiteoppervlakte en sy volume.",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "Vind albei vir 'n kubus met ribbes van 10 cm. Vergelyk.",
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
  "chapterName": "Hoofstuk 12 — Buiteoppervlakte en Volume",
  "topics": [
   {
    "name": "Buiteoppervlakte van 'n kubus",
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
    "name": "Buiteoppervlakte van prismas",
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
      "ans": "Een bodem van 60 by 30, twee vlakke van 60 by 40 en twee van 30 by 40",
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
    "name": "Volume met formules",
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
    "name": "Kubieke eenhede en kapasiteit",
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
      "ans": "1 440 liter",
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
    "name": "Buiteoppervlakte en volume",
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
      "note": "Dit het die kleinste buiteoppervlakte, so dit het die minste karton nodig."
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
