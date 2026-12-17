// Math Magician — Grade 7, Chapter 11 (Omtrek en Oppervlakte) — Afrikaans
// Generated from one bilingual source (scripts/math-gr7/gen_ch11.js); edit both languages there.
MathMagician.registerChapter(11, {
 "topics": [
  {
   "id": 1101,
   "chapter": 11,
   "name": "Omtrek met formules",
   "fullName": "Omtrek van vierkante, reghoeke en ander veelhoeke",
   "lesson": {
    "heading": "Omtrek van vierkante, reghoeke en ander veelhoeke",
    "sub": "Hoofstuk 11 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/kraal.webp\" srcset=\"/assets/stickers/kraal@2x.webp 2x\" alt=\"\"><p>'n Boer wil 'n heining om 'n reghoekige kamp van 85 m by 40 m span. Hoeveel draad het een string nodig? Jy kan vier sye optel, maar 'n <strong>formule</strong> is vinniger.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die formules</div><p>Die <strong>omtrek</strong> (P) is die afstand rondom 'n vorm.<svg viewBox=\"0 0 386.0 170.2\" style=\"width:100%;max-width:340px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,30.0 308.0,30.0 308.0,138.2 78.0,138.2\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M91.0 138.2 v-13 h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"193.0\" y=\"161.2\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">l = 85 m</text><text x=\"318.0\" y=\"90.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">b = 40 m</text></svg>Reghoek: P = 2 × (l + b)<br>P = 2 × (85 + 40) = 2 × 125 = <strong>250 m</strong><br>Vierkant met sy s: P = 4 × s<br>Reëlmatige veelhoek met n gelyke sye: P = n × s</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Vind 'n sy</div><p>Die omtrek van 'n vierkant is 32 cm.<br>Skryf: 4 × s = 32<br>Vra: 4 keer wat is 32? So s = 8 cm.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Reëlmatige agthoek</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 326.0 232.0\" style=\"width:100%;max-width:220px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"127.8,200.0 78.0,150.2 78.0,79.8 127.8,30.0 198.2,30.0 248.0,79.8 248.0,150.2 198.2,200.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"163.0\" y=\"223.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">17 cm</text></svg></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Al 8 sye is gelyk.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>P = 8 × 17 = 136 cm</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vind die breedte van 'n reghoek</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>P = 54 cm en l = 16 cm</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>2 × (16 + b) = 54, so 16 + b = 27</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>b = 27 − 16 = 11 cm</span></div></div><div class=\"g4-sim\" id=\"g7-s1101\"><h4>🎮 Reg rondom</h4><p class=\"how\">Gebruik die formule om die omtrek te vind. Werk dan terug om 'n sy te vind.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const t = rnd(0, 2), n = [5, 6, 8][rnd(0, 2)], l = rnd(12, 40) * 25, b = rnd(8, Math.floor(l / 25) - 1) * 25, s = rnd(3, 25) * 50, P = t === 0 ? 2 * (l + b) : t === 1 ? 4 * s : n * s, z = rnd(3, 30) * 50, m = t === 2 ? n : 4; return { k: t + '-' + n + l, t, n, l, b, s, z, m, w: [P, z] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"d2\":{\"__fn\":\"h => { const s = String(Math.floor(h / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), r = h % 100; return r ? s + ',' + (r % 10 ? String(r).padStart(2, '0') : r / 10) : s; }\"},\"shp\":{\"__fn\":\"(polys, labels, lines, right, w) => {\\r\\n  const A = polys.flatMap(p => p[0]), xs = A.map(p => p[0]), ys = A.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), W = Math.max(...xs) - x0, H = Math.max(...ys) - y0, s = Math.min(230 / W, 170 / H), X = x => 78 + (x - x0) * s, Y = y => 30 + (y - y0) * s, f = v => v.toFixed(1); let g = '';\\r\\n  polys.forEach(([P, c, o]) => { g += '<polygon points=\\\"' + P.map(p => f(X(p[0])) + ',' + f(Y(p[1]))).join(' ') + '\\\" fill=\\\"' + (c || '#f59e0b') + '\\\" fill-opacity=\\\"' + (o || '.35') + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"3\\\" stroke-linejoin=\\\"round\\\"/>'; });\\r\\n  (lines || []).forEach(l => { g += '<line x1=\\\"' + f(X(l[0])) + '\\\" y1=\\\"' + f(Y(l[1])) + '\\\" x2=\\\"' + f(X(l[2])) + '\\\" y2=\\\"' + f(Y(l[3])) + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\"' + (l[4] ? ' stroke-dasharray=\\\"6 5\\\"' : '') + '/>'; });\\r\\n  (right || []).forEach(r => { g += '<path d=\\\"M' + f(X(r[0]) + r[2] * 13) + ' ' + f(Y(r[1])) + ' v' + r[3] * 13 + ' h' + -r[2] * 13 + '\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\"/>'; });\\r\\n  (labels || []).forEach(([x, y, t, dx, dy]) => { g += '<text x=\\\"' + f(X(x) + (dx || 0)) + '\\\" y=\\\"' + f(Y(y) + 6 + (dy || 0)) + '\\\" font-size=\\\"18\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + (dx > 6 ? 'start' : dx < -6 ? 'end' : 'middle') + '\\\" fill=\\\"currentColor\\\">' + t + '</text>'; });\\r\\n  return '<svg viewBox=\\\"0 0 ' + f(156 + W * s) + ' ' + f(62 + H * s) + '\\\" style=\\\"width:100%;max-width:' + (w || 340) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\r\\n}\"},\"rec\":{\"__fn\":\"function (l, b, t1, t2, w, t3) { return (this && this.shp || exports.shp)([[[[0, 0], [l, 0], [l, b], [0, b]]]], [[l / 2, b, t1, 0, 17], [l, b / 2, t2, 10, 0], ...(t3 ? [[l / 2, b / 2, t3]] : [])], [], [[0, b, 1, -1]], w); }\"},\"reg\":{\"__fn\":\"function (n, t, w) { const P = []; for (let i = 0; i < n; i++) { const a = Math.PI / 2 + (i + 0.5) * 2 * Math.PI / n; P.push([Math.cos(a), Math.sin(a)]); } const y = Math.max(...P.map(p => p[1])); return (this && this.shp || exports.shp)([[P]], [[0, y, t, 0, 17]], [], [], w || 250); }\"},\"show\":{\"__fn\":\"(d, L) => { const s = L.d2(d.s) + ' cm'; return (d.t === 0 ? L.rec(d.l, d.b, L.d2(d.l) + ' cm', L.d2(d.b) + ' cm') : d.t === 1 ? L.rec(1, 1, s, s, 240) : L.reg(d.n, s)) + (d.t === 2 ? '<p>' + L.f(0) + '</p>' : '') + L.inp(0, L.f(1), 'cm') + '<p>' + L.f(d.t === 2 ? 2 : 3, L.d2(d.m * d.z), d.n) + '</p>' + L.inp(1, L.f(4), 'cm'); }\"},\"err\":{\"__fn\":\"(i, d, L) => i ? L.f(8, d.m, L.d2(d.m * d.z)) : d.t === 0 ? L.f(5, L.d2(d.l), L.d2(d.b)) : L.f(6, d.m, L.d2(d.s))\"},\"ok\":{\"__fn\":\"(d, L) => L.f(7, L.d2(d.w[0]))\"},\"ask\":\"Watter formule pas by hierdie vorm?\",\"t\":[\"Al die sye is gelyk.\",\"Omtrek\",\"'n Ander reëlmatige vorm met {1} sye het 'n omtrek van {0} cm.\",\"'n Ander vierkant het 'n omtrek van {0} cm.\",\"Lengte van een sy\",\"P = 2 × (l + b) = 2 × ({0} + {1})\",\"Al {0} sye is gelyk: {0} × {1}.\",\"Reg! Die omtrek is {0} cm.\",\"{0} keer wat is {1}? Deel.\"]}), document.getElementById('g7-s1101')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Omtrek is 'n lengte, so die eenheid is mm, cm, m of km. Nooit cm² nie.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Wat is die omtrek van 'n vierkant met sye van 9 cm, in cm?",
     "answer": "36",
     "topic": "Omtrek met formules"
    },
    {
     "type": "mc",
     "text": "Wat is die omtrek van 'n reghoek wat 24 cm lank en 18 cm breed is?",
     "options": [
      "84 cm",
      "432 cm",
      "42 cm",
      "66 cm"
     ],
     "answer": 0,
     "topic": "Omtrek met formules"
    },
    {
     "type": "input",
     "text": "Die omtrek van 'n reëlmatige seshoek is 45 cm. Hoe lank is een sy, in cm?",
     "answer": "7,5",
     "topic": "Omtrek met formules"
    },
    {
     "type": "input",
     "text": "Die omtrek van 'n reghoek is 70 m. Dit is 22 m lank. Hoe breed is dit, in m?",
     "answer": "13",
     "topic": "Omtrek met formules"
    },
    {
     "type": "mc",
     "text": "'n Driehoek het sye van 4,8 cm, 65 mm en 7 cm. Wat is sy omtrek?",
     "options": [
      "76,8 cm",
      "17,3 cm",
      "12,45 cm",
      "18,3 cm"
     ],
     "answer": 3,
     "topic": "Omtrek met formules"
    },
    {
     "type": "input",
     "text": "'n Reghoekige tuin is 12,5 m by 8 m. Dit kry 'n heining met 'n hek van 1,5 m wat geen draad nodig het nie. Hoeveel meter draad is vir 4 stringe nodig?",
     "answer": "158",
     "topic": "Omtrek met formules"
    },
    {
     "type": "mc",
     "text": "Die sye van 'n vierkant word verdubbel. Wat gebeur met die omtrek?",
     "options": [
      "Dit groei met 4 cm.",
      "Dit bly dieselfde.",
      "Dit verdubbel.",
      "Dit word 4 keer so lank."
     ],
     "answer": 2,
     "topic": "Omtrek met formules"
    },
    {
     "type": "mc",
     "text": "'n Reghoek is drie keer so lank as wat dit breed is. Sy omtrek is 64 cm. Hoe lank is dit?",
     "options": [
      "21 cm",
      "24 cm",
      "8 cm",
      "16 cm"
     ],
     "answer": 1,
     "topic": "Omtrek met formules"
    }
   ]
  },
  {
   "id": 1102,
   "chapter": 11,
   "name": "Oppervlakte van reghoeke",
   "fullName": "Oppervlakte van vierkante en reghoeke",
   "lesson": {
    "heading": "Oppervlakte van vierkante en reghoeke",
    "sub": "Hoofstuk 11 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/paint.webp\" srcset=\"/assets/stickers/paint@2x.webp 2x\" alt=\"\"><p>Jy wil 'n muur verf wat 6 m lank en 2,5 m hoog is. Een liter verf bedek 5 m². Hoeveel verf het jy nodig? Vind eers die <strong>oppervlakte</strong> van die muur.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die formules</div><p><svg viewBox=\"0 0 386.0 157.8\" style=\"width:100%;max-width:340px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,30.0 308.0,30.0 308.0,125.8 78.0,125.8\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M91.0 125.8 v-13 h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"193.0\" y=\"148.8\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">l = 6 m</text><text x=\"318.0\" y=\"83.9\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">b = 2,5 m</text></svg>Reghoek: A = l × b<br>A = 6 × 2,5 = <strong>15 m²</strong>, so jy het 3 liter verf nodig.<br>Vierkant met sy l: A = l × l = l²<br>'n Vierkant met sye van 7 cm: A = 7 × 7 = 49 cm²</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Vind 'n sy</div><p>Die oppervlakte is 200 cm² en die lengte is 50 cm.<br>Skryf: 50 × b = 200<br>Vra: 50 keer wat is 200? So b = 4 cm.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Van oppervlakte na omtrek</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Die oppervlakte van 'n vierkant is 225 cm². Wat is sy omtrek?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>l × l = 225, so l = 15 cm</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>P = 4 × 15 = 60 cm</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Selfde omtrek, ander oppervlakte</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n Reghoek van 9 m by 1 m: P = 20 m en A = 9 m²</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>'n Vierkant van 5 m by 5 m: P = 20 m en A = 25 m²</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Gelyke omtrekke beteken nie gelyke oppervlaktes nie.</span></div></div><div class=\"g4-sim\" id=\"g7-s1102\"><h4>🎮 Bedek dit</h4><p class=\"how\">Vind die oppervlakte en die omtrek. Vind dan 'n ontbrekende breedte.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const sq = rnd(0, 2) === 0, l = rnd(6, 16) * 50, b = sq ? l : rnd(4, l / 50 - 1) * 50, L = rnd(4, 15), B = rnd(2, 12); return { k: l + '-' + b, l, b, sq, L, B, w: [l * b / 100, 2 * (l + b), B * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"d2\":{\"__fn\":\"h => { const s = String(Math.floor(h / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), r = h % 100; return r ? s + ',' + (r % 10 ? String(r).padStart(2, '0') : r / 10) : s; }\"},\"shp\":{\"__fn\":\"(polys, labels, lines, right, w) => {\\r\\n  const A = polys.flatMap(p => p[0]), xs = A.map(p => p[0]), ys = A.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), W = Math.max(...xs) - x0, H = Math.max(...ys) - y0, s = Math.min(230 / W, 170 / H), X = x => 78 + (x - x0) * s, Y = y => 30 + (y - y0) * s, f = v => v.toFixed(1); let g = '';\\r\\n  polys.forEach(([P, c, o]) => { g += '<polygon points=\\\"' + P.map(p => f(X(p[0])) + ',' + f(Y(p[1]))).join(' ') + '\\\" fill=\\\"' + (c || '#f59e0b') + '\\\" fill-opacity=\\\"' + (o || '.35') + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"3\\\" stroke-linejoin=\\\"round\\\"/>'; });\\r\\n  (lines || []).forEach(l => { g += '<line x1=\\\"' + f(X(l[0])) + '\\\" y1=\\\"' + f(Y(l[1])) + '\\\" x2=\\\"' + f(X(l[2])) + '\\\" y2=\\\"' + f(Y(l[3])) + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\"' + (l[4] ? ' stroke-dasharray=\\\"6 5\\\"' : '') + '/>'; });\\r\\n  (right || []).forEach(r => { g += '<path d=\\\"M' + f(X(r[0]) + r[2] * 13) + ' ' + f(Y(r[1])) + ' v' + r[3] * 13 + ' h' + -r[2] * 13 + '\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\"/>'; });\\r\\n  (labels || []).forEach(([x, y, t, dx, dy]) => { g += '<text x=\\\"' + f(X(x) + (dx || 0)) + '\\\" y=\\\"' + f(Y(y) + 6 + (dy || 0)) + '\\\" font-size=\\\"18\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + (dx > 6 ? 'start' : dx < -6 ? 'end' : 'middle') + '\\\" fill=\\\"currentColor\\\">' + t + '</text>'; });\\r\\n  return '<svg viewBox=\\\"0 0 ' + f(156 + W * s) + ' ' + f(62 + H * s) + '\\\" style=\\\"width:100%;max-width:' + (w || 340) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\r\\n}\"},\"rec\":{\"__fn\":\"function (l, b, t1, t2, w, t3) { return (this && this.shp || exports.shp)([[[[0, 0], [l, 0], [l, b], [0, b]]]], [[l / 2, b, t1, 0, 17], [l, b / 2, t2, 10, 0], ...(t3 ? [[l / 2, b / 2, t3]] : [])], [], [[0, b, 1, -1]], w); }\"},\"show\":{\"__fn\":\"(d, L) => L.rec(d.l, d.b, L.d2(d.l) + ' cm', L.d2(d.b) + ' cm') + L.inp(0, L.f(0), 'cm²') + L.inp(1, L.f(1), 'cm') + '<p>' + L.f(2, d.L * d.B, d.L) + '</p>' + L.inp(2, L.f(3), 'cm')\"},\"err\":{\"__fn\":\"(i, d, L) => i === 2 ? L.f(6, d.L, d.L * d.B) : L.f(4 + i, L.d2(d.l), L.d2(d.b))\"},\"ok\":{\"__fn\":\"(d, L) => L.f(7, L.d2(d.w[0]), L.d2(d.w[1]))\"},\"ask\":\"Oppervlakte: hoeveel vierkante sentimeter bedek die vorm?\",\"t\":[\"Oppervlakte\",\"Omtrek\",\"'n Ander reghoek het 'n oppervlakte van {0} cm² en 'n lengte van {1} cm.\",\"Breedte\",\"A = l × b = {0} × {1}\",\"P = 2 × (l + b) = 2 × ({0} + {1})\",\"{0} keer wat is {1}?\",\"Reg! Oppervlakte {0} cm² en omtrek {1} cm.\"]}), document.getElementById('g7-s1102')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>7² is 7 × 7 = 49 en nie 7 × 2 nie. Albei sye moet in dieselfde eenheid wees voor jy vermenigvuldig.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Wat is die oppervlakte van 'n reghoek wat 15 cm lank en 8 cm breed is, in cm²?",
     "answer": "120",
     "topic": "Oppervlakte van reghoeke"
    },
    {
     "type": "mc",
     "text": "Watter formule gee die oppervlakte van 'n vierkant met sy l?",
     "options": [
      "A = l + l",
      "A = l²",
      "A = 4 × l",
      "A = 2 × l"
     ],
     "answer": 1,
     "topic": "Oppervlakte van reghoeke"
    },
    {
     "type": "input",
     "text": "Wat is die oppervlakte van 'n reghoek van 6,4 m by 5 m, in m²?",
     "answer": "32",
     "topic": "Oppervlakte van reghoeke"
    },
    {
     "type": "input",
     "text": "Die oppervlakte van 'n reghoek is 91 cm² en sy breedte is 7 cm. Hoe lank is dit, in cm?",
     "answer": "13",
     "topic": "Oppervlakte van reghoeke"
    },
    {
     "type": "mc",
     "text": "'n Strook is 2 m lank en 15 cm breed. Wat is sy oppervlakte?",
     "options": [
      "3 000 cm²",
      "300 cm²",
      "30 m²",
      "30 cm²"
     ],
     "answer": 0,
     "topic": "Oppervlakte van reghoeke"
    },
    {
     "type": "input",
     "text": "Die omtrek van 'n vierkant is 48 cm. Wat is sy oppervlakte, in cm²?",
     "answer": "144",
     "topic": "Oppervlakte van reghoeke"
    },
    {
     "type": "mc",
     "text": "Die lengte van die sy van 'n vierkant word verdubbel. Wat gebeur met die oppervlakte?",
     "options": [
      "Dit word 8 keer so groot.",
      "Dit verdubbel.",
      "Dit bly dieselfde.",
      "Dit word 4 keer so groot."
     ],
     "answer": 3,
     "topic": "Oppervlakte van reghoeke"
    },
    {
     "type": "input",
     "text": "Jy het 36 m heining vir 'n reghoekige groentetuin. Wat is die grootste oppervlakte wat jy kan maak, in m²?",
     "answer": "81",
     "topic": "Oppervlakte van reghoeke"
    }
   ]
  },
  {
   "id": 1103,
   "chapter": 11,
   "name": "Oppervlakte van driehoeke",
   "fullName": "Oppervlakte van 'n driehoek: die helfte van basis keer hoogte",
   "lesson": {
    "heading": "Oppervlakte van 'n driehoek: die helfte van basis keer hoogte",
    "sub": "Hoofstuk 11 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/sa-flag.webp\" srcset=\"/assets/stickers/sa-flag@2x.webp 2x\" alt=\"\"><p>Vou 'n reghoekige vel papier op sy hoeklyn en knip. Jy kry twee gelyke driehoeke. So 'n driehoek is die <strong>helfte</strong> van 'n reghoek. Werk dit vir elke driehoek?</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die helfte van basis × hoogte</div><p><svg viewBox=\"0 0 382.7 232.0\" style=\"width:100%;max-width:340px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,200.0 304.7,200.0 153.6,30.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><line x1=\"153.6\" y1=\"30.0\" x2=\"153.6\" y2=\"200.0\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-dasharray=\"6 5\"/><path d=\"M166.6 200.0 v-13 h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"191.3\" y=\"223.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">12 cm</text><text x=\"161.6\" y=\"125.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">9 cm</text></svg>A = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> × b × h<br>A = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> × 12 × 9 = 54 cm²<br><strong>b</strong> is die basis en <strong>h</strong> is die loodregte hoogte: dit maak 'n regte hoek met die basis.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Waar is die hoogte?</div><p>In 'n reghoekige driehoek is die hoogte een van die sye.<svg viewBox=\"0 0 386.0 226.3\" style=\"width:100%;max-width:260px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,194.3 308.0,194.3 78.0,30.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><line x1=\"78.0\" y1=\"30.0\" x2=\"78.0\" y2=\"194.3\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-dasharray=\"6 5\"/><path d=\"M91.0 194.3 v-13 h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"193.0\" y=\"217.3\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">7 cm</text><text x=\"68.0\" y=\"122.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">5 cm</text></svg>In 'n stomphoekige driehoek kan die hoogte buite die driehoek val.<svg viewBox=\"0 0 386.0 205.8\" style=\"width:100%;max-width:300px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,173.8 221.8,173.8 308.0,30.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><line x1=\"308.0\" y1=\"30.0\" x2=\"308.0\" y2=\"173.8\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-dasharray=\"6 5\"/><line x1=\"221.8\" y1=\"173.8\" x2=\"308.0\" y2=\"173.8\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-dasharray=\"6 5\"/><path d=\"M295.0 173.8 v-13 h13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"149.9\" y=\"196.8\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">5 cm</text><text x=\"316.0\" y=\"111.9\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">5 cm</text></svg>Elke driehoek het drie basisse, en elke basis het sy eie hoogte.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vind die hoogte</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>A = 30 cm² en b = 10 cm</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> × 10 × h = 30, so 5 × h = 30</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>h = 6 cm</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Watter sy gebruik jy?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n Reghoekige driehoek het sye van 6 cm, 8 cm en 10 cm.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Die sye van 6 cm en 8 cm maak die regte hoek.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>A = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> × 6 × 8 = 24 cm². Jy gebruik nie die 10 cm nie.</span></div></div><div class=\"g4-sim\" id=\"g7-s1103\"><h4>🎮 Skuif die punt</h4><p class=\"how\">Sleep C op die blou lyn, of gebruik die pyle. Hou die basis en die hoogte dop. Elke blokkie is 1 cm breed.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\r\n  const { q, rnd } = window.G4, st = q(root, 'st'), out = q(root, 'out'); let d, x, drag = false, last = '';\r\n  const u = 26, X = v => 30 + v * u, G = 12;\r\n  function draw() {\r\n    const H = d.h * u, y0 = 24, yb = y0 + H; let g = '';\r\n    for (let i = 0; i <= G; i++) g += '<line x1=\"' + X(i) + '\" y1=\"' + y0 + '\" x2=\"' + X(i) + '\" y2=\"' + yb + '\" stroke=\"currentColor\" stroke-opacity=\".18\"/>'; for (let j = 0; j <= d.h; j++) g += '<line x1=\"' + X(0) + '\" y1=\"' + (y0 + j * u) + '\" x2=\"' + X(G) + '\" y2=\"' + (y0 + j * u) + '\" stroke=\"currentColor\" stroke-opacity=\".18\"/>';\r\n    g += '<line x1=\"' + X(0) + '\" y1=\"' + y0 + '\" x2=\"' + X(G) + '\" y2=\"' + y0 + '\" stroke=\"#38bdf8\" stroke-width=\"2\" stroke-dasharray=\"7 5\"/><polygon points=\"' + X(d.a) + ',' + yb + ' ' + X(d.a + d.b) + ',' + yb + ' ' + X(x) + ',' + y0 + '\" fill=\"#f59e0b\" fill-opacity=\".45\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><line x1=\"' + X(x) + '\" y1=\"' + y0 + '\" x2=\"' + X(x) + '\" y2=\"' + yb + '\" stroke=\"#38bdf8\" stroke-width=\"3\" stroke-dasharray=\"6 4\"/>';\r\n    g += '<circle cx=\"' + X(x) + '\" cy=\"' + y0 + '\" r=\"11\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/>' + [['A', d.a, yb + 20], ['B', d.a + d.b, yb + 20], ['C', x, 9]].map(t => '<text x=\"' + X(t[1]) + '\" y=\"' + t[2] + '\" font-size=\"17\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">' + t[0] + '</text>').join('');\r\n    const s = q(root, 'svg'); s.setAttribute('viewBox', '0 -8 ' + (X(G) + 30) + ' ' + (yb + 34)); s.innerHTML = g;\r\n  }\r\n  function fresh() {\r\n    do { d = { b: rnd(3, 8), h: rnd(3, 6), side: rnd(0, 1) }; d.a = rnd(1, 11 - d.b); } while (d.b + '-' + d.h === last); last = d.b + '-' + d.h; do x = rnd(0, G); while (x === d.a || x === d.a + d.b);\r\n    st.innerHTML = '<p>' + L.f(0, d.side ? 'B' : 'A') + '</p><svg data-k=\"svg\" style=\"width:100%;max-width:460px;display:block;touch-action:none;cursor:ew-resize\" role=\"img\" aria-label=\"' + L.f(1) + '\"></svg><div class=\"g4-row\"><button class=\"g4-btn\" data-m=\"-1\" aria-label=\"' + L.f(2) + '\">◀</button><button class=\"g4-btn\" data-m=\"1\" aria-label=\"' + L.f(3) + '\">▶</button></div>' + L.inp(0, L.f(4), 'cm') + L.inp(1, L.f(5), 'cm') + L.inp(2, L.f(6), 'cm²');\r\n    draw(); out.className = 'g4-out'; out.innerHTML = L.f(7);\r\n    const s = q(root, 'svg'), mv = e => { const r = s.getBoundingClientRect(), v = Math.max(0, Math.min(G, Math.round(((e.clientX - r.left) / r.width * (X(G) + 30) - 30) / u))); if (v !== x) { x = v; draw(); } };\r\n    s.addEventListener('pointerdown', e => { drag = true; try { s.setPointerCapture(e.pointerId); } catch (_) {} mv(e); }); s.addEventListener('pointermove', e => { if (drag) mv(e); }); ['pointerup', 'pointercancel'].forEach(n => s.addEventListener(n, () => { drag = false; }));\r\n  }\r\n  function check() {\r\n    const w = [d.b, d.h, d.b * d.h / 2]; let bad = -1; st.querySelectorAll('[data-i]').forEach((e, i) => { const ok = e.value.trim() !== '' && +e.value.replace(',', '.') === w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && bad < 0) bad = i; });\r\n    const t = x === (d.side ? d.a + d.b : d.a), say = (g, m) => { out.className = 'g4-out ' + (g ? 'good' : 'bad'); out.innerHTML = m; };\r\n    if (bad >= 0) say(0, bad === 2 ? L.f(10, d.b, d.h) : L.f(8 + bad)); else if (!t) say(0, L.f(11, d.side ? 'B' : 'A')); else say(1, L.f(12, d.b, d.h, String(w[2]).replace('.', ',')));\r\n  }\r\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.m) { x = Math.max(0, Math.min(G, x + +t.dataset.m)); draw(); } else if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\r\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); }); fresh();\r\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"t\":[\"Maak 'n regte hoek by {0}. Vul dan die basis, die hoogte en die oppervlakte in.\",\"Driehoek ABC op 'n rooster\",\"Skuif C na links\",\"Skuif C na regs\",\"Basis AB\",\"Hoogte\",\"Oppervlakte\",\"C kan ook verby A of B skuif.\",\"Tel die blokkies van A na B.\",\"Tel die blokkies op die blou stippellyn, van die basis op na C.\",\"Halveer basis × hoogte: {0} × {1} ÷ 2.\",\"Die getalle is reg. Skuif C nou tot reguit bo {0}.\",\"Reg! 1/2 × {0} × {1} = {2} cm². Skuif C weer: basis en hoogte bly dieselfde, so die oppervlakte bly dieselfde.\"]}), document.getElementById('g7-s1103')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Soek die klein vierkantjie. Die basis en die hoogte moet teen 90° ontmoet. 'n Skuins sy is nie die hoogte nie.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Wat is die oppervlakte van hierdie driehoek, in cm²?<svg viewBox=\"0 0 386.0 200.0\" style=\"width:100%;max-width:280px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,168.0 308.0,168.0 147.0,30.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><line x1=\"147.0\" y1=\"30.0\" x2=\"147.0\" y2=\"168.0\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-dasharray=\"6 5\"/><path d=\"M160.0 168.0 v-13 h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"193.0\" y=\"191.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">10 cm</text><text x=\"155.0\" y=\"109.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">6 cm</text></svg>",
     "answer": "30",
     "topic": "Oppervlakte van driehoeke"
    },
    {
     "type": "mc",
     "text": "Wat is die oppervlakte van hierdie driehoek?<svg viewBox=\"0 0 386.0 164.2\" style=\"width:100%;max-width:280px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,132.2 308.0,132.2 78.0,30.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><line x1=\"78.0\" y1=\"30.0\" x2=\"78.0\" y2=\"132.2\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-dasharray=\"6 5\"/><path d=\"M91.0 132.2 v-13 h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"193.0\" y=\"155.2\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">9 cm</text><text x=\"68.0\" y=\"91.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">4 cm</text></svg>",
     "options": [
      "26 cm²",
      "36 cm²",
      "18 cm²",
      "13 cm²"
     ],
     "answer": 2,
     "topic": "Oppervlakte van driehoeke"
    },
    {
     "type": "input",
     "text": "'n Driehoek het 'n basis van 7 m en 'n hoogte van 5 m. Wat is sy oppervlakte, in m²?",
     "answer": "17,5",
     "topic": "Oppervlakte van driehoeke"
    },
    {
     "type": "input",
     "text": "Wat is die oppervlakte van hierdie driehoek, in cm²?<svg viewBox=\"0 0 347.3 232.0\" style=\"width:100%;max-width:290px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,200.0 205.5,200.0 269.3,30.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><line x1=\"269.3\" y1=\"30.0\" x2=\"269.3\" y2=\"200.0\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-dasharray=\"6 5\"/><line x1=\"205.5\" y1=\"200.0\" x2=\"269.3\" y2=\"200.0\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-dasharray=\"6 5\"/><path d=\"M256.3 200.0 v-13 h13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"141.8\" y=\"223.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">6 cm</text><text x=\"277.3\" y=\"125.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">8 cm</text></svg>",
     "answer": "24",
     "topic": "Oppervlakte van driehoeke"
    },
    {
     "type": "mc",
     "text": "Die oppervlakte van 'n driehoek is 36 cm² en sy basis is 12 cm. Wat is sy hoogte?",
     "options": [
      "24 cm",
      "12 cm",
      "6 cm",
      "3 cm"
     ],
     "answer": 2,
     "topic": "Oppervlakte van driehoeke"
    },
    {
     "type": "input",
     "text": "'n Driehoek en 'n reghoek het dieselfde basis en dieselfde hoogte. Die oppervlakte van die reghoek is 58 cm². Wat is die oppervlakte van die driehoek, in cm²?",
     "answer": "29",
     "topic": "Oppervlakte van driehoeke"
    },
    {
     "type": "mc",
     "text": "'n Driehoek het sye van 13 cm, 14 cm en 15 cm. Die hoogte op die 14 cm-sy is 12 cm. Wat is sy oppervlakte?",
     "options": [
      "168 cm²",
      "84 cm²",
      "78 cm²",
      "90 cm²"
     ],
     "answer": 1,
     "topic": "Oppervlakte van driehoeke"
    },
    {
     "type": "input",
     "text": "'n Driehoek se oppervlakte is 84 cm². Wat is die hoogte op die 15 cm-sy, in cm?",
     "answer": "11,2",
     "topic": "Oppervlakte van driehoeke"
    }
   ]
  },
  {
   "id": 1104,
   "chapter": 11,
   "name": "Saamgestelde vorms",
   "fullName": "Oppervlakte en omtrek van saamgestelde vorms",
   "lesson": {
    "heading": "Oppervlakte en omtrek van saamgestelde vorms",
    "sub": "Hoofstuk 11 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/hen-house.webp\" srcset=\"/assets/stickers/hen-house@2x.webp 2x\" alt=\"\"><p>Die meeste vloere, tuine en mure is nie eenvoudige reghoeke nie. Die voorkant van 'n huis is 'n reghoek met 'n driehoek bo-op. <strong>Sny</strong> die vorm in dele wat jy ken, of <strong>trek</strong> 'n deel <strong>af</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Tel die dele op</div><p><svg viewBox=\"0 0 386.0 223.0\" style=\"width:100%;max-width:340px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,99.0 308.0,99.0 308.0,191.0 78.0,191.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polygon points=\"78.0,30.0 216.0,30.0 216.0,99.0 78.0,99.0\" fill=\"#38bdf8\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"193.0\" y=\"214.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">10 m</text><text x=\"318.0\" y=\"151.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">4 m</text><text x=\"147.0\" y=\"21.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">6 m</text><text x=\"68.0\" y=\"116.5\" font-size=\"18\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">7 m</text><text x=\"193.0\" y=\"151.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">A</text><text x=\"147.0\" y=\"70.5\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">B</text></svg>Die hele linkerkant is 7 m, so B is 7 − 4 = 3 m hoog.<br>A: 10 × 4 = 40 m²<br>B: 6 × 3 = 18 m²<br>Totaal: 40 + 18 = <strong>58 m²</strong></p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Trek 'n deel af</div><p><svg viewBox=\"0 0 386.0 215.3\" style=\"width:100%;max-width:340px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,30.0 308.0,30.0 308.0,183.3 78.0,183.3\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polygon points=\"97.2,49.2 193.0,49.2 193.0,125.8 97.2,125.8\" fill=\"#38bdf8\" fill-opacity=\".6\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"193.0\" y=\"206.3\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">12 m</text><text x=\"318.0\" y=\"112.7\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">8 m</text><text x=\"145.1\" y=\"69.2\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">5 m</text><text x=\"201.0\" y=\"93.5\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">4 m</text><text x=\"87.6\" y=\"177.8\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">A</text><text x=\"125.9\" y=\"107.3\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">B</text></svg>A is 'n muur en B is 'n venster. Hoeveel moet jy verf?<br>Muur: 12 × 8 = 96 m²<br>Venster: 5 × 4 = 20 m²<br>Verf: 96 − 20 = <strong>76 m²</strong></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Omtrek van die L-vorm</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Gaan net om die buitekant. Die lyn tussen A en B tel nie.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Ontbrekende sye: 10 − 6 = 4 m en 7 − 4 = 3 m</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>P = 10 + 4 + 4 + 3 + 6 + 7 = 34 m</span></div></div><div class=\"g4-sim\" id=\"g7-s1104\"><h4>🎮 Sny of trek af</h4><p class=\"how\">Vind die oppervlakte van A en van B. Vind dan die oppervlakte van die oranje en blou vorm saam, of van die oranje deel as B 'n gat is.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const t = rnd(0, 2), W = rnd(7, 14); let a, b, c, A, B; if (t === 0) { a = rnd(3, W - 3); b = rnd(2, 5); c = rnd(2, 5); A = W * b; B = a * c; } else if (t === 1) { b = rnd(4, 7); c = rnd(2, 5); a = W; A = W * b; B = W * c / 2; } else { b = rnd(6, 9); a = rnd(2, W - 3); c = rnd(2, b - 3); A = W * b; B = a * c; } return { k: t + '-' + W, t, W, a, b, c, w: [A * 100, B * 100, (t === 2 ? A - B : A + B) * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"d2\":{\"__fn\":\"h => { const s = String(Math.floor(h / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), r = h % 100; return r ? s + ',' + (r % 10 ? String(r).padStart(2, '0') : r / 10) : s; }\"},\"shp\":{\"__fn\":\"(polys, labels, lines, right, w) => {\\r\\n  const A = polys.flatMap(p => p[0]), xs = A.map(p => p[0]), ys = A.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), W = Math.max(...xs) - x0, H = Math.max(...ys) - y0, s = Math.min(230 / W, 170 / H), X = x => 78 + (x - x0) * s, Y = y => 30 + (y - y0) * s, f = v => v.toFixed(1); let g = '';\\r\\n  polys.forEach(([P, c, o]) => { g += '<polygon points=\\\"' + P.map(p => f(X(p[0])) + ',' + f(Y(p[1]))).join(' ') + '\\\" fill=\\\"' + (c || '#f59e0b') + '\\\" fill-opacity=\\\"' + (o || '.35') + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"3\\\" stroke-linejoin=\\\"round\\\"/>'; });\\r\\n  (lines || []).forEach(l => { g += '<line x1=\\\"' + f(X(l[0])) + '\\\" y1=\\\"' + f(Y(l[1])) + '\\\" x2=\\\"' + f(X(l[2])) + '\\\" y2=\\\"' + f(Y(l[3])) + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\"' + (l[4] ? ' stroke-dasharray=\\\"6 5\\\"' : '') + '/>'; });\\r\\n  (right || []).forEach(r => { g += '<path d=\\\"M' + f(X(r[0]) + r[2] * 13) + ' ' + f(Y(r[1])) + ' v' + r[3] * 13 + ' h' + -r[2] * 13 + '\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\"/>'; });\\r\\n  (labels || []).forEach(([x, y, t, dx, dy]) => { g += '<text x=\\\"' + f(X(x) + (dx || 0)) + '\\\" y=\\\"' + f(Y(y) + 6 + (dy || 0)) + '\\\" font-size=\\\"18\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + (dx > 6 ? 'start' : dx < -6 ? 'end' : 'middle') + '\\\" fill=\\\"currentColor\\\">' + t + '</text>'; });\\r\\n  return '<svg viewBox=\\\"0 0 ' + f(156 + W * s) + ' ' + f(62 + H * s) + '\\\" style=\\\"width:100%;max-width:' + (w || 340) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\r\\n}\"},\"fig\":{\"__fn\":\"(d, L) => { const { t, W, a, b, c } = d, m = v => v + ' m', O = '#f59e0b', U = '#38bdf8'; return t === 0 ? L.shp([[[[0, c], [W, c], [W, c + b], [0, c + b]], O], [[[0, 0], [a, 0], [a, c], [0, c]], U]], [[W / 2, c + b, m(W), 0, 17], [W, c + b / 2, m(b), 10, 0], [a / 2, 0, m(a), 0, -15], [0, (b + c) / 2, m(b + c), -10, 0], [W / 2, c + b / 2, 'A'], [a / 2, c / 2, 'B']]) : t === 1 ? L.shp([[[[0, c], [W, c], [W, c + b], [0, c + b]], O], [[[0, c], [W, c], [W * 0.4, 0]], U]], [[W / 2, c + b, m(W), 0, 17], [W, c + b / 2, m(b), 10, 0], [W * 0.4, c * 0.6, m(c), 8, 2], [W / 2, c + b / 2, 'A'], [W * 0.24, c * 0.74, 'B']], [[W * 0.4, 0, W * 0.4, c, 1]], [[W * 0.4, c, 1, -1]]) : L.shp([[[[0, 0], [W, 0], [W, b], [0, b]], O], [[[1, 1], [1 + a, 1], [1 + a, 1 + c], [1, 1 + c]], U, '.6']], [[W / 2, b, m(W), 0, 17], [W, b / 2, m(b), 10, 0], [1 + a / 2, 1, m(a), 0, 14], [1 + a, 1 + c / 2, m(c), 8, 0], [0.5, b - 0.6, 'A'], [1 + a * 0.3, 1 + c * 0.68, 'B']]); }\"},\"show\":{\"__fn\":\"(d, L) => '<p>' + L.f(d.t) + '</p>' + L.fig(d, L) + L.inp(0, L.f(d.t === 2 ? 3 : 4), 'm²') + L.inp(1, L.f(5), 'm²') + L.inp(2, L.f(d.t === 2 ? 6 : 7), 'm²')\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(8, d.W, d.b) : i === 1 ? L.f(d.t === 0 ? 9 : d.t === 1 ? 10 : 8, d.t === 1 ? d.W : d.a, d.c, d.b + d.c, d.b) : L.f(d.t === 2 ? 12 : 11, L.d2(d.w[0]), L.d2(d.w[1]))\"},\"ok\":{\"__fn\":\"(d, L) => L.f(13, L.d2(d.w[0]), d.t === 2 ? '−' : '+', L.d2(d.w[1]), L.d2(d.w[2]))\"},\"ask\":\"Watter lengtes hoort by A, en watter by B?\",\"t\":[\"'n L-vormige vloer\",\"Die voorkant van 'n huis\",\"'n Muur met 'n venster B\",\"Hele muur met die venster\",\"Oppervlakte van A\",\"Oppervlakte van B\",\"Muur sonder die venster\",\"Totale oppervlakte\",\"'n Reghoek: lengte × breedte = {0} × {1}.\",\"B is {2} − {3} = {1} m hoog, so {0} × {1}.\",\"B is 'n driehoek: die helfte van {0} × {1}.\",\"Tel die twee dele op: {0} + {1}.\",\"Trek die venster af: {0} − {1}.\",\"Reg! {0} {1} {2} = {3} m²\"]}), document.getElementById('g7-s1104')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Teken die snylyn en skryf al die ontbrekende lengtes op die skets voor jy bereken.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "'n Vorm bestaan uit 'n reghoek van 8 cm by 5 cm en 'n vierkant met sye van 3 cm. Wat is sy oppervlakte, in cm²?",
     "answer": "49",
     "topic": "Saamgestelde vorms"
    },
    {
     "type": "mc",
     "text": "'n Vierkantige gat met sye van 2 m word uit 'n reghoek van 9 m by 6 m gesny. Watter oppervlakte bly oor?",
     "options": [
      "50 m²",
      "26 m²",
      "58 m²",
      "52 m²"
     ],
     "answer": 0,
     "topic": "Saamgestelde vorms"
    },
    {
     "type": "input",
     "text": "Wat is die oppervlakte van die L-vorm, in cm²?<svg viewBox=\"0 0 347.3 232.0\" style=\"width:100%;max-width:300px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,136.3 269.3,136.3 269.3,200.0 78.0,200.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polygon points=\"78.0,30.0 163.0,30.0 163.0,136.3 78.0,136.3\" fill=\"#38bdf8\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"173.6\" y=\"223.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">9 cm</text><text x=\"279.3\" y=\"174.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">3 cm</text><text x=\"120.5\" y=\"21.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">4 cm</text><text x=\"68.0\" y=\"121.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">8 cm</text><text x=\"173.6\" y=\"174.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">A</text><text x=\"120.5\" y=\"89.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">B</text></svg>",
     "answer": "47",
     "topic": "Saamgestelde vorms"
    },
    {
     "type": "mc",
     "text": "Wat is die omtrek van hierdie L-vorm?<svg viewBox=\"0 0 347.3 232.0\" style=\"width:100%;max-width:300px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,136.3 269.3,136.3 269.3,200.0 78.0,200.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polygon points=\"78.0,30.0 163.0,30.0 163.0,136.3 78.0,136.3\" fill=\"#38bdf8\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"173.6\" y=\"223.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">9 cm</text><text x=\"279.3\" y=\"174.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">3 cm</text><text x=\"120.5\" y=\"21.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">4 cm</text><text x=\"68.0\" y=\"121.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">8 cm</text><text x=\"173.6\" y=\"174.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">A</text><text x=\"120.5\" y=\"89.1\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">B</text></svg>",
     "options": [
      "47 cm",
      "29 cm",
      "24 cm",
      "34 cm"
     ],
     "answer": 3,
     "topic": "Saamgestelde vorms"
    },
    {
     "type": "input",
     "text": "Die voorkant van 'n skuur is 'n reghoek van 4 m breed en 3 m hoog met 'n driehoek van 1,5 m hoog bo-op. Wat is sy oppervlakte, in m²?",
     "answer": "15",
     "topic": "Saamgestelde vorms"
    },
    {
     "type": "mc",
     "text": "ABCD is 'n reghoek van 18 cm by 8 cm. 'n Driehoek daarin het die 18 cm-sy as basis en sy punt op die teenoorstaande sy. Watter oppervlakte van die reghoek is <strong>buite</strong> die driehoek?",
     "options": [
      "144 cm²",
      "36 cm²",
      "118 cm²",
      "72 cm²"
     ],
     "answer": 3,
     "topic": "Saamgestelde vorms"
    },
    {
     "type": "input",
     "text": "'n Swembad van 10 m by 4 m het 'n paadjie van 1 m breed reg rondom. Wat is die oppervlakte van die paadjie, in m²?",
     "answer": "32",
     "topic": "Saamgestelde vorms"
    },
    {
     "type": "mc",
     "text": "Twee vierkante met sye van 6 cm oorvleuel. Die oorvleueling is 'n vierkant met sye van 2 cm. Watter oppervlakte bedek hulle saam?",
     "options": [
      "76 cm²",
      "64 cm²",
      "68 cm²",
      "72 cm²"
     ],
     "answer": 2,
     "topic": "Saamgestelde vorms"
    }
   ]
  },
  {
   "id": 1105,
   "chapter": 11,
   "name": "Vierkante eenhede en probleme",
   "fullName": "Skakel vierkante eenhede om en los probleme op",
   "lesson": {
    "heading": "Skakel vierkante eenhede om en los probleme op",
    "sub": "Hoofstuk 11 · Onderwerp 5",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/clay.webp\" srcset=\"/assets/stickers/clay@2x.webp 2x\" alt=\"\"><p>1 m is 100 cm. Is 1 m² dan ook 100 cm²? Dink aan 'n vierkant van 1 m by 1 m, bedek met klein vierkantjies van 1 cm by 1 cm. Daar is 100 rye van 100!</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Kwadreer die faktor</div><p><svg viewBox=\"0 0 326.0 232.0\" style=\"width:100%;max-width:250px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,30.0 248.0,30.0 248.0,200.0 78.0,200.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M91.0 200.0 v-13 h-13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"163.0\" y=\"223.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">1 cm = 10 mm</text><text x=\"258.0\" y=\"121.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">10 mm</text></svg>1 cm² = 10 mm × 10 mm = <strong>100 mm²</strong><br>1 m² = 100 cm × 100 cm = <strong>10 000 cm²</strong><br>Na 'n kleiner eenheid: vermenigvuldig. Na 'n groter eenheid: deel.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Skakel om</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>3,5 cm² na mm²: 3,5 × 100 = 350 mm²</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>2,4 m² na cm²: 2,4 × 10 000 = 24 000 cm²</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>65 000 cm² na m²: 65 000 ÷ 10 000 = 6,5 m²</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Hoeveel teëls?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n Vloer is 18,4 m². Die vierkantige teëls het sye van 20 cm.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Vloer: 18,4 × 10 000 = 184 000 cm²</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Een teël: 20 × 20 = 400 cm²</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>184 000 ÷ 400 = 460 teëls</span></div></div><div class=\"g4-sim\" id=\"g7-s1105\"><h4>🎮 Teël die vloer</h4><p class=\"how\">Hoeveel vierkantige teëls bedek die vloer? Werk stap vir stap. Jy mag 'n sakrekenaar gebruik.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const t = [10, 20, 25, 50][rnd(0, 3)], u = t === 20 ? 100 : 50, l = rnd(200 / u, 600 / u) * u, b = rnd(200 / u, 450 / u | 0) * u; return { k: t + '-' + l, t, l, b, w: [l * b / 100, l * b * 100, t * t * 100, l * b / t / t * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"d2\":{\"__fn\":\"h => { const s = String(Math.floor(h / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), r = h % 100; return r ? s + ',' + (r % 10 ? String(r).padStart(2, '0') : r / 10) : s; }\"},\"shp\":{\"__fn\":\"(polys, labels, lines, right, w) => {\\r\\n  const A = polys.flatMap(p => p[0]), xs = A.map(p => p[0]), ys = A.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), W = Math.max(...xs) - x0, H = Math.max(...ys) - y0, s = Math.min(230 / W, 170 / H), X = x => 78 + (x - x0) * s, Y = y => 30 + (y - y0) * s, f = v => v.toFixed(1); let g = '';\\r\\n  polys.forEach(([P, c, o]) => { g += '<polygon points=\\\"' + P.map(p => f(X(p[0])) + ',' + f(Y(p[1]))).join(' ') + '\\\" fill=\\\"' + (c || '#f59e0b') + '\\\" fill-opacity=\\\"' + (o || '.35') + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"3\\\" stroke-linejoin=\\\"round\\\"/>'; });\\r\\n  (lines || []).forEach(l => { g += '<line x1=\\\"' + f(X(l[0])) + '\\\" y1=\\\"' + f(Y(l[1])) + '\\\" x2=\\\"' + f(X(l[2])) + '\\\" y2=\\\"' + f(Y(l[3])) + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\"' + (l[4] ? ' stroke-dasharray=\\\"6 5\\\"' : '') + '/>'; });\\r\\n  (right || []).forEach(r => { g += '<path d=\\\"M' + f(X(r[0]) + r[2] * 13) + ' ' + f(Y(r[1])) + ' v' + r[3] * 13 + ' h' + -r[2] * 13 + '\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\"/>'; });\\r\\n  (labels || []).forEach(([x, y, t, dx, dy]) => { g += '<text x=\\\"' + f(X(x) + (dx || 0)) + '\\\" y=\\\"' + f(Y(y) + 6 + (dy || 0)) + '\\\" font-size=\\\"18\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + (dx > 6 ? 'start' : dx < -6 ? 'end' : 'middle') + '\\\" fill=\\\"currentColor\\\">' + t + '</text>'; });\\r\\n  return '<svg viewBox=\\\"0 0 ' + f(156 + W * s) + ' ' + f(62 + H * s) + '\\\" style=\\\"width:100%;max-width:' + (w || 340) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\r\\n}\"},\"rec\":{\"__fn\":\"function (l, b, t1, t2, w, t3) { return (this && this.shp || exports.shp)([[[[0, 0], [l, 0], [l, b], [0, b]]]], [[l / 2, b, t1, 0, 17], [l, b / 2, t2, 10, 0], ...(t3 ? [[l / 2, b / 2, t3]] : [])], [], [[0, b, 1, -1]], w); }\"},\"show\":{\"__fn\":\"(d, L) => L.rec(d.l, d.b, L.d2(d.l) + ' m', L.d2(d.b) + ' m') + '<p>' + L.f(0, d.t) + '</p>' + L.inp(0, L.f(1), 'm²') + L.inp(1, L.f(2), 'cm²', 110) + L.inp(2, L.f(3), 'cm²') + L.inp(3, L.f(4))\"},\"err\":{\"__fn\":\"(i, d, L) => [L.f(5, L.d2(d.l), L.d2(d.b)), L.f(6, L.d2(d.w[0])), L.f(7, d.t), L.f(8, L.d2(d.w[1]), L.d2(d.w[2]))][i]\"},\"ok\":{\"__fn\":\"(d, L) => L.f(9, L.d2(d.w[3]))\"},\"ask\":\"Begin met die oppervlakte van die vloer in vierkante meter.\",\"t\":[\"Een teël: {0} cm by {0} cm\",\"Oppervlakte van die vloer\",\"Oppervlakte van die vloer\",\"Oppervlakte van een teël\",\"Getal teëls\",\"lengte × breedte = {0} × {1}\",\"1 m² = 10 000 cm², so {0} × 10 000.\",\"{0} × {0}\",\"Hoeveel teëls pas in? {0} ÷ {1}\",\"Reg! Jy het {0} teëls nodig.\"]}), document.getElementById('g7-s1105')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Jy kan ook eers die lengtes verander. 0,5 m by 0,3 m is 50 cm by 30 cm, so die oppervlakte is 1 500 cm².</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Hoeveel mm² is in 1 cm²?",
     "options": [
      "10",
      "100",
      "1 000",
      "20"
     ],
     "answer": 1,
     "topic": "Vierkante eenhede en probleme"
    },
    {
     "type": "input",
     "text": "Verander 7 m² na cm².",
     "answer": "70 000",
     "altAnswers": [
      "70 000 cm²"
     ],
     "topic": "Vierkante eenhede en probleme"
    },
    {
     "type": "input",
     "text": "Verander 450 mm² na cm².",
     "answer": "4,5",
     "altAnswers": [
      "4,5 cm²",
      "4.5 cm²"
     ],
     "topic": "Vierkante eenhede en probleme"
    },
    {
     "type": "mc",
     "text": "Verander 0,25 m² na cm².",
     "options": [
      "2 500",
      "25",
      "250",
      "25 000"
     ],
     "answer": 0,
     "topic": "Vierkante eenhede en probleme"
    },
    {
     "type": "input",
     "text": "'n Plakkaat is 1,2 m by 80 cm. Wat is sy oppervlakte in m²?",
     "answer": "0,96",
     "altAnswers": [
      "0,96 m²",
      "0.96 m²"
     ],
     "topic": "Vierkante eenhede en probleme"
    },
    {
     "type": "mc",
     "text": "Watter oppervlakte is die grootste?",
     "options": [
      "0,05 m²",
      "480 cm²",
      "5 600 mm²",
      "50 cm²"
     ],
     "answer": 0,
     "topic": "Vierkante eenhede en probleme"
    },
    {
     "type": "input",
     "text": "Hoeveel vierkantige teëls met sye van 25 cm bedek 'n badkamervloer van 3 m by 2 m?",
     "answer": "96",
     "topic": "Vierkante eenhede en probleme"
    },
    {
     "type": "mc",
     "text": "'n Foto van 10 cm by 15 cm word vergroot sodat elke sy 3 keer so lank is. Hoeveel keer groter is sy oppervlakte?",
     "options": [
      "45",
      "3",
      "6",
      "9"
     ],
     "answer": 3,
     "topic": "Vierkante eenhede en probleme"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 11,
  "chapterName": "Omtrek en Oppervlakte",
  "topics": [
   {
    "name": "Omtrek met formules",
    "questions": [
     {
      "num": "1",
      "text": "Vind die omtrek. Skryf eers die formule.",
      "parts": [
       {
        "label": "a)",
        "text": "'n reghoek van 7,2 cm by 4,5 cm",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "'n vierkant met sye van <span style=\"white-space:nowrap;font-weight:800\">3<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>4</span></span></span> m",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "'n reëlmatige vyfhoek met sye van 64 mm",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "'n Sokkerveld is 100 m by 64 m.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoe ver hardloop jy in een rondte om die veld?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Die afrigter wil hê jy moet ten minste 2 km hardloop. Hoeveel vol rondtes is dit?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Oppervlakte van reghoeke",
    "questions": [
     {
      "num": "3",
      "text": "Voltooi.",
      "parts": [
       {
        "label": "a)",
        "text": "reghoek: l = 14 cm, b = 6,5 cm, A = …",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "vierkant: A = 64 m², l = …",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "reghoek: A = 4,2 m², l = 3 m, b = …",
        "marks": 2
       }
      ]
     },
     {
      "num": "4",
      "text": "'n Klaskamervloer is 9 m by 7 m. Mat kos R110 per vierkante meter.",
      "parts": [
       {
        "label": "a)",
        "text": "Wat is die oppervlakte van die vloer?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Wat kos die mat?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "'n Houtstrook loop om die vloer, maar nie oor die deur van 1 m nie. Hoe lank is dit?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Oppervlakte van driehoeke",
    "questions": [
     {
      "num": "5",
      "text": "Vind die oppervlakte van elke driehoek.",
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
      "text": "Teken drie verskillende driehoeke op blokkiespapier. Elkeen se oppervlakte moet 12 blokkies wees.",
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
      "text": "'n Driehoekige seil het 'n basis van 3,5 m en 'n hoogte van 6 m. Seildoek kos R240 per m².",
      "parts": [
       {
        "label": "a)",
        "text": "Wat is die oppervlakte van die seil?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Wat kos die doek?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Saamgestelde vorms",
    "questions": [
     {
      "num": "8",
      "text": "Vind die oppervlakte en die omtrek van hierdie vorm.<svg viewBox=\"0 0 382.7 232.0\" style=\"width:100%;max-width:320px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><polygon points=\"78.0,105.6 304.7,105.6 304.7,200.0 78.0,200.0\" fill=\"#f59e0b\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polygon points=\"78.0,30.0 210.2,30.0 210.2,105.6 78.0,105.6\" fill=\"#38bdf8\" fill-opacity=\".35\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"191.3\" y=\"223.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">12 cm</text><text x=\"314.7\" y=\"158.8\" font-size=\"18\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">5 cm</text><text x=\"144.1\" y=\"21.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">7 cm</text><text x=\"68.0\" y=\"121.0\" font-size=\"18\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">9 cm</text><text x=\"191.3\" y=\"158.8\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">A</text><text x=\"144.1\" y=\"73.8\" font-size=\"18\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">B</text></svg>",
      "parts": [
       {
        "label": "a)",
        "text": "oppervlakte",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "omtrek",
        "marks": 3
       }
      ]
     },
     {
      "num": "9",
      "text": "'n Grasperk is 20 m by 15 m. Daarin is 'n reghoekige blombedding van 6 m by 2,5 m en 'n driehoekige dammetjie met 'n basis van 4 m en 'n hoogte van 3 m.",
      "parts": [
       {
        "label": "a)",
        "text": "Wat is die oppervlakte van die blombedding en die dammetjie saam?",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "Watter oppervlakte is gras?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "Een sak kunsmis is genoeg vir 50 m². Hoeveel sakke moet jy koop?",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Vierkante eenhede en probleme",
    "questions": [
     {
      "num": "10",
      "text": "Skakel om.",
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
      "text": "'n Kombuismuur van 3,6 m by 1,5 m kry vierkantige teëls met sye van 15 cm.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel teëls is nodig?",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "Koop 10% ekstra vir teëls wat breek. Teëls kom in bokse van 20. Hoeveel bokse?",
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
  "chapterName": "Hoofstuk 11 — Omtrek en Oppervlakte",
  "topics": [
   {
    "name": "Omtrek met formules",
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
    "name": "Oppervlakte van reghoeke",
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
    "name": "Oppervlakte van driehoeke",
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
      "ans": "basis × hoogte moet 24 wees, byvoorbeeld 6 × 4, 8 × 3 en 12 × 2",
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
    "name": "Saamgestelde vorms",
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
    "name": "Vierkante eenhede en probleme",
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
