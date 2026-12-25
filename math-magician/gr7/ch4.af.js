// Math Magician — Grade 7, Chapter 4 (Eksponente) — Afrikaans
// Generated from one bilingual source (scripts/math-gr7/gen_ch4.js); edit both languages there.
MathMagician.registerChapter(4, {
 "topics": [
  {
   "id": 401,
   "chapter": 4,
   "name": "Eksponensiële vorm",
   "fullName": "Skryf herhaalde vermenigvuldiging in eksponensiële vorm",
   "lesson": {
    "heading": "Skryf herhaalde vermenigvuldiging in eksponensiële vorm",
    "sub": "Hoofstuk 4 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/mosquito.webp\" srcset=\"/assets/stickers/mosquito@2x.webp 2x\" alt=\"\"><p>Vou 'n vel papier in die helfte en dit het 2 lae. Vou weer: 4 lae. Na 5 voue is daar 2 × 2 × 2 × 2 × 2 lae. Dit is baie om te skryf. Wiskundiges skryf dit as <strong>2<sup>5</sup></strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Grondtal en eksponent</div><p><div style=\"font-size:34px;font-weight:800;margin:4px 0\">2<sup>5</sup> = 32</div>Die <strong>grondtal</strong> is 2: die getal wat jy vermenigvuldig.<br>Die <strong>eksponent</strong> (of indeks) is 5: hoeveel keer jy die grondtal skryf.<br>2<sup>5</sup> = 2 × 2 × 2 × 2 × 2 = 32. Ons sê “2 tot die mag 5”.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Twee spesiales</div><p>'n Getal met eksponent 1 bly dieselfde: 7<sup>1</sup> = 7.<br>1 tot enige mag is 1: 1<sup>3</sup> = 1 × 1 × 1 = 1.<br>Die magte van 10 is maklik: 10<sup>4</sup> = 10 000. Die eksponent sê vir jou hoeveel nulle daar is.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Moenie die grondtal met die eksponent vermenigvuldig nie</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>3<sup>4</sup> is nie 3 × 4 nie.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>3<sup>4</sup> = 3 × 3 × 3 × 3</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>9 × 9 = 81</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Priemfaktore met eksponente</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>72 = 2 × 2 × 2 × 3 × 3</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>In eksponensiële vorm: 72 = 2<sup>3</sup> × 3<sup>2</sup></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Toets: 8 × 9 = 72</span></div></div><div class=\"g4-sim\" id=\"g7-s401\"><h4>🎮 Magbouer</h4><p class=\"how\">Verander die grondtal en die eksponent totdat jy die teikengetal maak. Gebruik 'n eksponent van 2 of meer.</p><p data-k=\"task\" style=\"font-size:20px\"></p><div class=\"g4-big\" data-k=\"big\" style=\"font-size:44px\"></div><p data-k=\"long\" style=\"font-size:19px\"></p><div class=\"g4-row\" style=\"gap:10px;align-items:center\"><span style=\"min-width:90px;font-size:18px\">Grondtal</span><button class=\"g4-btn\" data-b=\"-1\" aria-label=\"Grondtal −1\" style=\"min-width:52px\">−</button><strong data-k=\"b\" style=\"min-width:34px;text-align:center;font-size:22px\"></strong><button class=\"g4-btn\" data-b=\"1\" aria-label=\"Grondtal +1\" style=\"min-width:52px\">+</button></div><div class=\"g4-row\" style=\"gap:10px;align-items:center\"><span style=\"min-width:90px;font-size:18px\">Eksponent</span><button class=\"g4-btn\" data-e=\"-1\" aria-label=\"Eksponent −1\" style=\"min-width:52px\">−</button><strong data-k=\"e\" style=\"min-width:34px;text-align:center;font-size:22px\"></strong><button class=\"g4-btn\" data-e=\"1\" aria-label=\"Eksponent +1\" style=\"min-width:52px\">+</button></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4; const big = q(root, 'big'), long = q(root, 'long'), task = q(root, 'task'), out = q(root, 'out'); let b = 2, e = 2, T = 8, last = 0;\n  const pw = (x, n) => { let r = 1; for (let i = 0; i < n; i++) r *= x; return r; };\n  function draw() { big.innerHTML = b + '<sup>' + e + '</sup>'; q(root, 'b').textContent = b; q(root, 'e').textContent = e; long.textContent = e === 1 ? L.one(b) : Array(e).fill(b).join(' × ') + ' = ' + (pw(b, e) > 1e4 ? L.huge : fmt(pw(b, e))); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function fresh() { do { const x = rnd(2, 10), n = rnd(2, x < 4 ? 5 : x < 7 ? 3 : 2); T = x === 10 ? pw(10, rnd(2, 4)) : pw(x, n); } while (T === last); last = T; b = 2; e = 1; task.innerHTML = L.task(fmt(T)); draw(); }\n  root.addEventListener('click', ev => {\n    const t = ev.target.closest('button'); if (!t) return; if (t.dataset.k === 'new') return fresh();\n    if (t.dataset.b) { b = Math.max(1, Math.min(10, b + +t.dataset.b)); return draw(); } if (t.dataset.e) { e = Math.max(1, Math.min(5, e + +t.dataset.e)); return draw(); }\n    if (t.dataset.k !== 'check') return; const v = pw(b, e);\n    if (v !== T) { out.className = 'g4-out bad'; out.innerHTML = v < T ? L.small(fmt(v)) : L.big(fmt(v)); return; }\n    const more = []; for (let x = 2; x <= 10; x++) for (let n = 2; n <= 5; n++) if (pw(x, n) === T && x !== b) more.push(x + '<sup>' + n + '</sup>');\n    out.className = 'g4-out good'; out.innerHTML = L.good(b + '<sup>' + e + '</sup>', fmt(T)) + (more.length ? ' ' + L.more(more.join(L.and)) : '');\n  });\n  fresh();\n})(__rev({\"huge\":\"'n baie groot getal!\",\"and\":\" en \",\"task\":{\"__fn\":\"n => 'Maak <strong>' + n + '</strong>'\"},\"one\":{\"__fn\":\"b => b + ' (een keer geskryf)'\"},\"ask\":\"Druk Toets as jy dit het.\",\"small\":{\"__fn\":\"v => v + ' is te klein. Maak die grondtal of die eksponent groter.'\"},\"big\":{\"__fn\":\"v => v + ' is te groot. Maak die grondtal of die eksponent kleiner.'\"},\"good\":{\"__fn\":\"(p, t) => 'Ja! ' + p + ' = ' + t + '.'\"},\"more\":{\"__fn\":\"s => 'Jy kan ook ' + s + ' skryf.'\"}}), document.getElementById('g7-s401')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Vermenigvuldig stap vir stap en hou tel: 2, 4, 8, 16, 32. Jy het die grondtal vyf keer gebruik as jy die vyfde getal sê.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Skryf 6 × 6 × 6 × 6 in eksponensiële vorm.",
     "options": [
      "6<sup>4</sup>",
      "6 × 4",
      "6<sup>3</sup>",
      "4<sup>6</sup>"
     ],
     "answer": 0,
     "topic": "Eksponensiële vorm"
    },
    {
     "type": "input",
     "text": "Wat is die eksponent in 9<sup>5</sup>?",
     "answer": "5",
     "topic": "Eksponensiële vorm"
    },
    {
     "type": "input",
     "text": "Bereken: 2<sup>4</sup>",
     "answer": "16",
     "topic": "Eksponensiële vorm"
    },
    {
     "type": "input",
     "text": "Bereken: 5<sup>3</sup>",
     "answer": "125",
     "topic": "Eksponensiële vorm"
    },
    {
     "type": "mc",
     "text": "Watter een is die grootste?",
     "options": [
      "2<sup>5</sup>",
      "5<sup>2</sup>",
      "10<sup>1</sup>",
      "6<sup>2</sup>"
     ],
     "answer": 3,
     "topic": "Eksponensiële vorm"
    },
    {
     "type": "input",
     "text": "Watter getal is 2<sup>2</sup> × 3<sup>2</sup> × 5?",
     "answer": "180",
     "topic": "Eksponensiële vorm"
    },
    {
     "type": "input",
     "text": "10 word tot 'n mag verhef en die antwoord is 100 000. Wat is die eksponent?",
     "answer": "5",
     "topic": "Eksponensiële vorm"
    },
    {
     "type": "input",
     "text": "'n Getal tot die mag 4 is 81. Wat is dieselfde getal tot die mag 5?",
     "answer": "243",
     "topic": "Eksponensiële vorm"
    }
   ]
  },
  {
   "id": 402,
   "chapter": 4,
   "name": "Kwadrate en vierkantswortels",
   "fullName": "Kwadraatgetalle en vierkantswortels",
   "lesson": {
    "heading": "Kwadraatgetalle en vierkantswortels",
    "sub": "Hoofstuk 4 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/window.webp\" srcset=\"/assets/stickers/window@2x.webp 2x\" alt=\"\"><p>Jy het 49 vierkantige teëls. Kan jy hulle in een perfekte vierkant lê? Ja: 7 rye van 7. Maar 50 teëls werk nie. Getalle soos 49 is <strong>kwadraatgetalle</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Kwadraatgetalle</div><p><svg viewBox=\"0 0 250 250\" style=\"width:150px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><g fill=\"rgba(56,189,248,.28)\" stroke=\"currentColor\" stroke-width=\"1.6\"><rect x=\"5.0\" y=\"5.0\" width=\"34.3\" height=\"34.3\"/><rect x=\"39.3\" y=\"5.0\" width=\"34.3\" height=\"34.3\"/><rect x=\"73.6\" y=\"5.0\" width=\"34.3\" height=\"34.3\"/><rect x=\"107.9\" y=\"5.0\" width=\"34.3\" height=\"34.3\"/><rect x=\"142.1\" y=\"5.0\" width=\"34.3\" height=\"34.3\"/><rect x=\"176.4\" y=\"5.0\" width=\"34.3\" height=\"34.3\"/><rect x=\"210.7\" y=\"5.0\" width=\"34.3\" height=\"34.3\"/><rect x=\"5.0\" y=\"39.3\" width=\"34.3\" height=\"34.3\"/><rect x=\"39.3\" y=\"39.3\" width=\"34.3\" height=\"34.3\"/><rect x=\"73.6\" y=\"39.3\" width=\"34.3\" height=\"34.3\"/><rect x=\"107.9\" y=\"39.3\" width=\"34.3\" height=\"34.3\"/><rect x=\"142.1\" y=\"39.3\" width=\"34.3\" height=\"34.3\"/><rect x=\"176.4\" y=\"39.3\" width=\"34.3\" height=\"34.3\"/><rect x=\"210.7\" y=\"39.3\" width=\"34.3\" height=\"34.3\"/><rect x=\"5.0\" y=\"73.6\" width=\"34.3\" height=\"34.3\"/><rect x=\"39.3\" y=\"73.6\" width=\"34.3\" height=\"34.3\"/><rect x=\"73.6\" y=\"73.6\" width=\"34.3\" height=\"34.3\"/><rect x=\"107.9\" y=\"73.6\" width=\"34.3\" height=\"34.3\"/><rect x=\"142.1\" y=\"73.6\" width=\"34.3\" height=\"34.3\"/><rect x=\"176.4\" y=\"73.6\" width=\"34.3\" height=\"34.3\"/><rect x=\"210.7\" y=\"73.6\" width=\"34.3\" height=\"34.3\"/><rect x=\"5.0\" y=\"107.9\" width=\"34.3\" height=\"34.3\"/><rect x=\"39.3\" y=\"107.9\" width=\"34.3\" height=\"34.3\"/><rect x=\"73.6\" y=\"107.9\" width=\"34.3\" height=\"34.3\"/><rect x=\"107.9\" y=\"107.9\" width=\"34.3\" height=\"34.3\"/><rect x=\"142.1\" y=\"107.9\" width=\"34.3\" height=\"34.3\"/><rect x=\"176.4\" y=\"107.9\" width=\"34.3\" height=\"34.3\"/><rect x=\"210.7\" y=\"107.9\" width=\"34.3\" height=\"34.3\"/><rect x=\"5.0\" y=\"142.1\" width=\"34.3\" height=\"34.3\"/><rect x=\"39.3\" y=\"142.1\" width=\"34.3\" height=\"34.3\"/><rect x=\"73.6\" y=\"142.1\" width=\"34.3\" height=\"34.3\"/><rect x=\"107.9\" y=\"142.1\" width=\"34.3\" height=\"34.3\"/><rect x=\"142.1\" y=\"142.1\" width=\"34.3\" height=\"34.3\"/><rect x=\"176.4\" y=\"142.1\" width=\"34.3\" height=\"34.3\"/><rect x=\"210.7\" y=\"142.1\" width=\"34.3\" height=\"34.3\"/><rect x=\"5.0\" y=\"176.4\" width=\"34.3\" height=\"34.3\"/><rect x=\"39.3\" y=\"176.4\" width=\"34.3\" height=\"34.3\"/><rect x=\"73.6\" y=\"176.4\" width=\"34.3\" height=\"34.3\"/><rect x=\"107.9\" y=\"176.4\" width=\"34.3\" height=\"34.3\"/><rect x=\"142.1\" y=\"176.4\" width=\"34.3\" height=\"34.3\"/><rect x=\"176.4\" y=\"176.4\" width=\"34.3\" height=\"34.3\"/><rect x=\"210.7\" y=\"176.4\" width=\"34.3\" height=\"34.3\"/><rect x=\"5.0\" y=\"210.7\" width=\"34.3\" height=\"34.3\"/><rect x=\"39.3\" y=\"210.7\" width=\"34.3\" height=\"34.3\"/><rect x=\"73.6\" y=\"210.7\" width=\"34.3\" height=\"34.3\"/><rect x=\"107.9\" y=\"210.7\" width=\"34.3\" height=\"34.3\"/><rect x=\"142.1\" y=\"210.7\" width=\"34.3\" height=\"34.3\"/><rect x=\"176.4\" y=\"210.7\" width=\"34.3\" height=\"34.3\"/><rect x=\"210.7\" y=\"210.7\" width=\"34.3\" height=\"34.3\"/></g><rect x=\"5\" y=\"5\" width=\"240\" height=\"240\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/></svg>7 rye van 7: 7<sup>2</sup> = 7 × 7 = 49. Ons sê “7 kwadraat”.<br>Die kwadraatgetalle tot 12<sup>2</sup>: 1; 4; 9; 16; 25; 36; 49; 64; 81; 100; 121; 144</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die vierkantswortel gaan terug</div><p>Die <strong>vierkantswortel</strong> vra: watter getal maal homself gee hierdie getal?<br>√49 = 7, want 7 × 7 = 49.<br>Kwadreer en vierkantswortel maak mekaar ongedaan.<br>In 'n tekening: die oppervlakte van die vierkant is 49 en sy sy is 7.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Vierkantswortel met priemfaktore</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Vind √144.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>144 = 2 × 2 × 2 × 2 × 3 × 3</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Maak twee gelyke groepe: (2 × 2 × 3) × (2 × 2 × 3)</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Elke groep is 12, so √144 = 12</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Tussen twee heelgetalle</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>√30 is nie 'n heelgetal nie.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>25 &lt; 30 &lt; 36, so √30 lê tussen 5 en 6.</span></div></div><div class=\"g4-sim\" id=\"g7-s402\"><h4>🎮 Teëlvierkante</h4><p class=\"how\">Kyk na die vierkant. Werk dan vorentoe en terug.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const n = rnd(3, 12); let m; do m = rnd(2, 12); while (m === n); return { k: n, n, m, w: [n * n * 100, n * 100, m * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"sq\":{\"__fn\":\"(n, w) => { const u = 240 / n; let g = ''; for (let i = 0; i < n * n; i++) g += '<rect x=\\\"' + (5 + (i % n) * u).toFixed(1) + '\\\" y=\\\"' + (5 + Math.floor(i / n) * u).toFixed(1) + '\\\" width=\\\"' + u.toFixed(1) + '\\\" height=\\\"' + u.toFixed(1) + '\\\"/>'; return '<svg viewBox=\\\"0 0 250 250\\\" style=\\\"width:' + (w || 190) + 'px;max-width:100%;display:block;margin:8px 0\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\"><g fill=\\\"rgba(56,189,248,.28)\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1.6\\\">' + g + '</g><rect x=\\\"5\\\" y=\\\"5\\\" width=\\\"240\\\" height=\\\"240\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"3\\\"/></svg>'; }\"},\"show\":{\"__fn\":\"(d, L) => L.sq(d.n) + L.inp(0, d.n + '<sup>2</sup> =') + L.inp(1, '√' + d.n * d.n + ' =') + L.inp(2, '√' + d.m * d.m + ' =')\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(i, d.n, d.m * d.m)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(3, d.n, d.n * d.n)\"},\"ask\":\"Hoeveel klein vierkante is in die groot een?\",\"t\":[\"Daar is {0} rye van {0} klein vierkante. Vermenigvuldig.\",\"Die vierkantswortel is die sy van die vierkant. Hoeveel klein vierkante is in een ry?\",\"Watter getal maal homself gee {1}?\",\"Reg! {0} × {0} = {1}, so √{1} = {0}.\"]}), document.getElementById('g7-s402')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Leer die kwadrate tot 12<sup>2</sup> uit jou kop. Jy sal hulle van nou af elke week gebruik. En onthou: √36 is 6, nie 18 nie.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Bereken: 9<sup>2</sup>",
     "answer": "81",
     "topic": "Kwadrate en vierkantswortels"
    },
    {
     "type": "mc",
     "text": "Bereken: √64",
     "options": [
      "32",
      "16",
      "8",
      "6"
     ],
     "answer": 2,
     "topic": "Kwadrate en vierkantswortels"
    },
    {
     "type": "mc",
     "text": "Watter getal is 'n kwadraatgetal?",
     "options": [
      "111",
      "121",
      "50",
      "80"
     ],
     "answer": 1,
     "topic": "Kwadrate en vierkantswortels"
    },
    {
     "type": "input",
     "text": "Bereken: 12<sup>2</sup> − √100",
     "answer": "134",
     "topic": "Kwadrate en vierkantswortels"
    },
    {
     "type": "input",
     "text": "'n Vierkantige veld het 'n oppervlakte van 10 000 m². Hoe lank is een sy in meter?",
     "answer": "100",
     "altAnswers": [
      "100 m"
     ],
     "topic": "Kwadrate en vierkantswortels"
    },
    {
     "type": "mc",
     "text": "Tussen watter twee heelgetalle lê √90?",
     "options": [
      "10 en 11",
      "9 en 10",
      "8 en 9",
      "44 en 46"
     ],
     "answer": 1,
     "topic": "Kwadrate en vierkantswortels"
    },
    {
     "type": "input",
     "text": "225 = 3 × 3 × 5 × 5. Wat is √225?",
     "answer": "15",
     "topic": "Kwadrate en vierkantswortels"
    },
    {
     "type": "input",
     "text": "Twee kwadraatgetalle se som is 100. Nie een van hulle is 0 of 100 nie. Wat is die groter een?",
     "answer": "64",
     "topic": "Kwadrate en vierkantswortels"
    }
   ]
  },
  {
   "id": 403,
   "chapter": 4,
   "name": "Derdemagte en derdemagswortels",
   "fullName": "Derdemagte en derdemagswortels",
   "lesson": {
    "heading": "Derdemagte en derdemagswortels",
    "sub": "Hoofstuk 4 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/ice-cubes.webp\" srcset=\"/assets/stickers/ice-cubes@2x.webp 2x\" alt=\"\"><p>'n Raaiselkubus het 3 lae. Elke laag het 3 rye van 3 klein blokkies. Hoeveel blokkies is nodig om die hele kubus te bou? Nie 9 nie, maar drie keer soveel.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Derdemagte</div><p><svg viewBox=\"15 12 190 216\" style=\"width:140px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\"><polygon points=\"110.0,220.0 138.9,203.3 138.9,170.0 110.0,186.7\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"110.0,220.0 81.1,203.3 81.1,170.0 110.0,186.7\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"110.0,120.0 138.9,103.3 110.0,86.7 81.1,103.3\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"110.0,186.7 138.9,170.0 138.9,136.7 110.0,153.3\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"110.0,186.7 81.1,170.0 81.1,136.7 110.0,153.3\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"81.1,103.3 110.0,86.7 81.1,70.0 52.3,86.7\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"110.0,153.3 138.9,136.7 138.9,103.3 110.0,120.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"110.0,153.3 81.1,136.7 81.1,103.3 110.0,120.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"52.3,86.7 81.1,70.0 52.3,53.3 23.4,70.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"138.9,203.3 167.7,186.7 167.7,153.3 138.9,170.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"81.1,203.3 52.3,186.7 52.3,153.3 81.1,170.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"138.9,103.3 167.7,86.7 138.9,70.0 110.0,86.7\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"138.9,170.0 167.7,153.3 167.7,120.0 138.9,136.7\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"81.1,170.0 52.3,153.3 52.3,120.0 81.1,136.7\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"110.0,86.7 138.9,70.0 110.0,53.3 81.1,70.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"138.9,136.7 167.7,120.0 167.7,86.7 138.9,103.3\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"81.1,136.7 52.3,120.0 52.3,86.7 81.1,103.3\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"81.1,70.0 110.0,53.3 81.1,36.7 52.3,53.3\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"167.7,186.7 196.6,170.0 196.6,136.7 167.7,153.3\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"52.3,186.7 23.4,170.0 23.4,136.7 52.3,153.3\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"167.7,86.7 196.6,70.0 167.7,53.3 138.9,70.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"167.7,153.3 196.6,136.7 196.6,103.3 167.7,120.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"52.3,153.3 23.4,136.7 23.4,103.3 52.3,120.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"138.9,70.0 167.7,53.3 138.9,36.7 110.0,53.3\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"167.7,120.0 196.6,103.3 196.6,70.0 167.7,86.7\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"52.3,120.0 23.4,103.3 23.4,70.0 52.3,86.7\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"110.0,53.3 138.9,36.7 110.0,20.0 81.1,36.7\" fill=\"rgba(158,212,60,.4)\"/></g></svg>Een laag: 3 × 3 = 9 blokkies. Drie lae: 3 × 9 = 27 blokkies.<br>3<sup>3</sup> = 3 × 3 × 3 = 27. Ons sê “3 tot die mag 3” of “die derdemag van 3”.<br>Die derdemagte tot 6<sup>3</sup>: 1; 8; 27; 64; 125; 216</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die derdemagswortel gaan terug</div><p>Die <strong>derdemagswortel</strong> vra: watter getal, drie keer geskryf en vermenigvuldig, gee hierdie getal?<br>∛27 = 3, want 3 × 3 × 3 = 27.<br>Die klein 3 in ∛ is belangrik. Daarsonder beteken die teken vierkantswortel.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vind ∛216 met priemfaktore</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>216 = 2 × 2 × 2 × 3 × 3 × 3</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Maak drie gelyke groepe: (2 × 3) × (2 × 3) × (2 × 3)</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Elke groep is 6, so ∛216 = 6</span></div></div><div class=\"g4-sim\" id=\"g7-s403\"><h4>🎮 Bou 'n kubus</h4><p class=\"how\">Tel die blokkies in een laag. Vind dan die hele kubus.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const n = rnd(2, 6); let m; do m = rnd(1, 6); while (m === n); return { k: n, n, m, w: [n * n * 100, n * n * n * 100, m * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"cube\":{\"__fn\":\"(n, w) => { const u = 100 / n, A = [0.866, -0.5], B = [-0.866, -0.5], O = [110, 220]; const P = (a, b, c) => (O[0] + (a * A[0] + b * B[0]) * u).toFixed(1) + ',' + (O[1] + (a * A[1] + b * B[1] - c) * u).toFixed(1); let g = ''; const f = (p, c) => { g += '<polygon points=\\\"' + p.join(' ') + '\\\" fill=\\\"' + c + '\\\"/>'; }; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { f([P(i, 0, j), P(i + 1, 0, j), P(i + 1, 0, j + 1), P(i, 0, j + 1)], 'rgba(245,158,11,.5)'); f([P(0, i, j), P(0, i + 1, j), P(0, i + 1, j + 1), P(0, i, j + 1)], 'rgba(245,158,11,.25)'); f([P(i, j, n), P(i + 1, j, n), P(i + 1, j + 1, n), P(i, j + 1, n)], 'rgba(158,212,60,.4)'); } return '<svg viewBox=\\\"15 12 190 216\\\" style=\\\"width:' + (w || 180) + 'px;max-width:100%;display:block;margin:8px 0\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\"><g stroke=\\\"currentColor\\\" stroke-width=\\\"1.8\\\" stroke-linejoin=\\\"round\\\">' + g + '</g></svg>'; }\"},\"show\":{\"__fn\":\"(d, L) => L.cube(d.n) + L.inp(0, L.f(0)) + L.inp(1, d.n + '<sup>3</sup> =') + L.inp(2, '∛' + d.m * d.m * d.m + ' =')\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(i + 1, d.n, d.n * d.n, d.m * d.m * d.m)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(4, d.n, d.n * d.n * d.n)\"},\"ask\":\"Kyk na die groen bokant: dit is een laag.\",\"t\":[\"Blokkies in een laag\",\"Een laag het {0} rye van {0} blokkies.\",\"Daar is {0} lae van {1} blokkies. Vermenigvuldig.\",\"Watter getal maal homself en weer maal homself gee {2}?\",\"Reg! {0} × {0} × {0} = {1}, so ∛{1} = {0}.\"]}), document.getElementById('g7-s403')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>4<sup>3</sup> is nie 4 × 3 = 12 nie. Dit is 4 × 4 × 4 = 64. Dink aan blokkies, nie aan 'n maaltafel nie.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Bereken: 2<sup>3</sup>",
     "answer": "8",
     "topic": "Derdemagte en derdemagswortels"
    },
    {
     "type": "mc",
     "text": "Bereken: ∛64",
     "options": [
      "4",
      "8",
      "16",
      "32"
     ],
     "answer": 0,
     "topic": "Derdemagte en derdemagswortels"
    },
    {
     "type": "input",
     "text": "Hoeveel klein blokkies is in hierdie kubus?<svg viewBox=\"15 12 190 216\" style=\"width:150px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\"><polygon points=\"110.0,220.0 127.3,210.0 127.3,190.0 110.0,200.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"110.0,220.0 92.7,210.0 92.7,190.0 110.0,200.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"110.0,120.0 127.3,110.0 110.0,100.0 92.7,110.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"110.0,200.0 127.3,190.0 127.3,170.0 110.0,180.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"110.0,200.0 92.7,190.0 92.7,170.0 110.0,180.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"92.7,110.0 110.0,100.0 92.7,90.0 75.4,100.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"110.0,180.0 127.3,170.0 127.3,150.0 110.0,160.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"110.0,180.0 92.7,170.0 92.7,150.0 110.0,160.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"75.4,100.0 92.7,90.0 75.4,80.0 58.0,90.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"110.0,160.0 127.3,150.0 127.3,130.0 110.0,140.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"110.0,160.0 92.7,150.0 92.7,130.0 110.0,140.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"58.0,90.0 75.4,80.0 58.0,70.0 40.7,80.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"110.0,140.0 127.3,130.0 127.3,110.0 110.0,120.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"110.0,140.0 92.7,130.0 92.7,110.0 110.0,120.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"40.7,80.0 58.0,70.0 40.7,60.0 23.4,70.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"127.3,210.0 144.6,200.0 144.6,180.0 127.3,190.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"92.7,210.0 75.4,200.0 75.4,180.0 92.7,190.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"127.3,110.0 144.6,100.0 127.3,90.0 110.0,100.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"127.3,190.0 144.6,180.0 144.6,160.0 127.3,170.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"92.7,190.0 75.4,180.0 75.4,160.0 92.7,170.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"110.0,100.0 127.3,90.0 110.0,80.0 92.7,90.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"127.3,170.0 144.6,160.0 144.6,140.0 127.3,150.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"92.7,170.0 75.4,160.0 75.4,140.0 92.7,150.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"92.7,90.0 110.0,80.0 92.7,70.0 75.4,80.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"127.3,150.0 144.6,140.0 144.6,120.0 127.3,130.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"92.7,150.0 75.4,140.0 75.4,120.0 92.7,130.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"75.4,80.0 92.7,70.0 75.4,60.0 58.0,70.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"127.3,130.0 144.6,120.0 144.6,100.0 127.3,110.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"92.7,130.0 75.4,120.0 75.4,100.0 92.7,110.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"58.0,70.0 75.4,60.0 58.0,50.0 40.7,60.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"144.6,200.0 162.0,190.0 162.0,170.0 144.6,180.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"75.4,200.0 58.0,190.0 58.0,170.0 75.4,180.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"144.6,100.0 162.0,90.0 144.6,80.0 127.3,90.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"144.6,180.0 162.0,170.0 162.0,150.0 144.6,160.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"75.4,180.0 58.0,170.0 58.0,150.0 75.4,160.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"127.3,90.0 144.6,80.0 127.3,70.0 110.0,80.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"144.6,160.0 162.0,150.0 162.0,130.0 144.6,140.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"75.4,160.0 58.0,150.0 58.0,130.0 75.4,140.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"110.0,80.0 127.3,70.0 110.0,60.0 92.7,70.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"144.6,140.0 162.0,130.0 162.0,110.0 144.6,120.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"75.4,140.0 58.0,130.0 58.0,110.0 75.4,120.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"92.7,70.0 110.0,60.0 92.7,50.0 75.4,60.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"144.6,120.0 162.0,110.0 162.0,90.0 144.6,100.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"75.4,120.0 58.0,110.0 58.0,90.0 75.4,100.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"75.4,60.0 92.7,50.0 75.4,40.0 58.0,50.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"162.0,190.0 179.3,180.0 179.3,160.0 162.0,170.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"58.0,190.0 40.7,180.0 40.7,160.0 58.0,170.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"162.0,90.0 179.3,80.0 162.0,70.0 144.6,80.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"162.0,170.0 179.3,160.0 179.3,140.0 162.0,150.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"58.0,170.0 40.7,160.0 40.7,140.0 58.0,150.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"144.6,80.0 162.0,70.0 144.6,60.0 127.3,70.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"162.0,150.0 179.3,140.0 179.3,120.0 162.0,130.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"58.0,150.0 40.7,140.0 40.7,120.0 58.0,130.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"127.3,70.0 144.6,60.0 127.3,50.0 110.0,60.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"162.0,130.0 179.3,120.0 179.3,100.0 162.0,110.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"58.0,130.0 40.7,120.0 40.7,100.0 58.0,110.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"110.0,60.0 127.3,50.0 110.0,40.0 92.7,50.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"162.0,110.0 179.3,100.0 179.3,80.0 162.0,90.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"58.0,110.0 40.7,100.0 40.7,80.0 58.0,90.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"92.7,50.0 110.0,40.0 92.7,30.0 75.4,40.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"179.3,180.0 196.6,170.0 196.6,150.0 179.3,160.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"40.7,180.0 23.4,170.0 23.4,150.0 40.7,160.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"179.3,80.0 196.6,70.0 179.3,60.0 162.0,70.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"179.3,160.0 196.6,150.0 196.6,130.0 179.3,140.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"40.7,160.0 23.4,150.0 23.4,130.0 40.7,140.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"162.0,70.0 179.3,60.0 162.0,50.0 144.6,60.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"179.3,140.0 196.6,130.0 196.6,110.0 179.3,120.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"40.7,140.0 23.4,130.0 23.4,110.0 40.7,120.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"144.6,60.0 162.0,50.0 144.6,40.0 127.3,50.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"179.3,120.0 196.6,110.0 196.6,90.0 179.3,100.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"40.7,120.0 23.4,110.0 23.4,90.0 40.7,100.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"127.3,50.0 144.6,40.0 127.3,30.0 110.0,40.0\" fill=\"rgba(158,212,60,.4)\"/><polygon points=\"179.3,100.0 196.6,90.0 196.6,70.0 179.3,80.0\" fill=\"rgba(245,158,11,.5)\"/><polygon points=\"40.7,100.0 23.4,90.0 23.4,70.0 40.7,80.0\" fill=\"rgba(245,158,11,.25)\"/><polygon points=\"110.0,40.0 127.3,30.0 110.0,20.0 92.7,30.0\" fill=\"rgba(158,212,60,.4)\"/></g></svg>",
     "answer": "125",
     "topic": "Derdemagte en derdemagswortels"
    },
    {
     "type": "mc",
     "text": "Watter getal is 'n kwadraatgetal en ook 'n derdemag?",
     "options": [
      "100",
      "27",
      "49",
      "64"
     ],
     "answer": 3,
     "topic": "Derdemagte en derdemagswortels"
    },
    {
     "type": "input",
     "text": "Bereken: 3<sup>3</sup> + ∛125",
     "answer": "32",
     "topic": "Derdemagte en derdemagswortels"
    },
    {
     "type": "input",
     "text": "Wat is die verskil tussen 5<sup>3</sup> en 5<sup>2</sup>?",
     "answer": "100",
     "topic": "Derdemagte en derdemagswortels"
    },
    {
     "type": "input",
     "text": "'n Kubusvormige boks is 6 cm lank. Hoeveel kubusse met sye van 1 cm pas daarin?",
     "answer": "216",
     "topic": "Derdemagte en derdemagswortels"
    },
    {
     "type": "input",
     "text": "Jy het 100 klein blokkies. Jy bou die grootste soliede kubus wat jy kan. Hoeveel blokkies bly oor?",
     "answer": "36",
     "topic": "Derdemagte en derdemagswortels"
    }
   ]
  },
  {
   "id": 404,
   "chapter": 4,
   "name": "Volgorde van bewerkings",
   "fullName": "Volgorde van bewerkings met eksponente en wortels",
   "lesson": {
    "heading": "Volgorde van bewerkings met eksponente en wortels",
    "sub": "Hoofstuk 4 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/traffic-light.webp\" srcset=\"/assets/stickers/traffic-light@2x.webp 2x\" alt=\"\"><p>Twee leerders bereken 2 + 3 × 4<sup>2</sup>. Een kry 80 en die ander kry 50. Net een is reg. Soos verkeersligte sê die <strong>volgorde van bewerkings</strong> vir almal wie eerste gaan.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die volgorde</div><p>1. <strong>Hakies</strong> eerste.<br>2. <strong>Magte en wortels</strong>.<br>3. <strong>× en ÷</strong> van links na regs.<br>4. <strong>+ en −</strong> van links na regs.<br>2 + 3 × 4<sup>2</sup> = 2 + 3 × 16 = 2 + 48 = 50</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Twee strikke</div><p>(7 − 4)<sup>3</sup> = 3<sup>3</sup> = 27. Bereken eers die hakie. Moet <strong>nie</strong> 7<sup>3</sup> − 4<sup>3</sup> bereken nie.<br>√(16 + 9) = √25 = 5. Die wortelteken werk soos 'n hakie. Moet <strong>nie</strong> √16 + √9 bereken nie, want dit is 4 + 3 = 7.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Stap vir stap</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Bereken: 5<sup>2</sup> − (9 − 6) × √49</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Hakies: 9 − 6 = 3</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Magte en wortels: 5<sup>2</sup> = 25 en √49 = 7</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Vermenigvuldig: 3 × 7 = 21</span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>Trek af: 25 − 21 = 4</span></div></div><div class=\"g4-sim\" id=\"g7-s404\"><h4>🎮 Een stap op 'n slag</h4><p class=\"how\">Vul elke stap in die regte volgorde in.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => {\\n  const k = rnd(0, 3), p = (b, e) => b + '<sup>' + e + '</sup>';\\n  if (k === 0) { const b = rnd(2, 6), i = rnd(2, 5), e = rnd(2, 3); return { k, h: '(' + (b + i) + ' − ' + b + ')<sup>' + e + '</sup>', s: [(b + i) + ' − ' + b, p(i, e)], w: [i * 100, i ** e * 100] }; }\\n  if (k === 1) { const t = [[9, 16], [36, 64], [25, 144], [81, 144]][rnd(0, 3)], s = t[0] + t[1]; return { k, h: '√(' + t[0] + ' + ' + t[1] + ')', s: [t[0] + ' + ' + t[1], '√' + s], w: [s * 100, Math.sqrt(s) * 100] }; }\\n  if (k === 2) { const a = rnd(5, 40), b = rnd(2, 6), c = rnd(2, 5), s = b * b; return { k, h: a + ' + ' + c + ' × ' + p(b, 2), s: [p(b, 2), c + ' × ' + s, a + ' + ' + c * s], w: [s * 100, c * s * 100, (a + c * s) * 100] }; }\\n  const r = rnd(4, 10), b = rnd(2, 4), c = rnd(2, 5), o = b ** 3 + r * c; return { k, h: '√' + r * r + ' × ' + c + ' + ' + p(b, 3), s: ['√' + r * r, p(b, 3), r * c + ' + ' + b ** 3], w: [r * 100, b ** 3 * 100, o * 100] };\\n}\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\">' + d.h + '</div>' + d.s.map((s, i) => L.inp(i, L.f(i === d.s.length - 1 ? 1 : 0) + ' ' + (i ? (d.k < 2 ? '' : '') : s + ' ='))).join('')\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(2 + Math.min(d.k, 2)) : i === 1 && d.k === 3 ? L.f(6, d.s[1]) : i === d.s.length - 1 ? L.f(5, d.s[i]) : L.f(7, d.s[i])\"},\"ok\":{\"__fn\":\"(d, L) => L.f(8, d.h, d.w[d.w.length - 1] / 100)\"},\"ask\":\"Wat moet eerste gedoen word?\",\"t\":[\"Stap:\",\"Antwoord:\",\"Bereken eers die hakie.\",\"Die wortelteken werk soos 'n hakie: tel eers op.\",\"Magte en wortels kom voor × en +.\",\"Laaste stap: bereken {0}.\",\"Nou die ander mag: {0}.\",\"Volgende: {0}. Vermenigvuldig voordat jy optel.\",\"Reg! {0} = {1}\"]}), document.getElementById('g7-s404')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Skryf een stap op elke reël en skryf alles oor wat jy nog nie gebruik het nie. Die meeste foute gebeur as twee stappe gelyk gedoen word.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Watter stap kom eerste in 20 − 2 × 3<sup>2</sup>?",
     "options": [
      "3 × 2",
      "20 − 2",
      "3<sup>2</sup>",
      "2 × 3"
     ],
     "answer": 2,
     "topic": "Volgorde van bewerkings"
    },
    {
     "type": "input",
     "text": "Bereken: (8 − 3)<sup>2</sup>",
     "answer": "25",
     "topic": "Volgorde van bewerkings"
    },
    {
     "type": "mc",
     "text": "Bereken: √(36 + 64)",
     "options": [
      "50",
      "100",
      "10",
      "14"
     ],
     "answer": 2,
     "topic": "Volgorde van bewerkings"
    },
    {
     "type": "input",
     "text": "Bereken: 20 − 2 × 3<sup>2</sup>",
     "answer": "2",
     "topic": "Volgorde van bewerkings"
    },
    {
     "type": "input",
     "text": "Bereken: √81 × 2<sup>3</sup> − 12",
     "answer": "60",
     "topic": "Volgorde van bewerkings"
    },
    {
     "type": "mc",
     "text": "Watter een is waar?",
     "options": [
      "2<sup>3</sup> = 3<sup>2</sup>",
      "√(9 × 4) = √9 × √4",
      "√(9 + 16) = √9 + √16",
      "(5 + 2)<sup>2</sup> = 5<sup>2</sup> + 2<sup>2</sup>"
     ],
     "answer": 1,
     "topic": "Volgorde van bewerkings"
    },
    {
     "type": "input",
     "text": "Bereken: (4<sup>2</sup> + ∛8) ÷ √9",
     "answer": "6",
     "topic": "Volgorde van bewerkings"
    },
    {
     "type": "input",
     "text": "Vind die ontbrekende getal: □ + 2 × 5<sup>2</sup> = 4<sup>3</sup>",
     "answer": "14",
     "topic": "Volgorde van bewerkings"
    }
   ]
  },
  {
   "id": 405,
   "chapter": 4,
   "name": "Probleme met eksponente",
   "fullName": "Los probleme met magte en wortels op",
   "lesson": {
    "heading": "Los probleme met magte en wortels op",
    "sub": "Hoofstuk 4 · Onderwerp 5",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/mouse.webp\" srcset=\"/assets/stickers/mouse@2x.webp 2x\" alt=\"\"><p>Jy stuur 'n boodskap aan 3 vriende. Elkeen van hulle stuur dit aan 3 nuwe mense, en so aan. Na net 5 rondtes kry 243 mense dit in daardie rondte. Magte groei <strong>baie</strong> vinnig.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 'n Ketting van drie</div><p><svg viewBox=\"0 0 400 124\" style=\"width:100%;max-width:420px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"200\" y1=\"18\" x2=\"86.7\" y2=\"64\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"86.7\" y1=\"64\" x2=\"48.9\" y2=\"112\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"48.9\" cy=\"112\" r=\"6\" fill=\"#9ed43c\"/><line x1=\"86.7\" y1=\"64\" x2=\"86.7\" y2=\"112\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"86.7\" cy=\"112\" r=\"6\" fill=\"#9ed43c\"/><line x1=\"86.7\" y1=\"64\" x2=\"124.4\" y2=\"112\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"124.4\" cy=\"112\" r=\"6\" fill=\"#9ed43c\"/><circle cx=\"86.7\" cy=\"64\" r=\"9\" fill=\"#38bdf8\"/><line x1=\"200\" y1=\"18\" x2=\"200.0\" y2=\"64\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"200.0\" y1=\"64\" x2=\"162.2\" y2=\"112\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"162.2\" cy=\"112\" r=\"6\" fill=\"#9ed43c\"/><line x1=\"200.0\" y1=\"64\" x2=\"200.0\" y2=\"112\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"200.0\" cy=\"112\" r=\"6\" fill=\"#9ed43c\"/><line x1=\"200.0\" y1=\"64\" x2=\"237.8\" y2=\"112\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"237.8\" cy=\"112\" r=\"6\" fill=\"#9ed43c\"/><circle cx=\"200.0\" cy=\"64\" r=\"9\" fill=\"#38bdf8\"/><line x1=\"200\" y1=\"18\" x2=\"313.3\" y2=\"64\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"313.3\" y1=\"64\" x2=\"275.6\" y2=\"112\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"275.6\" cy=\"112\" r=\"6\" fill=\"#9ed43c\"/><line x1=\"313.3\" y1=\"64\" x2=\"313.3\" y2=\"112\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"313.3\" cy=\"112\" r=\"6\" fill=\"#9ed43c\"/><line x1=\"313.3\" y1=\"64\" x2=\"351.1\" y2=\"112\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"351.1\" cy=\"112\" r=\"6\" fill=\"#9ed43c\"/><circle cx=\"313.3\" cy=\"64\" r=\"9\" fill=\"#38bdf8\"/><circle cx=\"200\" cy=\"18\" r=\"11\" fill=\"#f59e0b\"/></svg>Rondte 1: 3 mense = 3<sup>1</sup><br>Rondte 2: 3 × 3 = 9 mense = 3<sup>2</sup><br>Rondte 3: 3 × 9 = 27 mense = 3<sup>3</sup><br>Rondte 5: 3<sup>5</sup> = 243 mense</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Watter gereedskap het ek nodig?</div><p>Iets <strong>verdubbel of verdriedubbel</strong> telkens → 'n mag.<br>Die oppervlakte van 'n vierkant → kwadreer. Die sy van 'n vierkant met 'n bekende oppervlakte → vierkantswortel.<br>Die getal blokkies in 'n kubus → derdemag. Die sy van 'n kubus → derdemagswortel.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Sakgeld wat verdubbel</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Week 1: R2. Elke week verdubbel die bedrag. Hoeveel is dit in week 6?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Week 2 is 2<sup>2</sup> en week 3 is 2<sup>3</sup>, so week 6 is 2<sup>6</sup>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>2 × 2 × 2 × 2 × 2 × 2 = 64, so dit is R64.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Tel die keuses</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n Vlag het 3 strepe. Elke streep kan rooi, blou, groen of wit wees, en 'n kleur mag weer gebruik word. Hoeveel verskillende vlae kan jy maak?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Die eerste streep het 4 keuses. By elkeen van hulle het die tweede streep weer 4 keuses: 4 × 4 = 16</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Met die derde streep: 4 × 4 × 4 = 64 vlae</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Dieselfde getal keuses oor en oor gee 'n mag: 4<sup>3</sup></span></div></div><div class=\"g4-sim\" id=\"g7-s405\"><h4>🎮 Boodskapketting</h4><p class=\"how\">Elke persoon stuur die boodskap aan ewe veel nuwe mense.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const n = rnd(2, 6), r = n < 4 ? rnd(4, 5) : 3; let tot = 0; for (let i = 1; i <= r; i++) tot += n ** i; return { k: n + '-' + r, n, r, tot, w: [n * n * 100, n ** r * 100, tot * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"chain\":{\"__fn\":\"(n, w) => { let g = '', x = i => 200 + (i - (n - 1) / 2) * (340 / n); for (let i = 0; i < n; i++) { g += '<line x1=\\\"200\\\" y1=\\\"18\\\" x2=\\\"' + x(i).toFixed(1) + '\\\" y2=\\\"64\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\"/>'; for (let j = 0; j < n; j++) { const y = x(i) + (j - (n - 1) / 2) * (340 / n / n); g += '<line x1=\\\"' + x(i).toFixed(1) + '\\\" y1=\\\"64\\\" x2=\\\"' + y.toFixed(1) + '\\\" y2=\\\"112\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1.5\\\"/><circle cx=\\\"' + y.toFixed(1) + '\\\" cy=\\\"112\\\" r=\\\"' + (n > 4 ? 4 : 6) + '\\\" fill=\\\"#9ed43c\\\"/>'; } g += '<circle cx=\\\"' + x(i).toFixed(1) + '\\\" cy=\\\"64\\\" r=\\\"9\\\" fill=\\\"#38bdf8\\\"/>'; } return '<svg viewBox=\\\"0 0 400 124\\\" style=\\\"width:100%;max-width:' + (w || 420) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '<circle cx=\\\"200\\\" cy=\\\"18\\\" r=\\\"11\\\" fill=\\\"#f59e0b\\\"/></svg>'; }\"},\"show\":{\"__fn\":\"(d, L) => L.chain(d.n) + '<p>' + L.f(0, d.n) + '</p>' + L.inp(0, L.f(1, 2)) + L.inp(1, L.f(1, d.r)) + L.inp(2, L.f(2, d.r))\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(3 + i, d.n, d.r, Array.from({ length: d.r }, (_, k) => d.n + '<sup>' + (k + 1) + '</sup>').join(' + '))\"},\"ok\":{\"__fn\":\"(d, L) => L.f(6, d.n, d.r, d.w[1] / 100, d.tot)\"},\"ask\":\"Die prentjie wys rondtes 1 en 2.\",\"t\":[\"Jy stuur dit aan {0} mense. Elkeen van hulle stuur dit aan {0} nuwe mense.\",\"Nuwe mense in rondte {0}\",\"Al die mense na {0} rondtes (sonder jou)\",\"Tel die groen kolle, of bereken {0} × {0}.\",\"Vermenigvuldig in elke rondte met {0}: bereken {0}<sup>{1}</sup>.\",\"Tel al die rondtes op: {2}.\",\"Reg! {0}<sup>{1}</sup> = {2}, en {3} mense altesaam.\"]}), document.getElementById('g7-s405')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Maak 'n klein tabel met die eerste paar rondtes. As jy die patroon sien, is dit maklik om die mag neer te skryf.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "'n Straat het 4 huise. Elke huis het 4 katte. Elke kat het 4 katjies. Hoeveel katjies is daar?",
     "answer": "64",
     "topic": "Probleme met eksponente"
    },
    {
     "type": "mc",
     "text": "Bakterieë verdubbel elke uur. Jy begin met 1. Hoeveel is daar na 5 uur?",
     "options": [
      "32",
      "64",
      "10",
      "25"
     ],
     "answer": 0,
     "topic": "Probleme met eksponente"
    },
    {
     "type": "input",
     "text": "144 leerders staan in 'n vierkant: ewe veel rye as leerders in 'n ry. Hoeveel leerders is in 'n ry?",
     "answer": "12",
     "topic": "Probleme met eksponente"
    },
    {
     "type": "input",
     "text": "'n Kubus is van 125 suikerklontjies gebou. Hoeveel suikerklontjies hoog is dit?",
     "answer": "5",
     "topic": "Probleme met eksponente"
    },
    {
     "type": "mc",
     "text": "'n Slot het 3 ringe. Elke ring het die syfers 0 tot 9. Hoeveel verskillende kodes is daar?",
     "options": [
      "999",
      "100",
      "30",
      "1 000"
     ],
     "answer": 3,
     "topic": "Probleme met eksponente"
    },
    {
     "type": "input",
     "text": "'n Vierkantige kombuis het sye van 6 m. Teëls kos R150 per vierkante meter. Wat kos die teëls?",
     "answer": "R5 400",
     "altAnswers": [
      "5400",
      "5 400"
     ],
     "topic": "Probleme met eksponente"
    },
    {
     "type": "input",
     "text": "'n Papier het 1 laag. Jy vou dit telkens in die helfte. Hoeveel voue gee 128 lae?",
     "answer": "7",
     "topic": "Probleme met eksponente"
    },
    {
     "type": "input",
     "text": "'n Vierkantige foto het 'n oppervlakte van 64 cm². Dit kry 'n raam wat aan elke kant 2 cm breed is. Wat is die oppervlakte van die foto en raam saam in cm²?",
     "answer": "144",
     "altAnswers": [
      "144 cm²"
     ],
     "topic": "Probleme met eksponente"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 4,
  "chapterName": "Eksponente",
  "topics": [
   {
    "name": "Eksponensiële vorm",
    "questions": [
     {
      "num": "1",
      "text": "Skryf in eksponensiële vorm.",
      "parts": [
       {
        "label": "a)",
        "text": "8 × 8 × 8",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "2 × 2 × 2 × 7 × 7",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "200 as 'n produk van priemfaktore",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Bereken.",
      "parts": [
       {
        "label": "a)",
        "text": "3<sup>3</sup>",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "4<sup>4</sup>",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "1<sup>5</sup>",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "45<sup>1</sup>",
        "marks": 1
       }
      ]
     },
     {
      "num": "3",
      "text": "Skryf van klein na groot: 2<sup>6</sup>; 6<sup>2</sup>; 3<sup>4</sup>; 4<sup>3</sup>. Wat merk jy op?",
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
    "name": "Kwadrate en vierkantswortels",
    "questions": [
     {
      "num": "4",
      "text": "Bereken.",
      "parts": [
       {
        "label": "a)",
        "text": "11<sup>2</sup>",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "√36",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "√144 + 5<sup>2</sup>",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "√1",
        "marks": 1
       }
      ]
     },
     {
      "num": "5",
      "text": "'n Vierkantige tuin het 'n oppervlakte van 81 m².",
      "parts": [
       {
        "label": "a)",
        "text": "Hoe lank is een sy?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Heining kos R95 per meter. Wat kos dit om die hele tuin te omhein?",
        "marks": 3
       }
      ]
     },
     {
      "num": "6",
      "text": "Gebruik priemfaktore om √196 te vind.",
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
    "name": "Derdemagte en derdemagswortels",
    "questions": [
     {
      "num": "7",
      "text": "Bereken.",
      "parts": [
       {
        "label": "a)",
        "text": "6<sup>3</sup>",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "∛8",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "4<sup>3</sup> − 4<sup>2</sup>",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "∛1 + 1<sup>3</sup>",
        "marks": 1
       }
      ]
     },
     {
      "num": "8",
      "text": "'n Soliede kubus van 4 × 4 × 4 klein blokkies word aan die buitekant rooi geverf. Dan word dit uitmekaar gehaal.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel klein blokkies is daar?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Hoeveel van hulle het glad nie verf nie?",
        "marks": 2
       }
      ]
     },
     {
      "num": "9",
      "text": "Vind ∛1 000 en wys hoe jy weet.",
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
    "name": "Volgorde van bewerkings",
    "questions": [
     {
      "num": "10",
      "text": "Bereken. Wys elke stap.",
      "parts": [
       {
        "label": "a)",
        "text": "6<sup>2</sup> + 4 × √25",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "(10 − 6)<sup>3</sup> ÷ √64",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "100 − (3 + 2<sup>2</sup>)<sup>2</sup>",
        "marks": 3
       },
       {
        "label": "d)",
        "text": "√(5<sup>2</sup> − 3<sup>2</sup>)",
        "marks": 2
       }
      ]
     },
     {
      "num": "11",
      "text": "Lindi skryf: (2 + 3)<sup>2</sup> = 2<sup>2</sup> + 3<sup>2</sup> = 13. Verduidelik die fout en gee die regte antwoord.",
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
    "name": "Probleme met eksponente",
    "questions": [
     {
      "num": "12",
      "text": "'n Virus versprei: een siek persoon steek 5 mense per week aan, en elke nuwe persoon steek in die volgende week 5 ander aan.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel nuwe mense word in week 3 aangesteek?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "In watter week word 625 nuwe mense aangesteek?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Hoeveel mense is altesaam in die eerste 3 weke aangesteek (sonder die eerste persoon)?",
        "marks": 2
       }
      ]
     },
     {
      "num": "13",
      "text": "Sou jy eerder R100 per week vir 10 weke kry, of R2 in week 1 wat elke week vir 10 weke verdubbel? Kyk net na week 10. Watter aanbod betaal in daardie week meer, en hoeveel meer?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 4,
  "chapterName": "Hoofstuk 4 — Eksponente",
  "topics": [
   {
    "name": "Eksponensiële vorm",
    "answers": [
     {
      "num": "Q1a",
      "ans": "8<sup>3</sup>",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "2<sup>3</sup> × 7<sup>2</sup>",
      "note": ""
     },
     {
      "num": "Q1c",
      "ans": "2<sup>3</sup> × 5<sup>2</sup>",
      "note": "8 × 25 = 200"
     },
     {
      "num": "Q2a",
      "ans": "27",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "256",
      "note": "16 × 16 = 256"
     },
     {
      "num": "Q2c",
      "ans": "1",
      "note": ""
     },
     {
      "num": "Q2d",
      "ans": "45",
      "note": ""
     },
     {
      "num": "Q3",
      "ans": "6<sup>2</sup>; 2<sup>6</sup> en 4<sup>3</sup> (gelyk); 3<sup>4</sup>",
      "note": "36; 64; 64; 81"
     }
    ]
   },
   {
    "name": "Kwadrate en vierkantswortels",
    "answers": [
     {
      "num": "Q4a",
      "ans": "121",
      "note": ""
     },
     {
      "num": "Q4b",
      "ans": "6",
      "note": ""
     },
     {
      "num": "Q4c",
      "ans": "37",
      "note": "12 + 25 = 37"
     },
     {
      "num": "Q4d",
      "ans": "1",
      "note": ""
     },
     {
      "num": "Q5a",
      "ans": "9 m",
      "note": "√81 = 9"
     },
     {
      "num": "Q5b",
      "ans": "R3 420",
      "note": "4 × 9 = 36; 36 × 95 = 3 420"
     },
     {
      "num": "Q6",
      "ans": "14",
      "note": "196 = 2 × 2 × 7 × 7; 2 × 7 = 14"
     }
    ]
   },
   {
    "name": "Derdemagte en derdemagswortels",
    "answers": [
     {
      "num": "Q7a",
      "ans": "216",
      "note": ""
     },
     {
      "num": "Q7b",
      "ans": "2",
      "note": ""
     },
     {
      "num": "Q7c",
      "ans": "48",
      "note": "64 − 16 = 48"
     },
     {
      "num": "Q7d",
      "ans": "2",
      "note": "1 + 1 = 2"
     },
     {
      "num": "Q8a",
      "ans": "64",
      "note": ""
     },
     {
      "num": "Q8b",
      "ans": "8",
      "note": "Die binnekant is 'n kubus van 2 × 2 × 2 = 8."
     },
     {
      "num": "Q9",
      "ans": "10",
      "note": "10 × 10 × 10 = 1 000"
     }
    ]
   },
   {
    "name": "Volgorde van bewerkings",
    "answers": [
     {
      "num": "Q10a",
      "ans": "56",
      "note": "36 + 20 = 56"
     },
     {
      "num": "Q10b",
      "ans": "8",
      "note": "64 ÷ 8 = 8"
     },
     {
      "num": "Q10c",
      "ans": "51",
      "note": "3 + 4 = 7; 100 − 49 = 51"
     },
     {
      "num": "Q10d",
      "ans": "4",
      "note": "25 − 9 = 16; √16 = 4"
     },
     {
      "num": "Q11",
      "ans": "25",
      "note": "Die hakie kom eerste: 2 + 3 = 5 en 5<sup>2</sup> = 25."
     }
    ]
   },
   {
    "name": "Probleme met eksponente",
    "answers": [
     {
      "num": "Q12a",
      "ans": "125",
      "note": "5 × 5 × 5 = 125"
     },
     {
      "num": "Q12b",
      "ans": "4",
      "note": "5<sup>4</sup> = 625"
     },
     {
      "num": "Q12c",
      "ans": "155",
      "note": "5 + 25 + 125 = 155"
     },
     {
      "num": "Q13",
      "ans": "Die een wat verdubbel: R924 meer",
      "note": "Week 10: 2<sup>10</sup> = 1 024; 1 024 − 100 = 924"
     }
    ]
   }
  ]
 }
});
