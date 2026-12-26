// Math Magician — Grade 6, Chapter 2 (Getallesinne) — Afrikaans
// Generated from one bilingual source (scripts/math-gr6/gen_ch2.js); edit both languages there.
MathMagician.registerChapter(2, {
 "topics": [
  {
   "id": 201,
   "chapter": 2,
   "name": "Getallesinne skryf",
   "fullName": "Getallesinne vir probleme skryf",
   "lesson": {
    "heading": "Getallesinne vir probleme skryf",
    "sub": "Hoofstuk 2 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/coins.webp\" srcset=\"/assets/stickers/coins@2x.webp 2x\" alt=\"\"><p>'n <strong>Getallesin</strong> vertel 'n storie met getalle en tekens. 'n Blokkie □ staan vir die getal wat ons nog nie weet nie.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Wat die gelykaanteken beteken</div><p>Die teken = beteken dat die linkerkant en die regterkant <strong>dieselfde waarde</strong> het. So <span class=\"math\">30 + 12 = 6 × 7</span> is waar, want albei kante is 42. As 'n probleem twee stappe het, gebruik <strong>hakies ( )</strong> om te wys watter stap eerste kom.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Van woorde na 'n getallesin</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Sipho het R200. Hy koop 4 penne teen R15 elk. Hoeveel geld bly oor?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Die penne kos 4 × 15. Ons trek dit van 200 af.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Getallesin: <span class=\"math\">200 − (4 × 15) = □</span></span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Los op: <span class=\"math\">200 − 60 = 140</span>. Hy het R140 oor.</span></div></div><div class=\"g4-sim\" id=\"g6-s201\"><h4>🎮 Storie na getallesin</h4><p class=\"how\">Lees die storie. Tik op die getallesin wat dieselfde storie vertel.</p><p data-k=\"story\" style=\"font-size:19px;margin:10px 0\"></p><div class=\"g4-row\" data-k=\"opts\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt, shuffle } = window.G4;\n  const story = q(root, 'story'), opts = q(root, 'opts'), out = q(root, 'out');\n  let right = '', why = '', done = false;\n  function fresh() {\n    const it = L.items[rnd(0, L.items.length - 1)];\n    const b = rnd(it.b[0], it.b[1]), a = it.div ? b * rnd(Math.ceil(it.a[0] / b), Math.floor(it.a[1] / b)) : rnd(it.a[0], it.a[1]);\n    const A = fmt(a), B = fmt(b);\n    story.textContent = it.t.replace('{a}', A).replace('{b}', B);\n    // each item lists its right sentence and two wrong ones as templates\n    const fill = s => s.replace(/\\{a\\}/g, A).replace(/\\{b\\}/g, B);\n    right = fill(it.ok); why = it.why;\n    const all = shuffle([right, fill(it.no1), fill(it.no2)]);\n    opts.innerHTML = all.map(s => '<button class=\"g4-btn ghost\" data-s=\"' + s + '\" style=\"font-size:20px\">' + s + '</button>').join('');\n    done = false; out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'new') return fresh();\n    if (t.dataset.s === undefined || done) return;\n    const ok = t.dataset.s === right;\n    t.setAttribute('aria-pressed', 'true');\n    if (ok) done = true;\n    out.className = 'g4-out ' + (ok ? 'good' : 'bad');\n    out.innerHTML = ok ? L.good(right, why) : L.bad(why);\n  });\n  fresh();\n})(__rev({\"ask\":\"Watter getallesin pas by die storie?\",\"good\":{\"__fn\":\"(s, w) => 'Reg! <b>' + s + '</b><br>' + w\"},\"bad\":{\"__fn\":\"w => 'Nie hierdie een nie. ' + w + ' Probeer weer.'\"},\"items\":[{\"t\":\"Thabo het R{a}. Hy koop 3 boeke wat R{b} elk kos. Hoeveel geld bly oor?\",\"a\":[300,500],\"b\":[40,90],\"ok\":\"{a} − (3 × {b}) = □\",\"no1\":\"({a} − 3) × {b} = □\",\"no2\":\"{a} + (3 × {b}) = □\",\"why\":\"Vind eers wat al 3 boeke kos. Trek dit dan af van die geld wat hy het.\"},{\"t\":\"'n Klas het {a} meisies en {b} seuns. Elke leerder kry 4 potlode. Hoeveel potlode is nodig?\",\"a\":[12,22],\"b\":[11,21],\"ok\":\"({a} + {b}) × 4 = □\",\"no1\":\"{a} + ({b} × 4) = □\",\"no2\":\"({a} + {b}) ÷ 4 = □\",\"why\":\"Vind eers hoeveel leerders daar is. Elke leerder kry 4 potlode.\"},{\"t\":\"{a} appels word gelykop in {b} bokse gepak. Dan word 6 appels uit een boks gehaal. Hoeveel appels is nog in daardie boks?\",\"a\":[120,240],\"b\":[6,12],\"div\":1,\"ok\":\"({a} ÷ {b}) − 6 = □\",\"no1\":\"({a} − 6) ÷ {b} = □\",\"no2\":\"({a} × {b}) − 6 = □\",\"why\":\"Deel eers om te vind hoeveel appels in een boks is. Dan word 6 uit daardie boks gehaal.\"},{\"t\":\"Zanele dink aan 'n getal. Sy vermenigvuldig dit met {b}. Haar antwoord is {a}. Wat was haar getal?\",\"a\":[60,140],\"b\":[4,9],\"div\":1,\"ok\":\"□ × {b} = {a}\",\"no1\":\"{a} × {b} = □\",\"no2\":\"□ ÷ {b} = {a}\",\"why\":\"Ons weet nie wat die begingetal is nie, so die blokkie kom eerste. Die antwoord word gegee.\"},{\"t\":\"'n Bus het {a} passasiers. By 'n halte klim 14 af en {b} klim op. Hoeveel passasiers is nou op die bus?\",\"a\":[30,60],\"b\":[5,25],\"ok\":\"{a} − 14 + {b} = □\",\"no1\":\"{a} + 14 − {b} = □\",\"no2\":\"{a} − 14 − {b} = □\",\"why\":\"As mense afklim, word die getal kleiner. As mense opklim, word dit groter.\"},{\"t\":\"'n Boer het 5 rye met {a} bome elk en 2 rye met {b} bome elk. Hoeveel bome is daar?\",\"a\":[12,30],\"b\":[31,45],\"ok\":\"(5 × {a}) + (2 × {b}) = □\",\"no1\":\"7 × ({a} + {b}) = □\",\"no2\":\"(5 + {a}) × (2 + {b}) = □\",\"why\":\"Vind die bome in elke groep rye. Tel dan die twee antwoorde op.\"}]}), document.getElementById('g6-s201')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Vra eers: “Wat weet ek nie?” Dit is die blokkie. Vra dan: “Wat gebeur eerste?” Sit daardie stap in hakies.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Watter getallesin pas? “Ayanda koop 6 pakke van 12 eiers en 5 eiers breek.”",
     "options": [
      "(6 × 12) − 5 = □",
      "(6 × 12) + 5 = □",
      "6 × (12 − 5) = □",
      "(6 + 12) − 5 = □"
     ],
     "answer": 0,
     "topic": "Getallesinne skryf"
    },
    {
     "type": "mc",
     "text": "Watter getallesin pas? “'n Getal gedeel deur 8 gee 15.”",
     "options": [
      "8 ÷ □ = 15",
      "15 ÷ 8 = □",
      "□ × 8 = 15",
      "□ ÷ 8 = 15"
     ],
     "answer": 3,
     "topic": "Getallesinne skryf"
    },
    {
     "type": "input",
     "text": "Daar is 250 stoele in die saal. 3 klasse van 42 leerders elk gaan sit. Hoeveel stoele is leeg?",
     "answer": "124",
     "topic": "Getallesinne skryf"
    },
    {
     "type": "input",
     "text": "Skryf die getal wat albei kante gelyk maak: 48 + 16 = 8 × □",
     "answer": "8",
     "topic": "Getallesinne skryf"
    },
    {
     "type": "mc",
     "text": "Watter storie pas by (90 − 30) ÷ 4 = □?",
     "options": [
      "Lindi het R90. Sy verdien R30 en verdeel dit tussen 4 vriende.",
      "Lindi het R90. Sy verdeel dit tussen 4 vriende en gee dan R30 uit.",
      "Lindi het R90. Sy gee R30 uit en verdeel die res gelykop tussen 4 vriende.",
      "Lindi het R90. Sy gee R30 vir elk van 4 vriende."
     ],
     "answer": 2,
     "topic": "Getallesinne skryf"
    },
    {
     "type": "input",
     "text": "'n Taxirit kos R18 per persoon. 'n Groep betaal R144. Los □ × 18 = 144 op om te vind hoeveel mense daar is.",
     "answer": "8",
     "topic": "Getallesinne skryf"
    },
    {
     "type": "mc",
     "text": "Musa spaar R35 elke week. Hy het reeds R90. Watter getallesin wys wanneer hy R300 sal hê?",
     "options": [
      "300 + 90 = □ × 35",
      "90 + (□ × 35) = 300",
      "(90 + 35) × □ = 300",
      "90 × □ + 35 = 300"
     ],
     "answer": 1,
     "topic": "Getallesinne skryf"
    },
    {
     "type": "input",
     "text": "'n Skool bestel 8 bokse met 24 boeke elk. Die boeke word gelykop tussen 6 klasse verdeel. Hoeveel boeke kry elke klas?",
     "answer": "32",
     "topic": "Getallesinne skryf"
    }
   ]
  },
  {
   "id": 202,
   "chapter": 2,
   "name": "Volgorde van bewerkings",
   "fullName": "Hakies en die volgorde van bewerkings",
   "lesson": {
    "heading": "Hakies en die volgorde van bewerkings",
    "sub": "Hoofstuk 2 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/traffic-light.webp\" srcset=\"/assets/stickers/traffic-light@2x.webp 2x\" alt=\"\"><p>Wat is 2 + 3 × 4? Een maat sê 20 en 'n ander sê 14. Almal moet <strong>dieselfde volgorde</strong> volg, anders verskil die antwoorde.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die volgorde</div><p><strong>1.</strong> Doen eers wat binne <strong>hakies</strong> is.<br><strong>2.</strong> Doen dan <strong>× en ÷</strong>, van links na regs.<br><strong>3.</strong> Doen dan <strong>+ en −</strong>, van links na regs.<br>So <span class=\"math\">2 + 3 × 4 = 2 + 12 = 14</span>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Uitgewerkte voorbeelde</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">(12 + 8) × 5 = 20 × 5 = 100</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">12 + 8 × 5 = 12 + 40 = 52</span>. Sonder hakies kom × eerste.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><span class=\"math\">60 − 24 ÷ 6 + 3 = 60 − 4 + 3 = 59</span>. Die laaste twee stappe gaan van links na regs.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span><span class=\"math\">(23 − 7) × (8 ÷ 4) = 16 × 2 = 32</span></span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Waar moet die hakies kom? 5 + 3 × 4 − 2 = 30</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Sonder hakies: <span class=\"math\">5 + 12 − 2 = 15</span>. Dit is nie 30 nie.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Probeer hakies op een plek op 'n slag. <span class=\"math\">5 + 3 × (4 − 2) = 5 + 6 = 11</span>. Nie 30 nie.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><span class=\"math\">(5 + 3) × 4 − 2 = 32 − 2 = 30</span> ✓ So die hakies kom om 5 + 3.</span></div></div><div class=\"g4-sim\" id=\"g6-s202\"><h4>🎮 Watter stap eerste?</h4><p class=\"how\">Tik op die teken (+, −, × of ÷) wat volgende gedoen moet word. Gaan aan totdat een getal oorbly.</p><div class=\"g4-row\" data-k=\"line\" style=\"align-items:center;gap:6px;min-height:52px\"></div><ul class=\"g4-steps\" data-k=\"log\" style=\"list-style:none;padding-left:0;font-size:18px\"></ul><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const line = q(root, 'line'), log = q(root, 'log'), out = q(root, 'out');\n  let tk = [], slips = 0;\n  const calc = (a, o, b) => o === '+' ? a + b : o === '−' ? a - b : o === '×' ? a * b : a / b;\n  // value of a token list: brackets first, then × and ÷ from left to right, then + and − from left to right\n  function value(t) {\n    t = t.slice(); let c;\n    while ((c = t.indexOf(')')) >= 0) { const s = t.lastIndexOf('(', c); t.splice(s, c - s + 1, value(t.slice(s + 1, c))); }\n    for (const set of ['×÷', '+−']) for (let i = 1; i < t.length;) { if (set.includes(t[i])) t.splice(i - 1, 3, calc(t[i - 1], t[i], t[i + 1])); else i += 2; }\n    return t[0];\n  }\n  function after(i) {\n    const t = tk.slice(); t.splice(i - 1, 3, calc(tk[i - 1], tk[i], tk[i + 1]));\n    const k = i - 1; if (t[k - 1] === '(' && t[k + 1] === ')') { t.splice(k + 1, 1); t.splice(k - 1, 1); }\n    return t;\n  }\n  const isNum = x => typeof x === 'number';\n  const ok = i => isNum(tk[i - 1]) && isNum(tk[i + 1]) && value(after(i)) === value(tk);\n  const text = t => t.map(x => isNum(x) ? fmt(x) : x).join(' ').replace(/\\( /g, '(').replace(/ \\)/g, ')');\n  function draw() {\n    line.innerHTML = tk.map((x, i) => isNum(x) ? '<span class=\"g4-big\" style=\"font-size:26px\">' + fmt(x) + '</span>' : x === '(' || x === ')' ? '<span style=\"font-size:32px;font-weight:300\">' + x + '</span>' :\n      '<button class=\"g4-btn\" data-i=\"' + i + '\" aria-label=\"' + L.op[x] + '\" style=\"font-size:22px;padding:4px 11px;min-width:40px\">' + x + '</button>').join('');\n  }\n  function fresh() {\n    const r = rnd, a = r(2, 9), b = r(2, 9), c = r(2, 9), d = r(3, 9), k = r(0, 6);\n    tk = k === 0 ? [r(20, 60), '+', a, '×', b] : k === 1 ? ['(', r(11, 30), '+', b, ')', '×', c] : k === 2 ? [(a + 10) * 10, '−', b, '×', c, '+', d] :\n      k === 3 ? [a * b, '÷', b, '+', c, '×', d] : k === 4 ? [c, '×', '(', b + d + 2, '−', b, ')', '+', r(10, 40)] : k === 5 ? [r(60, 99), '−', '(', r(10, 25), '+', r(5, 20), ')', '−', a] : ['(', c * (d + 8) - b, '+', b, ')', '÷', c, '×', a];\n    slips = 0; log.innerHTML = '<li>' + text(tk) + '</li>'; draw(); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.i === undefined) return;\n    const i = +b.dataset.i;\n    if (!ok(i)) {\n      slips++; out.className = 'g4-out bad';\n      out.innerHTML = tk.includes('(') ? L.bracket : '+−'.includes(tk[i]) && tk.some(x => x === '×' || x === '÷') ? L.times : L.left; return;\n    }\n    const said = fmt(tk[i - 1]) + ' ' + tk[i] + ' ' + fmt(tk[i + 1]) + ' = ' + fmt(calc(tk[i - 1], tk[i], tk[i + 1]));\n    tk = after(i); log.innerHTML += '<li>= ' + text(tk) + '</li>'; draw();\n    out.className = 'g4-out good'; out.innerHTML = tk.length === 1 ? L.done(fmt(tk[0]), slips) : L.step(said);\n  });\n  fresh();\n})(__rev({\"op\":{\"+\":\"tel op\",\"−\":\"trek af\",\"×\":\"vermenigvuldig\",\"÷\":\"deel\"},\"ask\":\"Watter teken doen jy eerste? Tik daarop.\",\"bracket\":\"Kyk na die hakies. Doen eers die stap binne die hakies.\",\"times\":\"Daar is nog 'n × of 'n ÷. Doen dit voor + en −.\",\"left\":\"Hierdie stappe is ewe sterk, so werk van <b>links na regs</b>.\",\"step\":{\"__fn\":\"s => 'Ja: ' + s + '. Wat kom volgende?'\"},\"done\":{\"__fn\":\"(v, n) => 'Die antwoord is <b>' + v + '</b>. ' + (n ? 'Probeer nog een en kyk of jy dit sonder verkeerde tikke kan doen.' : 'Elke stap was in die regte volgorde!')\"}}), document.getElementById('g6-s202')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Skryf een stap op elke reël. Skryf die dele oor wat jy nog nie gedoen het nie, sodat niks wegraak nie.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Wat is die eerste stap in 50 − 6 × 7?",
     "options": [
      "50 − 6",
      "6 × 7",
      "50 × 7",
      "50 − 7"
     ],
     "answer": 1,
     "topic": "Volgorde van bewerkings"
    },
    {
     "type": "input",
     "text": "Werk uit: 18 + 6 × 5",
     "answer": "48",
     "topic": "Volgorde van bewerkings"
    },
    {
     "type": "input",
     "text": "Werk uit: (18 + 6) × 5",
     "answer": "120",
     "topic": "Volgorde van bewerkings"
    },
    {
     "type": "input",
     "text": "Werk uit: (88 ÷ 4) − (88 ÷ 11)",
     "answer": "14",
     "topic": "Volgorde van bewerkings"
    },
    {
     "type": "input",
     "text": "Werk uit: 100 − 45 ÷ 9 + 7",
     "answer": "102",
     "topic": "Volgorde van bewerkings"
    },
    {
     "type": "mc",
     "text": "Watter getallesin is waar?",
     "options": [
      "20 − 8 ÷ 4 = 18",
      "5 × 4 + 6 = 50",
      "4 + 2 × 7 = 42",
      "30 − 12 − 8 = 26"
     ],
     "answer": 0,
     "topic": "Volgorde van bewerkings"
    },
    {
     "type": "mc",
     "text": "Waar moet die hakies kom om dit waar te maak? 9 + 3 × 6 − 4 = 15",
     "options": [
      "(9 + 3) × 6 − 4",
      "9 + (3 × 6) − 4",
      "(9 + 3) × (6 − 4)",
      "9 + 3 × (6 − 4)"
     ],
     "answer": 3,
     "topic": "Volgorde van bewerkings"
    },
    {
     "type": "input",
     "text": "'n Kaartjie kos R65 vir 'n grootmens en R40 vir 'n kind. Vind die koste vir 2 grootmense en 3 kinders: 2 × 65 + 3 × 40",
     "answer": "R250",
     "topic": "Volgorde van bewerkings"
    }
   ]
  },
  {
   "id": 203,
   "chapter": 2,
   "name": "Slim bereken",
   "fullName": "Ruil, hergroepeer en breek getalle op",
   "lesson": {
    "heading": "Ruil, hergroepeer en breek getalle op",
    "sub": "Hoofstuk 2 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/bulb.webp\" srcset=\"/assets/stickers/bulb@2x.webp 2x\" alt=\"\"><p>25 × 17 × 4 lyk moeilik. Maar 25 × 4 = 100, so die antwoord is 1&nbsp;700. Mense wat goed kan reken, soek eers 'n <strong>makliker manier</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Drie dinge wat jy mag doen</div><p><strong>Ruil</strong> (+ en ×): <span class=\"math\">37 × 9 = 9 × 37</span><br><strong>Hergroepeer</strong> (+ en ×): <span class=\"math\">(18 × 4) × 5 = 18 × (4 × 5)</span><br><strong>Breek op</strong>: <span class=\"math\">6 × 43 = (6 × 40) + (6 × 3)</span><br>Jy mag <strong>nie</strong> met − en ÷ ruil of hergroepeer nie: 8 − 5 is nie dieselfde as 5 − 8 nie.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 0 en 1</div><p>Tel 0 by of trek 0 af: die getal bly dieselfde. Vermenigvuldig of deel met 1: die getal bly dieselfde. Vermenigvuldig met 0: die antwoord is 0. 'n Getal gedeel deur homself is 1.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Breek 25 × 27 op<svg viewBox=\"0 0 320 190\" style=\"display:block;width:100%;max-width:320px;margin:10px 0\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"50\" y=\"34\" width=\"180\" height=\"100\" fill=\"#f59e0b\" fill-opacity=\".35\"/><rect x=\"230\" y=\"34\" width=\"70\" height=\"100\" fill=\"#38bdf8\" fill-opacity=\".35\"/><rect x=\"50\" y=\"134\" width=\"180\" height=\"46\" fill=\"#84cc16\" fill-opacity=\".35\"/><rect x=\"230\" y=\"134\" width=\"70\" height=\"46\" fill=\"#f472b6\" fill-opacity=\".35\"/></g><g font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\"><text x=\"140\" y=\"26\">20</text><text x=\"265\" y=\"26\">7</text><text x=\"26\" y=\"92\">20</text><text x=\"26\" y=\"164\">5</text><text x=\"140\" y=\"92\">400</text><text x=\"265\" y=\"92\">140</text><text x=\"140\" y=\"164\">100</text><text x=\"265\" y=\"164\">?</text></g></svg></div><div class=\"example-step\"><span class=\"step-num\">1</span><span>25 = 20 + 5 en 27 = 20 + 7, so die reghoek het vier dele.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">20 × 20 = 400; 20 × 7 = 140; 5 × 20 = 100; 5 × 7 = 35</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><span class=\"math\">400 + 140 + 100 + 35 = 675</span></span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>So <span class=\"math\">25 × 27 = 675</span>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Getal wat amper rond is</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>7 × 98: 98 is 2 minder as 100. Werk uit <span class=\"math\">7 × 100 = 700</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Dit is 2 groepe van 7 te veel, so trek hulle af: <span class=\"math\">700 − 7 × 2 = 700 − 14 = 686</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>29 × 16: 29 is 1 minder as 30. <span class=\"math\">30 × 16 = 480</span>. Dit is een groep van 16 te veel: <span class=\"math\">480 − 16 = 464</span>.</span></div></div><div class=\"g4-sim\" id=\"g6-s203\"><h4>🎮 Opbreek-reghoek</h4><p class=\"how\">Elke getal is in tiene en ene opgebreek. Vul die vier dele in. Tel hulle dan op.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:21px\"></div><div data-k=\"box\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const box = q(root, 'box'), out = q(root, 'out'), task = q(root, 'task');\n  let A = [20, 5], B = [20, 7];\n  function fresh() {\n    A = [rnd(1, 6) * 10, rnd(2, 9)]; B = [rnd(1, 5) * 10, rnd(2, 9)];\n    const inp = (k, w, lab) => '<input class=\"g4-input\" data-p=\"' + k + '\" inputmode=\"numeric\" aria-label=\"' + lab + '\" style=\"width:' + w + ';min-width:0;font-size:20px;text-align:center\">';\n    const cell = (r, c, col) => '<div style=\"background:' + col + ';border:2px solid rgba(226,232,240,.5);padding:12px 4px;text-align:center\"><div style=\"font-size:15px;margin-bottom:4px\">' + A[r] + ' × ' + B[c] + '</div>' + inp(r * 2 + c, '84px', A[r] + ' × ' + B[c]) + '</div>';\n    const head = v => '<div style=\"text-align:center;font-weight:900;font-size:22px;align-self:center\">' + v + '</div>';\n    task.innerHTML = (A[0] + A[1]) + ' × ' + (B[0] + B[1]) + ' = (' + A[0] + ' + ' + A[1] + ') × (' + B[0] + ' + ' + B[1] + ')';\n    box.innerHTML = '<div style=\"display:grid;grid-template-columns:34px 1.3fr 1fr;max-width:380px;margin:8px auto\">' + head('×') + head(B[0]) + head(B[1]) +\n      head(A[0]) + cell(0, 0, 'rgba(245,158,11,.22)') + cell(0, 1, 'rgba(56,189,248,.18)') + head(A[1]) + cell(1, 0, 'rgba(158,212,60,.18)') + cell(1, 1, 'rgba(244,114,182,.18)') + '</div>' +\n      '<div class=\"g4-row\" style=\"align-items:center;justify-content:center\"><b>' + L.total + '</b>' + inp(4, '120px', L.total) + '</div>';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const want = [A[0] * B[0], A[0] * B[1], A[1] * B[0], A[1] * B[1]]; want.push(want.reduce((s, v) => s + v, 0));\n    let bad = -1;\n    want.forEach((w, i) => { const el = box.querySelector('[data-p=\"' + i + '\"]'), ok = num(el.value) === w; el.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && bad < 0) bad = i; });\n    out.className = 'g4-out ' + (bad < 0 ? 'good' : 'bad');\n    out.innerHTML = bad < 0 ? L.good(want.slice(0, 4).map(fmt).join(' + '), fmt(want[4])) : bad === 4 ? L.badSum : L.bad(A[bad >> 1], B[bad % 2]);\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"total\":\"Totaal\",\"ask\":\"Vul al vyf antwoorde in en tik dan op Toets.\",\"good\":{\"__fn\":\"(p, t) => 'Reg! ' + p + ' = <b>' + t + '</b>'\"},\"badSum\":\"Die vier dele is reg. Tel hulle weer op om die totaal te vind.\",\"bad\":{\"__fn\":\"(a, b) => 'Kyk na ' + a + ' × ' + b + '. Dink eers aan die maaltafel en tel dan die nulle.'\"}}), document.getElementById('g6-s203')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Soek maklike pare: 25 × 4 = 100, 5 × 20 = 100, 2 × 50 = 100 en 125 × 8 = 1 000.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Watter een is gelyk aan 46 × 19?",
     "options": [
      "(40 × 19) + 6",
      "46 × 10 + 9",
      "19 × 46",
      "46 + 19"
     ],
     "answer": 2,
     "topic": "Slim bereken"
    },
    {
     "type": "input",
     "text": "Gebruik 'n maklike paar om 25 × 13 × 4 uit te werk.",
     "answer": "1 300",
     "topic": "Slim bereken"
    },
    {
     "type": "input",
     "text": "Vul die ontbrekende getal in: 7 × 58 = (7 × 50) + (7 × □)",
     "answer": "8",
     "topic": "Slim bereken"
    },
    {
     "type": "input",
     "text": "Die reghoek wys 43 × 26. Watter getal moet in die plek van die vraagteken kom?<svg viewBox=\"0 0 320 190\" style=\"display:block;width:100%;max-width:320px;margin:10px 0\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"50\" y=\"34\" width=\"180\" height=\"100\" fill=\"#f59e0b\" fill-opacity=\".35\"/><rect x=\"230\" y=\"34\" width=\"70\" height=\"100\" fill=\"#38bdf8\" fill-opacity=\".35\"/><rect x=\"50\" y=\"134\" width=\"180\" height=\"46\" fill=\"#84cc16\" fill-opacity=\".35\"/><rect x=\"230\" y=\"134\" width=\"70\" height=\"46\" fill=\"#f472b6\" fill-opacity=\".35\"/></g><g font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\"><text x=\"140\" y=\"26\">20</text><text x=\"265\" y=\"26\">6</text><text x=\"26\" y=\"92\">40</text><text x=\"26\" y=\"164\">3</text><text x=\"140\" y=\"92\">800</text><text x=\"265\" y=\"92\">240</text><text x=\"140\" y=\"164\">60</text><text x=\"265\" y=\"164\">?</text></g></svg>",
     "answer": "18",
     "topic": "Slim bereken"
    },
    {
     "type": "mc",
     "text": "Watter een is gelyk aan 39 × 14?",
     "options": [
      "39 × (10 × 4)",
      "(30 × 10) + (9 × 4)",
      "(40 × 14) − 14",
      "(40 × 14) − 1"
     ],
     "answer": 2,
     "topic": "Slim bereken"
    },
    {
     "type": "mc",
     "text": "Watter getallesin is NIE waar nie?",
     "options": [
      "9 × 32 = (9 × 30) + (9 × 2)",
      "(40 ÷ 8) ÷ 2 = 40 ÷ (8 ÷ 2)",
      "(17 + 28) + 12 = 17 + (28 + 12)",
      "(6 × 5) × 8 = 6 × (5 × 8)"
     ],
     "answer": 1,
     "topic": "Slim bereken"
    },
    {
     "type": "input",
     "text": "Werk 8 × 99 op 'n slim manier uit.",
     "answer": "792",
     "topic": "Slim bereken"
    },
    {
     "type": "input",
     "text": "Busi pak in die oggend 12 rye van 35 teëls en in die middag 8 rye van 35 teëls. Hoeveel teëls pak sy altesaam?",
     "answer": "700",
     "topic": "Slim bereken"
    }
   ]
  },
  {
   "id": 204,
   "chapter": 2,
   "name": "Getallesinne oplos",
   "fullName": "Getallesinne met omgekeerde bewerkings oplos",
   "lesson": {
    "heading": "Getallesinne met omgekeerde bewerkings oplos",
    "sub": "Hoofstuk 2 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/magnet.webp\" srcset=\"/assets/stickers/magnet@2x.webp 2x\" alt=\"\"><p>Jy maak jou skoen vas en dan maak jy dit weer los. In Wiskunde kan ons ook 'n stap <strong>ongedaan maak</strong>. So vind ons die getal in die blokkie.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Omgekeerde bewerkings</div><p>Omgekeerde bewerkings maak mekaar ongedaan. <strong>+ maak − ongedaan</strong> en <strong>× maak ÷ ongedaan</strong>.<br>So 38 ÷ 2 × 2 = 38, en 79 − 4 + 4 = 79.<br>As daar twee stappe is, maak die <strong>laaste stap eerste</strong> ongedaan.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Los (□ × 6) + 18 = 102 op</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Die laaste stap was + 18. Maak dit ongedaan: <span class=\"math\">102 − 18 = 84</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Die stap voor dit was × 6. Maak dit ongedaan: <span class=\"math\">84 ÷ 6 = 14</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>So □ = 14.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Toets deur 14 in die blokkie te sit: <span class=\"math\">(14 × 6) + 18 = 84 + 18 = 102</span> ✓</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Probeer en verbeter</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Jy kan ook 'n getal raai, dit toets en dan 'n beter raaiskoot maak.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Los 7 × □ − 5 = 100 op. Probeer 10: <span class=\"math\">7 × 10 − 5 = 65</span>. Te klein.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Probeer 16: <span class=\"math\">7 × 16 − 5 = 107</span>. Effens te groot.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Probeer 15: <span class=\"math\">7 × 15 − 5 = 100</span> ✓ So □ = 15.</span></div></div><div class=\"g4-sim\" id=\"g6-s204\"><h4>🎮 Ongedaan-masjien</h4><p class=\"how\">'n Getal het links by die masjien ingegaan. Jy sien net wat uitgekom het. Maak die stappe een vir een ongedaan om die getal te vind.</p><div class=\"g4-row\" data-k=\"chain\" style=\"align-items:center;gap:6px\"></div><div class=\"g4-row\" data-k=\"pad\"></div><ul class=\"g4-steps\" data-k=\"log\" style=\"list-style:none;padding-left:0;font-size:18px\"></ul><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt, shuffle } = window.G4;\n  const chain = q(root, 'chain'), pad = q(root, 'pad'), log = q(root, 'log'), out = q(root, 'out');\n  const INV = { '+': '−', '−': '+', '×': '÷', '÷': '×' };\n  const calc = (a, [o, n]) => o === '+' ? a + n : o === '−' ? a - n : o === '×' ? a * n : a / n;\n  let x = 0, steps = [], left = 0, now = 0;\n  const arrow = '<span aria-hidden=\"true\" style=\"opacity:.85\">→</span>';\n  const box = (h, on) => '<span style=\"border:2px solid ' + (on ? '#9ed43c' : 'rgba(226,232,240,.45)') + ';border-radius:8px;padding:5px 9px;font-size:20px;font-weight:800;white-space:nowrap\">' + h + '</span>';\n  function draw() {\n    chain.innerHTML = box(left ? '□' : fmt(x), !left) + steps.map((s, i) => arrow + box(s[0] + ' ' + s[1], i >= left) + (i === steps.length - 1 ? arrow + '<span class=\"g4-big\" style=\"font-size:24px\">' + fmt(steps.reduce(calc, x)) + '</span>' : '')).join('');\n  }\n  function fresh() {\n    const m = rnd(3, 9), c = rnd(6, 40), p = rnd(2, 12); x = rnd(6, 25);\n    const k = rnd(0, 3);\n    steps = k === 0 ? [['×', m], ['+', c]] : k === 1 ? [['+', p], ['×', m]] : k === 2 ? [['×', m], ['−', Math.min(c, x * m - 5)]] : [['+', p], ['×', m], ['−', Math.min(c, (x + p) * m - 5)]];\n    left = steps.length; now = steps.reduce(calc, x); log.innerHTML = '';\n    const all = steps.flatMap(s => [[s[0], s[1]], [INV[s[0]], s[1]]]);\n    pad.innerHTML = shuffle(all).map(s => '<button class=\"g4-btn\" data-o=\"' + s[0] + '\" data-n=\"' + s[1] + '\">' + s[0] + ' ' + s[1] + '</button>').join('');\n    draw(); out.className = 'g4-out'; out.innerHTML = L.ask(fmt(now));\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.k === 'new') return fresh();\n    if (!b.dataset.o || !left) return;\n    const s = steps[left - 1], o = b.dataset.o, n = +b.dataset.n;\n    if (o !== INV[s[0]] || n !== s[1]) {\n      const inv = steps.some(t => INV[t[0]] === o && t[1] === n);\n      out.className = 'g4-out bad'; out.innerHTML = inv ? L.order(s[0] + ' ' + s[1]) : L.same(s[0] + ' ' + s[1]); return;\n    }\n    const was = now; now = calc(now, [o, n]); left--;\n    log.innerHTML += '<li>' + fmt(was) + ' ' + o + ' ' + n + ' = ' + fmt(now) + '</li>'; draw();\n    out.className = 'g4-out good';\n    if (left) { out.innerHTML = L.step(s[0] + ' ' + s[1], fmt(now)); return; }\n    let v = x, chk = ''; steps.forEach(t => { const w = calc(v, t); chk += (chk ? '; ' : '') + fmt(v) + ' ' + t[0] + ' ' + t[1] + ' = ' + fmt(w); v = w; });\n    out.innerHTML = L.done(fmt(x), chk);\n  });\n  fresh();\n})(__rev({\"ask\":{\"__fn\":\"n => 'Begin by <b>' + n + '</b>. Watter knoppie maak die <b>laaste</b> stap van die masjien ongedaan?'\"},\"same\":{\"__fn\":\"s => 'Dit maak nie die stap <b>' + s + '</b> ongedaan nie. Gebruik die omgekeerde bewerking: + en −, of × en ÷.'\"},\"order\":{\"__fn\":\"s => 'Dit is \\\\'n omgekeerde bewerking, maar nog nie nou nie! Die laaste stap was <b>' + s + '</b>. Maak dit eerste ongedaan.'\"},\"step\":{\"__fn\":\"(s, v) => 'Goed. Jy het ' + s + ' ongedaan gemaak en is nou by ' + v + '. Maak nou die stap voor dit ongedaan.'\"},\"done\":{\"__fn\":\"(x, c) => 'Die getal was <b>' + x + '</b>.<br>Toets: ' + c + ' ✓'\"}}), document.getElementById('g6-s204')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Sit altyd jou antwoord terug in die blokkie en werk dit uit. As albei kante gelyk is, is jou antwoord reg.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Watter stap maak × 12 ongedaan?",
     "options": [
      "÷ 12",
      "− 12",
      "+ 12",
      "× 12"
     ],
     "answer": 0,
     "topic": "Getallesinne oplos"
    },
    {
     "type": "input",
     "text": "Los op: □ − 260 = 415",
     "answer": "675",
     "topic": "Getallesinne oplos"
    },
    {
     "type": "input",
     "text": "Los op: □ ÷ 7 = 25",
     "answer": "175",
     "topic": "Getallesinne oplos"
    },
    {
     "type": "input",
     "text": "Wat is 7 997 ÷ 6 × 6? Moenie langdeling gebruik nie.",
     "answer": "7 997",
     "topic": "Getallesinne oplos"
    },
    {
     "type": "input",
     "text": "Los op: (□ × 5) − 20 = 80",
     "answer": "20",
     "topic": "Getallesinne oplos"
    },
    {
     "type": "input",
     "text": "Los op: (□ + 9) × 4 = 100",
     "answer": "16",
     "topic": "Getallesinne oplos"
    },
    {
     "type": "mc",
     "text": "Palesa probeer □ = 12 in 9 × □ + 4 = 130. Wat moet sy volgende doen?",
     "options": [
      "Stop, want 12 is reg.",
      "Verander die 9.",
      "Probeer 'n kleiner getal.",
      "Probeer 'n groter getal."
     ],
     "answer": 3,
     "topic": "Getallesinne oplos"
    },
    {
     "type": "input",
     "text": "Ek dink aan 'n getal. Ek vermenigvuldig dit met 8 en tel dan 14 by. Die antwoord is 206. Wat is my getal?",
     "answer": "24",
     "topic": "Getallesinne oplos"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 2,
  "chapterName": "Getallesinne",
  "topics": [
   {
    "name": "Getallesinne skryf",
    "questions": [
     {
      "num": "1",
      "text": "Skryf 'n getallesin met □ vir elke probleem. Los dit dan op.",
      "parts": [
       {
        "label": "a)",
        "text": "'n Winkel het 480 koeldranke. Hy verkoop 7 bokse van 24. Hoeveel bly oor?",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "'n Tou van 96 m word in 8 gelyke stukke gesny. Dan word 3 m van een stuk afgesny. Hoe lank is daardie stuk nou?",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "Ek vermenigvuldig 'n getal met 9 en kry 135.",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Skryf 'n storie vir hierdie getallesin en los dit op: (15 + 25) × 3 = □",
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
      "text": "Vul die ontbrekende getal in sodat albei kante gelyk is.",
      "parts": [
       {
        "label": "a)",
        "text": "120 − 45 = 5 × □",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "□ + 36 = 9 × 11",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Volgorde van bewerkings",
    "questions": [
     {
      "num": "4",
      "text": "Werk uit. Wys elke stap.",
      "parts": [
       {
        "label": "a)",
        "text": "12 − (4 + 2) + 5",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "(79 + 21) ÷ 2",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "7 × 8 − 36 ÷ 4",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "(45 − 17) × (30 ÷ 6)",
        "marks": 2
       }
      ]
     },
     {
      "num": "5",
      "text": "Skryf hakies op die regte plek om elke getallesin waar te maak.",
      "parts": [
       {
        "label": "a)",
        "text": "8 × 5 + 4 = 72",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "60 ÷ 3 + 7 = 6",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "25 − 10 + 5 × 2 = 40",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "Naledi sê 40 − 10 × 3 = 90. Watter fout het sy gemaak? Skryf die regte antwoord.",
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
    "name": "Slim bereken",
    "questions": [
     {
      "num": "7",
      "text": "Werk op die maklikste manier uit. Wys wat jy gedoen het.",
      "parts": [
       {
        "label": "a)",
        "text": "5 × 37 × 20",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "68 + 47 + 32",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "125 × 9 × 8",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "6 × 98",
        "marks": 2
       }
      ]
     },
     {
      "num": "8",
      "text": "Teken 'n reghoek met vier dele om elke produk uit te werk.",
      "parts": [
       {
        "label": "a)",
        "text": "34 × 26",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "43 × 18",
        "marks": 3
       }
      ]
     },
     {
      "num": "9",
      "text": "Skryf net die antwoord.",
      "parts": [
       {
        "label": "a)",
        "text": "67 154 ÷ 67 154",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "8 906 × 0",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "92 × 1",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "6 997 + 6 − 6",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Getallesinne oplos",
    "questions": [
     {
      "num": "10",
      "text": "Los op. Toets jou antwoord deur dit in die blokkie te sit.",
      "parts": [
       {
        "label": "a)",
        "text": "□ + 1 250 = 3 000",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "□ ÷ 12 = 30",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "(□ × 9) + 10 = 100",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "(□ − 5) × 6 = 72",
        "marks": 2
       }
      ]
     },
     {
      "num": "11",
      "text": "Gebruik × om elke ÷-antwoord te vind.",
      "parts": [
       {
        "label": "a)",
        "text": "175 ÷ 7 = □ want 7 × □ = 175",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "216 ÷ 9 = □ want 9 × □ = 216",
        "marks": 1
       }
      ]
     },
     {
      "num": "12",
      "text": "Vier vriende deel die koste van 'n geskenk gelykop. Elkeen betaal ook R15 vir 'n kaartjie. Elke vriend betaal altesaam R70. Skryf 'n getallesin en vind die prys van die geskenk.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 4
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 2,
  "chapterName": "Hoofstuk 2 — Getallesinne",
  "topics": [
   {
    "name": "Getallesinne skryf",
    "answers": [
     {
      "num": "Q1a",
      "ans": "480 − (7 × 24) = 312",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "(96 ÷ 8) − 3 = 9",
      "note": "Die stuk is 9 m lank."
     },
     {
      "num": "Q1c",
      "ans": "□ × 9 = 135; □ = 15",
      "note": ""
     },
     {
      "num": "Q2",
      "ans": "120",
      "note": "Enige storie waar 15 en 25 eers opgetel word en die totaal 3 keer geneem word."
     },
     {
      "num": "Q3a",
      "ans": "15",
      "note": "75 = 5 × 15"
     },
     {
      "num": "Q3b",
      "ans": "63",
      "note": "99 − 36 = 63"
     }
    ]
   },
   {
    "name": "Volgorde van bewerkings",
    "answers": [
     {
      "num": "Q4a",
      "ans": "11",
      "note": "12 − 6 + 5 = 11"
     },
     {
      "num": "Q4b",
      "ans": "50",
      "note": "100 ÷ 2 = 50"
     },
     {
      "num": "Q4c",
      "ans": "47",
      "note": "56 − 9 = 47"
     },
     {
      "num": "Q4d",
      "ans": "140",
      "note": "28 × 5 = 140"
     },
     {
      "num": "Q5a",
      "ans": "8 × (5 + 4) = 72",
      "note": ""
     },
     {
      "num": "Q5b",
      "ans": "60 ÷ (3 + 7) = 6",
      "note": ""
     },
     {
      "num": "Q5c",
      "ans": "(25 − 10 + 5) × 2 = 40",
      "note": ""
     },
     {
      "num": "Q6",
      "ans": "10",
      "note": "Sy het eerste afgetrek. × kom eerste: 40 − 30 = 10."
     }
    ]
   },
   {
    "name": "Slim bereken",
    "answers": [
     {
      "num": "Q7a",
      "ans": "3 700",
      "note": "5 × 20 = 100; 100 × 37 = 3 700"
     },
     {
      "num": "Q7b",
      "ans": "147",
      "note": "68 + 32 = 100; 100 + 47 = 147"
     },
     {
      "num": "Q7c",
      "ans": "9 000",
      "note": "125 × 8 = 1 000; 1 000 × 9 = 9 000"
     },
     {
      "num": "Q7d",
      "ans": "588",
      "note": "(6 × 100) − (6 × 2) = 588"
     },
     {
      "num": "Q8a",
      "ans": "884",
      "note": "600 + 180 + 80 + 24 = 884"
     },
     {
      "num": "Q8b",
      "ans": "774",
      "note": "400 + 320 + 30 + 24 = 774"
     },
     {
      "num": "Q9a",
      "ans": "1",
      "note": ""
     },
     {
      "num": "Q9b",
      "ans": "0",
      "note": ""
     },
     {
      "num": "Q9c",
      "ans": "92",
      "note": ""
     },
     {
      "num": "Q9d",
      "ans": "6 997",
      "note": ""
     }
    ]
   },
   {
    "name": "Getallesinne oplos",
    "answers": [
     {
      "num": "Q10a",
      "ans": "1 750",
      "note": "1 750 + 1 250 = 3 000"
     },
     {
      "num": "Q10b",
      "ans": "360",
      "note": "360 ÷ 12 = 30"
     },
     {
      "num": "Q10c",
      "ans": "10",
      "note": "10 × 9 + 10 = 100"
     },
     {
      "num": "Q10d",
      "ans": "17",
      "note": "(17 − 5) × 6 = 72"
     },
     {
      "num": "Q11a",
      "ans": "25",
      "note": ""
     },
     {
      "num": "Q11b",
      "ans": "24",
      "note": ""
     },
     {
      "num": "Q12",
      "ans": "R220",
      "note": "(□ ÷ 4) + 15 = 70; 70 − 15 = 55; 55 × 4 = 220"
     }
    ]
   }
  ]
 }
});
