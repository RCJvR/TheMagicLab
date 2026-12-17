// Math Magician — Grade 7, Chapter 2 (Veelvoude, Faktore en Priemgetalle) — Afrikaans
// Generated from one bilingual source (scripts/math-gr7/gen_ch2.js); edit both languages there.
MathMagician.registerChapter(2, {
 "topics": [
  {
   "id": 201,
   "chapter": 2,
   "name": "Veelvoude en die KGV",
   "fullName": "Veelvoude en die kleinste gemene veelvoud (KGV)",
   "lesson": {
    "heading": "Veelvoude en die kleinste gemene veelvoud (KGV)",
    "sub": "Hoofstuk 2 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/frog.webp\" srcset=\"/assets/stickers/frog@2x.webp 2x\" alt=\"\"><p>Een taxi vertrek elke 12 minute en 'n ander een elke 18 minute. Hulle vertrek saam om 07:00. Wanneer vertrek hulle weer saam? Dit is 'n vraag oor <strong>veelvoude</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Veelvoude</div><p>Vermenigvuldig 'n getal met 1, 2, 3, 4 … en jy kry sy <strong>veelvoude</strong>.<br>Veelvoude van 12: 12; 24; <strong>36</strong>; 48; 60; <strong>72</strong>; …<br>Veelvoude van 18: 18; <strong>36</strong>; 54; <strong>72</strong>; …<br>36 en 72 is <strong>gemene veelvoude</strong>. Die kleinste een is die <strong>kleinste gemene veelvoud</strong>: KGV = 36.<br>Die taxi's vertrek weer saam na 36 minute, om 07:36.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Vinnige manier</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Vind die KGV van 8 en 20.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Lys net die veelvoude van die groter getal: 20; 40; 60; …</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Gaan 8 in 20? Nee. Gaan 8 in 40? Ja: 5 × 8 = 40</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>KGV = 40</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Twee spesiale gevalle</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>6 en 18: 18 is reeds 'n veelvoud van 6, so die KGV is 18.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>6 en 7 het geen gemene faktor behalwe 1 nie, so die KGV is 6 × 7 = 42.</span></div></div><div class=\"g4-sim\" id=\"g7-s201\"><h4>🎮 Twee paddas</h4><p class=\"how\">Laat die paddas spring totdat hulle vir die eerste keer op dieselfde getal sit.</p><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 162\" role=\"img\" aria-label=\"number lines\"></svg></div><div class=\"g4-row\"><button class=\"g4-btn\" data-j=\"1\"></button><button class=\"g4-btn\" data-j=\"2\"></button></div><p data-k=\"l1\" style=\"font-size:17px;margin:4px 0\"></p><p data-k=\"l2\" style=\"font-size:17px;margin:4px 0\"></p><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const svg = q(root, 'svg'), out = q(root, 'out'), l1 = q(root, 'l1'), l2 = q(root, 'l2'); let a = 4, b = 6, i = 0, j = 0, m = 12, last = '';\n  const gcd = (x, y) => y ? gcd(y, x % y) : x;\n  function row(y, s, n, col) {\n    const X = v => 20 + v / (m * 1.15) * 360; let g = '<line x1=\"16\" y1=\"' + y + '\" x2=\"390\" y2=\"' + y + '\" stroke=\"#e2e8f0\" stroke-width=\"2.5\"/>';\n    for (let k = 0; k <= n; k++) { const x = X(k * s), p = X((k - 1) * s); if (k) g += '<path d=\"M' + p.toFixed(1) + ' ' + y + ' Q' + ((p + x) / 2).toFixed(1) + ' ' + (y - 44) + ' ' + x.toFixed(1) + ' ' + y + '\" fill=\"none\" stroke=\"' + col + '\" stroke-width=\"2.5\"/>'; g += '<circle cx=\"' + x.toFixed(1) + '\" cy=\"' + y + '\" r=\"' + (k === n ? 8 : 4) + '\" fill=\"' + col + '\"/>'; if (k === n) g += '<text x=\"' + x.toFixed(1) + '\" y=\"' + (y + 25) + '\" font-size=\"18\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#fff\">' + k * s + '</text>'; }\n    return g;\n  }\n  function draw() {\n    svg.innerHTML = row(48, a, i, '#f59e0b') + row(128, b, j, '#38bdf8'); const list = (s, n) => Array.from({ length: n }, (_, k) => (k + 1) * s).join('; ') || '…'; l1.innerHTML = L.mul(a) + ' ' + list(a, i); l2.innerHTML = L.mul(b) + ' ' + list(b, j);\n    if (i && i * a === j * b) { out.className = 'g4-out good'; out.innerHTML = i * a === m ? L.good(m, a, b) : L.later(i * a, m); } else { out.className = 'g4-out'; out.innerHTML = !i && !j ? L.ask : L.next(i * a < j * b ? 0 : 1); }\n  }\n  function fresh() { do { a = rnd(3, 12); b = rnd(4, 15); m = a * b / gcd(a, b); } while (a >= b || m > 90 || a + '-' + b === last || m === b && rnd(0, 2)); last = a + '-' + b; i = j = 0; root.querySelector('[data-j=\"1\"]').textContent = L.jump(0, a); root.querySelector('[data-j=\"2\"]').textContent = L.jump(1, b); draw(); }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'new') return fresh();\n    if (t.dataset.j === '1' && i * a < m) i++; else if (t.dataset.j === '2' && j * b < m) j++; else if (t.dataset.j && !(i * a === m && j * b === m)) { out.className = 'g4-out bad'; out.innerHTML = L.wait; return; } draw();\n  });\n  fresh();\n})(__rev({\"jump\":{\"__fn\":\"(i, n) => (i ? 'Blou' : 'Oranje') + ' spring ' + n\"},\"mul\":{\"__fn\":\"n => 'Veelvoude van ' + n + ':'\"},\"ask\":\"Tik op 'n padda om dit te laat spring.\",\"next\":{\"__fn\":\"i => 'Die ' + (i ? 'blou' : 'oranje') + ' padda is agter. Laat dit spring.'\"},\"wait\":\"Hierdie padda is reeds by die ontmoetingsplek. Laat die ander een spring.\",\"later\":{\"__fn\":\"() => ''\"},\"good\":{\"__fn\":\"(m, a, b) => 'Hulle ontmoet by ' + m + '! Die KGV van ' + a + ' en ' + b + ' is ' + m + '.'\"}}), document.getElementById('g7-s201')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Jy het later die KGV nodig as jy breuke optel: die KGV van die noemers is die beste gemene noemer.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Watter getal is 'n veelvoud van 14?",
     "options": [
      "56",
      "64",
      "100",
      "7"
     ],
     "answer": 0,
     "topic": "Veelvoude en die KGV"
    },
    {
     "type": "input",
     "text": "Wat is die 8ste veelvoud van 25?",
     "answer": "200",
     "topic": "Veelvoude en die KGV"
    },
    {
     "type": "input",
     "text": "Vind die KGV van 6 en 8.",
     "answer": "24",
     "topic": "Veelvoude en die KGV"
    },
    {
     "type": "mc",
     "text": "Vind die KGV van 15 en 45.",
     "options": [
      "60",
      "675",
      "15",
      "45"
     ],
     "answer": 3,
     "topic": "Veelvoude en die KGV"
    },
    {
     "type": "input",
     "text": "Vind die KGV van 4, 6 en 10.",
     "answer": "60",
     "topic": "Veelvoude en die KGV"
    },
    {
     "type": "input",
     "text": "Twee ligte flits saam. Een flits elke 20 sekondes en die ander elke 25 sekondes. Na hoeveel sekondes flits hulle weer saam?",
     "answer": "100",
     "topic": "Veelvoude en die KGV"
    },
    {
     "type": "input",
     "text": "Hoeveel veelvoude van 9 is daar van 1 tot 100?",
     "answer": "11",
     "topic": "Veelvoude en die KGV"
    },
    {
     "type": "input",
     "text": "Rolletjies kom in pakke van 8 en worsies in pakke van 6. Niks mag oorbly nie. Wat is die kleinste getal pakke rolletjies wat jy moet koop?",
     "answer": "3",
     "topic": "Veelvoude en die KGV"
    }
   ]
  },
  {
   "id": 202,
   "chapter": 2,
   "name": "Faktore en priemgetalle",
   "fullName": "Faktore, priemgetalle en saamgestelde getalle",
   "lesson": {
    "heading": "Faktore, priemgetalle en saamgestelde getalle",
    "sub": "Hoofstuk 2 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/chocolate.webp\" srcset=\"/assets/stickers/chocolate@2x.webp 2x\" alt=\"\"><p>Jy kan 24 blokkies sjokolade op baie maniere in gelyke rye breek: 1 × 24, 2 × 12, 3 × 8 of 4 × 6. Met 23 blokkies is daar net een manier: een lang ry. Getalle soos 23 is spesiaal.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Faktore</div><p>'n <strong>Faktor</strong> gaan sonder 'n res in 'n getal in. Faktore kom in pare.<br>24 = 1 × 24 = 2 × 12 = 3 × 8 = 4 × 6<br>Faktore van 24: 1; 2; 3; 4; 6; 8; 12; 24</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Priem of saamgesteld?</div><p>'n <strong>Priemgetal</strong> het presies twee faktore: 1 en homself.<br>'n <strong>Saamgestelde getal</strong> het meer as twee faktore.<br><strong>1</strong> het net een faktor, so dit is nie een van die twee nie. <strong>2</strong> is die enigste ewe priemgetal.<br>Priemgetalle tot 50: 2; 3; 5; 7; 11; 13; 17; 19; 23; 29; 31; 37; 41; 43; 47</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vinnige toetse vir faktore</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>2 is 'n faktor as die getal ewe is: 138 eindig op 8, so ja.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>3 is 'n faktor as die syfers se som 'n veelvoud van 3 is: vir 138 is 1 + 3 + 8 = 12, so ja.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>5 is 'n faktor as die getal op 0 of 5 eindig: 138 doen nie, so nee.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Is 91 'n priemgetal?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Probeer die priemgetalle in volgorde: 2, 3, 5, 7 …</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>91 is nie ewe nie, 9 + 1 = 10 is nie 'n veelvoud van 3 nie, en dit eindig nie op 0 of 5 nie.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>7 × 13 = 91, so 91 is saamgesteld.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Jy hoef net priemgetalle te toets waarvan die kwadraat nie meer as die getal is nie. 11 × 11 = 121 is reeds te groot.</span></div></div><div class=\"g4-sim\" id=\"g7-s202\"><h4>🎮 Faktorjag</h4><p class=\"how\">Tik op elke faktor van die groot getal. Druk dan Toets.</p><div class=\"g4-big\" data-k=\"big\" style=\"font-size:40px\"></div><div class=\"g4-row\" data-k=\"pool\"></div><div data-k=\"pairs\" style=\"font-size:17px;min-height:28px;line-height:1.7\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const big = q(root, 'big'), pool = q(root, 'pool'), pairs = q(root, 'pairs'), out = q(root, 'out'); let n = 24, F = [], got = new Set(), last = 0;\n  const fac = v => { const r = []; for (let i = 1; i <= v; i++) if (v % i === 0) r.push(i); return r; };\n  function fresh() {\n    do n = [18, 20, 23, 24, 28, 29, 30, 36, 37, 40, 42, 45, 47, 48, 49, 54, 60, 64, 72][rnd(0, 18)]; while (n === last); last = n; F = fac(n); got = new Set(); big.textContent = n; pairs.innerHTML = '';\n    const set = new Set(F); let k = 2; while (set.size < Math.max(12, F.length + 4)) { if (k < n) set.add(k); k++; if (k >= n) break; }\n    pool.innerHTML = [...set].sort((a, b) => a - b).map(v => '<button class=\"g4-btn\" data-n=\"' + v + '\" aria-pressed=\"false\" style=\"min-width:56px\">' + v + '</button>').join(''); out.className = 'g4-out'; out.innerHTML = L.ask(n);\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'new') return fresh();\n    if (t.dataset.k === 'check') { const left = F.length - got.size; out.className = 'g4-out ' + (left ? 'bad' : 'good'); out.innerHTML = left ? L.more(left) : L.good(n, F.length); return; }\n    const v = +t.dataset.n; if (!v || got.has(v)) return;\n    if (n % v) { out.className = 'g4-out bad'; out.innerHTML = L.bad(n, v, Math.floor(n / v), n % v); return; }\n    got.add(v); t.setAttribute('aria-pressed', 'true'); out.className = 'g4-out'; out.innerHTML = v * v === n ? L.self(v, n) : got.has(n / v) ? L.pair(v, n / v, n) : L.find(v, n);\n    pairs.innerHTML = F.filter(x => x * x <= n && got.has(x) && got.has(n / x)).map(x => '<span style=\"white-space:nowrap\">' + x + ' × ' + n / x + ' = ' + n + '</span>').join('; ');\n  });\n  fresh();\n})(__rev({\"ask\":{\"__fn\":\"n => 'Watter getalle gaan sonder \\\\'n res in ' + n + ' in?'\"},\"bad\":{\"__fn\":\"(n, v, a, r) => v + ' is nie \\\\'n faktor nie: ' + n + ' ÷ ' + v + ' = ' + a + ' res ' + r + '.'\"},\"find\":{\"__fn\":\"(v, n) => v + ' is \\\\'n faktor. Vind nou sy maat: ' + v + ' × ? = ' + n\"},\"pair\":{\"__fn\":\"(a, b, n) => '\\\\'n Paar! ' + a + ' × ' + b + ' = ' + n\"},\"self\":{\"__fn\":\"(v, n) => v + ' × ' + v + ' = ' + n + '. Hierdie faktor is sy eie maat.'\"},\"more\":{\"__fn\":\"k => k === 1 ? 'Daar is nog 1 faktor om te vind.' : 'Daar is nog ' + k + ' faktore om te vind.'\"},\"good\":{\"__fn\":\"(n, k) => 'Jy het al ' + k + ' faktore gevind. ' + n + ' is ' + (k === 2 ? '\\\\'n priemgetal.' : '\\\\'n saamgestelde getal.')\"}}), document.getElementById('g7-s202')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Moenie hulle verwar nie: faktore is klein en daar is net 'n paar. Veelvoude is groot en hou nooit op nie.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Watter getal is 'n priemgetal?",
     "options": [
      "1",
      "27",
      "29",
      "51"
     ],
     "answer": 2,
     "topic": "Faktore en priemgetalle"
    },
    {
     "type": "input",
     "text": "Hoeveel faktore het 20?",
     "answer": "6",
     "topic": "Faktore en priemgetalle"
    },
    {
     "type": "mc",
     "text": "Watter getal is 'n faktor van 345?",
     "options": [
      "4",
      "5",
      "2",
      "10"
     ],
     "answer": 1,
     "topic": "Faktore en priemgetalle"
    },
    {
     "type": "input",
     "text": "Vind die ontbrekende faktor: 7 × □ = 154",
     "answer": "22",
     "topic": "Faktore en priemgetalle"
    },
    {
     "type": "input",
     "text": "Wat is die grootste priemgetal kleiner as 60?",
     "answer": "59",
     "topic": "Faktore en priemgetalle"
    },
    {
     "type": "mc",
     "text": "Hoekom is 87 nie 'n priemgetal nie?",
     "options": [
      "Dit is onewe.",
      "3 is 'n faktor van 87.",
      "7 is 'n faktor van 87.",
      "Dit is groter as 50."
     ],
     "answer": 1,
     "topic": "Faktore en priemgetalle"
    },
    {
     "type": "input",
     "text": "Twee priemgetalle se som is 25. Wat is die groter een?",
     "answer": "23",
     "topic": "Faktore en priemgetalle"
    },
    {
     "type": "input",
     "text": "48 stoele moet in gelyke rye staan. Daar moet meer as 3 rye en meer as 3 stoele in 'n ry wees. Op hoeveel maniere kan jy dit doen? (4 rye van 12 en 12 rye van 4 is twee maniere.)",
     "answer": "4",
     "topic": "Faktore en priemgetalle"
    }
   ]
  },
  {
   "id": 203,
   "chapter": 2,
   "name": "Priemfaktore",
   "fullName": "Skryf 'n getal as 'n produk van priemfaktore",
   "lesson": {
    "heading": "Skryf 'n getal as 'n produk van priemfaktore",
    "sub": "Hoofstuk 2 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/tree.webp\" srcset=\"/assets/stickers/tree@2x.webp 2x\" alt=\"\"><p>Elke saamgestelde getal word uit priemgetalle gebou, net soos elke woord uit letters gebou word. En daar is net <strong>een</strong> manier om elke getal te bou: 60 is altyd 2 × 2 × 3 × 5.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die priemleer</div><p>Hou aan deel deur 'n priemgetal totdat jy 1 bereik. Begin met die kleinste priemgetal wat werk.<table style=\"border-collapse:collapse;margin:8px 0;font-size:19px\"><tr><td style=\"border-right:2.5px solid currentColor;padding:2px 12px;font-weight:800;color:#f59e0b;text-align:right\">2</td><td style=\"padding:2px 12px;text-align:right\">140</td></tr><tr><td style=\"border-right:2.5px solid currentColor;padding:2px 12px;font-weight:800;color:#f59e0b;text-align:right\">2</td><td style=\"padding:2px 12px;text-align:right\">70</td></tr><tr><td style=\"border-right:2.5px solid currentColor;padding:2px 12px;font-weight:800;color:#f59e0b;text-align:right\">5</td><td style=\"padding:2px 12px;text-align:right\">35</td></tr><tr><td style=\"border-right:2.5px solid currentColor;padding:2px 12px;font-weight:800;color:#f59e0b;text-align:right\">7</td><td style=\"padding:2px 12px;text-align:right\">7</td></tr><tr><td style=\"border-right:2.5px solid currentColor\"></td><td style=\"padding:2px 12px;text-align:right\">1</td></tr></table>140 = 2 × 2 × 5 × 7<br>Die <strong>priemfaktore</strong> van 140 is 2, 5 en 7.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n 3-syfergetal: 378</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><table style=\"border-collapse:collapse;margin:8px 0;font-size:19px\"><tr><td style=\"border-right:2.5px solid currentColor;padding:2px 12px;font-weight:800;color:#f59e0b;text-align:right\">2</td><td style=\"padding:2px 12px;text-align:right\">378</td></tr><tr><td style=\"border-right:2.5px solid currentColor;padding:2px 12px;font-weight:800;color:#f59e0b;text-align:right\">3</td><td style=\"padding:2px 12px;text-align:right\">189</td></tr><tr><td style=\"border-right:2.5px solid currentColor;padding:2px 12px;font-weight:800;color:#f59e0b;text-align:right\">3</td><td style=\"padding:2px 12px;text-align:right\">63</td></tr><tr><td style=\"border-right:2.5px solid currentColor;padding:2px 12px;font-weight:800;color:#f59e0b;text-align:right\">3</td><td style=\"padding:2px 12px;text-align:right\">21</td></tr><tr><td style=\"border-right:2.5px solid currentColor;padding:2px 12px;font-weight:800;color:#f59e0b;text-align:right\">7</td><td style=\"padding:2px 12px;text-align:right\">7</td></tr><tr><td style=\"border-right:2.5px solid currentColor\"></td><td style=\"padding:2px 12px;text-align:right\">1</td></tr></table></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Dit is ewe, so begin met 2. 378 ÷ 2 = 189</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>1 + 8 + 9 = 18, so 3 gaan in 189 in. Hou aan met 3.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>378 = 2 × 3 × 3 × 3 × 7. Die priemfaktore is 2, 3 en 7.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Faktore is nie dieselfde as priemfaktore nie</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Al die faktore van 12: 1; 2; 3; 4; 6; 12</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Die priemfaktore van 12: net 2 en 3</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>12 as 'n produk van priemfaktore: 12 = 2 × 2 × 3</span></div></div><div class=\"g4-sim\" id=\"g7-s203\"><h4>🎮 Priemleer</h4><p class=\"how\">Kies 'n priemgetal om deur te deel. Klim af totdat jy 1 bereik.</p><table data-k=\"tb\" style=\"border-collapse:collapse;font-size:22px;margin:6px 0\"></table><div class=\"g4-row\"><button class=\"g4-btn\" data-p=\"2\" style=\"min-width:56px\">÷ 2</button><button class=\"g4-btn\" data-p=\"3\" style=\"min-width:56px\">÷ 3</button><button class=\"g4-btn\" data-p=\"5\" style=\"min-width:56px\">÷ 5</button><button class=\"g4-btn\" data-p=\"7\" style=\"min-width:56px\">÷ 7</button><button class=\"g4-btn\" data-p=\"11\" style=\"min-width:56px\">÷ 11</button><button class=\"g4-btn\" data-p=\"13\" style=\"min-width:56px\">÷ 13</button><button class=\"g4-btn ghost\" data-k=\"back\">Stap terug</button></div><div class=\"g4-big\" data-k=\"prod\" style=\"font-size:22px\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const tb = q(root, 'tb'), out = q(root, 'out'), prod = q(root, 'prod'); let n = 140, cur = 140, P = [], last = 0;\n  function draw() { let c = n, h = ''; P.forEach(p => { h += '<tr><td style=\"border-right:2.5px solid currentColor;padding:3px 12px;color:#f59e0b;font-weight:800;text-align:right\">' + p + '</td><td style=\"padding:3px 12px;text-align:right\">' + c + '</td></tr>'; c /= p; }); h += '<tr><td style=\"border-right:2.5px solid currentColor;padding:3px 12px;text-align:right\">' + (c === 1 ? '' : '?') + '</td><td style=\"padding:3px 12px;font-weight:800;text-align:right\">' + c + '</td></tr>'; tb.innerHTML = h; cur = c; prod.innerHTML = P.length ? n + ' = ' + P.join(' × ') + (c > 1 ? ' × ' + c : '') : '&nbsp;'; }\n  function fresh() { const pr = [2, 2, 2, 3, 3, 5, 7, 11, 13]; do { n = 1; while (n < 60) n *= pr[rnd(0, 8)]; } while (n > 900 || n === last); last = n; P = []; draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'new') return fresh();\n    if (t.dataset.k === 'back') { P.pop(); draw(); out.className = 'g4-out'; out.innerHTML = L.ask; return; }\n    const p = +t.dataset.p; if (!p || cur === 1) return;\n    if (cur % p) { out.className = 'g4-out bad'; out.innerHTML = L.bad(cur, p, p === 2 ? 0 : p === 3 ? 1 : p === 5 ? 2 : 3); return; }\n    P.push(p); draw(); out.className = 'g4-out' + (cur === 1 ? ' good' : ''); out.innerHTML = cur === 1 ? L.good(n, [...new Set(P)].sort((a, b) => a - b).join('; ')) : L.next(cur);\n  });\n  fresh();\n})(__rev({\"tests\":[\"dit is nie ewe nie\",\"sy syfers se som is nie 'n veelvoud van 3 nie\",\"dit eindig nie op 0 of 5 nie\",\"daar is 'n res\"],\"ask\":\"Watter priemgetal gaan daarin?\",\"bad\":{\"__fn\":\"function (n, p, i) { return p + ' gaan nie in ' + n + ' in nie: ' + this.tests[i] + '.'; }\"},\"next\":{\"__fn\":\"n => 'Goed. Breek nou ' + n + ' op.'\"},\"good\":{\"__fn\":\"(n, p) => 'Jy het 1 bereik! Die priemfaktore van ' + n + ': ' + p + '.'\"}}), document.getElementById('g7-s203')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Toets jou werk: vermenigvuldig al die priemgetalle. Jy moet weer die getal kry waarmee jy begin het.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Watter een is 30 geskryf as 'n produk van priemfaktore?",
     "options": [
      "2 × 3 × 5",
      "5 × 6",
      "3 × 10",
      "1 × 30"
     ],
     "answer": 0,
     "topic": "Priemfaktore"
    },
    {
     "type": "input",
     "text": "Watter getal is 2 × 2 × 3 × 7?",
     "answer": "84",
     "topic": "Priemfaktore"
    },
    {
     "type": "input",
     "text": "Voltooi: 90 = 2 × 3 × 3 × □",
     "answer": "5",
     "topic": "Priemfaktore"
    },
    {
     "type": "input",
     "text": "Wat is die grootste priemfaktor van 84?",
     "answer": "7",
     "topic": "Priemfaktore"
    },
    {
     "type": "mc",
     "text": "Wat is die priemfaktore van 225?",
     "options": [
      "2 en 5",
      "9 en 25",
      "3, 5 en 15",
      "3 en 5"
     ],
     "answer": 3,
     "topic": "Priemfaktore"
    },
    {
     "type": "input",
     "text": "Skryf 462 as 'n produk van priemfaktore. Wat is sy grootste priemfaktor?",
     "answer": "11",
     "topic": "Priemfaktore"
    },
    {
     "type": "input",
     "text": "Hoeveel verskillende priemfaktore het 360?",
     "answer": "3",
     "topic": "Priemfaktore"
    },
    {
     "type": "input",
     "text": "Wat is die kleinste getal wat 2, 3, 5 en 7 as faktore het?",
     "answer": "210",
     "topic": "Priemfaktore"
    }
   ]
  },
  {
   "id": 204,
   "chapter": 2,
   "name": "GGF en KGV",
   "fullName": "GGF en KGV met priemfaktore",
   "lesson": {
    "heading": "GGF en KGV met priemfaktore",
    "sub": "Hoofstuk 2 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/orange.webp\" srcset=\"/assets/stickers/orange@2x.webp 2x\" alt=\"\"><p>Jy het 60 lemoene en 84 appels. Jy wil vrugtesakkies pak wat almal presies dieselfde is, met niks oor nie. Wat is die grootste getal sakkies wat jy kan maak?</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die grootste gemene faktor (GGF)</div><p>Die GGF is die grootste getal wat in <strong>albei</strong> getalle ingaan.<br>60 = 2 × 2 × 3 × 5<br>84 = 2 × 2 × 3 × 7<svg viewBox=\"0 0 400 176\" style=\"width:100%;max-width:400px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><ellipse cx=\"150\" cy=\"96\" rx=\"118\" ry=\"72\" fill=\"#f59e0b\" fill-opacity=\".2\" stroke=\"currentColor\" stroke-width=\"2.5\"/><ellipse cx=\"250\" cy=\"96\" rx=\"118\" ry=\"72\" fill=\"#38bdf8\" fill-opacity=\".2\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"60\" y=\"20\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">60</text><text x=\"340\" y=\"20\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">84</text><text x=\"82\" y=\"92\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">5</text><text x=\"200\" y=\"66\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">2</text><text x=\"200\" y=\"92\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">2</text><text x=\"200\" y=\"118\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">3</text><text x=\"318\" y=\"92\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">7</text></svg>Die priemfaktore wat hulle deel, is in die middel: GGF = 2 × 2 × 3 = 12.<br>Jy kan 12 sakkies maak, elk met 5 lemoene en 7 appels.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die KGV uit dieselfde prentjie</div><p>Vermenigvuldig <strong>alles</strong> in die prentjie, elke getal een keer:<br>KGV = 5 × 2 × 2 × 3 × 7 = 420</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Drie getalle: die GGF van 120, 300 en 900</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>120 = 2 × 2 × 2 × 3 × 5</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>300 = 2 × 2 × 3 × 5 × 5</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>900 = 2 × 2 × 3 × 3 × 5 × 5</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Al drie het 2 × 2 × 3 × 5, so die GGF is 60.</span></div></div><div class=\"g4-sim\" id=\"g7-s204\"><h4>🎮 Deel die priemgetalle</h4><p class=\"how\">Die middel bevat die priemfaktore wat albei getalle het.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const P = [2, 2, 3, 3, 5, 7], pick = k => Array.from({ length: k }, () => P[rnd(0, 5)]).sort((x, y) => x - y), m = s => s.reduce((x, y) => x * y, 1); let a, b, c, t = 0; do { b = pick(rnd(1, 3)); a = pick(rnd(1, 2)); c = pick(rnd(1, 2)); } while ((a.some(x => c.includes(x)) || m(a) * m(b) > 240 || m(c) * m(b) > 240 || m(a) * m(b) * m(c) > 2000 || m(a) === m(c)) && t++ < 500); return { k: m(a) * m(b) + '-' + m(c) * m(b), a, b, c, A: m(a) * m(b), B: m(c) * m(b), w: [m(b) * 100, m(a) * m(b) * m(c) * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"venn\":{\"__fn\":\"(A, B, a, b, c, w) => { const col = (x, s) => s.map((t, i) => '<text x=\\\"' + x + '\\\" y=\\\"' + (92 - (s.length - 1) * 13 + i * 26) + '\\\" font-size=\\\"20\\\" font-weight=\\\"800\\\" text-anchor=\\\"middle\\\" fill=\\\"currentColor\\\">' + t + '</text>').join(''); return '<svg viewBox=\\\"0 0 400 176\\\" style=\\\"width:100%;max-width:' + (w || 400) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\"><ellipse cx=\\\"150\\\" cy=\\\"96\\\" rx=\\\"118\\\" ry=\\\"72\\\" fill=\\\"#f59e0b\\\" fill-opacity=\\\".2\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\"/><ellipse cx=\\\"250\\\" cy=\\\"96\\\" rx=\\\"118\\\" ry=\\\"72\\\" fill=\\\"#38bdf8\\\" fill-opacity=\\\".2\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\"/><text x=\\\"60\\\" y=\\\"20\\\" font-size=\\\"20\\\" font-weight=\\\"800\\\" text-anchor=\\\"middle\\\" fill=\\\"currentColor\\\">' + A + '</text><text x=\\\"340\\\" y=\\\"20\\\" font-size=\\\"20\\\" font-weight=\\\"800\\\" text-anchor=\\\"middle\\\" fill=\\\"currentColor\\\">' + B + '</text>' + col(82, a) + col(200, b) + col(318, c) + '</svg>'; }\"},\"show\":{\"__fn\":\"(d, L) => L.venn(d.A, d.B, d.a, d.b, d.c) + L.inp(0, L.f(0, d.A, d.B)) + L.inp(1, L.f(1, d.A, d.B))\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? (d.b.length === 1 ? L.f(5, d.b[0]) : L.f(2, d.b.join(' × '))) : L.f(3, [...d.a, ...d.b, ...d.c].join(' × '))\"},\"ok\":{\"__fn\":\"(d, L) => L.f(4, d.w[0] / 100, d.w[1] / 100)\"},\"ask\":\"Gebruik die priemfaktore in die prentjie.\",\"t\":[\"GGF van {0} en {1} =\",\"KGV van {0} en {1} =\",\"Vir die GGF vermenigvuldig net die getalle in die middel: {0}.\",\"Vir die KGV vermenigvuldig alles een keer: {0}.\",\"Reg! GGF {0} en KGV {1}.\",\"Vir die GGF kyk net na die middel. Daar is net een getal: {0}.\"]}), document.getElementById('g7-s204')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Faktorvrae gaan oor gelyke stukke sny. Veelvoudvrae gaan oor dinge wat weer op dieselfde tyd gebeur.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Wat is die GGF van 18 en 30?",
     "answer": "6",
     "topic": "GGF en KGV"
    },
    {
     "type": "mc",
     "text": "Twee getalle is 2 × 3 × 5 en 2 × 5 × 7. Wat is hulle GGF?",
     "options": [
      "210",
      "2",
      "10",
      "21"
     ],
     "answer": 2,
     "topic": "GGF en KGV"
    },
    {
     "type": "input",
     "text": "Twee getalle is 2 × 3 × 5 en 2 × 5 × 7. Wat is hulle KGV?",
     "answer": "210",
     "topic": "GGF en KGV"
    },
    {
     "type": "input",
     "text": "Wat is die GGF van 48 en 180?",
     "answer": "12",
     "topic": "GGF en KGV"
    },
    {
     "type": "mc",
     "text": "Wat is die GGF van 8 en 15?",
     "options": [
      "2",
      "120",
      "1",
      "0"
     ],
     "answer": 2,
     "topic": "GGF en KGV"
    },
    {
     "type": "input",
     "text": "Toue van 168 cm en 120 cm moet in gelyke stukke gesny word, met niks oor nie. Hoe lank kan die stukke hoogstens wees (in cm)?",
     "answer": "24",
     "altAnswers": [
      "24 cm"
     ],
     "topic": "GGF en KGV"
    },
    {
     "type": "input",
     "text": "Een atleet neem 90 sekondes vir 'n rondte en 'n ander neem 72 sekondes. Hulle begin saam. Na hoeveel sekondes is hulle weer saam by die begin?",
     "answer": "360",
     "topic": "GGF en KGV"
    },
    {
     "type": "input",
     "text": "Die GGF van twee getalle is 6 en hulle KGV is 60. Een getal is 12. Wat is die ander een?",
     "answer": "30",
     "topic": "GGF en KGV"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 2,
  "chapterName": "Veelvoude, Faktore en Priemgetalle",
  "topics": [
   {
    "name": "Veelvoude en die KGV",
    "questions": [
     {
      "num": "1",
      "text": "Skryf die eerste vyf veelvoude van:",
      "parts": [
       {
        "label": "a)",
        "text": "13",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "125",
        "marks": 1
       }
      ]
     },
     {
      "num": "2",
      "text": "Vind die KGV van:",
      "parts": [
       {
        "label": "a)",
        "text": "9 en 12",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "7 en 11",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "16 en 24",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "5, 8 en 10",
        "marks": 2
       }
      ]
     },
     {
      "num": "3",
      "text": "Bus A vertrek elke 15 minute en Bus B elke 40 minute. Albei vertrek om 06:00. Wanneer vertrek hulle weer saam?",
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
    "name": "Faktore en priemgetalle",
    "questions": [
     {
      "num": "4",
      "text": "Skryf al die faktore neer van:",
      "parts": [
       {
        "label": "a)",
        "text": "36",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "53",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "140",
        "marks": 3
       }
      ]
     },
     {
      "num": "5",
      "text": "Priem, saamgesteld of nie een van die twee nie?",
      "parts": [
       {
        "label": "a)",
        "text": "1",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "2",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "77",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "97",
        "marks": 1
       }
      ]
     },
     {
      "num": "6",
      "text": "Skryf al die priemgetalle tussen 50 en 80 neer.",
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
    "name": "Priemfaktore",
    "questions": [
     {
      "num": "7",
      "text": "Skryf as 'n produk van priemfaktore. Gebruik 'n leer.",
      "parts": [
       {
        "label": "a)",
        "text": "72",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "150",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "495",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "792",
        "marks": 3
       }
      ]
     },
     {
      "num": "8",
      "text": "Neo skryf: 120 = 2 × 5 × 12. Hoekom is dit nie 'n produk van priemfaktore nie? Skryf dit reg.",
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
    "name": "GGF en KGV",
    "questions": [
     {
      "num": "9",
      "text": "Gebruik priemfaktore om die GGF en die KGV te vind.",
      "parts": [
       {
        "label": "a)",
        "text": "24 en 36",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "45 en 75",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "110 en 154",
        "marks": 3
       }
      ]
     },
     {
      "num": "10",
      "text": "'n Vloer is 420 cm lank en 300 cm breed. Dit moet met vierkantige teëls van dieselfde grootte bedek word. Geen teël mag gesny word nie.",
      "parts": [
       {
        "label": "a)",
        "text": "Wat is die grootste teël wat jy kan gebruik?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Hoeveel van hierdie teëls het jy nodig?",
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
  "chapterName": "Hoofstuk 2 — Veelvoude, Faktore en Priemgetalle",
  "topics": [
   {
    "name": "Veelvoude en die KGV",
    "answers": [
     {
      "num": "Q1a",
      "ans": "13; 26; 39; 52; 65",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "125; 250; 375; 500; 625",
      "note": ""
     },
     {
      "num": "Q2a",
      "ans": "36",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "77",
      "note": "7 × 11 = 77"
     },
     {
      "num": "Q2c",
      "ans": "48",
      "note": ""
     },
     {
      "num": "Q2d",
      "ans": "40",
      "note": ""
     },
     {
      "num": "Q3",
      "ans": "08:00",
      "note": "KGV = 120 minute = 2 uur"
     }
    ]
   },
   {
    "name": "Faktore en priemgetalle",
    "answers": [
     {
      "num": "Q4a",
      "ans": "1; 2; 3; 4; 6; 9; 12; 18; 36",
      "note": ""
     },
     {
      "num": "Q4b",
      "ans": "1; 53",
      "note": ""
     },
     {
      "num": "Q4c",
      "ans": "1; 2; 4; 5; 7; 10; 14; 20; 28; 35; 70; 140",
      "note": ""
     },
     {
      "num": "Q5a",
      "ans": "nie een van die twee nie",
      "note": "Dit het net een faktor."
     },
     {
      "num": "Q5b",
      "ans": "priem",
      "note": ""
     },
     {
      "num": "Q5c",
      "ans": "saamgesteld",
      "note": "7 × 11 = 77"
     },
     {
      "num": "Q5d",
      "ans": "priem",
      "note": ""
     },
     {
      "num": "Q6",
      "ans": "53; 59; 61; 67; 71; 73; 79",
      "note": ""
     }
    ]
   },
   {
    "name": "Priemfaktore",
    "answers": [
     {
      "num": "Q7a",
      "ans": "2 × 2 × 2 × 3 × 3",
      "note": "2 × 2 × 2 × 3 × 3 = 72"
     },
     {
      "num": "Q7b",
      "ans": "2 × 3 × 5 × 5",
      "note": "2 × 3 × 5 × 5 = 150"
     },
     {
      "num": "Q7c",
      "ans": "3 × 3 × 5 × 11",
      "note": "3 × 3 × 5 × 11 = 495"
     },
     {
      "num": "Q7d",
      "ans": "2 × 2 × 2 × 3 × 3 × 11",
      "note": "2 × 2 × 2 × 3 × 3 × 11 = 792"
     },
     {
      "num": "Q8",
      "ans": "2 × 2 × 2 × 3 × 5",
      "note": "12 is nie 'n priemgetal nie: 12 = 2 × 2 × 3."
     }
    ]
   },
   {
    "name": "GGF en KGV",
    "answers": [
     {
      "num": "Q9a",
      "ans": "GGF 12; KGV 72",
      "note": ""
     },
     {
      "num": "Q9b",
      "ans": "GGF 15; KGV 225",
      "note": ""
     },
     {
      "num": "Q9c",
      "ans": "GGF 22; KGV 770",
      "note": "110 = 2 × 5 × 11; 154 = 2 × 7 × 11"
     },
     {
      "num": "Q10a",
      "ans": "60 cm × 60 cm",
      "note": "GGF = 2 × 2 × 3 × 5 = 60"
     },
     {
      "num": "Q10b",
      "ans": "35",
      "note": "7 × 5 = 35"
     }
    ]
   }
  ]
 }
});
