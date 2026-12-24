// Math Magician — Grade 5, Chapter 14 (Getal- en Meetkundige Patrone) — Afrikaans
// Generated from one bilingual source (scripts/math-gr5/gen_ch14.js); edit both languages there.
MathMagician.registerChapter(14, {
 "topics": [
  {
   "id": 1401,
   "chapter": 14,
   "name": "Getalrye",
   "fullName": "Getalrye met 'n konstante verskil of verhouding",
   "lesson": {
    "heading": "Getalrye met 'n konstante verskil of verhouding",
    "sub": "Hoofstuk 14 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/snail-shell.webp\" srcset=\"/assets/stickers/snail-shell@2x.webp 2x\" alt=\"\"><p>'n <strong>Getalry</strong> volg 'n reël. Met 'n <strong>konstante verskil</strong> word elke keer dieselfde getal bygetel of afgetrek. Met 'n <strong>konstante verhouding</strong> word elke getal met dieselfde getal vermenigvuldig of gedeel.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die reël vind</div><p>7; 15; 23; 31: elke getal is 8 meer → <strong>tel 8 by</strong> (konstante verskil).<br>4; 12; 36; 108: elke getal is 3 keer die vorige een → <strong>vermenigvuldig met 3</strong> (konstante verhouding).</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Die reël gebruik</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>6; 12; __; 48; 96: elke getal verdubbel, so die gaping is 12 × 2 = <strong>24</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Die reël is \"tel 15 by\", en dit begin by 8. Die 10de getal is 8 plus nege spronge van 15: 8 + 135 = <strong>143</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s1401\"><h4>🎮 Patroongapings</h4><p class=\"how\">Party patrone tel dieselfde getal by of trek dit af; ander vermenigvuldig of deel met dieselfde getal.</p><div class=\"g4-row\" data-k=\"row\" style=\"flex-wrap:wrap;gap:6px;align-items:center;justify-content:center\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt, shuffle } = window.G4;\n  const row = q(root, 'row'), out = q(root, 'out');\n  let seq = [], gaps = [], kind = 'add', step = 0;\n  function fresh() {\n    const r = rnd(0, 3);\n    if (r === 0) { kind = 'add'; step = [3, 4, 6, 7, 8, 9, 11, 12, 15, 25, 50, 125][rnd(0, 11)]; const s = rnd(1, 60); seq = [0, 1, 2, 3, 4, 5].map(i => s + i * step); }\n    else if (r === 1) { kind = 'sub'; step = [3, 4, 6, 7, 9, 11, 12, 25, 75][rnd(0, 8)]; const s = step * 6 + rnd(5, 200); seq = [0, 1, 2, 3, 4, 5].map(i => s - i * step); }\n    else if (r === 2) { kind = 'mul'; step = [2, 3, 10][rnd(0, 2)]; const s = step === 10 ? rnd(2, 9) : step === 3 ? rnd(1, 4) : rnd(1, 12); seq = [0, 1, 2, 3, 4, 5].map(i => s * Math.pow(step, i)); }\n    else { kind = 'div'; step = [2, 10][rnd(0, 1)]; const e = rnd(1, 9); seq = [5, 4, 3, 2, 1, 0].map(i => e * Math.pow(step, i)); }\n    gaps = shuffle([1, 2, 3, 4, 5]).slice(0, 2);\n    row.innerHTML = seq.map((n, i) => gaps.includes(i) ? '<input class=\"g4-input\" data-i=\"' + i + '\" inputmode=\"numeric\" aria-label=\"' + L.box + '\" style=\"width:96px\">' : '<span class=\"g4-big\" style=\"font-size:22px\">' + fmt(n) + '</span>').join('<span aria-hidden=\"true\" style=\"opacity:.45;font-size:22px\">;</span>');\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const bad = gaps.filter(i => { const inp = row.querySelector('[data-i=\"' + i + '\"]'), ok = num(inp.value) === seq[i]; inp.style.borderColor = ok ? '#22c55e' : '#f43f5e'; return !ok; });\n    out.className = 'g4-out ' + (bad.length ? 'bad' : 'good');\n    out.innerHTML = bad.length ? L.bad : L.good(kind, step);\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"box\":\"ontbrekende getal\",\"ask\":\"Vind die reël, en vul dan die twee ontbrekende getalle in.\",\"bad\":\"Nog nie. Kyk wat van een getal na die volgende gebeur, en kontroleer dat dit heelpad werk.\",\"good\":{\"__fn\":\"(k, n) => 'Reg! Die reël is: ' + (k === 'add' ? 'tel ' + n + ' by' : k === 'sub' ? 'trek ' + n + ' af' : k === 'mul' ? 'vermenigvuldig met ' + n : 'deel deur ' + n) + '.'\"}}), document.getElementById('g5-s1401')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Toets jou reël op elke paar getalle, nie net die eerste twee nie.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Wat is die volgende getal? 7; 15; 23; 31; …",
     "answer": "39",
     "topic": "Getalrye"
    },
    {
     "type": "input",
     "text": "Wat is die volgende getal? 4; 12; 36; 108; …",
     "answer": "324",
     "topic": "Getalrye"
    },
    {
     "type": "mc",
     "text": "Wat is die reël? 250; 225; 200; 175; …",
     "options": [
      "trek 25 af",
      "tel 25 by",
      "trek 50 af",
      "deel deur 2"
     ],
     "answer": 0,
     "topic": "Getalrye"
    },
    {
     "type": "input",
     "text": "Vul die gaping in: 6; 12; ?; 48; 96",
     "answer": "24",
     "topic": "Getalrye"
    },
    {
     "type": "input",
     "text": "Wat is die volgende getal? 5 000; 500; 50; …",
     "answer": "5",
     "topic": "Getalrye"
    },
    {
     "type": "mc",
     "text": "Watter ry het 'n konstante verhouding?",
     "options": [
      "3; 6; 9; 12",
      "3; 5; 7; 9",
      "20; 17; 14; 11",
      "3; 6; 12; 24"
     ],
     "answer": 3,
     "topic": "Getalrye"
    },
    {
     "type": "input",
     "text": "'n Ry begin by 8 en die reël is 'tel 15 by'. Wat is die 10de getal?",
     "answer": "143",
     "topic": "Getalrye"
    },
    {
     "type": "input",
     "text": "Zola spaar R5 in week 1, R10 in week 2 en R20 in week 3. Sy hou aan verdubbel. Hoeveel rand spaar sy in week 6?",
     "answer": "160",
     "topic": "Getalrye"
    }
   ]
  },
  {
   "id": 1402,
   "chapter": 14,
   "name": "Vloeidiagramme",
   "fullName": "Invoer- en uitvoerwaardes in vloeidiagramme",
   "lesson": {
    "heading": "Invoer- en uitvoerwaardes in vloeidiagramme",
    "sub": "Hoofstuk 14 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/robot.webp\" srcset=\"/assets/stickers/robot@2x.webp 2x\" alt=\"\"><p>'n <strong>Vloeidiagram</strong> is soos 'n masjien: 'n <strong>invoer</strong> gaan in, 'n <strong>reël</strong> verander dit, en 'n <strong>uitvoer</strong> kom uit. Die reël kan meer as een stap hê.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Vorentoe en terugwaarts</div><p><span style=\"display:inline-flex;gap:5px;align-items:center;flex-wrap:wrap;font-weight:800;margin:4px 0\">invoer → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">× 4</span> → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">+ 1</span> → uitvoer</span><br>Invoer 5: 5 × 4 = 20, 20 + 1 = <strong>21</strong>.<br>Uitvoer 45: werk terugwaarts met die teenoorgestelde stappe: 45 − 1 = 44, 44 ÷ 4 = <strong>11</strong>. Vermenigvuldiging en deling maak mekaar ongedaan.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Die reël vind</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"padding:3px 8px;text-align:left\">invoer</th><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">1</td><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">2</td><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">3</td><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">4</td></tr><tr><th style=\"padding:3px 8px;text-align:left\">uitvoer</th><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">5</td><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">8</td><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">11</td><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">14</td></tr></table>Die uitvoere gaan elke keer 3 op, so die reël begin met × 3. 1 × 3 = 3, en 3 + 2 = 5: die reël is <strong>× 3, dan + 2</strong>. Toets: 4 × 3 + 2 = 14 ✓.</span></div></div><div class=\"g4-sim\" id=\"g5-s1402\"><h4>🎮 Tweestapmasjien</h4><p class=\"how\">Elke invoer gaan in volgorde deur albei stappe om sy uitvoer te gee.</p><div data-k=\"flow\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const fl = q(root, 'flow'), out = q(root, 'out');\n  let a = 2, b = 1, ins = [], outs = [], blankOut = [], blankIn = 0;\n  const f = x => x * a + b;\n  function fresh() {\n    a = rnd(2, 9); b = rnd(1, 12) * (Math.random() < 0.25 ? -1 : 1); if (b < 0 && a < 4) b = -b;\n    const pool = []; while (pool.length < 4) { const v = rnd(1, 12); if (!pool.includes(v) && f(v) > 0) pool.push(v); }\n    ins = pool; outs = ins.map(f); blankOut = [0, rnd(1, 2)]; blankIn = 3;\n    const cell = (v, k, i) => '<td style=\"padding:3px 2px;text-align:center\">' + ((k === 'o' && blankOut.includes(i)) || (k === 'i' && i === blankIn) ? '<input class=\"g4-input\" data-' + k + '=\"' + i + '\" inputmode=\"numeric\" aria-label=\"' + (k === 'o' ? L.output : L.input) + '\" style=\"width:52px\">' : '<strong style=\"font-size:20px\">' + v + '</strong>') + '</td>';\n    fl.innerHTML = '<div style=\"display:flex;justify-content:center;gap:6px;align-items:center;margin:6px 0;font-size:20px;font-weight:800;flex-wrap:wrap\"><span>' + L.input + '</span><span>→</span><span style=\"border:2px solid #fbbf24;border-radius:10px;padding:4px 10px\">× ' + a + '</span><span>→</span><span style=\"border:2px solid #fbbf24;border-radius:10px;padding:4px 10px\">' + (b >= 0 ? '+ ' + b : '− ' + (-b)) + '</span><span>→</span><span>' + L.output + '</span></div>' +\n      '<table style=\"margin:4px auto;border-collapse:collapse\"><tr><th style=\"padding:3px 4px;text-align:left\">' + L.input + '</th>' + ins.map((v, i) => cell(v, 'i', i)).join('') + '</tr><tr><th style=\"padding:3px 4px;text-align:left\">' + L.output + '</th>' + outs.map((v, i) => i === blankIn ? '<td style=\"padding:3px 2px;text-align:center\"><strong style=\"font-size:20px\">' + v + '</strong></td>' : cell(v, 'o', i)).join('') + '</tr></table>';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    let wrongOut = false, wrongIn = false;\n    blankOut.forEach(i => { const inp = fl.querySelector('[data-o=\"' + i + '\"]'), ok = num(inp.value) === outs[i]; inp.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok) wrongOut = true; });\n    const ii = fl.querySelector('[data-i=\"' + blankIn + '\"]'), okI = num(ii.value) === ins[blankIn]; ii.style.borderColor = okI ? '#22c55e' : '#f43f5e'; wrongIn = !okI;\n    out.className = 'g4-out ' + (wrongOut || wrongIn ? 'bad' : 'good');\n    out.innerHTML = wrongOut ? L.badOut(a, b) : wrongIn ? L.badIn(outs[blankIn], b, a) : L.good;\n  }\n  root.addEventListener('click', e => { const bt = e.target.closest('button'); if (!bt) return; if (bt.dataset.k === 'check') check(); else if (bt.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"input\":\"Invoer\",\"output\":\"Uitvoer\",\"ask\":\"Werk die ontbrekende uitvoere uit. Vir die ontbrekende invoer, werk terugwaarts.\",\"good\":\"Reg! Vorentoe vermenigvuldig jy en tel dan by; terugwaarts trek jy af en deel dan.\",\"badOut\":{\"__fn\":\"(a, b) => 'Kyk weer na die uitvoere: vermenigvuldig die invoer eers met ' + a + ', en ' + (b >= 0 ? 'tel dan ' + b + ' by' : 'trek dan ' + (-b) + ' af') + '.'\"},\"badIn\":{\"__fn\":\"(o, b, a) => 'Jou uitvoere is reg. Vir die invoer, maak die stappe van die einde af ongedaan: ' + o + (b >= 0 ? ' − ' + b : ' + ' + (-b)) + ', dan ÷ ' + a + '.'\"}}), document.getElementById('g5-s1402')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Om 'n deling te toets, vermenigvuldig: as 45 ÷ 5 = 9, moet 9 × 5 gelyk wees aan 45.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Wat is die uitvoer?<span style=\"display:inline-flex;gap:5px;align-items:center;flex-wrap:wrap;font-weight:800;margin:4px 0\">6 → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">× 4</span> → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">+ 3</span> → ?</span>",
     "answer": "27",
     "topic": "Vloeidiagramme"
    },
    {
     "type": "input",
     "text": "Wat is die invoer?<span style=\"display:inline-flex;gap:5px;align-items:center;flex-wrap:wrap;font-weight:800;margin:4px 0\">? → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">× 5</span> → 45</span>",
     "answer": "9",
     "topic": "Vloeidiagramme"
    },
    {
     "type": "input",
     "text": "Wat is die uitvoer?<span style=\"display:inline-flex;gap:5px;align-items:center;flex-wrap:wrap;font-weight:800;margin:4px 0\">7 → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">× 3</span> → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">− 2</span> → ?</span>",
     "answer": "19",
     "topic": "Vloeidiagramme"
    },
    {
     "type": "input",
     "text": "Wat is die invoer?<span style=\"display:inline-flex;gap:5px;align-items:center;flex-wrap:wrap;font-weight:800;margin:4px 0\">? → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">× 4</span> → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">+ 3</span> → 31</span>",
     "answer": "7",
     "topic": "Vloeidiagramme"
    },
    {
     "type": "mc",
     "text": "Die invoere 1, 2, 3 gee die uitvoere 5, 8, 11. Wat is die reël?",
     "options": [
      "× 5",
      "× 3, dan + 1",
      "× 3, dan + 2",
      "+ 4"
     ],
     "answer": 2,
     "topic": "Vloeidiagramme"
    },
    {
     "type": "input",
     "text": "Wat is die uitvoer?<span style=\"display:inline-flex;gap:5px;align-items:center;flex-wrap:wrap;font-weight:800;margin:4px 0\">34 → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">× 10</span> → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">× 10</span> → ?</span>",
     "answer": "3 400",
     "topic": "Vloeidiagramme"
    },
    {
     "type": "mc",
     "text": "'n Masjien vermenigvuldig met 8. Watter masjien maak dit ongedaan?",
     "options": [
      "+ 8",
      "÷ 8",
      "× 8",
      "− 8"
     ],
     "answer": 1,
     "topic": "Vloeidiagramme"
    },
    {
     "type": "input",
     "text": "'n Taxi vra R10 om in te klim plus R4 vir elke kilometer. Hoeveel rand kos 'n rit van 12 km?",
     "answer": "58",
     "topic": "Vloeidiagramme"
    }
   ]
  },
  {
   "id": 1403,
   "chapter": 14,
   "name": "Meetkundige patrone",
   "fullName": "Meetkundige patrone: vuurhoutjies en groeiende vorms",
   "lesson": {
    "heading": "Meetkundige patrone: vuurhoutjies en groeiende vorms",
    "sub": "Hoofstuk 14 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/bee.webp\" srcset=\"/assets/stickers/bee@2x.webp 2x\" alt=\"\"><p>In 'n <strong>meetkundige patroon</strong> groei vorms van een stadium na die volgende. As elke keer dieselfde getal vuurhoutjies bygesit word, het die patroon 'n <strong>konstante verskil</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 'n Reël vir enige stadium</div><p><svg viewBox=\"0 0 286.19999999999993 100\" style=\"width:280px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><line x1=\"33.699999999999996\" y1=\"70\" x2=\"55.699999999999996\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"33.699999999999996\" y1=\"48\" x2=\"55.699999999999996\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"55.699999999999996\" y1=\"70\" x2=\"55.699999999999996\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"33.699999999999996\" y1=\"70\" x2=\"33.699999999999996\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"44.699999999999996\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stadium 1</text><line x1=\"116.09999999999997\" y1=\"70\" x2=\"138.09999999999997\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"116.09999999999997\" y1=\"48\" x2=\"138.09999999999997\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"138.09999999999997\" y1=\"70\" x2=\"138.09999999999997\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"116.09999999999997\" y1=\"70\" x2=\"116.09999999999997\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"138.09999999999997\" y1=\"70\" x2=\"160.09999999999997\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"138.09999999999997\" y1=\"48\" x2=\"160.09999999999997\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"160.09999999999997\" y1=\"70\" x2=\"160.09999999999997\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"138.09999999999997\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stadium 2</text><line x1=\"198.49999999999994\" y1=\"70\" x2=\"220.49999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"198.49999999999994\" y1=\"48\" x2=\"220.49999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"220.49999999999994\" y1=\"70\" x2=\"220.49999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"198.49999999999994\" y1=\"70\" x2=\"198.49999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"220.49999999999994\" y1=\"70\" x2=\"242.49999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"220.49999999999994\" y1=\"48\" x2=\"242.49999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"242.49999999999994\" y1=\"70\" x2=\"242.49999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"242.49999999999994\" y1=\"70\" x2=\"264.49999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"242.49999999999994\" y1=\"48\" x2=\"264.49999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"264.49999999999994\" y1=\"70\" x2=\"264.49999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"231.49999999999994\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stadium 3</text></svg>Stadium 1 het 4 vuurhoutjies en elke nuwe vierkant sit 3 by. Dus vuurhoutjies = stadiumnommer × 3, plus 1. Stadium 10: 10 × 3 + 1 = <strong>31</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Terugwaarts werk</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Watter stadium van die vierkantpatroon gebruik 31 vuurhoutjies? Maak die reël ongedaan: 31 − 1 = 30, 30 ÷ 3 = <strong>stadium 10</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><svg viewBox=\"0 0 286.19999999999993 100\" style=\"width:240px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><line x1=\"33.699999999999996\" y1=\"70\" x2=\"44.699999999999996\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"44.699999999999996\" y1=\"50.86\" x2=\"55.699999999999996\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"33.699999999999996\" y1=\"70\" x2=\"55.699999999999996\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"44.699999999999996\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stadium 1</text><line x1=\"121.59999999999997\" y1=\"70\" x2=\"132.59999999999997\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"132.59999999999997\" y1=\"50.86\" x2=\"143.59999999999997\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"143.59999999999997\" y1=\"70\" x2=\"154.59999999999997\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"121.59999999999997\" y1=\"70\" x2=\"143.59999999999997\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"132.59999999999997\" y1=\"50.86\" x2=\"154.59999999999997\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"138.09999999999997\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stadium 2</text><line x1=\"209.49999999999994\" y1=\"70\" x2=\"220.49999999999994\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"220.49999999999994\" y1=\"50.86\" x2=\"231.49999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"231.49999999999994\" y1=\"70\" x2=\"242.49999999999994\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"242.49999999999994\" y1=\"50.86\" x2=\"253.49999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"209.49999999999994\" y1=\"70\" x2=\"231.49999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"220.49999999999994\" y1=\"50.86\" x2=\"242.49999999999994\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"231.49999999999994\" y1=\"70\" x2=\"253.49999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"231.49999999999994\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stadium 3</text></svg>Hierdie driehoekpatroon sit elke keer 2 vuurhoutjies by: vuurhoutjies = stadiumnommer × 2, plus 1.</span></div></div><div class=\"g4-sim\" id=\"g5-s1403\"><h4>🎮 Vuurhoutjiepatrone</h4><p class=\"how\">Vind die reël, en gebruik dit dan vir verre stadiums.</p><div class=\"g4-stage\" data-k=\"pic\"></div><div data-k=\"tb\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const pic = q(root, 'pic'), tb = q(root, 'tb'), out = q(root, 'out');\n  const K = { sq: [3, 1], tri: [2, 1], house: [4, 1] };\n  let kind = 'sq', m = 3, c = 1, big = 0, N = 0;\n  const f = n => m * n + c;\n  function fresh() {\n    kind = ['sq', 'tri', 'house'][rnd(0, 2)]; [m, c] = K[kind]; big = [10, 20, 50][rnd(0, 2)]; N = f(rnd(12, 30));\n    pic.innerHTML = L.sticks(kind, 3, 320, L.stage);\n    const cell = k => '<input class=\"g4-input\" data-s=\"' + k + '\" inputmode=\"numeric\" aria-label=\"' + L.stage + ' ' + k + '\" style=\"width:50px\">';\n    tb.innerHTML = '<table style=\"margin:6px auto;border-collapse:collapse;font-size:17px\"><tr><th style=\"padding:3px 3px;text-align:left;font-size:15px\">' + L.stage + '</th><td style=\"padding:3px 4px\">1</td><td style=\"padding:3px 4px\">2</td><td style=\"padding:3px 4px\">3</td><td style=\"padding:3px 4px\">4</td><td style=\"padding:3px 4px\">5</td><td style=\"padding:3px 4px\">' + big + '</td></tr><tr><th style=\"padding:3px 3px;text-align:left;font-size:15px\">' + L.sticksW + '</th><td style=\"padding:3px 4px\">' + f(1) + '</td><td style=\"padding:3px 4px\">' + f(2) + '</td><td style=\"padding:3px 4px\">' + f(3) + '</td><td>' + cell(4) + '</td><td>' + cell(5) + '</td><td>' + cell(big) + '</td></tr></table><p style=\"text-align:center;font-size:18px;margin:6px 0\">' + L.which(N) + ' <input class=\"g4-input\" data-s=\"N\" inputmode=\"numeric\" aria-label=\"' + L.stage + '\" style=\"width:50px\"></p>';\n    out.className = 'g4-out'; out.innerHTML = L.ask(m);\n  }\n  function check() {\n    const want = { 4: f(4), 5: f(5), [big]: f(big), N: (N - c) / m }; let first = null;\n    Object.keys(want).forEach(k => { const i = tb.querySelector('[data-s=\"' + k + '\"]'), ok = num(i.value) === want[k]; i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first === null) first = k; });\n    out.className = 'g4-out ' + (first === null ? 'good' : 'bad');\n    out.innerHTML = first === null ? L.good(m, c) : first === 'N' ? L.badN(N, c, m) : +first === big ? L.badBig(big, m, c) : L.bad(m);\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"sticks\":{\"__fn\":\"function (kind, k, w, labs) {\\n  let g = '', x0 = 6;\\n  const ln = (x1, y1, x2, y2) => '<line x1=\\\"' + x1 + '\\\" y1=\\\"' + y1 + '\\\" x2=\\\"' + x2 + '\\\" y2=\\\"' + y2 + '\\\" stroke=\\\"#f59e0b\\\" stroke-width=\\\"4\\\" stroke-linecap=\\\"round\\\"/>';\\n  for (let n = 1; n <= k; n++) {\\n    const u = 22, base = 70, wd = kind === 'tri' ? (n + 1) / 2 * u : n * u;\\n    const pad = labs ? Math.max(0, ((labs.length + 2) * 8.6 - wd) / 2) : 0; x0 += pad; // room for the word under a narrow figure\\n    if (kind === 'tri') { // a strip of n triangles, alternately up and down: 2n + 1 sticks\\n      const h = u * 0.87, P = k => k % 2 ? [x0 + u / 2 + (k - 1) / 2 * u, base - h] : [x0 + k / 2 * u, base];\\n      for (let k = 0; k < n + 1; k++) { const a = P(k), b = P(k + 1); g += ln(a[0], a[1], b[0], b[1]); }\\n      for (let k = 0; k < n; k++) { const a = P(k), b = P(k + 2); g += ln(a[0], a[1], b[0], b[1]); }\\n    }\\n    for (let i = 0; i < (kind === 'tri' ? 0 : n); i++) {\\n      const x = x0 + i * u;\\n      if (kind === 'sq') { g += ln(x, base, x + u, base) + ln(x, base - u, x + u, base - u) + ln(x + u, base, x + u, base - u); if (!i) g += ln(x, base, x, base - u); }\\n      else { g += ln(x, base, x + u, base) + ln(x + u, base, x + u, base - u) + ln(x, base - u, x + u / 2, base - u * 1.7) + ln(x + u / 2, base - u * 1.7, x + u, base - u); if (!i) g += ln(x, base, x, base - u); }\\n    }\\n    g += '<text x=\\\"' + (x0 + wd / 2) + '\\\" y=\\\"' + (base + 22) + '\\\" font-size=\\\"15\\\" font-weight=\\\"800\\\" text-anchor=\\\"middle\\\" fill=\\\"currentColor\\\">' + (labs ? labs + ' ' : '') + n + '</text>';\\n    x0 += wd + pad + (labs ? 16 : 26);\\n  }\\n  return '<svg viewBox=\\\"0 0 ' + x0 + ' 100\\\" style=\\\"width:' + (w || Math.min(330, x0 * 1.1)) + 'px;max-width:100%;display:block;margin:8px 0\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\n}\"},\"stage\":\"Stadium\",\"sticksW\":\"Vuurhoutjies\",\"which\":{\"__fn\":\"N => 'Watter stadium gebruik ' + N + ' vuurhoutjies?'\"},\"ask\":{\"__fn\":\"m => 'Kyk na stadiums 1 tot 3. Hoeveel vuurhoutjies word elke keer bygesit? Vul die tabel in.'\"},\"good\":{\"__fn\":\"(m, c) => 'Reg! Elke stadium sit ' + m + ' vuurhoutjies by: vuurhoutjies = stadiumnommer × ' + m + ', plus ' + c + '.'\"},\"bad\":{\"__fn\":\"m => 'Kyk weer na stadiums 4 en 5: sit elke keer dieselfde getal vuurhoutjies by.'\"},\"badBig\":{\"__fn\":\"(n, m, c) => 'Moenie heelpad tot by stadium ' + n + ' tel nie. Gebruik die reël: stadiumnommer × ' + m + ', plus ' + c + '.'\"},\"badN\":{\"__fn\":\"(N, c, m) => 'Werk terugwaarts: ' + N + ' − ' + c + ', dan ÷ ' + m + '.'\"}}), document.getElementById('g5-s1403')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Skryf die patroon in 'n tabel. Die verskil tussen die getalle sê waarmee jy moet vermenigvuldig.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Hoeveel vuurhoutjies is in stadium 4?<svg viewBox=\"0 0 286.19999999999993 100\" style=\"width:280px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><line x1=\"33.699999999999996\" y1=\"70\" x2=\"55.699999999999996\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"33.699999999999996\" y1=\"48\" x2=\"55.699999999999996\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"55.699999999999996\" y1=\"70\" x2=\"55.699999999999996\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"33.699999999999996\" y1=\"70\" x2=\"33.699999999999996\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"44.699999999999996\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stadium 1</text><line x1=\"116.09999999999997\" y1=\"70\" x2=\"138.09999999999997\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"116.09999999999997\" y1=\"48\" x2=\"138.09999999999997\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"138.09999999999997\" y1=\"70\" x2=\"138.09999999999997\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"116.09999999999997\" y1=\"70\" x2=\"116.09999999999997\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"138.09999999999997\" y1=\"70\" x2=\"160.09999999999997\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"138.09999999999997\" y1=\"48\" x2=\"160.09999999999997\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"160.09999999999997\" y1=\"70\" x2=\"160.09999999999997\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"138.09999999999997\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stadium 2</text><line x1=\"198.49999999999994\" y1=\"70\" x2=\"220.49999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"198.49999999999994\" y1=\"48\" x2=\"220.49999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"220.49999999999994\" y1=\"70\" x2=\"220.49999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"198.49999999999994\" y1=\"70\" x2=\"198.49999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"220.49999999999994\" y1=\"70\" x2=\"242.49999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"220.49999999999994\" y1=\"48\" x2=\"242.49999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"242.49999999999994\" y1=\"70\" x2=\"242.49999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"242.49999999999994\" y1=\"70\" x2=\"264.49999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"242.49999999999994\" y1=\"48\" x2=\"264.49999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"264.49999999999994\" y1=\"70\" x2=\"264.49999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"231.49999999999994\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stadium 3</text></svg>",
     "answer": "13",
     "topic": "Meetkundige patrone"
    },
    {
     "type": "input",
     "text": "Hoeveel vuurhoutjies word in hierdie vierkantpatroon elke keer bygesit?<svg viewBox=\"0 0 286.19999999999993 100\" style=\"width:280px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><line x1=\"33.699999999999996\" y1=\"70\" x2=\"55.699999999999996\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"33.699999999999996\" y1=\"48\" x2=\"55.699999999999996\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"55.699999999999996\" y1=\"70\" x2=\"55.699999999999996\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"33.699999999999996\" y1=\"70\" x2=\"33.699999999999996\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"44.699999999999996\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stadium 1</text><line x1=\"116.09999999999997\" y1=\"70\" x2=\"138.09999999999997\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"116.09999999999997\" y1=\"48\" x2=\"138.09999999999997\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"138.09999999999997\" y1=\"70\" x2=\"138.09999999999997\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"116.09999999999997\" y1=\"70\" x2=\"116.09999999999997\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"138.09999999999997\" y1=\"70\" x2=\"160.09999999999997\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"138.09999999999997\" y1=\"48\" x2=\"160.09999999999997\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"160.09999999999997\" y1=\"70\" x2=\"160.09999999999997\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"138.09999999999997\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stadium 2</text><line x1=\"198.49999999999994\" y1=\"70\" x2=\"220.49999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"198.49999999999994\" y1=\"48\" x2=\"220.49999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"220.49999999999994\" y1=\"70\" x2=\"220.49999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"198.49999999999994\" y1=\"70\" x2=\"198.49999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"220.49999999999994\" y1=\"70\" x2=\"242.49999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"220.49999999999994\" y1=\"48\" x2=\"242.49999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"242.49999999999994\" y1=\"70\" x2=\"242.49999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"242.49999999999994\" y1=\"70\" x2=\"264.49999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"242.49999999999994\" y1=\"48\" x2=\"264.49999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"264.49999999999994\" y1=\"70\" x2=\"264.49999999999994\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"231.49999999999994\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stadium 3</text></svg>",
     "answer": "3",
     "topic": "Meetkundige patrone"
    },
    {
     "type": "input",
     "text": "Hoeveel vuurhoutjies is in stadium 10 van die vierkantpatroon (4; 7; 10; …)?",
     "answer": "31",
     "topic": "Meetkundige patrone"
    },
    {
     "type": "input",
     "text": "Hoeveel vuurhoutjies is in stadium 5?<svg viewBox=\"0 0 286.19999999999993 100\" style=\"width:240px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><line x1=\"33.699999999999996\" y1=\"70\" x2=\"44.699999999999996\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"44.699999999999996\" y1=\"50.86\" x2=\"55.699999999999996\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"33.699999999999996\" y1=\"70\" x2=\"55.699999999999996\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"44.699999999999996\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stadium 1</text><line x1=\"121.59999999999997\" y1=\"70\" x2=\"132.59999999999997\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"132.59999999999997\" y1=\"50.86\" x2=\"143.59999999999997\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"143.59999999999997\" y1=\"70\" x2=\"154.59999999999997\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"121.59999999999997\" y1=\"70\" x2=\"143.59999999999997\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"132.59999999999997\" y1=\"50.86\" x2=\"154.59999999999997\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"138.09999999999997\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stadium 2</text><line x1=\"209.49999999999994\" y1=\"70\" x2=\"220.49999999999994\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"220.49999999999994\" y1=\"50.86\" x2=\"231.49999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"231.49999999999994\" y1=\"70\" x2=\"242.49999999999994\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"242.49999999999994\" y1=\"50.86\" x2=\"253.49999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"209.49999999999994\" y1=\"70\" x2=\"231.49999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"220.49999999999994\" y1=\"50.86\" x2=\"242.49999999999994\" y2=\"50.86\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"231.49999999999994\" y1=\"70\" x2=\"253.49999999999994\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"231.49999999999994\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stadium 3</text></svg>",
     "answer": "11",
     "topic": "Meetkundige patrone"
    },
    {
     "type": "mc",
     "text": "Watter reël gee die getal vuurhoutjies in die vierkantpatroon (4; 7; 10; …)?",
     "options": [
      "stadiumnommer × 3",
      "stadiumnommer × 3, plus 1",
      "stadiumnommer × 4",
      "stadiumnommer + 3"
     ],
     "answer": 1,
     "topic": "Meetkundige patrone"
    },
    {
     "type": "input",
     "text": "Hoeveel vuurhoutjies is in stadium 3?<svg viewBox=\"0 0 192.79999999999995 100\" style=\"width:200px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><line x1=\"33.699999999999996\" y1=\"70\" x2=\"55.699999999999996\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"55.699999999999996\" y1=\"70\" x2=\"55.699999999999996\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"33.699999999999996\" y1=\"48\" x2=\"44.699999999999996\" y2=\"32.6\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"44.699999999999996\" y1=\"32.6\" x2=\"55.699999999999996\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"33.699999999999996\" y1=\"70\" x2=\"33.699999999999996\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"44.699999999999996\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stadium 1</text><line x1=\"116.09999999999997\" y1=\"70\" x2=\"138.09999999999997\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"138.09999999999997\" y1=\"70\" x2=\"138.09999999999997\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"116.09999999999997\" y1=\"48\" x2=\"127.09999999999997\" y2=\"32.6\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"127.09999999999997\" y1=\"32.6\" x2=\"138.09999999999997\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"116.09999999999997\" y1=\"70\" x2=\"116.09999999999997\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"138.09999999999997\" y1=\"70\" x2=\"160.09999999999997\" y2=\"70\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"160.09999999999997\" y1=\"70\" x2=\"160.09999999999997\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"138.09999999999997\" y1=\"48\" x2=\"149.09999999999997\" y2=\"32.6\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"149.09999999999997\" y1=\"32.6\" x2=\"160.09999999999997\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"138.09999999999997\" y=\"92\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">Stadium 2</text></svg>",
     "answer": "13",
     "topic": "Meetkundige patrone"
    },
    {
     "type": "input",
     "text": "Watter stadium van die vierkantpatroon (4; 7; 10; …) gebruik 31 vuurhoutjies?",
     "answer": "10",
     "topic": "Meetkundige patrone"
    },
    {
     "type": "input",
     "text": "Lerato het 50 vuurhoutjies. Wat is die grootste stadium van die driehoekpatroon (3; 5; 7; …) wat sy kan maak?",
     "answer": "24",
     "topic": "Meetkundige patrone"
    }
   ]
  },
  {
   "id": 1404,
   "chapter": 14,
   "name": "Reëls beskryf",
   "fullName": "Dieselfde reël in woorde, 'n vloeidiagram en 'n getallesin",
   "lesson": {
    "heading": "Dieselfde reël in woorde, 'n vloeidiagram en 'n getallesin",
    "sub": "Hoofstuk 14 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/owl.webp\" srcset=\"/assets/stickers/owl@2x.webp 2x\" alt=\"\"><p>Dieselfde reël kan op verskillende maniere geskryf word. Al hierdie beteken dieselfde:</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Drie vorms van een reël</div><p>In woorde: <strong>vermenigvuldig met 4, tel dan 2 by</strong>.<br>As 'n vloeidiagram: <span style=\"display:inline-flex;gap:5px;align-items:center;flex-wrap:wrap;font-weight:800;margin:4px 0\">invoer → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">× 4</span> → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">+ 2</span> → uitvoer</span><br>As 'n getallesin: <strong>□ × 4 + 2 = △</strong> (□ is die invoer, △ die uitvoer).</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Pas op vir die volgorde</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>(□ + 2) × 4 is 'n <strong>ander</strong> reël: vir □ = 1 gee dit 12, maar □ × 4 + 2 gee 6.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>'n Reël moet vir <strong>elke</strong> invoer-uitvoer-paar werk. \"Tel 5 by\" pas by 1 → 6, maar nie by 2 → 10 nie, so dit kan nie die reël vir daardie tabel wees nie.</span></div></div><div class=\"g4-sim\" id=\"g5-s1404\"><h4>🎮 Watter Reël Pas?</h4><p class=\"how\">Die reëls is op verskillende maniere geskryf: in woorde, as 'n getallesin of as 'n vloeidiagram.</p><div data-k=\"tb\"></div><div data-k=\"opts\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, shuffle } = window.G4;\n  const tb = q(root, 'tb'), opts = q(root, 'opts'), out = q(root, 'out');\n  let right = '', done = false;\n  function fresh() {\n    const a = rnd(2, 6), b = rnd(1, 9), ins = [1, 2, 3, 5].map(x => x + rnd(0, 1) * 0), outs = ins.map(x => a * x + b);\n    // distractors that work for the first pair only (or for none)\n    const cand = [\n      { k: 'w', a, b, ok: true },\n      { k: 's', a, b, ok: true },\n      { k: 'f', a, b, ok: true },\n      { k: 'w', a: 1, b: outs[0] - ins[0], ok: false },\n      { k: 's', a: a + 1, b: Math.max(1, b - 1), ok: false },\n      { k: 'f', a: b > 1 && b !== a ? b : a + 2, b: b > 1 && b !== a ? a : b, ok: false },\n      { k: 'p', a, b, ok: false }\n    ].filter(o => o.ok || !ins.every(x => (o.k === 'p' ? (x + o.b) * o.a : x * o.a + o.b) === a * x + b));\n    const good = cand.filter(o => o.ok)[rnd(0, 2)], bad = shuffle(cand.filter(o => !o.ok)).slice(0, 3);\n    const all = shuffle([good].concat(bad));\n    right = String(all.indexOf(good)); done = false;\n    tb.innerHTML = '<table style=\"margin:6px auto;border-collapse:collapse;font-size:20px\"><tr><th style=\"padding:4px 8px;text-align:left\">' + L.input + '</th>' + ins.map(v => '<td style=\"padding:4px 10px\">' + v + '</td>').join('') + '</tr><tr><th style=\"padding:4px 8px;text-align:left\">' + L.output + '</th>' + outs.map(v => '<td style=\"padding:4px 10px\">' + v + '</td>').join('') + '</tr></table>';\n    opts.innerHTML = all.map((o, i) => '<button class=\"g4-btn ghost\" data-o=\"' + i + '\" style=\"display:block;width:100%;margin:6px 0;font-size:18px;text-align:left\">' + L.form(o.k, o.a, o.b) + '</button>').join('');\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.o === undefined || done) return;\n    const ok = b.dataset.o === right; if (ok) done = true;\n    b.setAttribute('aria-pressed', 'true');\n    out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = ok ? L.good : L.bad;\n  });\n  fresh();\n})(__rev({\"input\":\"Invoer\",\"output\":\"Uitvoer\",\"ask\":\"Watter reël werk vir elke paar in die tabel? Tik daarop.\",\"good\":\"Reg! Dit werk vir elke paar, nie net die eerste een nie.\",\"bad\":\"Nie heeltemal nie. Toets daardie reël op elke paar in die tabel.\",\"form\":{\"__fn\":\"(k, a, b) => k === 'w' ? (a === 1 ? 'Tel ' + b + ' by.' : 'Vermenigvuldig met ' + a + ', tel dan ' + b + ' by.') : k === 's' ? '□ × ' + a + ' + ' + b + ' = △' : k === 'p' ? '(□ + ' + b + ') × ' + a + ' = △' : 'invoer → × ' + a + ' → + ' + b + ' → uitvoer'\"}}), document.getElementById('g5-s1404')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Doen eers wat tussen hakies is. Sonder hakies vermenigvuldig jy voor jy optel.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Watter getallesin pas by \"vermenigvuldig met 4, tel dan 2 by\"?",
     "options": [
      "□ × 4 + 2 = △",
      "(□ + 2) × 4 = △",
      "□ + 4 × 2 = △",
      "□ × 2 + 4 = △"
     ],
     "answer": 0,
     "topic": "Reëls beskryf"
    },
    {
     "type": "mc",
     "text": "Watter woorde pas by hierdie vloeidiagram?<span style=\"display:inline-flex;gap:5px;align-items:center;flex-wrap:wrap;font-weight:800;margin:4px 0\">invoer → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">× 3</span> → <span style=\"border:2px solid #f59e0b;border-radius:8px;padding:1px 7px\">− 1</span> → uitvoer</span>",
     "options": [
      "Trek 1 af, vermenigvuldig dan met 3.",
      "Vermenigvuldig met 1, trek dan 3 af.",
      "Tel 3 by, trek dan 1 af.",
      "Vermenigvuldig met 3, trek dan 1 af."
     ],
     "answer": 3,
     "topic": "Reëls beskryf"
    },
    {
     "type": "mc",
     "text": "Watter reël pas by elke paar in die tabel?<table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"padding:3px 8px;text-align:left\">invoer</th><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">1</td><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">2</td><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">3</td></tr><tr><th style=\"padding:3px 8px;text-align:left\">uitvoer</th><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">7</td><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">11</td><td style=\"padding:3px 10px;border-left:1px solid rgba(128,128,128,.3)\">15</td></tr></table>",
     "options": [
      "× 7",
      "× 5, dan + 2",
      "× 4, dan + 3",
      "+ 6"
     ],
     "answer": 2,
     "topic": "Reëls beskryf"
    },
    {
     "type": "input",
     "text": "Gebruik □ × 6 − 4 = △. Wat is △ as □ = 5?",
     "answer": "26",
     "topic": "Reëls beskryf"
    },
    {
     "type": "mc",
     "text": "Is (□ + 3) × 2 dieselfde reël as □ × 2 + 3?",
     "options": [
      "Ja, maar net vir ewe getalle.",
      "Nee: hulle gebruik verskillende getalle.",
      "Nee: vir □ = 1 gee hulle 8 en 5.",
      "Ja, altyd."
     ],
     "answer": 2,
     "topic": "Reëls beskryf"
    },
    {
     "type": "input",
     "text": "Die reël is \"tel 7 by, vermenigvuldig dan met 3\". Wat is die uitvoer vir die invoer 4?",
     "answer": "33",
     "topic": "Reëls beskryf"
    },
    {
     "type": "mc",
     "text": "\"Elke uitvoer is 5 meer as die dubbel van die invoer.\" Watter vloeidiagram wys dit?",
     "options": [
      "+ 2 → × 5",
      "× 2 → + 5",
      "+ 5 → × 2",
      "× 5 → + 2"
     ],
     "answer": 1,
     "topic": "Reëls beskryf"
    },
    {
     "type": "mc",
     "text": "Kaartjies kos R15 elk, plus 'n besprekingsfooi van R20 vir die hele groep. Watter getallesin gee die koste △ vir □ kaartjies?",
     "options": [
      "□ × 15 + 20 = △",
      "□ × 20 + 15 = △",
      "(□ + 20) × 15 = △",
      "□ + 15 + 20 = △"
     ],
     "answer": 0,
     "topic": "Reëls beskryf"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 14,
  "chapterName": "Getal- en Meetkundige Patrone",
  "topics": [
   {
    "name": "Getalrye",
    "questions": [
     {
      "num": "1",
      "text": "Skryf die volgende drie getalle.",
      "parts": [
       {
        "label": "a)",
        "text": "14; 21; 28; …",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "3; 6; 12; …",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "900; 810; 720; …",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Skryf die reël van elke ry.",
      "parts": [
       {
        "label": "a)",
        "text": "2; 20; 200; 2 000",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "1 000; 500; 250; 125",
        "marks": 1
       }
      ]
     },
     {
      "num": "3",
      "text": "Maak jou eie ry met 'n konstante verskil. Skryf sy reël in woorde.",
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
    "name": "Vloeidiagramme",
    "questions": [
     {
      "num": "4",
      "text": "Die reël is × 5, dan + 1. Vind die uitvoere vir hierdie invoere.",
      "parts": [
       {
        "label": "a)",
        "text": "2",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "4",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "7",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "10",
        "marks": 1
       }
      ]
     },
     {
      "num": "5",
      "text": "Die reël is × 5, dan + 1. Watter invoer gee die uitvoer 41?",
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
    "name": "Meetkundige patrone",
    "questions": [
     {
      "num": "6",
      "text": "Die vierkantpatroon gebruik 4; 7; 10; … vuurhoutjies. Hoeveel vuurhoutjies is in:",
      "parts": [
       {
        "label": "a)",
        "text": "stadium 4?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "stadium 5?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "stadium 6?",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "stadium 10?",
        "marks": 2
       }
      ]
     },
     {
      "num": "7",
      "text": "Beskryf die reël van die vierkantpatroon in jou eie woorde.",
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
      "text": "'n Ry huise gebruik 5; 9; 13; … vuurhoutjies. Hoeveel vuurhoutjies is in stadium 8?",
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
    "name": "Reëls beskryf",
    "questions": [
     {
      "num": "9",
      "text": "Die reël is \"vermenigvuldig met 2, tel dan 5 by\".",
      "parts": [
       {
        "label": "a)",
        "text": "Skryf die reël as 'n getallesin met □ en △.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Wat is die uitvoer vir invoer 1?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Wat is die uitvoer vir invoer 3?",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "Wat is die uitvoer vir invoer 5?",
        "marks": 1
       }
      ]
     },
     {
      "num": "10",
      "text": "Teken die reël \"vermenigvuldig met 2, tel dan 5 by\" as 'n vloeidiagram.",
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
  "chapter": 14,
  "chapterName": "Hoofstuk 14 — Getal- en Meetkundige Patrone",
  "topics": [
   {
    "name": "Getalrye",
    "answers": [
     {
      "num": "Q1a",
      "ans": "35; 42; 49",
      "note": "+ 7"
     },
     {
      "num": "Q1b",
      "ans": "24; 48; 96",
      "note": "× 2"
     },
     {
      "num": "Q1c",
      "ans": "630; 540; 450",
      "note": "− 90"
     },
     {
      "num": "Q2a",
      "ans": "× 10",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "÷ 2",
      "note": ""
     },
     {
      "num": "Q3",
      "ans": "—",
      "note": "dieselfde getal word elke keer bygetel (of afgetrek)"
     }
    ]
   },
   {
    "name": "Vloeidiagramme",
    "answers": [
     {
      "num": "Q4a",
      "ans": "11",
      "note": ""
     },
     {
      "num": "Q4b",
      "ans": "21",
      "note": ""
     },
     {
      "num": "Q4c",
      "ans": "36",
      "note": ""
     },
     {
      "num": "Q4d",
      "ans": "51",
      "note": ""
     },
     {
      "num": "Q5",
      "ans": "8",
      "note": "41 − 1 = 40; 40 ÷ 5 = 8"
     }
    ]
   },
   {
    "name": "Meetkundige patrone",
    "answers": [
     {
      "num": "Q6a",
      "ans": "13",
      "note": ""
     },
     {
      "num": "Q6b",
      "ans": "16",
      "note": ""
     },
     {
      "num": "Q6c",
      "ans": "19",
      "note": ""
     },
     {
      "num": "Q6d",
      "ans": "31",
      "note": "10 × 3 + 1"
     },
     {
      "num": "Q7",
      "ans": "—",
      "note": "begin met 4 en sit 3 by vir elke nuwe vierkant (stadiumnommer × 3, plus 1)"
     },
     {
      "num": "Q8",
      "ans": "33",
      "note": "8 × 4 + 1"
     }
    ]
   },
   {
    "name": "Reëls beskryf",
    "answers": [
     {
      "num": "Q9a",
      "ans": "□ × 2 + 5 = △",
      "note": ""
     },
     {
      "num": "Q9b",
      "ans": "7",
      "note": ""
     },
     {
      "num": "Q9c",
      "ans": "11",
      "note": ""
     },
     {
      "num": "Q9d",
      "ans": "15",
      "note": ""
     },
     {
      "num": "Q10",
      "ans": "□ → × 2 → + 5 → △",
      "note": "invoer → × 2 → + 5 → uitvoer"
     }
    ]
   }
  ]
 }
});
