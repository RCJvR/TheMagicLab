// Math Magician — Grade 4, Chapter 12 (Patrone en Invoer-Uitvoer) — Afrikaans
// Generated from one bilingual source (scripts/math-gr4/gen_ch12.js); edit both languages there.
MathMagician.registerChapter(12, {
 "topics": [
  {
   "id": 1201,
   "chapter": 12,
   "name": "Getalrye",
   "fullName": "Getalrye: tel dieselfde getal by of trek dit af",
   "lesson": {
    "heading": "Getalrye: tel dieselfde getal by of trek dit af",
    "sub": "Hoofstuk 12 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/snail.webp\" srcset=\"/assets/stickers/snail@2x.webp 2x\" alt=\"\"><p>'n <strong>Getalry</strong> is 'n lys getalle wat 'n <strong>reël</strong> volg. Vind die reël en jy kan enige getal in die lys vind.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Konstante verskil</div><p>In baie getalrye <strong>tel</strong> ons elke keer dieselfde getal <strong>by</strong> of <strong>trek</strong> dit <strong>af</strong>. Vind dit deur uit te werk hoeveel elke getal verander: die verandering van een getal na die volgende is deurgaans dieselfde.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Skryf die volgende 3 getalle en die reël</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>4 ; 7 ; 10 ; … Elke getal is 3 meer as die een voor dit: 7 − 4 = 3 en 10 − 7 = 3.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Reël: <strong>tel 3 by</strong>. Volgende: 10 + 3 = <strong>13</strong>, dan <strong>16</strong>, dan <strong>19</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>36 ; 32 ; 28 ; … Die getalle word 4 kleiner. Reël: <strong>trek 4 af</strong>. Volgende: <strong>24 ; 20 ; 16</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Beskryf die reël in jou eie woorde</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>3 ; 6 ; 9 ; … \"Tel elke keer 3 by.\" Jy kan ook sê: \"Dit is die veelvoude van 3\", of \"tel in 3'e\".</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>11 ; 22 ; 33 ; … \"Tel elke keer 11 by\", of \"die veelvoude van 11\".</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Toets jou reël altyd met ELKE getal wat gegee is, nie net die eerste twee nie.</span></div></div><div class=\"g4-sim\" id=\"g4-s1201\"><h4>🎮 Reëlvinder</h4><p class=\"how\">Vind die reël wat die getalry maak. As jou reël werk, verskyn die volgende drie getalle.</p><div class=\"g4-stage\" data-k=\"stage\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"plus\" style=\"font-size:24px;min-width:46px;padding:6px 10px\">+</button><button class=\"g4-btn ghost\" data-k=\"minus\" style=\"font-size:24px;min-width:46px;padding:6px 10px\">−</button><button class=\"g4-btn ghost\" data-k=\"down\" aria-label=\"kleiner\">◀</button><span class=\"g4-big\" data-k=\"rule\" style=\"min-width:56px;text-align:center\"></span><button class=\"g4-btn ghost\" data-k=\"up\" aria-label=\"groter\">▶</button></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"try\">Toets my reël</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4;\n  const out = q(root, 'out'), st = q(root, 'stage');\n  let seq = [], op = '+', step = 1, tried = false, good = false;\n  const app = v => op === '+' ? v + step : v - step;\n  function draw() {\n    const W = 98; let g = '';\n    for (let i = 0; i < 6; i++) {\n      const x = 14 + i * (W + 6), known = i < 3, show = known || good;\n      g += '<rect x=\"' + x + '\" y=\"70\" width=\"' + W + '\" height=\"64\" rx=\"12\" fill=\"' + (known ? 'rgba(59,130,246,.18)' : good ? 'rgba(34,197,94,.22)' : 'rgba(148,163,184,.08)') + '\" stroke=\"' + (known ? '#3b82f6' : good ? '#22c55e' : '#64748b') + '\" stroke-width=\"2.5\"/>';\n      g += '<text x=\"' + (x + W / 2) + '\" y=\"115\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"900\" fill=\"currentColor\" font-family=\"sans-serif\">' + (show ? seq[i] : '?') + '</text>';\n      if (tried && i < (good ? 5 : 2)) {\n        const ok = app(seq[i]) === seq[i + 1], c = ok ? '#22c55e' : '#f43f5e', x2 = x + W + 6;\n        g += '<path d=\"M' + (x + W / 2) + ' 66 Q' + (x + W / 2 + (W + 6) / 2) + ' 20 ' + (x2 + W / 2) + ' 66\" fill=\"none\" stroke=\"' + c + '\" stroke-width=\"3\"/>';\n        g += '<text x=\"' + (x + W + 3) + '\" y=\"34\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"900\" fill=\"' + c + '\" font-family=\"sans-serif\">' + op + step + '</text>';\n      }\n    }\n    st.innerHTML = '<svg viewBox=\"0 0 640 140\" role=\"img\" aria-label=\"' + L.aria + '\">' + g + '</svg>';\n    q(root, 'rule').innerHTML = op + ' ' + step;\n    q(root, 'plus').setAttribute('aria-pressed', op === '+'); q(root, 'minus').setAttribute('aria-pressed', op === '−');\n  }\n  function fresh() {\n    const d = rnd(2, 12), down = rnd(0, 2) === 0;\n    let a = down ? rnd(5 * d + 1, 5 * d + 60) : rnd(0, 2) === 0 ? d : rnd(1, 40);\n    seq = Array.from({ length: 6 }, (_, i) => down ? a - i * d : a + i * d);\n    tried = false; good = false; step = 1; op = '+';\n    out.className = 'g4-out'; out.innerHTML = L.ask; draw();\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    const k = t.dataset.k;\n    if (k === 'new') return fresh();\n    if (good && k !== 'new') return;\n    if (k === 'plus') op = '+'; else if (k === 'minus') op = '−';\n    else if (k === 'up') step = Math.min(20, step + 1); else if (k === 'down') step = Math.max(1, step - 1);\n    if (k !== 'try') { tried = false; out.className = 'g4-out'; out.innerHTML = L.ask; draw(); return; }\n    tried = true;\n    const bad = [0, 1].find(i => app(seq[i]) !== seq[i + 1]);\n    good = bad === undefined;\n    draw();\n    out.className = 'g4-out ' + (good ? 'good' : 'bad');\n    out.innerHTML = good ? L.yes(op, step, seq[3], seq[4], seq[5]) : L.no(seq[bad], op, step, app(seq[bad]), seq[bad + 1]);\n  });\n  fresh();\n})(__rev({\"aria\":\"'n Getalry\",\"ask\":\"Kies + of − en stel die getal, en tik dan Toets my reël.\",\"yes\":{\"__fn\":\"(o, s, a, b, c) => 'Jou reël werk! Die reël is elke keer <b>' + o + ' ' + s + '</b>, so die volgende drie getalle is <b>' + a + ' ; ' + b + ' ; ' + c + '</b>.'\"},\"no\":{\"__fn\":\"(x, o, s, got, want) => 'Nie hierdie reël nie: ' + x + ' ' + o + ' ' + s + ' = ' + got + ', maar die volgende getal is ' + want + '. Kyk hoeveel die getalle verander en probeer weer.'\"}}), document.getElementById('g4-s1201')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Skryf die verandering tussen elke paar getalle bo die getalry (+3, +3, +3). As die veranderings almal dieselfde is, is die reël om daardie getal by te tel (of af te trek).</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Wat is die volgende getal?<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">5 ; 9 ; 13 ; …</div>",
     "answer": "17",
     "topic": "Getalrye"
    },
    {
     "type": "input",
     "text": "Skryf die volgende drie getalle. (Tik hulle soos 5; 6; 7.)<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">58 ; 53 ; 48 ; …</div>",
     "answer": "43; 38; 33",
     "topic": "Getalrye"
    },
    {
     "type": "mc",
     "text": "Watter reël beskryf hierdie getalry?<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">3 ; 6 ; 9 ; 12 ; …</div>",
     "options": [
      "tel 3 by",
      "maal met 3",
      "trek 3 af",
      "tel 6 by"
     ],
     "answer": 0,
     "topic": "Getalrye"
    },
    {
     "type": "input",
     "text": "Skryf die volgende drie getalle. (Tik hulle soos 5; 6; 7.)<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">12 ; 24 ; 36 ; …</div>",
     "answer": "48; 60; 72",
     "topic": "Getalrye"
    },
    {
     "type": "input",
     "text": "Wat is die volgende getal?<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">100 ; 93 ; 86 ; …</div>",
     "answer": "79",
     "topic": "Getalrye"
    },
    {
     "type": "input",
     "text": "Wat is die ontbrekende getal?<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0\">8 ; __ ; 20 ; 26</div>",
     "answer": "14",
     "topic": "Getalrye"
    },
    {
     "type": "input",
     "text": "Die getalry 5 ; 10 ; 15 ; 20 ; … gaan aan. Wat is die 10de getal?<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">5 ; 10 ; 15 ; 20 ; …</div>",
     "answer": "50",
     "topic": "Getalrye"
    },
    {
     "type": "input",
     "text": "Lebo het R20 in haar spaarbussie. Sy sit elke week R5 by. Hoeveel geld is ná 6 weke in die bussie?",
     "answer": "R50",
     "topic": "Getalrye"
    }
   ]
  },
  {
   "id": 1202,
   "chapter": 12,
   "name": "Ander getalpatrone",
   "fullName": "Ander getalpatrone: verdubbel, groeiende gapings en meer",
   "lesson": {
    "heading": "Ander getalpatrone: verdubbel, groeiende gapings en meer",
    "sub": "Hoofstuk 12 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/rabbit.webp\" srcset=\"/assets/stickers/rabbit@2x.webp 2x\" alt=\"\"><p>Nie elke patroon tel dieselfde getal by nie. Party getalle <strong>verdubbel</strong>, party gapings <strong>groei</strong>, en party getalle word uit die getalle voor hulle gemaak.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Soek die reël</div><p>Kyk eers na die <strong>gapings</strong> (verskille) tussen die getalle. As die gapings nie dieselfde is nie, kyk of elke getal die <strong>dubbel</strong> (of 3 keer) van die een voor dit is, of die gapings in 'n patroon <strong>groei</strong>, of of elke getal die <strong>som van die twee voor dit</strong> is.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vier soorte patrone</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>1 ; 2 ; 4 ; 8 ; … elke getal word <strong>verdubbel</strong>: volgende 16, 32, 64.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>1 ; 2 ; 4 ; 7 ; 11 ; … die gapings is 1, 2, 3, 4: hulle <strong>groei met 1</strong>. Volgende gaping 5: 11 + 5 = 16.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>1 ; 1 ; 2 ; 3 ; 5 ; … <strong>tel die twee getalle voor dit bymekaar</strong>: 3 + 5 = 8, dan 5 + 8 = 13.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>64 ; 32 ; 16 ; … elke getal word <strong>gehalveer</strong>: volgende 8, 4, 2.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Hoekom ons die reël skryf</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>1 ; 2 ; 4 ; … kan verdubbel wees (volgende 8) OF gapings wat met 1 groei (volgende 7).</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Met net drie getalle pas albei reëls. Skryf dus altyd die reël neer wat jy gebruik het.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Met meer getalle kan jy sien: 1 ; 2 ; 4 ; 8 verdubbel, en 1 ; 2 ; 4 ; 7 het groeiende gapings.</span></div></div><div class=\"g4-sim\" id=\"g4-s1202\"><h4>🎮 Patroonspeurder</h4><p class=\"how\">Hierdie patrone tel nie elke keer dieselfde getal by nie. Vind die volgende getal.</p><div class=\"g4-stage\" data-k=\"stage\"></div><div class=\"g4-row\" data-k=\"opts\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"gaps\" aria-pressed=\"false\">Wys die gapings</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, shuffle } = window.G4;\n  const out = q(root, 'out'), st = q(root, 'stage'), opts = q(root, 'opts');\n  const TYPES = ['dbl', 'fib', 'grow', 'half', 'tri3', 'grow', 'dbl', 'fib'];\n  let t = '', s = [], nx = 0, gaps = false, done = false, turn = rnd(0, 7);\n  function draw() {\n    const n = s.length + 1, W = Math.min(98, 600 / n - 8); let g = '';\n    for (let i = 0; i < n; i++) {\n      const x = 14 + i * (W + 8), last = i === n - 1, show = !last || done;\n      g += '<rect x=\"' + x + '\" y=\"62\" width=\"' + W + '\" height=\"60\" rx=\"12\" fill=\"' + (last ? (done ? 'rgba(34,197,94,.22)' : 'rgba(245,158,11,.16)') : 'rgba(59,130,246,.18)') + '\" stroke=\"' + (last ? (done ? '#22c55e' : '#f59e0b') : '#3b82f6') + '\" stroke-width=\"2.5\"/>';\n      g += '<text x=\"' + (x + W / 2) + '\" y=\"103\" text-anchor=\"middle\" font-size=\"' + (W < 80 ? 28 : 32) + '\" font-weight=\"900\" fill=\"currentColor\" font-family=\"sans-serif\">' + (show ? (last ? nx : s[i]) : '?') + '</text>';\n      if (gaps && i < n - 2) {\n        const d = s[i + 1] - s[i];\n        g += '<path d=\"M' + (x + W / 2) + ' 58 Q' + (x + W + 4) + ' 12 ' + (x + W * 1.5 + 8) + ' 58\" fill=\"none\" stroke=\"#a78bfa\" stroke-width=\"3\"/><text x=\"' + (x + W + 4) + '\" y=\"30\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"900\" fill=\"#c4b5fd\" font-family=\"sans-serif\">' + (d >= 0 ? '+' : '−') + Math.abs(d) + '</text>';\n      }\n    }\n    st.innerHTML = '<svg viewBox=\"0 0 640 130\" role=\"img\" aria-label=\"' + L.aria + '\">' + g + '</svg>';\n  }\n  function fresh() {\n    t = TYPES[turn++ % TYPES.length];\n    if (t === 'dbl') { const a = rnd(1, 5); s = [a, 2 * a, 4 * a, 8 * a, 16 * a]; nx = 32 * a; }\n    if (t === 'half') { const a = rnd(1, 3) * 32; s = [a * 2, a, a / 2, a / 4, a / 8]; nx = a / 16; }\n    if (t === 'fib') { let a = rnd(1, 4), b = rnd(a, a + 3); s = [a, b]; while (s.length < 5) s.push(s[s.length - 1] + s[s.length - 2]); nx = s[3] + s[4]; }\n    if (t === 'grow') { const a = rnd(1, 15), g0 = rnd(1, 3); s = [a]; for (let i = 0; i < 4; i++) s.push(s[i] + g0 + i); nx = s[4] + g0 + 4; }\n    if (t === 'tri3') { const a = rnd(1, 3); s = [a, 3 * a, 9 * a, 27 * a]; nx = 81 * a; }\n    const last = s[s.length - 1], d = last - s[s.length - 2];\n    const set = new Set([nx]); [last + d, last + d + 1, nx + 1, nx - 1, last * 2, last + 2 * d].forEach(v => { if (set.size < 4 && v > 0 && Number.isInteger(v)) set.add(v); });\n    opts.innerHTML = shuffle([...set]).map(v => '<button class=\"g4-btn ghost\" data-v=\"' + v + '\" style=\"min-width:76px;font-size:20px\">' + v + '</button>').join('');\n    gaps = false; done = false; out.className = 'g4-out'; out.innerHTML = L.ask; draw();\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('[data-v]');\n    if (b && !done) {\n      const v = +b.getAttribute('data-v'), ok = v === nx, n = s.length;\n      if (ok) done = true;\n      b.style.borderColor = ok ? '#22c55e' : '#f43f5e';\n      out.className = 'g4-out ' + (ok ? 'good' : 'bad');\n      out.innerHTML = (ok ? L.right : L.tryAgain(v)) + (ok ? ' ' + L.why(t, s[n - 2], s[n - 1], nx) : '');\n      draw(); return;\n    }\n    const t2 = e.target.closest('button'); if (!t2) return;\n    if (t2.dataset.k === 'gaps') { gaps = !gaps; t2.setAttribute('aria-pressed', gaps); draw(); }\n    if (t2.dataset.k === 'new') { q(root, 'gaps').setAttribute('aria-pressed', 'false'); fresh(); }\n  });\n  fresh();\n})(__rev({\"aria\":\"'n Getalpatroon\",\"ask\":\"Watter getal kom volgende? Tik Wys die gapings as jy 'n leidraad nodig het.\",\"right\":\"Reg!\",\"tryAgain\":{\"__fn\":\"v => v + ' pas nie. Kyk na die gapings, of probeer maal.'\"},\"why\":{\"__fn\":\"(t, p, l, n) => t === 'dbl' ? 'Elke getal is die dubbel van die een voor dit: ' + l + ' × 2 = ' + n + '.' : t === 'half' ? 'Elke getal is die helfte van die een voor dit: ' + l + ' ÷ 2 = ' + n + '.' : t === 'tri3' ? 'Elke getal is 3 keer die een voor dit: ' + l + ' × 3 = ' + n + '.' : t === 'fib' ? 'Tel die twee getalle voor dit bymekaar: ' + p + ' + ' + l + ' = ' + n + '.' : 'Die gapings word elke keer 1 groter. Die laaste gaping was ' + (l - p) + ', so tel ' + (l - p + 1) + ' by: ' + l + ' + ' + (l - p + 1) + ' = ' + n + '.'\"}}), document.getElementById('g4-s1202')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Gapings almal dieselfde: tel by of trek af. Gapings verdubbel ook: die getalle verdubbel. Gapings groei met 1: tel elke keer een meer by.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Wat is die volgende getal?<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">5 ; 10 ; 20 ; 40 ; …</div>",
     "answer": "80",
     "topic": "Ander getalpatrone"
    },
    {
     "type": "input",
     "text": "Wat is die volgende getal?<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">2 ; 2 ; 4 ; 6 ; 10 ; …</div>",
     "answer": "16",
     "topic": "Ander getalpatrone"
    },
    {
     "type": "input",
     "text": "Wat is die volgende getal?<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">5 ; 6 ; 8 ; 11 ; 15 ; …</div>",
     "answer": "20",
     "topic": "Ander getalpatrone"
    },
    {
     "type": "input",
     "text": "Wat is die volgende getal?<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">80 ; 40 ; 20 ; …</div>",
     "answer": "10",
     "topic": "Ander getalpatrone"
    },
    {
     "type": "mc",
     "text": "Watter reël beskryf hierdie patroon?<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">2 ; 6 ; 18 ; 54 ; …</div>",
     "options": [
      "maal met 2",
      "tel 4 by",
      "tel 12 by",
      "maal met 3"
     ],
     "answer": 3,
     "topic": "Ander getalpatrone"
    },
    {
     "type": "input",
     "text": "Wat is die volgende getal?<div style=\"text-align:center;font-size:26px;font-weight:900;margin:12px 0;letter-spacing:.02em\">3 ; 4 ; 6 ; 9 ; 13 ; …</div>",
     "answer": "18",
     "topic": "Ander getalpatrone"
    },
    {
     "type": "mc",
     "text": "Watter getalry volg die reël \"verdubbel die getal elke keer\"?",
     "options": [
      "3 ; 5 ; 7 ; 9",
      "3 ; 4 ; 6 ; 9",
      "3 ; 6 ; 12 ; 24",
      "3 ; 6 ; 9 ; 12"
     ],
     "answer": 2,
     "topic": "Ander getalpatrone"
    },
    {
     "type": "input",
     "text": "Op dag 1 ken een leerder 'n geheim. Elke dag vertel elke leerder wat dit ken een nuwe leerder, so die getal wat dit ken verdubbel. Hoeveel leerders ken die geheim op dag 6?",
     "answer": "32",
     "topic": "Ander getalpatrone"
    }
   ]
  },
  {
   "id": 1203,
   "chapter": 12,
   "name": "Meetkundige patrone",
   "fullName": "Meetkundige patrone: vuurhoutjies, kolletjies en teëls",
   "lesson": {
    "heading": "Meetkundige patrone: vuurhoutjies, kolletjies en teëls",
    "sub": "Hoofstuk 12 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/bee.webp\" srcset=\"/assets/stickers/bee@2x.webp 2x\" alt=\"\"><p>Patrone kan ook van vorms gemaak word. Tel die dele van elke prent en 'n getalpatroon verskyn.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Meetkundige patroon</div><p>In 'n <strong>meetkundige patroon</strong> groei elke prent volgens dieselfde reël. Tel die vuurhoutjies, kolletjies of teëls in elke prent, skryf die getalle in 'n <strong>tabel</strong>, en soek die reël.</p></div><svg viewBox=\"0 0 328 78\" style=\"display:block;width:100%;max-width:426px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(23.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"41.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 1</text><g transform=\"translate(106.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"142.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 2</text><g transform=\"translate(208.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"0.0\" x2=\"104.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"36.0\" x2=\"104.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"108.0\" y1=\"4.0\" x2=\"108.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"108.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"262.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 3</text></svg><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vierkante van vuurhoutjies</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Patroon 1 het 4 vuurhoutjies, patroon 2 het 7, patroon 3 het 10.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Elke nuwe vierkant deel een sy, so dit het net <strong>3 meer</strong> vuurhoutjies nodig.<table style=\"border-collapse:collapse;margin:12px auto;font-size:18px\"><tr><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">Patroon</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">1</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">2</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">3</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">4</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">5</td></tr><tr><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">Vuurhoutjies</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">4</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">7</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">10</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">13</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">16</td></tr></table></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Reël in woorde: \"Begin met 4 en tel 3 by vir elke nuwe vierkant.\"</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vierkante van kolletjies</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Patroon 1: 1 kolletjie. Patroon 2: 2 rye van 2 = 4 kolletjies. Patroon 3: 3 rye van 3 = 9 kolletjies.<svg viewBox=\"0 0 388 112.4\" style=\"display:block;width:100%;max-width:505px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(32.2,60.8)\"><circle cx=\"8.8\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/></g><text x=\"41.0\" y=\"104.4\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 1</text><g transform=\"translate(123.4,43.2)\"><circle cx=\"8.8\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/></g><text x=\"141.0\" y=\"104.4\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 2</text><g transform=\"translate(214.6,25.6)\"><circle cx=\"8.8\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/></g><text x=\"241.0\" y=\"104.4\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 3</text><g transform=\"translate(306.0,8.0)\"><circle cx=\"8.8\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"61.6\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"61.6\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"61.6\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"61.6\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"61.6\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"61.6\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"61.6\" cy=\"61.6\" r=\"5.6\" fill=\"#3b82f6\"/></g><text x=\"341.2\" y=\"104.4\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 4</text></svg></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Die gapings is 3, 5, 7: hulle groei elke keer met 2.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Patroon 5 het 5 rye van 5 kolletjies: 5 × 5 = <strong>25</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Patroon ver vorentoe, en terugwerk</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Vierkante van vuurhoutjies begin met 4, en elke nuwe patroon voeg 3 by. Hoeveel vuurhoutjies is in patroon 15?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Van patroon 1 tot patroon 15 is daar 14 stappe: 14 × 3 = 42. Dan is dit 4 + 42 = <strong>46</strong> vuurhoutjies.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Watter patroon het 34 vuurhoutjies? Trek die eerste 4 af: 34 − 4 = 30. Dan is dit 30 ÷ 3 = 10 stappe ná patroon 1, so dit is <strong>patroon 11</strong>.</span></div></div><div class=\"g4-sim\" id=\"g4-s1203\"><h4>🎮 Patroonbouer</h4><p class=\"how\">Voorspel hoe groot 'n latere patroon sal wees. Bou die volgende patroon om jou denke te toets.</p><div data-k=\"goal\" style=\"font-size:19px;font-weight:700\"></div><div class=\"g4-stage\" data-k=\"stage\"></div><div data-k=\"count\" style=\"font-size:17px;font-weight:700\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"build\">Bou die volgende patroon</button></div><div class=\"g4-row\"><input class=\"g4-input\" data-k=\"ans\" inputmode=\"numeric\" aria-label=\"Antwoord\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const out = q(root, 'out'), st = q(root, 'stage'), inp = q(root, 'ans');\n  const KINDS = ['sq', 'tri', 'dot', 'L'], CNT = { sq: n => 3 * n + 1, tri: n => 2 * n + 1, dot: n => n * n, L: n => 2 * n + 1 };\n  let kind = 'sq', m = 3, N = 5, turn = rnd(0, 3);\n  function draw() {\n    const from = Math.max(1, m - 2), ns = []; for (let i = from; i <= m; i++) ns.push(i);\n    st.innerHTML = L.pat(kind, ns, kind === 'dot' ? 34 : 38, L.patW);\n    q(root, 'count').innerHTML = L.counts(kind, ns.map(n => n + ' → ' + CNT[kind](n)).join(' · '));\n  }\n  function fresh() {\n    kind = KINDS[turn++ % 4]; m = 3; N = kind === 'dot' ? rnd(5, 6) : rnd(5, 8);\n    q(root, 'goal').innerHTML = L.goal(kind, N); inp.value = '';\n    q(root, 'build').disabled = false;\n    out.className = 'g4-out'; out.innerHTML = L.ask; draw();\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    const k = t.dataset.k;\n    if (k === 'new') fresh();\n    else if (k === 'build' && m < N) { m++; t.disabled = m >= N; out.className = 'g4-out'; out.innerHTML = L.built(m); draw(); }\n    else if (k === 'check') {\n      const v = num(inp.value), c = CNT[kind](N);\n      if (v === null) { out.className = 'g4-out bad'; out.innerHTML = L.empty; return; }\n      out.className = 'g4-out ' + (v === c ? 'good' : 'bad');\n      out.innerHTML = v === c ? L.yes(kind, N, c) : L.no(kind, v);\n    }\n  });\n  inp.addEventListener('keydown', e => { if (e.key === 'Enter') q(root, 'check').click(); });\n  fresh();\n})(__rev({\"pat\":{\"__fn\":\"function (kind, ns, u, lab) {\\n  u = u || 34; let g = '', X = 6; const H = [];\\n  const stick = (x1, y1, x2, y2) => '<line x1=\\\"' + x1.toFixed(1) + '\\\" y1=\\\"' + y1.toFixed(1) + '\\\" x2=\\\"' + x2.toFixed(1) + '\\\" y2=\\\"' + y2.toFixed(1) + '\\\" stroke=\\\"#d97706\\\" stroke-width=\\\"5\\\" stroke-linecap=\\\"round\\\"/><circle cx=\\\"' + x2.toFixed(1) + '\\\" cy=\\\"' + y2.toFixed(1) + '\\\" r=\\\"4.5\\\" fill=\\\"#dc2626\\\"/>';\\n  const cut = (a, b, p) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return stick(a[0] + dx / l * p, a[1] + dy / l * p, b[0] - dx / l * p, b[1] - dy / l * p); };\\n  const shapes = ns.map(n => {\\n    let s = '', w = 0, h = 0;\\n    if (kind === 'sq') { const P = (i, j) => [i * u, j * u]; for (let i = 0; i < n; i++) s += cut(P(i, 0), P(i + 1, 0), 4) + cut(P(i, 1), P(i + 1, 1), 4); for (let i = 0; i <= n; i++) s += cut(P(i, 0), P(i, 1), 4); w = n * u; h = u; }\\n    if (kind === 'tri') {\\n      const th = u * 0.866, B = i => [i * u, th], T = i => [u / 2 + i * u, 0];\\n      for (let k = 0; k < n; k++) s += k % 2 ? cut(T((k - 1) / 2), T((k + 1) / 2), 4) : cut(B(k / 2), B(k / 2 + 1), 4);\\n      for (let m = 0; m <= n; m++) s += m % 2 ? cut(T((m - 1) / 2), B((m + 1) / 2), 4) : cut(B(m / 2), T(m / 2), 4);\\n      w = Math.max(Math.ceil(n / 2) * u, u / 2 + Math.floor(n / 2) * u); h = th;\\n    }\\n    if (kind === 'dot') { const sp = u * 0.55; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += '<circle cx=\\\"' + (i * sp + sp / 2).toFixed(1) + '\\\" cy=\\\"' + (j * sp + sp / 2).toFixed(1) + '\\\" r=\\\"' + (sp * 0.32).toFixed(1) + '\\\" fill=\\\"#3b82f6\\\"/>'; w = n * sp; h = n * sp; }\\n    if (kind === 'L') { const t = u * 0.6, sq = (i, j, f) => '<rect x=\\\"' + (i * t) + '\\\" y=\\\"' + (j * t) + '\\\" width=\\\"' + t + '\\\" height=\\\"' + t + '\\\" fill=\\\"' + f + '\\\" stroke=\\\"#1e3a8a\\\" stroke-width=\\\"2\\\"/>'; for (let k = 0; k <= n; k++) s += sq(0, k, k === n ? '#f59e0b' : '#60a5fa'); for (let k = 1; k <= n; k++) s += sq(k, n, '#60a5fa'); w = (n + 1) * t; h = (n + 1) * t; }\\n    return { n: n, s: s, w: w, h: h };\\n  });\\n  const top = Math.max(...shapes.map(o => o.h));\\n  shapes.forEach(o => {\\n    const cw = Math.max(o.w, 70);\\n    g += '<g transform=\\\"translate(' + (X + (cw - o.w) / 2).toFixed(1) + ',' + (8 + top - o.h).toFixed(1) + ')\\\">' + o.s + '</g>';\\n    if (lab) g += '<text x=\\\"' + (X + cw / 2).toFixed(1) + '\\\" y=\\\"' + (top + 34) + '\\\" text-anchor=\\\"middle\\\" font-size=\\\"15\\\" font-weight=\\\"800\\\" fill=\\\"currentColor\\\" font-family=\\\"sans-serif\\\">' + lab + ' ' + o.n + '</text>';\\n    X += cw + 30;\\n  });\\n  return '<svg viewBox=\\\"0 0 ' + (X - 18).toFixed(0) + ' ' + (top + (lab ? 42 : 18)) + '\\\" style=\\\"display:block;width:100%;max-width:' + Math.min(560, (X - 18) * 1.3).toFixed(0) + 'px;margin:12px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\n}\"},\"patW\":\"Patroon\",\"counts\":{\"__fn\":\"(k, s) => (k === 'sq' || k === 'tri' ? 'Vuurhoutjies: ' : k === 'dot' ? 'Kolletjies: ' : 'Teëls: ') + s\"},\"goal\":{\"__fn\":\"(k, n) => 'Hoeveel ' + (k === 'sq' || k === 'tri' ? 'vuurhoutjies' : k === 'dot' ? 'kolletjies' : 'teëls') + ' is in <b>patroon ' + n + '</b>?'\"},\"ask\":\"Vind die reël, of bou meer patrone en tel. Tik jou antwoord en tik Toets.\",\"built\":{\"__fn\":\"n => 'Patroon ' + n + ' is gebou. Tel dit, en kyk hoeveel dit gegroei het.'\"},\"empty\":\"Tik eers 'n getal.\",\"yes\":{\"__fn\":\"(k, n, c) => 'Reg! Patroon ' + n + ' het ' + c + '. ' + (k === 'sq' ? 'Elke nuwe vierkant het 3 vuurhoutjies meer nodig: 4 ; 7 ; 10 ; 13 ; …' : k === 'tri' ? 'Elke nuwe driehoek het 2 vuurhoutjies meer nodig: 3 ; 5 ; 7 ; 9 ; …' : k === 'dot' ? 'Patroon ' + n + ' is \\\\'n vierkant van ' + n + ' rye van ' + n + ' kolletjies: ' + n + ' × ' + n + ' = ' + c + '.' : 'Elke patroon voeg een teël by elke arm: 3 ; 5 ; 7 ; 9 ; …')\"},\"no\":{\"__fn\":\"(k, v) => v + ' is nie reg nie. ' + (k === 'sq' ? 'Kyk hoeveel vuurhoutjies elke nuwe vierkant byvoeg.' : k === 'tri' ? 'Kyk hoeveel vuurhoutjies elke nuwe driehoek byvoeg.' : k === 'dot' ? 'Hoeveel rye en hoeveel kolletjies in elke ry?' : 'Hoeveel teëls voeg elke nuwe patroon by?') + ' Tik Bou die volgende patroon om te kyk.'\"}}), document.getElementById('g4-s1203')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Maak 'n tabel: patroonnommer in die boonste ry, die getal in die onderste ry. Kyk dan hoeveel die getal van een patroon na die volgende groei.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Hoeveel vuurhoutjies is in patroon 6?<svg viewBox=\"0 0 328 78\" style=\"display:block;width:100%;max-width:426px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(23.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"41.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 1</text><g transform=\"translate(106.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"142.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 2</text><g transform=\"translate(208.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"0.0\" x2=\"104.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"36.0\" x2=\"104.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"108.0\" y1=\"4.0\" x2=\"108.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"108.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"262.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 3</text></svg>",
     "answer": "19",
     "topic": "Meetkundige patrone"
    },
    {
     "type": "input",
     "text": "Hoeveel vuurhoutjies is in patroon 4?<svg viewBox=\"0 0 290 73.176\" style=\"display:block;width:100%;max-width:377px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(23.0,8.0)\"><line x1=\"4.0\" y1=\"31.2\" x2=\"32.0\" y2=\"31.2\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"31.2\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"2.0\" y1=\"27.7\" x2=\"16.0\" y2=\"3.5\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"16.0\" cy=\"3.5\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"20.0\" y1=\"3.5\" x2=\"34.0\" y2=\"27.7\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"34.0\" cy=\"27.7\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"41.0\" y=\"65.176\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 1</text><g transform=\"translate(114.0,8.0)\"><line x1=\"4.0\" y1=\"31.2\" x2=\"32.0\" y2=\"31.2\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"31.2\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"22.0\" y1=\"0.0\" x2=\"50.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"2.0\" y1=\"27.7\" x2=\"16.0\" y2=\"3.5\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"16.0\" cy=\"3.5\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"20.0\" y1=\"3.5\" x2=\"34.0\" y2=\"27.7\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"34.0\" cy=\"27.7\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"38.0\" y1=\"27.7\" x2=\"52.0\" y2=\"3.5\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"52.0\" cy=\"3.5\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"141.0\" y=\"65.176\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 2</text><g transform=\"translate(206.0,8.0)\"><line x1=\"4.0\" y1=\"31.2\" x2=\"32.0\" y2=\"31.2\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"31.2\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"22.0\" y1=\"0.0\" x2=\"50.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"31.2\" x2=\"68.0\" y2=\"31.2\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"31.2\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"2.0\" y1=\"27.7\" x2=\"16.0\" y2=\"3.5\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"16.0\" cy=\"3.5\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"20.0\" y1=\"3.5\" x2=\"34.0\" y2=\"27.7\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"34.0\" cy=\"27.7\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"38.0\" y1=\"27.7\" x2=\"52.0\" y2=\"3.5\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"52.0\" cy=\"3.5\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"56.0\" y1=\"3.5\" x2=\"70.0\" y2=\"27.7\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"70.0\" cy=\"27.7\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"242.0\" y=\"65.176\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 3</text></svg>",
     "answer": "9",
     "topic": "Meetkundige patrone"
    },
    {
     "type": "input",
     "text": "Hoeveel kolletjies is in patroon 6?<svg viewBox=\"0 0 288 94.80000000000001\" style=\"display:block;width:100%;max-width:374px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(32.2,43.2)\"><circle cx=\"8.8\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/></g><text x=\"41.0\" y=\"86.80000000000001\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 1</text><g transform=\"translate(123.4,25.6)\"><circle cx=\"8.8\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/></g><text x=\"141.0\" y=\"86.80000000000001\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 2</text><g transform=\"translate(214.6,8.0)\"><circle cx=\"8.8\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/></g><text x=\"241.0\" y=\"86.80000000000001\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 3</text></svg>",
     "answer": "36",
     "topic": "Meetkundige patrone"
    },
    {
     "type": "input",
     "text": "Hoeveel teëls is in patroon 5?<svg viewBox=\"0 0 304 128.39999999999998\" style=\"display:block;width:100%;max-width:396px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(19.4,51.2)\"><rect x=\"0\" y=\"0\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"0\" y=\"21.599999999999998\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#f59e0b\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"21.599999999999998\" y=\"21.599999999999998\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/></g><text x=\"41.0\" y=\"120.39999999999999\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 1</text><g transform=\"translate(108.6,29.6)\"><rect x=\"0\" y=\"0\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"0\" y=\"21.599999999999998\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"0\" y=\"43.199999999999996\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#f59e0b\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"21.599999999999998\" y=\"43.199999999999996\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"43.199999999999996\" y=\"43.199999999999996\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/></g><text x=\"141.0\" y=\"120.39999999999999\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 2</text><g transform=\"translate(206.0,8.0)\"><rect x=\"0\" y=\"0\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"0\" y=\"21.599999999999998\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"0\" y=\"43.199999999999996\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"0\" y=\"64.8\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#f59e0b\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"21.599999999999998\" y=\"64.8\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"43.199999999999996\" y=\"64.8\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"64.8\" y=\"64.8\" width=\"21.599999999999998\" height=\"21.599999999999998\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"2\"/></g><text x=\"249.2\" y=\"120.39999999999999\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 3</text></svg>",
     "answer": "11",
     "topic": "Meetkundige patrone"
    },
    {
     "type": "mc",
     "text": "Watter sin beskryf hierdie patroon?<svg viewBox=\"0 0 328 78\" style=\"display:block;width:100%;max-width:426px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(23.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"41.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 1</text><g transform=\"translate(106.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"142.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 2</text><g transform=\"translate(208.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"0.0\" x2=\"104.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"36.0\" x2=\"104.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"108.0\" y1=\"4.0\" x2=\"108.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"108.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"262.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 3</text></svg>",
     "options": [
      "Tel elke keer 4 vuurhoutjies by.",
      "Tel elke keer 3 vuurhoutjies by.",
      "Verdubbel die vuurhoutjies elke keer.",
      "Tel elke keer 1 vuurhoutjie by."
     ],
     "answer": 1,
     "topic": "Meetkundige patrone"
    },
    {
     "type": "input",
     "text": "Kyk na die tabel. Hoeveel teëls is in patroon 10?<table style=\"border-collapse:collapse;margin:12px auto;font-size:18px\"><tr><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">Patroon</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">1</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">2</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">3</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">4</td></tr><tr><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">Teëls</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">3</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">5</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">7</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">9</td></tr></table>",
     "answer": "21",
     "topic": "Meetkundige patrone"
    },
    {
     "type": "input",
     "text": "Patroon 10 van die vuurhoutjievierkante: hoeveel vuurhoutjies?<svg viewBox=\"0 0 328 78\" style=\"display:block;width:100%;max-width:426px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(23.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"41.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 1</text><g transform=\"translate(106.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"142.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 2</text><g transform=\"translate(208.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"0.0\" x2=\"104.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"36.0\" x2=\"104.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"108.0\" y1=\"4.0\" x2=\"108.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"108.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"262.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 3</text></svg>",
     "answer": "31",
     "topic": "Meetkundige patrone"
    },
    {
     "type": "input",
     "text": "Sam gebruik 22 vuurhoutjies om een van hierdie patrone te maak. Watter patroonnommer het hy gemaak?<svg viewBox=\"0 0 328 78\" style=\"display:block;width:100%;max-width:426px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(23.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"41.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 1</text><g transform=\"translate(106.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"142.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 2</text><g transform=\"translate(208.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"0.0\" x2=\"104.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"36.0\" x2=\"104.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"108.0\" y1=\"4.0\" x2=\"108.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"108.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"262.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 3</text></svg>",
     "answer": "7",
     "topic": "Meetkundige patrone"
    }
   ]
  },
  {
   "id": 1204,
   "chapter": 12,
   "name": "Invoer en uitvoer",
   "fullName": "Invoer en uitvoer: reëls en vloeidiagramme",
   "lesson": {
    "heading": "Invoer en uitvoer: reëls en vloeidiagramme",
    "sub": "Hoofstuk 12 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/robot.webp\" srcset=\"/assets/stickers/robot@2x.webp 2x\" alt=\"\"><p>'n Getalmasjien volg 'n <strong>reël</strong>. 'n Getal gaan <strong>in</strong> (die invoer), die reël werk daarop, en 'n nuwe getal kom <strong>uit</strong> (die uitvoer).</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Invoer, reël, uitvoer</div><p>Die <strong>invoer</strong> is die getal wat ingaan. Die <strong>reël</strong> sê wat jy daarmee moet doen. Die <strong>uitvoer</strong> is die antwoord wat uitkom. 'n <strong>Vloeidiagram</strong> wys dit met pyle.</p></div><svg viewBox=\"0 0 270 152\" style=\"display:block;width:100%;max-width:297px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><text x=\"40\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">invoer</text><rect x=\"8\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(59,130,246,.14)\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">2</text><text x=\"40\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">5</text><text x=\"40\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">8</text><line x1=\"72\" y1=\"87\" x2=\"94\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"92,81 102,87 92,93\" fill=\"currentColor\"/><rect x=\"102\" y=\"63\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"135\" y=\"95\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">× 3</text><line x1=\"168\" y1=\"87\" x2=\"190\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"188,81 198,87 188,93\" fill=\"currentColor\"/><text x=\"230\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">uitvoer</text><rect x=\"198\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(34,197,94,.14)\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"230\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">6</text><text x=\"230\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">15</text><text x=\"230\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">24</text></svg><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Reël in woorde</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Reël: \"Tel 5 by die invoer.\"</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Invoer 7: 7 + 5 = <strong>12</strong>. Invoer 20: 20 + 5 = <strong>25</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Invoer 0: 0 + 5 = <strong>5</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Vloeidiagram met twee stappe</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Doen die stappe in volgorde: eers × 2, dan + 1.<svg viewBox=\"0 0 366 152\" style=\"display:block;width:100%;max-width:380px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><text x=\"40\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">invoer</text><rect x=\"8\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(59,130,246,.14)\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">3</text><text x=\"40\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">5</text><text x=\"40\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">10</text><line x1=\"72\" y1=\"87\" x2=\"94\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"92,81 102,87 92,93\" fill=\"currentColor\"/><rect x=\"102\" y=\"63\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"135\" y=\"95\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">× 2</text><line x1=\"168\" y1=\"87\" x2=\"190\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"188,81 198,87 188,93\" fill=\"currentColor\"/><rect x=\"198\" y=\"63\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"231\" y=\"95\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">+ 1</text><line x1=\"264\" y1=\"87\" x2=\"286\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"284,81 294,87 284,93\" fill=\"currentColor\"/><text x=\"326\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">uitvoer</text><rect x=\"294\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(34,197,94,.14)\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"326\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text><text x=\"326\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text><text x=\"326\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text></svg></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Invoer 3: 3 × 2 = 6, dan 6 + 1 = <strong>7</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Invoer 5: 5 × 2 = 10, 10 + 1 = <strong>11</strong>. Invoer 10: 10 × 2 = 20, 20 + 1 = <strong>21</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vind die reël</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Invoere 2, 3, 4 gee uitvoere 10, 15, 20.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Probeer 'n reël op die eerste paar: 2 × 5 = 10. Werk dit vir die ander? 3 × 5 = 15 ✓, 4 × 5 = 20 ✓</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Die reël is <strong>× 5</strong>. (Tel 8 by maak ook van 2 'n 10, maar 3 + 8 = 11, nie 15 nie, so dit werk nie.)</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Agteruit deur die masjien</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Die reël is × 6 en die uitvoer is 42. Maak die reël ongedaan: 42 ÷ 6 = 7, so die invoer was <strong>7</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Met twee stappe maak jy eers die laaste stap ongedaan.<svg viewBox=\"0 0 366 76\" style=\"display:block;width:100%;max-width:380px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><text x=\"40\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">invoer</text><rect x=\"8\" y=\"26\" width=\"64\" height=\"38\" rx=\"10\" fill=\"rgba(59,130,246,.14)\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">?</text><line x1=\"72\" y1=\"49\" x2=\"94\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"92,43 102,49 92,55\" fill=\"currentColor\"/><rect x=\"102\" y=\"25\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"135\" y=\"57\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">× 2</text><line x1=\"168\" y1=\"49\" x2=\"190\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"188,43 198,49 188,55\" fill=\"currentColor\"/><rect x=\"198\" y=\"25\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"231\" y=\"57\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">+ 1</text><line x1=\"264\" y1=\"49\" x2=\"286\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"284,43 294,49 284,55\" fill=\"currentColor\"/><text x=\"326\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">uitvoer</text><rect x=\"294\" y=\"26\" width=\"64\" height=\"38\" rx=\"10\" fill=\"rgba(34,197,94,.14)\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"326\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">19</text></svg></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Maak + 1 ongedaan: 19 − 1 = 18. Maak × 2 ongedaan: 18 ÷ 2 = 9. Die invoer was <strong>9</strong>.</span></div></div><div class=\"g4-sim\" id=\"g4-s1204\"><h4>🎮 Funksiemasjien</h4><p class=\"how\">Getalle gaan in, die reël werk op hulle, en nuwe getalle kom uit.</p><div data-k=\"goal\" style=\"font-size:19px;font-weight:700\"></div><div class=\"g4-stage\" data-k=\"stage\"></div><div class=\"g4-row\" data-k=\"feed\"></div><div class=\"g4-row\" data-k=\"pick\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, shuffle } = window.G4;\n  const out = q(root, 'out'), st = q(root, 'stage');\n  let ops = [], mode = 'flow', ins = [], fed = [], choices = [], done = false, turn = 0;\n  const run = (v, o) => o.reduce((a, p) => p[0] === '+' ? a + p[1] : p[0] === '−' ? a - p[1] : a * p[1], v);\n  const txt = o => o.map(p => p[0] + ' ' + p[1]).join(' → ');\n  function rule() {\n    const r = rnd(0, 4);\n    if (r === 0) return [['+', rnd(2, 15)]];\n    if (r === 1) return [['−', rnd(1, 9)]];\n    if (r === 2) return [['×', rnd(2, 10)]];\n    if (r === 3) return [['×', rnd(2, 5)], ['+', rnd(1, 9)]];\n    return [['×', rnd(2, 5)], ['−', 1]];\n  }\n  function draw() {\n    const box = (s, c) => '<span style=\"display:inline-block;padding:8px 14px;border-radius:10px;border:2px solid ' + c + ';font-weight:900;font-size:22px;margin:2px\">' + s + '</span>';\n    const strip = '<div style=\"text-align:center;margin:6px 0 10px\">' + box(L.inW, '#3b82f6') + ' → ' + (mode === 'flow' || done ? ops.map(p => box(p[0] + ' ' + p[1], '#f59e0b')).join(' → ') : box('? ? ?', '#f59e0b')) + ' → ' + box(L.outW, '#22c55e') + '</div>';\n    let rows = '';\n    if (mode === 'flow') rows = ins.map((v, i) => '<tr><td>' + v + '</td><td style=\"background:none;font-size:22px\">→</td><td style=\"padding:4px\"><input class=\"g4-input\" data-k=\"o' + i + '\" inputmode=\"numeric\" style=\"width:100px;text-align:center\" aria-label=\"' + L.outW + ' ' + v + '\"></td></tr>').join('');\n    else rows = fed.map(v => '<tr><td>' + v + '</td><td style=\"background:none;font-size:22px\">→</td><td>' + run(v, ops) + '</td></tr>').join('') || '<tr><td colspan=\"3\" style=\"font-size:16px;font-weight:600;background:none\">' + L.feedMe + '</td></tr>';\n    st.innerHTML = strip + '<table class=\"g4-chart\" style=\"margin:0 auto\"><tr><th>' + L.inW + '</th><th></th><th>' + L.outW + '</th></tr>' + rows + '</table>';\n    q(root, 'feed').innerHTML = mode === 'mystery' ? ins.map(v => '<button class=\"g4-btn ghost\" data-in=\"' + v + '\" style=\"min-width:56px\">' + v + '</button>').join('') : '';\n    q(root, 'pick').innerHTML = mode === 'mystery' ? '<span style=\"font-weight:800;margin-right:4px\">' + L.which + '</span>' + choices.map((c, i) => '<button class=\"g4-btn\" data-c=\"' + i + '\">' + txt(c) + '</button>').join('') : '';\n    q(root, 'check').style.display = mode === 'flow' ? '' : 'none';\n  }\n  function fresh() {\n    mode = turn++ % 2 ? 'mystery' : 'flow'; ops = rule(); done = false; fed = [];\n    const pool = shuffle(Array.from({ length: 12 }, (_, i) => i + 1)).filter(v => run(v, ops) >= 0);\n    ins = pool.slice(0, mode === 'flow' ? 3 : 6).sort((a, b) => a - b);\n    if (mode === 'mystery') {\n      const key = o => JSON.stringify(o), seen = new Set([key(ops)]); choices = [ops]; let g = 0;\n      while (choices.length < 4 && g++ < 200) { const c = rule(); if (!seen.has(key(c)) && ins.some(v => run(v, c) !== run(v, ops)) && ins.every(v => run(v, c) >= 0)) { seen.add(key(c)); choices.push(c); } }\n      choices = shuffle(choices);\n    }\n    q(root, 'goal').innerHTML = mode === 'flow' ? L.goalFlow : L.goalMyst;\n    out.className = 'g4-out'; out.innerHTML = mode === 'flow' ? L.askFlow : L.askMyst; draw();\n  }\n  root.addEventListener('click', e => {\n    const f = e.target.closest('[data-in]');\n    if (f && !done) { const v = +f.getAttribute('data-in'); if (!fed.includes(v)) fed.push(v); draw(); return; }\n    const c = e.target.closest('[data-c]');\n    if (c && !done) {\n      const ch = choices[+c.getAttribute('data-c')], ok = JSON.stringify(ch) === JSON.stringify(ops);\n      if (fed.length < 2) { out.className = 'g4-out bad'; out.innerHTML = L.feedFirst; return; }\n      const miss = fed.find(v => run(v, ch) !== run(v, ops));\n      if (ok) { done = true; draw(); }\n      out.className = 'g4-out ' + (ok ? 'good' : 'bad');\n      out.innerHTML = ok ? L.yesMyst(txt(ops)) : miss !== undefined ? L.noMyst(txt(ch), miss, run(miss, ch), run(miss, ops)) : L.notSure(txt(ch));\n      return;\n    }\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'new') fresh();\n    else if (t.dataset.k === 'check' && mode === 'flow') {\n      let wrong = null;\n      ins.forEach((v, i) => { const el = q(root, 'o' + i), a = num(el.value), ok = a === run(v, ops); el.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && wrong === null) wrong = v; });\n      out.className = 'g4-out ' + (wrong === null ? 'good' : 'bad');\n      if (wrong === null) out.innerHTML = L.yesFlow;\n      else { let a = wrong; out.innerHTML = L.noFlow + ' ' + ops.map(p => { const b = run(a, [p]), s = a + ' ' + p[0] + ' ' + p[1] + ' = ' + b; a = b; return s; }).join(', ') + '.'; }\n    }\n  });\n  fresh();\n})(__rev({\"inW\":\"invoer\",\"outW\":\"uitvoer\",\"goalFlow\":\"Werk die uitvoer vir elke invoer uit.\",\"goalMyst\":\"Geheime masjien! Voer dit getalle en vind sy reël.\",\"askFlow\":\"Tik die uitvoere, en tik dan Toets.\",\"askMyst\":\"Tik op minstens twee invoergetalle om te sien wat uitkom, en kies dan die reël.\",\"feedMe\":\"Tik op 'n invoergetal hieronder.\",\"which\":\"Die reël is:\",\"feedFirst\":\"Voer eers minstens twee getalle in die masjien, sodat jy die reël kan toets.\",\"yesFlow\":\"Alles reg! Elke invoer het deur die reël gegaan om sy uitvoer te maak.\",\"noFlow\":\"Kyk na die rooi blokke. Byvoorbeeld:\",\"yesMyst\":{\"__fn\":\"r => 'Ja! Die reël is <b>' + r + '</b>. Dit werk vir elke invoer wat jy probeer het.'\"},\"noMyst\":{\"__fn\":\"(r, v, got, want) => 'Nie daardie een nie: die reël ' + r + \\\" maak van \\\" + v + \\\" 'n \\\" + got + \\\", maar die masjien het van \\\" + v + \\\" 'n \\\" + want + ' gemaak.'\"},\"notSure\":{\"__fn\":\"r => 'Die reël ' + r + ' pas by die getalle wat jy probeer het, maar dit is nie die masjien se reël nie. Voer nog \\\\'n getal in om dit te toets.'\"}}), document.getElementById('g4-s1204')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Toets 'n reël met elke invoer-uitvoer-paar. 'n Reël wat net vir een paar werk, is nie die reël nie.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Die reël is \"tel 8 by\". Wat is die uitvoer as die invoer 6 is?",
     "answer": "14",
     "topic": "Invoer en uitvoer"
    },
    {
     "type": "input",
     "text": "Skryf die drie uitvoere in volgorde. (Tik hulle soos 5; 6; 7.)<svg viewBox=\"0 0 270 152\" style=\"display:block;width:100%;max-width:297px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><text x=\"40\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">invoer</text><rect x=\"8\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(59,130,246,.14)\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">2</text><text x=\"40\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">4</text><text x=\"40\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">6</text><line x1=\"72\" y1=\"87\" x2=\"94\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"92,81 102,87 92,93\" fill=\"currentColor\"/><rect x=\"102\" y=\"63\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"135\" y=\"95\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">× 3</text><line x1=\"168\" y1=\"87\" x2=\"190\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"188,81 198,87 188,93\" fill=\"currentColor\"/><text x=\"230\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">uitvoer</text><rect x=\"198\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(34,197,94,.14)\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"230\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text><text x=\"230\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text><text x=\"230\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text></svg>",
     "answer": "6; 12; 18",
     "topic": "Invoer en uitvoer"
    },
    {
     "type": "input",
     "text": "Wat is die uitvoer?<svg viewBox=\"0 0 366 76\" style=\"display:block;width:100%;max-width:380px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><text x=\"40\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">invoer</text><rect x=\"8\" y=\"26\" width=\"64\" height=\"38\" rx=\"10\" fill=\"rgba(59,130,246,.14)\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">8</text><line x1=\"72\" y1=\"49\" x2=\"94\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"92,43 102,49 92,55\" fill=\"currentColor\"/><rect x=\"102\" y=\"25\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"135\" y=\"57\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">× 3</text><line x1=\"168\" y1=\"49\" x2=\"190\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"188,43 198,49 188,55\" fill=\"currentColor\"/><rect x=\"198\" y=\"25\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"231\" y=\"57\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">+ 2</text><line x1=\"264\" y1=\"49\" x2=\"286\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"284,43 294,49 284,55\" fill=\"currentColor\"/><text x=\"326\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">uitvoer</text><rect x=\"294\" y=\"26\" width=\"64\" height=\"38\" rx=\"10\" fill=\"rgba(34,197,94,.14)\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"326\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text></svg>",
     "answer": "26",
     "topic": "Invoer en uitvoer"
    },
    {
     "type": "mc",
     "text": "Watter reël verander elke invoer in sy uitvoer?<svg viewBox=\"0 0 270 152\" style=\"display:block;width:100%;max-width:297px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><text x=\"40\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">invoer</text><rect x=\"8\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(59,130,246,.14)\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">3</text><text x=\"40\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">5</text><text x=\"40\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">8</text><line x1=\"72\" y1=\"87\" x2=\"94\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"92,81 102,87 92,93\" fill=\"currentColor\"/><rect x=\"102\" y=\"63\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"135\" y=\"95\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">?</text><line x1=\"168\" y1=\"87\" x2=\"190\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"188,81 198,87 188,93\" fill=\"currentColor\"/><text x=\"230\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">uitvoer</text><rect x=\"198\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(34,197,94,.14)\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"230\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">9</text><text x=\"230\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">11</text><text x=\"230\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">14</text></svg>",
     "options": [
      "trek 6 af",
      "tel 6 by",
      "maal met 3",
      "tel 3 by"
     ],
     "answer": 1,
     "topic": "Invoer en uitvoer"
    },
    {
     "type": "input",
     "text": "Die reël is \"maal met 4\". Die uitvoer is 20. Wat was die invoer?",
     "answer": "5",
     "topic": "Invoer en uitvoer"
    },
    {
     "type": "input",
     "text": "Skryf die drie uitvoere in volgorde. (Tik hulle soos 5; 6; 7.)<svg viewBox=\"0 0 270 152\" style=\"display:block;width:100%;max-width:297px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><text x=\"40\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">invoer</text><rect x=\"8\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(59,130,246,.14)\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">10</text><text x=\"40\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">15</text><text x=\"40\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">24</text><line x1=\"72\" y1=\"87\" x2=\"94\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"92,81 102,87 92,93\" fill=\"currentColor\"/><rect x=\"102\" y=\"63\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"135\" y=\"95\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">− 4</text><line x1=\"168\" y1=\"87\" x2=\"190\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"188,81 198,87 188,93\" fill=\"currentColor\"/><text x=\"230\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">uitvoer</text><rect x=\"198\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(34,197,94,.14)\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"230\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text><text x=\"230\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text><text x=\"230\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text></svg>",
     "answer": "6; 11; 20",
     "topic": "Invoer en uitvoer"
    },
    {
     "type": "input",
     "text": "Wat is die uitvoer?<svg viewBox=\"0 0 366 76\" style=\"display:block;width:100%;max-width:380px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><text x=\"40\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">invoer</text><rect x=\"8\" y=\"26\" width=\"64\" height=\"38\" rx=\"10\" fill=\"rgba(59,130,246,.14)\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">6</text><line x1=\"72\" y1=\"49\" x2=\"94\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"92,43 102,49 92,55\" fill=\"currentColor\"/><rect x=\"102\" y=\"25\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"135\" y=\"57\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">× 10</text><line x1=\"168\" y1=\"49\" x2=\"190\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"188,43 198,49 188,55\" fill=\"currentColor\"/><rect x=\"198\" y=\"25\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"231\" y=\"57\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">− 5</text><line x1=\"264\" y1=\"49\" x2=\"286\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"284,43 294,49 284,55\" fill=\"currentColor\"/><text x=\"326\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">uitvoer</text><rect x=\"294\" y=\"26\" width=\"64\" height=\"38\" rx=\"10\" fill=\"rgba(34,197,94,.14)\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"326\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text></svg>",
     "answer": "55",
     "topic": "Invoer en uitvoer"
    },
    {
     "type": "input",
     "text": "'n Taxirit kos R10 om in te klim plus R5 vir elke kilometer. Die vloeidiagram wys die reël. Hoeveel kos 'n rit van 7 km?<svg viewBox=\"0 0 366 76\" style=\"display:block;width:100%;max-width:380px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><text x=\"40\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">invoer</text><rect x=\"8\" y=\"26\" width=\"64\" height=\"38\" rx=\"10\" fill=\"rgba(59,130,246,.14)\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">7</text><line x1=\"72\" y1=\"49\" x2=\"94\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"92,43 102,49 92,55\" fill=\"currentColor\"/><rect x=\"102\" y=\"25\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"135\" y=\"57\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">× 5</text><line x1=\"168\" y1=\"49\" x2=\"190\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"188,43 198,49 188,55\" fill=\"currentColor\"/><rect x=\"198\" y=\"25\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"231\" y=\"57\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">+ 10</text><line x1=\"264\" y1=\"49\" x2=\"286\" y2=\"49\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"284,43 294,49 284,55\" fill=\"currentColor\"/><text x=\"326\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">uitvoer</text><rect x=\"294\" y=\"26\" width=\"64\" height=\"38\" rx=\"10\" fill=\"rgba(34,197,94,.14)\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"326\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text></svg>",
     "answer": "R45",
     "topic": "Invoer en uitvoer"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 12,
  "chapterName": "Patrone en Invoer-Uitvoer",
  "topics": [
   {
    "name": "Getalrye",
    "questions": [
     {
      "num": "1",
      "text": "Skryf die volgende drie getalle in elke getalry en skryf die reël wat jy gebruik het.",
      "parts": [
       {
        "label": "a)",
        "text": "4 ; 7 ; 10 ; …",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "36 ; 32 ; 28 ; …",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "15 ; 30 ; 45 ; …",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "250 ; 240 ; 230 ; …",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Beskryf die reël van elke getalry in jou eie woorde.",
      "parts": [
       {
        "label": "a)",
        "text": "3 ; 6 ; 9 ; …",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "11 ; 22 ; 33 ; …",
        "marks": 1
       }
      ]
     },
     {
      "num": "3",
      "text": "Vul die ontbrekende getalle in.",
      "parts": [
       {
        "label": "a)",
        "text": "7 ; 12 ; __ ; 22 ; __",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "90 ; __ ; 72 ; 63 ; __",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Ander getalpatrone",
    "questions": [
     {
      "num": "4",
      "text": "Skryf die volgende drie getalle in elke patroon en skryf die reël wat jy gebruik het.",
      "parts": [
       {
        "label": "a)",
        "text": "1 ; 2 ; 4 ; 8 ; …",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "1 ; 1 ; 2 ; 3 ; 5 ; …",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "1 ; 2 ; 4 ; 7 ; 11 ; …",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "96 ; 48 ; 24 ; …",
        "marks": 2
       }
      ]
     },
     {
      "num": "5",
      "text": "Die patroon begin 1 ; 2 ; 4 ; …",
      "parts": [
       {
        "label": "a)",
        "text": "Skryf die volgende getal as die reël \"verdubbel die getal\" is.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Skryf die volgende getal as die reël \"die gapings groei met 1\" is.",
        "marks": 1
       }
      ]
     },
     {
      "num": "6",
      "text": "Maak jou eie patroon.",
      "parts": [
       {
        "label": "",
        "text": "Skryf 'n patroon van 5 getalle waar die gapings elke keer met 2 groei. Begin by 5.",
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
      "num": "7",
      "text": "Kyk na die vuurhoutjiepatroon.<svg viewBox=\"0 0 328 78\" style=\"display:block;width:100%;max-width:426px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(23.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"41.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 1</text><g transform=\"translate(106.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"142.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 2</text><g transform=\"translate(208.0,8.0)\"><line x1=\"4.0\" y1=\"0.0\" x2=\"32.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"4.0\" y1=\"36.0\" x2=\"32.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"0.0\" x2=\"68.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"36.0\" x2=\"68.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"0.0\" x2=\"104.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"76.0\" y1=\"36.0\" x2=\"104.0\" y2=\"36.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"104.0\" cy=\"36.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"0.0\" y1=\"4.0\" x2=\"0.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"0.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"36.0\" y1=\"4.0\" x2=\"36.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"36.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"72.0\" y1=\"4.0\" x2=\"72.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"72.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"108.0\" y1=\"4.0\" x2=\"108.0\" y2=\"32.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"108.0\" cy=\"32.0\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"262.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 3</text></svg>",
      "parts": [
       {
        "label": "a)",
        "text": "Teken patroon 4.",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Hoeveel vuurhoutjies is in patroon 5?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Beskryf die reël in jou eie woorde.",
        "marks": 2
       }
      ]
     },
     {
      "num": "8",
      "text": "Kyk na die kolletjiepatroon. Teken die tabel oor en voltooi dit: patroon 1 tot 5.<svg viewBox=\"0 0 288 94.80000000000001\" style=\"display:block;width:100%;max-width:374px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(32.2,43.2)\"><circle cx=\"8.8\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/></g><text x=\"41.0\" y=\"86.80000000000001\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 1</text><g transform=\"translate(123.4,25.6)\"><circle cx=\"8.8\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/></g><text x=\"141.0\" y=\"86.80000000000001\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 2</text><g transform=\"translate(214.6,8.0)\"><circle cx=\"8.8\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"8.8\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"26.4\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"8.8\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"26.4\" r=\"5.6\" fill=\"#3b82f6\"/><circle cx=\"44.0\" cy=\"44.0\" r=\"5.6\" fill=\"#3b82f6\"/></g><text x=\"241.0\" y=\"86.80000000000001\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 3</text></svg>",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel kolletjies is in patroon 5?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Hoeveel kolletjies is in patroon 7?",
        "marks": 1
       }
      ]
     },
     {
      "num": "9",
      "text": "Kyk na die driehoekpatroon.<svg viewBox=\"0 0 290 73.176\" style=\"display:block;width:100%;max-width:377px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><g transform=\"translate(23.0,8.0)\"><line x1=\"4.0\" y1=\"31.2\" x2=\"32.0\" y2=\"31.2\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"31.2\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"2.0\" y1=\"27.7\" x2=\"16.0\" y2=\"3.5\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"16.0\" cy=\"3.5\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"20.0\" y1=\"3.5\" x2=\"34.0\" y2=\"27.7\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"34.0\" cy=\"27.7\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"41.0\" y=\"65.176\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 1</text><g transform=\"translate(114.0,8.0)\"><line x1=\"4.0\" y1=\"31.2\" x2=\"32.0\" y2=\"31.2\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"31.2\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"22.0\" y1=\"0.0\" x2=\"50.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"2.0\" y1=\"27.7\" x2=\"16.0\" y2=\"3.5\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"16.0\" cy=\"3.5\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"20.0\" y1=\"3.5\" x2=\"34.0\" y2=\"27.7\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"34.0\" cy=\"27.7\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"38.0\" y1=\"27.7\" x2=\"52.0\" y2=\"3.5\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"52.0\" cy=\"3.5\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"141.0\" y=\"65.176\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 2</text><g transform=\"translate(206.0,8.0)\"><line x1=\"4.0\" y1=\"31.2\" x2=\"32.0\" y2=\"31.2\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"32.0\" cy=\"31.2\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"22.0\" y1=\"0.0\" x2=\"50.0\" y2=\"0.0\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"50.0\" cy=\"0.0\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"40.0\" y1=\"31.2\" x2=\"68.0\" y2=\"31.2\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"68.0\" cy=\"31.2\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"2.0\" y1=\"27.7\" x2=\"16.0\" y2=\"3.5\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"16.0\" cy=\"3.5\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"20.0\" y1=\"3.5\" x2=\"34.0\" y2=\"27.7\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"34.0\" cy=\"27.7\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"38.0\" y1=\"27.7\" x2=\"52.0\" y2=\"3.5\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"52.0\" cy=\"3.5\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"56.0\" y1=\"3.5\" x2=\"70.0\" y2=\"27.7\" stroke=\"#d97706\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"70.0\" cy=\"27.7\" r=\"4.5\" fill=\"#dc2626\"/></g><text x=\"242.0\" y=\"65.176\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">Patroon 3</text></svg>",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel vuurhoutjies is in patroon 5?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Hoeveel vuurhoutjies is in patroon 10?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Invoer en uitvoer",
    "questions": [
     {
      "num": "10",
      "text": "Teken die vloeidiagram oor en voltooi dit.<svg viewBox=\"0 0 270 190\" style=\"display:block;width:100%;max-width:297px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><text x=\"40\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">invoer</text><rect x=\"8\" y=\"26\" width=\"64\" height=\"152\" rx=\"10\" fill=\"rgba(59,130,246,.14)\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">3</text><text x=\"40\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">5</text><text x=\"40\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">9</text><text x=\"40\" y=\"168\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">12</text><line x1=\"72\" y1=\"106\" x2=\"94\" y2=\"106\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"92,100 102,106 92,112\" fill=\"currentColor\"/><rect x=\"102\" y=\"82\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"135\" y=\"114\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">× 4</text><line x1=\"168\" y1=\"106\" x2=\"190\" y2=\"106\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"188,100 198,106 188,112\" fill=\"currentColor\"/><text x=\"230\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">uitvoer</text><rect x=\"198\" y=\"26\" width=\"64\" height=\"152\" rx=\"10\" fill=\"rgba(34,197,94,.14)\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"230\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text><text x=\"230\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text><text x=\"230\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text><text x=\"230\" y=\"168\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text></svg>",
      "parts": [
       {
        "label": "",
        "text": "Skryf die vier uitvoere.",
        "marks": 4
       }
      ]
     },
     {
      "num": "11",
      "text": "Teken die vloeidiagram oor en voltooi dit.<svg viewBox=\"0 0 366 152\" style=\"display:block;width:100%;max-width:380px;margin:12px auto\" role=\"img\" aria-hidden=\"true\"><text x=\"40\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">invoer</text><rect x=\"8\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(59,130,246,.14)\" stroke=\"#3b82f6\" stroke-width=\"2\"/><text x=\"40\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">1</text><text x=\"40\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">4</text><text x=\"40\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">10</text><line x1=\"72\" y1=\"87\" x2=\"94\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"92,81 102,87 92,93\" fill=\"currentColor\"/><rect x=\"102\" y=\"63\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"135\" y=\"95\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">× 2</text><line x1=\"168\" y1=\"87\" x2=\"190\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"188,81 198,87 188,93\" fill=\"currentColor\"/><rect x=\"198\" y=\"63\" width=\"66\" height=\"48\" rx=\"10\" fill=\"rgba(245,158,11,.18)\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"231\" y=\"95\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">+ 3</text><line x1=\"264\" y1=\"87\" x2=\"286\" y2=\"87\" stroke=\"currentColor\" stroke-width=\"2.5\"/><polygon points=\"284,81 294,87 284,93\" fill=\"currentColor\"/><text x=\"326\" y=\"20\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"currentColor\" font-family=\"sans-serif\">uitvoer</text><rect x=\"294\" y=\"26\" width=\"64\" height=\"114\" rx=\"10\" fill=\"rgba(34,197,94,.14)\" stroke=\"#22c55e\" stroke-width=\"2\"/><text x=\"326\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text><text x=\"326\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text><text x=\"326\" y=\"130\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#f59e0b\" font-family=\"sans-serif\">?</text></svg>",
      "parts": [
       {
        "label": "",
        "text": "Skryf die drie uitvoere.",
        "marks": 3
       }
      ]
     },
     {
      "num": "12",
      "text": "Vind die reël.<table style=\"border-collapse:collapse;margin:12px auto;font-size:18px\"><tr><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">invoer</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">2</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">3</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">4</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">6</td></tr><tr><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);font-weight:800\">uitvoer</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">10</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">15</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">20</td><td style=\"padding:6px 12px;text-align:center;border:1px solid rgba(148,163,184,.35);\">30</td></tr></table>",
      "parts": [
       {
        "label": "a)",
        "text": "Skryf die reël.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Wat is die uitvoer as die invoer 9 is?",
        "marks": 1
       }
      ]
     },
     {
      "num": "13",
      "text": "Die reël is \"maal met 3 en trek dan 1 af\".",
      "parts": [
       {
        "label": "a)",
        "text": "Wat is die uitvoer as die invoer 6 is?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Wat is die uitvoer as die invoer 10 is?",
        "marks": 1
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 12,
  "chapterName": "Hoofstuk 12 — Patrone en Invoer-Uitvoer",
  "topics": [
   {
    "name": "Getalrye",
    "answers": [
     {
      "num": "Q1a",
      "ans": "13 ; 16 ; 19",
      "note": "tel 3 by"
     },
     {
      "num": "Q1b",
      "ans": "24 ; 20 ; 16",
      "note": "trek 4 af"
     },
     {
      "num": "Q1c",
      "ans": "60 ; 75 ; 90",
      "note": "tel 15 by"
     },
     {
      "num": "Q1d",
      "ans": "220 ; 210 ; 200",
      "note": "trek 10 af"
     },
     {
      "num": "Q2a",
      "ans": "+ 3",
      "note": "tel elke keer 3 by (veelvoude van 3)"
     },
     {
      "num": "Q2b",
      "ans": "+ 11",
      "note": "tel elke keer 11 by (veelvoude van 11)"
     },
     {
      "num": "Q3a",
      "ans": "17 ; 27",
      "note": "reël: tel 5 by"
     },
     {
      "num": "Q3b",
      "ans": "81 ; 54",
      "note": "reël: trek 9 af"
     }
    ]
   },
   {
    "name": "Ander getalpatrone",
    "answers": [
     {
      "num": "Q4a",
      "ans": "16 ; 32 ; 64",
      "note": "verdubbel elke keer"
     },
     {
      "num": "Q4b",
      "ans": "8 ; 13 ; 21",
      "note": "tel die twee getalle voor dit bymekaar"
     },
     {
      "num": "Q4c",
      "ans": "16 ; 22 ; 29",
      "note": "gapings groei met 1: +5, +6, +7"
     },
     {
      "num": "Q4d",
      "ans": "12 ; 6 ; 3",
      "note": "halveer elke keer"
     },
     {
      "num": "Q5a",
      "ans": "8",
      "note": "4 × 2"
     },
     {
      "num": "Q5b",
      "ans": "7",
      "note": "4 + 3"
     },
     {
      "num": "Q6",
      "ans": "5 ; 7 ; 11 ; 17 ; 25",
      "note": "bv. gapings 2, 4, 6, 8 (ander begingapings is reg as hulle met 2 groei)"
     }
    ]
   },
   {
    "name": "Meetkundige patrone",
    "answers": [
     {
      "num": "Q7a",
      "ans": "—",
      "note": "4 vierkante in 'n ry, 13 vuurhoutjies"
     },
     {
      "num": "Q7b",
      "ans": "16",
      "note": "4 ; 7 ; 10 ; 13 ; 16"
     },
     {
      "num": "Q7c",
      "ans": "+ 3",
      "note": "begin met 4 en tel 3 by vir elke nuwe vierkant"
     },
     {
      "num": "Q8a",
      "ans": "25",
      "note": "1 ; 4 ; 9 ; 16 ; 25"
     },
     {
      "num": "Q8b",
      "ans": "49",
      "note": "7 × 7"
     },
     {
      "num": "Q9a",
      "ans": "11",
      "note": "3 ; 5 ; 7 ; 9 ; 11"
     },
     {
      "num": "Q9b",
      "ans": "21",
      "note": "3 + 9 × 2"
     }
    ]
   },
   {
    "name": "Invoer en uitvoer",
    "answers": [
     {
      "num": "Q10",
      "ans": "12 ; 20 ; 36 ; 48",
      "note": "× 4"
     },
     {
      "num": "Q11",
      "ans": "5 ; 11 ; 23",
      "note": "× 2, dan + 3"
     },
     {
      "num": "Q12a",
      "ans": "× 5",
      "note": "maal met 5"
     },
     {
      "num": "Q12b",
      "ans": "45",
      "note": "9 × 5"
     },
     {
      "num": "Q13a",
      "ans": "17",
      "note": "6 × 3 = 18, 18 − 1 = 17"
     },
     {
      "num": "Q13b",
      "ans": "29",
      "note": "10 × 3 = 30, 30 − 1 = 29"
     }
    ]
   }
  ]
 }
});
