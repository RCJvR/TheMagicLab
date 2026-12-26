// Math Magician — Grade 5, Chapter 1 (Heelgetalle) — Afrikaans
// Generated from one bilingual source (scripts/math-gr5/gen_ch1.js); edit both languages there.
MathMagician.registerChapter(1, {
 "topics": [
  {
   "id": 101,
   "chapter": 1,
   "name": "Aan- en terugtel",
   "fullName": "Vorentoe en agtertoe tel",
   "lesson": {
    "heading": "Vorentoe en agtertoe tel",
    "sub": "Hoofstuk 1 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/child.webp\" srcset=\"/assets/stickers/child@2x.webp 2x\" alt=\"\"><p>Groot getalle is klein treetjies wat bymekaargesit word. In Graad 5 tel ons vorentoe en agtertoe in <strong>25e, 50e, 100e, 1 000e</strong> en meer, en ons kan by enige getal begin.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Tel in intervalle</div><p>Die <strong>interval</strong> is die grootte van elke sprong. As jy vorentoe tel, tel jy elke keer die interval by. As jy agtertoe tel, trek jy dit elke keer af.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Uitgewerkte voorbeelde</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Tel in 25e vanaf 1&nbsp;340: <span class=\"math\">1&nbsp;340; 1&nbsp;365; 1&nbsp;390; 1&nbsp;415; 1&nbsp;440</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Tel terug in 100e vanaf 10&nbsp;250: <span class=\"math\">10&nbsp;250; 10&nbsp;150; 10&nbsp;050; 9&nbsp;950; 9&nbsp;850</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Tel in 1 000e vanaf 97&nbsp;380: <span class=\"math\">97&nbsp;380; 98&nbsp;380; 99&nbsp;380; 100&nbsp;380</span>. Die duisende-syfer word elke keer 1 meer, en ná 9 dra dit oor na die tienduisende.</span></div></div><div class=\"g4-sim\" id=\"g5-s101\"><h4>🎮 Spring-tel-roete</h4><p class=\"how\">Kies 'n interval en 'n rigting. Vul die ontbrekende getalle op die roete in.</p><div class=\"g4-row\" data-k=\"steps\"></div><div class=\"g4-row\" data-k=\"dir\"></div><div class=\"g4-row\" data-k=\"trail\" style=\"gap:6px\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt, shuffle } = window.G4;\n  const STEPS = [25, 50, 100, 250, 1000, 10000];\n  const trail = q(root, 'trail'), out = q(root, 'out');\n  let step = 25, dir = 1, seq = [], gaps = [];\n  q(root, 'steps').innerHTML = STEPS.map(s => '<button class=\"g4-btn ghost\" data-s=\"' + s + '\">' + L.inS(fmt(s)) + '</button>').join('');\n  q(root, 'dir').innerHTML = '<button class=\"g4-btn ghost\" data-d=\"1\">' + L.fwd + '</button><button class=\"g4-btn ghost\" data-d=\"-1\">' + L.back + '</button>';\n  function fresh() {\n    root.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.s === step));\n    root.querySelectorAll('[data-d]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.d === dir));\n    const max = step >= 10000 ? 900000 : step >= 1000 ? 99000 : step >= 250 ? 30000 : 12000;\n    const s = rnd(step * 6, max - step * 6);\n    seq = [0, 1, 2, 3, 4, 5].map(i => s + dir * i * step);\n    gaps = shuffle([1, 2, 3, 4, 5]).slice(0, 2);\n    trail.innerHTML = seq.map((n, i) => gaps.includes(i)\n      ? '<input class=\"g4-input\" data-i=\"' + i + '\" inputmode=\"numeric\" aria-label=\"' + L.box + '\" style=\"width:118px\">'\n      : '<span class=\"g4-big\" style=\"font-size:24px\">' + fmt(n) + '</span>').join('<span aria-hidden=\"true\" style=\"opacity:.45;font-size:22px\">;</span>');\n    out.className = 'g4-out'; out.innerHTML = L.ask(fmt(step), dir);\n  }\n  function check() {\n    const wrong = gaps.filter(i => {\n      const inp = trail.querySelector('[data-i=\"' + i + '\"]'), ok = num(inp.value) === seq[i];\n      inp.style.borderColor = ok ? '#22c55e' : '#f43f5e';\n      return !ok;\n    });\n    if (!wrong.length) { out.className = 'g4-out good'; out.innerHTML = L.good(fmt(step), dir); }\n    else { out.className = 'g4-out bad'; out.innerHTML = L.bad(fmt(step), dir); }\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.s) { step = +b.dataset.s; fresh(); }\n    else if (b.dataset.d) { dir = +b.dataset.d; fresh(); }\n    else if (b.dataset.k === 'check') check();\n    else if (b.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"inS\":{\"__fn\":\"s => 'in ' + s + 'e'\"},\"fwd\":\"Vorentoe\",\"back\":\"Agtertoe\",\"box\":\"ontbrekende getal\",\"ask\":{\"__fn\":\"(s, d) => 'Tel ' + (d > 0 ? 'vorentoe' : 'agtertoe') + ' in ' + s + 'e. Tik die twee ontbrekende getalle en tik dan op Toets.'\"},\"good\":{\"__fn\":\"(s, d) => 'Reg! Elke sprong ' + (d > 0 ? 'tel ' + s + ' by' : 'trek ' + s + ' af') + '. Kies nog \\\\'n interval of tik op Nog een.'\"},\"bad\":{\"__fn\":\"(s, d) => 'Nog nie: die rooi blokkie is verkeerd. Elke sprong ' + (d > 0 ? 'tel ' + s + ' by' : 'trek ' + s + ' af') + '. Werk van die getal net voor die blokkie.'\"}}), document.getElementById('g5-s101')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>As jy in 100e tel, verander net die honderde-syfer (en soms die duisende). Hou daardie plek dop; die res bly dieselfde.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Tel in 25e: 2 450; 2 475; 2 500; … Watter getal kom volgende?",
     "answer": "2 525",
     "topic": "Aan- en terugtel"
    },
    {
     "type": "input",
     "text": "Tel terug in 100e: 10 230; 10 130; 10 030; … Watter getal kom volgende?",
     "answer": "9 930",
     "topic": "Aan- en terugtel"
    },
    {
     "type": "mc",
     "text": "Watter interval word gebruik? 48 600; 49 100; 49 600; 50 100",
     "options": [
      "500",
      "1 000",
      "50",
      "100"
     ],
     "answer": 0,
     "topic": "Aan- en terugtel"
    },
    {
     "type": "input",
     "text": "Tel in 1 000e vanaf 96 450. 96 450 is die 1ste getal. Wat is die 5de getal?",
     "answer": "100 450",
     "topic": "Aan- en terugtel"
    },
    {
     "type": "input",
     "text": "Tel terug in 50e: 3 120; 3 070; 3 020; … Watter getal kom volgende?",
     "answer": "2 970",
     "topic": "Aan- en terugtel"
    },
    {
     "type": "mc",
     "text": "Lerato tel in 250e vanaf 1 000. Watter een van hierdie getalle sal sy sê?",
     "options": [
      "2 650",
      "2 800",
      "2 350",
      "2 500"
     ],
     "answer": 3,
     "topic": "Aan- en terugtel"
    },
    {
     "type": "input",
     "text": "Vul die ontbrekende getal in: 145 000; 155 000; …; 175 000",
     "answer": "165 000",
     "topic": "Aan- en terugtel"
    },
    {
     "type": "input",
     "text": "'n Skool samel elke dag 25 blikkies in. Maandagoggend het hy reeds 1 480 blikkies. Hoeveel blikkies sal hy ná 4 dae hê?",
     "answer": "1 580",
     "topic": "Aan- en terugtel"
    }
   ]
  },
  {
   "id": 102,
   "chapter": 1,
   "name": "Plekwaarde",
   "fullName": "Plekwaarde van 6-syfergetalle",
   "lesson": {
    "heading": "Plekwaarde van 6-syfergetalle",
    "sub": "Hoofstuk 1 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/elephant.webp\" srcset=\"/assets/stickers/elephant@2x.webp 2x\" alt=\"\"><p>'n 6-syfergetal soos <strong>427&nbsp;315</strong> is groot genoeg om elke mens in 'n groot stad te tel. Elke syfer het 'n <strong>plek</strong> en 'n <strong>waarde</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Plek en waarde</div><p>Die plekke, van regs af, is ene (E), tiene (T), honderde (H), duisende (D), tienduisende (TD) en honderdduisende (HD). In 427&nbsp;315 is die 4 op die honderdduisende-plek, so sy waarde is <strong>400&nbsp;000</strong>.<table class=\"g4-chart\" style=\"border-spacing:3px\"><tr><th>HD</th><th>TD</th><th>D</th><th>H</th><th>T</th><th>E</th></tr><tr><td style=\"min-width:0;padding:4px 8px;font-size:24px\">4</td><td style=\"min-width:0;padding:4px 8px;font-size:24px\">2</td><td style=\"min-width:0;padding:4px 8px;font-size:24px\">7</td><td style=\"min-width:0;padding:4px 8px;font-size:24px\">3</td><td style=\"min-width:0;padding:4px 8px;font-size:24px\">1</td><td style=\"min-width:0;padding:4px 8px;font-size:24px\">5</td></tr></table></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Uitgebreide notasie en getalname</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">427&nbsp;315 = 400&nbsp;000 + 20&nbsp;000 + 7&nbsp;000 + 300 + 10 + 5</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>In woorde: vierhonderd sewe-en-twintigduisend driehonderd en vyftien.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><span class=\"math\">305&nbsp;060 = 300&nbsp;000 + 5&nbsp;000 + 60</span>. 'n 0 hou 'n leë plek oop, sodat die ander syfers op hulle plekke bly.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Die grootste en die kleinste getal met die syfers 7, 0, 3, 8, 1 en 4</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Grootste: sit die grootste syfer eerste, en dan elke keer die volgende grootste: <strong>874&nbsp;310</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Kleinste: 'n getal mag nie met 0 begin nie, so begin met die kleinste syfer wat nie 0 is nie: 1.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Skryf dan die 0, en die ander syfers van klein na groot: <strong>103&nbsp;478</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s102\"><h4>🎮 Getalbouer</h4><p class=\"how\">Bou die getal hieronder. Die dele kan deurmekaar wees, so sit elkeen op sy eie plek.</p><div class=\"g4-big\" data-k=\"target\" style=\"font-size:22px\"></div><div data-k=\"grid\" style=\"margin:10px 0;overflow-x:auto\"></div><p data-k=\"live\" style=\"font-size:18px;margin:6px 0\"></p><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt, shuffle } = window.G4;\n  const P = [100000, 10000, 1000, 100, 10, 1];\n  const grid = q(root, 'grid'), out = q(root, 'out'), tgt = q(root, 'target'), live = q(root, 'live');\n  let d = [0, 0, 0, 0, 0, 0], want = [], target = 0;\n  const val = () => d.reduce((a, x, i) => a + x * P[i], 0);\n  const expanded = n => P.map(p => Math.floor(n / p) % 10 * p).filter(v => v).map(fmt).join(' + ') || '0';\n  function draw() {\n    grid.innerHTML = '<table class=\"g4-chart\" style=\"border-spacing:3px;margin:0 auto\"><tr>' + L.cols.map(c => '<th style=\"padding:2px 4px\">' + c + '</th>').join('') + '</tr><tr>' +\n      d.map((x, i) => '<td style=\"min-width:0;padding:4px 2px;font-size:26px\"><button class=\"g4-btn ghost\" data-up=\"' + i + '\" aria-label=\"' + L.up + ' ' + L.names[i] + '\" style=\"padding:2px 9px;font-size:14px\">▲</button><div style=\"padding:4px 0\">' + x + '</div><button class=\"g4-btn ghost\" data-dn=\"' + i + '\" aria-label=\"' + L.dn + ' ' + L.names[i] + '\" style=\"padding:2px 9px;font-size:14px\">▼</button></td>').join('') + '</tr></table>';\n    live.innerHTML = '<b>' + fmt(val()) + '</b> = ' + expanded(val());\n  }\n  function fresh() {\n    want = [rnd(1, 9)].concat([0, 0, 0, 0, 0].map(() => rnd(0, 9)));\n    want[rnd(1, 5)] = 0;\n    target = want.reduce((a, x, i) => a + x * P[i], 0);\n    const idx = shuffle([0, 1, 2, 3, 4, 5].filter(i => want[i]));\n    tgt.innerHTML = Math.random() < 0.5 ? idx.map(i => fmt(want[i] * P[i])).join(' + ') : idx.map(i => want[i] + ' ' + L.names[i]).join(', ');\n    d = [0, 0, 0, 0, 0, 0]; out.className = 'g4-out'; out.innerHTML = L.ask; draw();\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.up) { const i = +b.dataset.up; d[i] = (d[i] + 1) % 10; draw(); }\n    else if (b.dataset.dn) { const i = +b.dataset.dn; d[i] = (d[i] + 9) % 10; draw(); }\n    else if (b.dataset.k === 'check') {\n      const i = d.findIndex((x, k) => x !== want[k]);\n      if (i < 0) { out.className = 'g4-out good'; out.innerHTML = L.good(fmt(target)); }\n      else { out.className = 'g4-out bad'; out.innerHTML = L.bad(L.names[i], d[i], want[i]); }\n    } else if (b.dataset.k === 'new') fresh();\n  });\n  fresh();\n})(__rev({\"cols\":[\"HD\",\"TD\",\"D\",\"H\",\"T\",\"E\"],\"names\":[\"honderdduisende\",\"tienduisende\",\"duisende\",\"honderde\",\"tiene\",\"ene\"],\"up\":\"een meer\",\"dn\":\"een minder\",\"ask\":\"Bou hierdie getal in die tabel met ▲ en ▼ en tik dan op Toets.\",\"good\":{\"__fn\":\"n => 'Ja! Jy het <b>' + n + '</b> gebou. Elke syfer is op die regte plek.'\"},\"bad\":{\"__fn\":\"(p, have, need) => 'Kyk na die <b>' + p + '</b>: jy het ' + have + ', maar die getal het ' + need + ' nodig.'\"}}), document.getElementById('g5-s102')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Skryf groot getalle met 'n spasie tussen groepe van drie syfers, van regs af getel: 427&nbsp;315, nie 427315 nie.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Wat is die waarde van die syfer 6 in 263 418?",
     "options": [
      "600",
      "6 000",
      "60 000",
      "6"
     ],
     "answer": 2,
     "topic": "Plekwaarde"
    },
    {
     "type": "input",
     "text": "Skryf 504 236 in uitgebreide notasie.",
     "answer": "500 000 + 4 000 + 200 + 30 + 6",
     "topic": "Plekwaarde"
    },
    {
     "type": "input",
     "text": "Skryf as een getal: 300 000 + 70 000 + 900 + 4",
     "answer": "370 904",
     "topic": "Plekwaarde"
    },
    {
     "type": "mc",
     "text": "Op watter plek is die 8 in 182 507?",
     "options": [
      "honderdduisende",
      "tienduisende",
      "duisende",
      "honderde"
     ],
     "answer": 1,
     "topic": "Plekwaarde"
    },
    {
     "type": "input",
     "text": "Watter getal is 10 000 meer as 295 640?",
     "answer": "305 640",
     "topic": "Plekwaarde"
    },
    {
     "type": "input",
     "text": "Gebruik elkeen van die syfers 3, 9, 0, 5, 1 en 7 een keer. Skryf die grootste 6-syfergetal wat jy kan maak.",
     "answer": "975 310",
     "topic": "Plekwaarde"
    },
    {
     "type": "mc",
     "text": "Watter getal het 2 honderdduisende, 6 duisende en 4 tiene, en niks anders nie?",
     "options": [
      "260 040",
      "206 040",
      "206 400",
      "200 640"
     ],
     "answer": 1,
     "topic": "Plekwaarde"
    },
    {
     "type": "input",
     "text": "'n Dorp het 145 380 mense. Dan trek 10 000 mense in en 100 mense trek weg. Hoeveel mense woon nou in die dorp?",
     "answer": "155 280",
     "topic": "Plekwaarde"
    }
   ]
  },
  {
   "id": 103,
   "chapter": 1,
   "name": "Vergelyk en orden",
   "fullName": "Getalle vergelyk en orden",
   "lesson": {
    "heading": "Getalle vergelyk en orden",
    "sub": "Hoofstuk 1 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/giraffe.webp\" srcset=\"/assets/stickers/giraffe@2x.webp 2x\" alt=\"\"><p>Watter een is groter: 345&nbsp;210 of 354&nbsp;120? Sit die syfers onder mekaar en vergelyk hulle plek vir plek, van <strong>links</strong> af.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Getalle vergelyk</div><p>Vergelyk die syfers van die grootste plek af. Die eerste plek waar die syfers verskil, besluit watter getal groter is. Skryf <strong>&gt;</strong> (is groter as), <strong>&lt;</strong> (is kleiner as) of <strong>=</strong> (is gelyk aan).</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Uitgewerkte voorbeelde</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>345&nbsp;210 en 354&nbsp;120: die honderdduisende is albei 3. By die tienduisende is 4 &lt; 5, so <span class=\"math\">345&nbsp;210 &lt; 354&nbsp;120</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>'n Heelgetal met meer syfers is groter: <span class=\"math\">99&nbsp;999 &lt; 100&nbsp;000</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Halfpad tussen 1&nbsp;340 en 1&nbsp;350 is <strong>1&nbsp;345</strong>:<svg viewBox=\"0 0 400 100\" role=\"img\" aria-label=\"getallelyn 1 340 – 1 350\" style=\"width:100%;max-width:440px;display:block;margin:8px 0\"><line x1=\"20\" y1=\"40\" x2=\"380\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"40\" y1=\"26\" x2=\"40\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"72\" y1=\"33\" x2=\"72\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"104\" y1=\"33\" x2=\"104\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"136\" y1=\"33\" x2=\"136\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"168\" y1=\"33\" x2=\"168\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"200\" y1=\"26\" x2=\"200\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"232\" y1=\"33\" x2=\"232\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"264\" y1=\"33\" x2=\"264\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"296\" y1=\"33\" x2=\"296\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"328\" y1=\"33\" x2=\"328\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"360\" y1=\"26\" x2=\"360\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"40\" y=\"84\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"22\" font-weight=\"700\">1&nbsp;340</text><text x=\"200\" y=\"84\" text-anchor=\"middle\" fill=\"#9ed43c\" font-size=\"22\" font-weight=\"800\">1&nbsp;345</text><text x=\"360\" y=\"84\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"22\" font-weight=\"700\">1&nbsp;350</text><circle cx=\"200\" cy=\"40\" r=\"7\" fill=\"#9ed43c\"/></svg></span></div></div><div class=\"g4-sim\" id=\"g5-s103\"><h4>🎮 Sit Hulle in Volgorde</h4><p class=\"how\">Hierdie getalle lyk amper dieselfde! Vergelyk hulle plek vir plek, van links af.</p><div class=\"g4-row\" data-k=\"pool\"></div><p class=\"g4-big\" data-k=\"done\" style=\"font-size:22px;min-height:34px;margin:6px 0\"></p><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt, shuffle } = window.G4;\n  const pool = q(root, 'pool'), done = q(root, 'done'), out = q(root, 'out');\n  let nums = [], order = [], pos = 0, small = true;\n  function fresh() {\n    const base = String(rnd(100000, 999999)).split('');\n    const set = new Set([base.join('')]);\n    for (const [a, b] of shuffle([[1, 2], [2, 3], [3, 4], [4, 5], [1, 3], [2, 4]])) {\n      const c = base.slice(); [c[a], c[b]] = [c[b], c[a]];\n      set.add(c.join('')); if (set.size === 4) break;\n    }\n    while (set.size < 4) set.add(String(+base.join('') + rnd(1, 9) * 10));\n    nums = shuffle([...set].map(Number)); small = Math.random() < 0.6;\n    order = nums.slice().sort((x, y) => small ? x - y : y - x); pos = 0;\n    pool.innerHTML = nums.map(n => '<button class=\"g4-btn\" data-n=\"' + n + '\" style=\"font-size:22px\">' + fmt(n) + '</button>').join('');\n    done.innerHTML = ''; out.className = 'g4-out'; out.innerHTML = small ? L.askSmall : L.askBig;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.k === 'new') return fresh();\n    if (!b.dataset.n || b.disabled) return;\n    const n = +b.dataset.n, right = order[pos];\n    if (n === right) {\n      b.disabled = true; pos++;\n      done.innerHTML += (pos > 1 ? ' <span style=\"opacity:.85\">' + (small ? '&lt;' : '&gt;') + '</span> ' : '') + '<b>' + fmt(n) + '</b>';\n      if (pos === order.length) { out.className = 'g4-out good'; out.innerHTML = L.good; }\n      else { out.className = 'g4-out'; out.innerHTML = L.next; }\n    } else {\n      const a = String(n), c = String(right), i = [...a].findIndex((x, k) => x !== c[k]);\n      out.className = 'g4-out bad'; out.innerHTML = L.why(fmt(right), fmt(n), L.names[i], c[i], a[i], small);\n    }\n  });\n  fresh();\n})(__rev({\"names\":[\"honderdduisende\",\"tienduisende\",\"duisende\",\"honderde\",\"tiene\",\"ene\"],\"askSmall\":\"Tik die getalle van <b>kleinste</b> na <b>grootste</b>.\",\"askBig\":\"Tik die getalle van <b>grootste</b> na <b>kleinste</b>.\",\"next\":\"Goed. Watter een kom volgende?\",\"good\":\"Alles in volgorde. Mooi so!\",\"why\":{\"__fn\":\"(right, tapped, place, dr, dt, small) => 'Nog nie. Vergelyk ' + right + ' en ' + tapped + ': hulle verskil eerste op die <b>' + place + '</b>-plek, waar ' + dr + (small ? ' &lt; ' : ' &gt; ') + dt + '. Dus kom ' + right + ' eerste.'\"}}), document.getElementById('g5-s103')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Die oop kant van &lt; en &gt; wys altyd na die groter getal: 7&nbsp;889 &lt; 7&nbsp;898.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Kies die teken: 7 889 ☐ 7 898",
     "options": [
      "=",
      "<",
      ">"
     ],
     "answer": 1,
     "topic": "Vergelyk en orden"
    },
    {
     "type": "mc",
     "text": "Kies die teken: 41 090 ☐ 5 190",
     "options": [
      "<",
      ">",
      "="
     ],
     "answer": 1,
     "topic": "Vergelyk en orden"
    },
    {
     "type": "mc",
     "text": "Watter getal is die grootste?",
     "options": [
      "580 034",
      "508 430",
      "580 304",
      "508 340"
     ],
     "answer": 2,
     "topic": "Vergelyk en orden"
    },
    {
     "type": "mc",
     "text": "Watter lys gaan van kleinste na grootste?",
     "options": [
      "24 350; 23 540; 23 450",
      "23 450; 24 350; 23 540",
      "23 450; 23 540; 24 350",
      "23 540; 23 450; 24 350"
     ],
     "answer": 2,
     "topic": "Vergelyk en orden"
    },
    {
     "type": "input",
     "text": "Watter getal is halfpad tussen 2 780 en 2 790?",
     "answer": "2 785",
     "topic": "Vergelyk en orden"
    },
    {
     "type": "input",
     "text": "Watter getal is halfpad tussen 45 000 en 46 000?",
     "answer": "45 500",
     "topic": "Vergelyk en orden"
    },
    {
     "type": "input",
     "text": "Skryf die kleinste 6-syfergetal.",
     "answer": "100 000",
     "topic": "Vergelyk en orden"
    },
    {
     "type": "mc",
     "text": "Drie skole het blikkies ingesamel: Eikskool 12 450, Denneskool 12 405 en Olmskool 12 540. Watter skool het die meeste ingesamel?",
     "options": [
      "Eikskool",
      "Denneskool",
      "Olmskool"
     ],
     "answer": 2,
     "topic": "Vergelyk en orden"
    }
   ]
  },
  {
   "id": 104,
   "chapter": 1,
   "name": "Afronding",
   "fullName": "Afrond tot die naaste 5, 10, 100 en 1 000",
   "lesson": {
    "heading": "Afrond tot die naaste 5, 10, 100 en 1 000",
    "sub": "Hoofstuk 1 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/car.webp\" srcset=\"/assets/stickers/car@2x.webp 2x\" alt=\"\"><p>'n Koerant sê \"omtrent 2&nbsp;000 motors\" het na die skou gekom. Die regte getal was 1&nbsp;968. Afronding gee 'n maklike getal wat <strong>naby genoeg</strong> is.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Hoe om af te rond</div><p>Vind die twee veelvoude waartussen die getal lê. Kies die een wat <strong>nader</strong> is. As die getal presies halfpad is, rond <strong>op</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Uitgewerkte voorbeelde</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Rond 1&nbsp;968 af tot die naaste 1&nbsp;000: dit lê tussen 1&nbsp;000 en 2&nbsp;000 en is nader aan 2&nbsp;000 → <strong>2&nbsp;000</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Rond 4&nbsp;350 af tot die naaste 100: dit is presies halfpad tussen 4&nbsp;300 en 4&nbsp;400, so rond op → <strong>4&nbsp;400</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Rond 6&nbsp;284 af tot die naaste 10: dit lê tussen 6&nbsp;280 en 6&nbsp;290 en is nader aan 6&nbsp;280 → <strong>6&nbsp;280</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Rond 237 af tot die naaste 5: dit lê tussen 235 en 240 en is nader aan 235 → <strong>235</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Rond op verby 'n 9: 49 970 tot die naaste 100</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Die getal lê tussen 49&nbsp;900 en die volgende honderd. 'n Honderd meer as 49&nbsp;900 is 50&nbsp;000.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>49&nbsp;970 is nader aan 50&nbsp;000, so die antwoord is <strong>50&nbsp;000</strong>. Die duisende- en tienduisende-syfers verander ook!</span></div></div><div class=\"g4-sim\" id=\"g5-s104\"><h4>🎮 Rond Dit Af</h4><p class=\"how\">Die groen kolletjie wys die getal. Na watter kant van die lyn is dit nader?</p><div class=\"g4-row\" data-k=\"bases\"></div><div class=\"g4-stage\"><svg viewBox=\"0 36 400 144\" style=\"max-width:520px\" data-k=\"svg\" role=\"img\" aria-label=\"getallelyn\"></svg></div><div class=\"g4-row\" data-k=\"pick\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const svg = q(root, 'svg'), out = q(root, 'out'), pick = q(root, 'pick');\n  let base = 10, n = 0, lo = 0;\n  q(root, 'bases').innerHTML = [5, 10, 100, 1000].map(b => '<button class=\"g4-btn ghost\" data-b=\"' + b + '\">' + L.toB(fmt(b)) + '</button>').join('');\n  function fresh() {\n    root.querySelectorAll('[data-b]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.b === base));\n    const range = { 5: [101, 9999], 10: [1001, 99999], 100: [10001, 99999], 1000: [100001, 999999] }[base];\n    do { n = rnd(range[0], range[1]); } while (n % base === 0);\n    if (base > 5 && Math.random() < 0.25) n = Math.floor(n / base) * base + base / 2;\n    lo = Math.floor(n / base) * base;\n    const hi = lo + base, X = v => 55 + (v - lo) / base * 290, ticks = base === 5 ? 5 : 10;\n    let h = '<line x1=\"45\" y1=\"100\" x2=\"355\" y2=\"100\" stroke=\"rgba(226,232,240,.55)\" stroke-width=\"3\"/>';\n    for (let k = 0; k <= ticks; k++) { const x = 55 + k * 290 / ticks, big = k === 0 || k === ticks; h += '<line x1=\"' + x + '\" y1=\"' + (big ? 86 : 93) + '\" x2=\"' + x + '\" y2=\"' + (big ? 114 : 107) + '\" stroke=\"#e2e8f0\" stroke-width=\"' + (big ? 3 : 2) + '\"/>'; }\n    if (base > 5) h += '<line x1=\"200\" y1=\"80\" x2=\"200\" y2=\"120\" stroke=\"#fbbf24\" stroke-width=\"3\" stroke-dasharray=\"5 4\"/><text x=\"200\" y=\"170\" text-anchor=\"middle\" fill=\"#fbbf24\" font-size=\"19\">' + L.half + ' ' + fmt(lo + base / 2) + '</text>';\n    h += '<text x=\"55\" y=\"143\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"24\" font-weight=\"800\">' + fmt(lo) + '</text><text x=\"345\" y=\"143\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"24\" font-weight=\"800\">' + fmt(hi) + '</text>';\n    h += '<circle cx=\"' + X(n) + '\" cy=\"100\" r=\"10\" fill=\"#9ed43c\"/><text x=\"' + Math.min(320, Math.max(80, X(n))) + '\" y=\"68\" text-anchor=\"middle\" fill=\"#d9f99d\" font-size=\"28\" font-weight=\"900\">' + fmt(n) + '</text>';\n    svg.innerHTML = h;\n    pick.innerHTML = [lo, hi].map(v => '<button class=\"g4-btn\" data-r=\"' + v + '\">' + fmt(v) + '</button>').join('');\n    out.className = 'g4-out'; out.innerHTML = L.ask(fmt(n), fmt(base));\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.b) { base = +b.dataset.b; fresh(); }\n    else if (b.dataset.r) {\n      const r = n - lo >= base / 2 ? lo + base : lo, half = n - lo === base / 2;\n      const ok = +b.dataset.r === r;\n      out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = L.res(ok, fmt(n), fmt(base), fmt(r), half);\n    } else if (b.dataset.k === 'new') fresh();\n  });\n  fresh();\n})(__rev({\"toB\":{\"__fn\":\"b => 'naaste ' + b\"},\"half\":\"halfpad\",\"ask\":{\"__fn\":\"(n, b) => 'Rond <b>' + n + '</b> af tot die naaste ' + b + '. Tik die getal waarna dit afrond.'\"},\"res\":{\"__fn\":\"(ok, n, b, r, half) => (ok ? 'Reg! ' : 'Nie heeltemal nie. ') + n + ' rond af na <b>' + r + '</b>' + (half ? ': dit is presies halfpad, en halfpad rond altyd <b>op</b>.' : ': dit is nader aan ' + r + ' op die getallelyn.')\"}}), document.getElementById('g5-s104')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Kortpad vir 10, 100 en 1&nbsp;000: kyk na die syfer net regs van die plek waartoe jy afrond. 0 tot 4 rond af; 5 tot 9 rond op.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Rond 7 348 af tot die naaste 10.",
     "answer": "7 350",
     "topic": "Afronding"
    },
    {
     "type": "input",
     "text": "Rond 8 650 af tot die naaste 100.",
     "answer": "8 700",
     "topic": "Afronding"
    },
    {
     "type": "input",
     "text": "Rond 17 499 af tot die naaste 1 000.",
     "answer": "17 000",
     "topic": "Afronding"
    },
    {
     "type": "input",
     "text": "Rond 238 af tot die naaste 5.",
     "answer": "240",
     "topic": "Afronding"
    },
    {
     "type": "mc",
     "text": "Watter getal rond af na 3 500 as jy dit tot die naaste 100 afrond?",
     "options": [
      "3 451",
      "3 550",
      "3 405",
      "3 449"
     ],
     "answer": 0,
     "topic": "Afronding"
    },
    {
     "type": "input",
     "text": "Rond 99 960 af tot die naaste 100.",
     "answer": "100 000",
     "topic": "Afronding"
    },
    {
     "type": "mc",
     "text": "Rond 1 247 af tot die naaste 5.",
     "options": [
      "1 250",
      "1 200",
      "1 240",
      "1 245"
     ],
     "answer": 3,
     "topic": "Afronding"
    },
    {
     "type": "input",
     "text": "'n Winkel het in 'n maand 2 678 brode verkoop. Die bestuurder rond die getal af tot die naaste 100 vir haar verslag. Watter getal skryf sy?",
     "answer": "2 700",
     "topic": "Afronding"
    }
   ]
  },
  {
   "id": 105,
   "chapter": 1,
   "name": "Onewe en ewe",
   "fullName": "Onewe en ewe getalle",
   "lesson": {
    "heading": "Onewe en ewe getalle",
    "sub": "Hoofstuk 1 · Onderwerp 5",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/chocolate.webp\" srcset=\"/assets/stickers/chocolate@2x.webp 2x\" alt=\"\"><p>Kan jy 1&nbsp;000 lekkers tussen twee maats deel sonder dat een oorbly? Ja: 1&nbsp;000 is <strong>ewe</strong>. Met 999 lekkers bly een oor, so 999 is <strong>onewe</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Onewe of ewe?</div><p>'n <strong>Ewe</strong> getal kan in twee gelyke groepe gedeel word. Dit eindig op 0, 2, 4, 6 of 8. 'n <strong>Onewe</strong> getal het altyd 1 oor. Dit eindig op 1, 3, 5, 7 of 9. Net die <strong>ene-syfer</strong> tel.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Reëls wat jy kan vertrou</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>ewe + ewe = ewe: <span class=\"math\">456 + 222 = 678</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>onewe + onewe = ewe: <span class=\"math\">135 + 247 = 382</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>onewe + ewe = onewe: <span class=\"math\">351 + 120 = 471</span></span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>onewe × onewe = onewe: <span class=\"math\">15 × 7 = 105</span>. Ewe × enige getal = ewe: <span class=\"math\">24 × 7 = 168</span></span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Hoeveel onewe getalle is daar van 1 tot 20?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Maak pare: 1 en 2, 3 en 4, 5 en 6, … tot by 19 en 20.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Elke paar het een onewe en een ewe getal. Daar is <span class=\"math\">20 ÷ 2 = 10</span> pare, so daar is <strong>10 onewe getalle</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>As jy by 19 ophou, laat jy net 20 uit, en 20 is ewe. Daar is steeds 10 onewe getalle.</span></div></div><div class=\"g4-sim\" id=\"g5-s105\"><h4>🎮 Onewe of Ewe?</h4><p class=\"how\">Kyk net na die laaste syfers en gebruik die reëls. Kyk dan of jy reg was.</p><div class=\"g4-big\" data-k=\"expr\" style=\"min-height:44px\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-p=\"odd\">Onewe</button><button class=\"g4-btn\" data-p=\"even\">Ewe</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div><p data-k=\"score\" style=\"font-size:16px;opacity:.75;margin:8px 0 0\"></p></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const expr = q(root, 'expr'), out = q(root, 'out'), sc = q(root, 'score');\n  let a = 0, b = 0, op = '+', res = 0, answered = false, right = 0, tries = 0;\n  function fresh() {\n    op = ['+', '−', '×'][rnd(0, 2)];\n    if (op === '×') { a = rnd(12, 999); b = rnd(2, 9); } else { a = rnd(100, 999); b = rnd(100, 999); if (op === '−' && b > a) [a, b] = [b, a]; }\n    res = op === '+' ? a + b : op === '−' ? a - b : a * b; answered = false;\n    expr.innerHTML = fmt(a) + ' ' + op + ' ' + fmt(b);\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.p && !answered) {\n      answered = true; tries++;\n      const odd = res % 2 === 1, ok = (t.dataset.p === 'odd') === odd; if (ok) right++;\n      expr.innerHTML = fmt(a) + ' ' + op + ' ' + fmt(b) + ' = ' + fmt(res);\n      out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = L.res(ok, odd, a % 2 === 1, op, b % 2 === 1);\n      sc.textContent = L.score(right, tries);\n    } else if (t.dataset.k === 'new') fresh();\n  });\n  fresh();\n})(__rev({\"ask\":\"Onewe of ewe? Besluit <b>voordat</b> jy dit uitwerk.\",\"score\":{\"__fn\":\"(a, b) => 'Telling: ' + a + ' uit ' + b\"},\"res\":{\"__fn\":\"(ok, odd, ao, op, bo) => { const w = x => x ? 'onewe' : 'ewe'; return (ok ? 'Reg! ' : 'Nie hierdie keer nie. ') + 'Die antwoord is <b>' + w(odd) + '</b>. Reël: ' + w(ao) + ' ' + op + ' ' + w(bo) + ' = ' + w(odd) + '.'; }\"}}), document.getElementById('g5-s105')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Om 'n groot getal soos 738&nbsp;251 te toets, kyk net na die laaste syfer: 1 is onewe, so 738&nbsp;251 is onewe.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Is 4 738 onewe of ewe?",
     "options": [
      "onewe",
      "ewe"
     ],
     "answer": 1,
     "topic": "Onewe en ewe"
    },
    {
     "type": "mc",
     "text": "Watter getal is onewe?",
     "options": [
      "3 456",
      "7 890",
      "1 235",
      "9 998"
     ],
     "answer": 2,
     "topic": "Onewe en ewe"
    },
    {
     "type": "mc",
     "text": "Wat kry jy as jy twee onewe getalle bymekaartel?",
     "options": [
      "altyd 'n ewe getal",
      "soms onewe, soms ewe",
      "altyd 'n onewe getal"
     ],
     "answer": 0,
     "topic": "Onewe en ewe"
    },
    {
     "type": "mc",
     "text": "Sonder om dit uit te werk: is 357 + 468 onewe of ewe?",
     "options": [
      "onewe",
      "ewe"
     ],
     "answer": 0,
     "topic": "Onewe en ewe"
    },
    {
     "type": "mc",
     "text": "Sonder om dit uit te werk: is 125 × 7 onewe of ewe?",
     "options": [
      "onewe",
      "ewe"
     ],
     "answer": 0,
     "topic": "Onewe en ewe"
    },
    {
     "type": "input",
     "text": "Wat is die grootste ewe getal kleiner as 1 000?",
     "answer": "998",
     "topic": "Onewe en ewe"
    },
    {
     "type": "input",
     "text": "Hoeveel onewe getalle is daar van 1 tot 99?",
     "answer": "50",
     "topic": "Onewe en ewe"
    },
    {
     "type": "mc",
     "text": "Sipho het 'n ewe getal albasters. Hy wen nog 37. Is die getal albasters wat hy nou het onewe of ewe?",
     "options": [
      "jy kan nie sê nie",
      "onewe",
      "ewe"
     ],
     "answer": 1,
     "topic": "Onewe en ewe"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 1,
  "chapterName": "Heelgetalle",
  "topics": [
   {
    "name": "Aan- en terugtel",
    "questions": [
     {
      "num": "1",
      "text": "Tel vorentoe. Skryf die volgende drie getalle.",
      "parts": [
       {
        "label": "a)",
        "text": "In 25e: 3 875; 3 900; …",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "In 50e: 12 960; 13 010; …",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "In 1 000e: 98 205; 99 205; …",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Tel agtertoe. Skryf die volgende drie getalle.",
      "parts": [
       {
        "label": "a)",
        "text": "In 100e: 10 420; 10 320; …",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "In 10 000e: 245 300; 235 300; …",
        "marks": 2
       }
      ]
     },
     {
      "num": "3",
      "text": "Vul die ontbrekende getalle in.",
      "parts": [
       {
        "label": "a)",
        "text": "4 750; …; 5 250; …; 5 750",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "600 000; 590 000; …; …; 560 000",
        "marks": 2
       }
      ]
     },
     {
      "num": "4",
      "text": "'n Boer pak 250 lemoene in elke krat. Tel in 250e om uit te vind hoeveel lemoene daar in 7 kratte is.",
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
    "name": "Plekwaarde",
    "questions": [
     {
      "num": "5",
      "text": "Skryf die waarde van die onderstreepte syfer.",
      "parts": [
       {
        "label": "a)",
        "text": "<u>7</u>45 120",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "3<u>8</u>2 004",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "60<u>9</u> 315",
        "marks": 1
       }
      ]
     },
     {
      "num": "6",
      "text": "Skryf in uitgebreide notasie.",
      "parts": [
       {
        "label": "a)",
        "text": "436 205",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "780 090",
        "marks": 2
       }
      ]
     },
     {
      "num": "7",
      "text": "Skryf as een getal.",
      "parts": [
       {
        "label": "a)",
        "text": "500 000 + 20 000 + 3 000 + 40 + 1",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "900 000 + 6 000 + 7",
        "marks": 1
       }
      ]
     },
     {
      "num": "8",
      "text": "Gebruik elkeen van die syfers 4, 0, 8, 2, 6 en 5 een keer.",
      "parts": [
       {
        "label": "a)",
        "text": "Maak die grootste moontlike getal.",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Maak die kleinste moontlike 6-syfergetal. (Dit mag nie met 0 begin nie.)",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Vergelyk en orden",
    "questions": [
     {
      "num": "9",
      "text": "Vul &lt;, &gt; of = in.",
      "parts": [
       {
        "label": "a)",
        "text": "45 302 ☐ 45 320",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "199 999 ☐ 200 000",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "600 600 ☐ 600 060",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "80 000 + 7 ☐ 80 007",
        "marks": 1
       }
      ]
     },
     {
      "num": "10",
      "text": "Rangskik van kleinste na grootste: 34 125; 31 425; 34 215; 32 145",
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
      "text": "Rangskik van grootste na kleinste: 708 900; 780 090; 709 800; 780 900",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     },
     {
      "num": "12",
      "text": "Watter getal is halfpad tussen …",
      "parts": [
       {
        "label": "a)",
        "text": "2 460 en 2 470?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "13 000 en 14 000?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "250 000 en 260 000?",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Afronding",
    "questions": [
     {
      "num": "13",
      "text": "Rond af tot die naaste 10.",
      "parts": [
       {
        "label": "a)",
        "text": "347",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "5 625",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "12 098",
        "marks": 1
       }
      ]
     },
     {
      "num": "14",
      "text": "Rond af tot die naaste 100.",
      "parts": [
       {
        "label": "a)",
        "text": "2 849",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "46 950",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "9 971",
        "marks": 1
       }
      ]
     },
     {
      "num": "15",
      "text": "Rond af tot die naaste 1 000.",
      "parts": [
       {
        "label": "a)",
        "text": "4 499",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "23 500",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "159 815",
        "marks": 1
       }
      ]
     },
     {
      "num": "16",
      "text": "Rond af tot die naaste 5.",
      "parts": [
       {
        "label": "a)",
        "text": "82",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "139",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "1 006",
        "marks": 1
       }
      ]
     },
     {
      "num": "17",
      "text": "Skat: rond elke getal af tot die naaste 100 en tel dan op. 1 285 + 3 912",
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
    "name": "Onewe en ewe",
    "questions": [
     {
      "num": "18",
      "text": "Skryf net die ewe getalle neer: 345; 1 002; 789; 5 556; 10 001; 998",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     },
     {
      "num": "19",
      "text": "Skryf die volgende drie onewe getalle ná …",
      "parts": [
       {
        "label": "a)",
        "text": "997",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "4 995",
        "marks": 2
       }
      ]
     },
     {
      "num": "20",
      "text": "Skryf die volgende drie ewe getalle ná …",
      "parts": [
       {
        "label": "a)",
        "text": "1 996",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "29 998",
        "marks": 2
       }
      ]
     },
     {
      "num": "21",
      "text": "Sê of die antwoord onewe of ewe is voordat jy bereken. Bereken dan om te toets.",
      "parts": [
       {
        "label": "a)",
        "text": "245 + 362",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "138 + 516",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "77 × 9",
        "marks": 2
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 1,
  "chapterName": "Hoofstuk 1 — Heelgetalle",
  "topics": [
   {
    "name": "Aan- en terugtel",
    "answers": [
     {
      "num": "Q1a",
      "ans": "3 925; 3 950; 3 975",
      "note": "+25 elke keer"
     },
     {
      "num": "Q1b",
      "ans": "13 060; 13 110; 13 160",
      "note": "+50 elke keer"
     },
     {
      "num": "Q1c",
      "ans": "100 205; 101 205; 102 205",
      "note": "+1 000; 99 205 + 1 000 = 100 205"
     },
     {
      "num": "Q2a",
      "ans": "10 220; 10 120; 10 020",
      "note": "−100 elke keer"
     },
     {
      "num": "Q2b",
      "ans": "225 300; 215 300; 205 300",
      "note": "−10 000 elke keer"
     },
     {
      "num": "Q3a",
      "ans": "5 000; 5 500",
      "note": "die interval is 250"
     },
     {
      "num": "Q3b",
      "ans": "580 000; 570 000",
      "note": "die interval is 10 000 (agtertoe)"
     },
     {
      "num": "Q4",
      "ans": "1 750",
      "note": "lemoene: 250; 500; 750; 1 000; 1 250; 1 500; 1 750"
     }
    ]
   },
   {
    "name": "Plekwaarde",
    "answers": [
     {
      "num": "Q5a",
      "ans": "700 000",
      "note": "honderdduisende-plek"
     },
     {
      "num": "Q5b",
      "ans": "80 000",
      "note": "tienduisende-plek"
     },
     {
      "num": "Q5c",
      "ans": "9 000",
      "note": "duisende-plek"
     },
     {
      "num": "Q6a",
      "ans": "400 000 + 30 000 + 6 000 + 200 + 5",
      "note": "geen tiene"
     },
     {
      "num": "Q6b",
      "ans": "700 000 + 80 000 + 90",
      "note": "geen duisende, honderde of ene"
     },
     {
      "num": "Q7a",
      "ans": "523 041",
      "note": "geen honderde: skryf 0"
     },
     {
      "num": "Q7b",
      "ans": "906 007",
      "note": "nulle op die TD-, H- en T-plekke"
     },
     {
      "num": "Q8a",
      "ans": "865 420",
      "note": "syfers van grootste na kleinste"
     },
     {
      "num": "Q8b",
      "ans": "204 568",
      "note": "kleinste syfer wat nie 0 is nie eerste, dan 0, dan die res van klein na groot"
     }
    ]
   },
   {
    "name": "Vergelyk en orden",
    "answers": [
     {
      "num": "Q9a",
      "ans": "<",
      "note": "tiene: 0 < 2"
     },
     {
      "num": "Q9b",
      "ans": "<",
      "note": "albei 6 syfers; 1 < 2 by die HD"
     },
     {
      "num": "Q9c",
      "ans": ">",
      "note": "honderde: 6 > 0"
     },
     {
      "num": "Q9d",
      "ans": "=",
      "note": "80 000 + 7 = 80 007"
     },
     {
      "num": "Q10",
      "ans": "31 425; 32 145; 34 125; 34 215",
      "note": "vergelyk duisende, dan honderde"
     },
     {
      "num": "Q11",
      "ans": "780 900; 780 090; 709 800; 708 900",
      "note": "vergelyk TD, dan honderde"
     },
     {
      "num": "Q12a",
      "ans": "2 465",
      "note": "die helfte van 10 is 5"
     },
     {
      "num": "Q12b",
      "ans": "13 500",
      "note": "die helfte van 1 000 is 500"
     },
     {
      "num": "Q12c",
      "ans": "255 000",
      "note": "die helfte van 10 000 is 5 000"
     }
    ]
   },
   {
    "name": "Afronding",
    "answers": [
     {
      "num": "Q13a",
      "ans": "350",
      "note": "7 → op"
     },
     {
      "num": "Q13b",
      "ans": "5 630",
      "note": "halfpad → op"
     },
     {
      "num": "Q13c",
      "ans": "12 100",
      "note": "8 → op"
     },
     {
      "num": "Q14a",
      "ans": "2 800",
      "note": "4 → af"
     },
     {
      "num": "Q14b",
      "ans": "47 000",
      "note": "halfpad → op"
     },
     {
      "num": "Q14c",
      "ans": "10 000",
      "note": "7 → op"
     },
     {
      "num": "Q15a",
      "ans": "4 000",
      "note": "4 → af"
     },
     {
      "num": "Q15b",
      "ans": "24 000",
      "note": "halfpad → op"
     },
     {
      "num": "Q15c",
      "ans": "160 000",
      "note": "8 → op"
     },
     {
      "num": "Q16a",
      "ans": "80",
      "note": "nader aan 80 as aan 85"
     },
     {
      "num": "Q16b",
      "ans": "140",
      "note": "nader aan 140 as aan 135"
     },
     {
      "num": "Q16c",
      "ans": "1 005",
      "note": "nader aan 1 005 as aan 1 010"
     },
     {
      "num": "Q17",
      "ans": "5 200",
      "note": "1 300 + 3 900 = 5 200 (presiese antwoord 5 197)"
     }
    ]
   },
   {
    "name": "Onewe en ewe",
    "answers": [
     {
      "num": "Q18",
      "ans": "1 002; 5 556; 998",
      "note": "hulle eindig op 2, 6 en 8"
     },
     {
      "num": "Q19a",
      "ans": "999; 1 001; 1 003",
      "note": "+2 elke keer"
     },
     {
      "num": "Q19b",
      "ans": "4 997; 4 999; 5 001",
      "note": "+2 elke keer"
     },
     {
      "num": "Q20a",
      "ans": "1 998; 2 000; 2 002",
      "note": "+2 elke keer"
     },
     {
      "num": "Q20b",
      "ans": "30 000; 30 002; 30 004",
      "note": "+2 elke keer"
     },
     {
      "num": "Q21a",
      "ans": "607",
      "note": "onewe: onewe + ewe = onewe"
     },
     {
      "num": "Q21b",
      "ans": "654",
      "note": "ewe: ewe + ewe = ewe"
     },
     {
      "num": "Q21c",
      "ans": "693",
      "note": "onewe: onewe × onewe = onewe"
     }
    ]
   }
  ]
 }
});
