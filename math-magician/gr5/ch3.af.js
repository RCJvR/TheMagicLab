// Math Magician — Grade 5, Chapter 3 (Vermenigvuldiging en Deling) — Afrikaans
// Generated from one bilingual source (scripts/math-gr5/gen_ch3.js); edit both languages there.
MathMagician.registerChapter(3, {
 "topics": [
  {
   "id": 301,
   "chapter": 3,
   "name": "Vermenigvuldig met nulle",
   "fullName": "Vermenigvuldig met veelvoude van 10, 100 en 1 000",
   "lesson": {
    "heading": "Vermenigvuldig met veelvoude van 10, 100 en 1 000",
    "sub": "Hoofstuk 3 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/bee.webp\" srcset=\"/assets/stickers/bee@2x.webp 2x\" alt=\"\"><p>'n Korf het 7&nbsp;000 bye. Ses korwe het <strong>6 × 7&nbsp;000</strong> bye. Jy kan dit in jou kop uitwerk: <strong>42&nbsp;000</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Vermenigvuldig met 10, 100, 1 000 en 10 000</div><p>As jy met 10 vermenigvuldig, skuif elke syfer een plek na links, en 'n 0 vul die ene-plek. Met 100 skuif die syfers twee plekke, met 1&nbsp;000 drie plekke en met 10&nbsp;000 vier plekke: <span class=\"math\">7 × 10 = 70</span>, <span class=\"math\">7 × 100 = 700</span>, <span class=\"math\">7 × 1&nbsp;000 = 7&nbsp;000</span>, <span class=\"math\">7 × 10&nbsp;000 = 70&nbsp;000</span>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Veelvoude van 10, 100 en 1 000</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">6 × 4&nbsp;000</span>: <span class=\"math\">6 × 4 = 24</span>, en 4&nbsp;000 het 3 nulle → <strong>24&nbsp;000</strong></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">30 × 40</span>: <span class=\"math\">3 × 4 = 12</span>, en daar is altesaam 2 nulle → <strong>1&nbsp;200</strong></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Verdubbel en halveer: <span class=\"math\">25 × 16 = 50 × 8 = 100 × 4 = 400</span></span></div></div><div class=\"g4-sim\" id=\"g5-s301\"><h4>🎮 Nulmasjien</h4><p class=\"how\">Vermenigvuldig die syfers wat nie nul is nie, tel dan die nulle en sit hulle almal terug.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:28px\"></div><div class=\"g4-row\"><input class=\"g4-input\" data-k=\"ans\" inputmode=\"numeric\" aria-label=\"antwoord\" style=\"width:160px\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const task = q(root, 'task'), inp = q(root, 'ans'), out = q(root, 'out');\n  let a = 0, b = 0, da = 0, db = 0, za = 0, zb = 0;\n  function fresh() {\n    da = rnd(2, 9); db = rnd(2, 9);\n    if (Math.random() < 0.5) { za = 0; zb = rnd(1, 4); } else { za = rnd(1, 2); zb = rnd(1, 3); }\n    a = da * Math.pow(10, za); b = db * Math.pow(10, zb);\n    task.textContent = fmt(a) + ' × ' + fmt(b) + ' = ?';\n    inp.value = ''; out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const v = num(inp.value), ans = a * b;\n    if (v === null) return;\n    out.className = 'g4-out ' + (v === ans ? 'good' : 'bad');\n    out.innerHTML = L.res(v === ans, da + ' × ' + db + ' = ' + da * db, za + zb, fmt(ans));\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });\n  fresh();\n})(__rev({\"ask\":\"Tik die antwoord en tik op Toets.\",\"res\":{\"__fn\":\"(ok, core, z, ans) => (ok ? 'Reg! ' : 'Nie heeltemal nie. ') + 'Eers ' + core + ', sit dan die ' + z + (z === 1 ? ' nul' : ' nulle') + ' terug: <b>' + ans + '</b>.'\"}}), document.getElementById('g5-s301')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Pas op as die syfers self 'n 0 maak: <span class=\"math\">50 × 600</span> → <span class=\"math\">5 × 6 = 30</span>, plus 3 nulle → 30&nbsp;000 (vier nulle in die antwoord).</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "8 × 1 000 = ?",
     "answer": "8 000",
     "topic": "Vermenigvuldig met nulle"
    },
    {
     "type": "input",
     "text": "9 × 3 000 = ?",
     "answer": "27 000",
     "topic": "Vermenigvuldig met nulle"
    },
    {
     "type": "input",
     "text": "20 × 70 = ?",
     "answer": "1 400",
     "topic": "Vermenigvuldig met nulle"
    },
    {
     "type": "input",
     "text": "9 × 70 000 = ?",
     "answer": "630 000",
     "topic": "Vermenigvuldig met nulle"
    },
    {
     "type": "mc",
     "text": "Watter een is gelyk aan 40 × 500?",
     "options": [
      "20 000",
      "200 000",
      "4 500",
      "2 000"
     ],
     "answer": 0,
     "topic": "Vermenigvuldig met nulle"
    },
    {
     "type": "input",
     "text": "450 × 10 = ?",
     "answer": "4 500",
     "topic": "Vermenigvuldig met nulle"
    },
    {
     "type": "input",
     "text": "Verdubbel en halveer om 45 × 16 uit te werk.",
     "answer": "720",
     "topic": "Vermenigvuldig met nulle"
    },
    {
     "type": "input",
     "text": "'n Doos hou 200 potlode. Hoeveel potlode is daar in 30 dose?",
     "answer": "6 000",
     "topic": "Vermenigvuldig met nulle"
    }
   ]
  },
  {
   "id": 302,
   "chapter": 3,
   "name": "Veelvoude en faktore",
   "fullName": "Veelvoude en faktore van 2-syfergetalle",
   "lesson": {
    "heading": "Veelvoude en faktore van 2-syfergetalle",
    "sub": "Hoofstuk 3 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/nest-eggs.webp\" srcset=\"/assets/stickers/nest-eggs@2x.webp 2x\" alt=\"\"><p>Kan 24 eiers in gelyke rye gepak word? In rye van 6, ja: 4 rye. In rye van 5, nee: 4 eiers bly oor. Dus is 6 'n <strong>faktor</strong> van 24, en 5 nie.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Veelvoude en faktore</div><p>Die <strong>veelvoude</strong> van 12 is die antwoorde in die 12-maaltafel: 12, 24, 36, 48, 60, … 'n <strong>Faktor</strong> deel in 'n getal sonder dat iets oorbly. 6 is 'n faktor van 24, want <span class=\"math\">24 ÷ 6 = 4</span>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vind al die faktore van 24 in pare</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">1 × 24</span>, <span class=\"math\">2 × 12</span>, <span class=\"math\">3 × 8</span>, <span class=\"math\">4 × 6</span>. 5 werk nie, en ná 4 × 6 herhaal die pare.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Dus is die faktore van 24 <strong>1, 2, 3, 4, 6, 8, 12 en 24</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Gemeenskaplike veelvoud: 24 is 'n veelvoud van sowel 6 as 8 (en die kleinste een).</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Faktore van 16, en gemeenskaplike faktore van 16 en 24</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Die pare vir 16 is <span class=\"math\">1 × 16</span>, <span class=\"math\">2 × 8</span> en <span class=\"math\">4 × 4</span>. In 4 × 4 word die 4 twee keer gebruik, maar ons tel dit <strong>een keer</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>So 16 het 5 faktore: <strong>1, 2, 4, 8 en 16</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>'n <strong>Gemeenskaplike faktor</strong> is in albei lyste. Die faktore van 24 is 1, 2, 3, 4, 6, 8, 12 en 24, so die gemeenskaplike faktore van 16 en 24 is <strong>1, 2, 4 en 8</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s302\"><h4>🎮 Faktorreghoeke</h4><p class=\"how\">Pak die kolletjies in rye van dieselfde lengte. As hulle 'n volle reghoek maak sonder dat een oorbly, is die rylengte 'n faktor.</p><p class=\"g4-big\" data-k=\"task\" style=\"font-size:22px;margin:4px 0\"></p><div class=\"g4-row\"><input class=\"g4-input\" data-k=\"w\" inputmode=\"numeric\" aria-label=\"rylengte\" style=\"width:90px\"><button class=\"g4-btn\" data-k=\"try\">Probeer</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 60\" role=\"img\" aria-label=\"kolletjies\"></svg></div><p data-k=\"found\" style=\"font-size:19px;margin:6px 0;min-height:26px\"></p><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const svg = q(root, 'svg'), inp = q(root, 'w'), out = q(root, 'out'), found = q(root, 'found'), task = q(root, 'task');\n  const POOL = [12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 54, 60];\n  let n = 12, pairs = [], got = new Set();\n  function fresh() {\n    n = POOL[rnd(0, POOL.length - 1)];\n    pairs = []; for (let w = 1; w * w <= n; w++) if (n % w === 0) pairs.push(w);\n    got = new Set(); task.textContent = L.task(n); found.textContent = ''; svg.innerHTML = ''; inp.value = '';\n    out.className = 'g4-out'; out.innerHTML = L.ask(pairs.length);\n  }\n  function draw(w) {\n    const rows = Math.ceil(n / w), cols = w, gap = Math.min(30, 380 / Math.max(cols, 1), 200 / rows), r = Math.max(2.5, gap * 0.36);\n    let h = '';\n    for (let i = 0; i < n; i++) {\n      const x = 10 + gap / 2 + (i % cols) * gap, y = 10 + gap / 2 + Math.floor(i / cols) * gap;\n      const lone = n % w && Math.floor(i / cols) === rows - 1;\n      h += '<circle cx=\"' + x + '\" cy=\"' + y + '\" r=\"' + r + '\" fill=\"' + (lone ? '#f43f5e' : '#9ed43c') + '\"/>';\n    }\n    svg.setAttribute('viewBox', '0 0 400 ' + Math.max(60, rows * gap + 20));\n    svg.innerHTML = h;\n  }\n  function tryW() {\n    const w = num(inp.value);\n    if (w === null || w < 1 || w > n) { out.className = 'g4-out bad'; out.innerHTML = L.range(n); return; }\n    draw(w);\n    if (n % w) { out.className = 'g4-out bad'; out.innerHTML = L.no(w, Math.floor(n / w), n % w); return; }\n    const small = Math.min(w, n / w); got.add(small);\n    found.innerHTML = pairs.filter(p => got.has(p)).map(p => p + ' × ' + n / p).join('; ');\n    out.className = 'g4-out good';\n    out.innerHTML = got.size === pairs.length ? L.all(n, pairs.flatMap(p => p * p === n ? [p] : [p, n / p]).sort((x, y) => x - y).join(', ')) : L.yes(w, n / w, pairs.length - got.size);\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'try') tryW(); else if (t.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) tryW(); });\n  fresh();\n})(__rev({\"task\":{\"__fn\":\"n => 'Vind al die faktorpare van ' + n + '.'\"},\"ask\":{\"__fn\":\"c => 'Tik \\\\'n rylengte en tik op Probeer. ' + c + ' faktorpare is weggesteek.'\"},\"range\":{\"__fn\":\"n => 'Kies \\\\'n getal van 1 tot ' + n + '.'\"},\"no\":{\"__fn\":\"(w, r, left) => 'Rye van ' + w + ' laat ' + left + ' kolletjie' + (left === 1 ? '' : 's') + ' oor (rooi). ' + w + ' is nie \\\\'n faktor nie.'\"},\"yes\":{\"__fn\":\"(w, h, k) => '\\\\'n Volle reghoek: ' + w + ' × ' + h + '. ' + (k ? 'Nog ' + k + ' paar' + (k === 1 ? '' : 'e') + ' om te vind.' : '')\"},\"all\":{\"__fn\":\"(n, list) => 'Jy het hulle almal gevind! Die faktore van ' + n + ' is <b>' + list + '</b>.'\"}}), document.getElementById('g5-s302')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>1 is 'n faktor van elke getal, en elke getal is 'n faktor (en 'n veelvoud) van homself.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Watter getal is 'n veelvoud van 7?",
     "options": [
      "72",
      "36",
      "54",
      "63"
     ],
     "answer": 3,
     "topic": "Veelvoude en faktore"
    },
    {
     "type": "input",
     "text": "Skryf die 4de veelvoud van 15.",
     "answer": "60",
     "topic": "Veelvoude en faktore"
    },
    {
     "type": "mc",
     "text": "Watter lys wys al die faktore van 18?",
     "options": [
      "2, 3, 6, 9",
      "1, 18",
      "1, 2, 3, 6, 9, 18",
      "1, 2, 3, 9, 18"
     ],
     "answer": 2,
     "topic": "Veelvoude en faktore"
    },
    {
     "type": "input",
     "text": "Hoeveel faktore het 36?",
     "answer": "9",
     "topic": "Veelvoude en faktore"
    },
    {
     "type": "mc",
     "text": "Watter getal is 'n faktor van 56?",
     "options": [
      "6",
      "7",
      "9",
      "5"
     ],
     "answer": 1,
     "topic": "Veelvoude en faktore"
    },
    {
     "type": "input",
     "text": "Wat is die grootste veelvoud van 9 wat kleiner as 100 is?",
     "answer": "99",
     "topic": "Veelvoude en faktore"
    },
    {
     "type": "input",
     "text": "Wat is die kleinste getal wat 'n veelvoud van sowel 6 as 9 is?",
     "answer": "18",
     "topic": "Veelvoude en faktore"
    },
    {
     "type": "mc",
     "text": "Thabo het 48 lekkers. Hy wil dieselfde getal lekkers in elke sakkie sit, sonder dat een oorbly. Watter sakkiegrootte werk?",
     "options": [
      "9 lekkers",
      "12 lekkers",
      "5 lekkers",
      "7 lekkers"
     ],
     "answer": 1,
     "topic": "Veelvoude en faktore"
    }
   ]
  },
  {
   "id": 303,
   "chapter": 3,
   "name": "2-syfer × 2-syfer",
   "fullName": "Vermenigvuldig 2-syfer- met 2-syfergetalle",
   "lesson": {
    "heading": "Vermenigvuldig 2-syfer- met 2-syfergetalle",
    "sub": "Hoofstuk 3 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/sa-flag.webp\" srcset=\"/assets/stickers/sa-flag@2x.webp 2x\" alt=\"\"><p>'n Skoolsaal het 34 rye met 26 stoele in elke ry. Hoeveel stoele? Breek die getalle op in <strong>tiene en ene</strong> en vermenigvuldig die dele.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Die oppervlakmodel: 34 × 26</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><table style=\"border-collapse:collapse;margin:8px 0;font-size:18px;text-align:center\" aria-label=\"34 × 26\"><tr><th></th><th style=\"padding:4px 10px\">30</th><th style=\"padding:4px 10px\">4</th></tr><tr><th style=\"padding:4px 8px\">20</th><td style=\"border:2px solid #9ed43c;padding:12px 18px\">600</td><td style=\"border:2px solid #9ed43c;padding:12px 14px\">80</td></tr><tr><th style=\"padding:4px 8px\">6</th><td style=\"border:2px solid #9ed43c;padding:8px 18px\">180</td><td style=\"border:2px solid #9ed43c;padding:8px 14px\">24</td></tr></table></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">600 + 180 + 80 + 24 = 884</span></span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Breek een getal op (die distributiewe eienskap)</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">34 × 26 = 34 × 20 + 34 × 6 = 680 + 204 = 884</span></span></div></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Eienskappe wat help</div><p>Die volgorde maak nie saak nie: <span class=\"math\">26 × 34 = 34 × 26</span>. Groepeer slim: <span class=\"math\">2 × 37 × 5 = 37 × (2 × 5) = 37 × 10 = 370</span>. As jy met 1 vermenigvuldig, verander niks: <span class=\"math\">1 × 58 = 58</span>.</p></div><div class=\"g4-sim\" id=\"g5-s303\"><h4>🎮 Oppervlakmodel</h4><p class=\"how\">Elke getal is opgebreek in tiene en ene. Vermenigvuldig om elke deel van die reghoek in te vul en tel dan die vier dele op.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:28px\"></div><div class=\"g4-stage\" data-k=\"svg\" style=\"padding:10px 6px\"></div><div class=\"g4-row\"><span style=\"font-size:20px\">Totaal =</span><input class=\"g4-input\" data-k=\"total\" inputmode=\"numeric\" aria-label=\"totaal\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const svg = q(root, 'svg'), out = q(root, 'out'), task = q(root, 'task');\n  let a = 0, b = 0, parts = [];\n  function fresh() {\n    do { a = rnd(12, 89); } while (a % 10 === 0);\n    do { b = rnd(12, 69); } while (b % 10 === 0);\n    const at = a - a % 10, au = a % 10, bt = b - b % 10, bu = b % 10;\n    parts = [at * bt, au * bt, at * bu, au * bu];\n    task.textContent = a + ' × ' + b;\n    // a rectangle split into four parts: the tens part is drawn wider than the units part\n    const cell = (i, big) => '<td style=\"padding:10px 4px;text-align:center;border:2px solid #9ed43c;background:rgba(158,212,60,' + (big ? 0.16 : 0.08) + ')\"><input class=\"g4-input\" data-i=\"' + i + '\" inputmode=\"numeric\" aria-label=\"' + L.part + ' ' + (i + 1) + '\" style=\"width:100%;max-width:110px;padding:6px 4px;font-size:20px;text-align:center\"></td>';\n    const lab = (v, st) => '<th style=\"font-size:22px;color:#fff;font-weight:800;' + st + '\">' + v + '</th>';\n    svg.innerHTML = '<table style=\"width:100%;max-width:440px;border-collapse:collapse;margin:0 auto;table-layout:fixed\"><colgroup><col style=\"width:44px\"><col style=\"width:56%\"><col></colgroup>' +\n      '<tr><th></th>' + lab(at, 'padding-bottom:6px') + lab(au, 'padding-bottom:6px') + '</tr>' +\n      '<tr style=\"height:110px\">' + lab(bt, '') + cell(0, 1) + cell(1, 0) + '</tr><tr style=\"height:70px\">' + lab(bu, '') + cell(2, 0) + cell(3, 1) + '</tr></table>';\n    q(root, 'total').value = '';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const ins = [...svg.querySelectorAll('input')];\n    let bad = -1;\n    ins.forEach((x, i) => { const ok = num(x.value) === parts[i]; x.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && bad < 0) bad = i; });\n    const tot = q(root, 'total'), tOk = num(tot.value) === a * b; tot.style.borderColor = tOk ? '#22c55e' : '#f43f5e';\n    const at = a - a % 10, au = a % 10, bt = b - b % 10, bu = b % 10, f = [[at, bt], [au, bt], [at, bu], [au, bu]];\n    if (bad >= 0) { out.className = 'g4-out bad'; out.innerHTML = L.part1(f[bad][0], f[bad][1], fmt(parts[bad])); }\n    else if (!tOk) { out.className = 'g4-out bad'; out.innerHTML = L.tot(parts.map(fmt).join(' + '), fmt(a * b)); }\n    else { out.className = 'g4-out good'; out.innerHTML = L.good(a, b, parts.map(fmt).join(' + '), fmt(a * b)); }\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();\n  });\n  fresh();\n})(__rev({\"part\":\"deel\",\"ask\":\"Vul al vier dele in, dan die totaal, en tik op Toets.\",\"part1\":{\"__fn\":\"(x, y, v) => 'Kyk weer na daardie deel: ' + x + ' × ' + y + ' = ' + v + '.'\"},\"tot\":{\"__fn\":\"(sum, v) => 'Die dele is reg. Tel hulle nou op: ' + sum + ' = ' + v + '.'\"},\"good\":{\"__fn\":\"(a, b, sum, v) => 'Reg! ' + a + ' × ' + b + ' = ' + sum + ' = <b>' + v + '</b>.'\"}}), document.getElementById('g5-s303')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Skat eers: 34 × 26 is omtrent 30 × 30 = 900, so 884 maak sin.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "23 × 12 = ?",
     "answer": "276",
     "topic": "2-syfer × 2-syfer"
    },
    {
     "type": "input",
     "text": "43 × 27 = ?",
     "answer": "1 161",
     "topic": "2-syfer × 2-syfer"
    },
    {
     "type": "input",
     "text": "45 × 30 = ?",
     "answer": "1 350",
     "topic": "2-syfer × 2-syfer"
    },
    {
     "type": "mc",
     "text": "Watter een wys 47 × 23 korrek opgebreek?",
     "options": [
      "47 × 20 + 47 × 3",
      "47 × 20 + 3",
      "40 × 20 + 7 × 3",
      "47 + 20 × 3"
     ],
     "answer": 0,
     "topic": "2-syfer × 2-syfer"
    },
    {
     "type": "input",
     "text": "68 × 54 = ?",
     "answer": "3 672",
     "topic": "2-syfer × 2-syfer"
    },
    {
     "type": "input",
     "text": "5 × 64 × 2 = ?",
     "answer": "640",
     "topic": "2-syfer × 2-syfer"
    },
    {
     "type": "mc",
     "text": "Watter een is die beste skatting vir 49 × 31?",
     "options": [
      "omtrent 15 000",
      "omtrent 800",
      "omtrent 150",
      "omtrent 1 500"
     ],
     "answer": 3,
     "topic": "2-syfer × 2-syfer"
    },
    {
     "type": "input",
     "text": "'n Bus het 52 sitplekke. Hoeveel mense kan 24 van hierdie busse vervoer?",
     "answer": "1 248",
     "topic": "2-syfer × 2-syfer"
    }
   ]
  },
  {
   "id": 304,
   "chapter": 3,
   "name": "Deling met res",
   "fullName": "Deel 3-syfer- deur 1-syfergetalle",
   "lesson": {
    "heading": "Deel 3-syfer- deur 1-syfergetalle",
    "sub": "Hoofstuk 3 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/pap-bowl.webp\" srcset=\"/assets/stickers/pap-bowl@2x.webp 2x\" alt=\"\"><p>'n Kok het 157 rolletjies om in sakkies van 4 te pak. Hoeveel vol sakkies, en hoeveel rolletjies bly oor? Deel: <strong>157 ÷ 4</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Deel deur stukke af te trek: 157 ÷ 4</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">4 × 30 = 120</span>, en <span class=\"math\">157 − 120 = 37</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">4 × 9 = 36</span>, en <span class=\"math\">37 − 36 = 1</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><span class=\"math\">30 + 9 = 39</span>, dus <span class=\"math\">157 ÷ 4 = 39</span> res <strong>1</strong></span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Breek die getal op: 648 ÷ 6</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><span class=\"math\">600 ÷ 6 = 100</span> en <span class=\"math\">48 ÷ 6 = 8</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">100 + 8 = 108</span></span></div></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Kontroleer met vermenigvuldiging</div><p>Vermenigvuldig die antwoord met die getal waardeur jy gedeel het en tel dan die res by: <span class=\"math\">39 × 4 + 1 = 156 + 1 = 157</span> ✓. Die res moet altyd <strong>kleiner</strong> wees as die getal waardeur jy deel.</p></div><div class=\"g4-sim\" id=\"g5-s304\"><h4>🎮 Kap Dit Op</h4><p class=\"how\">Deling is om gelyke groepe weg te neem. Trek eers groot stukke af (100 groepe, 10 groepe, …).</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:28px\"></div><p style=\"font-size:18px;margin:6px 0\">Oor: <span class=\"g4-big\" data-k=\"left\" style=\"font-size:26px;color:#d9f99d\"></span></p><div class=\"g4-row\" data-k=\"pad\"></div><ul class=\"g4-steps\" data-k=\"hist\"></ul><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const task = q(root, 'task'), left = q(root, 'left'), pad = q(root, 'pad'), hist = q(root, 'hist'), out = q(root, 'out');\n  let n = 0, d = 0, rest = 0, qu = 0;\n  function fresh() {\n    d = rnd(3, 9); n = rnd(Math.max(100, d * 12), 999); rest = n; qu = 0;\n    task.textContent = fmt(n) + ' ÷ ' + d;\n    pad.innerHTML = [100, 50, 20, 10, 5, 2, 1].map(k => '<button class=\"g4-btn\" data-c=\"' + k + '\">− ' + fmt(d * k) + ' <small style=\"opacity:.7\">(' + d + ' × ' + k + ')</small></button>').join('');\n    hist.innerHTML = ''; draw(); out.className = 'g4-out'; out.innerHTML = L.ask(d);\n  }\n  function draw() { left.textContent = fmt(rest); }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'new') return fresh();\n    if (!t.dataset.c || rest < d) return;\n    const k = +t.dataset.c;\n    if (d * k > rest) { out.className = 'g4-out bad'; out.innerHTML = L.big(fmt(d * k), fmt(rest)); return; }\n    rest -= d * k; qu += k;\n    hist.innerHTML += '<li>− ' + fmt(d * k) + ' (' + d + ' × ' + k + ') → ' + fmt(rest) + '</li>'; draw();\n    if (rest < d) { out.className = 'g4-out good'; out.innerHTML = L.done(fmt(n), d, qu, rest); }\n    else { out.className = 'g4-out'; out.innerHTML = L.more(fmt(rest), qu); }\n  });\n  fresh();\n})(__rev({\"ask\":{\"__fn\":\"d => 'Trek stukke van ' + d + ' af totdat minder as ' + d + ' oorbly. Groot stukke is vinniger!'\"},\"big\":{\"__fn\":\"(c, r) => 'Jy kan nie ' + c + ' aftrek nie: net ' + r + ' is oor. Probeer \\\\'n kleiner stuk.'\"},\"more\":{\"__fn\":\"(r, qu) => r + ' oor. Jy het tot dusver ' + qu + ' groepe afgetrek.'\"},\"done\":{\"__fn\":\"(n, d, qu, r) => 'Klaar! ' + n + ' ÷ ' + d + ' = <b>' + qu + (r ? ' res ' + r : '') + '</b>. Kontroleer: ' + qu + ' × ' + d + (r ? ' + ' + r : '') + ' = ' + n + ' ✓'\"}}), document.getElementById('g5-s304')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Vermenigvuldiging en deling maak mekaar ongedaan: as 23 × 3 = 69, dan is 69 ÷ 3 = 23.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "856 ÷ 8 = ?",
     "answer": "107",
     "topic": "Deling met res"
    },
    {
     "type": "input",
     "text": "96 ÷ 4 = ?",
     "answer": "24",
     "topic": "Deling met res"
    },
    {
     "type": "mc",
     "text": "193 ÷ 5 = ?",
     "options": [
      "38",
      "39 res 2",
      "38 res 3",
      "37 res 8"
     ],
     "answer": 2,
     "topic": "Deling met res"
    },
    {
     "type": "input",
     "text": "735 ÷ 5 = ?",
     "answer": "147",
     "topic": "Deling met res"
    },
    {
     "type": "input",
     "text": "Wat is die res as 500 deur 7 gedeel word?",
     "answer": "3",
     "topic": "Deling met res"
    },
    {
     "type": "mc",
     "text": "Watter berekening kontroleer dat 253 ÷ 8 = 31 res 5?",
     "options": [
      "253 × 8 + 5",
      "31 + 8 + 5",
      "31 × 8 + 5",
      "31 × 5 + 8"
     ],
     "answer": 2,
     "topic": "Deling met res"
    },
    {
     "type": "input",
     "text": "□ ÷ 9 = 64. Wat is □?",
     "answer": "576",
     "topic": "Deling met res"
    },
    {
     "type": "input",
     "text": "345 leerders word gelykop tussen 3 busse verdeel. Hoeveel leerders is in elke bus?",
     "answer": "115",
     "topic": "Deling met res"
    }
   ]
  },
  {
   "id": 305,
   "chapter": 3,
   "name": "Woordprobleme",
   "fullName": "Vermenigvuldiging- en delingsprobleme oplos",
   "lesson": {
    "heading": "Vermenigvuldiging- en delingsprobleme oplos",
    "sub": "Hoofstuk 3 · Onderwerp 5",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/car.webp\" srcset=\"/assets/stickers/car@2x.webp 2x\" alt=\"\"><p>Woordprobleme vra dat jy die bewerking kies. <strong>Deel</strong> jy, maak jy <strong>groepe</strong>, werk jy met 'n <strong>koers</strong> (prys per item) of 'n <strong>verhouding</strong>?</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Soorte probleme</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Deel: 6 leerders deel 96 lekkers gelykop → <span class=\"math\">96 ÷ 6 = 16</span> elk.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Groepeer: 32 lekkers gaan in sakkies van 4 → <span class=\"math\">32 ÷ 4 = 8</span> sakkies.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Koers: appels kos R4 elk, so 75 appels kos <span class=\"math\">75 × R4 = R300</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Verhouding: vir elke 2 seuns is daar 3 dogters. Met 12 seuns (6 groepe van 2) is daar <span class=\"math\">6 × 3 = 18</span> dogters.</span></div></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Wat beteken die res?</div><p>50 leerders, 12 per minibus: <span class=\"math\">50 ÷ 12 = 4</span> res 2. Die 2 leerders het ook 'n sitplek nodig, so jy het <strong>5</strong> minibusse nodig. Maar 50 eiers in houers van 12 maak net <strong>4</strong> houers vol.</p></div><div class=\"g4-sim\" id=\"g5-s305\"><h4>🎮 Wat van die Res?</h4><p class=\"how\">In die werklike lewe kan 'n res beteken \"nog een\", \"ignoreer dit\" of \"dit is die antwoord\". Lees mooi!</p><p data-k=\"task\" style=\"font-size:20px;line-height:1.5;margin:6px 0\"></p><div class=\"g4-row\"><input class=\"g4-input\" data-k=\"ans\" inputmode=\"numeric\" aria-label=\"antwoord\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const task = q(root, 'task'), inp = q(root, 'ans'), out = q(root, 'out');\n  let n = 0, k = 0, kind = '', ans = 0;\n  function fresh() {\n    const it = L.items[rnd(0, L.items.length - 1)];\n    k = rnd(it.k[0], it.k[1]);\n    do { n = rnd(it.n[0], it.n[1]); } while (n % k === 0);\n    kind = it.kind;\n    const qu = Math.floor(n / k), r = n % k;\n    ans = kind === 'up' ? qu + 1 : kind === 'down' ? qu : r;\n    task.textContent = it.t.replace('{n}', n).replace('{k}', k);\n    inp.value = ''; out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const v = num(inp.value); if (v === null) return;\n    out.className = 'g4-out ' + (v === ans ? 'good' : 'bad');\n    out.innerHTML = L.res(v === ans, kind, n, k, Math.floor(n / k), n % k, ans);\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });\n  fresh();\n})(__rev({\"items\":[{\"kind\":\"up\",\"t\":\"{n} leerders gaan op 'n uitstappie. Elke minibus neem {k} leerders. Hoeveel minibusse is nodig?\",\"n\":[40,130],\"k\":[8,15]},{\"kind\":\"up\",\"t\":\"'n Klas het {n} potlode nodig. Potlode kom in pakkies van {k}. Hoeveel pakkies moet die klas koop?\",\"n\":[30,99],\"k\":[6,12]},{\"kind\":\"down\",\"t\":\"'n Bakker het {n} eiers en pak hulle in houers van {k}. Hoeveel houers kan sy volmaak?\",\"n\":[40,150],\"k\":[6,12]},{\"kind\":\"down\",\"t\":\"'n Lint is {n} cm lank. Hoeveel stukke van {k} cm kan daaruit gesny word?\",\"n\":[50,200],\"k\":[6,15]},{\"kind\":\"left\",\"t\":\"{n} lekkers word gelykop tussen {k} kinders verdeel. Hoeveel lekkers bly oor?\",\"n\":[40,150],\"k\":[3,9]}],\"ask\":\"Tik jou antwoord en tik op Toets. Dink: wat beteken die res hier?\",\"res\":{\"__fn\":\"(ok, kind, n, k, qu, r, ans) => (ok ? 'Reg! ' : 'Nie heeltemal nie. ') + n + ' ÷ ' + k + ' = ' + qu + ' res ' + r + '. ' + (kind === 'up' ? 'Die ' + r + ' wat oorbly, tel ook, so jy het nog een nodig: rond <b>op</b> na ' + ans + '.' : kind === 'down' ? 'Die ' + r + ' wat oorbly, is nie genoeg vir nog een nie, so die antwoord is <b>' + ans + '</b>.' : 'Die vraag vra vir die res: <b>' + ans + '</b>.')\"}}), document.getElementById('g5-s305')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Nadat jy bereken het, lees die vraag weer en vra: maak my antwoord in die werklike lewe sin?</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "7 leerders deel 98 lekkers gelykop. Hoeveel lekkers kry elke leerder?",
     "answer": "14",
     "topic": "Woordprobleme"
    },
    {
     "type": "input",
     "text": "Lemoene kos R6 elk. Hoeveel kos 45 lemoene?",
     "answer": "R270",
     "topic": "Woordprobleme"
    },
    {
     "type": "mc",
     "text": "80 leerders gaan op 'n uitstappie. 'n Minibus neem 15 leerders. Hoeveel minibusse is nodig?",
     "options": [
      "5",
      "6",
      "7",
      "2"
     ],
     "answer": 1,
     "topic": "Woordprobleme"
    },
    {
     "type": "input",
     "text": "'n Boer pak 250 eiers in kartonne van 30. Hoeveel vol kartonne kan hy pak?",
     "answer": "8",
     "topic": "Woordprobleme"
    },
    {
     "type": "input",
     "text": "'n Motor gebruik 1 liter petrol vir elke 12 km. Hoeveel kilometer kan dit met 35 liter ry?",
     "answer": "420",
     "topic": "Woordprobleme"
    },
    {
     "type": "input",
     "text": "In 'n klas is daar 4 dogters vir elke 3 seuns. Daar is 15 seuns. Hoeveel dogters is daar?",
     "answer": "20",
     "topic": "Woordprobleme"
    },
    {
     "type": "input",
     "text": "'n Tou van 156 m word in 4 gelyke stukke gesny. Hoeveel meter lank is elke stuk?",
     "answer": "39",
     "topic": "Woordprobleme"
    },
    {
     "type": "input",
     "text": "Lebo spaar elke week R35. Hoeveel weke sal dit haar neem om R420 te spaar?",
     "answer": "12",
     "topic": "Woordprobleme"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 3,
  "chapterName": "Vermenigvuldiging en Deling",
  "topics": [
   {
    "name": "Vermenigvuldig met nulle",
    "questions": [
     {
      "num": "1",
      "text": "Bereken.",
      "parts": [
       {
        "label": "a)",
        "text": "7 × 100",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "12 × 1 000",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "5 × 30 000",
        "marks": 1
       }
      ]
     },
     {
      "num": "2",
      "text": "Bereken.",
      "parts": [
       {
        "label": "a)",
        "text": "40 × 60",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "80 × 700",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "300 × 300",
        "marks": 1
       }
      ]
     },
     {
      "num": "3",
      "text": "Verdubbel en halveer om te bereken.",
      "parts": [
       {
        "label": "a)",
        "text": "35 × 4",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "15 × 18",
        "marks": 2
       }
      ]
     },
     {
      "num": "4",
      "text": "'n Pakkie saad kos R30. Hoeveel kos 400 pakkies?",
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
    "name": "Veelvoude en faktore",
    "questions": [
     {
      "num": "5",
      "text": "Skryf die eerste vyf veelvoude van …",
      "parts": [
       {
        "label": "a)",
        "text": "13",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "25",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "Skryf al die faktore van …",
      "parts": [
       {
        "label": "a)",
        "text": "30",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "45",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "64",
        "marks": 2
       }
      ]
     },
     {
      "num": "7",
      "text": "Skryf al die gemeenskaplike faktore van 24 en 36.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     },
     {
      "num": "8",
      "text": "Is 91 'n veelvoud van 7? Wys hoe jy weet.",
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
    "name": "2-syfer × 2-syfer",
    "questions": [
     {
      "num": "9",
      "text": "Bereken. Gebruik die oppervlakmodel of breek een getal op.",
      "parts": [
       {
        "label": "a)",
        "text": "24 × 13",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "56 × 32",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "79 × 45",
        "marks": 3
       }
      ]
     },
     {
      "num": "10",
      "text": "Vermenigvuldig in 'n slim volgorde.",
      "parts": [
       {
        "label": "a)",
        "text": "5 × 43 × 2",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "25 × 17 × 4",
        "marks": 2
       }
      ]
     },
     {
      "num": "11",
      "text": "'n Teater het 36 rye met 28 sitplekke in elke ry. Hoeveel sitplekke is daar?",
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
    "name": "Deling met res",
    "questions": [
     {
      "num": "12",
      "text": "Bereken.",
      "parts": [
       {
        "label": "a)",
        "text": "84 ÷ 7",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "456 ÷ 3",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "924 ÷ 4",
        "marks": 2
       }
      ]
     },
     {
      "num": "13",
      "text": "Bereken. Skryf die antwoord en die res, en kontroleer deur te vermenigvuldig.",
      "parts": [
       {
        "label": "a)",
        "text": "179 ÷ 5",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "638 ÷ 9",
        "marks": 3
       }
      ]
     },
     {
      "num": "14",
      "text": "Ayanda sê 412 ÷ 6 = 68 res 4. Kontroleer haar antwoord deur te vermenigvuldig.",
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
    "name": "Woordprobleme",
    "questions": [
     {
      "num": "15",
      "text": "'n Bakker bak 144 rolletjies en pak hulle in sakkies van 6. Hoeveel sakkies maak sy vol?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     },
     {
      "num": "16",
      "text": "Konsertkaartjies kos R45 elk. Hoeveel kos 23 kaartjies?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     },
     {
      "num": "17",
      "text": "230 leerders moet by tafels van 8 sit. Hoeveel tafels is nodig? Verduidelik wat jy met die res gedoen het.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     },
     {
      "num": "18",
      "text": "'n Resep gebruik 3 koppies meel vir elke 1 koppie suiker. Hoeveel koppies meel is nodig by 7 koppies suiker?",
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
  "chapter": 3,
  "chapterName": "Hoofstuk 3 — Vermenigvuldiging en Deling",
  "topics": [
   {
    "name": "Vermenigvuldig met nulle",
    "answers": [
     {
      "num": "Q1a",
      "ans": "700",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "12 000",
      "note": ""
     },
     {
      "num": "Q1c",
      "ans": "150 000",
      "note": "5 × 3 = 15, dan 4 nulle"
     },
     {
      "num": "Q2a",
      "ans": "2 400",
      "note": "4 × 6 = 24"
     },
     {
      "num": "Q2b",
      "ans": "56 000",
      "note": "8 × 7 = 56"
     },
     {
      "num": "Q2c",
      "ans": "90 000",
      "note": "3 × 3 = 9, dan 4 nulle"
     },
     {
      "num": "Q3a",
      "ans": "140",
      "note": "70 × 2"
     },
     {
      "num": "Q3b",
      "ans": "270",
      "note": "30 × 9"
     },
     {
      "num": "Q4",
      "ans": "R12 000",
      "note": "400 × R30: 4 × 3 = 12"
     }
    ]
   },
   {
    "name": "Veelvoude en faktore",
    "answers": [
     {
      "num": "Q5a",
      "ans": "13; 26; 39; 52; 65",
      "note": ""
     },
     {
      "num": "Q5b",
      "ans": "25; 50; 75; 100; 125",
      "note": ""
     },
     {
      "num": "Q6a",
      "ans": "1; 2; 3; 5; 6; 10; 15; 30",
      "note": "pare 1 × 30, 2 × 15, 3 × 10, 5 × 6"
     },
     {
      "num": "Q6b",
      "ans": "1; 3; 5; 9; 15; 45",
      "note": "pare 1 × 45, 3 × 15, 5 × 9"
     },
     {
      "num": "Q6c",
      "ans": "1; 2; 4; 8; 16; 32; 64",
      "note": "pare 1 × 64, 2 × 32, 4 × 16, 8 × 8"
     },
     {
      "num": "Q7",
      "ans": "1; 2; 3; 4; 6; 12",
      "note": "faktore in albei lyste"
     },
     {
      "num": "Q8",
      "ans": "91 = 7 × 13",
      "note": "ja: 91 ÷ 7 = 13 sonder dat iets oorbly"
     }
    ]
   },
   {
    "name": "2-syfer × 2-syfer",
    "answers": [
     {
      "num": "Q9a",
      "ans": "312",
      "note": "240 + 72"
     },
     {
      "num": "Q9b",
      "ans": "1 792",
      "note": "1 500 + 180 + 100 + 12"
     },
     {
      "num": "Q9c",
      "ans": "3 555",
      "note": "2 800 + 360 + 350 + 45"
     },
     {
      "num": "Q10a",
      "ans": "430",
      "note": "43 × (5 × 2) = 43 × 10"
     },
     {
      "num": "Q10b",
      "ans": "1 700",
      "note": "17 × (25 × 4) = 17 × 100"
     },
     {
      "num": "Q11",
      "ans": "1 008",
      "note": "36 × 28 = 600 + 120 + 240 + 48"
     }
    ]
   },
   {
    "name": "Deling met res",
    "answers": [
     {
      "num": "Q12a",
      "ans": "12",
      "note": ""
     },
     {
      "num": "Q12b",
      "ans": "152",
      "note": "300 ÷ 3 + 150 ÷ 3 + 6 ÷ 3"
     },
     {
      "num": "Q12c",
      "ans": "231",
      "note": "800 ÷ 4 + 120 ÷ 4 + 4 ÷ 4"
     },
     {
      "num": "Q13a",
      "ans": "5 × 35 + 4 = 179",
      "note": "35 res 4"
     },
     {
      "num": "Q13b",
      "ans": "9 × 70 + 8 = 638",
      "note": "70 res 8"
     },
     {
      "num": "Q14",
      "ans": "6 × 68 + 4 = 412",
      "note": "sy is reg"
     }
    ]
   },
   {
    "name": "Woordprobleme",
    "answers": [
     {
      "num": "Q15",
      "ans": "24",
      "note": "144 ÷ 6"
     },
     {
      "num": "Q16",
      "ans": "R1 035",
      "note": "23 × R45 = R900 + R135"
     },
     {
      "num": "Q17",
      "ans": "29",
      "note": "230 ÷ 8 = 28 res 6; die 6 leerders het nog een tafel nodig"
     },
     {
      "num": "Q18",
      "ans": "21",
      "note": "koppies meel: 7 × 3"
     }
    ]
   }
  ]
 }
});
