// Math Magician — Grade 5, Chapter 4 (Getallesinne) — Afrikaans
// Generated from one bilingual source (scripts/math-gr5/gen_ch4.js); edit both languages there.
MathMagician.registerChapter(4, {
 "topics": [
  {
   "id": 401,
   "chapter": 4,
   "name": "Skryf 'n getallesin",
   "fullName": "Getallesinne vir probleme skryf",
   "lesson": {
    "heading": "Getallesinne vir probleme skryf",
    "sub": "Hoofstuk 4 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/child.webp\" srcset=\"/assets/stickers/child@2x.webp 2x\" alt=\"\"><p>'n <strong>Getallesin</strong> vertel 'n storie met getalle en tekens. 'n Blokkie <strong>□</strong> staan vir die getal waarna ons soek.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Van storie na getallesin</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Sipho het 245 plakkers. Hy kry nog en het nou 400. → <span class=\"math\">245 + □ = 400</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>4 houers hou elk 36 eiers. Hoeveel eiers? → <span class=\"math\">4 × 36 = □</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>R480 word gelykop tussen 6 maats verdeel. → <span class=\"math\">480 ÷ 6 = □</span></span></div></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Woorde wat help</div><p>\"meer\", \"altesaam\", \"totaal\" → +. \"oor\", \"spandeer\", \"verskil\" → −. \"elk\", \"groepe van\", \"keer\" → ×. \"gelykop deel\", \"hoeveel groepe\" → ÷. Maar dink altyd aan die storie, nie net aan die woorde nie.</p></div><div class=\"g4-sim\" id=\"g5-s401\"><h4>🎮 Storie na Sin</h4><p class=\"how\">Die blokkie □ staan vir die getal wat jy nog nie ken nie.</p><p data-k=\"story\" style=\"font-size:20px;line-height:1.5;margin:6px 0\"></p><div class=\"g4-row\" data-k=\"opts\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt, shuffle } = window.G4;\n  const story = q(root, 'story'), opts = q(root, 'opts'), out = q(root, 'out');\n  let right = '', why = '', done = false;\n  function fresh() {\n    const it = L.items[rnd(0, L.items.length - 1)];\n    const b = rnd(it.b[0], it.b[1]), a = it.div ? b * rnd(Math.ceil(it.a[0] / b), Math.floor(it.a[1] / b)) : rnd(it.a[0], it.a[1]);\n    const A = fmt(a), B = fmt(b);\n    story.textContent = it.t.replace('{a}', A).replace('{b}', B);\n    // each item lists its right sentence and two wrong ones as templates\n    const fill = s => s.replace(/\\{a\\}/g, A).replace(/\\{b\\}/g, B);\n    right = fill(it.ok); why = it.why;\n    const all = shuffle([right, fill(it.no1), fill(it.no2)]);\n    opts.innerHTML = all.map(s => '<button class=\"g4-btn ghost\" data-s=\"' + s + '\" style=\"font-size:20px\">' + s + '</button>').join('');\n    done = false; out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'new') return fresh();\n    if (t.dataset.s === undefined || done) return;\n    const ok = t.dataset.s === right;\n    t.setAttribute('aria-pressed', 'true');\n    if (ok) done = true;\n    out.className = 'g4-out ' + (ok ? 'good' : 'bad');\n    out.innerHTML = ok ? L.good(right, why) : L.bad(why);\n  });\n  fresh();\n})(__rev({\"items\":[{\"t\":\"Thabo het {a} albasters. Hy wen nog {b}. Hoeveel albasters het hy nou?\",\"ok\":\"{a} + {b} = □\",\"no1\":\"{a} − {b} = □\",\"no2\":\"{a} × {b} = □\",\"why\":\"\\\"Wen nog\\\" maak die getal groter, so tel op.\",\"a\":[120,480],\"b\":[25,95]},{\"t\":\"'n Tenk hou {a} liter water. {b} liter word gebruik. Hoeveel water is oor?\",\"ok\":\"{a} − {b} = □\",\"no1\":\"{a} + {b} = □\",\"no2\":\"{b} − {a} = □\",\"why\":\"Water word opgebruik, so trek die gebruikte deel van die vol tenk af.\",\"a\":[500,900],\"b\":[120,450]},{\"t\":\"Daar is {a} klasse met {b} leerders in elke klas. Hoeveel leerders is daar altesaam?\",\"ok\":\"{a} × {b} = □\",\"no1\":\"{a} + {b} = □\",\"no2\":\"{b} ÷ {a} = □\",\"why\":\"Gelyke groepe: vermenigvuldig die getal groepe met die getal in elke groep.\",\"a\":[3,9],\"b\":[24,38]},{\"t\":\"{a} lekkers word gelykop tussen {b} kinders verdeel. Hoeveel lekkers kry elke kind?\",\"ok\":\"{a} ÷ {b} = □\",\"no1\":\"{b} ÷ {a} = □\",\"no2\":\"{a} × {b} = □\",\"why\":\"Gelykop deel: deel die totaal deur die getal kinders.\",\"a\":[120,240],\"b\":[3,6],\"div\":true},{\"t\":\"Lerato het 'n bietjie geld gehad. Sy het R{b} spandeer en het nou R{a} oor. Hoeveel geld het sy aan die begin gehad?\",\"ok\":\"□ − {b} = {a}\",\"no1\":\"{a} − {b} = □\",\"no2\":\"□ + {a} = {b}\",\"why\":\"Die onbekende is die geld aan die begin: begin − spandeer = oor.\",\"a\":[40,99],\"b\":[15,60]}],\"ask\":\"Lees die storie. Tik die getallesin wat daarby pas.\",\"good\":{\"__fn\":\"(s, why) => 'Ja! <b>' + s + '</b>. ' + why\"},\"bad\":{\"__fn\":\"why => 'Nie hierdie een nie. ' + why\"}}), document.getElementById('g5-s401')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>'n Storie kan twee stappe nodig hê: \"52 passasiers; 17 klim af en 9 klim op\" → <span class=\"math\">52 − 17 + 9 = □</span>.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Naledi het 385 krale. Sy kry nog en het nou 620. Watter getallesin pas?",
     "options": [
      "385 + □ = 620",
      "385 − □ = 620",
      "620 + 385 = □",
      "385 × □ = 620"
     ],
     "answer": 0,
     "topic": "Skryf 'n getallesin"
    },
    {
     "type": "mc",
     "text": "7 laaie hou elk 24 saailinge. Watter getallesin gee die totale getal saailinge?",
     "options": [
      "24 ÷ 7 = □",
      "24 − 7 = □",
      "7 + 24 = □",
      "7 × 24 = □"
     ],
     "answer": 3,
     "topic": "Skryf 'n getallesin"
    },
    {
     "type": "mc",
     "text": "R350 word gelykop tussen 5 maats verdeel. Watter getallesin pas?",
     "options": [
      "350 × 5 = □",
      "5 ÷ 350 = □",
      "350 ÷ 5 = □",
      "350 − 5 = □"
     ],
     "answer": 2,
     "topic": "Skryf 'n getallesin"
    },
    {
     "type": "input",
     "text": "'n Bus het 52 passasiers. By 'n halte klim 17 af en 9 klim op: 52 − 17 + 9 = □. Hoeveel passasiers is nou op die bus?",
     "answer": "44",
     "topic": "Skryf 'n getallesin"
    },
    {
     "type": "mc",
     "text": "Watter storie pas by 150 − □ = 85?",
     "options": [
      "'n Tou was 150 cm lank. 'n Stuk is afgesny en 85 cm is oor.",
      "Een tou is 150 cm en 'n ander is 85 cm. Hoe lank is hulle saam?",
      "150 toue word in bondels van 85 vasgebind."
     ],
     "answer": 0,
     "topic": "Skryf 'n getallesin"
    },
    {
     "type": "input",
     "text": "Mpho dink aan 'n getal en vermenigvuldig dit met 6. Die antwoord is 84. Wat is die getal?",
     "answer": "14",
     "topic": "Skryf 'n getallesin"
    },
    {
     "type": "input",
     "text": "'n Winkel verkoop 3 brode vir R45. Skryf 'n getallesin op papier. Tik dan net die prys van een brood.",
     "answer": "R15",
     "topic": "Skryf 'n getallesin"
    },
    {
     "type": "input",
     "text": "Ayesha het R250. Sy koop 3 boeke teen R65 elk. Hoeveel geld het sy oor?",
     "answer": "R55",
     "topic": "Skryf 'n getallesin"
    }
   ]
  },
  {
   "id": 402,
   "chapter": 4,
   "name": "Vind die ontbrekende getal",
   "fullName": "Getallesinne oplos en deur vervanging kontroleer",
   "lesson": {
    "heading": "Getallesinne oplos en deur vervanging kontroleer",
    "sub": "Hoofstuk 4 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/scales.webp\" srcset=\"/assets/stickers/scales@2x.webp 2x\" alt=\"\"><p>Om 'n getallesin op te los, vind die getal wat <strong>albei kante gelyk</strong> maak. Soms sien jy dit dadelik; soms raai jy en verbeter.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Deur inspeksie (kyk net)</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">63 − 63 = □</span> → □ = 0</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">7&nbsp;654 − □ = 7&nbsp;654</span> → □ = 0: as jy 0 aftrek, verander niks.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><span class=\"math\">□ × 1 = 345</span> → □ = 345: as jy met 1 vermenigvuldig, verander niks.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Deur probeer en verbeter: 7 × □ + 15 = 113</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Probeer 10: <span class=\"math\">7 × 10 + 15 = 85</span>. Te klein.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Probeer 15: <span class=\"math\">7 × 15 + 15 = 120</span>. Te groot.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Probeer 14: <span class=\"math\">7 × 14 + 15 = 98 + 15 = 113</span> ✓</span></div></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Kontroleer deur vervanging</div><p><strong>Vervang</strong> beteken: sit jou antwoord in die plek van die blokkie en bereken. As albei kante gelyk is, is jou antwoord reg.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Maak die stappe ongedaan, die laaste stap eerste</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Ek dink aan 'n getal. Ek vermenigvuldig dit met 3 en tel dan 10 by. Die antwoord is 52. So <span class=\"math\">3 × □ + 10 = 52</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Die laaste stap was + 10, so maak dit eerste ongedaan: <span class=\"math\">52 − 10 = 42</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Maak dan × 3 ongedaan: <span class=\"math\">42 ÷ 3 = 14</span>. My getal is <strong>14</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Toets: <span class=\"math\">3 × 14 + 10 = 42 + 10 = 52</span> ✓</span></div></div><div class=\"g4-sim\" id=\"g5-s402\"><h4>🎮 Raai, Toets, Verbeter</h4><p class=\"how\">Vervang □ met jou raaiskoot, werk die linkerkant uit en gebruik die resultaat om beter te raai.</p><div class=\"g4-big\" data-k=\"sent\" style=\"font-size:26px\"></div><div class=\"g4-row\"><span style=\"font-size:20px\">□ =</span><input class=\"g4-input\" data-k=\"box\" inputmode=\"numeric\" aria-label=\"blokkie\"><button class=\"g4-btn\" data-k=\"try\">Probeer</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 104\" role=\"img\" aria-label=\"albei kante vergelyk\"></svg></div><ul class=\"g4-steps\" data-k=\"log\"></ul><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const sent = q(root, 'sent'), inp = q(root, 'box'), svg = q(root, 'svg'), out = q(root, 'out'), log = q(root, 'log');\n  let m = 0, c = 0, ans = 0, rhs = 0, tries = 0, op = '+';\n  function show(lhs) {\n    const max = Math.max(lhs || 0, rhs) * 1.15 || 1, W = v => Math.max(4, v / max * 300);\n    svg.innerHTML = '<text x=\"10\" y=\"34\" fill=\"#e2e8f0\" font-size=\"20\">' + L.left + '</text><rect x=\"90\" y=\"16\" height=\"26\" rx=\"6\" width=\"' + W(lhs || 0) + '\" fill=\"' + (lhs === rhs ? '#22c55e' : '#fbbf24') + '\"/>' +\n      '<text x=\"10\" y=\"84\" fill=\"#e2e8f0\" font-size=\"20\">' + L.right + '</text><rect x=\"90\" y=\"66\" height=\"26\" rx=\"6\" width=\"' + W(rhs) + '\" fill=\"#9ed43c\"/>' +\n      '<text x=\"' + (96 + W(lhs || 0)) + '\" y=\"36\" fill=\"#fff\" font-size=\"18\" font-weight=\"800\">' + (lhs == null ? '?' : fmt(lhs)) + '</text><text x=\"' + (96 + W(rhs)) + '\" y=\"86\" fill=\"#fff\" font-size=\"18\" font-weight=\"800\">' + fmt(rhs) + '</text>';\n  }\n  function fresh() {\n    m = rnd(3, 12); ans = rnd(11, 60); c = rnd(5, 90); op = Math.random() < 0.5 ? '+' : '−';\n    if (op === '−' && c >= m * ans) c = rnd(1, m * 10);\n    rhs = op === '+' ? m * ans + c : m * ans - c;\n    sent.textContent = m + ' × □ ' + op + ' ' + c + ' = ' + fmt(rhs);\n    inp.value = ''; tries = 0; log.innerHTML = ''; show(null);\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function tryIt() {\n    const g = num(inp.value); if (g === null) return;\n    tries++;\n    const lhs = op === '+' ? m * g + c : m * g - c;\n    show(lhs);\n    log.innerHTML += '<li>□ = ' + g + ': ' + m + ' × ' + g + ' ' + op + ' ' + c + ' = ' + fmt(lhs) + (lhs === rhs ? ' ✓' : lhs > rhs ? ' (' + L.big + ')' : ' (' + L.small + ')') + '</li>';\n    if (lhs === rhs) { out.className = 'g4-out good'; out.innerHTML = L.good(g, tries); }\n    else { out.className = 'g4-out'; out.innerHTML = lhs > rhs ? L.tooBig : L.tooSmall; }\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'try') tryIt(); else if (t.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) tryIt(); });\n  fresh();\n})(__rev({\"left\":\"Links\",\"right\":\"Regs\",\"big\":\"te groot\",\"small\":\"te klein\",\"ask\":\"Raai die getal in die blokkie en tik op Probeer. Die stawe vergelyk albei kante.\",\"tooBig\":\"Die linkerkant is te groot. Probeer 'n kleiner getal.\",\"tooSmall\":\"Die linkerkant is te klein. Probeer 'n groter getal.\",\"good\":{\"__fn\":\"(g, n) => 'Albei kante is gelyk: □ = <b>' + g + '</b>. Jy het ' + n + (n === 1 ? ' poging' : ' pogings') + ' nodig gehad.'\"}}), document.getElementById('g5-s402')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Gebruik jou laaste poging: as 10 vir jou 85 gegee het en jy het 113 nodig, is jy 28 kort. Elke ekstra 1 in die blokkie tel 7 by, en 28 ÷ 7 = 4, so probeer 14.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "□ − 48 = 0. Wat is □?",
     "answer": "48",
     "topic": "Vind die ontbrekende getal"
    },
    {
     "type": "input",
     "text": "5 093 − □ = 5 093. Wat is □?",
     "answer": "0",
     "topic": "Vind die ontbrekende getal"
    },
    {
     "type": "input",
     "text": "□ + 368 = 1 000. Wat is □?",
     "answer": "632",
     "topic": "Vind die ontbrekende getal"
    },
    {
     "type": "input",
     "text": "8 × □ = 96. Wat is □?",
     "answer": "12",
     "topic": "Vind die ontbrekende getal"
    },
    {
     "type": "input",
     "text": "8 × □ + 12 = 116. Wat is □?",
     "answer": "13",
     "topic": "Vind die ontbrekende getal"
    },
    {
     "type": "input",
     "text": "□ ÷ 6 = 45. Wat is □?",
     "answer": "270",
     "topic": "Vind die ontbrekende getal"
    },
    {
     "type": "mc",
     "text": "Lindiwe probeer □ = 20 in 9 × □ − 30 = 186 en kry 150. Wat moet sy volgende probeer?",
     "options": [
      "niks: 20 is reg",
      "'n groter getal",
      "'n kleiner getal"
     ],
     "answer": 1,
     "topic": "Vind die ontbrekende getal"
    },
    {
     "type": "input",
     "text": "Ek dink aan 'n getal. Ek verdubbel dit en tel 25 by. Die antwoord is 145. Wat is my getal?",
     "answer": "60",
     "topic": "Vind die ontbrekende getal"
    }
   ]
  },
  {
   "id": 403,
   "chapter": 4,
   "name": "Gelyk aan albei kante",
   "fullName": "Gelykwaardige getallesinne",
   "lesson": {
    "heading": "Gelykwaardige getallesinne",
    "sub": "Hoofstuk 4 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/scales.webp\" srcset=\"/assets/stickers/scales@2x.webp 2x\" alt=\"\"><p>Die <strong>=</strong>-teken beteken nie \"die antwoord kom volgende\" nie. Dit beteken die twee kante is <strong>ewe veel werd</strong>, soos 'n weegskaal wat gelyk is.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Maak albei kante gelyk</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">25 + 17 = □ + 20</span>: die linkerkant is 42, so □ + 20 moet ook 42 wees → □ = <strong>22</strong> (nie 42 nie!)</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">9 + 8 = 10 + 7</span> is waar: albei kante is 17.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><span class=\"math\">36 × 5 = 18 × □</span>: 18 is die helfte van 36, so die blokkie moet die dubbel van 5 wees → □ = <strong>10</strong>.</span></div></div><div class=\"def-box\"><div class=\"def-box-title\">📖 'n Algemene fout</div><p><span class=\"math\">46 + 28 = 74 + 10 = 84</span> is verkeerd, want 46 + 28 is nie gelyk aan 74 + 10 nie. Skryf elke stap as sy eie sin: <span class=\"math\">46 + 28 = 74</span> en <span class=\"math\">74 + 10 = 84</span>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ As die blokkie in 'n − of 'n ÷ is</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">320 − 98 = □ − 100</span>: die linkerkant is 222. Watter getal minus 100 is 222? Tel die 100 terug by: <span class=\"math\">222 + 100 = 322</span>, so □ = <strong>322</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">60 ÷ 5 = □ ÷ 3</span>: die linkerkant is 12. Watter getal gedeel deur 3 is 12? Vermenigvuldig terug: <span class=\"math\">12 × 3 = 36</span>, so □ = <strong>36</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s403\"><h4>🎮 Hou Dit Gelyk</h4><p class=\"how\">Die =-teken is die middel van 'n wipplank. Maak die regterkant ewe swaar as die linkerkant.</p><div class=\"g4-big\" data-k=\"sent\" style=\"font-size:26px\"></div><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 70 400 125\" role=\"img\" aria-label=\"wipplank\"></svg></div><div class=\"g4-row\"><span style=\"font-size:20px\">□ =</span><input class=\"g4-input\" data-k=\"box\" inputmode=\"numeric\" aria-label=\"blokkie\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const svg = q(root, 'svg'), inp = q(root, 'box'), out = q(root, 'out'), sent = q(root, 'sent');\n  let left = 0, kind = 0, a = 0, b = 0, c = 0, ans = 0;\n  const val = x => kind === 0 ? x + c : kind === 1 ? x - c : x * c;\n  function draw(x) {\n    const r = x == null ? null : val(x);\n    const diff = r == null ? 0 : Math.max(-1, Math.min(1, (r - left) / Math.max(left, 1) * 3));\n    const ang = diff * 14;\n    svg.innerHTML = '<polygon points=\"200,150 180,186 220,186\" fill=\"#94a3b8\"/>' +\n      '<g transform=\"rotate(' + ang + ' 200 150)\"><rect x=\"30\" y=\"144\" width=\"340\" height=\"10\" rx=\"5\" fill=\"#e2e8f0\"/>' +\n      '<rect x=\"40\" y=\"96\" width=\"120\" height=\"44\" rx=\"8\" fill=\"rgba(158,212,60,.2)\" stroke=\"#9ed43c\" stroke-width=\"2\"/><text x=\"100\" y=\"125\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"20\" font-weight=\"800\">' + fmt(left) + '</text>' +\n      '<rect x=\"240\" y=\"96\" width=\"120\" height=\"44\" rx=\"8\" fill=\"rgba(251,191,36,.16)\" stroke=\"#fbbf24\" stroke-width=\"2\"/><text x=\"300\" y=\"125\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"20\" font-weight=\"800\">' + (r == null || r < 0 ? '?' : fmt(r)) + '</text></g>';\n  }\n  function fresh() {\n    kind = rnd(0, 2);\n    if (kind === 0) { a = rnd(120, 900); b = rnd(20, 99); c = Math.round(b / 10) * 10 + (Math.random() < 0.5 ? 10 : 0); if (c === b) c += 10; ans = a + b - c; left = a + b; sent.textContent = fmt(a) + ' + ' + b + ' = □ + ' + c; }\n    else if (kind === 1) { a = rnd(300, 900); b = rnd(21, 99); c = b + rnd(1, 9); ans = a - b + c; left = a - b; sent.textContent = fmt(a) + ' − ' + b + ' = □ − ' + c; }\n    else { c = rnd(2, 9); const f = rnd(2, 5); b = c * f; a = rnd(2, 12); ans = a * f; left = a * b; sent.textContent = a + ' × ' + b + ' = □ × ' + c; }\n    inp.value = ''; draw(null); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('input', e => { if (e.target === inp) { const x = num(inp.value); draw(x); } });\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'new') return fresh();\n    if (t.dataset.k !== 'check') return;\n    const x = num(inp.value); if (x === null) return;\n    const r = val(x);\n    out.className = 'g4-out ' + (r === left ? 'good' : 'bad');\n    out.innerHTML = r === left ? L.good(fmt(left)) : L.bad(fmt(r), fmt(left), r > left);\n  });\n  fresh();\n})(__rev({\"ask\":\"Tik die getal vir □. Kyk na die wipplank: dit is gelyk as albei kante ewe veel werd is.\",\"good\":{\"__fn\":\"v => 'Gelyk! Albei kante is <b>' + v + '</b> werd.'\"},\"bad\":{\"__fn\":\"(r, l, big) => 'Jou regterkant is ' + r + ', maar die linkerkant is ' + l + '. Probeer \\\\'n ' + (big ? 'kleiner' : 'groter') + ' getal.'\"}}), document.getElementById('g5-s403')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Soek 'n kortpad voordat jy bereken: in 125 + 250 = 250 + □ het die getalle net plekke omgeruil, so □ = 125.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "36 + 27 = □ + 30. Wat is □?",
     "answer": "33",
     "topic": "Gelyk aan albei kante"
    },
    {
     "type": "mc",
     "text": "Watter getallesin is waar?",
     "options": [
      "7 + 6 = 8 + 5",
      "7 + 6 = 8 + 6",
      "7 + 6 = 13 + 1",
      "7 + 6 = 6 − 7"
     ],
     "answer": 0,
     "topic": "Gelyk aan albei kante"
    },
    {
     "type": "input",
     "text": "450 − 99 = □ − 100. Wat is □?",
     "answer": "451",
     "topic": "Gelyk aan albei kante"
    },
    {
     "type": "input",
     "text": "44 × 4 = 22 × □. Wat is □?",
     "answer": "8",
     "topic": "Gelyk aan albei kante"
    },
    {
     "type": "mc",
     "text": "Thandi skryf 35 + 27 = 62 + 20 = 82. Wat is verkeerd?",
     "options": [
      "Niks is verkeerd nie.",
      "35 + 27 is nie gelyk aan 62 + 20 nie.",
      "35 + 27 is nie 62 nie."
     ],
     "answer": 1,
     "topic": "Gelyk aan albei kante"
    },
    {
     "type": "input",
     "text": "340 + 175 = 175 + □. Wat is □?",
     "answer": "340",
     "topic": "Gelyk aan albei kante"
    },
    {
     "type": "input",
     "text": "6 × 14 = 3 × □. Wat is □?",
     "answer": "28",
     "topic": "Gelyk aan albei kante"
    },
    {
     "type": "input",
     "text": "Zola en Mia het ewe veel geld. Zola het drie R20-note en twee R5-munte. Mia het net R10-note. Hoeveel R10-note het Mia?",
     "answer": "7",
     "topic": "Gelyk aan albei kante"
    }
   ]
  },
  {
   "id": 404,
   "chapter": 4,
   "name": "Eienskappe",
   "fullName": "Eienskappe in getallesinne gebruik",
   "lesson": {
    "heading": "Eienskappe in getallesinne gebruik",
    "sub": "Hoofstuk 4 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/robot.webp\" srcset=\"/assets/stickers/robot@2x.webp 2x\" alt=\"\"><p>Die eienskappe van die bewerkings is reëls wat <strong>altyd waar</strong> is. Hulle help jou om getallesinne te kontroleer en vinnig te bereken.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die eienskappe</div><p><strong>Kommutatief:</strong> <span class=\"math\">38 × 25 = 25 × 38</span> (ook vir +, maar nie vir − of ÷ nie). <strong>Assosiatief:</strong> <span class=\"math\">15 × (4 × 9) = (15 × 4) × 9</span>. <strong>Distributief:</strong> <span class=\"math\">7 × 43 = 7 × 40 + 7 × 3</span>. <strong>0 en 1:</strong> <span class=\"math\">n + 0 = n</span> en <span class=\"math\">n × 1 = n</span>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Gebruik hulle in plaas van lang somme</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">(26 × 39) + (26 × 1) = 26 × 40 = 1&nbsp;040</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>24 × 17 is een groep van 17 minder as 25 × 17, so die verskil is <strong>17</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><span class=\"math\">4 × 37 × 25 = 37 × (4 × 25) = 37 × 100 = 3&nbsp;700</span></span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span><span class=\"math\">6 × 99 = 6 × 100 − 6 × 1 = 600 − 6 = 594</span></span></div></div><div class=\"g4-sim\" id=\"g5-s404\"><h4>🎮 Waar of Vals?</h4><p class=\"how\">Elke stelling toets 'n eienskap van die bewerkings.</p><div class=\"g4-big\" data-k=\"st\" style=\"font-size:22px;min-height:40px;word-break:break-word\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-v=\"true\">Waar</button><button class=\"g4-btn\" data-v=\"false\">Vals</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div><p data-k=\"score\" style=\"font-size:16px;opacity:.75;margin:8px 0 0\"></p></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const st = q(root, 'st'), out = q(root, 'out'), sc = q(root, 'score');\n  let truth = true, reason = '', done = false, right = 0, tries = 0;\n  const MAKERS = [\n    () => { const a = rnd(12, 99), b = rnd(12, 99); return [a + ' × ' + b + ' = ' + b + ' × ' + a, true, L.r.comm]; },\n    () => { const a = rnd(40, 99), b = rnd(11, 39); return [a + ' − ' + b + ' = ' + b + ' − ' + a, false, L.r.subOrder]; },\n    () => { const a = rnd(12, 49), b = rnd(12, 49); return ['(' + a + ' × ' + b + ') + (' + a + ' × 1) = ' + a + ' × ' + (b + 1), true, L.r.dist]; },\n    () => { const a = rnd(3, 9), b = rnd(2, 9) * 10, c = rnd(2, 9); return [a + ' × (' + b + ' + ' + c + ') = ' + a + ' × ' + b + ' + ' + c, false, L.r.distBoth]; },\n    () => { const a = rnd(100, 999); return [fmt(a) + ' + 0 = ' + fmt(a), true, L.r.zero]; },\n    () => { const a = rnd(12, 99); return [a + ' ÷ 1 = 1', false, L.r.one]; },\n    () => { const a = rnd(11, 60), b = rnd(11, 60), c = rnd(2, 30); return ['(' + a + ' + ' + b + ') + ' + c + ' = ' + a + ' + (' + b + ' + ' + c + ')', true, L.r.assoc]; },\n    () => { const c = 2, b = 4, a = b * c * rnd(2, 9); return ['(' + a + ' ÷ ' + b + ') ÷ ' + c + ' = ' + a + ' ÷ (' + b + ' ÷ ' + c + ')', false, L.r.divGroup]; },\n    () => { const a = rnd(11, 40), b = rnd(11, 40); return [(a + 1) + ' × ' + b + ' − ' + a + ' × ' + b + ' = ' + b, true, L.r.oneMore]; },\n    () => { const a = rnd(100, 999); return [fmt(a) + ' × 0 = ' + fmt(a), false, L.r.timesZero]; }\n  ];\n  function fresh() {\n    const [s, t, r] = MAKERS[rnd(0, MAKERS.length - 1)]();\n    st.textContent = s; truth = t; reason = r; done = false;\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'new') return fresh();\n    if (!t.dataset.v || done) return;\n    done = true; tries++;\n    const ok = (t.dataset.v === 'true') === truth; if (ok) right++;\n    out.className = 'g4-out ' + (ok ? 'good' : 'bad');\n    out.innerHTML = (ok ? L.yes : L.no) + ' ' + (truth ? L.isTrue : L.isFalse) + ' ' + reason;\n    sc.textContent = L.score(right, tries);\n  });\n  fresh();\n})(__rev({\"r\":{\"comm\":\"Jy mag in enige volgorde vermenigvuldig (of optel).\",\"subOrder\":\"By aftrek maak die volgorde saak: as jy die getalle omruil, verander die antwoord.\",\"dist\":\"Distributief: dieselfde getal word in albei dele vermenigvuldig, so jy kan die ander twee getalle eers optel en dan net een keer vermenigvuldig.\",\"distBoth\":\"Albei dele in die hakie moet vermenigvuldig word, byvoorbeeld 7 × (20 + 3) = 7 × 20 + 7 × 3.\",\"zero\":\"As jy 0 bytel, bly die getal dieselfde.\",\"one\":\"As jy deur 1 deel, bly die getal dieselfde, so die antwoord is die getal self, nie 1 nie.\",\"assoc\":\"Assosiatief: jy mag getalle op enige manier groepeer as jy optel.\",\"divGroup\":\"By deling maak die groepering saak. Byvoorbeeld (48 ÷ 4) ÷ 2 = 6, maar 48 ÷ (4 ÷ 2) = 24.\",\"oneMore\":\"Een groep meer van dieselfde getal: die verskil is presies daardie getal.\",\"timesZero\":\"Enige getal keer 0 is 0.\"},\"ask\":\"Is die getallesin waar of vals? Probeer om nie te bereken nie: gebruik die eienskappe.\",\"yes\":\"Goed raakgesien!\",\"no\":\"Kyk weer.\",\"isTrue\":\"Dit is <b>waar</b>.\",\"isFalse\":\"Dit is <b>vals</b>.\",\"score\":{\"__fn\":\"(a, b) => 'Telling: ' + a + ' uit ' + b\"}}), document.getElementById('g5-s404')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>As 'n stelling moeilik lyk om te bereken, toets dit waarskynlik 'n eienskap. Soek eers die patroon.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Watter stelling is waar?",
     "options": [
      "9 × □ = 9 − □",
      "9 × □ = □ + 9",
      "9 × □ = □ × 9",
      "9 × □ = 9 + □"
     ],
     "answer": 2,
     "topic": "Eienskappe"
    },
    {
     "type": "mc",
     "text": "Hoeveel is 36 × 14 minder as 37 × 14?",
     "options": [
      "50",
      "1",
      "14",
      "37"
     ],
     "answer": 2,
     "topic": "Eienskappe"
    },
    {
     "type": "mc",
     "text": "(43 × 28) + (43 × 2) = ?",
     "options": [
      "43 × 3",
      "43 × 30",
      "43 × 56",
      "430"
     ],
     "answer": 1,
     "topic": "Eienskappe"
    },
    {
     "type": "mc",
     "text": "Watter een is gelykwaardig aan 12 × (5 × 8)?",
     "options": [
      "(12 × 5) × 8",
      "(12 × 5) + (12 × 8)",
      "12 + 5 + 8",
      "12 × 5 + 8"
     ],
     "answer": 0,
     "topic": "Eienskappe"
    },
    {
     "type": "input",
     "text": "6 × 58 = 6 × 50 + 6 × □. Wat is □?",
     "answer": "8",
     "topic": "Eienskappe"
    },
    {
     "type": "input",
     "text": "2 806 × 1 = ?",
     "answer": "2 806",
     "topic": "Eienskappe"
    },
    {
     "type": "input",
     "text": "Gebruik 'n eienskap om 4 × 63 × 25 vinnig uit te werk.",
     "answer": "6 300",
     "topic": "Eienskappe"
    },
    {
     "type": "input",
     "text": "'n Doos hou 98 vetkryte. Hoeveel vetkryte is daar in 7 dose? Gebruik 7 × 100 − 7 × 2.",
     "answer": "686",
     "topic": "Eienskappe"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 4,
  "chapterName": "Getallesinne",
  "topics": [
   {
    "name": "Skryf 'n getallesin",
    "questions": [
     {
      "num": "1",
      "text": "Skryf 'n getallesin met □ vir elke storie. Moenie dit oplos nie.",
      "parts": [
       {
        "label": "a)",
        "text": "'n Boer het 1 250 skape gehad. Hy het 'n paar verkoop en het 875 oor.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "8 tafels het elk 6 stoele. Hoeveel stoele?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "'n Lint van 96 cm word in 4 gelyke stukke gesny. Hoe lank is elke stuk?",
        "marks": 1
       }
      ]
     },
     {
      "num": "2",
      "text": "Skryf 'n kort storie vir elke getallesin. Los dit dan op.",
      "parts": [
       {
        "label": "a)",
        "text": "35 × 4 = □",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "500 − 175 = □",
        "marks": 2
       }
      ]
     },
     {
      "num": "3",
      "text": "Skryf een getallesin en los dit op: 'n saal het 24 rye van 30 stoele. 85 stoele is leeg. Hoeveel mense sit?",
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
    "name": "Vind die ontbrekende getal",
    "questions": [
     {
      "num": "4",
      "text": "Los op deur inspeksie.",
      "parts": [
       {
        "label": "a)",
        "text": "453 + □ = 453",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "□ × 1 = 2 806",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "48 ÷ □ = 1",
        "marks": 1
       }
      ]
     },
     {
      "num": "5",
      "text": "Los op deur probeer en verbeter. Wys jou pogings.",
      "parts": [
       {
        "label": "a)",
        "text": "6 × □ + 18 = 120",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "□ × □ = 144",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "Kontroleer deur vervanging: is □ = 25 die oplossing van 4 × □ − 12 = 88?",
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
    "name": "Gelyk aan albei kante",
    "questions": [
     {
      "num": "7",
      "text": "Vind □ om elke getallesin waar te maak.",
      "parts": [
       {
        "label": "a)",
        "text": "148 + 36 = □ + 40",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "500 − 199 = □ − 200",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "24 × 5 = 12 × □",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "72 ÷ 8 = □ ÷ 4",
        "marks": 1
       }
      ]
     },
     {
      "num": "8",
      "text": "Skryf ✓ as die getallesin waar is en ✗ as dit vals is.",
      "parts": [
       {
        "label": "a)",
        "text": "15 + 26 = 26 + 15",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "40 − 15 = 15 − 40",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "7 × 8 = 8 × 7",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Eienskappe",
    "questions": [
     {
      "num": "9",
      "text": "Vul die ontbrekende getal in.",
      "parts": [
       {
        "label": "a)",
        "text": "38 × 25 = 25 × □",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "(17 + 28) + 12 = 17 + (□ + 12)",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "9 × 56 = 9 × 50 + 9 × □",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "4 506 + □ = 4 506",
        "marks": 1
       }
      ]
     },
     {
      "num": "10",
      "text": "Gebruik die distributiewe eienskap om te bereken.",
      "parts": [
       {
        "label": "a)",
        "text": "8 × 49",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "12 × 101",
        "marks": 2
       }
      ]
     },
     {
      "num": "11",
      "text": "Hoeveel meer is 31 × 24 as 30 × 24? Verduidelik hoe jy weet sonder om albei te bereken.",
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
  "chapter": 4,
  "chapterName": "Hoofstuk 4 — Getallesinne",
  "topics": [
   {
    "name": "Skryf 'n getallesin",
    "answers": [
     {
      "num": "Q1a",
      "ans": "1 250 − □ = 875",
      "note": "aanvaar ook 875 + □ = 1 250"
     },
     {
      "num": "Q1b",
      "ans": "8 × 6 = □",
      "note": ""
     },
     {
      "num": "Q1c",
      "ans": "96 ÷ 4 = □",
      "note": ""
     },
     {
      "num": "Q2a",
      "ans": "35 × 4 = 140",
      "note": "enige storie met 4 gelyke groepe van 35 (of 35 groepe van 4)"
     },
     {
      "num": "Q2b",
      "ans": "500 − 175 = 325",
      "note": "enige wegneem- of verskilstorie"
     },
     {
      "num": "Q3",
      "ans": "24 × 30 − 85 = 635",
      "note": "720 stoele, 85 leeg"
     }
    ]
   },
   {
    "name": "Vind die ontbrekende getal",
    "answers": [
     {
      "num": "Q4a",
      "ans": "0",
      "note": "om 0 by te tel, verander niks"
     },
     {
      "num": "Q4b",
      "ans": "2 806",
      "note": "om met 1 te vermenigvuldig, verander niks"
     },
     {
      "num": "Q4c",
      "ans": "48",
      "note": "'n getal gedeel deur homself is 1"
     },
     {
      "num": "Q5a",
      "ans": "17",
      "note": "6 × 17 + 18 = 102 + 18 = 120"
     },
     {
      "num": "Q5b",
      "ans": "12",
      "note": "12 × 12 = 144"
     },
     {
      "num": "Q6",
      "ans": "4 × 25 − 12 = 88",
      "note": "ja: 100 − 12 = 88"
     }
    ]
   },
   {
    "name": "Gelyk aan albei kante",
    "answers": [
     {
      "num": "Q7a",
      "ans": "144",
      "note": "albei kante 184"
     },
     {
      "num": "Q7b",
      "ans": "501",
      "note": "albei kante 301"
     },
     {
      "num": "Q7c",
      "ans": "10",
      "note": "albei kante 120"
     },
     {
      "num": "Q7d",
      "ans": "36",
      "note": "albei kante 9"
     },
     {
      "num": "Q8a",
      "ans": "✓",
      "note": "waar: die volgorde maak nie saak by optel nie"
     },
     {
      "num": "Q8b",
      "ans": "✗",
      "note": "vals: 25 is nie gelyk aan 15 − 40 nie"
     },
     {
      "num": "Q8c",
      "ans": "✓",
      "note": "waar: albei kante is 56"
     }
    ]
   },
   {
    "name": "Eienskappe",
    "answers": [
     {
      "num": "Q9a",
      "ans": "38",
      "note": "kommutatief"
     },
     {
      "num": "Q9b",
      "ans": "28",
      "note": "assosiatief"
     },
     {
      "num": "Q9c",
      "ans": "6",
      "note": "distributief: 56 = 50 + 6"
     },
     {
      "num": "Q9d",
      "ans": "0",
      "note": "om 0 by te tel"
     },
     {
      "num": "Q10a",
      "ans": "392",
      "note": "8 × 50 − 8 × 1 = 400 − 8"
     },
     {
      "num": "Q10b",
      "ans": "1 212",
      "note": "12 × 100 + 12 × 1 = 1 200 + 12"
     },
     {
      "num": "Q11",
      "ans": "24",
      "note": "een groep van 24 meer"
     }
    ]
   }
  ]
 }
});
