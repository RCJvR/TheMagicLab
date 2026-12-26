// Math Magician — Grade 5, Chapter 10 (Lang Vermenigvuldiging en Deling) — Afrikaans
// Generated from one bilingual source (scripts/math-gr5/gen_ch10.js); edit both languages there.
MathMagician.registerChapter(10, {
 "topics": [
  {
   "id": 1001,
   "chapter": 10,
   "name": "Lang vermenigvuldiging",
   "fullName": "3-syfer- met 2-syfergetalle vermenigvuldig",
   "lesson": {
    "heading": "3-syfer- met 2-syfergetalle vermenigvuldig",
    "sub": "Hoofstuk 10 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/tractor.webp\" srcset=\"/assets/stickers/tractor@2x.webp 2x\" alt=\"\"><p>Om 'n 3-syfergetal met 'n 2-syfergetal te vermenigvuldig, verdeel die 2-syfergetal in <strong>tiene en ene</strong>. Vermenigvuldig met elke deel, en tel dan die twee antwoorde op. <strong>Skat</strong> altyd eers sodat jy kan sien of jou antwoord sin maak.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die verspreidingseienskap gebruik</div><p>547 × 45 = 547 × (40 + 5) = 547 × 40 + 547 × 5 = 21&nbsp;880 + 2&nbsp;735 = <strong>24&nbsp;615</strong>.<br>Skatting: 500 × 50 = 25&nbsp;000, so 24&nbsp;615 is redelik.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ In kolomme</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">418 × 36</span>: eers <span class=\"math\">418 × 6 = 2&nbsp;508</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Dan <span class=\"math\">418 × 30 = 12&nbsp;540</span> (418 × 3 = 1&nbsp;254, en × 10 sit 'n 0 aan die einde).</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Tel op: <span class=\"math\">2&nbsp;508 + 12&nbsp;540 = 15&nbsp;048</span>. Skatting 400 × 40 = 16&nbsp;000 ✓.</span></div></div><div class=\"g4-sim\" id=\"g5-s1001\"><h4>🎮 Lang Vermenigvuldigingsraam</h4><p class=\"how\">Verdeel die 2-syfergetal in tiene en ene, en vermenigvuldig met elke deel.</p><div data-k=\"frame\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const fr = q(root, 'frame'), out = q(root, 'out');\n  let a = 0, b = 0;\n  const box = (k, w) => '<input class=\"g4-input\" data-b=\"' + k + '\" inputmode=\"numeric\" aria-label=\"' + L.lab[k] + '\" style=\"width:' + w + 'px;text-align:right;font-family:inherit\">';\n  const line = (left, right, note) => '<div style=\"display:flex;justify-content:flex-end;align-items:center;gap:8px;min-height:46px\"><span style=\"opacity:.75;font-size:15px;margin-right:auto\">' + (note || '') + '</span><span style=\"font-size:22px;min-width:22px;text-align:center\">' + left + '</span>' + right + '</div>';\n  function fresh() {\n    a = rnd(112, 989); b = rnd(1, 9) * 10 + rnd(1, 9); if (b < 12) b = 12 + rnd(0, 7);\n    const big = s => '<span style=\"font-size:26px;font-weight:800;letter-spacing:1px;min-width:120px;text-align:right\">' + s + '</span>';\n    fr.innerHTML = '<div style=\"max-width:330px;margin:0 auto\">' + line('', box('est', 120), L.est(Math.round(a / 100) * 100, Math.round(b / 10) * 10)) + '<hr style=\"border:0;border-top:1px dashed rgba(226,232,240,.3);margin:6px 0\">' +\n      line('', big(fmt(a))) + line('×', big(b)) + '<div style=\"border-top:3px solid currentColor;margin:2px 0 4px auto;width:170px\"></div>' +\n      line('', box('p1', 120), L.row1(a, b % 10)) + line('+', box('p2', 120), L.row2(a, b - b % 10)) + '<div style=\"border-top:3px solid currentColor;margin:2px 0 4px auto;width:170px\"></div>' + line('', box('tot', 120), L.totLab) + '</div>';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const u = b % 10, t = b - u, want = { est: Math.round(a / 100) * 100 * Math.round(b / 10) * 10, p1: a * u, p2: a * t, tot: a * b };\n    let first = null;\n    ['est', 'p1', 'p2', 'tot'].forEach(k => { const i = fr.querySelector('[data-b=\"' + k + '\"]'), ok = num(i.value) === want[k]; i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && !first) first = k; });\n    if (!first) { out.className = 'g4-out good'; out.innerHTML = L.good(fmt(a * b), fmt(want.est)); }\n    else { out.className = 'g4-out bad'; out.innerHTML = L.bad(first, a, u, t); }\n  }\n  root.addEventListener('click', e => { const bt = e.target.closest('button'); if (!bt) return; if (bt.dataset.k === 'check') check(); else if (bt.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"lab\":{\"est\":\"skatting\",\"p1\":\"eerste deelproduk\",\"p2\":\"tweede deelproduk\",\"tot\":\"totaal\"},\"est\":{\"__fn\":\"(a, b) => 'Skatting: ' + a + ' × ' + b\"},\"row1\":{\"__fn\":\"(a, u) => a + ' × ' + u\"},\"row2\":{\"__fn\":\"(a, t) => a + ' × ' + t\"},\"totLab\":\"totaal\",\"ask\":\"Skat eers. Vul dan die twee deelprodukte in en tel hulle op.\",\"good\":{\"__fn\":\"(t, e) => 'Reg! Die antwoord is ' + t + ', naby aan jou skatting van ' + e + '.'\"},\"bad\":{\"__fn\":\"(k, a, u, t) => k === 'est' ? 'Kyk weer na die skatting: rond die eerste getal af tot die naaste 100 en die tweede tot die naaste 10, en vermenigvuldig dan.' : k === 'p1' ? 'Kyk weer na die eerste ry: ' + a + ' × ' + u + '.' : k === 'p2' ? 'Kyk weer na die tweede ry: ' + a + ' × ' + t + '. Dit eindig op 0, want ' + t + ' is tiene.' : 'Jou deelprodukte is reg. Tel hulle nou versigtig op.'\"}}), document.getElementById('g5-s1001')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Die tweede ry is altyd 'n veelvoud van 10. As dit nie op 0 eindig nie, het jy vergeet dat die syfer tiene voorstel.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Watter een is die beste skatting vir 682 × 38?",
     "options": [
      "28 000",
      "2 800",
      "280 000",
      "21 000"
     ],
     "answer": 0,
     "topic": "Lang vermenigvuldiging"
    },
    {
     "type": "input",
     "text": "324 × 23 = ?",
     "answer": "7 452",
     "topic": "Lang vermenigvuldiging"
    },
    {
     "type": "input",
     "text": "527 × 43 = ?",
     "answer": "22 661",
     "topic": "Lang vermenigvuldiging"
    },
    {
     "type": "input",
     "text": "Wat is die deelproduk 263 × 40 in 263 × 47?",
     "answer": "10 520",
     "topic": "Lang vermenigvuldiging"
    },
    {
     "type": "input",
     "text": "605 × 18 = ?",
     "answer": "10 890",
     "topic": "Lang vermenigvuldiging"
    },
    {
     "type": "mc",
     "text": "Thabo het 312 × 24 uitgewerk as 1 248 + 624 = 1 872. Wat het verkeerd geloop?",
     "options": [
      "Hy moes afgetrek het.",
      "312 × 4 is nie 1 248 nie.",
      "Niks: hy is reg.",
      "Hy het vergeet dat die 2 vir 20 staan: dit moet 6 240 wees."
     ],
     "answer": 3,
     "topic": "Lang vermenigvuldiging"
    },
    {
     "type": "input",
     "text": "'n Skool koop 36 dosies potlode. Elke dosie het 144 potlode. Hoeveel potlode is dit?",
     "answer": "5 184",
     "topic": "Lang vermenigvuldiging"
    },
    {
     "type": "input",
     "text": "'n Saal het 28 rye van 175 sitplekke. 3 650 mense gaan sit. Hoeveel sitplekke is nog leeg?",
     "answer": "1 250",
     "topic": "Lang vermenigvuldiging"
    }
   ]
  },
  {
   "id": 1002,
   "chapter": 10,
   "name": "Slim vermenigvuldig",
   "fullName": "Vermenigvuldigingstrategieë: afronding en kompensasie, faktore, verdubbel en halveer",
   "lesson": {
    "heading": "Vermenigvuldigingstrategieë: afronding en kompensasie, faktore, verdubbel en halveer",
    "sub": "Hoofstuk 10 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/mealie.webp\" srcset=\"/assets/stickers/mealie@2x.webp 2x\" alt=\"\"><p>Daar is meer as een manier om te vermenigvuldig. Kies die manier wat die getalle maklik maak.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Drie slim maniere</div><p><strong>Rond af en kompenseer:</strong> 547 × 45 = 547 × 50 − 547 × 5 = 27&nbsp;350 − 2&nbsp;735 = 24&nbsp;615.<br><strong>Faktore:</strong> 214 × 6 = 214 × 2 × 3 = 428 × 3 = 1&nbsp;284.<br><strong>Verdubbel en halveer:</strong> 125 × 48 = 250 × 24 = 500 × 12 = 1&nbsp;000 × 6 = 6&nbsp;000.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Manier kies</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>399 × 21 is naby aan 400 × 21 = 8&nbsp;400. Neem een 21 weg: <strong>8&nbsp;379</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>25 × 36: halveer 36 en verdubbel 25 → 50 × 18 → 100 × 9 = <strong>900</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s1002\"><h4>🎮 Verdubbel en Halveer</h4><p class=\"how\">Elke knoppie halveer een getal en verdubbel die ander.</p><div class=\"g4-big\" data-k=\"pair\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"hl\">½ links · ×2 regs</button><button class=\"g4-btn ghost\" data-k=\"hr\">×2 links · ½ regs</button></div><ol data-k=\"log\" style=\"font-size:17px;margin:6px 0 6px 18px\"></ol><div class=\"g4-row\"><input class=\"g4-input\" data-k=\"ans\" inputmode=\"numeric\" aria-label=\"antwoord\" style=\"width:120px\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const pair = q(root, 'pair'), log = q(root, 'log'), out = q(root, 'out'), inp = q(root, 'ans'), bl = q(root, 'hl'), br = q(root, 'hr');\n  let x = 0, y = 0, prod = 0;\n  function show() {\n    pair.innerHTML = '<span style=\"font-size:32px;font-weight:900\">' + fmt(x) + ' × ' + fmt(y) + '</span>';\n    bl.disabled = x % 2 !== 0; br.disabled = y % 2 !== 0;\n  }\n  function fresh() {\n    const R = [10, 100, 100, 1000][rnd(0, 3)], s = rnd(3, 9);\n    x = R; y = s; const steps = R === 10 ? 1 : R === 100 ? 2 : 3;\n    for (let i = 0; i < steps; i++) { x /= 2; y *= 2; }\n    if (Math.random() < 0.5) [x, y] = [y, x];\n    prod = x * y; log.innerHTML = ''; inp.value = ''; show();\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const bt = e.target.closest('button'); if (!bt) return;\n    if (bt.dataset.k === 'hl' && x % 2 === 0) { log.innerHTML += '<li>' + fmt(x) + ' × ' + fmt(y) + ' = ' + fmt(x / 2) + ' × ' + fmt(y * 2) + '</li>'; x /= 2; y *= 2; show(); }\n    else if (bt.dataset.k === 'hr' && y % 2 === 0) { log.innerHTML += '<li>' + fmt(x) + ' × ' + fmt(y) + ' = ' + fmt(x * 2) + ' × ' + fmt(y / 2) + '</li>'; x *= 2; y /= 2; show(); }\n    else if (bt.dataset.k === 'check') { const ok = num(inp.value) === prod; out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = ok ? L.good(fmt(prod)) : L.bad; }\n    else if (bt.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) { q(root, 'check').click(); } });\n  fresh();\n})(__rev({\"ask\":\"Halveer een getal en verdubbel die ander totdat die vermenigvuldiging maklik is. Tik dan die antwoord.\",\"good\":{\"__fn\":\"p => 'Reg! Die antwoord is ' + p + '. Die produk het by elke stap dieselfde gebly.'\"},\"bad\":\"Nog nie. Hou aan halveer en verdubbel totdat een getal 10, 100 of 1 000 is.\"}), document.getElementById('g5-s1002')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>As jy een getal verdubbel en die ander halveer, bly die antwoord dieselfde: 2 × 3 × 4 = 24 en 4 × 3 × 2 = 24.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "638 × 27 = 638 × 20 + 638 × ?",
     "answer": "7",
     "topic": "Slim vermenigvuldig"
    },
    {
     "type": "mc",
     "text": "Watter een is dieselfde as 423 × 38?",
     "options": [
      "423 × 30 × 8",
      "400 × 38 + 23",
      "423 × 40 − 423 × 2",
      "423 × 40 + 423 × 2"
     ],
     "answer": 2,
     "topic": "Slim vermenigvuldig"
    },
    {
     "type": "input",
     "text": "25 × 28: halveer 28 en verdubbel 25. Wat is die antwoord?",
     "answer": "700",
     "topic": "Slim vermenigvuldig"
    },
    {
     "type": "input",
     "text": "125 × 56 = ?",
     "answer": "7 000",
     "topic": "Slim vermenigvuldig"
    },
    {
     "type": "input",
     "text": "317 × 6 = 317 × 2 × 3. Wat is 317 × 2?",
     "answer": "634",
     "topic": "Slim vermenigvuldig"
    },
    {
     "type": "input",
     "text": "Gebruik faktore om 317 × 6 uit te werk.",
     "answer": "1 902",
     "topic": "Slim vermenigvuldig"
    },
    {
     "type": "input",
     "text": "Werk 299 × 34 uit. (Wenk: 300 × 34 − 34)",
     "answer": "10 166",
     "topic": "Slim vermenigvuldig"
    },
    {
     "type": "input",
     "text": "'n Minibustaxi vervoer 15 passasiers. Dit maak 48 vol ritte. Hoeveel passasiers is dit?",
     "answer": "720",
     "topic": "Slim vermenigvuldig"
    }
   ]
  },
  {
   "id": 1003,
   "chapter": 10,
   "name": "Deel deur 2-syfergetalle",
   "fullName": "Deel deur 2-syfergetalle met 'n leidraadbord",
   "lesson": {
    "heading": "Deel deur 2-syfergetalle met 'n leidraadbord",
    "sub": "Hoofstuk 10 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/nest-eggs.webp\" srcset=\"/assets/stickers/nest-eggs@2x.webp 2x\" alt=\"\"><p>Jy hoef nie die 17-tafel te ken om deur 17 te deel nie. Maak 'n <strong>leidraadbord</strong> van maklike veelvoude, en neem dan groot groepe weg totdat minder as 17 oorbly.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 'n Leidraadbord vir 17</div><p>10 × 17 = 170 · 20 × 17 = 340 (verdubbel) · 5 × 17 = 85 (helfte van 170) · 2 × 17 = 34 · 6 × 17 = 102</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 442 ÷ 17</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Neem 20 × 17 weg: <span class=\"math\">442 − 340 = 102</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Neem 6 × 17 weg: <span class=\"math\">102 − 102 = 0</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>20 + 6 = <strong>26</strong>. Kontroleer: 26 × 17 = 260 + 182 = 442 ✓.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ As daar iets oorbly: 500 ÷ 23</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Neem 20 × 23 weg: <span class=\"math\">500 − 460 = 40</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Neem 1 × 23 weg: <span class=\"math\">40 − 23 = 17</span>. 17 is minder as 23, so hou op.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>500 ÷ 23 = <strong>21 res 17</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Neem eers 100 groepe weg: 2 756 ÷ 26</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>100 × 26 = 2&nbsp;600, en <span class=\"math\">2&nbsp;756 − 2&nbsp;600 = 156</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>6 × 26 = 156, en <span class=\"math\">156 − 156 = 0</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><span class=\"math\">100 + 6 = 106</span>, so 2&nbsp;756 ÷ 26 = <strong>106</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s1003\"><h4>🎮 Leidraadbord</h4><p class=\"how\">Die leidraadbord lys maklike veelvoude van die deler.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:28px\"></div><div class=\"g4-row\" data-k=\"board\" style=\"flex-wrap:wrap\"></div><p data-k=\"left\" style=\"font-size:18px;font-weight:700;text-align:center;margin:6px 0\"></p><ol data-k=\"log\" style=\"font-size:17px;margin:4px 0 6px 18px\"></ol><div class=\"g4-row\" style=\"font-size:20px;align-items:center\"><input class=\"g4-input\" data-k=\"q\" inputmode=\"numeric\" aria-label=\"antwoord\" style=\"width:80px\"> res <input class=\"g4-input\" data-k=\"r\" inputmode=\"numeric\" aria-label=\"res\" style=\"width:64px\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"undo\">Begin weer</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const task = q(root, 'task'), board = q(root, 'board'), log = q(root, 'log'), left = q(root, 'left'), out = q(root, 'out'), iq = q(root, 'q'), ir = q(root, 'r');\n  let d = 17, N = 442, rem = 442, got = 0;\n  const MULTS = [100, 50, 20, 10, 5, 2, 1];\n  function draw() {\n    board.innerHTML = MULTS.filter(m => m * d <= N).map(m => '<button class=\"g4-btn ghost\" data-m=\"' + m + '\"' + (m * d > rem ? ' disabled' : '') + ' style=\"min-width:120px\">' + m + ' × ' + d + ' = ' + fmt(m * d) + '</button>').join('');\n    left.textContent = L.left(fmt(rem), got);\n  }\n  function fresh() {\n    d = rnd(12, 39); const qq = Math.random() < 0.5 ? rnd(11, 40) : rnd(41, 150); N = qq * d + rnd(0, d - 1); if (N < 200) N += d * 10;\n    rem = N; got = 0; log.innerHTML = ''; iq.value = ''; ir.value = '';\n    task.textContent = fmt(N) + ' ÷ ' + d + ' = ?'; draw(); out.className = 'g4-out'; out.innerHTML = L.ask(d);\n  }\n  root.addEventListener('click', e => {\n    const bt = e.target.closest('button'); if (!bt) return;\n    if (bt.dataset.m) { const m = +bt.dataset.m; if (m * d > rem) return; log.innerHTML += '<li>' + fmt(rem) + ' − ' + fmt(m * d) + ' = ' + fmt(rem - m * d) + ' &nbsp;(' + m + ' × ' + d + ')</li>'; rem -= m * d; got += m; draw(); out.className = 'g4-out'; out.innerHTML = rem < d ? L.done : L.more; return; }\n    if (bt.dataset.k === 'undo') { fresh(); return; }\n    if (bt.dataset.k === 'new') return fresh();\n    if (bt.dataset.k !== 'check') return;\n    const Q = Math.floor(N / d), R = N % d, ok = num(iq.value) === Q && (num(ir.value) || 0) === R;\n    out.className = 'g4-out ' + (ok ? 'good' : 'bad');\n    out.innerHTML = ok ? L.good(fmt(N), d, Q, R, fmt(Q * d)) : rem >= d ? L.notDone(d) : L.bad;\n  });\n  fresh();\n})(__rev({\"left\":{\"__fn\":\"(r, g) => 'Oor: ' + r + ' · groepe tot dusver: ' + g\"},\"ask\":{\"__fn\":\"d => 'Tik op \\\\'n leidraad om soveel groepe van ' + d + ' weg te neem. Gebruik eers groot leidrade.'\"},\"more\":\"Goed. Neem meer groepe weg.\",\"done\":\"Minder as die deler bly oor. Tel die groepe bymekaar, en tik dan die antwoord en die res.\",\"notDone\":{\"__fn\":\"d => 'Jy kan nog groepe van ' + d + ' wegneem. Gaan eers aan.'\"},\"good\":{\"__fn\":\"(N, d, Q, R, p) => 'Reg! ' + N + ' ÷ ' + d + ' = ' + Q + (R ? ' res ' + R : '') + '. Kontroleer: ' + Q + ' × ' + d + ' = ' + p + (R ? ', + ' + R + ' = ' + N : '') + '.'\"},\"bad\":\"Nie heeltemal nie. Tel al die groepe wat jy weggeneem het; wat oorbly, is die res.\"}), document.getElementById('g5-s1003')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Skat eers: 442 ÷ 17 is omtrent 400 ÷ 20 = 20, so die antwoord is 'n bietjie meer as 20.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "322 ÷ 14 = ?",
     "answer": "23",
     "topic": "Deel deur 2-syfergetalle"
    },
    {
     "type": "input",
     "text": "10 × 23 = 230. Wat is 20 × 23?",
     "answer": "460",
     "topic": "Deel deur 2-syfergetalle"
    },
    {
     "type": "input",
     "text": "10 × 28 = 280. Wat is 5 × 28?",
     "answer": "140",
     "topic": "Deel deur 2-syfergetalle"
    },
    {
     "type": "input",
     "text": "504 ÷ 24 = ?",
     "answer": "21",
     "topic": "Deel deur 2-syfergetalle"
    },
    {
     "type": "input",
     "text": "875 ÷ 25 = ?",
     "answer": "35",
     "topic": "Deel deur 2-syfergetalle"
    },
    {
     "type": "input",
     "text": "Wat is die res as 739 deur 32 gedeel word?",
     "answer": "3",
     "topic": "Deel deur 2-syfergetalle"
    },
    {
     "type": "input",
     "text": "2 592 ÷ 18 = ?",
     "answer": "144",
     "topic": "Deel deur 2-syfergetalle"
    },
    {
     "type": "mc",
     "text": "Wat is die beste eerste stap vir 682 ÷ 31?",
     "options": [
      "Deel 682 deur 3, dan deur 1.",
      "Neem 20 × 31 = 620 weg.",
      "Neem 31 een op 'n slag weg.",
      "Neem 100 × 31 weg."
     ],
     "answer": 1,
     "topic": "Deel deur 2-syfergetalle"
    }
   ]
  },
  {
   "id": 1004,
   "chapter": 10,
   "name": "Deelprobleme",
   "fullName": "Deelprobleme: reste, koerse en kontroleer",
   "lesson": {
    "heading": "Deelprobleme: reste, koerse en kontroleer",
    "sub": "Hoofstuk 10 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/car.webp\" srcset=\"/assets/stickers/car@2x.webp 2x\" alt=\"\"><p>In regte probleme moet jy besluit wat om met 'n <strong>res</strong> te doen, en jy kan altyd 'n deling <strong>kontroleer</strong> deur te vermenigvuldig.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Wat gebeur met die res?</div><p>312 leerders en busse van 45: 312 ÷ 45 = 6 res 42. Die 42 leerders het nog 'n bus nodig, so <strong>rond op: 7 busse</strong>.<br>500 eiers in houers van 12: 500 ÷ 12 = 41 res 8. Net <strong>41 houers is vol</strong>; 8 eiers bly oor.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Koers en kontroleer</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n Motor ry 14 km op 1 liter petrol. Vir 588 km het dit 588 ÷ 14 = <strong>42 liter</strong> nodig.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Kontroleer 588 ÷ 14 = 42: 42 × 14 = 420 + 168 = 588 ✓.</span></div></div><div class=\"g4-sim\" id=\"g5-s1004\"><h4>🎮 Kontroleer Dit</h4><p class=\"how\">Vermenigvuldig maak deel ongedaan: kwosiënt × deler + res moet die getal gee waarmee jy begin het.</p><div class=\"g4-big\" data-k=\"st\"></div><div class=\"g4-row\"><input class=\"g4-input\" data-k=\"prod\" inputmode=\"numeric\" aria-label=\"jou kontrole\" style=\"width:120px\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-v=\"yes\">✓ Dit is reg</button><button class=\"g4-btn ghost\" data-v=\"no\">✗ Dit is verkeerd</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><p data-k=\"score\" style=\"text-align:center;font-weight:700\"></p><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const st = q(root, 'st'), out = q(root, 'out'), inp = q(root, 'prod'), sc = q(root, 'score');\n  let N = 0, d = 0, qq = 0, r = 0, truth = true, right = 0, tries = 0, done = false;\n  function fresh() {\n    d = rnd(12, 48); const Q = rnd(21, 199), R = rnd(0, d - 1); N = Q * d + R; truth = Math.random() < 0.5;\n    qq = Q; r = R;\n    if (!truth) { if (Math.random() < 0.5) qq = Q + (Math.random() < 0.5 ? 1 : -1); else r = (R + rnd(1, d - 1)) % d; } // a different quotient or remainder can never give N\n    st.innerHTML = '<span style=\"font-size:26px;font-weight:900\">' + fmt(N) + ' ÷ ' + d + ' = ' + qq + (r ? ' ' + L.remWord + ' ' + r : '') + '</span>';\n    inp.value = ''; done = false; out.className = 'g4-out'; out.innerHTML = L.ask(qq, d, r);\n  }\n  root.addEventListener('click', e => {\n    const bt = e.target.closest('button'); if (!bt) return;\n    if (bt.dataset.k === 'new') return fresh();\n    if (!bt.dataset.v || done) return;\n    const p = num(inp.value), want = qq * d + r;\n    if (p !== want) { out.className = 'g4-out bad'; out.innerHTML = L.badProd(qq, d, r); return; }\n    done = true; tries++;\n    const ok = (bt.dataset.v === 'yes') === (want === N); if (ok) right++;\n    out.className = 'g4-out ' + (ok ? 'good' : 'bad');\n    out.innerHTML = (ok ? L.yes : L.no) + ' ' + (want === N ? L.isRight(fmt(want)) : L.isWrong(fmt(want), fmt(N), Math.floor(N / d), N % d));\n    sc.textContent = L.score(right, tries);\n  });\n  fresh();\n})(__rev({\"remWord\":\"res\",\"ask\":{\"__fn\":\"(q, d, r) => 'Werk ' + q + ' × ' + d + (r ? ' + ' + r : '') + ' uit en tik dit. Sê dan of die deling reg is.'\"},\"badProd\":{\"__fn\":\"(q, d, r) => 'Kyk weer na jou vermenigvuldiging: ' + q + ' × ' + d + (r ? ' + ' + r : '') + '.'\"},\"yes\":\"Reg!\",\"no\":\"Nie heeltemal nie.\",\"isRight\":{\"__fn\":\"p => 'Dit gee ' + p + ', die getal waarmee ons begin het, so die deling is reg.'\"},\"isWrong\":{\"__fn\":\"(p, N, Q, R) => 'Dit gee ' + p + ', nie ' + N + ' nie, so die deling is verkeerd. Die regte antwoord is ' + Q + (R ? ' res ' + R : '') + '.'\"},\"score\":{\"__fn\":\"(a, b) => 'Telling: ' + a + ' uit ' + b + '.'\"}}), document.getElementById('g5-s1004')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Lees die vraag weer nadat jy gedeel het: vra dit vir vol groepe, vir groepe wat nodig is, of vir wat oorbly?</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "'n Bus hou 52 mense. 380 leerders gaan op 'n uitstappie. Hoeveel busse is nodig?",
     "answer": "8",
     "topic": "Deelprobleme"
    },
    {
     "type": "input",
     "text": "Broodrolletjies word in sakke van 15 verpak. Hoeveel vol sakke kan met 400 rolletjies verpak word?",
     "answer": "26",
     "topic": "Deelprobleme"
    },
    {
     "type": "mc",
     "text": "Hoe kontroleer jy dat 468 ÷ 13 = 36?",
     "options": [
      "13 ÷ 36",
      "36 × 13",
      "468 × 13",
      "468 − 36"
     ],
     "answer": 1,
     "topic": "Deelprobleme"
    },
    {
     "type": "input",
     "text": "1 248 ÷ 24 = ?",
     "answer": "52",
     "topic": "Deelprobleme"
    },
    {
     "type": "input",
     "text": "'n Motor ry 16 km op 1 liter petrol. Hoeveel liter het dit vir 592 km nodig?",
     "answer": "37",
     "topic": "Deelprobleme"
    },
    {
     "type": "input",
     "text": "R936 word gelykop tussen 18 leerders gedeel. Hoeveel rand kry elke leerder?",
     "answer": "52",
     "topic": "Deelprobleme"
    },
    {
     "type": "input",
     "text": "3 125 ÷ 25 = ?",
     "answer": "125",
     "topic": "Deelprobleme"
    },
    {
     "type": "input",
     "text": "'n Boer pak 1 000 lemoene in sakke van 24. Hy verkoop elke vol sak vir R30. Hoeveel geld kry hy vir die vol sakke?",
     "answer": "1 230",
     "topic": "Deelprobleme"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 10,
  "chapterName": "Lang Vermenigvuldiging en Deling",
  "topics": [
   {
    "name": "Lang vermenigvuldiging",
    "questions": [
     {
      "num": "1",
      "text": "Bereken.",
      "parts": [
       {
        "label": "a)",
        "text": "234 × 16",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "509 × 27",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "873 × 45",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Kyk na 678 × 32.",
      "parts": [
       {
        "label": "a)",
        "text": "Skat die antwoord deur af te rond.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Bereken die presiese antwoord.",
        "marks": 3
       }
      ]
     },
     {
      "num": "3",
      "text": "'n Boer plant 48 rye kool met 125 koolkoppe in elke ry. Hoeveel koolkoppe plant hy?",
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
    "name": "Slim vermenigvuldig",
    "questions": [
     {
      "num": "4",
      "text": "Rond af en kompenseer.",
      "parts": [
       {
        "label": "a)",
        "text": "356 × 19 (gebruik 356 × 20)",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "247 × 51 (gebruik 247 × 50)",
        "marks": 2
       }
      ]
     },
     {
      "num": "5",
      "text": "Verdubbel en halveer.",
      "parts": [
       {
        "label": "a)",
        "text": "35 × 16",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "125 × 24",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "Gebruik faktore: 163 × 12 = 163 × 3 × 4.",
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
    "name": "Deel deur 2-syfergetalle",
    "questions": [
     {
      "num": "7",
      "text": "Deel. Gebruik 'n leidraadbord.",
      "parts": [
       {
        "label": "a)",
        "text": "672 ÷ 16",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "945 ÷ 21",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "860 ÷ 27",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "3 456 ÷ 32",
        "marks": 3
       }
      ]
     },
     {
      "num": "8",
      "text": "Skryf 'n leidraadbord vir 19.",
      "parts": [
       {
        "label": "a)",
        "text": "10 × 19",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "20 × 19",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "5 × 19",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "2 × 19",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Deelprobleme",
    "questions": [
     {
      "num": "9",
      "text": "Los op. Sê wat jy met die res gedoen het.",
      "parts": [
       {
        "label": "a)",
        "text": "400 leerders gaan op 'n uitstappie in busse met 48 sitplekke. Hoeveel busse is nodig?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "1 000 lekkers word in pakkies van 32 verpak. Hoeveel vol pakkies is daar?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "Hoeveel lekkers bly oor?",
        "marks": 1
       }
      ]
     },
     {
      "num": "10",
      "text": "Kontroleer deur te vermenigvuldig: is 856 ÷ 37 = 23 res 5 reg? Skryf ✓ of ✗.",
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
      "text": "'n Vragmotor ry elke uur 85 km. Hoeveel uur neem dit om 2 040 km te ry?",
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
  "chapter": 10,
  "chapterName": "Hoofstuk 10 — Lang Vermenigvuldiging en Deling",
  "topics": [
   {
    "name": "Lang vermenigvuldiging",
    "answers": [
     {
      "num": "Q1a",
      "ans": "3 744",
      "note": "1 404 + 2 340"
     },
     {
      "num": "Q1b",
      "ans": "13 743",
      "note": "3 563 + 10 180"
     },
     {
      "num": "Q1c",
      "ans": "39 285",
      "note": "4 365 + 34 920"
     },
     {
      "num": "Q2a",
      "ans": "21 000",
      "note": "700 × 30"
     },
     {
      "num": "Q2b",
      "ans": "21 696",
      "note": "1 356 + 20 340"
     },
     {
      "num": "Q3",
      "ans": "6 000",
      "note": "125 × 48 = 1 000 + 5 000"
     }
    ]
   },
   {
    "name": "Slim vermenigvuldig",
    "answers": [
     {
      "num": "Q4a",
      "ans": "6 764",
      "note": "7 120 − 356"
     },
     {
      "num": "Q4b",
      "ans": "12 597",
      "note": "12 350 + 247"
     },
     {
      "num": "Q5a",
      "ans": "560",
      "note": "70 × 8 = 140 × 4 = 280 × 2"
     },
     {
      "num": "Q5b",
      "ans": "3 000",
      "note": "250 × 12 = 500 × 6 = 1 000 × 3"
     },
     {
      "num": "Q6",
      "ans": "1 956",
      "note": "163 × 3 = 489; 489 × 4"
     }
    ]
   },
   {
    "name": "Deel deur 2-syfergetalle",
    "answers": [
     {
      "num": "Q7a",
      "ans": "42",
      "note": "40 × 16 = 640; 2 × 16 = 32"
     },
     {
      "num": "Q7b",
      "ans": "45",
      "note": "40 × 21 = 840; 5 × 21 = 105"
     },
     {
      "num": "Q7c",
      "ans": "31 (23)",
      "note": "res 23: 31 × 27 = 837; 860 − 837 = 23"
     },
     {
      "num": "Q7d",
      "ans": "108",
      "note": "100 × 32 = 3 200; 8 × 32 = 256"
     },
     {
      "num": "Q8a",
      "ans": "190",
      "note": ""
     },
     {
      "num": "Q8b",
      "ans": "380",
      "note": ""
     },
     {
      "num": "Q8c",
      "ans": "95",
      "note": "helfte van 190"
     },
     {
      "num": "Q8d",
      "ans": "38",
      "note": ""
     }
    ]
   },
   {
    "name": "Deelprobleme",
    "answers": [
     {
      "num": "Q9a",
      "ans": "9",
      "note": "400 ÷ 48 = 8 res 16: rond op"
     },
     {
      "num": "Q9b",
      "ans": "31",
      "note": "1 000 ÷ 32 = 31 res 8"
     },
     {
      "num": "Q9c",
      "ans": "8",
      "note": ""
     },
     {
      "num": "Q10",
      "ans": "✓",
      "note": "23 × 37 = 851; 851 + 5 = 856"
     },
     {
      "num": "Q11",
      "ans": "24",
      "note": "2 040 ÷ 85; 24 × 85 = 2 040"
     }
    ]
   }
  ]
 }
});
