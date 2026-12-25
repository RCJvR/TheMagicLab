// Math Magician — Grade 7, Chapter 14 (Algebraïese Uitdrukkings en Getallesinne) — Afrikaans
// Generated from one bilingual source (scripts/math-gr7/gen_ch14.js); edit both languages there.
MathMagician.registerChapter(14, {
 "topics": [
  {
   "id": 1401,
   "chapter": 14,
   "name": "Veranderlikes en konstantes",
   "fullName": "Algebraïese taal: veranderlikes en konstantes",
   "lesson": {
    "heading": "Algebraïese taal: veranderlikes en konstantes",
    "sub": "Hoofstuk 14 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/child.webp\" srcset=\"/assets/stickers/child@2x.webp 2x\" alt=\"\"><p>Sipho is x jaar oud. Sy ma is x + 25 jaar oud. Elke verjaarsdag verander x, maar die 25 verander nooit. In algebra is x 'n <strong>veranderlike</strong> en 25 'n <strong>konstante</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die woorde wat jy nodig het</div><p><strong>Veranderlike:</strong> 'n letter vir 'n getal wat kan verander of wat jy nog nie ken nie<br><strong>Konstante:</strong> 'n getal wat dieselfde bly<br><strong>Uitdrukking:</strong> getalle, letters en bewerkings sonder 'n gelykaanteken, byvoorbeeld 3n + 1<br><strong>Formule:</strong> 'n reël met 'n gelykaanteken, byvoorbeeld P = 4s</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Hoe ons dit skryf</div><p><div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Ons skryf</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">5n</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">ab</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">n²</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">n ÷ 4</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Dit beteken</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">5 × n</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">a × b</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">n × n</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">n gedeel deur 4</td></tr></table></div>Ons laat die ×-teken weg. Die getal kom voor die letter: 5n, nie n5 nie. Ons skryf n, nie 1n nie.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Lees die reël 2n − 1</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>n is die veranderlike: dit staan vir die posisie van 'n term.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>2 en 1 is konstantes.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>n = 1, 2, 3, 4 gee die terme 1; 3; 5; 7.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>So 2n − 1 beskryf die onewe getalle.</span></div></div><div class=\"g4-sim\" id=\"g7-s1401\"><h4>🎮 Lees die algebra</h4><p class=\"how\">Sê wat elke deel van die uitdrukking doen.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const t = rnd(0, 3), m = rnd(2, 9), v = t === 2 ? m * rnd(2, 8) : rnd(2, 9), c = t === 1 ? m * v + rnd(1, 30) : rnd(2, 30), L = 'xnptk'[rnd(0, 4)], f = [m + L + ' + ' + c, c + ' − ' + m + L, L + ' ÷ ' + m + ' + ' + c, L + '² + ' + c][t], y = [m * v + c, c - m * v, v / m + c, v * v + c][t]; return { k: t + '-' + c, t, m, c, v, L, f, w: [c * 100, (t === 1 ? 1 : t === 0 ? 1 : t === 2 ? 2 : 3) * 100, y * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"sel\":{\"__fn\":\"(i, t, opts) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><select class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" style=\\\"width:auto;min-width:92px;padding:8px 4px\\\"><option value=\\\"\\\">?</option>' + opts.map((o, k) => '<option value=\\\"' + (k + 1) + '\\\">' + o + '</option>').join('') + '</select></label>'\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\" style=\\\"font-size:30px\\\">' + d.f + '</div>' + L.inp(0, L.f(0)) + L.sel(1, L.f(1, d.L), [L.f(2, d.m), L.f(3, d.m), L.f(4)]) + L.inp(2, L.f(5, d.L, d.v))\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(6) : i === 1 ? L.f(7 + d.t, d.m + d.L, d.m, d.L) : L.f(11, d.v, d.L)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(12, d.L, d.v, d.w[2] / 100)\"},\"ask\":\"Watter deel verander, en watter deel bly dieselfde?\",\"t\":[\"Getal wat bygetel word, of waarvan jy aftrek\",\"Wat gebeur met {0}?\",\"vermenigvuldig met {0}\",\"gedeel deur {0}\",\"vermenigvuldig met homself\",\"Waarde as {0} = {1}\",\"Soek die getal wat alleen staan, sonder die letter.\",\"{0} is 'n kort manier om {1} × {2} te skryf.\",\"{0} is 'n kort manier om {1} × {2} te skryf.\",\"÷ {1} beteken deel deur {1}.\",\"Die klein 2 beteken {2} × {2}.\",\"Skryf {0} in die plek van {1}. Vermenigvuldig of deel eers, tel dan by of trek af.\",\"Reg! As {0} = {1}, is die waarde {2}.\"]}), document.getElementById('g7-s1401')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>'n Letter staan vir 'n getal, nie vir 'n ding nie. In 3a is die a nie “appels” nie; dit is hoeveel appels of wat een appel kos.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Wat is die veranderlike in 7 + 3k?",
     "options": [
      "k",
      "+",
      "7",
      "3"
     ],
     "answer": 0,
     "topic": "Veranderlikes en konstantes"
    },
    {
     "type": "mc",
     "text": "Watter een beteken 6 × y?",
     "options": [
      "6 + y",
      "y⁶",
      "66y",
      "6y"
     ],
     "answer": 3,
     "topic": "Veranderlikes en konstantes"
    },
    {
     "type": "mc",
     "text": "'n Taxirit kos 15 + 12d rand vir d kilometer. Wat beteken die 15?",
     "options": [
      "die afstand",
      "die totale prys",
      "die vaste bedrag, R15",
      "die prys per km"
     ],
     "answer": 2,
     "topic": "Veranderlikes en konstantes"
    },
    {
     "type": "input",
     "text": "'n Seun is x jaar oud en sy ma is x + 25. Hoe oud is sy as hy 11 is?",
     "answer": "36",
     "topic": "Veranderlikes en konstantes"
    },
    {
     "type": "input",
     "text": "Hoeveel verskillende veranderlikes is in 4a + 3b + a + 9?",
     "answer": "2",
     "topic": "Veranderlikes en konstantes"
    },
    {
     "type": "mc",
     "text": "Die reël vir 'n ry is 5n − 2. Watter ry is dit?",
     "options": [
      "5; 10; 15",
      "3; 8; 13",
      "5; 3; 1",
      "7; 12; 17"
     ],
     "answer": 1,
     "topic": "Veranderlikes en konstantes"
    },
    {
     "type": "input",
     "text": "Wat is die verskil tussen n² en 2n as n = 9?",
     "answer": "63",
     "topic": "Veranderlikes en konstantes"
    },
    {
     "type": "input",
     "text": "Vir watter waarde van n, behalwe 0, is n² en 2n gelyk?",
     "answer": "2",
     "topic": "Veranderlikes en konstantes"
    }
   ]
  },
  {
   "id": 1402,
   "chapter": 14,
   "name": "Skryf uitdrukkings",
   "fullName": "Van woorde na algebraïese uitdrukkings",
   "lesson": {
    "heading": "Van woorde na algebraïese uitdrukkings",
    "sub": "Hoofstuk 14 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/guitar.webp\" srcset=\"/assets/stickers/guitar@2x.webp 2x\" alt=\"\"><p>'n Kaartjie vir 'n konsert kos p rand. Wat kos 4 kaartjies? Niemand het jou die prys gesê nie, maar jy kan steeds die antwoord skryf: <strong>4p</strong> rand.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Woorde en tekens</div><p><div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Woorde</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">Uitdrukking</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">7 meer as x</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">x + 7</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">7 minder as x</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">x − 7</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">x minder as 7</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">7 − x</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">7 keer x</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">7x</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">x gedeel deur 7</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">x ÷ 7</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">die vierkant van x, plus 7</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">x² + 7</td></tr></table></div>Pasop: “7 minder as x” begin met x.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Bou dit stap vir stap</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n Potlood kos p rand en 'n pen kos R3 meer.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Die pen kos p + 3 rand.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Twee penne kos 2 × (p + 3) rand. Jy het hakies nodig, want die hele prys word verdubbel.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Onseker? Gebruik eers 'n getal</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Daar is n leerders in 'n klas en 4 is afwesig. Hoeveel is hier?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Met 30 leerders is dit 30 − 4 = 26.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>So met n leerders is dit n − 4.</span></div></div><div class=\"g4-sim\" id=\"g7-s1402\"><h4>🎮 Sê dit in algebra</h4><p class=\"how\">Kies die uitdrukking wat by elke sin pas.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const c = rnd(3, 12), E = ['x + ' + c, 'x − ' + c, c + ' − x', c + 'x', 'x ÷ ' + c, 'x² + ' + c], mix = n => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; }, o = mix(6), p = mix(6).slice(0, 3); return { k: c + '-' + p, c, p, o: o.map(i => E[i]), e: p.map(i => E[i]), w: p.map(i => (o.indexOf(i) + 1) * 100) }; }\"},\"sel\":{\"__fn\":\"(i, t, opts) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><select class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" style=\\\"width:auto;min-width:92px;padding:8px 4px\\\"><option value=\\\"\\\">?</option>' + opts.map((o, k) => '<option value=\\\"' + (k + 1) + '\\\">' + o + '</option>').join('') + '</select></label>'\"},\"show\":{\"__fn\":\"(d, L) => d.p.map((p, i) => L.sel(i, L.f(p, d.c), d.o)).join('')\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(6 + d.p[i], d.c)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(12) + ' ' + d.e.join('; ')\"},\"ask\":\"Probeer dit eers met 'n getal, byvoorbeeld x = 20.\",\"t\":[\"'n Hond weeg x kg. 'n Groter hond weeg {0} kg meer.\",\"Jy het x rand en gee {0} rand uit.\",\"'n Tou van {0} m verloor 'n stuk van x m.\",\"Een sak hou x lemoene. {0} sakke hou …\",\"{0} maats deel x lekkers gelykop.\",\"Vermenigvuldig x met homself en tel {0} by.\",\"“Meer” beteken tel by.\",\"Begin met x en neem {0} weg.\",\"Begin met {0} en neem x weg.\",\"{0} gelyke groepe van x\",\"Deel x in {0} gelyke dele.\",\"x × x is x². Tel dan {0} by.\",\"Reg!\"]}), document.getElementById('g7-s1402')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>x − 7 en 7 − x is nie dieselfde nie. Toets x = 10: 10 − 7 = 3, maar 7 − 10 gee nie 'n telgetal nie.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Watter uitdrukking beteken “9 meer as y”?",
     "options": [
      "9y",
      "y + 9",
      "y − 9",
      "y⁹"
     ],
     "answer": 1,
     "topic": "Skryf uitdrukkings"
    },
    {
     "type": "mc",
     "text": "Watter uitdrukking beteken “5 minder as m”?",
     "options": [
      "m − 5",
      "5 − m",
      "5m",
      "m ÷ 5"
     ],
     "answer": 0,
     "topic": "Skryf uitdrukkings"
    },
    {
     "type": "mc",
     "text": "'n Bus het b sitplekke. Hoeveel sitplekke het 6 busse?",
     "options": [
      "b + 6",
      "b ÷ 6",
      "6 − b",
      "6b"
     ],
     "answer": 3,
     "topic": "Skryf uitdrukkings"
    },
    {
     "type": "mc",
     "text": "'n Reghoek is w cm breed en 4 cm langer as dit. Watter uitdrukking gee sy lengte?",
     "options": [
      "4w",
      "w − 4",
      "w + 4",
      "4 − w"
     ],
     "answer": 2,
     "topic": "Skryf uitdrukkings"
    },
    {
     "type": "mc",
     "text": "Watter uitdrukking beteken “tel 2 by n, vermenigvuldig dan met 5”?",
     "options": [
      "2n + 5",
      "n + 10",
      "5 × (n + 2)",
      "5n + 2"
     ],
     "answer": 2,
     "topic": "Skryf uitdrukkings"
    },
    {
     "type": "input",
     "text": "Thandi het t rand. Haar broer het R20 meer as dubbel haar geld. Hoeveel het hy as t = 45, in rand?",
     "answer": "110",
     "topic": "Skryf uitdrukkings"
    },
    {
     "type": "mc",
     "text": "'n Plank is L cm lank. Jy saag 30 cm af en sny die res in 4 gelyke stukke. Hoe lank is een stuk?",
     "options": [
      "L − 30 ÷ 4",
      "(L − 30) ÷ 4",
      "L ÷ 4 − 30",
      "4 × (L − 30)"
     ],
     "answer": 1,
     "topic": "Skryf uitdrukkings"
    },
    {
     "type": "input",
     "text": "Drie getalle volg op mekaar: n, n + 1 en n + 2. Wat is hulle som as n = 48?",
     "answer": "147",
     "topic": "Skryf uitdrukkings"
    }
   ]
  },
  {
   "id": 1403,
   "chapter": 14,
   "name": "Vervanging",
   "fullName": "Vind die waarde van 'n uitdrukking deur vervanging",
   "lesson": {
    "heading": "Vind die waarde van 'n uitdrukking deur vervanging",
    "sub": "Hoofstuk 14 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/bicycle.webp\" srcset=\"/assets/stickers/bicycle@2x.webp 2x\" alt=\"\"><p>In sokker haal die afrigter een speler af en sit 'n ander speler in dieselfde plek. In algebra haal jy die letter uit en sit 'n getal in sy plek. Dit is <strong>vervanging</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Drie stappe</div><p>Vind die waarde van 3a + 2b as a = 5 en b = 4.<br>1. Skryf die versteekte ×-tekens: 3 × a + 2 × b<br>2. Sit die getalle in: 3 × 5 + 2 × 4<br>3. Gebruik die volgorde van bewerkings: 15 + 8 = <strong>23</strong></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vierkante en derdemagte</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Vind 2n² + 1 as n = 3.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Net die n word gekwadreer: 2 × 3 × 3 + 1</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>18 + 1 = 19</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Formules is ook uitdrukkings</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Die oppervlakte van 'n driehoek is A = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> × b × h.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>As b = 8 cm en h = 4,5 cm, dan is A = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> × 8 × 4,5 = 18 cm²</span></div></div><div class=\"g4-sim\" id=\"g7-s1403\"><h4>🎮 Ruil die letters</h4><p class=\"how\">Sit die waardes van a en b in elke uitdrukking.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const a = rnd(3, 9), b = rnd(2, 9), m = rnd(2, 6), n = rnd(2, 5); return { k: a + '-' + b, a, b, m, n, E: [m + 'a + ' + n + 'b', 'ab', n + 'a² − b'], S: [m + ' × ' + a + ' + ' + n + ' × ' + b, a + ' × ' + b, n + ' × ' + a + ' × ' + a + ' − ' + b], w: [(m * a + n * b) * 100, a * b * 100, (n * a * a - b) * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\" style=\\\"font-size:28px\\\">a = ' + d.a + ', b = ' + d.b + '</div>' + d.E.map((e, i) => L.inp(i, e + ' =')).join('')\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(i, d.S[i])\"},\"ok\":{\"__fn\":\"(d, L) => L.f(3, d.w[0] / 100, d.w[1] / 100, d.w[2] / 100)\"},\"ask\":\"Skryf eers die versteekte ×-tekens.\",\"t\":[\"Dit is {0}. Vermenigvuldig voor jy bytel.\",\"ab beteken a × b: {0}\",\"Net a word met homself vermenigvuldig: {0}\",\"Reg! Die waardes is {0}, {1} en {2}.\"]}), document.getElementById('g7-s1403')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>As a = 5 en b = 4, dan is ab 5 × 4 = 20. Dit is nooit 54 nie.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Wat is 6n as n = 7?",
     "answer": "42",
     "topic": "Vervanging"
    },
    {
     "type": "mc",
     "text": "Wat is x + 13 as x = 8?",
     "options": [
      "21",
      "813",
      "104",
      "5"
     ],
     "answer": 0,
     "topic": "Vervanging"
    },
    {
     "type": "input",
     "text": "Wat is 4a − b as a = 9 en b = 11?",
     "answer": "25",
     "topic": "Vervanging"
    },
    {
     "type": "mc",
     "text": "Wat is 3m² as m = 4?",
     "options": [
      "19",
      "144",
      "24",
      "48"
     ],
     "answer": 3,
     "topic": "Vervanging"
    },
    {
     "type": "input",
     "text": "Wat is 10p + q as p = 2,5 en q = 0,75?",
     "answer": "25,75",
     "topic": "Vervanging"
    },
    {
     "type": "input",
     "text": "y = x³ + 2x. Wat is y as x = 5?",
     "answer": "135",
     "topic": "Vervanging"
    },
    {
     "type": "mc",
     "text": "Watter uitdrukking het die grootste waarde as n = 10?",
     "options": [
      "n + 50",
      "200 ÷ n",
      "8n + 5",
      "n²"
     ],
     "answer": 3,
     "topic": "Vervanging"
    },
    {
     "type": "input",
     "text": "a + b = 12 en ab = 35. Albei is heelgetalle en a is groter as b. Wat is 2a + b?",
     "answer": "19",
     "topic": "Vervanging"
    }
   ]
  },
  {
   "id": 1404,
   "chapter": 14,
   "name": "Skryf getallesinne",
   "fullName": "Getallesinne wat 'n probleem beskryf",
   "lesson": {
    "heading": "Getallesinne wat 'n probleem beskryf",
    "sub": "Hoofstuk 14 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/ice-cream.webp\" srcset=\"/assets/stickers/ice-cream@2x.webp 2x\" alt=\"\"><p>Jy koop 3 roomyse en 'n koeldrank van R12. Saam kos dit R87. Wat kos een roomys? Verander die storie in 'n <strong>getallesin</strong>, en die helfte van die werk is klaar: 3x + 12 = 87.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Van storie na sin</div><p>1. Kies 'n letter vir wat jy nie weet nie: laat x die prys van een roomys wees.<br>2. Skryf wat gebeur: 3 roomyse kos 3x, en die koeldrank voeg 12 by.<br>3. Sê waaraan dit gelyk is: <strong>3x + 12 = 87</strong><br>4. Los op: 87 − 12 = 75 en 75 ÷ 3 = 25, so x = 25<br>5. Toets met die storie: 3 × 25 + 12 = 87 ✓</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Lees 'n getallesin</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>200 − 4x = 60</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Dit kan sê: jy het R200 gehad, 4 gelyke items gekoop en het R60 oor.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Die 4 items kos 200 − 60 = 140, so een kos 140 ÷ 4 = 35.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Reghoek</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Die oppervlakte is 24 cm² en die lengte is 8 cm.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Formule: l × b = A, so 8b = 24</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>8 × 3 = 24, so b = 3 cm</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Twee onbekende getalle</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Thandi en Sam het saam R70. Sam het R20 meer as Thandi.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Laat x Thandi se geld in rand wees. Dan het Sam x + 20.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Saam: x + x + 20 = 70</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>70 − 20 = 50 en dit is twee gelyke dele: 50 ÷ 2 = 25, so x = 25</span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>Thandi het R25 en Sam het 25 + 20 = 45, so R45. Toets: 25 + 45 = 70 ✓</span></div></div><div class=\"g4-sim\" id=\"g7-s1404\"><h4>🎮 Storie na sin</h4><p class=\"how\">Kies die getallesin wat die storie vertel. Vind dan x.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const t = rnd(0, 3), m = rnd(3, 9), x = t === 3 ? rnd(6, 25) : rnd(5, 30), c = t === 2 ? m * x + rnd(5, 40) : t === 3 ? rnd(2, 9) : rnd(11, 60), T = t < 2 ? m * x + c : t === 2 ? c - m * x : m * (x + c), O = [m + 'x + ' + c + ' = ' + T, c + ' − ' + m + 'x = ' + T, m + ' × (x + ' + c + ') = ' + T, c + 'x + ' + m + ' = ' + T], g = t < 2 ? 0 : t - 1, r = rnd(0, 3), o = O.map((_, i) => O[(i + r) % 4]); return { k: t + '-' + m, t, m, c, x, T, o, s: O[g], w: [(o.indexOf(O[g]) + 1) * 100, x * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"sel\":{\"__fn\":\"(i, t, opts) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><select class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" style=\\\"width:auto;min-width:92px;padding:8px 4px\\\"><option value=\\\"\\\">?</option>' + opts.map((o, k) => '<option value=\\\"' + (k + 1) + '\\\">' + o + '</option>').join('') + '</select></label>'\"},\"show\":{\"__fn\":\"(d, L) => '<p>' + L.f(d.t, d.m, d.c, d.T) + '</p>' + L.sel(0, L.f(4), d.o) + L.inp(1, 'x =')\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(d.t < 2 ? 5 : d.t + 4, d.m, d.c) : L.f(d.t < 2 ? 8 : d.t + 7, d.T, d.c, d.m)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(11, d.s, d.x)\"},\"ask\":\"Wat is x in hierdie storie?\",\"t\":[\"Jy koop {0} penne van x rand elk en 'n boek van R{1}. Jy betaal R{2}.\",\"'n Plant is {1} cm hoog. Dit groei x cm elke week. Ná {0} weke is dit {2} cm hoog.\",\"Jy het R{1}. Jy koop {0} koeldranke van x rand elk en het R{2} oor.\",\"{0} bokse is dieselfde gepak: elkeen het x appels en {1} pere. Daar is {2} vrugte.\",\"Getallesin\",\"{0} gelyke dele van x, en dan word {1} bygetel.\",\"Jy begin met {1} en neem {0} gelyke dele van x weg.\",\"Elke boks het x + {1} vrugte, en daar is {0} bokse. Gebruik hakies.\",\"{0} − {1}, dan ÷ {2}\",\"Jy het {1} − {0} uitgegee. Deel dit deur {2}.\",\"Een boks het {0} ÷ {2} vrugte. Dan − {1}.\",\"Reg! {0} is waar as x = {1}.\"]}), document.getElementById('g7-s1404')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Sê altyd waarvoor die letter staan, met die eenheid: “Laat x die prys van een pen in rand wees.”</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "'n Getal plus 14 is 33. Watter getallesin sê dit?",
     "options": [
      "x − 14 = 33",
      "14x = 33",
      "x + 14 = 33",
      "x + 33 = 14"
     ],
     "answer": 2,
     "topic": "Skryf getallesinne"
    },
    {
     "type": "mc",
     "text": "5 gelyke bokse weeg 40 kg. Watter getallesin sê dit as een boks x kg weeg?",
     "options": [
      "x ÷ 5 = 40",
      "5x = 40",
      "40x = 5",
      "x + 5 = 40"
     ],
     "answer": 1,
     "topic": "Skryf getallesinne"
    },
    {
     "type": "input",
     "text": "4 kaartjies en R30 vir parkering kos R270. Wat kos een kaartjie, in rand?",
     "answer": "60",
     "topic": "Skryf getallesinne"
    },
    {
     "type": "mc",
     "text": "Watter storie hoort by x ÷ 6 = 12?",
     "options": [
      "6 maats deel x lekkers en kry 12 elk",
      "6 sakkies het x lekkers elk, 12 altesaam",
      "Jy het x lekkers en eet 6; 12 is oor",
      "12 maats deel 6 lekkers"
     ],
     "answer": 0,
     "topic": "Skryf getallesinne"
    },
    {
     "type": "input",
     "text": "'n Kers is 24 cm lank en brand elke uur 3 cm af. Ná hoeveel uur is dit 9 cm lank?",
     "answer": "5",
     "topic": "Skryf getallesinne"
    },
    {
     "type": "mc",
     "text": "'n Reghoek is 4,5 cm lank en 2 cm breed. Watter getallesin gee sy oppervlakte?",
     "options": [
      "4,5 × 2 = 9",
      "2 × (4,5 + 2) = 13",
      "4,5 + 2 = 6,5",
      "4,5 ÷ 2 = 2,25"
     ],
     "answer": 0,
     "topic": "Skryf getallesinne"
    },
    {
     "type": "input",
     "text": "Lebo is x jaar oud. Haar pa is 4 keer so oud. Saam is hulle 60. Hoe oud is haar pa?",
     "answer": "48",
     "topic": "Skryf getallesinne"
    },
    {
     "type": "input",
     "text": "Twee getalle verskil met 8 en hulle som is 50. Wat is die grootste getal?",
     "answer": "29",
     "topic": "Skryf getallesinne"
    }
   ]
  },
  {
   "id": 1405,
   "chapter": 14,
   "name": "Los getallesinne op",
   "fullName": "Los op deur inspeksie en deur probeer en verbeter",
   "lesson": {
    "heading": "Los op deur inspeksie en deur probeer en verbeter",
    "sub": "Hoofstuk 14 · Onderwerp 5",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/owl.webp\" srcset=\"/assets/stickers/owl@2x.webp 2x\" alt=\"\"><p>x + 4 = 7. Jy kan die antwoord dadelik sien: x is 3. Dit is om deur <strong>inspeksie</strong> op te los. As jy dit nie kan sien nie, probeer 'n getal, toets dit en <strong>verbeter</strong> dit.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Inspeksie: vra 'n vraag</div><p><strong>x + 4 = 7:</strong> wat plus 4 is 7? x = 3<br><strong>2x = 30:</strong> 2 keer wat is 30? x = 15<br><strong>3x + 5 = 26:</strong> bedek 3x met jou hand. Wat plus 5 is 26? Dit is 21. Nou, 3 keer wat is 21? x = 7<br><strong>x² = 49:</strong> wat keer homself is 49? x = 7</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Probeer en verbeter</div><p>Los x² + x = 72 op.<div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Probeer x</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">x² + x</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">Uitslag</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">5</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">25 + 5 = 30</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">te klein</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">9</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">81 + 9 = 90</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">te groot</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">8</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">64 + 8 = 72</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">✓</td></tr></table></div>So x = 8.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Toets altyd</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Los 60 ÷ x = 12 op.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>60 gedeel deur wat is 12? x = 5</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Toets: 60 ÷ 5 = 12 ✓</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Watter soort getal mag x wees?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>2x = 7 het geen antwoord as x 'n natuurlike getal (1, 2, 3 …) moet wees nie.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>As breuke toegelaat word, is x = <span style=\"white-space:nowrap;font-weight:800\">3<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span></span>, want 2 × <span style=\"white-space:nowrap;font-weight:800\">3<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span></span> = 7.</span></div></div><div class=\"g4-sim\" id=\"g7-s1405\"><h4>🎮 Vind die geheime getal</h4><p class=\"how\">Watter getal maak elke sin waar? Elke sin het sy eie x.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const a = rnd(4, 30), b = rnd(8, 40), m = rnd(2, 9), x = rnd(3, 12), c = rnd(2, 20), e = rnd(0, 2) ? 2 : 3, z = e === 2 ? rnd(3, 12) : rnd(2, 5), k = rnd(1, 9); return { k: a + '-' + x, a, b, m, x, c, e, z, K: k, A: a + b, B: m * x + c, C: z ** e + k, w: [a * 100, x * 100, z * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"show\":{\"__fn\":\"(d, L) => ['x + ' + d.b + ' = ' + d.A, d.m + 'x + ' + d.c + ' = ' + d.B, (d.e === 2 ? 'x² + ' : 'x³ + ') + d.K + ' = ' + d.C].map((s, i) => L.inp(i, '<strong>' + s + '</strong>', '', 80)).join('')\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(0, d.b, d.A) : i === 1 ? L.f(1, d.c, d.B, d.m) : L.f(d.e, d.K, d.C)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(4, d.a, d.x, d.z)\"},\"ask\":\"Die antwoorde is natuurlike getalle.\",\"t\":[\"Wat plus {0} is {1}?\",\"Wat plus {0} is {1}? Dit is {2}x. Deel dan deur {2}.\",\"Wat plus {0} is {1}? Watter getal keer homself gee dit?\",\"Wat plus {0} is {1}? Watter getal gee dit as jy dit drie keer skryf en vermenigvuldig?\",\"Reg! x is {0}, {1} en {2}.\"]}), document.getElementById('g7-s1405')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Sit jou antwoord terug in die getallesin. As albei kante gelyk is, is jy reg.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Los op: x + 19 = 45",
     "answer": "26",
     "altAnswers": [
      "x = 26"
     ],
     "topic": "Los getallesinne op"
    },
    {
     "type": "mc",
     "text": "Los op: 9x = 63",
     "options": [
      "x = 54",
      "x = 72",
      "x = 567",
      "x = 7"
     ],
     "answer": 3,
     "topic": "Los getallesinne op"
    },
    {
     "type": "input",
     "text": "Los op: 4x − 6 = 30",
     "answer": "9",
     "altAnswers": [
      "x = 9"
     ],
     "topic": "Los getallesinne op"
    },
    {
     "type": "input",
     "text": "Los op: x² = 121, waar x 'n natuurlike getal is",
     "answer": "11",
     "altAnswers": [
      "x = 11"
     ],
     "topic": "Los getallesinne op"
    },
    {
     "type": "mc",
     "text": "Los op: x ÷ 8 + 3 = 10",
     "options": [
      "x = 104",
      "x = 7",
      "x = 56",
      "x = 80"
     ],
     "answer": 2,
     "topic": "Los getallesinne op"
    },
    {
     "type": "input",
     "text": "Los op: x³ + 4 = 68",
     "answer": "4",
     "altAnswers": [
      "x = 4"
     ],
     "topic": "Los getallesinne op"
    },
    {
     "type": "mc",
     "text": "Watter getallesin het geen antwoord as x 'n natuurlike getal moet wees nie?",
     "options": [
      "x² = 36",
      "2x = 11",
      "x + 7 = 15",
      "3x = 15"
     ],
     "answer": 1,
     "topic": "Los getallesinne op"
    },
    {
     "type": "input",
     "text": "Gebruik probeer en verbeter om x² + 3x = 180 op te los.",
     "answer": "12",
     "altAnswers": [
      "x = 12"
     ],
     "topic": "Los getallesinne op"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 14,
  "chapterName": "Algebraïese Uitdrukkings en Getallesinne",
  "topics": [
   {
    "name": "Veranderlikes en konstantes",
    "questions": [
     {
      "num": "1",
      "text": "Skryf sonder × waar jy kan.",
      "parts": [
       {
        "label": "a)",
        "text": "8 × p",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "a × b × 4",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "t × t + 6",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "1 × m",
        "marks": 1
       }
      ]
     },
     {
      "num": "2",
      "text": "'n Gimnasium kos K = 150 + 20v rand per maand vir v besoeke.",
      "parts": [
       {
        "label": "a)",
        "text": "Watter letters is veranderlikes?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Wat beteken die 20?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Wat kos 'n maand met 8 besoeke?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Skryf uitdrukkings",
    "questions": [
     {
      "num": "3",
      "text": "Skryf 'n uitdrukking.",
      "parts": [
       {
        "label": "a)",
        "text": "12 meer as k",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "k gedeel deur 12",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "drie keer k, minus 8",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "tel 1 by k, vermenigvuldig dan met homself",
        "marks": 2
       }
      ]
     },
     {
      "num": "4",
      "text": "'n Volwassene betaal a rand en 'n kind betaal c rand om 'n park binne te gaan.",
      "parts": [
       {
        "label": "a)",
        "text": "Skryf 'n uitdrukking vir 2 volwassenes en 3 kinders.",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Wat betaal hulle as a = 60 en c = 25?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "Wat sê die uitdrukking 10c + 50 vir jou?",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Vervanging",
    "questions": [
     {
      "num": "5",
      "text": "Vind die waarde as p = 6 en q = 2.",
      "parts": [
       {
        "label": "a)",
        "text": "5p + 3q",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "pq + 7",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "p² − q³",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "p ÷ q + <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span>",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "Afstand = spoed × tyd, of d = st.",
      "parts": [
       {
        "label": "a)",
        "text": "Vind d as s = 80 km/h en t = 2,5 h.",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Skryf die tabel oor en voltooi dit vir s = 15.<div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">t</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">2</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">3</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">4</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">d</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\"> </td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\"> </td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\"> </td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\"> </td></tr></table></div>",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Skryf getallesinne",
    "questions": [
     {
      "num": "7",
      "text": "Skryf 'n getallesin met x. Los dit dan op.",
      "parts": [
       {
        "label": "a)",
        "text": "Die helfte van 'n getal is 37.",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "8 gelyke teëls maak 'n ry van 2 m (200 cm).",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "Jy spaar R45 per week en het reeds R120. Wanneer het jy R480?",
        "marks": 3
       }
      ]
     },
     {
      "num": "8",
      "text": "Skryf 'n storie vir 5x + 10 = 85 en los dit op.",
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
    "name": "Los getallesinne op",
    "questions": [
     {
      "num": "9",
      "text": "Los deur inspeksie op en toets.",
      "parts": [
       {
        "label": "a)",
        "text": "x − 17 = 25",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "7x + 2 = 51",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "100 ÷ x = 25",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "0,5x = 8",
        "marks": 2
       }
      ]
     },
     {
      "num": "10",
      "text": "Gebruik probeer en verbeter. Maak 'n tabel.",
      "parts": [
       {
        "label": "a)",
        "text": "x² − x = 110",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "x³ + x = 222",
        "marks": 3
       }
      ]
     },
     {
      "num": "11",
      "text": "y = x² + 1",
      "parts": [
       {
        "label": "a)",
        "text": "Vind y as x = 3.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Vind x as y = 170.",
        "marks": 2
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 14,
  "chapterName": "Hoofstuk 14 — Algebraïese Uitdrukkings en Getallesinne",
  "topics": [
   {
    "name": "Veranderlikes en konstantes",
    "answers": [
     {
      "num": "Q1a",
      "ans": "8p",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "4ab",
      "note": ""
     },
     {
      "num": "Q1c",
      "ans": "t² + 6",
      "note": ""
     },
     {
      "num": "Q1d",
      "ans": "m",
      "note": ""
     },
     {
      "num": "Q2a",
      "ans": "K en v",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "Elke besoek kos R20.",
      "note": ""
     },
     {
      "num": "Q2c",
      "ans": "R310",
      "note": "150 + 20 × 8 = 310"
     }
    ]
   },
   {
    "name": "Skryf uitdrukkings",
    "answers": [
     {
      "num": "Q3a",
      "ans": "k + 12",
      "note": ""
     },
     {
      "num": "Q3b",
      "ans": "k ÷ 12",
      "note": ""
     },
     {
      "num": "Q3c",
      "ans": "3k − 8",
      "note": ""
     },
     {
      "num": "Q3d",
      "ans": "(k + 1)²",
      "note": ""
     },
     {
      "num": "Q4a",
      "ans": "2a + 3c",
      "note": ""
     },
     {
      "num": "Q4b",
      "ans": "R195",
      "note": "2 × 60 + 3 × 25 = 195"
     },
     {
      "num": "Q4c",
      "ans": "Byvoorbeeld: 10 kinders en R50 ekstra, soos parkering",
      "note": ""
     }
    ]
   },
   {
    "name": "Vervanging",
    "answers": [
     {
      "num": "Q5a",
      "ans": "36",
      "note": "5 × 6 + 3 × 2 = 36"
     },
     {
      "num": "Q5b",
      "ans": "19",
      "note": "6 × 2 + 7 = 19"
     },
     {
      "num": "Q5c",
      "ans": "28",
      "note": "36 − 8 = 28"
     },
     {
      "num": "Q5d",
      "ans": "<span style=\"white-space:nowrap;font-weight:800\">3<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span></span>",
      "note": "6 ÷ 2 + <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> = <span style=\"white-space:nowrap;font-weight:800\">3<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span></span>"
     },
     {
      "num": "Q6a",
      "ans": "200 km",
      "note": "80 × 2,5 = 200"
     },
     {
      "num": "Q6b",
      "ans": "15; 30; 45; 60",
      "note": ""
     }
    ]
   },
   {
    "name": "Skryf getallesinne",
    "answers": [
     {
      "num": "Q7a",
      "ans": "x ÷ 2 = 37; x = 74",
      "note": ""
     },
     {
      "num": "Q7b",
      "ans": "8x = 200; x = 25 cm",
      "note": ""
     },
     {
      "num": "Q7c",
      "ans": "45x + 120 = 480; 8 weke",
      "note": "480 − 120 = 360; 360 ÷ 45 = 8"
     },
     {
      "num": "Q8",
      "ans": "x = 15",
      "note": "85 − 10 = 75; 75 ÷ 5 = 15"
     }
    ]
   },
   {
    "name": "Los getallesinne op",
    "answers": [
     {
      "num": "Q9a",
      "ans": "x = 42",
      "note": "42 − 17 = 25"
     },
     {
      "num": "Q9b",
      "ans": "x = 7",
      "note": "7 × 7 + 2 = 51"
     },
     {
      "num": "Q9c",
      "ans": "x = 4",
      "note": "100 ÷ 4 = 25"
     },
     {
      "num": "Q9d",
      "ans": "x = 16",
      "note": "0,5 × 16 = 8"
     },
     {
      "num": "Q10a",
      "ans": "x = 11",
      "note": "11 × 11 − 11 = 110"
     },
     {
      "num": "Q10b",
      "ans": "x = 6",
      "note": "216 + 6 = 222"
     },
     {
      "num": "Q11a",
      "ans": "10",
      "note": "3 × 3 + 1 = 10"
     },
     {
      "num": "Q11b",
      "ans": "13",
      "note": "170 − 1 = 169 = 13 × 13"
     }
    ]
   }
  ]
 }
});
