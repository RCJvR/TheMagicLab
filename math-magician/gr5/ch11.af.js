// Math Magician — Grade 5, Chapter 11 (Finansiële Wiskunde) — Afrikaans
// Generated from one bilingual source (scripts/math-gr5/gen_ch11.js); edit both languages there.
MathMagician.registerChapter(11, {
 "topics": [
  {
   "id": 1101,
   "chapter": 11,
   "name": "Rand en sent",
   "fullName": "Rand en sent: note, munte en omskakeling",
   "lesson": {
    "heading": "Rand en sent: note, munte en omskakeling",
    "sub": "Hoofstuk 11 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/sa-flag.webp\" srcset=\"/assets/stickers/sa-flag@2x.webp 2x\" alt=\"\"><p>Suid-Afrikaanse geld word in <strong>rand (R)</strong> en <strong>sent (c)</strong> getel. <strong>R1 = 100c</strong>. Ons skryf R12,50 vir 12 rand en 50 sent.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Omskakel</div><p>Rand na sent: × 100. R12,50 = 1 200c + 50c = <strong>1 250c</strong>.<br>Sent na rand: elke 100c is R1. 375c = <strong>R3,75</strong>; 1 205c = <strong>R12,05</strong> (5 sent word as ,05 geskryf).</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vergelyk en afrond</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Wat is meer, R4,05 of 450c? R4,05 = 405c, so <strong>450c</strong> is meer.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>R47,60 afgerond tot die naaste rand is <strong>R48</strong>, want 60c is meer as 'n halwe rand.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Die minste note en munte vir R137</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Neem die grootste noot wat pas: R100. R37 bly oor.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Dan R20 (R17 bly oor), R10 (R7 bly oor), R5 (R2 bly oor) en R2.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Dit is R100 + R20 + R10 + R5 + R2: <strong>5 note en munte</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s1101\"><h4>🎮 Minste Note en Munte</h4><p class=\"how\">Suid-Afrikaanse note: R200, R100, R50, R20, R10. Munte: R5, R2, R1, 50c, 20c, 10c.</p><div class=\"g4-big\" data-k=\"goal\" style=\"font-size:30px\"></div><div class=\"g4-row\" data-k=\"pieces\" style=\"flex-wrap:wrap\"></div><div data-k=\"tray\" style=\"min-height:40px;text-align:center;margin:6px 0\"></div><p data-k=\"tot\" style=\"text-align:center;font-size:17px;margin:4px 0\"></p><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"undo\">↶ Neem terug</button><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const out = q(root, 'out'), goal = q(root, 'goal'), tray = q(root, 'tray'), tot = q(root, 'tot');\n  const PIECES = [20000, 10000, 5000, 2000, 1000, 500, 200, 100, 50, 20, 10];\n  const money = c => 'R' + fmt(Math.floor(c / 100)) + (c % 100 ? ',' + String(c % 100).padStart(2, '0') : '');\n  const lab = c => c >= 100 ? 'R' + c / 100 : c + 'c';\n  let want = 0, paid = [];\n  const best = v => { let n = 0; PIECES.forEach(p => { n += Math.floor(v / p); v %= p; }); return n; };\n  function draw() {\n    const s = paid.reduce((a, b) => a + b, 0);\n    tray.innerHTML = paid.length ? paid.slice().sort((a, b) => b - a).map(p => '<span style=\"display:inline-block;margin:3px;padding:4px 8px;border-radius:' + (p >= 1000 ? '4px' : '50%') + ';background:' + (p >= 1000 ? '#166534' : p >= 100 ? '#a16207' : '#78716c') + ';color:#fff;font-weight:800;font-size:15px;min-width:34px;text-align:center\">' + lab(p) + '</span>').join('') : '<span style=\"opacity:.85\">' + L.empty + '</span>';\n    tot.textContent = L.total(money(s), paid.length);\n  }\n  function fresh() {\n    want = rnd(12, 1999) * 100 + (Math.random() < 0.6 ? rnd(1, 9) * 10 : 0); paid = [];\n    goal.textContent = money(want); draw(); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.p) { paid.push(+b.dataset.p); draw(); return; }\n    if (b.dataset.k === 'undo') { paid.pop(); draw(); return; }\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.k !== 'check') return;\n    const s = paid.reduce((a, c) => a + c, 0), m = best(want);\n    if (s !== want) { out.className = 'g4-out bad'; out.innerHTML = s > want ? L.over(money(s - want)) : L.under(money(want - s)); return; }\n    out.className = 'g4-out ' + (paid.length === m ? 'good' : 'bad');\n    out.innerHTML = paid.length === m ? L.good(m) : L.more(paid.length, m);\n  });\n  q(root, 'pieces').innerHTML = PIECES.map(p => '<button class=\"g4-btn ghost\" data-p=\"' + p + '\" style=\"min-width:64px\">' + lab(p) + '</button>').join('');\n  fresh();\n})(__rev({\"empty\":\"Nog niks nie\",\"total\":{\"__fn\":\"(m, n) => 'Jy het ' + m + ' betaal met ' + n + (n === 1 ? ' stuk.' : ' stukke.')\"},\"ask\":\"Betaal die presiese bedrag met so min note en munte as wat jy kan.\",\"over\":{\"__fn\":\"d => 'Te veel: jy het ' + d + ' ekstra betaal. Haal iets af.'\"},\"under\":{\"__fn\":\"d => 'Nog nie genoeg nie: ' + d + ' moet nog betaal word.'\"},\"good\":{\"__fn\":\"m => 'Reg! ' + m + ' stukke is die minste moontlik: begin met die grootste noot wat pas.'\"},\"more\":{\"__fn\":\"(n, m) => 'Die bedrag is reg, maar jy het ' + n + ' stukke gebruik. Dit kan met ' + m + ' gedoen word. Gebruik eers groter note en munte.'\"}}), document.getElementById('g5-s1101')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>As jy met rand en sent saam werk, skakel eers alles na sent om.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "R18,75 = ? sent",
     "answer": "1 875",
     "topic": "Rand en sent"
    },
    {
     "type": "mc",
     "text": "640c is dieselfde as …",
     "options": [
      "R6,40",
      "R64,00",
      "R0,64",
      "R640"
     ],
     "answer": 0,
     "topic": "Rand en sent"
    },
    {
     "type": "input",
     "text": "Wat is die minste note en munte wat jy nodig het om presies R85 te betaal?",
     "answer": "4",
     "topic": "Rand en sent"
    },
    {
     "type": "mc",
     "text": "Watter een is meer: R6,07 of 670c?",
     "options": [
      "R6,07",
      "Hulle is dieselfde.",
      "Jy kan nie sê nie.",
      "670c"
     ],
     "answer": 3,
     "topic": "Rand en sent"
    },
    {
     "type": "input",
     "text": "R7,30 + R2,90 = ? sent",
     "answer": "1 020",
     "topic": "Rand en sent"
    },
    {
     "type": "input",
     "text": "Rond R83,20 af tot die naaste rand. (Tik die getal rand.)",
     "answer": "83",
     "topic": "Rand en sent"
    },
    {
     "type": "input",
     "text": "Hoeveel R5-munte maak R100?",
     "answer": "20",
     "topic": "Rand en sent"
    },
    {
     "type": "input",
     "text": "Zanele het drie R20-note, vier R5-munte en sewe 50c-munte. Hoeveel geld het sy? (Tik dit soos R12,50.)",
     "answer": "R83,50",
     "topic": "Rand en sent"
    }
   ]
  },
  {
   "id": 1102,
   "chapter": 11,
   "name": "Wins en verlies",
   "fullName": "Koop en verkoop: wins en verlies",
   "lesson": {
    "heading": "Koop en verkoop: wins en verlies",
    "sub": "Hoofstuk 11 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/ice-cream.webp\" srcset=\"/assets/stickers/ice-cream@2x.webp 2x\" alt=\"\"><p>Winkels koop goed teen 'n <strong>kosprys</strong> en verkoop dit teen 'n <strong>verkoopprys</strong>. As jy vir meer verkoop as wat dit gekos het, maak jy 'n <strong>wins</strong>. As jy vir minder verkoop, ly jy 'n <strong>verlies</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Wins en verlies</div><p>wins = verkoopprys − kosprys (as jy vir meer verkoop)<br>verlies = kosprys − verkoopprys (as jy vir minder verkoop)</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Snoepiewinkel</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Thabo koop 12 appels vir R36 en verkoop elkeen vir R5. Hy kry 12 × R5 = R60, so sy wins is R60 − R36 = <strong>R24</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>'n Pak van 24 sappies kos R180. R7 elk gee R168 ('n verlies). R8 elk gee R192, so <strong>R8</strong> is die laagste prys sonder 'n verlies.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Werk terug van die wins af</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Dit kos R60 om 20 muffins te bak en jy wil 'n wins van R40 maak. Jy moet <span class=\"math\">60 + 40 = 100</span> rand kry, so elke muffin moet vir <span class=\"math\">100 ÷ 20 = 5</span> verkoop: <strong>R5</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Jy verkoop 30 penne teen R5 elk en maak 'n wins van R45. Jy kry <span class=\"math\">30 × 5 = 150</span> rand. Trek die wins af om die koste te kry: <span class=\"math\">150 − 45 = 105</span>. Die penne het jou <strong>R105</strong> gekos.</span></div></div><div class=\"g4-sim\" id=\"g5-s1102\"><h4>🎮 Snoepiewinkelprys</h4><p class=\"how\">Jy verkoop elke item in die pak teen dieselfde prys.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:20px\"></div><div class=\"g4-row\" style=\"align-items:center\"><button class=\"g4-btn ghost\" data-d=\"-5\">−5</button><button class=\"g4-btn ghost\" data-d=\"-1\">−1</button><span data-k=\"price\" style=\"font-size:30px;font-weight:900;min-width:70px;text-align:center\"></span><button class=\"g4-btn ghost\" data-d=\"1\">+1</button><button class=\"g4-btn ghost\" data-d=\"5\">+5</button></div><p data-k=\"sum\" style=\"text-align:center;font-size:18px;margin:6px 0\"></p><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const task = q(root, 'task'), out = q(root, 'out'), pr = q(root, 'price'), sum = q(root, 'sum');\n  let n = 12, cost = 50, goal = 10, price = 1;\n  function show() {\n    const inc = n * price, p = inc - cost;\n    pr.textContent = 'R' + price;\n    sum.innerHTML = L.sum(n, price, fmt(inc), fmt(cost), p);\n  }\n  function fresh() {\n    n = [6, 8, 10, 12, 15, 20, 24][rnd(0, 6)]; cost = rnd(n * 2, n * 6); goal = Math.random() < 0.3 ? 0 : rnd(1, 6) * 5; price = 1;\n    task.textContent = goal ? L.task(n, cost, goal) : L.even(n, cost);\n    show(); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.d) { price = Math.max(1, Math.min(30, price + +b.dataset.d)); show(); return; }\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.k !== 'check') return;\n    const best = Math.ceil((cost + goal) / n), p = n * price - cost;\n    if (price === best) { out.className = 'g4-out good'; out.innerHTML = L.good(price, p); }\n    else { out.className = 'g4-out bad'; out.innerHTML = p < goal ? L.low : L.high(price - 1, n * (price - 1) - cost); }\n  });\n  fresh();\n})(__rev({\"task\":{\"__fn\":\"(n, c, g) => \\\"'n Pak van \\\" + n + ' items kos R' + c + '. Vind die laagste prys per item wat \\\\'n wins van minstens R' + g + ' maak.'\"},\"even\":{\"__fn\":\"(n, c) => \\\"'n Pak van \\\" + n + ' items kos R' + c + '. Vind die laagste prys per item sodat jy nie \\\\'n verlies ly nie.'\"},\"sum\":{\"__fn\":\"(n, p, inc, c, pr) => n + ' × R' + p + ' = R' + inc + ' inkomste. Koste R' + c + '. ' + (pr > 0 ? '<strong style=\\\"color:#22c55e\\\">Wins R' + pr + '</strong>' : pr < 0 ? '<strong style=\\\"color:#f43f5e\\\">Verlies R' + (-pr) + '</strong>' : '<strong>Geen wins, geen verlies</strong>')\"},\"ask\":\"Verander die prys met die knoppies, en tik dan op Toets.\",\"good\":{\"__fn\":\"(p, pr) => 'Reg! R' + p + ' elk is die laagste prys wat werk' + (pr ? ' (wins R' + pr + ').' : '.')\"},\"low\":\"Te laag: jy maak nie genoeg nie. Verhoog die prys.\",\"high\":{\"__fn\":\"(p, pr) => 'Dit werk, maar jy kan minder vra: R' + p + ' elk gee ' + (pr >= 0 ? 'R' + pr : \\\"'n verlies van R\\\" + (-pr)) + '. Vind die laagste prys.'\"}}), document.getElementById('g5-s1102')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Werk eers die totale geld uit wat jy kry (inkomste), en vergelyk dit dan met wat jy betaal het.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "'n Speelding kos 'n winkel R30. Die winkel verkoop dit vir R45. Wat is die wins, in rand?",
     "answer": "15",
     "topic": "Wins en verlies"
    },
    {
     "type": "mc",
     "text": "Ayanda het 'n sak vir R80 gekoop en dit vir R65 verkoop. Wat het gebeur?",
     "options": [
      "'n verlies van R145",
      "'n wins van R145",
      "'n verlies van R15",
      "'n wins van R15"
     ],
     "answer": 2,
     "topic": "Wins en verlies"
    },
    {
     "type": "input",
     "text": "Thabo koop 14 lemoene vir R40 en verkoop elke lemoen vir R4. Wat is sy wins, in rand?",
     "answer": "16",
     "topic": "Wins en verlies"
    },
    {
     "type": "mc",
     "text": "Wat beteken wins?",
     "options": [
      "Die geld wat jy uitgegee het",
      "Vir meer verkoop as wat dit gekos het",
      "Vir minder verkoop as wat dit gekos het",
      "Die prys wat jy betaal het"
     ],
     "answer": 1,
     "topic": "Wins en verlies"
    },
    {
     "type": "input",
     "text": "'n Pakkie van 20 lekkers kos R30. Lerato verkoop elke lekker vir R2. Wat is haar wins, in rand?",
     "answer": "10",
     "topic": "Wins en verlies"
    },
    {
     "type": "input",
     "text": "Dit kos R70 om 10 kolwyntjies te bak. Teen watter prys moet elke kolwyntjie verkoop om 'n wins van R50 te maak? (in rand)",
     "answer": "12",
     "topic": "Wins en verlies"
    },
    {
     "type": "input",
     "text": "Sipho het 25 suigstokkies teen R4 elk verkoop en 'n wins van R35 gemaak. Hoeveel het die suigstokkies hom gekos, in rand?",
     "answer": "65",
     "topic": "Wins en verlies"
    },
    {
     "type": "input",
     "text": "'n Pak van 18 sappies kos R120. Wat is die laagste prys in hele rand vir elke sappie sodat daar geen verlies is nie?",
     "answer": "7",
     "topic": "Wins en verlies"
    }
   ]
  },
  {
   "id": 1103,
   "chapter": 11,
   "name": "Begrotings en spaar",
   "fullName": "Begrotings: inkomste, uitgawes en spaar",
   "lesson": {
    "heading": "Begrotings: inkomste, uitgawes en spaar",
    "sub": "Hoofstuk 11 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/kraal.webp\" srcset=\"/assets/stickers/kraal@2x.webp 2x\" alt=\"\"><p>'n <strong>Begroting</strong> is 'n plan vir jou geld: hoeveel inkom (<strong>inkomste</strong>), hoeveel uitgaan (<strong>uitgawes</strong>) en hoeveel jy <strong>spaar</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Beplanning</div><p>inkomste − uitgawes = geld wat oorbly (om te spaar of te spandeer)<br>Om uit te vind hoe lank dit neem om te spaar: deel wat jy nog nodig het deur wat jy elke keer spaar, en <strong>rond op</strong> as daar 'n res is.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Maandelikse begroting</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Inkomste R1&nbsp;200. Kos R450, vervoer R280, lugtyd R150. Uitgawes: 450 + 280 + 150 = R880. Gespaar: 1&nbsp;200 − 880 = <strong>R320</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Om R45 per week te spaar vir 'n R400-foon: 400 ÷ 45 = 8 res 40. Ná 8 weke het sy net R360, so sy het <strong>9 weke</strong> nodig.</span></div></div><div class=\"g4-sim\" id=\"g5-s1103\"><h4>🎮 Spaarfles</h4><p class=\"how\">Die groen lyn wys die prys. Elke week gaan dieselfde bedrag in die fles.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:19px\"></div><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 260\" style=\"max-width:300px\" role=\"img\" aria-label=\"spaarfles\"></svg></div><div class=\"g4-row\" style=\"font-size:20px;align-items:center\"><input class=\"g4-input\" data-k=\"weeks\" inputmode=\"numeric\" aria-label=\"weke\" style=\"width:70px\"> weke</div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const task = q(root, 'task'), svg = q(root, 'svg'), out = q(root, 'out'), inp = q(root, 'weeks');\n  let G = 300, S = 0, w = 25;\n  function jar(weeks) {\n    const have = Math.min(G, S + weeks * w), h = have / G * 200;\n    let g = '<path d=\"M120 30 V230 Q120 250 140 250 H260 Q280 250 280 230 V30\" fill=\"rgba(255,255,255,.04)\" stroke=\"#e2e8f0\" stroke-width=\"4\"/>';\n    g += '<rect x=\"123\" y=\"' + (248 - h).toFixed(1) + '\" width=\"154\" height=\"' + h.toFixed(1) + '\" fill=\"#facc15\" opacity=\".8\"/>';\n    g += '<line x1=\"110\" y1=\"48\" x2=\"290\" y2=\"48\" stroke=\"#22c55e\" stroke-width=\"3\" stroke-dasharray=\"8 5\"/><text x=\"296\" y=\"54\" font-size=\"18\" font-weight=\"800\" fill=\"#22c55e\">R' + fmt(G) + '</text>';\n    g += '<text x=\"200\" y=\"' + Math.max(70, 240 - h).toFixed(0) + '\" font-size=\"22\" font-weight=\"900\" text-anchor=\"middle\" fill=\"#fff\">R' + fmt(S + weeks * w) + '</text>';\n    svg.innerHTML = g;\n  }\n  function fresh() {\n    w = [15, 20, 25, 30, 35, 40, 45, 50][rnd(0, 7)]; S = Math.random() < 0.5 ? 0 : rnd(2, 8) * 10; G = S + (rnd(3, 12) - 1) * w + rnd(1, w / 5) * 5; // 3 to 12 weeks\n    task.textContent = S ? L.taskS(G, S, w) : L.task(G, w);\n    inp.value = ''; jar(0); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.k !== 'check') return;\n    const need = Math.ceil((G - S) / w), u = num(inp.value); if (u === null) return;\n    let k = 0; const tick = () => { jar(k); if (k < need) { k++; setTimeout(tick, 140); } }; tick();\n    out.className = 'g4-out ' + (u === need ? 'good' : 'bad');\n    out.innerHTML = u === need ? L.good(need, fmt(S + need * w), fmt(S + need * w - G)) : L.bad(need, fmt(S + (need - 1) * w), fmt(G));\n  });\n  fresh();\n})(__rev({\"task\":{\"__fn\":\"(G, w) => 'Jy wil iets hê wat R' + G + ' kos. Jy spaar elke week R' + w + '. Hoeveel weke duur dit voordat jy dit kan koop?'\"},\"taskS\":{\"__fn\":\"(G, S, w) => 'Jy wil iets hê wat R' + G + ' kos. Jy het reeds R' + S + ' en spaar elke week R' + w + '. Hoeveel weke duur dit voordat jy dit kan koop?'\"},\"ask\":\"Tik die getal weke, en tik dan op Toets om die fles te sien vol word.\",\"good\":{\"__fn\":\"(n, have, extra) => 'Reg! Ná ' + n + ' weke het jy R' + have + (extra !== '0' ? ', met R' + extra + ' oor.' : ', presies genoeg.')\"},\"bad\":{\"__fn\":\"(n, short, G) => 'Nie heeltemal nie. Dit duur ' + n + ' weke: een week vroeër sou jy net R' + short + ' hê, minder as R' + G + '.'\"}}), document.getElementById('g5-s1103')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Dinge wat jy móét betaal (behoeftes) kom eerste in 'n begroting; dinge wat jy graag wil hê (begeertes) kom daarna.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Lebo verdien R250 en spandeer R185. Hoeveel het sy oor, in rand?",
     "answer": "65",
     "topic": "Begrotings en spaar"
    },
    {
     "type": "input",
     "text": "Kabelo spaar elke week R35. Hoeveel het hy ná 8 weke gespaar, in rand?",
     "answer": "280",
     "topic": "Begrotings en spaar"
    },
    {
     "type": "input",
     "text": "'n Fiets kos R960. Nomsa spaar elke maand R80. Hoeveel maande het sy nodig?",
     "answer": "12",
     "topic": "Begrotings en spaar"
    },
    {
     "type": "input",
     "text": "Thandi spaar elke week R65 vir 'n foon wat R500 kos. Hoeveel weke het sy nodig?",
     "answer": "8",
     "topic": "Begrotings en spaar"
    },
    {
     "type": "mc",
     "text": "Wat is 'n begroting?",
     "options": [
      "'n Pryskaartjie",
      "'n Plan vir hoe om geld te spandeer en te spaar",
      "'n Soort bank",
      "'n Kasregisterstrokie van 'n winkel"
     ],
     "answer": 1,
     "topic": "Begrotings en spaar"
    },
    {
     "type": "input",
     "text": "'n Gesin het R1 500 per maand. Hulle spandeer R520 aan kos, R340 aan vervoer en R160 aan lugtyd, en spaar die res. Hoeveel spaar hulle, in rand?",
     "answer": "480",
     "topic": "Begrotings en spaar"
    },
    {
     "type": "input",
     "text": "Ma begroot R600 vir kruideniersware. Sy spandeer R148, R96 en R215. Hoeveel van haar begroting bly oor, in rand?",
     "answer": "141",
     "topic": "Begrotings en spaar"
    },
    {
     "type": "input",
     "text": "Lindiwe het R120 en spaar elke week R25. Hoeveel weke duur dit voordat sy 'n radio kan koop wat R330 kos?",
     "answer": "9",
     "topic": "Begrotings en spaar"
    }
   ]
  },
  {
   "id": 1104,
   "chapter": 11,
   "name": "Beste kopie",
   "fullName": "Beste kopie, afslag en spesiale aanbiedinge",
   "lesson": {
    "heading": "Beste kopie, afslag en spesiale aanbiedinge",
    "sub": "Hoofstuk 11 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/banana.webp\" srcset=\"/assets/stickers/banana@2x.webp 2x\" alt=\"\"><p>Om die <strong>beste koop</strong> te vind, vergelyk die prys van <strong>een item</strong> (of een kilogram, of een liter). Winkels gee ook <strong>afslag</strong> (geld af) en spesiale aanbiedinge.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Prys vir een</div><p>4 vir R24 → R24 ÷ 4 = <strong>R6 elk</strong>. 6 vir R30 → R30 ÷ 6 = <strong>R5 elk</strong>. Die 6-pak is die beter koop.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Afslag en aanbiedinge</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n Hemp kos R180 met R45 af: jy betaal 180 − 45 = <strong>R135</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>\"Koop 2, kry 1 gratis\": drie sappies teen R12 elk kos net 2 × R12 = <strong>R24</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s1104\"><h4>🎮 Beste Koop</h4><p class=\"how\">'n Groter pak is nie altyd goedkoper nie. Vergelyk die prys van een item.</p><div class=\"g4-row\" data-k=\"cards\" style=\"flex-wrap:wrap;justify-content:center;gap:10px\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, stk } = window.G4;\n  const cards = q(root, 'cards'), out = q(root, 'out');\n  let A = null, B = null, item = 0;\n  const ITEMS = ['apple', 'banana', 'fried-egg', 'juice-box', 'bread-loaf', 'chocolate'];\n  function fresh() {\n    item = rnd(0, ITEMS.length - 1);\n    const ua = rnd(3, 15); let ub = ua + (Math.random() < 0.5 ? 1 : -1) * rnd(1, 3); if (ub < 2) ub = ua + 2;\n    const na = rnd(2, 6), nb = rnd(2, 8) === na ? na + 2 : rnd(2, 8);\n    A = { n: na, u: ua, p: na * ua }; B = { n: nb, u: ub, p: nb * ub };\n    cards.innerHTML = [A, B].map((x, i) => '<div style=\"border:1px solid rgba(226,232,240,.25);border-radius:12px;padding:8px;flex:1 1 118px;max-width:170px;text-align:center\"><div style=\"font-weight:900;font-size:18px\">' + L.pack[i] + '</div>' + stk(ITEMS[item], '') + '<div style=\"font-size:20px;font-weight:800\">' + L.offer(x.n, x.p) + '</div><div style=\"margin-top:6px;font-size:16px\">' + L.each + ' R <input class=\"g4-input\" data-u=\"' + i + '\" inputmode=\"numeric\" aria-label=\"' + L.each + ' ' + L.pack[i] + '\" style=\"width:60px\"></div><button class=\"g4-btn ghost\" data-pick=\"' + i + '\" style=\"margin-top:8px\">' + L.choose + '</button></div>').join('');\n    cards.querySelectorAll('.g4-stk').forEach(im => { im.style.width = '52px'; im.style.height = '52px'; });\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.pick === undefined) return;\n    const ua = num(cards.querySelector('[data-u=\"0\"]').value), ub = num(cards.querySelector('[data-u=\"1\"]').value);\n    if (ua !== A.u || ub !== B.u) { out.className = 'g4-out bad'; out.innerHTML = L.unit(ua !== A.u ? 0 : 1); return; }\n    const best = A.u < B.u ? 0 : 1, ok = +b.dataset.pick === best;\n    out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = ok ? L.good(best, Math.abs(A.u - B.u)) : L.bad;\n  });\n  fresh();\n})(__rev({\"pack\":[\"Pak A\",\"Pak B\"],\"offer\":{\"__fn\":\"(n, p) => n + ' vir R' + p\"},\"each\":\"elk\",\"choose\":\"Beter koop\",\"ask\":\"Werk die prys van een item in elke pak uit, en kies dan die beter koop.\",\"unit\":{\"__fn\":\"i => 'Kyk weer na die prys van een item in ' + ['pak A', 'pak B'][i] + ': deel die prys deur die getal items.'\"},\"good\":{\"__fn\":\"(i, d) => 'Reg! ' + ['Pak A', 'Pak B'][i] + ' is R' + d + ' per item goedkoper.'\"},\"bad\":\"Nie heeltemal nie. Die beter koop het die laer prys vir een item.\"}), document.getElementById('g5-s1104')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>'n Spesiale aanbieding is net 'n goeie koop as jy soveel nodig het. Om 10 van iets te koop wat jy gaan weggooi, is nie spaar nie.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "5 penne kos R40. Wat is die prys van een pen, in rand?",
     "answer": "8",
     "topic": "Beste kopie"
    },
    {
     "type": "mc",
     "text": "Watter een is die beter koop? Pak A: 4 vir R36. Pak B: 7 vir R56.",
     "options": [
      "Pak B (R8 elk)",
      "Pak A (R9 elk)",
      "Hulle kos elk dieselfde.",
      "Jy kan nie sê nie."
     ],
     "answer": 0,
     "topic": "Beste kopie"
    },
    {
     "type": "input",
     "text": "'n Baadjie kos R260. Daar is R75 afslag. Hoeveel betaal jy, in rand?",
     "answer": "185",
     "topic": "Beste kopie"
    },
    {
     "type": "input",
     "text": "\"Koop 3, kry 1 gratis.\" 'n Sappie kos R14. Jy neem 4 sappies. Hoeveel betaal jy, in rand?",
     "answer": "42",
     "topic": "Beste kopie"
    },
    {
     "type": "input",
     "text": "3 kg tamaties kos R54. Wat is die prys per kilogram, in rand?",
     "answer": "18",
     "topic": "Beste kopie"
    },
    {
     "type": "mc",
     "text": "Watter aanbieding is die goedkoopste vir elke item?",
     "options": [
      "4 vir R24",
      "5 vir R35",
      "2 vir R14",
      "3 vir R15"
     ],
     "answer": 3,
     "topic": "Beste kopie"
    },
    {
     "type": "input",
     "text": "'n Winkel gee R1 afslag vir elke R10 wat jy spandeer. Jy spandeer R80. Hoeveel spaar jy, in rand?",
     "answer": "8",
     "topic": "Beste kopie"
    },
    {
     "type": "input",
     "text": "Winkel A verkoop 6 rolletjies vir R18. Winkel B verkoop 10 rolletjies vir R25. Thandi het 30 rolletjies nodig. Hoeveel spaar sy deur by die goedkoper winkel te koop, in rand?",
     "answer": "15",
     "topic": "Beste kopie"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 11,
  "chapterName": "Finansiële Wiskunde",
  "topics": [
   {
    "name": "Rand en sent",
    "questions": [
     {
      "num": "1",
      "text": "Skakel om.",
      "parts": [
       {
        "label": "a)",
        "text": "R8,40 = ? c",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "1 205c = R?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "R30 = ? c",
        "marks": 1
       }
      ]
     },
     {
      "num": "2",
      "text": "Wat is die minste note en munte wat R268,50 maak? Noem hulle.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     },
     {
      "num": "3",
      "text": "Skryf van die minste tot die meeste: R3,10; 299c; R3; 315c",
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
    "name": "Wins en verlies",
    "questions": [
     {
      "num": "4",
      "text": "Skryf die wins of verlies.",
      "parts": [
       {
        "label": "a)",
        "text": "gekoop vir R45, verkoop vir R60",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "gekoop vir R90, verkoop vir R72",
        "marks": 1
       }
      ]
     },
     {
      "num": "5",
      "text": "Mbali koop 30 piesangs vir R60 en verkoop hulle vir R3 elk.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel geld kry sy?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Wat is haar wins?",
        "marks": 1
       }
      ]
     },
     {
      "num": "6",
      "text": "Dit kos R80 om 15 muffins te bak. Wat is die laagste prys in hele rand per muffin sodat daar geen verlies is nie?",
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
    "name": "Begrotings en spaar",
    "questions": [
     {
      "num": "7",
      "text": "Sam kry R300 sakgeld per maand. Hy spandeer R120 aan lugtyd en R85 aan peuselgoed, en spaar die res. Hoeveel spaar hy?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     },
     {
      "num": "8",
      "text": "Zinhle spaar R40 per week vir skoene wat R500 kos.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel weke het sy nodig?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Hoeveel sal sy teen daardie tyd gespaar het?",
        "marks": 1
       }
      ]
     },
     {
      "num": "9",
      "text": "Maak jou eie begroting vir R500. Lys minstens vier dinge, en wys hoeveel jy spaar.",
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
    "name": "Beste kopie",
    "questions": [
     {
      "num": "10",
      "text": "Pak A het 6 joghurts vir R42. Pak B het 8 joghurts vir R48.",
      "parts": [
       {
        "label": "a)",
        "text": "Wat is die prys van een joghurt in pak A?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Wat is die prys van een joghurt in pak B?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Hoeveel spaar jy op elke joghurt as jy die beter pak koop?",
        "marks": 1
       }
      ]
     },
     {
      "num": "11",
      "text": "Skoene kos R250. Daar is R60 afslag. Hoeveel betaal jy?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 1
       }
      ]
     },
     {
      "num": "12",
      "text": "\"Koop 3, betaal vir 2.\" 'n Pakkie skyfies kos R9. Hoeveel betaal jy vir 6 pakkies?",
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
  "chapter": 11,
  "chapterName": "Hoofstuk 11 — Finansiële Wiskunde",
  "topics": [
   {
    "name": "Rand en sent",
    "answers": [
     {
      "num": "Q1a",
      "ans": "840c",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "R12,05",
      "note": ""
     },
     {
      "num": "Q1c",
      "ans": "3 000c",
      "note": ""
     },
     {
      "num": "Q2",
      "ans": "7",
      "note": "R200 + R50 + R10 + R5 + R2 + R1 + 50c"
     },
     {
      "num": "Q3",
      "ans": "299c; R3; R3,10; 315c",
      "note": "299c; 300c; 310c; 315c"
     }
    ]
   },
   {
    "name": "Wins en verlies",
    "answers": [
     {
      "num": "Q4a",
      "ans": "+ R15",
      "note": "wins"
     },
     {
      "num": "Q4b",
      "ans": "− R18",
      "note": "verlies"
     },
     {
      "num": "Q5a",
      "ans": "R90",
      "note": "30 × R3"
     },
     {
      "num": "Q5b",
      "ans": "R30",
      "note": "R90 − R60"
     },
     {
      "num": "Q6",
      "ans": "R6",
      "note": "15 × R5 = R75 (te min); 15 × R6 = R90"
     }
    ]
   },
   {
    "name": "Begrotings en spaar",
    "answers": [
     {
      "num": "Q7",
      "ans": "R95",
      "note": "300 − 120 − 85"
     },
     {
      "num": "Q8a",
      "ans": "13",
      "note": "500 ÷ 40 = 12 res 20: rond op"
     },
     {
      "num": "Q8b",
      "ans": "R520",
      "note": "13 × R40"
     },
     {
      "num": "Q9",
      "ans": "—",
      "note": "die items en die spaargeld moet tot R500 optel"
     }
    ]
   },
   {
    "name": "Beste kopie",
    "answers": [
     {
      "num": "Q10a",
      "ans": "R7",
      "note": "42 ÷ 6"
     },
     {
      "num": "Q10b",
      "ans": "R6",
      "note": "48 ÷ 8"
     },
     {
      "num": "Q10c",
      "ans": "R1",
      "note": "pak B is die beter koop"
     },
     {
      "num": "Q11",
      "ans": "R190",
      "note": "250 − 60"
     },
     {
      "num": "Q12",
      "ans": "R36",
      "note": "betaal vir 4 van die 6: 4 × R9"
     }
    ]
   }
  ]
 }
});
