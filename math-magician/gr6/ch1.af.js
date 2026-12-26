// Math Magician — Grade 6, Chapter 1 (Heelgetalle) — Afrikaans
// Generated from one bilingual source (scripts/math-gr6/gen_ch1.js); edit both languages there.
MathMagician.registerChapter(1, {
 "topics": [
  {
   "id": 101,
   "chapter": 1,
   "name": "Plekwaarde tot 9 syfers",
   "fullName": "Plekwaarde van getalle tot 9 syfers",
   "lesson": {
    "heading": "Plekwaarde van getalle tot 9 syfers",
    "sub": "Hoofstuk 1 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/earth.webp\" srcset=\"/assets/stickers/earth@2x.webp 2x\" alt=\"\"><p>Meer as <strong>60&nbsp;000&nbsp;000</strong> mense woon in Suid-Afrika. In Graad 6 lees, skryf en bou ons getalle met tot <strong>nege syfers</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Drie groepe van drie</div><p>Ons lees 'n groot getal in groepe van drie syfers: <strong>miljoene</strong>, <strong>duisende</strong> en <strong>ene</strong>. Die getal 345 627 108 is 345 miljoen, 627 duisend en 108. 'n Duisend duisende maak een miljoen.<table class=\"g4-chart\" style=\"border-spacing:2px\"><tr><th style=\"font-size:12px;padding:2px 1px\">HM</th><th style=\"font-size:12px;padding:2px 1px\">TM</th><th style=\"font-size:12px;padding:2px 1px\">M</th><th style=\"font-size:12px;padding:2px 1px\">HD</th><th style=\"font-size:12px;padding:2px 1px\">TD</th><th style=\"font-size:12px;padding:2px 1px\">D</th><th style=\"font-size:12px;padding:2px 1px\">H</th><th style=\"font-size:12px;padding:2px 1px\">T</th><th style=\"font-size:12px;padding:2px 1px\">E</th></tr><tr><td style=\"min-width:0;padding:4px 5px;font-size:20px\">3</td><td style=\"min-width:0;padding:4px 5px;font-size:20px\">4</td><td style=\"min-width:0;padding:4px 5px;font-size:20px\">5</td><td style=\"min-width:0;padding:4px 5px;font-size:20px\">6</td><td style=\"min-width:0;padding:4px 5px;font-size:20px\">2</td><td style=\"min-width:0;padding:4px 5px;font-size:20px\">7</td><td style=\"min-width:0;padding:4px 5px;font-size:20px\">1</td><td style=\"min-width:0;padding:4px 5px;font-size:20px\">0</td><td style=\"min-width:0;padding:4px 5px;font-size:20px\">8</td></tr></table></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Uitgewerkte voorbeelde</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Die 4 in 345 627 108 is op die tienmiljoene-plek. Sy waarde is <strong>40 000 000</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Uitgebreide notasie: <span class=\"math\">20 700 045 = 20 000 000 + 700 000 + 40 + 5</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Skryf 8 miljoen, 16 duisend en 3. Die duisende-groep het drie syfers nodig (016) en die ene-groep ook (003): <strong>8 016 003</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Hoeveel keer groter is een 8 as die ander 8 in 8 008 000?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Die eerste 8 is 8 000 000 werd. Die tweede 8 is 8 000 werd.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Deel die groot waarde deur die klein waarde: <span class=\"math\">8 000 000 ÷ 8 000 = 1 000</span>. Die eerste 8 is <strong>1 000 keer</strong> soveel werd.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Jy kan ook plekke tel. Elke plek na links is 10 keer groter. Hier is dit 3 plekke: <span class=\"math\">10 × 10 × 10 = 1 000</span>.</span></div></div><div class=\"g4-sim\" id=\"g6-s101\"><h4>🎮 Negesyfer-bouer</h4><p class=\"how\">Lees die getal in woorde. Bou dit met ▲ en ▼. Onthou die nulle.</p><div class=\"g4-big\" data-k=\"target\" style=\"font-size:21px\"></div><div data-k=\"grid\"></div><p data-k=\"live\" style=\"font-size:22px;text-align:center;margin:6px 0\"></p><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const grid = q(root, 'grid'), out = q(root, 'out'), tgt = q(root, 'target'), live = q(root, 'live');\n  let d = Array(9).fill(0), target = 0;\n  const val = () => d.reduce((a, x) => a * 10 + x, 0);\n  grid.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:5px;max-width:460px;margin:10px auto';\n  function draw() {\n    grid.innerHTML = [0, 1, 2].map(g => '<div style=\"border:1.5px solid rgba(226,232,240,.35);border-radius:10px;padding:5px 2px;text-align:center\"><div style=\"font-size:13px;font-weight:800;margin-bottom:4px\">' + L.groups[g] + '</div><div style=\"display:flex;justify-content:center\">' +\n      [0, 1, 2].map(k => { const i = g * 3 + k; const bt = (dir, s, lab) => '<button class=\"g4-btn ghost\" data-' + dir + '=\"' + i + '\" aria-label=\"' + lab + ' ' + L.names[i] + '\" style=\"padding:0;width:100%;height:30px;min-height:0;min-width:0;font-size:12px\">' + s + '</button>';\n        return '<div style=\"flex:1;min-width:0;padding:0 1px\">' + bt('up', '▲', L.up) + '<div style=\"font-size:28px;font-weight:900;padding:4px 0\">' + d[i] + '</div>' + bt('dn', '▼', L.dn) + '</div>'; }).join('') + '</div></div>').join('');\n    live.innerHTML = '<b>' + fmt(val()) + '</b>';\n  }\n  function fresh() {\n    const g = [rnd(1, 999), rnd(0, 3) ? rnd(1, 99) : 0, rnd(0, 3) ? rnd(1, 999) : rnd(1, 9)];\n    if (Math.random() < 0.3) g[1] = rnd(100, 999);\n    target = g[0] * 1000000 + g[1] * 1000 + g[2];\n    tgt.textContent = L.say(g[0], g[1], g[2]);\n    d = Array(9).fill(0); out.className = 'g4-out'; out.innerHTML = L.ask; draw();\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    const focus = b.dataset.up ? '[data-up=\"' + b.dataset.up + '\"]' : b.dataset.dn ? '[data-dn=\"' + b.dataset.dn + '\"]' : '';\n    if (b.dataset.up) { const i = +b.dataset.up; d[i] = (d[i] + 1) % 10; draw(); }\n    else if (b.dataset.dn) { const i = +b.dataset.dn; d[i] = (d[i] + 9) % 10; draw(); }\n    else if (b.dataset.k === 'check') {\n      const want = String(target).padStart(9, '0').split('').map(Number), i = d.findIndex((x, k) => x !== want[k]);\n      out.className = 'g4-out ' + (i < 0 ? 'good' : 'bad'); out.innerHTML = i < 0 ? L.good(fmt(target)) : L.bad(L.names[i], d[i], want[i]);\n    } else if (b.dataset.k === 'new') fresh();\n    if (focus) grid.querySelector(focus).focus({ preventScroll: true });\n  });\n  fresh();\n})(__rev({\"names\":[\"honderdmiljoene\",\"tienmiljoene\",\"miljoene\",\"honderdduisende\",\"tienduisende\",\"duisende\",\"honderde\",\"tiene\",\"ene\"],\"groups\":[\"Miljoene\",\"Duisende\",\"Ene\"],\"up\":\"een meer\",\"dn\":\"een minder\",\"ask\":\"Bou hierdie getal en tik dan op Toets.\",\"say\":{\"__fn\":\"(m, t, u) => m + ' miljoen' + (t ? ', ' + t + ' duisend' : '') + ' en ' + u\"},\"good\":{\"__fn\":\"n => 'Ja! Jy het <b>' + n + '</b> gebou. Elke syfer is op die regte plek.'\"},\"bad\":{\"__fn\":\"(p, have, need) => 'Kyk na die <b>' + p + '</b>: jy het ' + have + ', maar die getal het ' + need + ' nodig. Elke groep het drie syfers, so vul leë plekke met 0.'\"}}), document.getElementById('g6-s101')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Begin regs en laat 'n spasie ná elke drie syfers: 45006080 is makliker om te lees as 45 006 080.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Wat is die waarde van die syfer 7 in 372 604 915?",
     "options": [
      "70 000 000",
      "700 000",
      "700 000 000",
      "7 000 000"
     ],
     "answer": 0,
     "topic": "Plekwaarde tot 9 syfers"
    },
    {
     "type": "input",
     "text": "Skryf as 'n getal: 36 miljoen, 9 duisend en 50.",
     "answer": "36 009 050",
     "topic": "Plekwaarde tot 9 syfers"
    },
    {
     "type": "input",
     "text": "Skryf 8 040 305 in uitgebreide notasie.",
     "answer": "8 000 000 + 40 000 + 300 + 5",
     "topic": "Plekwaarde tot 9 syfers"
    },
    {
     "type": "input",
     "text": "Skryf as een getal: 200 000 000 + 30 000 000 + 500 000 + 9 000 + 70",
     "answer": "230 509 070",
     "topic": "Plekwaarde tot 9 syfers"
    },
    {
     "type": "mc",
     "text": "Watter syfer is op die honderdduisende-plek van 618 294 057?",
     "options": [
      "4",
      "6",
      "9",
      "2"
     ],
     "answer": 3,
     "topic": "Plekwaarde tot 9 syfers"
    },
    {
     "type": "input",
     "text": "Watter getal is 1 000 000 meer as 39 750 200?",
     "answer": "40 750 200",
     "topic": "Plekwaarde tot 9 syfers"
    },
    {
     "type": "mc",
     "text": "In 4 540 000 is daar twee 4's. Hoeveel keer groter is die waarde van die eerste 4 as die waarde van die tweede 4?",
     "options": [
      "10 000",
      "10",
      "100",
      "1 000"
     ],
     "answer": 2,
     "topic": "Plekwaarde tot 9 syfers"
    },
    {
     "type": "input",
     "text": "'n Stad het 4 860 500 mense. In een jaar trek 300 000 mense in en 50 000 mense trek weg. Hoeveel mense woon nou daar?",
     "answer": "5 110 500",
     "topic": "Plekwaarde tot 9 syfers"
    }
   ]
  },
  {
   "id": 102,
   "chapter": 1,
   "name": "Vergelyk en orden",
   "fullName": "Groot getalle vergelyk en orden",
   "lesson": {
    "heading": "Groot getalle vergelyk en orden",
    "sub": "Hoofstuk 1 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/sa-flag.webp\" srcset=\"/assets/stickers/sa-flag@2x.webp 2x\" alt=\"\"><p>Watter provinsie het meer mense? Watter planeet is verder weg? Om te antwoord, vergelyk ons groot getalle <strong>syfer vir syfer, van links af</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Hoe om te vergelyk</div><p>Tel eers die syfers: die getal met meer syfers is groter. As hulle ewe veel syfers het, begin links en vind die <strong>eerste plek waar die syfers verskil</strong>. Daardie plek besluit.<br>&lt; beteken “is kleiner as” en &gt; beteken “is groter as”.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Uitgewerkte voorbeelde</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">9 876 543 &lt; 12 000 000</span> want 7 syfers is minder as 8 syfers.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">247 889 &lt; 247 898</span>. Die eerste verskil is by die tiene: 8 tiene is minder as 9 tiene.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Halfpad tussen 471 340 en 471 350 is <strong>471 345</strong>. Die gaping is 10, so halfpad is 5 meer as 471 340.</span></div></div><div class=\"g4-sim\" id=\"g6-s102\"><h4>🎮 Syferjaag</h4><p class=\"how\">Jy en die robot kry dieselfde sewe syfers, een op 'n slag. Sit elke syfer op 'n leë plek. Maak die groter getal!</p><div class=\"g4-row\" style=\"align-items:center\"><span>Volgende syfer:</span><span class=\"g4-big\" data-k=\"card\" style=\"font-size:34px;min-height:44px\"></span></div><div style=\"font-weight:800\">Jy</div><div data-k=\"me\" style=\"display:flex;gap:3px;max-width:420px;margin:4px 0 10px\"></div><div style=\"font-weight:800\">Robot</div><div data-k=\"bot\" style=\"display:flex;gap:3px;max-width:420px;margin:4px 0 10px\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const me = q(root, 'me'), bot = q(root, 'bot'), card = q(root, 'card'), out = q(root, 'out');\n  let digits = [], turn = 0, mine = [], his = [];\n  const cell = (v, i, tap) => '<button class=\"g4-btn ghost\" ' + (tap ? 'data-i=\"' + i + '\"' : 'disabled') + ' aria-label=\"' + L.names[i] + (v === null ? '' : ': ' + v) + '\" style=\"flex:1;min-width:0;padding:0;height:46px;font-size:24px;font-weight:900;opacity:1' + (i === 1 || i === 4 ? ';margin-left:9px' : '') + '\">' + (v === null ? '·' : v) + '</button>';\n  function draw(end) {\n    me.innerHTML = mine.map((v, i) => cell(v, i, v === null && !end)).join('');\n    bot.innerHTML = his.map((v, i) => cell(end ? v : v === null ? null : '?', i, false)).join('');\n    card.textContent = end ? '' : digits[turn];\n  }\n  function fresh() {\n    digits = Array.from({ length: 7 }, () => rnd(0, 9)); if (digits.every(x => !x)) digits[0] = 5;\n    turn = 0; mine = Array(7).fill(null); his = Array(7).fill(null);\n    draw(false); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function robot(v) {\n    const want = Math.round((9 - v) / 9 * 6); let best = -1;\n    his.forEach((x, i) => { if (x === null && (best < 0 || Math.abs(i - want) < Math.abs(best - want))) best = i; });\n    his[best] = v;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.i === undefined || turn > 6) return;\n    mine[+b.dataset.i] = digits[turn]; robot(digits[turn]); turn++;\n    if (turn < 7) { draw(false); return; }\n    draw(true);\n    const A = +mine.join(''), B = +his.join(''), best = +digits.slice().sort((x, y) => y - x).join('');\n    const i = mine.findIndex((v, k) => v !== his[k]);\n    out.className = 'g4-out ' + (A >= B ? 'good' : 'bad');\n    out.innerHTML = fmt(A) + ' ' + (A > B ? '&gt;' : A < B ? '&lt;' : '=') + ' ' + fmt(B) + '. ' + (i < 0 ? L.tie : L.res(A > B, L.names[i], mine[i], his[i])) + ' ' + (A === best ? L.perfect : L.best(fmt(best)));\n  });\n  fresh();\n})(__rev({\"names\":[\"miljoene\",\"honderdduisende\",\"tienduisende\",\"duisende\",\"honderde\",\"tiene\",\"ene\"],\"ask\":\"Tik op 'n leë plek vir die syfer. Jy kan dit nie later skuif nie, so dink eers.\",\"tie\":\"Dit is gelykop: julle het dieselfde getal gemaak.\",\"res\":{\"__fn\":\"(win, p, a, b) => (win ? 'Jy wen!' : 'Die robot wen.') + ' Die eerste verskil is by die <b>' + p + '</b>: ' + a + ' teen ' + b + '.'\"},\"perfect\":\"Jy het die grootste moontlike getal gemaak!\",\"best\":{\"__fn\":\"n => 'Die grootste moontlike getal was <b>' + n + '</b>.'\"}}), document.getElementById('g6-s102')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Skryf die getalle onder mekaar met die ene in lyn. Dan sien jy maklik die eerste plek waar hulle verskil.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Watter teken maak dit waar? 395 431 □ 395 413",
     "options": [
      "&gt;",
      "=",
      "&lt;"
     ],
     "answer": 0,
     "topic": "Vergelyk en orden"
    },
    {
     "type": "mc",
     "text": "Watter getal is die grootste?",
     "options": [
      "9 899 999",
      "10 020 000",
      "9 998 999",
      "9 989 999"
     ],
     "answer": 1,
     "topic": "Vergelyk en orden"
    },
    {
     "type": "mc",
     "text": "Watter lys is van kleinste na grootste gerangskik?",
     "options": [
      "6 085 000; 6 508 000; 6 850 000",
      "6 508 000; 6 085 000; 6 850 000",
      "6 850 000; 6 508 000; 6 085 000",
      "6 085 000; 6 850 000; 6 508 000"
     ],
     "answer": 0,
     "topic": "Vergelyk en orden"
    },
    {
     "type": "input",
     "text": "Watter getal is halfpad tussen 2 600 000 en 2 700 000?",
     "answer": "2 650 000",
     "topic": "Vergelyk en orden"
    },
    {
     "type": "input",
     "text": "Wat is die grootste heelgetal kleiner as 7 000 000?",
     "answer": "6 999 999",
     "topic": "Vergelyk en orden"
    },
    {
     "type": "input",
     "text": "Wat is die kleinste syfer wat dit waar maak? 48 □17 306 &gt; 48 517 306",
     "answer": "6",
     "topic": "Vergelyk en orden"
    },
    {
     "type": "input",
     "text": "'n Getallelyn gaan van 500 000 tot 600 000 in 10 gelyke spronge. Watter getal is aan die einde van die 7de sprong?",
     "answer": "570 000",
     "topic": "Vergelyk en orden"
    },
    {
     "type": "mc",
     "text": "Vier dorpe het hierdie getalle mense: Kloof 1 204 300; Rivier 1 240 030; Duine 1 042 900; Berg 1 240 300. Watter dorp het die tweede meeste mense?",
     "options": [
      "Duine",
      "Berg",
      "Kloof",
      "Rivier"
     ],
     "answer": 3,
     "topic": "Vergelyk en orden"
    }
   ]
  },
  {
   "id": 103,
   "chapter": 1,
   "name": "Afronding",
   "fullName": "Afronding tot die naaste 5, 10, 100 en 1 000",
   "lesson": {
    "heading": "Afronding tot die naaste 5, 10, 100 en 1 000",
    "sub": "Hoofstuk 1 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/robot.webp\" srcset=\"/assets/stickers/robot@2x.webp 2x\" alt=\"\"><p>'n Koerant skryf “omtrent 48&nbsp;000 ondersteuners” as 47&nbsp;862 mense by die wedstryd was. 'n <strong>Afgeronde</strong> getal is maklik om te lees en mee te werk.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die reël</div><p>Vind die twee ronde getalle aan weerskante van jou getal. Kies die <strong>naaste</strong> een. 'n Getal wat presies halfpad is, gaan <strong>op</strong>.<br>'n Vinnige manier vir 10, 100 en 1 000: kyk na die syfer regs van die plek waarheen jy afrond. Is dit 0, 1, 2, 3 of 4, rond af na onder. Is dit 5, 6, 7, 8 of 9, rond op.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Uitgewerkte voorbeelde: 3 268 547</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Tot die naaste 10: die ene-syfer is 7, so rond op: <strong>3 268 550</strong></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Tot die naaste 100: die tiene-syfer is 4, so rond af na onder: <strong>3 268 500</strong></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Tot die naaste 1 000: die honderde-syfer is 5, so rond op: <strong>3 269 000</strong></span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Tot die naaste 5: 547 lê tussen 545 en 550. Dit is 2 van 545 en 3 van 550: <strong>3 268 545</strong></span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Watter getalle word 40 000 as jy afrond (naaste 1 000)?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Gaan 'n halwe duisend af: 40 000 − 500 = 39 500. Halfpad gaan op, so 39 500 word 40 000. Dit is die <strong>kleinste</strong> een.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Gaan 'n halwe duisend op: 40 000 + 500 = 40 500. Halfpad gaan op, so 40 500 word 41 000. Dit is te ver.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>So die <strong>grootste</strong> heelgetal is een minder: 40 499.</span></div></div><div class=\"g4-sim\" id=\"g6-s103\"><h4>🎮 Ronde-getal-vanger</h4><p class=\"how\">Tik op <b>elke</b> getal wat tot die teiken afrond. Pasop vir getalle wat presies halfpad is.</p><div class=\"g4-row\" data-k=\"bases\"></div><p data-k=\"goal\" style=\"font-size:19px;margin:8px 0\"></p><div class=\"g4-row\" data-k=\"pool\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt, shuffle } = window.G4;\n  const pool = q(root, 'pool'), goal = q(root, 'goal'), out = q(root, 'out');\n  let base = 100, T = 0, cards = [], pick = new Set();\n  q(root, 'bases').innerHTML = [5, 10, 100, 1000].map(b => '<button class=\"g4-btn ghost\" data-b=\"' + b + '\">' + L.toB(fmt(b)) + '</button>').join('');\n  const rd = v => Math.floor(v / base + 0.5) * base;\n  function draw() { pool.innerHTML = cards.map((n, i) => '<button class=\"g4-btn ghost\" data-i=\"' + i + '\" aria-pressed=\"' + pick.has(i) + '\" style=\"font-size:19px;min-width:134px\">' + fmt(n) + '</button>').join(''); }\n  function fresh() {\n    root.querySelectorAll('[data-b]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.b === base));\n    T = rnd(1200, 98000) * 1000 + rnd(0, 999) * (base === 1000 ? 1000 : 1); T = rd(T);\n    const lo = base === 5 ? -2 : -base / 2, hi = base === 5 ? 2 : base / 2 - 1, set = new Set();\n    if (base > 5) { set.add(T + lo); set.add(T + hi + 1); }\n    let guard = 0;\n    while (set.size < 4 && guard++ < 99) set.add(T + rnd(lo, hi));\n    while (set.size < 6 && guard++ < 999) set.add(T + (Math.random() < 0.5 ? lo - rnd(1, Math.max(3, base * 0.4)) : hi + rnd(2, Math.max(4, base * 0.4))));\n    cards = shuffle([...set]); pick = new Set(); draw();\n    goal.innerHTML = L.goal(fmt(T), fmt(base)); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.b) { base = +b.dataset.b; return fresh(); }\n    if (b.dataset.i !== undefined) { const i = +b.dataset.i; pick.has(i) ? pick.delete(i) : pick.add(i); draw(); pool.querySelector('[data-i=\"' + i + '\"]').focus({ preventScroll: true }); return; }\n    if (b.dataset.k === 'new') return fresh();\n    const i = cards.findIndex((n, k) => (rd(n) === T) !== pick.has(k));\n    if (i < 0) { out.className = 'g4-out good'; out.innerHTML = base === 5 ? L.good5(fmt(T - 2), fmt(T + 2)) : L.good(fmt(T - base / 2), fmt(T + base / 2 - 1)); return; }\n    const n = cards[i], low = Math.floor(n / base) * base;\n    out.className = 'g4-out bad'; out.innerHTML = L.bad(fmt(n), fmt(low), fmt(low + base), fmt(rd(n)), (n - low) * 2 === base);\n  });\n  fresh();\n})(__rev({\"toB\":{\"__fn\":\"b => 'tot ' + b\"},\"goal\":{\"__fn\":\"(t, b) => 'Watter getalle rond af tot <b class=\\\"g4-big\\\" style=\\\"font-size:26px\\\">' + t + '</b> (naaste ' + b + ')?'\"},\"ask\":\"Tik op al die regte getalle en tik dan op Toets.\",\"good\":{\"__fn\":\"(a, b) => 'Alles reg! Elke heelgetal van <b>' + a + '</b> tot <b>' + b + '</b> rond af tot die teiken.'\"},\"good5\":{\"__fn\":\"(a, b) => 'Alles reg! Net die heelgetalle van <b>' + a + '</b> tot <b>' + b + '</b> rond af tot die teiken.'\"},\"bad\":{\"__fn\":\"(n, lo, hi, r, half) => 'Kyk weer na <b>' + n + '</b>. Dit lê tussen ' + lo + ' en ' + hi + '. ' + (half ? 'Dit is presies halfpad, so dit gaan op na ' : 'Dit is die naaste aan ') + r + '.'\"}}), document.getElementById('g6-s103')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Afronding na bo kan meer as een syfer verander: 59 996 tot die naaste 10 is 60 000.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Rond 6 482 739 af tot die naaste 1 000.",
     "answer": "6 483 000",
     "topic": "Afronding"
    },
    {
     "type": "input",
     "text": "Rond 915 648 af tot die naaste 100.",
     "answer": "915 600",
     "topic": "Afronding"
    },
    {
     "type": "mc",
     "text": "Rond 70 385 af tot die naaste 10.",
     "options": [
      "70 300",
      "70 380",
      "70 390",
      "70 400"
     ],
     "answer": 2,
     "topic": "Afronding"
    },
    {
     "type": "input",
     "text": "Rond 248 713 af tot die naaste 5.",
     "answer": "248 715",
     "topic": "Afronding"
    },
    {
     "type": "input",
     "text": "Rond 3 499 960 af tot die naaste 100.",
     "answer": "3 500 000",
     "topic": "Afronding"
    },
    {
     "type": "input",
     "text": "Wat is die kleinste heelgetal wat tot 25 000 afrond as jy tot die naaste 1 000 afrond?",
     "answer": "24 500",
     "topic": "Afronding"
    },
    {
     "type": "mc",
     "text": "Watter getal rond NIE af tot 8 430 000 nie (naaste 1 000)?",
     "options": [
      "8 429 999",
      "8 430 499",
      "8 430 500",
      "8 429 500"
     ],
     "answer": 2,
     "topic": "Afronding"
    },
    {
     "type": "input",
     "text": "'n Stadion het Saterdag 52 780 kaartjies en Sondag 36 415 kaartjies verkoop. Rond elke getal af tot die naaste 1 000. Tel dan op om uit te vind omtrent hoeveel kaartjies verkoop is.",
     "answer": "89 000",
     "topic": "Afronding"
    }
   ]
  },
  {
   "id": 104,
   "chapter": 1,
   "name": "Veelvoude en faktore",
   "fullName": "Veelvoude en faktore",
   "lesson": {
    "heading": "Veelvoude en faktore",
    "sub": "Hoofstuk 1 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/chocolate.webp\" srcset=\"/assets/stickers/chocolate@2x.webp 2x\" alt=\"\"><p>'n Sjokoladeblok met 24 blokkies kan 4 rye van 6 of 3 rye van 8 hê. Die getalle 4, 6, 3 en 8 is almal <strong>faktore</strong> van 24.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Twee belangrike woorde</div><p>'n <strong>Faktor</strong> van 'n getal deel daarin sonder 'n res. Die faktore van 12 is 1; 2; 3; 4; 6 en 12.<br>'n <strong>Veelvoud</strong> van 'n getal kry jy as jy dit met 'n heelgetal vermenigvuldig. Veelvoude van 12 is 12; 24; 36; 48; …</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vind al die faktore van 40</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Werk in pare en begin by 1: <span class=\"math\">1 × 40; 2 × 20; 4 × 10; 5 × 8</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>3, 6 en 7 werk nie: hulle laat 'n res.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Die volgende getal is 8, en dié het ons klaar. Ons kan dus ophou.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Die faktore van 40 is <strong>1; 2; 4; 5; 8; 10; 20; 40</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Wanneer 'n paar twee gelyke getalle het: die faktore van 64</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Die pare is <span class=\"math\">1 × 64</span>; <span class=\"math\">2 × 32</span>; <span class=\"math\">4 × 16</span>; <span class=\"math\">8 × 8</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>In die laaste paar kom 8 twee keer voor. Skryf dit net <strong>een keer</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Die faktore van 64 is 1; 2; 4; 8; 16; 32; 64. Daar is 7 faktore.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Getalle wat in albei lyste is</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Die kleinste getal wat 'n veelvoud van 6 en van 9 is: skryf albei lyste.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Veelvoude van 6: 6; 12; <strong>18</strong>; 24; … Veelvoude van 9: 9; <strong>18</strong>; 27; … Die eerste getal in albei lyste is <strong>18</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Die grootste getal wat 'n faktor van 18 en van 30 is: skryf al die faktore.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Faktore van 18: 1; 2; 3; <strong>6</strong>; 9; 18. Faktore van 30: 1; 2; 3; 5; <strong>6</strong>; 10; 15; 30. Die grootste getal in albei lyste is <strong>6</strong>.</span></div></div><div class=\"g4-sim\" id=\"g6-s104\"><h4>🎮 Faktor-reghoeke</h4><p class=\"how\">Verander die aantal rye. As al die rye gelyk is (groen), stoor die paar. Vind almal!</p><p data-k=\"goal\" style=\"font-size:19px;margin:8px 0\"></p><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 60\" aria-hidden=\"true\"></svg></div><div class=\"g4-row\" style=\"align-items:center\"><button class=\"g4-btn ghost\" data-k=\"less\" aria-label=\"minder rye\">−</button><span><b class=\"g4-big\" data-k=\"rows\" style=\"font-size:26px\"></b> ry(e)</span><button class=\"g4-btn ghost\" data-k=\"more\" aria-label=\"meer rye\">+</button><button class=\"g4-btn\" data-k=\"save\">Stoor hierdie paar</button></div><p style=\"font-size:18px\">Pare gevind: <span data-k=\"list\"></span></p><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4;\n  const svg = q(root, 'svg'), out = q(root, 'out'), goal = q(root, 'goal'), list = q(root, 'list'), rw = q(root, 'rows');\n  const NS = [12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48];\n  let n = 24, r = 1, found = [];\n  const pairs = () => { const p = []; for (let k = 1; k * k <= n; k++) if (n % k === 0) p.push(k); return p; };\n  function draw() {\n    const c = Math.ceil(n / r), s = Math.min(380 / c, 200 / r, 44), full = n % r === 0, base = Math.floor(n / r);\n    // n tiles dealt into r rows: the first (n mod r) rows get one tile more, so rows are equal only when r is a factor\n    let g = '';\n    for (let y = 0; y < r; y++) { const len = base + (y < n % r ? 1 : 0); for (let x = 0; x < len; x++) g += '<rect x=\"' + (200 - c * s / 2 + x * s + 0.8).toFixed(1) + '\" y=\"' + (4 + y * s + 0.8).toFixed(1) + '\" width=\"' + (s - 1.6).toFixed(1) + '\" height=\"' + (s - 1.6).toFixed(1) + '\" rx=\"' + Math.min(4, s / 6) + '\" fill=\"' + (full ? '#9ed43c' : x >= base ? '#f43f5e' : '#94a3b8') + '\"/>'; }\n    svg.setAttribute('viewBox', '0 0 400 ' + (r * s + 8).toFixed(0)); svg.innerHTML = g;\n    rw.textContent = r; list.innerHTML = found.length ? found.slice().sort((a, b) => a - b).map(k => '<b>' + k + ' × ' + n / k + '</b>').join(' &nbsp; ') : '–';\n  }\n  function fresh() { let m; do m = NS[rnd(0, NS.length - 1)]; while (m === n); n = m; r = 1; found = []; goal.innerHTML = L.goal(n); draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  const say = (c, h) => { out.className = 'g4-out' + c; out.innerHTML = h; };\n  root.addEventListener('click', e => {\n    const k = (e.target.closest('button') || { dataset: {} }).dataset.k; if (!k) return;\n    if (k === 'new') return fresh();\n    if (k === 'less' || k === 'more') { r = Math.max(1, Math.min(8, r + (k === 'more' ? 1 : -1))); draw(); return; }\n    if (k === 'save') {\n      if (n % r) return say(' bad', L.left(n, r, Math.floor(n / r), n % r));\n      const a = Math.min(r, n / r);\n      if (found.includes(a)) return say('', r > n / r ? L.turned(r, n / r) : L.again);\n      found.push(a); draw(); return say(' good', L.saved(r, n / r, n));\n    }\n    if (k === 'check') {\n      const p = pairs(), miss = p.length - found.length;\n      if (miss) return say(' bad', L.miss(miss));\n      const f = [...new Set(p.concat(p.map(x => n / x)))].sort((a, b) => a - b);\n      say(' good', L.all(n, f.join('; '), f.length));\n    }\n  });\n  fresh();\n})(__rev({\"goal\":{\"__fn\":\"n => 'Pak <b class=\\\"g4-big\\\" style=\\\"font-size:26px\\\">' + n + '</b> teëls in gelyke rye.'\"},\"ask\":\"Begin met 1 ry en stoor dit. Probeer dan 2 rye, 3 rye, … As jy elke paar het, tik op Toets.\",\"left\":{\"__fn\":\"(n, r, k, m) => n + ' ÷ ' + r + ' = ' + k + ' res ' + m + '. Die rye is nie gelyk nie, so ' + r + ' is nie \\\\'n faktor van ' + n + ' nie.'\"},\"again\":\"Jy het reeds hierdie paar. Verander die aantal rye.\",\"turned\":{\"__fn\":\"(r, c) => r + ' × ' + c + ' is dieselfde paar as ' + c + ' × ' + r + ', net omgedraai.'\"},\"saved\":{\"__fn\":\"(r, c, n) => 'Ja: ' + r + ' × ' + c + ' = ' + n + ', so ' + r + ' en ' + c + ' is faktore van ' + n + '.'\"},\"miss\":{\"__fn\":\"k => k === 1 ? 'Een paar kort nog.' : k + ' pare kort nog.'\"},\"all\":{\"__fn\":\"(n, f, c) => 'Jy het almal gevind! Die ' + c + ' faktore van ' + n + ' is <b>' + f + '</b>.'\"}}), document.getElementById('g6-s104')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>'n Getal het 'n vaste lys faktore, en die grootste faktor is die getal self. Die lys veelvoude hou nooit op nie.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Hierdie prent wys een faktorpaar van 28. Watter getalle is in die paar?<svg viewBox=\"0 0 174 102\" style=\"display:block;width:100%;max-width:182px;margin:10px 0\" role=\"img\" aria-hidden=\"true\"><rect x=\"4\" y=\"4\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"28\" y=\"4\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"52\" y=\"4\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"76\" y=\"4\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"100\" y=\"4\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"124\" y=\"4\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"148\" y=\"4\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"4\" y=\"28\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"28\" y=\"28\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"52\" y=\"28\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"76\" y=\"28\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"100\" y=\"28\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"124\" y=\"28\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"148\" y=\"28\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"4\" y=\"52\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"28\" y=\"52\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"52\" y=\"52\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"76\" y=\"52\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"100\" y=\"52\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"124\" y=\"52\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"148\" y=\"52\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"4\" y=\"76\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"28\" y=\"76\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"52\" y=\"76\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"76\" y=\"76\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"100\" y=\"76\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"124\" y=\"76\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"148\" y=\"76\" width=\"21\" height=\"21\" rx=\"3\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>",
     "options": [
      "3 en 9",
      "4 en 7",
      "1 en 28",
      "2 en 14"
     ],
     "answer": 1,
     "topic": "Veelvoude en faktore"
    },
    {
     "type": "mc",
     "text": "Watter getal is 'n veelvoud van 15?",
     "options": [
      "105",
      "5",
      "55",
      "85"
     ],
     "answer": 0,
     "topic": "Veelvoude en faktore"
    },
    {
     "type": "input",
     "text": "Skryf al die faktore van 18 van kleinste na grootste, met ; tussenin.",
     "answer": "1; 2; 3; 6; 9; 18",
     "topic": "Veelvoude en faktore"
    },
    {
     "type": "input",
     "text": "Hoeveel faktore het 36?",
     "answer": "9",
     "topic": "Veelvoude en faktore"
    },
    {
     "type": "input",
     "text": "Wat is die kleinste getal wat 'n veelvoud van 6 en ook 'n veelvoud van 8 is?",
     "answer": "24",
     "topic": "Veelvoude en faktore"
    },
    {
     "type": "input",
     "text": "Wat is die grootste getal wat 'n faktor van 24 en ook 'n faktor van 36 is?",
     "answer": "12",
     "topic": "Veelvoude en faktore"
    },
    {
     "type": "mc",
     "text": "Watter getal is NIE 'n faktor van 120 nie?",
     "options": [
      "15",
      "24",
      "8",
      "9"
     ],
     "answer": 3,
     "topic": "Veelvoude en faktore"
    },
    {
     "type": "input",
     "text": "'n Rooi lig flits elke 4 sekondes en 'n blou lig flits elke 10 sekondes. Hulle flits nou saam. Ná hoeveel sekondes sal hulle weer saam flits?",
     "answer": "20",
     "topic": "Veelvoude en faktore"
    }
   ]
  },
  {
   "id": 105,
   "chapter": 1,
   "name": "Priemgetalle",
   "fullName": "Priemgetalle en priemfaktore",
   "lesson": {
    "heading": "Priemgetalle en priemfaktore",
    "sub": "Hoofstuk 1 · Onderwerp 5",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/rocket.webp\" srcset=\"/assets/stickers/rocket@2x.webp 2x\" alt=\"\"><p>Jy kan 7 teëls in net een soort reghoek pak: 1 ry van 7. Getalle soos dié word <strong>priemgetalle</strong> genoem. Hulle is die boustene van alle heelgetalle.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Priem of saamgestel?</div><p>'n <strong>Priemgetal</strong> het presies <strong>twee</strong> faktore: 1 en die getal self. 2; 3; 5 en 7 is priemgetalle.<br>'n <strong>Saamgestelde getal</strong> het meer as twee faktore. 4; 6; 8 en 9 is saamgestel.<br>Die getal <strong>1</strong> het net een faktor, so dit is nie priem nie en ook nie saamgestel nie.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Skryf 60 as 'n produk van priemfaktore</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Verdeel 60 in enige twee faktore: <span class=\"math\">60 = 6 × 10</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Verdeel weer totdat elke faktor 'n priemgetal is: <span class=\"math\">6 = 2 × 3</span> en <span class=\"math\">10 = 2 × 5</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Dus is <span class=\"math\">60 = 2 × 2 × 3 × 5</span></span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Die priemfaktore van 60 is 2, 3 en 5.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Is dit 'n priemgetal? Toets 77 en 71</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Deel deur die klein priemgetalle: 2, 3, 5 en 7. Vir getalle tot 100 het jy geen ander nodig nie.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>77: 2, 3 en 5 laat 'n res, maar <span class=\"math\">77 ÷ 7 = 11</span>. So 77 = 7 × 11 en dit is <strong>nie 'n priemgetal nie</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>71: 2, 3, 5 en 7 laat almal 'n res. So 71 is 'n <strong>priemgetal</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Faktorboom vir 42</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 220 150\" style=\"display:block;width:100%;max-width:240px;margin:10px 0\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M110 30 70 58M110 30 150 58M150 82 115 112M150 82 185 112\" fill=\"none\"/></g><g font-size=\"22\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\"><text x=\"110\" y=\"24\">42</text><text x=\"66\" y=\"78\">2</text><text x=\"152\" y=\"78\">21</text><text x=\"110\" y=\"134\">3</text><text x=\"190\" y=\"134\">7</text></g></svg></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Verdeel 42 in twee faktore: <span class=\"math\">2 × 21</span>. Die 2 is 'n priemgetal, so daardie tak hou op.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Verdeel 21: <span class=\"math\">3 × 7</span>. Albei is priemgetalle, so die boom is klaar.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Die punte van die takke is die priemfaktore: <span class=\"math\">42 = 2 × 3 × 7</span>.</span></div></div><div class=\"g4-sim\" id=\"g6-s105\"><h4>🎮 Priemgetal-sif</h4><p class=\"how\">Tik op die kleinste getal wat nog nie deurgehaal is nie. Sy veelvoude word dan deurgehaal. Vier tikke wys jou al die priemgetalle tot 100!</p><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 400\" style=\"max-width:440px\" role=\"group\" aria-label=\"1–100\"></svg></div><div data-k=\"quiz\" style=\"margin:8px 0\"><div class=\"g4-row\" style=\"align-items:center\"><span class=\"g4-big\" data-k=\"qn\" style=\"font-size:34px\"></span><button class=\"g4-btn\" data-v=\"p\">Priem</button><button class=\"g4-btn\" data-v=\"c\">Saamgestel</button><button class=\"g4-btn ghost\" data-k=\"again\">Volgende getal</button></div></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4;\n  const svg = q(root, 'svg'), out = q(root, 'out'), quiz = q(root, 'quiz'), qn = q(root, 'qn');\n  let cut = new Map(), primes = [], done = false, ask = 0, answered = false;\n  const COL = { 2: '#38bdf8', 3: '#f59e0b', 5: '#22c55e', 7: '#c084fc' };\n  function draw() {\n    let g = '';\n    for (let n = 1; n <= 100; n++) {\n      const x = ((n - 1) % 10) * 40, y = Math.floor((n - 1) / 10) * 40, c = cut.get(n), p = primes.includes(n);\n      g += '<g data-n=\"' + n + '\" style=\"cursor:pointer\"><rect x=\"' + (x + 1.5) + '\" y=\"' + (y + 1.5) + '\" width=\"37\" height=\"37\" rx=\"6\" fill=\"' + (p ? '#9ed43c' : 'rgba(148,163,184,.14)') + '\" stroke=\"' + (c ? COL[c] || '#64748b' : 'rgba(226,232,240,.4)') + '\" stroke-width=\"1.5\"/><text x=\"' + (x + 20) + '\" y=\"' + (y + 27) + '\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"' + (p ? '#10220a' : c !== undefined ? '#8fa0b7' : '#fff') + '\">' + n + '</text>' +\n        (c !== undefined ? '<line x1=\"' + (x + 6) + '\" y1=\"' + (y + 34) + '\" x2=\"' + (x + 34) + '\" y2=\"' + (y + 6) + '\" stroke=\"' + (COL[c] || '#94a3b8') + '\" stroke-width=\"3\" opacity=\".8\"/>' : '') + '</g>';\n    }\n    svg.innerHTML = g;\n  }\n  function next() { let n = 2; while (cut.has(n) || primes.includes(n)) n++; return n; }\n  function newQuiz() { ask = rnd(2, 100); if (Math.random() < 0.45) { const ps = [...primes]; ask = ps[rnd(0, ps.length - 1)]; } answered = false; qn.textContent = ask; }\n  function fresh() { cut = new Map([[1, 0]]); primes = []; done = false; quiz.style.display = 'none'; draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  const isP = n => { if (n < 2) return 0; for (let k = 2; k * k <= n; k++) if (n % k === 0) return k; return 1; };\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button');\n    if (b) {\n      if (b.dataset.k === 'new') return fresh();\n      if (b.dataset.k === 'again') { newQuiz(); out.className = 'g4-out'; out.innerHTML = L.quiz; return; }\n      if (!b.dataset.v || answered) return;\n      const k = isP(ask), ok = (k === 1) === (b.dataset.v === 'p'); answered = true;\n      out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = (ok ? L.yes : L.no) + ' ' + (k === 1 ? L.isPrime(ask) : L.isComp(ask, k, ask / k)); return;\n    }\n    const t = e.target.closest('[data-n]'); if (!t || done) return;\n    const n = +t.dataset.n, want = next();\n    if (n === 1) { out.className = 'g4-out bad'; out.innerHTML = L.one; return; }\n    if (n !== want) { out.className = 'g4-out bad'; out.innerHTML = primes.includes(n) ? L.had(n) : cut.has(n) ? L.crossed(n, cut.get(n)) : L.smaller(n); return; }\n    primes.push(n); let c = 0;\n    for (let m = n * 2; m <= 100; m += n) if (!cut.has(m)) { cut.set(m, n); c++; }\n    out.className = 'g4-out good'; out.innerHTML = L.hit(n, c);\n    if (n === 7) {\n      for (let m = 11; m <= 100; m++) if (!cut.has(m)) primes.push(m);\n      done = true; out.innerHTML += ' ' + L.done(primes.length); quiz.style.display = ''; newQuiz();\n    }\n    draw();\n  });\n  fresh();\n})(__rev({\"ask\":\"1 is reeds deurgehaal: dit het net een faktor. Tik nou op die eerste priemgetal.\",\"one\":\"1 is nie 'n priemgetal nie. Dit het net een faktor.\",\"had\":{\"__fn\":\"n => n + ' is reeds as \\\\'n priemgetal gemerk.'\"},\"crossed\":{\"__fn\":\"(n, p) => n + ' is deurgehaal, want dit is \\\\'n veelvoud van ' + p + '.'\"},\"smaller\":{\"__fn\":\"n => 'Nog nie ' + n + ' nie. Vind die <b>kleinste</b> getal wat nie deurgehaal en nie groen is nie.'\"},\"hit\":{\"__fn\":\"(n, c) => '<b>' + n + '</b> is \\\\'n priemgetal. ' + c + ' nuwe veelvoude van ' + n + ' is deurgehaal.'\"},\"done\":{\"__fn\":\"c => 'Die getalle wat oorbly, is almal priemgetalle: daar is <b>' + c + '</b> priemgetalle tot 100. Probeer nou die vasvra onder die rooster.'\"},\"quiz\":\"Priem of saamgestel?\",\"yes\":\"Reg!\",\"no\":\"Nie heeltemal nie.\",\"isPrime\":{\"__fn\":\"n => n + ' is \\\\'n priemgetal: sy enigste faktore is 1 en ' + n + '.'\"},\"isComp\":{\"__fn\":\"(n, a, b) => n + ' is saamgestel: ' + a + ' × ' + b + ' = ' + n + '.'\"}}), document.getElementById('g6-s105')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>2 is die enigste ewe priemgetal. Elke ander ewe getal het ook 2 as 'n faktor.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Hoeveel faktore het 'n priemgetal?",
     "options": [
      "presies drie",
      "meer as drie",
      "presies een",
      "presies twee"
     ],
     "answer": 3,
     "topic": "Priemgetalle"
    },
    {
     "type": "mc",
     "text": "Watter een van hierdie is 'n priemgetal?",
     "options": [
      "51",
      "57",
      "53",
      "91"
     ],
     "answer": 2,
     "topic": "Priemgetalle"
    },
    {
     "type": "input",
     "text": "Skryf die priemgetalle tussen 20 en 30, van kleinste na grootste, met ; tussenin.",
     "answer": "23; 29",
     "topic": "Priemgetalle"
    },
    {
     "type": "input",
     "text": "Die faktorboom verdeel 30 in priemfaktore. Watter getal moet in die plek van die vraagteken kom?<svg viewBox=\"0 0 220 150\" style=\"display:block;width:100%;max-width:240px;margin:10px 0\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M110 30 70 58M110 30 150 58M150 82 115 112M150 82 185 112\" fill=\"none\"/></g><g font-size=\"22\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\"><text x=\"110\" y=\"24\">30</text><text x=\"66\" y=\"78\">2</text><text x=\"152\" y=\"78\">15</text><text x=\"110\" y=\"134\">3</text><text x=\"190\" y=\"134\">?</text></g></svg>",
     "answer": "5",
     "topic": "Priemgetalle"
    },
    {
     "type": "input",
     "text": "Skryf 42 as 'n produk van priemfaktore, van kleinste na grootste. Gebruik ×.",
     "answer": "2 × 3 × 7",
     "topic": "Priemgetalle"
    },
    {
     "type": "mc",
     "text": "Watter produk wys 72 in priemfaktore?",
     "options": [
      "2 × 2 × 3 × 3",
      "2 × 2 × 2 × 3 × 3",
      "8 × 9",
      "2 × 4 × 9"
     ],
     "answer": 1,
     "topic": "Priemgetalle"
    },
    {
     "type": "input",
     "text": "Wat is die grootste priemgetal kleiner as 100?",
     "answer": "97",
     "topic": "Priemgetalle"
    },
    {
     "type": "input",
     "text": "Twee priemgetalle se som is 30. Hulle produk is 221. Wat is die kleiner priemgetal?",
     "answer": "13",
     "topic": "Priemgetalle"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 1,
  "chapterName": "Heelgetalle",
  "topics": [
   {
    "name": "Plekwaarde tot 9 syfers",
    "questions": [
     {
      "num": "1",
      "text": "Skryf die waarde van die onderstreepte syfer.",
      "parts": [
       {
        "label": "a)",
        "text": "<u>5</u>6 203 418",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "9<u>4</u>1 800 006",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "7 <u>3</u>25 190",
        "marks": 1
       }
      ]
     },
     {
      "num": "2",
      "text": "Skryf in uitgebreide notasie.",
      "parts": [
       {
        "label": "a)",
        "text": "6 203 090",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "410 050 700",
        "marks": 2
       }
      ]
     },
     {
      "num": "3",
      "text": "Skryf as 'n getal.",
      "parts": [
       {
        "label": "a)",
        "text": "72 miljoen, 5 duisend en 9",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "driehonderd en ses miljoen, veertigduisend",
        "marks": 2
       }
      ]
     },
     {
      "num": "4",
      "text": "Gebruik elkeen van die syfers 5, 0, 3, 8, 1, 6 en 2 een keer.",
      "parts": [
       {
        "label": "a)",
        "text": "Maak die grootste moontlike getal.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Maak die kleinste moontlike 7-syfergetal. Dit mag nie met 0 begin nie.",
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
      "num": "5",
      "text": "Vul &lt;, &gt; of = in.",
      "parts": [
       {
        "label": "a)",
        "text": "784 109 □ 785 190",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "12 050 600 □ 12 005 600",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "3 000 000 + 40 000 □ 3 040 000",
        "marks": 1
       }
      ]
     },
     {
      "num": "6",
      "text": "Rangskik van grootste na kleinste.",
      "parts": [
       {
        "label": "a)",
        "text": "705 082; 750 802; 705 820; 750 208",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "23 410 000; 2 341 000; 23 140 000; 24 310 000",
        "marks": 2
       }
      ]
     },
     {
      "num": "7",
      "text": "Skryf die getal wat halfpad tussen die twee getalle is.",
      "parts": [
       {
        "label": "a)",
        "text": "640 000 en 650 000",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "3 200 000 en 3 400 000",
        "marks": 1
       }
      ]
     },
     {
      "num": "8",
      "text": "Vul die ontbrekende getalle in.",
      "parts": [
       {
        "label": "",
        "text": "8 700 000; 8 800 000; …; …; 9 100 000",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Afronding",
    "questions": [
     {
      "num": "9",
      "text": "Rond 5 637 284 af tot die naaste",
      "parts": [
       {
        "label": "a)",
        "text": "5",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "10",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "100",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "1 000",
        "marks": 1
       }
      ]
     },
     {
      "num": "10",
      "text": "Rond 899 996 af tot die naaste",
      "parts": [
       {
        "label": "a)",
        "text": "10",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "5",
        "marks": 1
       }
      ]
     },
     {
      "num": "11",
      "text": "'n Getal rond af tot 60 000 (naaste 1 000).",
      "parts": [
       {
        "label": "a)",
        "text": "Wat is die kleinste heelgetal wat dit kan wees?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Wat is die grootste heelgetal wat dit kan wees?",
        "marks": 1
       }
      ]
     },
     {
      "num": "12",
      "text": "'n Plaas pluk 128 460 appels in Maart en 94 730 appels in April. Rond albei getalle af tot die naaste 1 000 en skat die totaal.",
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
    "name": "Veelvoude en faktore",
    "questions": [
     {
      "num": "13",
      "text": "Skryf al die faktore van elke getal.",
      "parts": [
       {
        "label": "a)",
        "text": "28",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "45",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "100",
        "marks": 3
       }
      ]
     },
     {
      "num": "14",
      "text": "Skryf die eerste vyf veelvoude van elke getal.",
      "parts": [
       {
        "label": "a)",
        "text": "9",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "25",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "125",
        "marks": 1
       }
      ]
     },
     {
      "num": "15",
      "text": "Vind die getal.",
      "parts": [
       {
        "label": "a)",
        "text": "die kleinste getal wat 'n veelvoud van 4 en van 6 is",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "die grootste getal wat 'n faktor van 30 en van 45 is",
        "marks": 2
       }
      ]
     },
     {
      "num": "16",
      "text": "'n Onderwyser verdeel 48 leerders in gelyke groepe. Elke groep moet meer as 5 en minder as 13 leerders hê. Skryf al die moontlike groepgroottes.",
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
    "name": "Priemgetalle",
    "questions": [
     {
      "num": "17",
      "text": "Skryf al die priemgetalle",
      "parts": [
       {
        "label": "a)",
        "text": "kleiner as 20",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "tussen 40 en 60",
        "marks": 2
       }
      ]
     },
     {
      "num": "18",
      "text": "Skryf elke getal as 'n produk van priemfaktore.",
      "parts": [
       {
        "label": "a)",
        "text": "20",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "54",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "98",
        "marks": 2
       }
      ]
     },
     {
      "num": "19",
      "text": "Verduidelik waarom",
      "parts": [
       {
        "label": "a)",
        "text": "1 nie 'n priemgetal is nie.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "87 nie 'n priemgetal is nie.",
        "marks": 1
       }
      ]
     },
     {
      "num": "20",
      "text": "Skryf elke getal as die som van twee priemgetalle.",
      "parts": [
       {
        "label": "a)",
        "text": "12",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "18",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "24",
        "marks": 1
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
    "name": "Plekwaarde tot 9 syfers",
    "answers": [
     {
      "num": "Q1a",
      "ans": "50 000 000",
      "note": "tienmiljoene-plek"
     },
     {
      "num": "Q1b",
      "ans": "40 000 000",
      "note": "tienmiljoene-plek"
     },
     {
      "num": "Q1c",
      "ans": "300 000",
      "note": "honderdduisende-plek"
     },
     {
      "num": "Q2a",
      "ans": "6 000 000 + 200 000 + 3 000 + 90",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "400 000 000 + 10 000 000 + 50 000 + 700",
      "note": ""
     },
     {
      "num": "Q3a",
      "ans": "72 005 009",
      "note": ""
     },
     {
      "num": "Q3b",
      "ans": "306 040 000",
      "note": ""
     },
     {
      "num": "Q4a",
      "ans": "8 653 210",
      "note": "syfers van grootste na kleinste"
     },
     {
      "num": "Q4b",
      "ans": "1 023 568",
      "note": "begin met 1, dan 0"
     }
    ]
   },
   {
    "name": "Vergelyk en orden",
    "answers": [
     {
      "num": "Q5a",
      "ans": "&lt;",
      "note": "duisende: 4 en 5"
     },
     {
      "num": "Q5b",
      "ans": "&gt;",
      "note": "tienduisende: 5 en 0"
     },
     {
      "num": "Q5c",
      "ans": "=",
      "note": ""
     },
     {
      "num": "Q6a",
      "ans": "750 802; 750 208; 705 820; 705 082",
      "note": ""
     },
     {
      "num": "Q6b",
      "ans": "24 310 000; 23 410 000; 23 140 000; 2 341 000",
      "note": ""
     },
     {
      "num": "Q7a",
      "ans": "645 000",
      "note": ""
     },
     {
      "num": "Q7b",
      "ans": "3 300 000",
      "note": ""
     },
     {
      "num": "Q8",
      "ans": "8 900 000; 9 000 000",
      "note": "+100 000 elke keer"
     }
    ]
   },
   {
    "name": "Afronding",
    "answers": [
     {
      "num": "Q9a",
      "ans": "5 637 285",
      "note": ""
     },
     {
      "num": "Q9b",
      "ans": "5 637 280",
      "note": ""
     },
     {
      "num": "Q9c",
      "ans": "5 637 300",
      "note": ""
     },
     {
      "num": "Q9d",
      "ans": "5 637 000",
      "note": ""
     },
     {
      "num": "Q10a",
      "ans": "900 000",
      "note": ""
     },
     {
      "num": "Q10b",
      "ans": "899 995",
      "note": "899 996 is 1 van 899 995"
     },
     {
      "num": "Q11a",
      "ans": "59 500",
      "note": ""
     },
     {
      "num": "Q11b",
      "ans": "60 499",
      "note": ""
     },
     {
      "num": "Q12",
      "ans": "223 000",
      "note": "appels: 128 000 + 95 000 = 223 000"
     }
    ]
   },
   {
    "name": "Veelvoude en faktore",
    "answers": [
     {
      "num": "Q13a",
      "ans": "1; 2; 4; 7; 14; 28",
      "note": ""
     },
     {
      "num": "Q13b",
      "ans": "1; 3; 5; 9; 15; 45",
      "note": ""
     },
     {
      "num": "Q13c",
      "ans": "1; 2; 4; 5; 10; 20; 25; 50; 100",
      "note": ""
     },
     {
      "num": "Q14a",
      "ans": "9; 18; 27; 36; 45",
      "note": ""
     },
     {
      "num": "Q14b",
      "ans": "25; 50; 75; 100; 125",
      "note": ""
     },
     {
      "num": "Q14c",
      "ans": "125; 250; 375; 500; 625",
      "note": ""
     },
     {
      "num": "Q15a",
      "ans": "12",
      "note": ""
     },
     {
      "num": "Q15b",
      "ans": "15",
      "note": ""
     },
     {
      "num": "Q16",
      "ans": "6; 8; 12",
      "note": "faktore van 48 tussen 5 en 13"
     }
    ]
   },
   {
    "name": "Priemgetalle",
    "answers": [
     {
      "num": "Q17a",
      "ans": "2; 3; 5; 7; 11; 13; 17; 19",
      "note": ""
     },
     {
      "num": "Q17b",
      "ans": "41; 43; 47; 53; 59",
      "note": ""
     },
     {
      "num": "Q18a",
      "ans": "2 × 2 × 5",
      "note": ""
     },
     {
      "num": "Q18b",
      "ans": "2 × 3 × 3 × 3",
      "note": ""
     },
     {
      "num": "Q18c",
      "ans": "2 × 7 × 7",
      "note": ""
     },
     {
      "num": "Q19a",
      "ans": "1 het net een faktor. 'n Priemgetal het presies twee.",
      "note": ""
     },
     {
      "num": "Q19b",
      "ans": "3 × 29 = 87",
      "note": "87 het meer as twee faktore."
     },
     {
      "num": "Q20a",
      "ans": "5 + 7",
      "note": ""
     },
     {
      "num": "Q20b",
      "ans": "5 + 13",
      "note": "of 7 + 11"
     },
     {
      "num": "Q20c",
      "ans": "5 + 19",
      "note": "of 7 + 17 of 11 + 13"
     }
    ]
   }
  ]
 }
});
