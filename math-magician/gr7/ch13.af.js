// Math Magician — Grade 7, Chapter 13 (Numeriese en Meetkundige Patrone) — Afrikaans
// Generated from one bilingual source (scripts/math-gr7/gen_ch13.js); edit both languages there.
MathMagician.registerChapter(13, {
 "topics": [
  {
   "id": 1301,
   "chapter": 13,
   "name": "Van term tot term",
   "fullName": "Vind die reël van een term na die volgende",
   "lesson": {
    "heading": "Vind die reël van een term na die volgende",
    "sub": "Hoofstuk 13 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/drum.webp\" srcset=\"/assets/stickers/drum@2x.webp 2x\" alt=\"\"><p>'n Tromspeler speel 3 slae, dan 7, dan 11, dan 15. Wat kom volgende? 'n Lys getalle wat 'n reël volg, is 'n <strong>ry</strong>. Elke getal daarin is 'n <strong>term</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Vier soorte reëls</div><p>Kyk wat van elke term na die volgende gebeur.<br><strong>Konstante verskil:</strong> 3; 7; 11; 15 … tel elke keer 4 by<br><strong>Konstante verskil, afwaarts:</strong> 120; 115; 110 … trek elke keer 5 af<br><strong>Konstante verhouding:</strong> 2; 4; 8; 16 … vermenigvuldig elke keer met 2<br><strong>Nie een nie:</strong> 1; 2; 4; 7; 11 … tel 1 by, dan 2, dan 3, dan 4</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vind die volgende twee terme: 0,5; 1,25; 2; 2,75</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Trek bure van mekaar af: 1,25 − 0,5 = 0,75 en 2 − 1,25 = 0,75</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Die verskil is konstant: tel 0,75 by.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>2,75 + 0,75 = 3,5 en 3,5 + 0,75 = 4,25</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Verhouding met breuke: 24; 12; 6; 3</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Die verskille is 12, 6 en 3, so hulle is nie konstant nie.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Deel eerder: 24 ÷ 2 = 12 en 12 ÷ 2 = 6</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Vermenigvuldig elke keer met <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span>. Die volgende term is 3 × <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> = <span style=\"white-space:nowrap;font-weight:800\">1<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span></span>.</span></div></div><div class=\"g4-sim\" id=\"g7-s1301\"><h4>🎮 Wat kom volgende?</h4><p class=\"how\">Kies die soort reël. Vul dan die volgende twee terme in.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => {\\n  const t = rnd(0, 3), s = [100, 100, 50, 25, 10][rnd(0, 4)]; let a, k = 0, x;\\n  if (t === 0) { k = rnd(2, 12) * s; a = rnd(1, 20) * s; x = i => a + i * k; } else if (t === 1) { k = rnd(2, 9) * s; a = k * 6 + rnd(1, 20) * s; x = i => a - i * k; }\\n  else if (t === 2) { k = rnd(2, 4); a = [100, 200, 300, 500, 50, 25][rnd(0, 5)]; x = i => a * k ** i; } else { k = rnd(1, 4); a = rnd(1, 10) * 100; x = i => a + 100 * (k * i + i * (i - 1) / 2); }\\n  return { k: t + '-' + a, t, n: k, v: [0, 1, 2, 3, 4, 5].map(x), w: [(t + 1) * 100, x(4), x(5)] };\\n}\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"sel\":{\"__fn\":\"(i, t, opts) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><select class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" style=\\\"width:auto;min-width:92px;padding:8px 4px\\\"><option value=\\\"\\\">?</option>' + opts.map((o, k) => '<option value=\\\"' + (k + 1) + '\\\">' + o + '</option>').join('') + '</select></label>'\"},\"d2\":{\"__fn\":\"h => { const s = String(Math.floor(h / 100)).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), r = h % 100; return r ? s + ',' + (r % 10 ? String(r).padStart(2, '0') : r / 10) : s; }\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\" style=\\\"font-size:26px\\\">' + d.v.slice(0, 4).map(v => L.d2(v)).join('; ') + '; A; B</div>' + L.sel(0, L.f(0), [L.f(1), L.f(2), L.f(3), L.f(4)]) + L.inp(1, 'A =') + L.inp(2, 'B =')\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(5) : L.f(6 + d.t, L.d2(d.v[2 + i]), L.d2(d.t === 2 ? d.n * 100 : d.n), d.n + 2 + i)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(10 + d.t, L.d2(d.n), d.n)\"},\"ask\":\"Vergelyk elke term met die een voor hom.\",\"t\":[\"Soort reël\",\"tel dieselfde getal by\",\"trek dieselfde getal af\",\"vermenigvuldig met dieselfde getal\",\"tel elke keer 1 meer by\",\"Bereken eers die verskille. Is hulle almal dieselfde?\",\"{0} + {1}\",\"{0} − {1}\",\"{0} × {1}\",\"Die verskille groei met 1. Bereken nou {0} + {2}.\",\"Reg! Tel elke keer {0} by.\",\"Reg! Trek elke keer {0} af.\",\"Reg! Vermenigvuldig elke keer met {1}.\",\"Reg! Tel eers {1} by, dan elke keer 1 meer.\"]}), document.getElementById('g7-s1301')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Toets jou reël op al die terme. 2; 4; 8 kan met “tel 2 by” begin, maar dan sou die derde term 6 wees.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Wat is die volgende term? 9; 16; 23; 30; …",
     "answer": "37",
     "topic": "Van term tot term"
    },
    {
     "type": "mc",
     "text": "Watter reël pas by 5; 15; 45; 135?",
     "options": [
      "vermenigvuldig met 3",
      "vermenigvuldig met 5",
      "tel 10 by",
      "tel 30 by"
     ],
     "answer": 0,
     "topic": "Van term tot term"
    },
    {
     "type": "input",
     "text": "Wat is die volgende term? 10; 8,8; 7,6; 6,4; …",
     "answer": "5,2",
     "topic": "Van term tot term"
    },
    {
     "type": "mc",
     "text": "Wat is die volgende term? <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>4</span></span>; <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">3</span><span>4</span></span>; <span style=\"white-space:nowrap;font-weight:800\">1<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>4</span></span></span>; <span style=\"white-space:nowrap;font-weight:800\">1<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">3</span><span>4</span></span></span>; …",
     "options": [
      "2",
      "<span style=\"white-space:nowrap;font-weight:800\">2<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">3</span><span>4</span></span></span>",
      "<span style=\"white-space:nowrap;font-weight:800\">1<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">5</span><span>4</span></span></span>",
      "<span style=\"white-space:nowrap;font-weight:800\">2<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>4</span></span></span>"
     ],
     "answer": 3,
     "topic": "Van term tot term"
    },
    {
     "type": "input",
     "text": "Wat is die volgende term? 1; 2; 4; 7; 11; 16; …",
     "answer": "22",
     "topic": "Van term tot term"
    },
    {
     "type": "input",
     "text": "Een term ontbreek: 81; 27; …; 3; 1. Wat is dit?",
     "answer": "9",
     "topic": "Van term tot term"
    },
    {
     "type": "mc",
     "text": "Watter ry het nie 'n konstante verskil of 'n konstante verhouding nie?",
     "options": [
      "4; 8; 16; 32",
      "50; 45; 40; 35",
      "3; 6; 11; 18",
      "4; 8; 12; 16"
     ],
     "answer": 2,
     "topic": "Van term tot term"
    },
    {
     "type": "input",
     "text": "Elke term is die som van die twee terme voor hom: 1; 1; 2; 3; 5; 8; … Wat is die 10de term?",
     "answer": "55",
     "topic": "Van term tot term"
    }
   ]
  },
  {
   "id": 1302,
   "chapter": 13,
   "name": "Term en posisie",
   "fullName": "'n Algemene reël uit die posisie van 'n term",
   "lesson": {
    "heading": "'n Algemene reël uit die posisie van 'n term",
    "sub": "Hoofstuk 13 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/stable.webp\" srcset=\"/assets/stickers/stable@2x.webp 2x\" alt=\"\"><p>'n Ry begin met 4; 7; 10; 13. Wat is die 100ste term? Jy kan oor en oor 3 bytel, maar dit neem 99 stappe. Dit is baie vinniger om 'n reël te vind wat met die <strong>posisie</strong> van die term werk.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die algemene reël</div><p>Skryf die posisies bo die terme.<div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Posisie n</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">2</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">3</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">4</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">100</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Term</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">4</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">7</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">10</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">13</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">?</td></tr></table></div>Die terme gaan met <strong>3</strong> op, so begin met 3 × posisie.<br>1ste term: 3 × 1 + 1 = 4<br>2de term: 3 × 2 + 1 = 7<br>3de term: 3 × 3 + 1 = 10<br>Reël: <strong>term = 3 × n + 1</strong>, of 3n + 1<br>100ste term: 3 × 100 + 1 = 301</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Watter posisie het die term 61?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>3 × n + 1 = 61, so 3 × n is 60.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>60 ÷ 3 = 20</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>61 is die 20ste term.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Reël met minus: 4; 9; 14; 19</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Die verskil is 5. Maar 5 × 1 = 5, en die eerste term is 4.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>So trek 1 af: term = 5n − 1</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Toets n = 4: 5 × 4 − 1 = 19 ✓</span></div></div><div class=\"g4-sim\" id=\"g7-s1302\"><h4>🎮 Spring vorentoe</h4><p class=\"how\">Vind die reël vir die terme. Gebruik dit om na 'n term ver weg te spring.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const m = rnd(2, 9), neg = rnd(0, 2) === 0, c = neg ? rnd(1, m - 1) : rnd(1, 9), N = [10, 20, 25, 50, 100][rnd(0, 4)], p = rnd(6, 15), g = n => m * n + (neg ? -c : c); return { k: m + '-' + c, m, c, neg, N, p, x: [1, 2, 3, 4].map(g), y: g(p), w: [m * 100, g(N) * 100, p * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"tab\":{\"__fn\":\"rows => '<div style=\\\"overflow-x:auto;margin:8px 0\\\"><table style=\\\"border-collapse:collapse\\\">' + rows.map(r => '<tr>' + r.map((c, j) => '<' + (j ? 'td' : 'th') + ' style=\\\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:' + (j ? 600 : 800) + '\\\">' + c + '</' + (j ? 'td' : 'th') + '>').join('') + '</tr>').join('') + '</table></div>'\"},\"show\":{\"__fn\":\"(d, L) => L.tab([[L.f(0), 1, 2, 3, 4, d.N, '?'], [L.f(1), d.x[0], d.x[1], d.x[2], d.x[3], '?', d.y]]) + L.inp(0, L.f(2)) + L.inp(1, L.f(3, d.N)) + L.inp(2, L.f(4, d.y))\"},\"err\":{\"__fn\":\"(i, d, L) => { const s = d.neg ? '− ' + d.c : '+ ' + d.c; return i === 0 ? L.f(5) : i === 1 ? L.f(6, d.m, d.x[0], d.N) : L.f(7, d.y, d.neg ? '+' : '−', d.c, d.m); }\"},\"ok\":{\"__fn\":\"(d, L) => L.f(8, d.m, (d.neg ? '− ' : '+ ') + d.c, d.N, d.w[1] / 100)\"},\"ask\":\"Hoeveel groei die terme elke keer?\",\"t\":[\"Posisie n\",\"Term\",\"Vermenigvuldig n met\",\"Die term in posisie {0}\",\"Die posisie van die term {0}\",\"Trek twee terme wat langs mekaar is van mekaar af.\",\"Posisie 1: {0} × 1 is {0}, maar die term is {1}. Wat moet jy bytel of aftrek? Doen dieselfde vir {0} × {2}.\",\"Werk terug: {0} {1} {2}, dan ÷ {3}.\",\"Reg! Die reël is {0}n {1}, so term {2} is {3}.\"]}), document.getElementById('g7-s1302')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Posisie en term is twee verskillende getalle. In 4; 7; 10 is die term 10 in posisie 3.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Wat is die 3de term van 6; 11; 16; 21; …?",
     "answer": "16",
     "topic": "Term en posisie"
    },
    {
     "type": "mc",
     "text": "Die reël is 4 × n + 3. Wat is die 1ste term?",
     "options": [
      "4",
      "7",
      "8",
      "3"
     ],
     "answer": 1,
     "topic": "Term en posisie"
    },
    {
     "type": "input",
     "text": "Wat is die 20ste term?<div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">n</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">2</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">3</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">20</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\"></th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">8</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">16</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">24</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">?</td></tr></table></div>",
     "answer": "160",
     "topic": "Term en posisie"
    },
    {
     "type": "mc",
     "text": "Wat is die reël vir 5; 7; 9; 11; …?",
     "options": [
      "2n",
      "2n + 3",
      "5n",
      "n + 2"
     ],
     "answer": 1,
     "topic": "Term en posisie"
    },
    {
     "type": "input",
     "text": "Wat is die 50ste term van 1; 7; 13; 19; …?",
     "answer": "295",
     "topic": "Term en posisie"
    },
    {
     "type": "input",
     "text": "Die reël is 7n + 2. Watter posisie het die term 93?",
     "answer": "13",
     "topic": "Term en posisie"
    },
    {
     "type": "mc",
     "text": "Watter getal is 'n term van 3; 7; 11; 15; …?",
     "options": [
      "99",
      "50",
      "73",
      "100"
     ],
     "answer": 0,
     "topic": "Term en posisie"
    },
    {
     "type": "input",
     "text": "Die 2de term van 'n ry is 11 en die 5de term is 26. Die verskil is konstant. Wat is die 1ste term?",
     "answer": "6",
     "topic": "Term en posisie"
    }
   ]
  },
  {
   "id": 1303,
   "chapter": 13,
   "name": "Patrone met vierkante en derdemagte",
   "fullName": "Patrone met vierkantsgetalle en derdemagte",
   "lesson": {
    "heading": "Patrone met vierkantsgetalle en derdemagte",
    "sub": "Hoofstuk 13 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/sugar-bowl.webp\" srcset=\"/assets/stickers/sugar-bowl@2x.webp 2x\" alt=\"\"><p>Stapel suikerblokkies: 1, dan 2 × 2 × 2 = 8, dan 3 × 3 × 3 = 27. Die verskille is nie konstant nie, maar die patroon is maklik as jy na die <strong>posisie</strong> van elke term kyk.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Kwadreer die posisie, of neem die derde mag</div><p><div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">n</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">2</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">3</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">4</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">5</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">10</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">n²</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">4</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">9</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">16</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">25</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">100</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">n³</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">8</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">27</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">64</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">125</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1 000</td></tr></table></div>Vierkantsgetalle: term = n × n = n²<br>Derdemagte: term = n × n × n = n³<br>Die 12de vierkantsgetal is 12² = 144.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Watter posisie het die term 625?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Term = n², so vra: watter getal keer homself is 625?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>√625 = 25, want 25 × 25 = 625</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>625 is die 25ste term.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Versteekte vierkante: 4; 7; 12; 19; 28</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Die verskille 3, 5, 7, 9 hoort by vierkantsgetalle.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Vergelyk met 1; 4; 9; 16; 25. Elke term is 3 meer.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Reël: n² + 3. Die 10de term is 100 + 3 = 103.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vermenigvuldigde vierkante: 5; 20; 45; 80</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Deel elke term deur die eerste term, 5: 1; 4; 9; 16</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Dit is die vierkantsgetalle, so elke term is 5 keer 'n vierkantsgetal.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Reël: 5 × n². Die 10de term is 5 × 100 = 500.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Doen dieselfde met derdemagte: soek 1; 8; 27; 64.</span></div></div><div class=\"g4-sim\" id=\"g7-s1303\"><h4>🎮 Vermomde vierkante</h4><p class=\"how\">Vergelyk die terme met die vierkantsgetalle en die derdemagte.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const e = rnd(0, 2) ? 2 : 3, c = rnd(0, 1) ? rnd(1, 9) : 0, g = n => n ** e + c, p = e === 2 ? rnd(7, 15) : rnd(5, 6), N = e === 2 ? [10, 20, 30][rnd(0, 2)] : 10; return { k: e + '-' + c, e, c, p, N, x: [1, 2, 3, 4].map(g), y: g(p), w: [g(5) * 100, g(N) * 100, p * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"tab\":{\"__fn\":\"rows => '<div style=\\\"overflow-x:auto;margin:8px 0\\\"><table style=\\\"border-collapse:collapse\\\">' + rows.map(r => '<tr>' + r.map((c, j) => '<' + (j ? 'td' : 'th') + ' style=\\\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:' + (j ? 600 : 800) + '\\\">' + c + '</' + (j ? 'td' : 'th') + '>').join('') + '</tr>').join('') + '</table></div>'\"},\"show\":{\"__fn\":\"(d, L) => L.tab([['n', 1, 2, 3, 4, 5, d.N, '?'], [L.f(0), d.x[0], d.x[1], d.x[2], d.x[3], '?', '?', d.y]]) + L.inp(0, L.f(1, 5)) + L.inp(1, L.f(1, d.N)) + L.inp(2, L.f(2, d.y))\"},\"err\":{\"__fn\":\"(i, d, L) => i < 2 ? L.f(d.e === 2 ? 3 : 4, i ? d.N : 5, d.c) : L.f(d.e === 2 ? 5 : 6, d.y, d.c)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(7, (d.e === 2 ? 'n²' : 'n³') + (d.c ? ' + ' + d.c : ''))\"},\"ask\":\"Is dit naby 1; 4; 9; 16 of naby 1; 8; 27; 64?\",\"t\":[\"Term\",\"Term {0}\",\"Die posisie van die term {0}\",\"{0} × {0}, en dan + {1}\",\"{0} × {0} × {0}, en dan + {1}\",\"{0} − {1}. Watter getal keer homself gee dit?\",\"{0} − {1}. Watter getal gee dit as jy drie daarvan vermenigvuldig?\",\"Reg! Die reël is {0}.\"]}), document.getElementById('g7-s1303')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>As die verskille 3, 5, 7, 9 is, dink aan vierkantsgetalle.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Wat is die volgende term? 1; 4; 9; 16; 25; …",
     "answer": "36",
     "topic": "Patrone met vierkante en derdemagte"
    },
    {
     "type": "mc",
     "text": "Wat is die 4de term van 1; 8; 27; …?",
     "options": [
      "46",
      "36",
      "12",
      "64"
     ],
     "answer": 3,
     "topic": "Patrone met vierkante en derdemagte"
    },
    {
     "type": "input",
     "text": "Wat is die 15de vierkantsgetal?",
     "answer": "225",
     "topic": "Patrone met vierkante en derdemagte"
    },
    {
     "type": "mc",
     "text": "Wat is die reël vir 2; 5; 10; 17; 26; …?",
     "options": [
      "2n",
      "n + 3",
      "n² + 1",
      "3n − 1"
     ],
     "answer": 2,
     "topic": "Patrone met vierkante en derdemagte"
    },
    {
     "type": "input",
     "text": "In die ry van vierkantsgetalle, watter posisie het 400?",
     "answer": "20",
     "topic": "Patrone met vierkante en derdemagte"
    },
    {
     "type": "input",
     "text": "Wat is die 8ste term van 0; 3; 8; 15; 24; …?",
     "answer": "63",
     "topic": "Patrone met vierkante en derdemagte"
    },
    {
     "type": "mc",
     "text": "Wat is die 10de term van 2; 16; 54; 128; …?",
     "options": [
      "320",
      "1 000",
      "2 000",
      "200"
     ],
     "answer": 2,
     "topic": "Patrone met vierkante en derdemagte"
    },
    {
     "type": "input",
     "text": "Tel onewe getalle op: 1; 1 + 3; 1 + 3 + 5; … Wat is die som van die eerste 30 onewe getalle?",
     "answer": "900",
     "topic": "Patrone met vierkante en derdemagte"
    }
   ]
  },
  {
   "id": 1304,
   "chapter": 13,
   "name": "Meetkundige patrone",
   "fullName": "Patrone met figure en vuurhoutjies",
   "lesson": {
    "heading": "Patrone met figure en vuurhoutjies",
    "sub": "Hoofstuk 13 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/paper-wasp.webp\" srcset=\"/assets/stickers/paper-wasp@2x.webp 2x\" alt=\"\"><p>'n Patroon kan ook uit figure gebou word. Tel wat jy vir elke figuur nodig het, sit die getalle in 'n <strong>tabel</strong> en soek die reël. Nog beter: laat die <strong>vorm self</strong> jou die reël wys.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Laat die figuur die reël wys</div><p><svg viewBox=\"0 0 400 209\" style=\"width:100%;max-width:400px;display:block;margin:8px auto\" role=\"img\" aria-label=\"Figuur 1 – 3\"><line x1=\"63.4\" y1=\"134.9\" x2=\"51.8\" y2=\"155.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"51.8\" cy=\"155.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"47.9\" y1=\"157.2\" x2=\"24.7\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"24.7\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"20.9\" y1=\"155.0\" x2=\"9.3\" y2=\"134.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"9.3\" cy=\"134.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"9.3\" y1=\"130.5\" x2=\"20.9\" y2=\"110.4\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"20.9\" cy=\"110.4\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"24.7\" y1=\"108.1\" x2=\"48.0\" y2=\"108.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"48.0\" cy=\"108.1\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"51.8\" y1=\"110.4\" x2=\"63.4\" y2=\"130.5\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"63.4\" cy=\"130.5\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"36.3\" y=\"181.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figuur</text><text x=\"36.3\" y=\"201.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"198.7\" y1=\"110.4\" x2=\"187.1\" y2=\"130.5\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"187.1\" cy=\"130.5\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"184.6\" y1=\"134.9\" x2=\"172.9\" y2=\"155.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"172.9\" cy=\"155.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"169.1\" y1=\"157.2\" x2=\"145.9\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"145.9\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"140.8\" y1=\"157.2\" x2=\"117.5\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"117.5\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"113.7\" y1=\"155.0\" x2=\"102.1\" y2=\"134.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"102.1\" cy=\"134.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"99.6\" y1=\"130.5\" x2=\"87.9\" y2=\"110.4\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"87.9\" cy=\"110.4\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"87.9\" y1=\"105.9\" x2=\"99.6\" y2=\"85.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"99.6\" cy=\"85.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"102.1\" y1=\"81.4\" x2=\"113.7\" y2=\"61.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"113.7\" cy=\"61.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"117.5\" y1=\"59.1\" x2=\"140.8\" y2=\"59.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"140.8\" cy=\"59.1\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"145.9\" y1=\"59.1\" x2=\"169.1\" y2=\"59.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"169.1\" cy=\"59.1\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"172.9\" y1=\"61.3\" x2=\"184.6\" y2=\"81.4\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"184.6\" cy=\"81.4\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"187.1\" y1=\"85.8\" x2=\"198.7\" y2=\"105.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"198.7\" cy=\"105.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"143.3\" y=\"181.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figuur</text><text x=\"143.3\" y=\"201.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"390.7\" y1=\"85.8\" x2=\"379.1\" y2=\"105.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"379.1\" cy=\"105.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"376.6\" y1=\"110.4\" x2=\"364.9\" y2=\"130.5\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"364.9\" cy=\"130.5\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"362.4\" y1=\"134.9\" x2=\"350.8\" y2=\"155.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"350.8\" cy=\"155.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"346.9\" y1=\"157.2\" x2=\"323.7\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"318.6\" y1=\"157.2\" x2=\"295.4\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"295.4\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"290.3\" y1=\"157.2\" x2=\"267.1\" y2=\"157.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"267.1\" cy=\"157.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"263.2\" y1=\"155.0\" x2=\"251.6\" y2=\"134.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"251.6\" cy=\"134.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"249.1\" y1=\"130.5\" x2=\"237.4\" y2=\"110.4\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"237.4\" cy=\"110.4\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"234.9\" y1=\"105.9\" x2=\"223.3\" y2=\"85.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"223.3\" cy=\"85.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"223.3\" y1=\"81.4\" x2=\"234.9\" y2=\"61.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"234.9\" cy=\"61.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"237.4\" y1=\"56.9\" x2=\"249.1\" y2=\"36.7\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"249.1\" cy=\"36.7\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"251.6\" y1=\"32.3\" x2=\"263.2\" y2=\"12.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"263.2\" cy=\"12.2\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"267.0\" y1=\"10.0\" x2=\"290.3\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"290.3\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"295.4\" y1=\"10.0\" x2=\"318.6\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"318.6\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"323.7\" y1=\"10.0\" x2=\"346.9\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"346.9\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"350.8\" y1=\"12.2\" x2=\"362.4\" y2=\"32.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"362.4\" cy=\"32.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"364.9\" y1=\"36.7\" x2=\"376.6\" y2=\"56.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"376.6\" cy=\"56.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"379.1\" y1=\"61.3\" x2=\"390.7\" y2=\"81.4\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"390.7\" cy=\"81.4\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"307.0\" y=\"181.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figuur</text><text x=\"307.0\" y=\"201.2\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>Elke figuur het 6 sye. Die getal vuurhoutjies op 'n sy is die figuurnommer.<br>Figuur 2: 6 × 2 = 12 vuurhoutjies<br>Figuur 3: 6 × 3 = 18 vuurhoutjies<br>Reël: <strong>6 × n</strong><br>Figuur 10: 6 × 10 = 60 vuurhoutjies</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Ry vierkante</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 400 108\" style=\"width:100%;max-width:400px;display:block;margin:8px auto\" role=\"img\" aria-label=\"Figuur 1 – 3\"><line x1=\"40.0\" y1=\"14.1\" x2=\"40.0\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"40.0\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"44.1\" y1=\"10.0\" x2=\"81.9\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"44.1\" y1=\"56.0\" x2=\"81.9\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"86.0\" y1=\"14.1\" x2=\"86.0\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"86.0\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"63.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figuur</text><text x=\"63.0\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"121.8\" y1=\"14.1\" x2=\"121.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"121.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"125.9\" y1=\"10.0\" x2=\"163.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"125.9\" y1=\"56.0\" x2=\"163.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"167.8\" y1=\"14.1\" x2=\"167.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"167.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"10.0\" x2=\"209.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"56.0\" x2=\"209.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"213.8\" y1=\"14.1\" x2=\"213.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"213.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"167.8\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figuur</text><text x=\"167.8\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"235.8\" y1=\"14.1\" x2=\"235.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"235.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"239.9\" y1=\"10.0\" x2=\"277.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"239.9\" y1=\"56.0\" x2=\"277.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"281.8\" y1=\"14.1\" x2=\"281.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"281.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"10.0\" x2=\"323.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"56.0\" x2=\"323.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"327.8\" y1=\"14.1\" x2=\"327.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"327.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"10.0\" x2=\"369.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"56.0\" x2=\"369.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"373.8\" y1=\"14.1\" x2=\"373.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"373.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"304.8\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figuur</text><text x=\"304.8\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Die eerste vierkant het 4 vuurhoutjies nodig. Elke nuwe vierkant het net 3 meer nodig.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Begin met 1 vuurhoutjie en tel 3 by vir elke vierkant: 3n + 1</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Figuur 25: 3 × 25 + 1 = 76</span></div></div><div class=\"g4-sim\" id=\"g7-s1304\"><h4>🎮 Vuurhoutjiebouer</h4><p class=\"how\">Bestudeer die figure. Vind hoeveel vuurhoutjies die ander figure nodig het.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const i = rnd(0, 3), kind = ['sq', 'tri', 'gsq', 'hex'][i], m = [3, 2, 4, 6][i], c = [1, 1, 0, 0][i], N = [10, 20, 30, 50][rnd(0, 3)], p = rnd(6, 16); return { k: kind, kind, m, c, N, p, y: m * p + c, w: [(m * 4 + c) * 100, (m * N + c) * 100, p * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"sticks\":{\"__fn\":\"function (kind, k, w, lab) {\\n  const h = Math.sqrt(3) / 2, stage = n => {\\n    const s = []; let W = n, H = 1;\\n    if (kind === 'sq') for (let i = 0; i <= n; i++) { s.push([i, 0, i, 1]); if (i < n) s.push([i, 0, i + 1, 0], [i, 1, i + 1, 1]); }\\n    else if (kind === 'tri') { W = (n + 1) / 2; H = h; const P = j => [j / 2, j % 2 ? 0 : h]; for (let j = 0; j <= n; j++) { s.push([...P(j), ...P(j + 1)]); if (j < n) s.push([...P(j), ...P(j + 2)]); } }\\n    else {\\n      const C = kind === 'gsq' ? [[0, 0], [n, 0], [n, n], [0, n]] : [0, 1, 2, 3, 4, 5].map(i => [n + n * Math.cos(i * Math.PI / 3), n * h + n * Math.sin(i * Math.PI / 3)]); W = kind === 'gsq' ? n : 2 * n; H = kind === 'gsq' ? n : 2 * n * h;\\n      C.forEach((a, i) => { const b = C[(i + 1) % C.length]; for (let j = 0; j < n; j++) s.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n, a[0] + (b[0] - a[0]) * (j + 1) / n, a[1] + (b[1] - a[1]) * (j + 1) / n]); });\\n    }\\n    return { s, W, H };\\n  };\\n  const S = []; for (let n = 1; n <= k; n++) S.push(stage(n));\\n  const minW = kind === 'hex' ? 2 : 1.6, tot = S.reduce((t, a) => t + Math.max(a.W, minW), 0), u = Math.min(46, (400 - 16 - 22 * (k - 1)) / tot), H = Math.max(...S.map(a => a.H)) * u;\\n  let x = (400 - tot * u - 22 * (k - 1)) / 2, g = '';\\n  S.forEach((a, i) => {\\n    const cw = Math.max(a.W, minW) * u, ox = x + (cw - a.W * u) / 2, oy = 10 + H - a.H * u;\\n    a.s.forEach(([x1, y1, x2, y2]) => { const p = 0.09, X = t => (ox + (x1 + (x2 - x1) * t) * u).toFixed(1), Y = t => (oy + (y1 + (y2 - y1) * t) * u).toFixed(1); g += '<line x1=\\\"' + X(p) + '\\\" y1=\\\"' + Y(p) + '\\\" x2=\\\"' + X(1 - p) + '\\\" y2=\\\"' + Y(1 - p) + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"4\\\" stroke-linecap=\\\"round\\\"/><circle cx=\\\"' + X(1 - p) + '\\\" cy=\\\"' + Y(1 - p) + '\\\" r=\\\"3.6\\\" fill=\\\"#ef4444\\\"/>'; });\\nconst tx = (y, t, b) => '<text x=\\\"' + (x + cw / 2).toFixed(1) + '\\\" y=\\\"' + (H + y).toFixed(1) + '\\\" text-anchor=\\\"middle\\\" font-size=\\\"17\\\" font-weight=\\\"' + b + '\\\" fill=\\\"currentColor\\\">' + t + '</text>'; g += tx(34, lab, 500) + tx(54, i + 1, 800);\\n    x += cw + 22;\\n  });\\n  return '<svg viewBox=\\\"0 0 400 ' + (H + 62).toFixed(0) + '\\\" style=\\\"width:100%;max-width:' + w + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-label=\\\"' + lab + ' 1 – ' + k + '\\\">' + g + '</svg>';\\n}\"},\"show\":{\"__fn\":\"(d, L) => L.sticks(d.kind, 3, 400, L.f(0)) + L.inp(0, L.f(1, 4)) + L.inp(1, L.f(1, d.N)) + L.inp(2, L.f(2, d.y))\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(3, d.m * 3 + d.c, d.m) : i === 1 ? L.f(d.c ? 4 : 5, d.m, d.N) : L.f(d.c ? 6 : 7, d.y, d.m)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(8, d.m + 'n' + (d.c ? ' + ' + d.c : ''))\"},\"ask\":\"Hoeveel vuurhoutjies kom by elke nuwe figuur by?\",\"t\":[\"Figuur\",\"Vuurhoutjies in figuur {0}\",\"Watter figuur het {0} vuurhoutjies?\",\"Figuur 3 het {0}. Elke nuwe figuur het {1} meer.\",\"Daar is 1 vuurhoutjie om mee te begin, en dan {0} vir elke stap: {0} × {1} + 1.\",\"{0} sye met {1} vuurhoutjies elk\",\"{0} − 1, en dan ÷ {1}\",\"{0} ÷ {1}\",\"Reg! Die reël is {0}.\"]}), document.getElementById('g7-s1304')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Twee mense kan dieselfde patroon verskillend sien. 3n + 1 en 4 + 3 × (n − 1) gee dieselfde getalle.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Hoeveel vuurhoutjies sal figuur 4 hê?<svg viewBox=\"0 0 400 102\" style=\"width:100%;max-width:360px;display:block;margin:8px auto\" role=\"img\" aria-label=\"Figuur 1 – 3\"><line x1=\"74.3\" y1=\"46.3\" x2=\"93.1\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"93.1\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"76.3\" y1=\"49.8\" x2=\"114.1\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"114.1\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"97.3\" y1=\"13.6\" x2=\"116.1\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"116.1\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"95.2\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figuur</text><text x=\"95.2\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"158.4\" y1=\"46.3\" x2=\"177.2\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"177.2\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"160.4\" y1=\"49.8\" x2=\"198.2\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"198.2\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"181.4\" y1=\"13.6\" x2=\"200.2\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"200.2\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"183.4\" y1=\"10.0\" x2=\"221.2\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"221.2\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"204.4\" y1=\"46.3\" x2=\"223.2\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"223.2\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"190.8\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figuur</text><text x=\"190.8\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"251.7\" y1=\"46.3\" x2=\"270.5\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"270.5\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"253.7\" y1=\"49.8\" x2=\"291.5\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"291.5\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"274.7\" y1=\"13.6\" x2=\"293.5\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"293.5\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"276.7\" y1=\"10.0\" x2=\"314.5\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"314.5\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"297.7\" y1=\"46.3\" x2=\"316.5\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"316.5\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"299.7\" y1=\"49.8\" x2=\"337.5\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"337.5\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"320.7\" y1=\"13.6\" x2=\"339.5\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"339.5\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"295.6\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figuur</text><text x=\"295.6\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>",
     "answer": "9",
     "topic": "Meetkundige patrone"
    },
    {
     "type": "mc",
     "text": "Wat is die reël vir die getal vuurhoutjies?<svg viewBox=\"0 0 400 200\" style=\"width:100%;max-width:360px;display:block;margin:8px auto\" role=\"img\" aria-label=\"Figuur 1 – 3\"><line x1=\"44.1\" y1=\"102.0\" x2=\"81.9\" y2=\"102.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"102.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"86.0\" y1=\"106.1\" x2=\"86.0\" y2=\"143.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"86.0\" cy=\"143.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"81.9\" y1=\"148.0\" x2=\"44.1\" y2=\"148.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"44.1\" cy=\"148.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"40.0\" y1=\"143.9\" x2=\"40.0\" y2=\"106.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"40.0\" cy=\"106.1\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"63.0\" y=\"172.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figuur</text><text x=\"63.0\" y=\"192.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"125.9\" y1=\"56.0\" x2=\"163.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"56.0\" x2=\"209.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"213.8\" y1=\"60.1\" x2=\"213.8\" y2=\"97.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"213.8\" cy=\"97.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"213.8\" y1=\"106.1\" x2=\"213.8\" y2=\"143.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"213.8\" cy=\"143.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"209.7\" y1=\"148.0\" x2=\"171.9\" y2=\"148.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"171.9\" cy=\"148.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"163.7\" y1=\"148.0\" x2=\"125.9\" y2=\"148.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"125.9\" cy=\"148.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"121.8\" y1=\"143.9\" x2=\"121.8\" y2=\"106.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"121.8\" cy=\"106.1\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"121.8\" y1=\"97.9\" x2=\"121.8\" y2=\"60.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"121.8\" cy=\"60.1\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"167.8\" y=\"172.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figuur</text><text x=\"167.8\" y=\"192.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"239.9\" y1=\"10.0\" x2=\"277.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"10.0\" x2=\"323.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"10.0\" x2=\"369.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"373.8\" y1=\"14.1\" x2=\"373.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"373.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"373.8\" y1=\"60.1\" x2=\"373.8\" y2=\"97.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"373.8\" cy=\"97.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"373.8\" y1=\"106.1\" x2=\"373.8\" y2=\"143.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"373.8\" cy=\"143.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"369.7\" y1=\"148.0\" x2=\"331.9\" y2=\"148.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"331.9\" cy=\"148.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"323.7\" y1=\"148.0\" x2=\"285.9\" y2=\"148.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"285.9\" cy=\"148.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"277.7\" y1=\"148.0\" x2=\"239.9\" y2=\"148.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"239.9\" cy=\"148.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"235.8\" y1=\"143.9\" x2=\"235.8\" y2=\"106.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"235.8\" cy=\"106.1\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"235.8\" y1=\"97.9\" x2=\"235.8\" y2=\"60.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"235.8\" cy=\"60.1\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"235.8\" y1=\"51.9\" x2=\"235.8\" y2=\"14.1\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"235.8\" cy=\"14.1\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"304.8\" y=\"172.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figuur</text><text x=\"304.8\" y=\"192.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>",
     "options": [
      "n + 4",
      "4n",
      "n²",
      "3n + 1"
     ],
     "answer": 1,
     "topic": "Meetkundige patrone"
    },
    {
     "type": "input",
     "text": "Hoeveel vuurhoutjies het figuur 50 nodig?<svg viewBox=\"0 0 400 108\" style=\"width:100%;max-width:360px;display:block;margin:8px auto\" role=\"img\" aria-label=\"Figuur 1 – 3\"><line x1=\"40.0\" y1=\"14.1\" x2=\"40.0\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"40.0\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"44.1\" y1=\"10.0\" x2=\"81.9\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"44.1\" y1=\"56.0\" x2=\"81.9\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"86.0\" y1=\"14.1\" x2=\"86.0\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"86.0\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"63.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figuur</text><text x=\"63.0\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"121.8\" y1=\"14.1\" x2=\"121.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"121.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"125.9\" y1=\"10.0\" x2=\"163.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"125.9\" y1=\"56.0\" x2=\"163.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"167.8\" y1=\"14.1\" x2=\"167.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"167.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"10.0\" x2=\"209.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"56.0\" x2=\"209.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"213.8\" y1=\"14.1\" x2=\"213.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"213.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"167.8\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figuur</text><text x=\"167.8\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"235.8\" y1=\"14.1\" x2=\"235.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"235.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"239.9\" y1=\"10.0\" x2=\"277.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"239.9\" y1=\"56.0\" x2=\"277.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"281.8\" y1=\"14.1\" x2=\"281.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"281.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"10.0\" x2=\"323.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"56.0\" x2=\"323.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"327.8\" y1=\"14.1\" x2=\"327.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"327.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"10.0\" x2=\"369.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"56.0\" x2=\"369.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"373.8\" y1=\"14.1\" x2=\"373.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"373.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"304.8\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figuur</text><text x=\"304.8\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>",
     "answer": "151",
     "topic": "Meetkundige patrone"
    },
    {
     "type": "input",
     "text": "Watter figuur het 41 vuurhoutjies?<svg viewBox=\"0 0 400 102\" style=\"width:100%;max-width:360px;display:block;margin:8px auto\" role=\"img\" aria-label=\"Figuur 1 – 3\"><line x1=\"74.3\" y1=\"46.3\" x2=\"93.1\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"93.1\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"76.3\" y1=\"49.8\" x2=\"114.1\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"114.1\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"97.3\" y1=\"13.6\" x2=\"116.1\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"116.1\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"95.2\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figuur</text><text x=\"95.2\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"158.4\" y1=\"46.3\" x2=\"177.2\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"177.2\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"160.4\" y1=\"49.8\" x2=\"198.2\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"198.2\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"181.4\" y1=\"13.6\" x2=\"200.2\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"200.2\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"183.4\" y1=\"10.0\" x2=\"221.2\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"221.2\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"204.4\" y1=\"46.3\" x2=\"223.2\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"223.2\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"190.8\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figuur</text><text x=\"190.8\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"251.7\" y1=\"46.3\" x2=\"270.5\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"270.5\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"253.7\" y1=\"49.8\" x2=\"291.5\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"291.5\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"274.7\" y1=\"13.6\" x2=\"293.5\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"293.5\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"276.7\" y1=\"10.0\" x2=\"314.5\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"314.5\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"297.7\" y1=\"46.3\" x2=\"316.5\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"316.5\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"299.7\" y1=\"49.8\" x2=\"337.5\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"337.5\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"320.7\" y1=\"13.6\" x2=\"339.5\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"339.5\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"295.6\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figuur</text><text x=\"295.6\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>",
     "answer": "20",
     "topic": "Meetkundige patrone"
    },
    {
     "type": "mc",
     "text": "Figuur 1 het 5 kolle, figuur 2 het 8 en figuur 3 het 11. Hoeveel kolle het figuur 12?",
     "options": [
      "38",
      "41",
      "36",
      "60"
     ],
     "answer": 0,
     "topic": "Meetkundige patrone"
    },
    {
     "type": "input",
     "text": "'n Vierkant van teëls het 'n rand. 1 × 1 het 8 randteëls nodig, 2 × 2 het 12 en 3 × 3 het 16. Hoeveel het 10 × 10 nodig?",
     "answer": "44",
     "topic": "Meetkundige patrone"
    },
    {
     "type": "mc",
     "text": "Jy het 100 vuurhoutjies. Wat is die langste ry vierkante wat jy kan bou?<svg viewBox=\"0 0 400 108\" style=\"width:100%;max-width:360px;display:block;margin:8px auto\" role=\"img\" aria-label=\"Figuur 1 – 3\"><line x1=\"40.0\" y1=\"14.1\" x2=\"40.0\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"40.0\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"44.1\" y1=\"10.0\" x2=\"81.9\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"44.1\" y1=\"56.0\" x2=\"81.9\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"81.9\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"86.0\" y1=\"14.1\" x2=\"86.0\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"86.0\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"63.0\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figuur</text><text x=\"63.0\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"121.8\" y1=\"14.1\" x2=\"121.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"121.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"125.9\" y1=\"10.0\" x2=\"163.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"125.9\" y1=\"56.0\" x2=\"163.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"163.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"167.8\" y1=\"14.1\" x2=\"167.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"167.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"10.0\" x2=\"209.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"171.9\" y1=\"56.0\" x2=\"209.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"209.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"213.8\" y1=\"14.1\" x2=\"213.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"213.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"167.8\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figuur</text><text x=\"167.8\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"235.8\" y1=\"14.1\" x2=\"235.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"235.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"239.9\" y1=\"10.0\" x2=\"277.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"239.9\" y1=\"56.0\" x2=\"277.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"277.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"281.8\" y1=\"14.1\" x2=\"281.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"281.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"10.0\" x2=\"323.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"285.9\" y1=\"56.0\" x2=\"323.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"323.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"327.8\" y1=\"14.1\" x2=\"327.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"327.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"10.0\" x2=\"369.7\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"331.9\" y1=\"56.0\" x2=\"369.7\" y2=\"56.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"369.7\" cy=\"56.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"373.8\" y1=\"14.1\" x2=\"373.8\" y2=\"51.9\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"373.8\" cy=\"51.9\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"304.8\" y=\"80.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">Figuur</text><text x=\"304.8\" y=\"100.0\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>",
     "options": [
      "25",
      "34",
      "301",
      "33"
     ],
     "answer": 3,
     "topic": "Meetkundige patrone"
    },
    {
     "type": "input",
     "text": "Figuur 1 tot 4 het 1, 3, 6 en 10 kolle. Hoeveel kolle het figuur 10?",
     "answer": "55",
     "topic": "Meetkundige patrone"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 13,
  "chapterName": "Numeriese en Meetkundige Patrone",
  "topics": [
   {
    "name": "Van term tot term",
    "questions": [
     {
      "num": "1",
      "text": "Beskryf die reël in woorde en skryf die volgende drie terme.",
      "parts": [
       {
        "label": "a)",
        "text": "14; 23; 32; 41; …",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "0,1; 0,2; 0,4; 0,8; …",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "5; <span style=\"white-space:nowrap;font-weight:800\">4<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>3</span></span></span>; <span style=\"white-space:nowrap;font-weight:800\">3<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">2</span><span>3</span></span></span>; 3; …",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "2; 3; 5; 8; 12; …",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "'n Patroon begin met 3; 6.",
      "parts": [
       {
        "label": "a)",
        "text": "Skryf die volgende drie terme as die verskil konstant is.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Skryf die volgende drie terme as die verhouding konstant is.",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Maak jou eie reël wat met 3; 6 begin. Vra 'n maat om dit te vind.",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Term en posisie",
    "questions": [
     {
      "num": "3",
      "text": "Vind die reël met n. Vind dan die 30ste term.",
      "parts": [
       {
        "label": "a)",
        "text": "9; 13; 17; 21; …",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "2; 5; 8; 11; …",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "0,5; 1; 1,5; 2; …",
        "marks": 3
       }
      ]
     },
     {
      "num": "4",
      "text": "'n Bioskoop het 14 sitplekke in ry 1, 16 in ry 2 en 18 in ry 3. Die patroon gaan aan.",
      "parts": [
       {
        "label": "a)",
        "text": "Skryf 'n reël vir die getal sitplekke in ry n.",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Hoeveel sitplekke is in ry 25?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Watter ry het 50 sitplekke?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Patrone met vierkante en derdemagte",
    "questions": [
     {
      "num": "5",
      "text": "Vind die reël en die 10de term.",
      "parts": [
       {
        "label": "a)",
        "text": "6; 9; 14; 21; 30; …",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "3; 12; 27; 48; …",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "0; 7; 26; 63; …",
        "marks": 3
       }
      ]
     },
     {
      "num": "6",
      "text": "Teken vierkantige kolpatrone vir 1, 4, 9 en 16.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel kolle moet jy bytel om van 16 na die volgende vierkant te gaan?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Hoeveel kolle tel jy by van die 20ste vierkant na die 21ste?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "Verduidelik hoekom jy altyd 'n onewe getal bytel.",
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
      "text": "Kyk na die patroon.<svg viewBox=\"0 0 400 102\" style=\"width:100%;max-width:400px;display:block;margin:8px auto\" role=\"img\" aria-label=\"— 1 – 3\"><line x1=\"74.3\" y1=\"46.3\" x2=\"93.1\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"93.1\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"76.3\" y1=\"49.8\" x2=\"114.1\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"114.1\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"97.3\" y1=\"13.6\" x2=\"116.1\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"116.1\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"95.2\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">—</text><text x=\"95.2\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">1</text><line x1=\"158.4\" y1=\"46.3\" x2=\"177.2\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"177.2\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"160.4\" y1=\"49.8\" x2=\"198.2\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"198.2\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"181.4\" y1=\"13.6\" x2=\"200.2\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"200.2\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"183.4\" y1=\"10.0\" x2=\"221.2\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"221.2\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"204.4\" y1=\"46.3\" x2=\"223.2\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"223.2\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"190.8\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">—</text><text x=\"190.8\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">2</text><line x1=\"251.7\" y1=\"46.3\" x2=\"270.5\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"270.5\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"253.7\" y1=\"49.8\" x2=\"291.5\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"291.5\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"274.7\" y1=\"13.6\" x2=\"293.5\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"293.5\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"276.7\" y1=\"10.0\" x2=\"314.5\" y2=\"10.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"314.5\" cy=\"10.0\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"297.7\" y1=\"46.3\" x2=\"316.5\" y2=\"13.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"316.5\" cy=\"13.6\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"299.7\" y1=\"49.8\" x2=\"337.5\" y2=\"49.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"337.5\" cy=\"49.8\" r=\"3.6\" fill=\"#ef4444\"/><line x1=\"320.7\" y1=\"13.6\" x2=\"339.5\" y2=\"46.3\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"339.5\" cy=\"46.3\" r=\"3.6\" fill=\"#ef4444\"/><text x=\"295.6\" y=\"73.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"500\" fill=\"currentColor\">—</text><text x=\"295.6\" y=\"93.8\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"currentColor\">3</text></svg>",
      "parts": [
       {
        "label": "a)",
        "text": "Teken figuur 4.",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Maak 'n tabel vir figuur 1 tot 5 en 10.",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "Verduidelik die + 1 in die reël 2n + 1.",
        "marks": 1
       }
      ]
     },
     {
      "num": "8",
      "text": "Ontwerp jou eie patroon met figure. Figuur 1 moet 4 dele hê en die reël moet 5n − 1 wees.",
      "parts": [
       {
        "label": "a)",
        "text": "Teken figuur 1 tot 3.",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "Hoeveel dele het figuur 40?",
        "marks": 1
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 13,
  "chapterName": "Hoofstuk 13 — Numeriese en Meetkundige Patrone",
  "topics": [
   {
    "name": "Van term tot term",
    "answers": [
     {
      "num": "Q1a",
      "ans": "50; 59; 68",
      "note": "tel 9 by"
     },
     {
      "num": "Q1b",
      "ans": "1,6; 3,2; 6,4",
      "note": "vermenigvuldig met 2"
     },
     {
      "num": "Q1c",
      "ans": "<span style=\"white-space:nowrap;font-weight:800\">2<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>3</span></span></span>; <span style=\"white-space:nowrap;font-weight:800\">1<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">2</span><span>3</span></span></span>; 1",
      "note": "trek <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">2</span><span>3</span></span> af"
     },
     {
      "num": "Q1d",
      "ans": "17; 23; 30",
      "note": "tel 1 by, dan 2, dan 3 ensovoorts"
     },
     {
      "num": "Q2a",
      "ans": "9; 12; 15",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "12; 24; 48",
      "note": ""
     },
     {
      "num": "Q2c",
      "ans": "Enige reël wat vir elke term werk",
      "note": ""
     }
    ]
   },
   {
    "name": "Term en posisie",
    "answers": [
     {
      "num": "Q3a",
      "ans": "4n + 5; 125",
      "note": "4 × 30 + 5 = 125"
     },
     {
      "num": "Q3b",
      "ans": "3n − 1; 89",
      "note": "3 × 30 − 1 = 89"
     },
     {
      "num": "Q3c",
      "ans": "0,5n; 15",
      "note": "0,5 × 30 = 15"
     },
     {
      "num": "Q4a",
      "ans": "2n + 12",
      "note": "2 × 1 + 12 = 14"
     },
     {
      "num": "Q4b",
      "ans": "62",
      "note": "2 × 25 + 12 = 62"
     },
     {
      "num": "Q4c",
      "ans": "19",
      "note": "50 − 12 = 38; 38 ÷ 2 = 19"
     }
    ]
   },
   {
    "name": "Patrone met vierkante en derdemagte",
    "answers": [
     {
      "num": "Q5a",
      "ans": "n² + 5; 105",
      "note": "10 × 10 + 5 = 105"
     },
     {
      "num": "Q5b",
      "ans": "3n²; 300",
      "note": "3 × 10 × 10 = 300"
     },
     {
      "num": "Q5c",
      "ans": "n³ − 1; 999",
      "note": "10 × 10 × 10 − 1 = 999"
     },
     {
      "num": "Q6a",
      "ans": "9",
      "note": "25 − 16 = 9"
     },
     {
      "num": "Q6b",
      "ans": "41",
      "note": "21 × 21 − 20 × 20 = 441 − 400 = 41"
     },
     {
      "num": "Q6c",
      "ans": "Jy tel een ry, een kolom en die hoekkol by: 2 × n + 1",
      "note": ""
     }
    ]
   },
   {
    "name": "Meetkundige patrone",
    "answers": [
     {
      "num": "Q7a",
      "ans": "4 driehoeke in 'n ry, met 9 vuurhoutjies",
      "note": ""
     },
     {
      "num": "Q7b",
      "ans": "3; 5; 7; 9; 11; 21",
      "note": "2 × 10 + 1 = 21"
     },
     {
      "num": "Q7c",
      "ans": "Die eerste driehoek het 1 vuurhoutjie meer as die ander nodig.",
      "note": ""
     },
     {
      "num": "Q8a",
      "ans": "Die figure moet 4, 9 en 14 dele hê.",
      "note": ""
     },
     {
      "num": "Q8b",
      "ans": "199",
      "note": "5 × 40 − 1 = 199"
     }
    ]
   }
  ]
 }
});
