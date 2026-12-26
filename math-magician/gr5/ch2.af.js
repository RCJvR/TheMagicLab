// Math Magician — Grade 5, Chapter 2 (Optel en Aftrek) — Afrikaans
// Generated from one bilingual source (scripts/math-gr5/gen_ch2.js); edit both languages there.
MathMagician.registerChapter(2, {
 "topics": [
  {
   "id": 201,
   "chapter": 2,
   "name": "Slim bereken",
   "fullName": "Afbreek, afrond en kompenseer",
   "lesson": {
    "heading": "Afbreek, afrond en kompenseer",
    "sub": "Hoofstuk 2 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/robot.webp\" srcset=\"/assets/stickers/robot@2x.webp 2x\" alt=\"\"><p>Jy het nie altyd 'n lang som nodig nie. Groot getalle kan <strong>afgebreek</strong> of <strong>afgerond</strong> word sodat jy in jou kop kan optel en aftrek.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Breek die tweede getal af</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">34&nbsp;562 + 4&nbsp;315 = 34&nbsp;562 + 4&nbsp;000 + 300 + 10 + 5 = 38&nbsp;877</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">46&nbsp;300 − 26&nbsp;000 = 46&nbsp;300 − 20&nbsp;000 − 6&nbsp;000 = 20&nbsp;300</span></span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Rond af en kompenseer</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">5&nbsp;386 + 1&nbsp;998</span>: 1&nbsp;998 is 2 minder as 2&nbsp;000. <span class=\"math\">5&nbsp;386 + 2&nbsp;000 = 7&nbsp;386</span>, trek dan die 2 af: <strong>7&nbsp;384</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">8&nbsp;245 − 2&nbsp;999</span>: trek 3&nbsp;000 af (1 te veel) en gee dan 1 terug: <span class=\"math\">5&nbsp;245 + 1 = 5&nbsp;246</span>.</span></div></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Eienskappe wat help</div><p>Jy mag in enige volgorde optel en getalle op enige manier groepeer: <span class=\"math\">348 + 975 + 52 = (348 + 52) + 975 = 400 + 975 = 1&nbsp;375</span>. As jy 0 bytel, verander niks: <span class=\"math\">45&nbsp;678 + 0 = 45&nbsp;678</span>. Maar by aftrek maak die volgorde saak: <span class=\"math\">50 − 20</span> is nie <span class=\"math\">20 − 50</span> nie.</p></div><div class=\"g4-sim\" id=\"g5-s201\"><h4>🎮 Spring Daarheen</h4><p class=\"how\">Breek die tweede getal op in tienduisende, duisende, honderde, tiene en ene, en spring.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:26px\"></div><p style=\"font-size:18px;margin:6px 0\">Jy is by <span class=\"g4-big\" data-k=\"cur\" style=\"font-size:24px;color:#d9f99d\"></span></p><div class=\"g4-row\" data-k=\"pad\"></div><p data-k=\"hist\" style=\"font-size:17px;margin:6px 0;word-break:break-word\"></p><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const out = q(root, 'out'), task = q(root, 'task'), cur = q(root, 'cur'), hist = q(root, 'hist'), pad = q(root, 'pad');\n  let a = 0, b = 0, sign = 1, now = 0, jumps = [];\n  const STEP = [10000, 1000, 100, 10, 1];\n  function fresh() {\n    sign = Math.random() < 0.5 ? 1 : -1;\n    a = rnd(12000, 69999); b = rnd(1101, 9999);\n    if (String(b).replace(/0/g, '').length < 3) b += 111;\n    now = a; jumps = [];\n    task.innerHTML = fmt(a) + ' ' + (sign > 0 ? '+' : '−') + ' ' + fmt(b) + ' = ?';\n    pad.innerHTML = STEP.map(s => '<button class=\"g4-btn\" data-j=\"' + s + '\">' + (sign > 0 ? '+' : '−') + ' ' + fmt(s) + '</button>').join('') + '<button class=\"g4-btn ghost\" data-k=\"undo\">' + L.undo + '</button>';\n    draw(); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function draw() {\n    cur.textContent = fmt(now);\n    hist.innerHTML = jumps.length ? fmt(a) + jumps.map(j => ' ' + (sign > 0 ? '+' : '−') + ' ' + fmt(j)).join('') + ' = <b>' + fmt(now) + '</b>' : '';\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'new') return fresh();\n    if (t.dataset.k === 'undo') { if (jumps.length) { now -= sign * jumps.pop(); draw(); out.className = 'g4-out'; out.innerHTML = L.ask; } return; }\n    if (!t.dataset.j) return;\n    const goal = a + sign * b, j = +t.dataset.j;\n    if ((goal - now) * sign <= 0) return;\n    jumps.push(j); now += sign * j; draw();\n    const left = (goal - now) * sign;\n    if (left === 0) {\n      const best = String(b).split('').reduce((s, d) => s + +d, 0);\n      out.className = 'g4-out good'; out.innerHTML = L.done(fmt(goal), jumps.length, best);\n    } else if (left < 0) { out.className = 'g4-out bad'; out.innerHTML = L.over(fmt(-left)); }\n    else { out.className = 'g4-out'; out.innerHTML = L.left(fmt(left)); }\n  });\n  fresh();\n})(__rev({\"undo\":\"Ontdoen\",\"ask\":\"Tik die spronge om van die eerste getal na die antwoord te kom. Gebruik die plekwaardes van die tweede getal.\",\"left\":{\"__fn\":\"x => 'Nog ' + x + ' oor.'\"},\"over\":{\"__fn\":\"x => 'Te ver met ' + x + '. Tik op Ontdoen.'\"},\"done\":{\"__fn\":\"(g, n, best) => 'Jy is daar: <b>' + g + '</b> in ' + n + ' spronge.' + (n > best ? ' Die minste spronge moontlik is ' + best + ': gebruik een sprong vir elke eenheid van elke syfer en begin by die grootste plek.' : ' Dit is die minste moontlik. Om die getal af te breek, het dit maklik gemaak!')\"}}), document.getElementById('g5-s201')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Soek getalle wat naby aan 'n ronde getal is (1&nbsp;998, 2&nbsp;999, 9&nbsp;990). Rond hulle af, bereken en maak dan die verskil reg.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "4 638 + 1 997 = ?",
     "answer": "6 635",
     "topic": "Slim bereken"
    },
    {
     "type": "input",
     "text": "7 250 − 2 998 = ?",
     "answer": "4 252",
     "topic": "Slim bereken"
    },
    {
     "type": "input",
     "text": "23 456 + 5 000 + 300 = ?",
     "answer": "28 756",
     "topic": "Slim bereken"
    },
    {
     "type": "mc",
     "text": "Wat is die slimste manier om 357 + 489 + 43 uit te werk?",
     "options": [
      "(357 + 43) + 489",
      "357 + (489 + 43)",
      "(489 − 43) + 357",
      "357 + 489 − 43"
     ],
     "answer": 0,
     "topic": "Slim bereken"
    },
    {
     "type": "mc",
     "text": "Watter getallesin is waar?",
     "options": [
      "5 280 + 0 = 0",
      "5 280 − 0 = 0",
      "5 280 − 1 340 = 1 340 − 5 280",
      "5 280 + 1 340 = 1 340 + 5 280"
     ],
     "answer": 3,
     "topic": "Slim bereken"
    },
    {
     "type": "input",
     "text": "58 400 − 30 000 − 5 000 = ?",
     "answer": "23 400",
     "topic": "Slim bereken"
    },
    {
     "type": "input",
     "text": "267 + 845 + 33 = ?",
     "answer": "1 145",
     "topic": "Slim bereken"
    },
    {
     "type": "input",
     "text": "Thandi het R3 450. Sy verdien nog R1 999. Hoeveel geld het sy nou?",
     "answer": "R5 449",
     "topic": "Slim bereken"
    }
   ]
  },
  {
   "id": 202,
   "chapter": 2,
   "name": "Optel in kolomme",
   "fullName": "Kolomoptelling met 5-syfergetalle",
   "lesson": {
    "heading": "Kolomoptelling met 5-syfergetalle",
    "sub": "Hoofstuk 2 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/tractor.webp\" srcset=\"/assets/stickers/tractor@2x.webp 2x\" alt=\"\"><p>As die getalle te groot is om in jou kop op te tel, skryf hulle in <strong>kolomme</strong>: ene onder ene, tiene onder tiene, ensovoorts.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Kolomoptelling</div><p>Begin <strong>regs</strong>, by die ene. As 'n kolom 10 of meer is, skryf die ene-syfer en <strong>dra</strong> die 1 oor na die volgende kolom links. As jy drie getalle optel, kan 'n kolom 20 of meer wees. Dan dra jy 'n <strong>2</strong> oor.</p></div><div class=\"g4-col\" role=\"img\" aria-label=\"36 478 + 25 869 = 62 347\"><span class=\"carry\">  11 11</span>\n  36 478\n+ 25 869\n────────\n  62 347</div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Uitgewerkte voorbeeld: 36 478 + 25 869</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Ene: 8 + 9 = 17. Skryf 7, dra 1 oor.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Tiene: 7 + 6 + 1 = 14. Skryf 4, dra 1 oor.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Honderde: 4 + 8 + 1 = 13. Skryf 3, dra 1 oor.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Duisende: 6 + 5 + 1 = 12. Skryf 2, dra 1 oor.</span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>Tienduisende: 3 + 2 + 1 = 6. Die antwoord is <strong>62&nbsp;347</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Drie getalle: 28 476 + 19 587 + 35 968</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Ene: 6 + 7 + 8 = 21. Skryf 1, dra <strong>2</strong> oor.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Tiene: 7 + 8 + 6 + 2 = 23. Skryf 3, dra 2 oor.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Honderde: 4 + 5 + 9 + 2 = 20. Skryf 0, dra 2 oor.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Duisende: 8 + 9 + 5 + 2 = 24. Skryf 4, dra 2 oor.</span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>Tienduisende: 2 + 1 + 3 + 2 = 8. Die antwoord is <strong>84&nbsp;031</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">6</span><span>Jy kan ook die eerste twee getalle optel, en dan die derde getal by daardie antwoord tel.</span></div></div><div class=\"g4-sim\" id=\"g5-s202\"><h4>🎮 Kolomsakrekenaar</h4><p class=\"how\">Tel elke kolom van regs na links bymekaar. As 'n kolom 10 of meer is, dra die 1 oor.</p><div class=\"g4-stage\" data-k=\"grid\" style=\"padding:12px 4px;overflow-x:auto\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4;\n  const grid = q(root, 'grid'), out = q(root, 'out');\n  const add = L.op === '+';\n  let a = 0, b = 0, ans = 0, n = 6;\n  function fresh() {\n    if (add) { a = rnd(10000, 89999); b = Math.random() < 0.4 ? rnd(10000, 99999 - a) : rnd(1000, 9999); }\n    else { a = rnd(20000, 99999); if (Math.random() < 0.4) a = Math.floor(a / 1000) * 1000 + rnd(0, 9) * 10; b = rnd(1000, a - 1000); }\n    ans = add ? a + b : a - b; n = Math.max(String(a).length, String(ans).length);\n    const row = (v, lab) => '<tr><td style=\"padding:0 6px;font-size:24px;text-align:right\">' + lab + '</td>' + String(v).padStart(n, ' ').split('').map(d => '<td style=\"width:34px;text-align:center\">' + (d === ' ' ? '' : d) + '</td>').join('') + '</tr>';\n    grid.innerHTML = '<table style=\"border-collapse:collapse;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:28px;margin:0 auto;color:#fff\">' +\n      '<tr><td></td>' + L.cols.slice(6 - n).map(c => '<th style=\"font-size:12px;font-family:inherit;opacity:.6;font-weight:600\">' + c + '</th>').join('') + '</tr>' +\n      row(a, '') + row(b, add ? '+' : '−') +\n      '<tr><td></td>' + Array.from({ length: n }, (_, i) => '<td style=\"border-top:3px solid #e2e8f0;padding-top:6px\"><input class=\"g4-input\" data-i=\"' + i + '\" inputmode=\"numeric\" maxlength=\"1\" aria-label=\"' + L.digit + ' ' + L.cols[6 - n + i] + '\" style=\"width:34px;padding:4px 0;text-align:center;font-size:24px\"></td>').join('') + '</tr></table>';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const want = String(ans).padStart(n, ' ');\n    const ins = [...grid.querySelectorAll('input')];\n    let bad = -1;\n    for (let i = n - 1; i >= 0; i--) {\n      const v = ins[i].value.trim(), w = want[i] === ' ' ? '' : want[i];\n      const ok = v === w || (w === '' && v === '0');\n      ins[i].style.borderColor = ok ? '#22c55e' : '#f43f5e';\n      if (!ok && bad < 0) bad = i;\n    }\n    if (bad < 0) { out.className = 'g4-out good'; out.innerHTML = L.good(add ? '+' : '−'); return; }\n    // explain the first wrong column from the right\n    const da = String(a).padStart(n, '0').split('').map(Number), db = String(b).padStart(n, '0').split('').map(Number);\n    let carry = 0;\n    for (let i = n - 1; i >= 0; i--) {\n      if (add) {\n        const s = da[i] + db[i] + carry;\n        if (i === bad) { out.className = 'g4-out bad'; out.innerHTML = L.why(L.names[6 - n + i], da[i], db[i], carry, s); return; }\n        carry = s >= 10 ? 1 : 0;\n      } else {\n        const top = da[i] - carry, ex = top < db[i];\n        if (i === bad) { out.className = 'g4-out bad'; out.innerHTML = top < 0 ? L.zero(L.names[6 - n + i], db[i], 9 - db[i]) : L.why(L.names[6 - n + i], top, db[i], ex, (ex ? top + 10 : top) - db[i]); return; }\n        carry = ex ? 1 : 0;\n      }\n    }\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('input', e => {\n    if (!e.target.matches('input[data-i]')) return;\n    const i = +e.target.dataset.i;\n    if (e.target.value && i > 0) grid.querySelector('[data-i=\"' + (i - 1) + '\"]').focus();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"op\":\"+\",\"cols\":[\"HD\",\"TD\",\"D\",\"H\",\"T\",\"E\"],\"names\":[\"honderdduisende\",\"tienduisende\",\"duisende\",\"honderde\",\"tiene\",\"ene\"],\"digit\":\"antwoordsyfer\",\"ask\":\"Tik die antwoord een syfer op 'n slag, en begin by die ene aan die regterkant. Tik dan op Toets.\",\"good\":{\"__fn\":\"() => 'Reg! Jy het elke kolom bygetel en oorgedra waar nodig.'\"},\"why\":{\"__fn\":\"(p, a, b, c, s) => 'Kyk na die <b>' + p + '</b>-kolom: ' + a + ' + ' + b + (c ? ' + 1 (oorgedra)' : '') + ' = ' + s + '. Skryf ' + (s % 10) + (s >= 10 ? ' en dra 1 oor na die volgende kolom.' : '.')\"},\"zero\":{\"__fn\":\"() => ''\"}}), document.getElementById('g5-s202')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Skryf die oorgedraagde 1 klein bo-aan die volgende kolom, sodat jy dit nie vergeet nie.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "24 563 + 13 214 = ?",
     "answer": "37 777",
     "topic": "Optel in kolomme"
    },
    {
     "type": "input",
     "text": "47 586 + 36 847 = ?",
     "answer": "84 433",
     "topic": "Optel in kolomme"
    },
    {
     "type": "input",
     "text": "48 795 + 7 386 = ?",
     "answer": "56 181",
     "topic": "Optel in kolomme"
    },
    {
     "type": "mc",
     "text": "Wat doen jy in die ene-kolom van 4 586 + 3 727?",
     "options": [
      "skryf 1, dra 3 oor",
      "skryf 3, dra 0 oor",
      "skryf 3, dra 1 oor",
      "skryf 13, dra 0 oor"
     ],
     "answer": 2,
     "topic": "Optel in kolomme"
    },
    {
     "type": "input",
     "text": "59 999 + 1 = ?",
     "answer": "60 000",
     "topic": "Optel in kolomme"
    },
    {
     "type": "input",
     "text": "27 345 + 18 906 + 4 750 = ?",
     "answer": "51 001",
     "topic": "Optel in kolomme"
    },
    {
     "type": "mc",
     "text": "Sipho het 45 607 + 28 495 uitgewerk en 63 092 gekry. Wat het verkeerd geloop?",
     "options": [
      "Niks: dit is reg.",
      "Hy het vergeet om oor te dra.",
      "Hy het die verkeerde kolomme bygetel.",
      "Hy het eerder afgetrek."
     ],
     "answer": 1,
     "topic": "Optel in kolomme"
    },
    {
     "type": "input",
     "text": "'n Plaas het 34 765 appels in Maart en 28 948 appels in April gepluk. Hoeveel appels is dit altesaam?",
     "answer": "63 713",
     "topic": "Optel in kolomme"
    }
   ]
  },
  {
   "id": 203,
   "chapter": 2,
   "name": "Aftrek in kolomme",
   "fullName": "Kolomaftrekking met 5-syfergetalle",
   "lesson": {
    "heading": "Kolomaftrekking met 5-syfergetalle",
    "sub": "Hoofstuk 2 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/kraal.webp\" srcset=\"/assets/stickers/kraal@2x.webp 2x\" alt=\"\"><p>'n Boer het 52&nbsp;314 skape en verkoop 27&nbsp;658. Om uit te vind hoeveel oorbly, trek af in <strong>kolomme</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Kolomaftrekking</div><p>Begin <strong>regs</strong>. As die boonste syfer kleiner as die onderste syfer is, <strong>ruil om</strong>: neem 1 van die kolom links, wat hierdie kolom 10 meer gee.</p></div><div class=\"g4-col\" role=\"img\" aria-label=\"52 314 − 27 658 = 24 656\">  52 314\n− 27 658\n────────\n  24 656</div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Uitgewerkte voorbeeld: 52 314 − 27 658</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Ene: 4 is kleiner as 8. Ruil 1 tien om: 14 − 8 = 6.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Tiene: 1 − 1 = 0 bly oor, en 0 is kleiner as 5. Ruil 1 honderd om: 10 − 5 = 5.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Honderde: 3 − 1 = 2 bly oor. Ruil 1 duisend om: 12 − 6 = 6.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Duisende: 2 − 1 = 1 bly oor. Ruil 1 tienduisend om: 11 − 7 = 4.</span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>Tienduisende: 5 − 1 = 4; 4 − 2 = 2. Die antwoord is <strong>24&nbsp;656</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vind 'n ontbrekende getal</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Die blokkie is <strong>eerste</strong>: <span class=\"math\">□ − 14&nbsp;250 = 23&nbsp;600</span>. Sit terug wat weggeneem is: <span class=\"math\">23&nbsp;600 + 14&nbsp;250 = 37&nbsp;850</span>, so □ = <strong>37&nbsp;850</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Die blokkie kom <strong>ná die −</strong>: <span class=\"math\">45&nbsp;000 − □ = 18&nbsp;300</span>. Trek af wat oorbly: <span class=\"math\">45&nbsp;000 − 18&nbsp;300 = 26&nbsp;700</span>, so □ = <strong>26&nbsp;700</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s203\"><h4>🎮 Kolomsakrekenaar</h4><p class=\"how\">Trek elke kolom van regs na links af. As die boonste syfer te klein is, ruil 1 van die kolom links daarvan om.</p><div class=\"g4-stage\" data-k=\"grid\" style=\"padding:12px 4px;overflow-x:auto\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4;\n  const grid = q(root, 'grid'), out = q(root, 'out');\n  const add = L.op === '+';\n  let a = 0, b = 0, ans = 0, n = 6;\n  function fresh() {\n    if (add) { a = rnd(10000, 89999); b = Math.random() < 0.4 ? rnd(10000, 99999 - a) : rnd(1000, 9999); }\n    else { a = rnd(20000, 99999); if (Math.random() < 0.4) a = Math.floor(a / 1000) * 1000 + rnd(0, 9) * 10; b = rnd(1000, a - 1000); }\n    ans = add ? a + b : a - b; n = Math.max(String(a).length, String(ans).length);\n    const row = (v, lab) => '<tr><td style=\"padding:0 6px;font-size:24px;text-align:right\">' + lab + '</td>' + String(v).padStart(n, ' ').split('').map(d => '<td style=\"width:34px;text-align:center\">' + (d === ' ' ? '' : d) + '</td>').join('') + '</tr>';\n    grid.innerHTML = '<table style=\"border-collapse:collapse;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:28px;margin:0 auto;color:#fff\">' +\n      '<tr><td></td>' + L.cols.slice(6 - n).map(c => '<th style=\"font-size:12px;font-family:inherit;opacity:.6;font-weight:600\">' + c + '</th>').join('') + '</tr>' +\n      row(a, '') + row(b, add ? '+' : '−') +\n      '<tr><td></td>' + Array.from({ length: n }, (_, i) => '<td style=\"border-top:3px solid #e2e8f0;padding-top:6px\"><input class=\"g4-input\" data-i=\"' + i + '\" inputmode=\"numeric\" maxlength=\"1\" aria-label=\"' + L.digit + ' ' + L.cols[6 - n + i] + '\" style=\"width:34px;padding:4px 0;text-align:center;font-size:24px\"></td>').join('') + '</tr></table>';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const want = String(ans).padStart(n, ' ');\n    const ins = [...grid.querySelectorAll('input')];\n    let bad = -1;\n    for (let i = n - 1; i >= 0; i--) {\n      const v = ins[i].value.trim(), w = want[i] === ' ' ? '' : want[i];\n      const ok = v === w || (w === '' && v === '0');\n      ins[i].style.borderColor = ok ? '#22c55e' : '#f43f5e';\n      if (!ok && bad < 0) bad = i;\n    }\n    if (bad < 0) { out.className = 'g4-out good'; out.innerHTML = L.good(add ? '+' : '−'); return; }\n    // explain the first wrong column from the right\n    const da = String(a).padStart(n, '0').split('').map(Number), db = String(b).padStart(n, '0').split('').map(Number);\n    let carry = 0;\n    for (let i = n - 1; i >= 0; i--) {\n      if (add) {\n        const s = da[i] + db[i] + carry;\n        if (i === bad) { out.className = 'g4-out bad'; out.innerHTML = L.why(L.names[6 - n + i], da[i], db[i], carry, s); return; }\n        carry = s >= 10 ? 1 : 0;\n      } else {\n        const top = da[i] - carry, ex = top < db[i];\n        if (i === bad) { out.className = 'g4-out bad'; out.innerHTML = top < 0 ? L.zero(L.names[6 - n + i], db[i], 9 - db[i]) : L.why(L.names[6 - n + i], top, db[i], ex, (ex ? top + 10 : top) - db[i]); return; }\n        carry = ex ? 1 : 0;\n      }\n    }\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('input', e => {\n    if (!e.target.matches('input[data-i]')) return;\n    const i = +e.target.dataset.i;\n    if (e.target.value && i > 0) grid.querySelector('[data-i=\"' + (i - 1) + '\"]').focus();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"op\":\"−\",\"cols\":[\"HD\",\"TD\",\"D\",\"H\",\"T\",\"E\"],\"names\":[\"honderdduisende\",\"tienduisende\",\"duisende\",\"honderde\",\"tiene\",\"ene\"],\"digit\":\"antwoordsyfer\",\"ask\":\"Tik die antwoord een syfer op 'n slag, en begin by die ene aan die regterkant. Tik dan op Toets.\",\"good\":{\"__fn\":\"() => 'Reg! Jy het omgeruil oral waar die boonste syfer te klein was.'\"},\"why\":{\"__fn\":\"(p, t, b, ex, r) => 'Kyk na die <b>' + p + '</b>-kolom: ' + (ex ? t + ' is kleiner as ' + b + ', so ruil 1 van die volgende kolom om: ' + (t + 10) + ' − ' + b + ' = ' + r : t + ' − ' + b + ' = ' + r) + '.'\"},\"zero\":{\"__fn\":\"(p, b, r) => 'Kyk na die <b>' + p + '</b>-kolom: hierdie 0 moes 1 na regs gee, so dit ruil eers van links om en word 9. 9 − ' + b + ' = ' + r + '.'\"}}), document.getElementById('g5-s203')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Oor nulle heen: in 40&nbsp;003 − 1&nbsp;256 kan die nulle nie leen nie, so ruil om van die 4: 40&nbsp;003 word 3 tienduisende, 9 duisende, 9 honderde, 9 tiene en 13 ene. Die antwoord is 38&nbsp;747.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "48 765 − 23 412 = ?",
     "answer": "25 353",
     "topic": "Aftrek in kolomme"
    },
    {
     "type": "input",
     "text": "63 425 − 38 967 = ?",
     "answer": "24 458",
     "topic": "Aftrek in kolomme"
    },
    {
     "type": "input",
     "text": "60 000 − 1 = ?",
     "answer": "59 999",
     "topic": "Aftrek in kolomme"
    },
    {
     "type": "input",
     "text": "50 002 − 2 475 = ?",
     "answer": "47 527",
     "topic": "Aftrek in kolomme"
    },
    {
     "type": "mc",
     "text": "Waarom moet jy in die ene-kolom van 7 352 − 2 819 omruil?",
     "options": [
      "Jy ruil nooit by die ene om nie.",
      "Omdat 2 kleiner as 9 is.",
      "Omdat 9 'n onewe getal is.",
      "Omdat die antwoord ewe moet wees."
     ],
     "answer": 1,
     "topic": "Aftrek in kolomme"
    },
    {
     "type": "input",
     "text": "91 205 − 47 368 = ?",
     "answer": "43 837",
     "topic": "Aftrek in kolomme"
    },
    {
     "type": "input",
     "text": "□ − 23 456 = 41 389. Wat is □?",
     "answer": "64 845",
     "topic": "Aftrek in kolomme"
    },
    {
     "type": "input",
     "text": "'n Stadion hou 55 000 mense. 38 762 kaartjies is verkoop. Hoeveel kaartjies is oor?",
     "answer": "16 238",
     "topic": "Aftrek in kolomme"
    }
   ]
  },
  {
   "id": 204,
   "chapter": 2,
   "name": "Skat en kontroleer",
   "fullName": "Skat, kontroleer en probleme oplos",
   "lesson": {
    "heading": "Skat, kontroleer en probleme oplos",
    "sub": "Hoofstuk 2 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/scales.webp\" srcset=\"/assets/stickers/scales@2x.webp 2x\" alt=\"\"><p>Goeie wiskundiges kontroleer hulle werk. <strong>Skat</strong> voordat jy bereken, en <strong>kontroleer</strong> daarna met die teenoorgestelde bewerking.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Skat eers</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">48&nbsp;795 + 7&nbsp;386 ≈ 49&nbsp;000 + 7&nbsp;000 = 56&nbsp;000</span>. Die presiese antwoord, 56&nbsp;181, is naby, so dit is redelik.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>'n Antwoord van 46&nbsp;181 of 156&nbsp;181 sou ver van 56&nbsp;000 wees, so jy sou weet iets het verkeerd geloop.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Kontroleer met die omgekeerde bewerking</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Optelling word met aftrekking gekontroleer: as <span class=\"math\">5&nbsp;362 + 2&nbsp;488 = 7&nbsp;850</span>, dan is <span class=\"math\">7&nbsp;850 − 2&nbsp;488 = 5&nbsp;362</span> ✓</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Aftrekking word met optelling gekontroleer: as <span class=\"math\">4&nbsp;687 − 2&nbsp;134 = 2&nbsp;553</span>, dan is <span class=\"math\">2&nbsp;553 + 2&nbsp;134 = 4&nbsp;687</span> ✓</span></div></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Optel of aftrek?</div><p>Party probleme kan op albei maniere opgelos word. Veli se inkopies kos R163 en hy betaal met 'n R200-noot. Sy kleingeld: <span class=\"math\">R200 − R163 = R37</span>, of tel aan: <span class=\"math\">R163 + R37 = R200</span>.</p></div><div class=\"g4-sim\" id=\"g5-s204\"><h4>🎮 Maak Dit Sin?</h4><p class=\"how\">Iemand het hierdie somme gedoen. Gebruik 'n skatting om te besluit of elke antwoord redelik is.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:24px;min-height:40px\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-v=\"yes\">Redelik</button><button class=\"g4-btn\" data-v=\"no\">Nie redelik nie</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div><p data-k=\"score\" style=\"font-size:16px;opacity:.75;margin:8px 0 0\"></p></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const task = q(root, 'task'), out = q(root, 'out'), sc = q(root, 'score');\n  let a = 0, b = 0, add = true, real = 0, shown = 0, done = false, right = 0, tries = 0;\n  const r1000 = v => Math.round(v / 1000) * 1000;\n  function fresh() {\n    add = Math.random() < 0.5; a = rnd(12000, 89000); b = rnd(2000, add ? 9999 : a - 2000);\n    if (!add && b > 60000) b = rnd(2000, 40000);\n    real = add ? a + b : a - b;\n    const k = rnd(0, 3);\n    shown = k === 0 ? real + (Math.random() < 0.5 ? 10000 : -10000) : k === 1 ? real + (add ? -1 : 1) * 2 * b : real;\n    if (shown <= 0) shown = real;\n    done = false;\n    task.innerHTML = fmt(a) + ' ' + (add ? '+' : '−') + ' ' + fmt(b) + ' = ' + fmt(shown);\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'new') return fresh();\n    if (!t.dataset.v || done) return;\n    done = true; tries++;\n    const ok = shown === real, said = t.dataset.v === 'yes', est = add ? r1000(a) + r1000(b) : r1000(a) - r1000(b);\n    const good = said === ok; if (good) right++;\n    const check = add ? fmt(real) + ' − ' + fmt(b) + ' = ' + fmt(a) : fmt(real) + ' + ' + fmt(b) + ' = ' + fmt(a);\n    out.className = 'g4-out ' + (good ? 'good' : 'bad');\n    out.innerHTML = L.res(good, ok, fmt(r1000(a)) + ' ' + (add ? '+' : '−') + ' ' + fmt(r1000(b)) + ' = ' + fmt(est), fmt(real), check);\n    sc.textContent = L.score(right, tries);\n  });\n  fresh();\n})(__rev({\"ask\":\"Skat deur tot die naaste 1 000 af te rond. Is die antwoord wat gewys word redelik?\",\"score\":{\"__fn\":\"(a, b) => 'Telling: ' + a + ' uit ' + b\"},\"res\":{\"__fn\":\"(good, ok, est, real, chk) => (good ? 'Goed geoordeel! ' : 'Kyk weer. ') + 'Skatting: ' + est + '. ' + (ok ? 'Die antwoord wat gewys word, is reg.' : 'Die antwoord wat gewys word, is verkeerd: dit moet ' + real + ' wees.') + ' Kontroleer met die omgekeerde bewerking: ' + chk + '.'\"}}), document.getElementById('g5-s204')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Woorde soos \"altesaam\" en \"totaal\" beteken gewoonlik optel; \"hoeveel meer\", \"verskil\" en \"oor\" beteken gewoonlik aftrek. Lees altyd die hele probleem.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Watter een is die beste skatting vir 38 912 + 21 105?",
     "options": [
      "60 000",
      "70 000",
      "6 000",
      "50 000"
     ],
     "answer": 0,
     "topic": "Skat en kontroleer"
    },
    {
     "type": "mc",
     "text": "Watter berekening kontroleer dat 6 930 − 3 745 = 3 185?",
     "options": [
      "6 930 + 3 745",
      "3 185 − 3 745",
      "6 930 + 3 185",
      "3 185 + 3 745"
     ],
     "answer": 3,
     "topic": "Skat en kontroleer"
    },
    {
     "type": "mc",
     "text": "Lindiwe sê 63 450 − 18 970 = 54 480. Skat. Is sy reg?",
     "options": [
      "Nee: dit moet omtrent 82 000 wees.",
      "Nee: dit moet omtrent 44 000 wees.",
      "Ja: dit is omtrent 54 000."
     ],
     "answer": 1,
     "topic": "Skat en kontroleer"
    },
    {
     "type": "input",
     "text": "Veli se inkopies kos R138. Hy betaal met 'n R200-noot. Hoeveel kleingeld kry hy?",
     "answer": "R62",
     "topic": "Skat en kontroleer"
    },
    {
     "type": "input",
     "text": "Skat 4 815 + 3 290 deur elke getal tot die naaste 1 000 af te rond.",
     "answer": "8 000",
     "topic": "Skat en kontroleer"
    },
    {
     "type": "input",
     "text": "Die som van twee getalle is 50 000. Een van die getalle is 23 456. Wat is die ander getal?",
     "answer": "26 544",
     "topic": "Skat en kontroleer"
    },
    {
     "type": "input",
     "text": "'n Biblioteek het 12 450 boeke. Dit gee 1 375 boeke weg en koop 2 600 nuwes. Hoeveel boeke het dit nou?",
     "answer": "13 675",
     "topic": "Skat en kontroleer"
    },
    {
     "type": "input",
     "text": "'n Motor het verlede jaar 35 680 km en vanjaar 28 945 km gery. Hoeveel kilometer meer het dit verlede jaar gery?",
     "answer": "6 735",
     "topic": "Skat en kontroleer"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 2,
  "chapterName": "Optel en Aftrek",
  "topics": [
   {
    "name": "Slim bereken",
    "questions": [
     {
      "num": "1",
      "text": "Breek die tweede getal af om te bereken.",
      "parts": [
       {
        "label": "a)",
        "text": "53 246 + 4 132",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "68 579 − 5 324",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Rond af en kompenseer.",
      "parts": [
       {
        "label": "a)",
        "text": "6 487 + 2 998",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "9 364 − 4 997",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "24 150 + 9 990",
        "marks": 2
       }
      ]
     },
     {
      "num": "3",
      "text": "Groepeer die getalle slim en bereken dan.",
      "parts": [
       {
        "label": "a)",
        "text": "275 + 680 + 25",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "1 450 + 3 670 + 550",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Optel in kolomme",
    "questions": [
     {
      "num": "4",
      "text": "Tel op in kolomme.",
      "parts": [
       {
        "label": "a)",
        "text": "42 315 + 35 472",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "28 647 + 14 586",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "56 078 + 9 965",
        "marks": 3
       }
      ]
     },
     {
      "num": "5",
      "text": "Tel die drie getalle op: 12 405 + 8 976 + 30 019",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     },
     {
      "num": "6",
      "text": "'n Skool het R18 750 by 'n prettige dag en R9 485 by 'n markdag ingesamel. Hoeveel het hy altesaam ingesamel?",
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
    "name": "Aftrek in kolomme",
    "questions": [
     {
      "num": "7",
      "text": "Trek af in kolomme.",
      "parts": [
       {
        "label": "a)",
        "text": "68 459 − 32 136",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "74 306 − 28 549",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "90 000 − 45 678",
        "marks": 3
       }
      ]
     },
     {
      "num": "8",
      "text": "Vind die ontbrekende getal.",
      "parts": [
       {
        "label": "a)",
        "text": "□ + 15 678 = 42 300",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "56 000 − □ = 27 455",
        "marks": 2
       }
      ]
     },
     {
      "num": "9",
      "text": "'n Motor kos R85 450. Pa betaal nou R39 875. Hoeveel skuld hy nog?",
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
    "name": "Skat en kontroleer",
    "questions": [
     {
      "num": "10",
      "text": "Skat eers deur tot die naaste 1 000 af te rond. Bereken dan die presiese antwoord.",
      "parts": [
       {
        "label": "a)",
        "text": "27 815 + 14 290",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "61 204 − 38 795",
        "marks": 3
       }
      ]
     },
     {
      "num": "11",
      "text": "Bereken. Kontroleer dan jou antwoord met die omgekeerde bewerking.",
      "parts": [
       {
        "label": "a)",
        "text": "45 678 + 23 945",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "80 512 − 36 788",
        "marks": 3
       }
      ]
     },
     {
      "num": "12",
      "text": "'n Winkel het R25 000 in die bank gehad. Hy het R8 760 vir voorraad betaal en toe R12 345 uit verkope ontvang. Hoeveel is nou in die bank?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     },
     {
      "num": "13",
      "text": "Mev. Dlamini het 1 245 km in Januarie, 986 km in Februarie en 1 530 km in Maart gery.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoe ver het sy altesaam gery?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Hoeveel verder het sy in Maart as in Februarie gery?",
        "marks": 2
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 2,
  "chapterName": "Hoofstuk 2 — Optel en Aftrek",
  "topics": [
   {
    "name": "Slim bereken",
    "answers": [
     {
      "num": "Q1a",
      "ans": "57 378",
      "note": "+ 4 000 + 100 + 30 + 2"
     },
     {
      "num": "Q1b",
      "ans": "63 255",
      "note": "− 5 000 − 300 − 20 − 4"
     },
     {
      "num": "Q2a",
      "ans": "9 485",
      "note": "+ 3 000, dan − 2"
     },
     {
      "num": "Q2b",
      "ans": "4 367",
      "note": "− 5 000, dan + 3"
     },
     {
      "num": "Q2c",
      "ans": "34 140",
      "note": "+ 10 000, dan − 10"
     },
     {
      "num": "Q3a",
      "ans": "980",
      "note": "(275 + 25) + 680 = 300 + 680"
     },
     {
      "num": "Q3b",
      "ans": "5 670",
      "note": "(1 450 + 550) + 3 670 = 2 000 + 3 670"
     }
    ]
   },
   {
    "name": "Optel in kolomme",
    "answers": [
     {
      "num": "Q4a",
      "ans": "77 787",
      "note": "geen oordrag"
     },
     {
      "num": "Q4b",
      "ans": "43 233",
      "note": "dra oor by die ene, tiene en honderde"
     },
     {
      "num": "Q4c",
      "ans": "66 043",
      "note": "dra oor in elke kolom van die ene tot die duisende"
     },
     {
      "num": "Q5",
      "ans": "51 400",
      "note": "12 405 + 8 976 = 21 381; 21 381 + 30 019 = 51 400"
     },
     {
      "num": "Q6",
      "ans": "R28 235",
      "note": "R18 750 + R9 485"
     }
    ]
   },
   {
    "name": "Aftrek in kolomme",
    "answers": [
     {
      "num": "Q7a",
      "ans": "36 323",
      "note": "geen omruiling"
     },
     {
      "num": "Q7b",
      "ans": "45 757",
      "note": "ruil om by die ene, tiene, honderde en duisende"
     },
     {
      "num": "Q7c",
      "ans": "44 322",
      "note": "ruil oor al die nulle heen om"
     },
     {
      "num": "Q8a",
      "ans": "26 622",
      "note": "42 300 − 15 678"
     },
     {
      "num": "Q8b",
      "ans": "28 545",
      "note": "56 000 − 27 455"
     },
     {
      "num": "Q9",
      "ans": "R45 575",
      "note": "R85 450 − R39 875"
     }
    ]
   },
   {
    "name": "Skat en kontroleer",
    "answers": [
     {
      "num": "Q10a",
      "ans": "28 000 + 14 000 = 42 000; 42 105",
      "note": "skatting, dan die presiese antwoord"
     },
     {
      "num": "Q10b",
      "ans": "61 000 − 39 000 = 22 000; 22 409",
      "note": "skatting, dan die presiese antwoord"
     },
     {
      "num": "Q11a",
      "ans": "69 623",
      "note": "kontroleer: 69 623 − 23 945 = 45 678"
     },
     {
      "num": "Q11b",
      "ans": "43 724",
      "note": "kontroleer: 43 724 + 36 788 = 80 512"
     },
     {
      "num": "Q12",
      "ans": "R28 585",
      "note": "R25 000 − R8 760 = R16 240; R16 240 + R12 345 = R28 585"
     },
     {
      "num": "Q13a",
      "ans": "3 761 km",
      "note": "1 245 + 986 + 1 530"
     },
     {
      "num": "Q13b",
      "ans": "544 km",
      "note": "1 530 − 986"
     }
    ]
   }
  ]
 }
});
