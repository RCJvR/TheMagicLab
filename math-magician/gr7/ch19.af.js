// Math Magician — Grade 7, Chapter 19 (Patrone en Algebra met Negatiewe Getalle) — Afrikaans
// Generated from one bilingual source (scripts/math-gr7/gen_ch19.js); edit both languages there.
MathMagician.registerChapter(19, {
 "topics": [
  {
   "id": 1901,
   "chapter": 19,
   "name": "Patrone wat onder nul gaan",
   "fullName": "Getalpatrone met heelgetalle",
   "lesson": {
    "heading": "Getalpatrone met heelgetalle",
    "sub": "Hoofstuk 19 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/caterpillar.webp\" srcset=\"/assets/stickers/caterpillar@2x.webp 2x\" alt=\"\"><p>'n Vrieskas word by 20 °C aangeskakel. Elke 10 minute word dit 6 grade kouer: 20; 14; 8; 2; … 'n Patroon stop nie by nul nie. Dit gaan net aan: −4; −10; −16.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Vind die konstante verskil</div><p>konstante verskil = 'n term − die term voor hom<br>9; 5; 1; −3: 5 − 9 = −4 en −3 − 1 = −4. Die verskil is <strong>−4</strong>.<br>−14; −9; −4; 1: −9 − (−14) = 5. Die verskil is <strong>5</strong>.<br>Tel die verskil by om die volgende term te kry: −3 + (−4) = −7</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Reël vir enige term</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Ry: 7; 4; 1; −2; …</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Die verskil is −3, so elke stap neem 3 weg.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Term 1 = 10 − 3 × 1 = 7 en term 2 = 10 − 3 × 2 = 4</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Reël: term = 10 − 3n</span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>Term 20 = 10 − 3 × 20 = 10 − 60 = −50</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Nie altyd 'n konstante verskil nie</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>5; 4; 2; −1; −5; …</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Die stappe is −1, −2, −3, −4.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Die volgende stap is −5: −5 + (−5) = −10</span></div></div><div class=\"g4-sim\" id=\"g7-s1901\"><h4>🎮 Verby nul</h4><p class=\"how\">Vind die konstante verskil en die volgende twee terme.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(/[−–—]/g, '-').replace(/^\\+/, '').replace(',', '.'); return /^-?(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const n = rnd(2, 12) * (rnd(0, 2) ? -1 : 1), k = rnd(1, 4), a = -n * k + (n < 0 ? 1 : -1) * rnd(0, 3), v = Array.from({ length: 6 }, (_, i) => a + i * n); return { k: n + '/' + a, n, v, w: [n * 100, v[4] * 100, v[5] * 100] }; }\"},\"inpn\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"text\\\" autocomplete=\\\"off\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"z\":{\"__fn\":\"n => (n < 0 ? '−' : '') + String(Math.abs(n)).replace('.', ',').replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ')\"},\"zb\":{\"__fn\":\"n => n < 0 ? '(−' + String(-n).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ') + ')' : String(n).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ')\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\" style=\\\"font-size:26px\\\">' + d.v.slice(0, 4).map(L.z).join('; ') + '; A; B</div>' + L.inpn(0, L.f(0)) + L.inpn(1, 'A =') + L.inpn(2, 'B =')\"},\"err\":{\"__fn\":\"(i, d, L) => i ? L.f(2, L.z(d.v[2 + i]), L.zb(d.n)) : L.f(1, L.z(d.v[1]), L.zb(d.v[0]))\"},\"ok\":{\"__fn\":\"(d, L) => L.f(3, L.z(d.n), d.v.map(L.z).join('; '))\"},\"ask\":\"Gaan die patroon op of af?\",\"t\":[\"Konstante verskil\",\"Bereken {0} − {1}. As dit afgaan, is die verskil negatief.\",\"{0} + {1}\",\"Reg! Tel elke keer {0} by: {1}\"]}), document.getElementById('g7-s1901')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>'n Ry negatiewe getalle kan opgaan: −20; −15; −10 is stygend, al is 20; 15; 10 dalend.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Wat is die volgende term? 8; 5; 2; −1; …",
     "answer": "−4",
     "topic": "Patrone wat onder nul gaan"
    },
    {
     "type": "mc",
     "text": "Wat is die konstante verskil? −17; −11; −5; 1; …",
     "options": [
      "6",
      "5",
      "−16",
      "−6"
     ],
     "answer": 0,
     "topic": "Patrone wat onder nul gaan"
    },
    {
     "type": "input",
     "text": "Wat is die volgende term? −3; −10; −17; −24; …",
     "answer": "−31",
     "topic": "Patrone wat onder nul gaan"
    },
    {
     "type": "input",
     "text": "Een term ontbreek: 11; …; −5; −13. Wat is dit?",
     "answer": "3",
     "topic": "Patrone wat onder nul gaan"
    },
    {
     "type": "mc",
     "text": "Wat is die volgende term? 10; 9; 7; 4; 0; …",
     "options": [
      "−1",
      "−4",
      "−6",
      "−5"
     ],
     "answer": 3,
     "topic": "Patrone wat onder nul gaan"
    },
    {
     "type": "input",
     "text": "Die reël is: term = 20 − 6n. Wat is term 10?",
     "answer": "−40",
     "topic": "Patrone wat onder nul gaan"
    },
    {
     "type": "mc",
     "text": "Watter reël gee −3; −1; 1; 3 vir n = 1, 2, 3, 4?",
     "options": [
      "2n − 1",
      "−2n − 1",
      "2n − 5",
      "n − 4"
     ],
     "answer": 2,
     "topic": "Patrone wat onder nul gaan"
    },
    {
     "type": "input",
     "text": "'n Ry begin by 50 en gaan elke keer 7 af. Wat is die eerste negatiewe term?",
     "answer": "−6",
     "topic": "Patrone wat onder nul gaan"
    }
   ]
  },
  {
   "id": 1902,
   "chapter": 19,
   "name": "Insette en uitsette",
   "fullName": "Tabelle, vloeidiagramme en formules met heelgetalle",
   "lesson": {
    "heading": "Tabelle, vloeidiagramme en formules met heelgetalle",
    "sub": "Hoofstuk 19 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/robot.webp\" srcset=\"/assets/stickers/robot@2x.webp 2x\" alt=\"\"><p>'n Robot het een reël: trek 8 af. Gee hom 10 en hy gee 2. Gee hom 3 en hy gee −5. Gee hom −4 en hy gee −12. Nou kan die <strong>inset</strong> en die <strong>uitset</strong> negatief wees.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Een reël, vier maniere om dit te sê</div><p><strong>In woorde:</strong> trek 8 van die inset af<br><strong>Formule:</strong> y = x − 8<br><strong>Vloeidiagram:</strong> x → − 8 → y<br><strong>Tabel:</strong><div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">x</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−4</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">0</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">3</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">10</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">y</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−12</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−8</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−5</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">2</td></tr></table></div></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vind 'n inset</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>y = x − 8 en die uitset is −20. Wat was die inset?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Gaan terug: doen die teenoorgestelde van − 8.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>−20 + 8 = −12, so x = −12. Toets: −12 − 8 = −20 ✓</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Twee bewerkings</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>y = 3x − 10 met x = 2</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>3 × 2 − 10 = 6 − 10 = −4</span></div></div><div class=\"g4-sim\" id=\"g7-s1902\"><h4>🎮 Robotreëls</h4><p class=\"how\">Gebruik die formule om die ontbrekende getalle te vind.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(/[−–—]/g, '-').replace(/^\\+/, '').replace(',', '.'); return /^-?(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const t = rnd(0, 2), m = rnd(2, 5), c = t === 2 ? rnd(8, 20) : rnd(3, 12), g = v => t === 0 ? v + c : t === 1 ? v - c : m * v - c; let x; do x = t === 2 ? [0, 1, rnd(2, 4), rnd(5, 8)] : [-rnd(8, 15), -rnd(3, 7), rnd(0, 2), rnd(3, 9)]; while (new Set(x).size < 4); return { k: t + '/' + c, t, m, c, x, y: x.map(g), f: ['x + ' + c, 'x − ' + c, m + 'x − ' + c][t], w: [g(x[1]) * 100, g(x[2]) * 100, x[3] * 100] }; }\"},\"inpn\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"text\\\" autocomplete=\\\"off\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"tab\":{\"__fn\":\"rows => '<div style=\\\"overflow-x:auto;margin:8px 0\\\"><table style=\\\"border-collapse:collapse\\\">' + rows.map(r => '<tr>' + r.map((c, j) => '<' + (j ? 'td' : 'th') + ' style=\\\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:' + (j ? 600 : 800) + '\\\">' + c + '</' + (j ? 'td' : 'th') + '>').join('') + '</tr>').join('') + '</table></div>'\"},\"z\":{\"__fn\":\"n => (n < 0 ? '−' : '') + String(Math.abs(n)).replace('.', ',').replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ')\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\" style=\\\"font-size:26px\\\">y = ' + d.f + '</div>' + L.tab([['x', L.z(d.x[0]), L.z(d.x[1]), L.z(d.x[2]), 'C'], ['y', L.z(d.y[0]), 'A', 'B', L.z(d.y[3])]]) + L.inpn(0, 'A =') + L.inpn(1, 'B =') + L.inpn(2, 'C =')\"},\"err\":{\"__fn\":\"(i, d, L) => i < 2 ? (d.t === 2 ? L.f(0, d.m, d.x[1 + i], d.c) : L.f(1, L.z(d.x[1 + i]), d.t ? '−' : '+', d.c)) : L.f(d.t === 0 ? 2 : d.t === 1 ? 3 : 4, L.z(d.y[3]), d.c, d.m)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(5, L.z(d.x[3]), L.z(d.y[3]))\"},\"ask\":\"Skryf die x-waarde in die plek van x.\",\"t\":[\"{0} × {1} − {2}\",\"{0} {1} {2}\",\"Gaan terug: {0} − {1}\",\"Gaan terug: {0} + {1}\",\"Gaan terug: {0} + {1}, dan ÷ {2}\",\"Reg! As x = {0}, dan is y = {1}.\"]}), document.getElementById('g7-s1902')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Om 'n inset te vind, gaan terug deur die reël en gebruik omgekeerde bewerkings.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "y = x + 5. Wat is y as x = −9?",
     "answer": "−4",
     "topic": "Insette en uitsette"
    },
    {
     "type": "mc",
     "text": "y = x − 6. Wat is y as x = 2?",
     "options": [
      "−8",
      "−4",
      "8",
      "4"
     ],
     "answer": 1,
     "topic": "Insette en uitsette"
    },
    {
     "type": "input",
     "text": "y = 4x − 15. Wat is y as x = 3?",
     "answer": "−3",
     "topic": "Insette en uitsette"
    },
    {
     "type": "mc",
     "text": "Watter formule pas by die tabel?<div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">x</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−5</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−1</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">0</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">4</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">y</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−8</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−4</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−3</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1</td></tr></table></div>",
     "options": [
      "y = 2x − 3",
      "y = x − 3",
      "y = x + 3",
      "y = 3x"
     ],
     "answer": 1,
     "topic": "Insette en uitsette"
    },
    {
     "type": "input",
     "text": "y = x + 12 en die uitset is 5. Wat is die inset?",
     "answer": "−7",
     "topic": "Insette en uitsette"
    },
    {
     "type": "input",
     "text": "y = 2x − 30. Vir watter inset is die uitset −10?",
     "answer": "10",
     "topic": "Insette en uitsette"
    },
    {
     "type": "mc",
     "text": "Watter beskrywing pas <strong>nie</strong> by die ander nie?",
     "options": [
      "trek die inset van 4 af",
      "y = x − 4",
      "trek 4 van die inset af",
      "y = x + (−4)"
     ],
     "answer": 0,
     "topic": "Insette en uitsette"
    },
    {
     "type": "input",
     "text": "In die tabel is y = ax − b. Wat is b?<div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">x</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">0</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">2</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">3</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">y</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−9</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−4</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">6</td></tr></table></div>",
     "answer": "9",
     "topic": "Insette en uitsette"
    }
   ]
  },
  {
   "id": 1903,
   "chapter": 19,
   "name": "Uitdrukkings met heelgetalle",
   "fullName": "Algebraïese uitdrukkings en vervanging met heelgetalle",
   "lesson": {
    "heading": "Algebraïese uitdrukkings en vervanging met heelgetalle",
    "sub": "Hoofstuk 19 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/horse.webp\" srcset=\"/assets/stickers/horse@2x.webp 2x\" alt=\"\"><p>“Die temperatuur is nou t °C. Vanaand sal dit 12 grade kouer wees.” In algebra: t − 12. As t = 9, is die nag 9 − 12 = −3 °C. As t = −2, is dit −2 − 12 = −14 °C. Een uitdrukking vir elke dag!</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Gebruik hakies as jy vervang</div><p>Vind die waarde van a − b as a = −3 en b = −8.<br>1. Sit elke negatiewe getal in hakies: (−3) − (−8)<br>2. Verander die aftrekking: −3 + 8<br>3. Bereken: −3 + 8 = <strong>5</strong><br>Die letters is veranderlikes. 'n Getal soos 12 in t − 12 is 'n konstante.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Twee veranderlikes</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Vind 5p − q as p = 2 en q = −6.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>5 × 2 − (−6)</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>10 + 6 = 16</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Van woorde na algebra</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>“'n Duiker is by d meter en gaan 15 m dieper”: d − 15</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>“My saldo is b rand en ek sit R200 in”: b + 200</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Met b = −80: −80 + 200 = 120</span></div></div><div class=\"g4-sim\" id=\"g7-s1903\"><h4>🎮 Sit dit in hakies</h4><p class=\"how\">Sit die waardes van p en q in elke uitdrukking.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(/[−–—]/g, '-').replace(/^\\+/, '').replace(',', '.'); return /^-?(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const p = -rnd(2, 12), q = rnd(2, 12), m = rnd(2, 6); return { k: p + '/' + q, p, q, m, w: [(p + q) * 100, (p - q) * 100, (m * q - p) * 100] }; }\"},\"inpn\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"text\\\" autocomplete=\\\"off\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"z\":{\"__fn\":\"n => (n < 0 ? '−' : '') + String(Math.abs(n)).replace('.', ',').replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ')\"},\"zb\":{\"__fn\":\"n => n < 0 ? '(−' + String(-n).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ') + ')' : String(n).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ')\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\" style=\\\"font-size:28px\\\">p = ' + L.z(d.p) + ', q = ' + d.q + '</div>' + L.inpn(0, 'p + q =') + L.inpn(1, 'p − q =') + L.inpn(2, d.m + 'q − p =')\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.z(d.p) + ' + ' + d.q : i === 1 ? L.f(0, L.z(d.p), d.q) : L.f(1, d.m, d.q, L.z(d.p), -d.p)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(2, d.w.map(v => L.z(v / 100)).join('; '))\"},\"ask\":\"Skryf hakies om 'n negatiewe getal.\",\"t\":[\"{0} − {1}: begin by {0} en gaan {1} na links.\",\"{0} × {1} − ({2}) is dieselfde as {0} × {1} + {3}.\",\"Reg! Die waardes is {0}.\"]}), document.getElementById('g7-s1903')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>'n Letter kan 'n negatiewe getal wegsteek. As x = −4, beteken −x “die teenoorgestelde van x”, en dit is 4.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Wat is n + 6 as n = −10?",
     "answer": "−4",
     "topic": "Uitdrukkings met heelgetalle"
    },
    {
     "type": "mc",
     "text": "Die temperatuur is t °C. Dit word 5 grade kouer. Watter uitdrukking gee die nuwe temperatuur?",
     "options": [
      "−5t",
      "t + 5",
      "5 − t",
      "t − 5"
     ],
     "answer": 3,
     "topic": "Uitdrukkings met heelgetalle"
    },
    {
     "type": "input",
     "text": "Wat is a − b as a = 4 en b = −7?",
     "answer": "11",
     "topic": "Uitdrukkings met heelgetalle"
    },
    {
     "type": "mc",
     "text": "Wat is 2c − 9 as c = 1?",
     "options": [
      "−11",
      "12",
      "−7",
      "7"
     ],
     "answer": 2,
     "topic": "Uitdrukkings met heelgetalle"
    },
    {
     "type": "input",
     "text": "Wat is x + y + 10 as x = −8 en y = −5?",
     "answer": "−3",
     "topic": "Uitdrukkings met heelgetalle"
    },
    {
     "type": "input",
     "text": "Wat is m² − k as m = 3 en k = 20?",
     "answer": "−11",
     "topic": "Uitdrukkings met heelgetalle"
    },
    {
     "type": "mc",
     "text": "p = −6. Watter uitdrukking het die grootste waarde?",
     "options": [
      "p + 4",
      "p − 4",
      "4 − p",
      "p + 0"
     ],
     "answer": 2,
     "topic": "Uitdrukkings met heelgetalle"
    },
    {
     "type": "input",
     "text": "a = −2 en a + b = −9. Wat is a − b?",
     "answer": "5",
     "topic": "Uitdrukkings met heelgetalle"
    }
   ]
  },
  {
   "id": 1904,
   "chapter": 19,
   "name": "Getallesinne met heelgetalle",
   "fullName": "Skryf en los getallesinne met heelgetalle op",
   "lesson": {
    "heading": "Skryf en los getallesinne met heelgetalle op",
    "sub": "Hoofstuk 19 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/rocket.webp\" srcset=\"/assets/stickers/rocket@2x.webp 2x\" alt=\"\"><p>Die aftelling vir 'n vuurpyl loop van −10 tot 0. Nou wys die horlosie −4. Hoeveel sekondes het verbygegaan? Skryf −10 + x = −4 en vra: wat moet ek by −10 tel om −4 te kry?</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Los deur inspeksie op</div><p><strong>x + 9 = 2:</strong> wat plus 9 is 2? x = −7, want −7 + 9 = 2 ✓<br><strong>x − 4 = −6:</strong> wat minus 4 is −6? x = −2, want −2 − 4 = −6 ✓<br><strong>3 − x = 8:</strong> 3 minus wat is 8? x = −5, want 3 − (−5) = 8 ✓<br>As jy dit nie sien nie, teken 'n getallelyn of probeer 'n getal en verbeter dit.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Probeer en verbeter: 3x − 20 = −5</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Probeer x = 2: 3 × 2 − 20 = −14, te klein</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Probeer x = 6: 3 × 6 − 20 = −2, te groot</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Probeer x = 5: 3 × 5 − 20 = −5 ✓</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Uit 'n storie</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Om twaalfuur die middag was dit x °C. Teen middernag was dit 13 grade kouer: −4 °C.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>x − 13 = −4</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>9 − 13 = −4, so x = 9: dit was 9 °C die middag.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Twee getallesinne gelyk</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>x + y = 1 en x − y = 7. Wat is x en y?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Probeer pare met 'n som van 1 en kyk na die verskil.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>2 en −1: 2 − (−1) = 3, te klein</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>3 en −2: 3 − (−2) = 5, te klein</span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>4 en −3: 4 − (−3) = 7 ✓ So x = 4 en y = −3.</span></div></div><div class=\"g4-sim\" id=\"g7-s1904\"><h4>🎮 Los op en toets</h4><p class=\"how\">Watter heelgetal maak elke sin waar? Elke sin het sy eie x.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(/[−–—]/g, '-').replace(/^\\+/, '').replace(',', '.'); return /^-?(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const x = rnd(-9, -1), a = rnd(2, 12), y = rnd(-9, 6), c = rnd(2, 12), v = rnd(-9, 9) || -3, f = rnd(-5, 9); return { k: x + '/' + y, x, a, b: x + a, y, c, e: y - c, v, f, g: f - v, w: [x * 100, y * 100, v * 100] }; }\"},\"inpn\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"text\\\" autocomplete=\\\"off\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"z\":{\"__fn\":\"n => (n < 0 ? '−' : '') + String(Math.abs(n)).replace('.', ',').replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ')\"},\"zb\":{\"__fn\":\"n => n < 0 ? '(−' + String(-n).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ') + ')' : String(n).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ')\"},\"show\":{\"__fn\":\"(d, L) => ['x + ' + d.a + ' = ' + L.z(d.b), 'x − ' + d.c + ' = ' + L.z(d.e), L.z(d.f) + ' − x = ' + L.z(d.g)].map((s, i) => L.inpn(i, '<strong>' + s + '</strong>', '', 80)).join('')\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(0, d.a, L.z(d.b)) : i === 1 ? L.f(1, d.c, L.z(d.e)) : L.f(d.v < 0 ? 2 : 3, L.z(d.f), L.z(d.g))\"},\"ok\":{\"__fn\":\"(d, L) => L.f(4, L.zb(d.x) + ' + ' + d.a + ' = ' + L.z(d.b), L.zb(d.y) + ' − ' + d.c + ' = ' + L.z(d.e), L.z(d.f) + ' − ' + L.zb(d.v) + ' = ' + L.z(d.g))\"},\"ask\":\"Sit jou antwoord terug om dit te toets.\",\"t\":[\"Wat plus {0} is {1}? Gaan op die getallelyn {0} na links van {1} af.\",\"Wat minus {0} is {1}? Gaan op die getallelyn {0} na regs van {1} af.\",\"Jy trek x van {0} af en die antwoord {1} is groter. So x moet negatief wees.\",\"Van {0} gaan jy af na {1}. Hoe ver is dit?\",\"Reg! {0}; {1}; {2}\"]}), document.getElementById('g7-s1904')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>As jy 'n getal aftrek en die antwoord word groter, was daardie getal negatief.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Los op: x + 8 = 3",
     "answer": "−5",
     "altAnswers": [
      "x = −5"
     ],
     "topic": "Getallesinne met heelgetalle"
    },
    {
     "type": "mc",
     "text": "Los op: x − 2 = −9",
     "options": [
      "11",
      "−7",
      "−11",
      "7"
     ],
     "answer": 1,
     "topic": "Getallesinne met heelgetalle"
    },
    {
     "type": "input",
     "text": "Los op: −6 + x = 10",
     "answer": "16",
     "altAnswers": [
      "x = 16"
     ],
     "topic": "Getallesinne met heelgetalle"
    },
    {
     "type": "input",
     "text": "Los op: 5 − x = 9",
     "answer": "−4",
     "altAnswers": [
      "x = −4"
     ],
     "topic": "Getallesinne met heelgetalle"
    },
    {
     "type": "mc",
     "text": "“Die saldo was x rand. Nadat R90 uitgegee is, was dit −R35.” Watter getallesin pas?",
     "options": [
      "x − 90 = −35",
      "x − 35 = 90",
      "x + 90 = −35",
      "90 − x = −35"
     ],
     "answer": 0,
     "topic": "Getallesinne met heelgetalle"
    },
    {
     "type": "input",
     "text": "Los op: 2x − 11 = −3",
     "answer": "4",
     "altAnswers": [
      "x = 4"
     ],
     "topic": "Getallesinne met heelgetalle"
    },
    {
     "type": "mc",
     "text": "Vir watter getallesin is x = −3 die antwoord?",
     "options": [
      "5 − x = 2",
      "x − 5 = −2",
      "x + 5 = 8",
      "x − 5 = −8"
     ],
     "answer": 3,
     "topic": "Getallesinne met heelgetalle"
    },
    {
     "type": "input",
     "text": "x en y is heelgetalle. x + y = −2 en x − y = 8. Wat is y?",
     "answer": "−5",
     "topic": "Getallesinne met heelgetalle"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 19,
  "chapterName": "Patrone en Algebra met Negatiewe Getalle",
  "topics": [
   {
    "name": "Patrone wat onder nul gaan",
    "questions": [
     {
      "num": "1",
      "text": "Skryf die volgende drie terme en die konstante verskil.",
      "parts": [
       {
        "label": "a)",
        "text": "6; 2; −2; …",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "−40; −29; −18; …",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "−1; −16; −31; …",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Term = 12 − 5n",
      "parts": [
       {
        "label": "a)",
        "text": "Skryf die eerste vier terme.",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Wat is term 30?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Watter term is −48?",
        "marks": 2
       }
      ]
     },
     {
      "num": "3",
      "text": "Maak jou eie patroon wat by 4 begin en daarna net negatiewe terme het.",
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
    "name": "Insette en uitsette",
    "questions": [
     {
      "num": "4",
      "text": "Skryf oor en voltooi.",
      "parts": [
       {
        "label": "a)",
        "text": "y = x − 10<div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">x</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−6</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">0</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">7</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">☐</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">y</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">☐</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">☐</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">☐</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">−1</td></tr></table></div>",
        "marks": 4
       },
       {
        "label": "b)",
        "text": "y = 5x − 8<div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">x</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">0</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">4</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">☐</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">y</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">☐</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">☐</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">☐</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">22</td></tr></table></div>",
        "marks": 4
       }
      ]
     },
     {
      "num": "5",
      "text": "Skryf die reël y = x + (−7) in woorde, en teken die vloeidiagram.",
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
    "name": "Uitdrukkings met heelgetalle",
    "questions": [
     {
      "num": "6",
      "text": "Vind die waarde as r = −5, s = 3 en t = −12.",
      "parts": [
       {
        "label": "a)",
        "text": "r + s",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "r − t",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "4s + t",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "s − r − 10",
        "marks": 2
       }
      ]
     },
     {
      "num": "7",
      "text": "'n Duikboot is by d meter. Skryf 'n uitdrukking.",
      "parts": [
       {
        "label": "a)",
        "text": "Dit styg 30 m.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Dit gaan 45 m af.",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Waar is dit ná albei bewegings as d = −100?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Getallesinne met heelgetalle",
    "questions": [
     {
      "num": "8",
      "text": "Los op en toets.",
      "parts": [
       {
        "label": "a)",
        "text": "x + 14 = 6",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "x − 7 = −7",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "−3 − x = 1",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "4x − 25 = −1",
        "marks": 2
       }
      ]
     },
     {
      "num": "9",
      "text": "Skryf 'n getallesin en los dit op.",
      "parts": [
       {
        "label": "a)",
        "text": "'n Getal plus 20 is −5.",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "'n Hysbak het 9 verdiepings opgegaan en is nou by verdieping 6. Waar het dit begin?",
        "marks": 2
       }
      ]
     },
     {
      "num": "10",
      "text": "Skryf 'n storie vir x − 8 = −2.",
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
  "chapter": 19,
  "chapterName": "Hoofstuk 19 — Patrone en Algebra met Negatiewe Getalle",
  "topics": [
   {
    "name": "Patrone wat onder nul gaan",
    "answers": [
     {
      "num": "Q1a",
      "ans": "−6; −10; −14",
      "note": "verskil −4"
     },
     {
      "num": "Q1b",
      "ans": "−7; 4; 15",
      "note": "verskil 11"
     },
     {
      "num": "Q1c",
      "ans": "−46; −61; −76",
      "note": "verskil −15"
     },
     {
      "num": "Q2a",
      "ans": "7; 2; −3; −8",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "−138",
      "note": "12 − 5 × 30 = −138"
     },
     {
      "num": "Q2c",
      "ans": "term 12",
      "note": "12 − 60 = −48; 60 ÷ 5 = 12"
     },
     {
      "num": "Q3",
      "ans": "byvoorbeeld 4; −1; −6; −11 (verskil −5)",
      "note": ""
     }
    ]
   },
   {
    "name": "Insette en uitsette",
    "answers": [
     {
      "num": "Q4a",
      "ans": "y = −16; −10; −3 en x = 9",
      "note": ""
     },
     {
      "num": "Q4b",
      "ans": "y = −8; −3; 12 en x = 6",
      "note": "22 + 8 = 30; 30 ÷ 5 = 6"
     },
     {
      "num": "Q5",
      "ans": "Tel −7 by die inset, of: trek 7 van die inset af. x → − 7 → y",
      "note": ""
     }
    ]
   },
   {
    "name": "Uitdrukkings met heelgetalle",
    "answers": [
     {
      "num": "Q6a",
      "ans": "−2",
      "note": "−5 + 3 = −2"
     },
     {
      "num": "Q6b",
      "ans": "7",
      "note": "−5 − (−12) = 7"
     },
     {
      "num": "Q6c",
      "ans": "0",
      "note": "4 × 3 + (−12) = 0"
     },
     {
      "num": "Q6d",
      "ans": "−2",
      "note": "3 − (−5) = 8; 8 − 10 = −2"
     },
     {
      "num": "Q7a",
      "ans": "d + 30",
      "note": ""
     },
     {
      "num": "Q7b",
      "ans": "d − 45",
      "note": ""
     },
     {
      "num": "Q7c",
      "ans": "−115 m",
      "note": "−100 + 30 = −70; −70 − 45 = −115"
     }
    ]
   },
   {
    "name": "Getallesinne met heelgetalle",
    "answers": [
     {
      "num": "Q8a",
      "ans": "x = −8",
      "note": "−8 + 14 = 6"
     },
     {
      "num": "Q8b",
      "ans": "x = 0",
      "note": "0 − 7 = −7"
     },
     {
      "num": "Q8c",
      "ans": "x = −4",
      "note": "−3 − (−4) = 1"
     },
     {
      "num": "Q8d",
      "ans": "x = 6",
      "note": "4 × 6 − 25 = −1"
     },
     {
      "num": "Q9a",
      "ans": "x + 20 = −5; x = −25",
      "note": ""
     },
     {
      "num": "Q9b",
      "ans": "x + 9 = 6; verdieping −3",
      "note": "−3 + 9 = 6"
     },
     {
      "num": "Q10",
      "ans": "byvoorbeeld: Die temperatuur het 8 grade gedaal tot −2 °C. Eers was dit 6 °C.",
      "note": ""
     }
    ]
   }
  ]
 }
});
