// Math Magician — Grade 6, Chapter 17 (Finansiële Wiskunde) — Afrikaans
// Generated from one bilingual source (scripts/math-gr6/gen_ch17.js); edit both languages there.
MathMagician.registerChapter(17, {
 "topics": [
  {
   "id": 1701,
   "chapter": 17,
   "name": "Rekeninge en kleingeld",
   "fullName": "Werk met rand en sent",
   "lesson": {
    "heading": "Werk met rand en sent",
    "sub": "Hoofstuk 17 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/milk.webp\" srcset=\"/assets/stickers/milk@2x.webp 2x\" alt=\"\"><p>Jy betaal met 'n R200-noot. Die kasregister sê die totaal is R146,85. Is jou kleingeld reg? As jy met geld kan werk, kan niemand jou kul nie.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Rand en sent is desimale</div><p>R1 = 100c, so 1c = R0,01.<br>7 rand en 5 sent is <strong>R7,05</strong>, nie R7,5 nie.<br>350c = <strong>R3,50</strong>. Ons skryf altyd twee plekke na die komma vir sent.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Lees 'n kasstrokie</div><p><table style=\"border-collapse:collapse;margin:8px auto;width:100%;max-width:320px;border:1.5px dashed currentColor\"><tr style=\"\"><td style=\"padding:6px 10px;\">3 × melk teen R18,50</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R55,50</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">2 × brood teen R16,99</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R33,98</td></tr><tr style=\"font-weight:800;border-top:1.5px solid currentColor\"><td style=\"padding:6px 10px;\">Totaal</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R89,48</td></tr><tr style=\"font-weight:800;border-top:1.5px solid currentColor\"><td style=\"padding:6px 10px;\">Betaal</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R100</td></tr><tr style=\"font-weight:800;border-top:1.5px solid currentColor\"><td style=\"padding:6px 10px;\">Kleingeld</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R10,52</td></tr></table>Totaal = 55,50 + 33,98 = 89,48<br>Kleingeld = geld betaal − totaal = 100,00 − 89,48 = <strong>R10,52</strong></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Maklike manier vir pryse soos R16,99</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Bereken 4 × R16,99.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>R16,99 is 1c minder as R17.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>4 × 17 = 68, en 4 × 1c = 4c te veel.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>R68,00 − R0,04 = R67,96</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Deel rand: 8 appels kos R62. Wat kos een?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Verander die rand na sent: R62 = 6 200c.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">6 200 ÷ 8 = 775</span>, so een appel kos 775c.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Verander terug na rand: <strong>R7,75</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Vir 3 appels vermenigvuldig jy: <span class=\"math\">3 × 775c = 2 325c = R23,25</span>.</span></div></div><div class=\"g4-sim\" id=\"g6-s1701\"><h4>🎮 Voltooi die kasstrokie</h4><p class=\"how\">Bereken elke lyn, dan die totaal en die kleingeld. Jy mag papier gebruik.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"gen\":{\"__fn\":\"rnd => { const P = () => rnd(6, 45) * 100 + [0, 25, 50, 75, 95, 99][rnd(0, 5)]; let a, b, m, n, t; do { a = rnd(0, 5); b = rnd(0, 5); m = rnd(2, 6); n = rnd(2, 5); } while (a === b); const p = P(), r = P(); t = m * p + n * r; const pay = (Math.floor(t / 10000) + 1) * 10000; return { k: a + '-' + b, a, b, m, n, p, r, t, pay, w: [m * p, n * r, t, pay - t] }; }\"},\"R\":{\"__fn\":\"c => { const s = 'R' + String(Math.floor(c / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '); return c % 100 ? s + ',' + String(c % 100).padStart(2, '0') : s; }\"},\"slip\":{\"__fn\":\"(rows, bold, w) => '<table style=\\\"border-collapse:collapse;margin:8px auto;width:100%;max-width:' + (w || 320) + 'px;border:1.5px dashed currentColor\\\">' + rows.map((r, i) => '<tr style=\\\"' + (i >= rows.length - (bold || 0) ? 'font-weight:800;border-top:1.5px solid currentColor' : '') + '\\\">' + r.map((c, j) => '<td style=\\\"padding:6px 10px;' + (j ? 'text-align:right;white-space:nowrap' : '') + '\\\">' + c + '</td>').join('') + '</tr>').join('') + '</table>'\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"it\":[\"brode\",\"liter melk\",\"koekies seep\",\"sakke rys\",\"koeldranke\",\"pakkies koekies\"],\"show\":{\"__fn\":\"(x, L) => L.slip([[x.m + ' ' + L.it[x.a], L.R(x.p) + ' elk'], [x.n + ' ' + L.it[x.b], L.R(x.r) + ' elk'], ['Jy betaal met', L.R(x.pay)]], 1) + L.inp(0, x.m + ' × ' + L.R(x.p) + ' = R', '', 100) + L.inp(1, x.n + ' × ' + L.R(x.r) + ' = R', '', 100) + L.inp(2, 'Totaal: R', '', 100) + L.inp(3, 'Kleingeld: R', '', 100)\"},\"ask\":\"Tik sent na 'n komma, soos 12,50.\",\"err\":{\"__fn\":\"(i, x, L) => [0, 1].includes(i) ? 'Vermenigvuldig eers die rand, dan die sent. Tel dan op. Onthou: 100c = R1.' : i === 2 ? 'Die lyne is reg. Tel hulle op. Skryf die kommas onder mekaar.' : 'Die totaal is reg. Kleingeld = ' + L.R(x.pay) + ' − die totaal.'\"},\"ok\":{\"__fn\":\"(x, L) => 'Reg! Totaal ' + L.R(x.t) + ', kleingeld ' + L.R(x.pay - x.t) + '.'\"}}), document.getElementById('g6-s1701')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Skat voordat jy betaal: rond elke prys af tot die naaste rand. As die kasregister ver van jou skatting is, vra.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Skryf 9 rand en 5 sent.",
     "options": [
      "R9,05",
      "R95",
      "R9,50",
      "R9,5"
     ],
     "answer": 0,
     "topic": "Rekeninge en kleingeld"
    },
    {
     "type": "input",
     "text": "Hoeveel is 1 260c in rand?",
     "answer": "R12,60",
     "altAnswers": [
      "12,60",
      "12,6"
     ],
     "topic": "Rekeninge en kleingeld"
    },
    {
     "type": "input",
     "text": "Jy koop 'n pen vir R8,75 en 'n liniaal vir R11,50. Wat is die totaal?",
     "answer": "R20,25",
     "altAnswers": [
      "20,25"
     ],
     "topic": "Rekeninge en kleingeld"
    },
    {
     "type": "input",
     "text": "Jy betaal R63,40 met 'n R100-noot. Hoeveel kleingeld kry jy?",
     "answer": "R36,60",
     "altAnswers": [
      "36,60",
      "36,6"
     ],
     "topic": "Rekeninge en kleingeld"
    },
    {
     "type": "mc",
     "text": "Wat kos 5 pakkies skyfies teen R7,99?",
     "options": [
      "R35,95",
      "R39,99",
      "R40,05",
      "R39,95"
     ],
     "answer": 3,
     "topic": "Rekeninge en kleingeld"
    },
    {
     "type": "input",
     "text": "4 koeldranke kos R58. Wat kos 7 koeldranke?",
     "answer": "R101,50",
     "altAnswers": [
      "101,50",
      "101,5"
     ],
     "topic": "Rekeninge en kleingeld"
    },
    {
     "type": "mc",
     "text": "'n Kasstrokie wys R24,99; R13,49 en R41,99. Watter een is die beste skatting van die totaal?",
     "options": [
      "R60",
      "R70",
      "R80",
      "R100"
     ],
     "answer": 2,
     "topic": "Rekeninge en kleingeld"
    },
    {
     "type": "input",
     "text": "Naledi het R150. Naledi koop 3 oefeningboeke teen R12,50 elk en 'n skooltas vir R89,95. Hoeveel geld bly oor?",
     "answer": "R22,55",
     "altAnswers": [
      "22,55"
     ],
     "topic": "Rekeninge en kleingeld"
    }
   ]
  },
  {
   "id": 1702,
   "chapter": 17,
   "name": "Wins en verlies",
   "fullName": "Bedryf 'n klein besigheid: wins en verlies",
   "lesson": {
    "heading": "Bedryf 'n klein besigheid: wins en verlies",
    "sub": "Hoofstuk 17 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/dough.webp\" srcset=\"/assets/stickers/dough@2x.webp 2x\" alt=\"\"><p>Aya verkoop vetkoek op markdag. Mense betaal altesaam R360. Het Aya R360 gemaak? Nee! Aya moet eers die geld vir die meel, die olie en die suiker aftrek.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die belangrike woorde</div><p><strong>Kosprys</strong>: wat jy betaal om dit te koop of te maak.<br><strong>Verkoopprys</strong>: wat die klant jou betaal.<br><strong>Inkomste</strong>: al die geld wat inkom.<br>Inkomste meer as koste → <strong>wins</strong> = inkomste − koste<br>Inkomste minder as koste → <strong>verlies</strong> = koste − inkomste<br>Inkomste gelyk aan koste → jy <strong>breek gelyk</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Markdag</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><table style=\"border-collapse:collapse;margin:8px auto;width:100%;max-width:320px;border:1.5px dashed currentColor\"><tr style=\"\"><td style=\"padding:6px 10px;\">Meel</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R48,50</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Olie</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R62,00</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Suiker en gis</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R29,50</td></tr><tr style=\"font-weight:800;border-top:1.5px solid currentColor\"><td style=\"padding:6px 10px;\">Totale koste</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R140</td></tr></table></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Aya maak 80 vetkoeke en verkoop dit teen R4,50 elk.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Inkomste: 80 × 4,50 = 360</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Wins: 360 − 140 = R220</span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>Koste van een vetkoek: 140 ÷ 80 = R1,75. Wins op een: 4,50 − 1,75 = R2,75.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Wins van 25%</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Jy koop 'n speelding vir R60. Jy wil 'n wins van 25% van die kosprys maak.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Wins: 25% van 60 = 60 ÷ 4 = 15</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Verkoopprys: 60 + 15 = R75</span></div></div><div class=\"g4-sim\" id=\"g6-s1702\"><h4>🎮 Die markstalletjie</h4><p class=\"how\">Jy verkoop alles. Maak jy 'n wins of 'n verlies? Hoeveel?</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"gen\":{\"__fn\":\"rnd => { const i = rnd(0, 3), n = [10, 12, 20, 24, 25, 30, 40, 50][rnd(0, 7)], c = rnd(8, 40) * 25, up = !!rnd(0, 2), s = up ? c + rnd(1, 10) * 25 : c - rnd(1, 5) * 25; return { k: n + '' + i, i, n, cost: n * c, s, w: [n * s, up ? 100 : 200, n * Math.abs(s - c)] }; }\"},\"R\":{\"__fn\":\"c => { const s = 'R' + String(Math.floor(c / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '); return c % 100 ? s + ',' + String(c % 100).padStart(2, '0') : s; }\"},\"slip\":{\"__fn\":\"(rows, bold, w) => '<table style=\\\"border-collapse:collapse;margin:8px auto;width:100%;max-width:' + (w || 320) + 'px;border:1.5px dashed currentColor\\\">' + rows.map((r, i) => '<tr style=\\\"' + (i >= rows.length - (bold || 0) ? 'font-weight:800;border-top:1.5px solid currentColor' : '') + '\\\">' + r.map((c, j) => '<td style=\\\"padding:6px 10px;' + (j ? 'text-align:right;white-space:nowrap' : '') + '\\\">' + c + '</td>').join('') + '</tr>').join('') + '</table>'\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"sel\":{\"__fn\":\"(i, t, opts) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><select class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" style=\\\"width:auto;min-width:92px;padding:8px 4px\\\"><option value=\\\"\\\">?</option>' + opts.map((o, k) => '<option value=\\\"' + (k + 1) + '\\\">' + o + '</option>').join('') + '</select></label>'\"},\"it\":[\"samoesas\",\"vetkoeke\",\"armbande\",\"sleutelhouers\"],\"show\":{\"__fn\":\"(x, L) => L.slip([['Jy koop ' + x.n + ' ' + L.it[x.i] + ' vir', L.R(x.cost)], ['Jy verkoop elkeen vir', L.R(x.s)]]) + L.inp(0, 'Inkomste: R', '', 100) + L.sel(1, 'Wins of verlies?', ['wins', 'verlies']) + L.inp(2, 'Hoeveel? R', '', 100)\"},\"ask\":\"Begin met die geld wat inkom.\",\"err\":{\"__fn\":\"(i, x, L) => ['Inkomste = ' + x.n + ' × ' + L.R(x.s) + '.', 'Vergelyk die inkomste met die koste. Watter een is meer?', 'Trek die kleiner bedrag van die groter bedrag af.'][i]\"},\"ok\":{\"__fn\":\"(x, L) => 'Reg! Inkomste ' + L.R(x.w[0]) + ', ' + (x.w[1] === 100 ? 'wins ' : 'verlies ') + L.R(x.w[2]) + '.'\"}}), document.getElementById('g6-s1702')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Moenie die klein kostes vergeet nie: sakkies, vervoer, en die gas vir die stoof. Dit maak jou wins kleiner.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Jy koop 'n bal vir R80 en verkoop dit vir R95. Wat het gebeur?",
     "options": [
      "'n wins van R175",
      "'n wins van R15",
      "'n verlies van R15",
      "'n wins van R95"
     ],
     "answer": 1,
     "topic": "Wins en verlies"
    },
    {
     "type": "input",
     "text": "Die koste is R240 en die inkomste is R195. Hoeveel is die verlies?",
     "answer": "R45",
     "altAnswers": [
      "45"
     ],
     "topic": "Wins en verlies"
    },
    {
     "type": "input",
     "text": "Jy verkoop 30 kolwyntjies teen R6,50 elk. Wat is jou inkomste?",
     "answer": "R195",
     "altAnswers": [
      "195"
     ],
     "topic": "Wins en verlies"
    },
    {
     "type": "input",
     "text": "'n Boks met 24 koeldranke kos R228. Jy verkoop elkeen vir R12. Wat is die totale wins?",
     "answer": "R60",
     "altAnswers": [
      "60"
     ],
     "topic": "Wins en verlies"
    },
    {
     "type": "mc",
     "text": "Jy koop 10 pette vir R450. Teen watter prys moet jy elke pet verkoop om gelyk te breek?",
     "options": [
      "R40",
      "R45",
      "R55",
      "R4,50"
     ],
     "answer": 1,
     "topic": "Wins en verlies"
    },
    {
     "type": "input",
     "text": "Jy maak 'n lamp vir R120. Jy wil 'n wins van 25% van die kosprys maak. Wat moet die verkoopprys wees?",
     "answer": "R150",
     "altAnswers": [
      "150"
     ],
     "topic": "Wins en verlies"
    },
    {
     "type": "mc",
     "text": "Stalletjie A koop vir R200 en verkoop vir R260. Stalletjie B koop vir R500 en verkoop vir R550. Wat is waar?",
     "options": [
      "Stalletjie A maak R10 meer wins.",
      "Albei maak dieselfde wins.",
      "Stalletjie B maak 'n verlies.",
      "Stalletjie B maak R10 meer wins."
     ],
     "answer": 0,
     "topic": "Wins en verlies"
    },
    {
     "type": "input",
     "text": "Ben koop 50 piesangs vir R75 en verkoop 42 daarvan teen R2,50 elk. Die ander word sleg. Hoeveel is die wins?",
     "answer": "R30",
     "altAnswers": [
      "30"
     ],
     "topic": "Wins en verlies"
    }
   ]
  },
  {
   "id": 1703,
   "chapter": 17,
   "name": "Begrotings, spaar en rente",
   "fullName": "Begrotings, spaar en rente",
   "lesson": {
    "heading": "Begrotings, spaar en rente",
    "sub": "Hoofstuk 17 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/bicycle.webp\" srcset=\"/assets/stickers/bicycle@2x.webp 2x\" alt=\"\"><p>'n Fiets kos R1&nbsp;800. Jy verdien R400 per maand om karre te was. As jy net uitgee, sal jy nooit genoeg hê nie. 'n <strong>Begroting</strong> is 'n plan vir jou geld, en dit help jou om te spaar.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 'n Begroting</div><p><table style=\"border-collapse:collapse;margin:8px auto;width:100%;max-width:320px;border:1.5px dashed currentColor\"><tr style=\"\"><td style=\"padding:6px 10px;\">Inkomste</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R400</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Vervoer (20%)</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R80</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Geskenke en pret (30%)</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R120</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Spaar (50%)</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R200</td></tr></table><strong>Inkomste</strong> is geld wat inkom. <strong>Uitgawes</strong> is wat jy uitgee.<br>Die persentasies moet 100% maak: 20 + 30 + 50 = 100.<br>Kontroleer die rand ook: 80 + 120 + 200 = 400.<br>As die uitgawes meer as die inkomste is, is daar 'n <strong>tekort</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Rente</div><p><strong>Rente</strong> is ekstra geld omdat iemand se geld gebruik word.<br>Wanneer jy <strong>spaar</strong>, betaal die bank rente <strong>aan jou</strong>.<br>Wanneer jy <strong>leen</strong> ('n lening), betaal <strong>jy</strong> rente.<br>Rente van 5% vir 'n jaar op R600: 10% is R60, so 5% is <strong>R30</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Hoe lank moet jy spaar?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Die fiets kos R1 800. Jy spaar R200 per maand.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>1 800 ÷ 200 = 9</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Jy moet 9 maande lank spaar.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Leen of spaar?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Jy leen R500 vir 'n jaar. Die rente is 20%.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Rente: 500 ÷ 5 = 100</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Jy betaal 500 + 100 = R600 terug.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>As jy wag en spaar, betaal jy net R500.</span></div></div><div class=\"g4-sim\" id=\"g6-s1703\"><h4>🎮 Beplan die begroting</h4><p class=\"how\">Verdeel die inkomste. Wat oorbly, word gespaar.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"gen\":{\"__fn\":\"rnd => { const a = [20, 25, 30, 35, 40][rnd(0, 4)]; let b; do b = [10, 15, 20, 25, 30, 35][rnd(0, 5)]; while (a === b); const M = rnd(2, 20) * 200, c = 100 - a - b; return { k: a + '-' + b, a, b, c, M, w: [a * M, b * M, c * 100, c * M] }; }\"},\"R\":{\"__fn\":\"c => { const s = 'R' + String(Math.floor(c / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '); return c % 100 ? s + ',' + String(c % 100).padStart(2, '0') : s; }\"},\"slip\":{\"__fn\":\"(rows, bold, w) => '<table style=\\\"border-collapse:collapse;margin:8px auto;width:100%;max-width:' + (w || 320) + 'px;border:1.5px dashed currentColor\\\">' + rows.map((r, i) => '<tr style=\\\"' + (i >= rows.length - (bold || 0) ? 'font-weight:800;border-top:1.5px solid currentColor' : '') + '\\\">' + r.map((c, j) => '<td style=\\\"padding:6px 10px;' + (j ? 'text-align:right;white-space:nowrap' : '') + '\\\">' + c + '</td>').join('') + '</tr>').join('') + '</table>'\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"show\":{\"__fn\":\"(x, L) => L.slip([['Inkomste vir die maand', L.R(x.M * 100)]], 1) + L.inp(0, 'Vervoer: ' + x.a + '% = R', '', 100) + L.inp(1, 'Kos: ' + x.b + '% = R', '', 100) + L.inp(2, 'Spaar: hoeveel %?', '%', 80) + L.inp(3, 'Spaar: R', '', 100)\"},\"ask\":\"Die inkomste is 100%.\",\"err\":{\"__fn\":\"(i, x, L) => i < 2 ? (p => p % 10 && p !== 25 ? 'Bepaal 10% van ' + L.R(x.M * 100) + '. 5% is die helfte daarvan. Bou ' + p + '%.' : p === 25 ? '25% is \\\\'n kwart. Deel deur 4.' : 'Bepaal 10% van ' + L.R(x.M * 100) + '. Vermenigvuldig dan met ' + p / 10 + '.')(i ? x.b : x.a) : i === 2 ? 'Tel die twee persentasies op. Trek dit van 100 af.' : 'Trek die vervoer en die kos van die inkomste af.'\"},\"ok\":{\"__fn\":\"(x, L) => 'Reg! ' + L.R(x.w[0]) + ' + ' + L.R(x.w[1]) + ' + ' + L.R(x.w[3]) + ' = ' + L.R(x.M * 100)\"}}), document.getElementById('g6-s1703')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Spaar eers, gee later uit. Bêre jou spaargeld op die dag wat jy jou geld kry.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Wat is 'n begroting?",
     "options": [
      "geld wat jy leen",
      "die prys van iets",
      "'n soort banknoot",
      "'n plan vir jou geld"
     ],
     "answer": 3,
     "topic": "Begrotings, spaar en rente"
    },
    {
     "type": "input",
     "text": "Jou inkomste is R350. Jou uitgawes is R275. Hoeveel kan jy spaar?",
     "answer": "R75",
     "altAnswers": [
      "75"
     ],
     "topic": "Begrotings, spaar en rente"
    },
    {
     "type": "input",
     "text": "'n Gesin verdien R12 000. Hulle gee 30% aan die huis uit. Hoeveel is dit?",
     "answer": "R3 600",
     "altAnswers": [
      "3600"
     ],
     "topic": "Begrotings, spaar en rente"
    },
    {
     "type": "input",
     "text": "Jy spaar R45 per week. Hoeveel weke neem dit om R630 te spaar?",
     "answer": "14",
     "topic": "Begrotings, spaar en rente"
    },
    {
     "type": "mc",
     "text": "Jy sit R800 in die bank. Die rente is 5% vir die jaar. Hoeveel rente kry jy?",
     "options": [
      "R400",
      "R5",
      "R40",
      "R80"
     ],
     "answer": 2,
     "topic": "Begrotings, spaar en rente"
    },
    {
     "type": "input",
     "text": "Rui leen R300 en moet 10% rente betaal. Hoeveel moet Rui terugbetaal?",
     "answer": "R330",
     "altAnswers": [
      "330"
     ],
     "topic": "Begrotings, spaar en rente"
    },
    {
     "type": "mc",
     "text": "Inkomste R500. Vervoer R180, kos R210, lugtyd R150. Wat is waar?",
     "options": [
      "Daar is 'n tekort van R540.",
      "Niks bly oor nie en niks is kort nie.",
      "Daar is 'n tekort van R40.",
      "R40 bly oor."
     ],
     "answer": 2,
     "topic": "Begrotings, spaar en rente"
    },
    {
     "type": "input",
     "text": "Tumi verdien R600 per maand en spaar 35% daarvan. Hoeveel maande neem dit om R1 470 te spaar?",
     "answer": "7",
     "topic": "Begrotings, spaar en rente"
    }
   ]
  },
  {
   "id": 1704,
   "chapter": 17,
   "name": "Afslag, BTW en beste kopie",
   "fullName": "Afslag, BTW en beste kopie",
   "lesson": {
    "heading": "Afslag, BTW en beste kopie",
    "sub": "Hoofstuk 17 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/leather-shoe.webp\" srcset=\"/assets/stickers/leather-shoe@2x.webp 2x\" alt=\"\"><p>Winkel A: skoene R400, 25% afslag. Winkel B: dieselfde skoene R380, R60 afslag. Watter winkel is goedkoper? Die grootste bord is nie altyd die beste prys nie.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Afslag</div><p><strong>Afslag</strong> maak die prys laer.<br>R400 met 25% afslag:<br>Afslag: 25% van 400 = 400 ÷ 4 = R100<br>Jy betaal: 400 − 100 = <strong>R300</strong><svg viewBox=\"0 0 400 100\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><rect x=\"14\" y=\"30\" width=\"279\" height=\"42\" fill=\"#f59e0b\"/><line x1=\"14\" y1=\"30\" x2=\"14\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"51.2\" y1=\"30\" x2=\"51.2\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"88.4\" y1=\"30\" x2=\"88.4\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"125.60000000000001\" y1=\"30\" x2=\"125.60000000000001\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"162.8\" y1=\"30\" x2=\"162.8\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"200\" y1=\"30\" x2=\"200\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"237.20000000000002\" y1=\"30\" x2=\"237.20000000000002\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"274.40000000000003\" y1=\"30\" x2=\"274.40000000000003\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"311.6\" y1=\"30\" x2=\"311.6\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"348.8\" y1=\"30\" x2=\"348.8\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"386\" y1=\"30\" x2=\"386\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"3\"/><path d=\"M14 30 H386 M14 72 H386\" stroke=\"currentColor\" stroke-width=\"3\"/><text x=\"153.5\" y=\"22\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">jy betaal 75%</text><text x=\"14\" y=\"94\" font-size=\"18\" font-weight=\"700\" fill=\"currentColor\">R0</text><text x=\"386\" y=\"94\" font-size=\"18\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">R400</text></svg>Of dadelik: jy betaal 100% − 25% = 75%, en 75% van 400 = 300.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 BTW</div><p><strong>BTW</strong> (belasting op toegevoegde waarde) is 'n belasting van <strong>15%</strong> op die meeste dinge in Suid-Afrikaanse winkels. Die prys op die rak het die BTW gewoonlik klaar in.<br>As 'n prys R200 sonder BTW is: 10% is 20 en 5% is 10, so die BTW is 20 + 10 = R30.<br>Jy betaal 200 + 30 = <strong>R230</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Beste koop: die prys vir dieselfde hoeveelheid</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Rys: 2 kg vir R38 of 5 kg vir R85?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>1 kg in die klein sak: 38 ÷ 2 = R19</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>1 kg in die groot sak: 85 ÷ 5 = R17</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Die 5 kg-sak is die beter koop, as jy alles gaan gebruik.</span></div></div><div class=\"g4-sim\" id=\"g6-s1704\"><h4>🎮 Twee winkels</h4><p class=\"how\">Dieselfde skoene is op uitverkoping by twee winkels. Waar betaal jy minder?</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"gen\":{\"__fn\":\"rnd => { let A, p, B, o, x, y; do { A = rnd(4, 30) * 20; p = [10, 20, 25, 30, 40, 50][rnd(0, 5)]; B = A + rnd(-3, 4) * 10; o = rnd(1, 8) * 10; x = A * (100 - p); y = (B - o) * 100; } while (x === y || y < 2000 || Math.abs(x - y) > 5000); return { k: A + '-' + p, A, p, B, o, w: [A * p, x, y, x < y ? 100 : 200] }; }\"},\"R\":{\"__fn\":\"c => { const s = 'R' + String(Math.floor(c / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '); return c % 100 ? s + ',' + String(c % 100).padStart(2, '0') : s; }\"},\"slip\":{\"__fn\":\"(rows, bold, w) => '<table style=\\\"border-collapse:collapse;margin:8px auto;width:100%;max-width:' + (w || 320) + 'px;border:1.5px dashed currentColor\\\">' + rows.map((r, i) => '<tr style=\\\"' + (i >= rows.length - (bold || 0) ? 'font-weight:800;border-top:1.5px solid currentColor' : '') + '\\\">' + r.map((c, j) => '<td style=\\\"padding:6px 10px;' + (j ? 'text-align:right;white-space:nowrap' : '') + '\\\">' + c + '</td>').join('') + '</tr>').join('') + '</table>'\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"sel\":{\"__fn\":\"(i, t, opts) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><select class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" style=\\\"width:auto;min-width:92px;padding:8px 4px\\\"><option value=\\\"\\\">?</option>' + opts.map((o, k) => '<option value=\\\"' + (k + 1) + '\\\">' + o + '</option>').join('') + '</select></label>'\"},\"show\":{\"__fn\":\"(x, L) => L.slip([['<b>Winkel A</b>', L.R(x.A * 100) + ', ' + x.p + '% afslag'], ['<b>Winkel B</b>', L.R(x.B * 100) + ', R' + x.o + ' afslag']]) + L.inp(0, 'Afslag by Winkel A: R', '', 90) + L.inp(1, 'Jy betaal by Winkel A: R', '', 90) + L.inp(2, 'Jy betaal by Winkel B: R', '', 90) + L.sel(3, 'Goedkoper:', ['Winkel A', 'Winkel B'])\"},\"ask\":\"Begin by Winkel A: bereken die persentasie.\",\"err\":{\"__fn\":\"(i, x, L) => [x.p === 25 ? '25% is \\\\'n kwart. Deel deur 4.' : x.p === 50 ? '50% is \\\\'n halwe. Deel deur 2.' : 'Bepaal 10% van R' + x.A + (x.p > 10 ? '. Vermenigvuldig dan met ' + x.p / 10 : '') + '.', 'Die afslag is reg. Trek dit van R' + x.A + ' af.', 'Trek R' + x.o + ' van R' + x.B + ' af.', 'Vergelyk die twee bedrae wat jy betaal.'][i]\"},\"ok\":{\"__fn\":\"(x, L) => 'Reg! Winkel ' + (x.w[3] === 100 ? 'A' : 'B') + ' is ' + L.R(Math.abs(x.w[1] - x.w[2])) + ' goedkoper.'\"}}), document.getElementById('g6-s1704')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>“Koop 2, kry 1 gratis” is net 'n goeie koop as jy drie nodig het. Jy betaal steeds vir twee.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Wat doen afslag aan die prys?",
     "options": [
      "Dit bly dieselfde.",
      "Dit maak dit laer.",
      "Dit verdubbel dit.",
      "Dit maak dit hoër."
     ],
     "answer": 1,
     "topic": "Afslag, BTW en beste kopie"
    },
    {
     "type": "input",
     "text": "'n Hemp kos R150. Daar is 10% afslag. Hoeveel is die afslag?",
     "answer": "R15",
     "altAnswers": [
      "15"
     ],
     "topic": "Afslag, BTW en beste kopie"
    },
    {
     "type": "input",
     "text": "'n Speletjie kos R240. Daar is 25% afslag. Hoeveel betaal jy?",
     "answer": "R180",
     "altAnswers": [
      "180"
     ],
     "topic": "Afslag, BTW en beste kopie"
    },
    {
     "type": "mc",
     "text": "'n Prys is R300 sonder BTW. BTW is 15%. Hoeveel is die BTW?",
     "options": [
      "R45",
      "R285",
      "R315",
      "R15"
     ],
     "answer": 0,
     "topic": "Afslag, BTW en beste kopie"
    },
    {
     "type": "input",
     "text": "'n Pak van 6 jogurts kos R42. Wat is die prys van een jogurt?",
     "answer": "R7",
     "altAnswers": [
      "7"
     ],
     "topic": "Afslag, BTW en beste kopie"
    },
    {
     "type": "mc",
     "text": "Watter pak waspoeier is die beste koop?",
     "options": [
      "1 kg vir R45",
      "2 kg vir R84",
      "3 kg vir R120",
      "5 kg vir R190"
     ],
     "answer": 3,
     "topic": "Afslag, BTW en beste kopie"
    },
    {
     "type": "input",
     "text": "'n Tablet kos R2 000 sonder BTW. Hoeveel betaal jy met 15% BTW?",
     "answer": "R2 300",
     "altAnswers": [
      "2300"
     ],
     "topic": "Afslag, BTW en beste kopie"
    },
    {
     "type": "input",
     "text": "'n Baadjie kos R600. Die winkel trek 30% af. Dan gebruik jy 'n koepon van R50. Hoeveel betaal jy?",
     "answer": "R370",
     "altAnswers": [
      "370"
     ],
     "topic": "Afslag, BTW en beste kopie"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 17,
  "chapterName": "Finansiële Wiskunde",
  "topics": [
   {
    "name": "Rekeninge en kleingeld",
    "questions": [
     {
      "num": "1",
      "text": "Bereken.",
      "parts": [
       {
        "label": "a)",
        "text": "R45,60 + R8,95",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "R200 − R137,25",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "6 × R14,50",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "R73,80 ÷ 3",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Voltooi die kasstrokie.<table style=\"border-collapse:collapse;margin:8px auto;width:100%;max-width:320px;border:1.5px dashed currentColor\"><tr style=\"\"><td style=\"padding:6px 10px;\">2 kg tamaties teen R21,50 per kg</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">a</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">5 lemoene teen R3,25 elk</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">b</td></tr><tr style=\"font-weight:800;border-top:1.5px solid currentColor\"><td style=\"padding:6px 10px;\">Totaal</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">c</td></tr><tr style=\"font-weight:800;border-top:1.5px solid currentColor\"><td style=\"padding:6px 10px;\">Betaal</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">R100</td></tr><tr style=\"font-weight:800;border-top:1.5px solid currentColor\"><td style=\"padding:6px 10px;\">Kleingeld</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">d</td></tr></table>",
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
       },
       {
        "label": "d)",
        "text": "d",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Wins en verlies",
    "questions": [
     {
      "num": "3",
      "text": "Is dit 'n wins of 'n verlies? Hoeveel?",
      "parts": [
       {
        "label": "a)",
        "text": "koste R350, inkomste R412,50",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "koste R1 200, inkomste R985",
        "marks": 1
       }
      ]
     },
     {
      "num": "4",
      "text": "Die Graad 6-klas maak 60 toebroodjies. Die brood kos R85, die kaas R160 en die botter R55. Hulle verkoop elke toebroodjie vir R8.",
      "parts": [
       {
        "label": "a)",
        "text": "Wat is die totale koste?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Wat kos dit om een toebroodjie te maak?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Wat is die wins as hulle almal verkoop?",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "Hoeveel toebroodjies moet hulle verkoop om gelyk te breek?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Begrotings, spaar en rente",
    "questions": [
     {
      "num": "5",
      "text": "Die netbalspan het R2 400 vir 'n uitstappie. Dit is hulle begroting.<table style=\"border-collapse:collapse;margin:8px auto;width:100%;max-width:320px;border:1.5px dashed currentColor\"><tr style=\"\"><td style=\"padding:6px 10px;\">Bus</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">50%</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Kos</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">30%</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Ingang</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">15%</td></tr><tr style=\"\"><td style=\"padding:6px 10px;\">Ander</td><td style=\"padding:6px 10px;text-align:right;white-space:nowrap\">?</td></tr></table>",
      "parts": [
       {
        "label": "a)",
        "text": "Watter persentasie is vir ander dinge?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Hoeveel geld is vir kos?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "Die bus kos R1 350. Is daar genoeg geld vir die bus in die begroting?",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "Jy spaar R1 500 in 'n bank vir 'n jaar. Die rente is 6%. Hoeveel geld is aan die einde van die jaar in die bank?",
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
    "name": "Afslag, BTW en beste kopie",
    "questions": [
     {
      "num": "7",
      "text": "Hoeveel betaal jy?",
      "parts": [
       {
        "label": "a)",
        "text": "R80 met 50% afslag",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "R350 met 20% afslag",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "R500 plus 15% BTW",
        "marks": 2
       }
      ]
     },
     {
      "num": "8",
      "text": "Kookolie kos R64 vir 2 ℓ, of R25 vir 750 mℓ.",
      "parts": [
       {
        "label": "a)",
        "text": "Wat kos 250 mℓ in die 2 ℓ-bottel?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Is die klein bottel 'n beter koop? Verduidelik.",
        "marks": 2
       }
      ]
     },
     {
      "num": "9",
      "text": "'n Foon kos R1 200. Winkel A trek 15% af. Winkel B trek R200 af. Watter winkel is goedkoper, en met hoeveel?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 17,
  "chapterName": "Hoofstuk 17 — Finansiële Wiskunde",
  "topics": [
   {
    "name": "Rekeninge en kleingeld",
    "answers": [
     {
      "num": "Q1a",
      "ans": "R54,55",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "R62,75",
      "note": ""
     },
     {
      "num": "Q1c",
      "ans": "R87",
      "note": ""
     },
     {
      "num": "Q1d",
      "ans": "R24,60",
      "note": ""
     },
     {
      "num": "Q2a",
      "ans": "R43",
      "note": "2 × 21,50 = 43"
     },
     {
      "num": "Q2b",
      "ans": "R16,25",
      "note": "5 × 3,25 = 16,25"
     },
     {
      "num": "Q2c",
      "ans": "R59,25",
      "note": "43 + 16,25 = 59,25"
     },
     {
      "num": "Q2d",
      "ans": "R40,75",
      "note": "100 − 59,25 = 40,75"
     }
    ]
   },
   {
    "name": "Wins en verlies",
    "answers": [
     {
      "num": "Q3a",
      "ans": "wins R62,50",
      "note": ""
     },
     {
      "num": "Q3b",
      "ans": "verlies R215",
      "note": ""
     },
     {
      "num": "Q4a",
      "ans": "R300",
      "note": "85 + 160 + 55 = 300"
     },
     {
      "num": "Q4b",
      "ans": "R5",
      "note": "300 ÷ 60 = 5"
     },
     {
      "num": "Q4c",
      "ans": "R180",
      "note": "60 × 8 = 480; 480 − 300 = 180"
     },
     {
      "num": "Q4d",
      "ans": "38",
      "note": "300 ÷ 8 = 37,5, so 38 toebroodjies (37 is nie genoeg nie)"
     }
    ]
   },
   {
    "name": "Begrotings, spaar en rente",
    "answers": [
     {
      "num": "Q5a",
      "ans": "5%",
      "note": "50 + 30 + 15 = 95; 100 − 95 = 5"
     },
     {
      "num": "Q5b",
      "ans": "R720",
      "note": "240 × 3 = 720"
     },
     {
      "num": "Q5c",
      "ans": "50% van R2 400 is R1 200. Nee, dit is R150 te min: 1 350 − 1 200 = 150",
      "note": ""
     },
     {
      "num": "Q6",
      "ans": "R1 590",
      "note": "1 500 ÷ 100 = 15; 6 × 15 = 90; 1 500 + 90 = 1 590"
     }
    ]
   },
   {
    "name": "Afslag, BTW en beste kopie",
    "answers": [
     {
      "num": "Q7a",
      "ans": "R40",
      "note": ""
     },
     {
      "num": "Q7b",
      "ans": "R280",
      "note": "350 ÷ 5 = 70; 350 − 70 = 280"
     },
     {
      "num": "Q7c",
      "ans": "R575",
      "note": "50 + 25 = 75; 500 + 75 = 575"
     },
     {
      "num": "Q8a",
      "ans": "R8",
      "note": "2 000 ÷ 250 = 8; 64 ÷ 8 = 8"
     },
     {
      "num": "Q8b",
      "ans": "Nee. 750 mℓ in die groot bottel kos 3 × 8 = R24, en die klein bottel kos R25.",
      "note": ""
     },
     {
      "num": "Q9",
      "ans": "Winkel B, met R20",
      "note": "120 + 60 = 180; 200 − 180 = 20"
     }
    ]
   }
  ]
 }
});
