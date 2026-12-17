// Math Magician — Grade 7, Chapter 1 (Heelgetalle) — Afrikaans
// Generated from one bilingual source (scripts/math-gr7/gen_ch1.js); edit both languages there.
MathMagician.registerChapter(1, {
 "topics": [
  {
   "id": 101,
   "chapter": 1,
   "name": "Orden en vergelyk",
   "fullName": "Orden en vergelyk getalle tot 9 syfers",
   "lesson": {
    "heading": "Orden en vergelyk getalle tot 9 syfers",
    "sub": "Hoofstuk 1 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/earth.webp\" srcset=\"/assets/stickers/earth@2x.webp 2x\" alt=\"\"><p>Een stad het 471&nbsp;350 mense en 'n ander het 471&nbsp;305. Watter een is groter? Om groot getalle te vergelyk, tel jy nie. Jy lees hulle van links af.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Hoe om te vergelyk</div><p>1. Meer syfers beteken 'n groter heelgetal: 12 345 678 &gt; 9 876 543.<br>2. Ewe veel syfers? Begin links. Die <strong>eerste syfer wat verskil</strong>, besluit.<br>In 247 889 en 247 898 is die honderde dieselfde, so kyk na die tiene: 8 &lt; 9. So 247 889 &lt; 247 898.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Plekwaarde tot 9 syfers</div><p>In 304 152 678 is daar 304 <strong>miljoene</strong>, 152 <strong>duisende</strong> en 678 <strong>ene</strong>.<br>Lees dit in groepe van drie: driehonderd-en-vier miljoen, eenhonderd twee-en-vyftig duisend, seshonderd agt-en-sewentig.<br>Die 5 staan vir 50 000.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Watter getal is halfpad?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 400 84\" style=\"width:100%;max-width:460px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"30\" y1=\"40\" x2=\"370\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"45\" y1=\"26\" x2=\"45\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"76\" y1=\"33\" x2=\"76\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"107\" y1=\"33\" x2=\"107\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"138\" y1=\"33\" x2=\"138\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"169\" y1=\"33\" x2=\"169\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"200\" y1=\"26\" x2=\"200\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"231\" y1=\"33\" x2=\"231\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"262\" y1=\"33\" x2=\"262\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"293\" y1=\"33\" x2=\"293\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"324\" y1=\"33\" x2=\"324\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"355\" y1=\"26\" x2=\"355\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"3\"/><text x=\"52\" y=\"76\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">471 340</text><text x=\"348\" y=\"76\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">471 350</text><text x=\"200\" y=\"76\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">471 345</text><circle cx=\"200.0\" cy=\"40\" r=\"8\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/></svg></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Vind die getal halfpad tussen 471 340 en 471 350.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Die afstand is 471 350 − 471 340 = 10. Die helfte daarvan is 5.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>471 340 + 5 = 471 345</span></div></div><div class=\"g4-sim\" id=\"g7-s101\"><h4>🎮 Kleinste eerste</h4><p class=\"how\">Tik die getalle van die kleinste na die grootste.</p><div class=\"g4-row\" data-k=\"pool\"></div><div data-k=\"done\" style=\"font-size:18px;line-height:1.7;min-height:30px\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, shuffle, fmt } = window.G4; const pool = q(root, 'pool'), done = q(root, 'done'), out = q(root, 'out'); let a = [], s = [], pos = 0;\n  const PL = [1e8, 1e7, 1e6, 1e5, 1e4, 1e3, 100, 10, 1], dg = (n, p) => Math.floor(n / p) % 10;\n  function fresh() {\n    const base = rnd(1, 9) * 1e8 + rnd(0, 999) * 1e5 + rnd(10000, 99999), set = new Set([base]);\n    while (set.size < 4) { const p = PL[rnd(3, 8)]; set.add(base + (rnd(0, 9) - dg(base, p)) * p); } set.add(Math.floor(base / 10));\n    a = shuffle([...set]); s = a.slice().sort((x, y) => x - y); pos = 0; done.innerHTML = '';\n    pool.innerHTML = a.map((v, i) => '<button class=\"g4-btn\" data-i=\"' + i + '\" style=\"font-variant-numeric:tabular-nums\">' + fmt(v) + '</button>').join(''); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'new') return fresh(); if (t.dataset.i === undefined || t.disabled) return;\n    const v = a[+t.dataset.i], r = s[pos];\n    if (v !== r) { const lv = String(v).length, lr = String(r).length; let i = 0; while (dg(v, PL[i]) === dg(r, PL[i])) i++; out.className = 'g4-out bad'; out.innerHTML = lv !== lr ? L.len(fmt(r), lr, lv) : L.bad(fmt(v), fmt(r), L.pl[i], dg(r, PL[i]), dg(v, PL[i])); return; }\n    t.disabled = true; pos++; done.innerHTML += (pos > 1 ? ' &lt; ' : '') + '<span style=\"white-space:nowrap\">' + fmt(v) + '</span>';\n    out.className = 'g4-out' + (pos === 5 ? ' good' : ''); out.innerHTML = pos === 5 ? L.good : L.next;\n  });\n  fresh();\n})(__rev({\"pl\":[\"honderdmiljoene\",\"tienmiljoene\",\"miljoene\",\"honderdduisende\",\"tienduisende\",\"duisende\",\"honderde\",\"tiene\",\"ene\"],\"ask\":\"Watter getal is die kleinste?\",\"next\":\"Reg. Watter een is volgende?\",\"len\":{\"__fn\":\"(r, a, b) => r + ' het net ' + a + ' syfers en joune het ' + b + '. Minder syfers beteken kleiner.'\"},\"bad\":{\"__fn\":\"(v, r, p, a, b) => 'Nog nie. Vergelyk ' + v + ' met ' + r + '. Die eerste syfers wat verskil, is die ' + p + ': ' + a + ' is minder as ' + b + '.'\"},\"good\":\"Al vyf is in volgorde!\"}), document.getElementById('g7-s101')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Skryf die getalle onder mekaar met die ene in lyn. Dan sien jy maklik watter syfer verskil.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Wat is die waarde van die 7 in 372 918 045?",
     "options": [
      "70 000 000",
      "700 000 000",
      "70",
      "7 000 000"
     ],
     "answer": 0,
     "topic": "Orden en vergelyk"
    },
    {
     "type": "mc",
     "text": "Watter teken is reg? 784 109 □ 785 190",
     "options": [
      "&lt;",
      "&gt;",
      "="
     ],
     "answer": 0,
     "topic": "Orden en vergelyk"
    },
    {
     "type": "input",
     "text": "Skryf in syfers: vyfmiljoen, sestigduisend en agt.",
     "answer": "5 060 008",
     "topic": "Orden en vergelyk"
    },
    {
     "type": "input",
     "text": "Watter getal is halfpad tussen 63 200 en 63 300?<svg viewBox=\"0 0 400 84\" style=\"width:100%;max-width:460px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"30\" y1=\"40\" x2=\"370\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"45\" y1=\"26\" x2=\"45\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"76\" y1=\"33\" x2=\"76\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"107\" y1=\"33\" x2=\"107\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"138\" y1=\"33\" x2=\"138\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"169\" y1=\"33\" x2=\"169\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"200\" y1=\"26\" x2=\"200\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"231\" y1=\"33\" x2=\"231\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"262\" y1=\"33\" x2=\"262\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"293\" y1=\"33\" x2=\"293\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"324\" y1=\"33\" x2=\"324\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"355\" y1=\"26\" x2=\"355\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"3\"/><text x=\"52\" y=\"76\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">63 200</text><text x=\"348\" y=\"76\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">63 300</text></svg>",
     "answer": "63 250",
     "topic": "Orden en vergelyk"
    },
    {
     "type": "input",
     "text": "Wat is die volgende getal? 998 750; 999 000; 999 250; …",
     "answer": "999 500",
     "topic": "Orden en vergelyk"
    },
    {
     "type": "mc",
     "text": "Watter getal is die grootste?",
     "options": [
      "101 999 999",
      "102 009 999",
      "102 010 000",
      "99 989 998"
     ],
     "answer": 2,
     "topic": "Orden en vergelyk"
    },
    {
     "type": "input",
     "text": "Gebruik elkeen van die syfers 4, 0, 9, 1, 7 en 3 een keer. Wat is die kleinste 6-syfergetal wat jy kan maak?",
     "answer": "103 479",
     "topic": "Orden en vergelyk"
    },
    {
     "type": "input",
     "text": "Hoeveel heelgetalle is daar tussen 999 996 en 1 000 003? (Moenie hierdie twee tel nie.)",
     "answer": "6",
     "topic": "Orden en vergelyk"
    }
   ]
  },
  {
   "id": 102,
   "chapter": 1,
   "name": "Afronding",
   "fullName": "Rond af tot 5, 10, 100 en 1 000",
   "lesson": {
    "heading": "Rond af tot 5, 10, 100 en 1 000",
    "sub": "Hoofstuk 1 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/vuvuzela.webp\" srcset=\"/assets/stickers/vuvuzela@2x.webp 2x\" alt=\"\"><p>Die koerant sê 48&nbsp;000 mense het die wedstryd gekyk. Die hekke het 47&nbsp;862 getel. Die koerant jok nie: dit het tot die naaste duisend <strong>afgerond</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Rond af tot 10, 100 of 1 000</div><p>Vind die twee veelvoude aan weerskante en kies die <strong>naaste</strong> een.<br>Vinnige reël: kyk na die syfer <strong>regs</strong> van die plek waartoe jy afrond. 0, 1, 2, 3 of 4: rond af na onder. 5, 6, 7, 8 of 9: rond op.<br>47 862 tot die naaste 1 000 → 48 000<svg viewBox=\"0 0 400 84\" style=\"width:100%;max-width:460px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"30\" y1=\"40\" x2=\"370\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"45\" y1=\"26\" x2=\"45\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"76\" y1=\"33\" x2=\"76\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"107\" y1=\"33\" x2=\"107\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"138\" y1=\"33\" x2=\"138\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"169\" y1=\"33\" x2=\"169\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"200\" y1=\"26\" x2=\"200\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"231\" y1=\"33\" x2=\"231\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"262\" y1=\"33\" x2=\"262\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"293\" y1=\"33\" x2=\"293\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"324\" y1=\"33\" x2=\"324\" y2=\"47\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"355\" y1=\"26\" x2=\"355\" y2=\"54\" stroke=\"currentColor\" stroke-width=\"3\"/><text x=\"52\" y=\"76\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">47 000</text><text x=\"348\" y=\"76\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">48 000</text><text x=\"200\" y=\"76\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">47 500</text><circle cx=\"312.2\" cy=\"40\" r=\"8\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/></svg></p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Rond af tot 5</div><p>Die antwoord moet op 0 of 5 eindig.<br>1 237 lê tussen 1 235 en 1 240. Dit is 2 van 1 235 en 3 van 1 240 af, so dit rond af tot <strong>1 235</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Skat eers</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Skat 4 892 + 7 137 tot die naaste duisend.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>4 892 → 5 000 en 7 137 → 7 000</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>5 000 + 7 000 = 12 000</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Die presiese antwoord is 4 892 + 7 137 = 12 029, so die skatting is goed.</span></div></div><div class=\"g4-sim\" id=\"g7-s102\"><h4>🎮 Tussen twee veelvoude</h4><p class=\"how\">Vind die veelvoud onder en bo. Rond dan af.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const u = [5, 10, 100, 1000][rnd(0, 3)]; let v; do v = u < 100 ? rnd(101, 9999) : rnd(10001, 999999); while (v % u === 0); const lo = v - v % u, hi = lo + u; return { k: u, u, v, lo, hi, w: [lo * 100, hi * 100, (v - lo < hi - v ? lo : hi) * 100] }; }\"},\"N\":{\"__fn\":\"v => String(v).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ')\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"nl\":{\"__fn\":\"(lo, hi, v, mid, w) => { const X = x => 45 + (x - lo) / (hi - lo) * 310; let g = '<line x1=\\\"30\\\" y1=\\\"40\\\" x2=\\\"370\\\" y2=\\\"40\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"3\\\"/>'; for (let i = 0; i <= 10; i++) g += '<line x1=\\\"' + (45 + i * 31) + '\\\" y1=\\\"' + (i % 5 ? 33 : 26) + '\\\" x2=\\\"' + (45 + i * 31) + '\\\" y2=\\\"' + (i % 5 ? 47 : 54) + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"' + (i % 5 ? 1.5 : 3) + '\\\"/>'; const n = u => String(u).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' '), t = (x, s) => '<text x=\\\"' + x + '\\\" y=\\\"76\\\" font-size=\\\"15\\\" font-weight=\\\"700\\\" text-anchor=\\\"middle\\\" fill=\\\"currentColor\\\">' + s + '</text>'; g += t(52, n(lo)) + t(348, n(hi)) + (mid ? t(200, n((lo + hi) / 2)) : ''); if (v !== null) g += '<circle cx=\\\"' + X(v).toFixed(1) + '\\\" cy=\\\"40\\\" r=\\\"8\\\" fill=\\\"#f59e0b\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\"/>'; return '<svg viewBox=\\\"0 0 400 84\\\" style=\\\"width:100%;max-width:' + (w || 460) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>'; }\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\">' + L.N(d.v) + '</div><p>' + L.f(0, L.N(d.u)) + '</p>' + L.nl(0, 1, (d.v - d.lo) / d.u).replace(/<text[^>]*>[^<]*<\\\\/text>/g, '') + L.inp(0, L.f(1, L.N(d.u)), '', 120) + L.inp(1, L.f(2, L.N(d.u)), '', 120) + L.inp(2, L.f(3), '', 120)\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(4, L.N(d.u)) : i === 1 ? L.f(5, L.N(d.u)) : L.f(6, d.v - d.lo, d.hi - d.v)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(7, L.N(d.v), L.N(d.w[2] / 100))\"},\"ask\":\"Die kol wys waar die getal is.\",\"t\":[\"Rond af tot die naaste {0}.\",\"Die veelvoud van {0} net onder\",\"Die veelvoud van {0} net bo\",\"Afgerond\",\"Tel in stappe van {0}. By watter veelvoud kom jy net voor hierdie getal verby?\",\"Tel {0} by die veelvoud onder.\",\"Die getal is {0} van die een onder en {1} van die een bo af. Kies die naaste (halfpad gaan op).\",\"Reg! {0} rond af tot {1}.\"]}), document.getElementById('g7-s102')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Rond net een keer af. 1 449 tot die naaste 1 000 is 1 000. As jy dit eers 1 450 maak, dan 1 500, dan 2 000, gaan jy verkeerd.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Rond 6 384 af tot die naaste 10.",
     "answer": "6 380",
     "topic": "Afronding"
    },
    {
     "type": "input",
     "text": "Rond 25 650 af tot die naaste 100.",
     "answer": "25 700",
     "topic": "Afronding"
    },
    {
     "type": "mc",
     "text": "Rond 8 273 af tot die naaste 5.",
     "options": [
      "8 273",
      "8 275",
      "8 280",
      "8 270"
     ],
     "answer": 1,
     "topic": "Afronding"
    },
    {
     "type": "input",
     "text": "Rond 399 528 af tot die naaste 1 000.",
     "answer": "400 000",
     "topic": "Afronding"
    },
    {
     "type": "mc",
     "text": "Watter een is die beste skatting van 612 × 38?",
     "options": [
      "2 400",
      "24 000",
      "18 000",
      "240 000"
     ],
     "answer": 1,
     "topic": "Afronding"
    },
    {
     "type": "mc",
     "text": "'n Getal rond af tot 3 500 (naaste 100). Watter getal kan dit wees?",
     "options": [
      "3 451",
      "3 449",
      "3 550",
      "3 561"
     ],
     "answer": 0,
     "topic": "Afronding"
    },
    {
     "type": "input",
     "text": "Wat is die grootste heelgetal wat tot 70 000 afrond (naaste 1 000)?",
     "answer": "70 499",
     "topic": "Afronding"
    },
    {
     "type": "input",
     "text": "'n Saal het 28 rye met 43 stoele elk. Rond albei getalle af tot die naaste 10 en vermenigvuldig. Hoe ver is jou skatting van die presiese getal stoele?",
     "answer": "4",
     "topic": "Afronding"
    }
   ]
  },
  {
   "id": 103,
   "chapter": 1,
   "name": "Eienskappe van getalle",
   "fullName": "Eienskappe wat berekeninge makliker maak",
   "lesson": {
    "heading": "Eienskappe wat berekeninge makliker maak",
    "sub": "Hoofstuk 1 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/ant.webp\" srcset=\"/assets/stickers/ant@2x.webp 2x\" alt=\"\"><p>Wat is 25 × 37 × 4? As jy links begin, is dit harde werk. Verander die volgorde en dit neem twee sekondes: 25 × 4 = 100, so die antwoord is 3&nbsp;700. Die <strong>eienskappe</strong> sê vir jou wanneer dit mag.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die drie groot eienskappe</div><p><strong>Kommutatief:</strong> die volgorde mag verander. a + b = b + a en a × b = b × a<br><strong>Assosiatief:</strong> die groepering mag verander. (a + b) + c = a + (b + c) en (a × b) × c = a × (b × c)<br><strong>Distributief:</strong> vermenigvuldig elke deel. a × (b + c) = a × b + a × c<br>Aftrekking en deling is <strong>nie</strong> kommutatief nie: 8 − 3 is nie dieselfde as 3 − 8 nie.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 0, 1 en omgekeerde bewerkings</div><p>As jy <strong>0</strong> bytel, verander niks: t + 0 = t. As jy met <strong>1</strong> vermenigvuldig, verander niks: t × 1 = t.<br>Optelling en aftrekking maak mekaar ongedaan. So ook vermenigvuldiging en deling.<br>33 + 99 = 132, so 132 − 99 = 33. Gebruik dit om jou antwoorde te <strong>toets</strong>.<br>Jy mag nooit deur 0 deel nie.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Gebruik die distributiewe eienskap</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>16 × 98 = 16 × (100 − 2)</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>16 × 100 = 1 600 en 16 × 2 = 32</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>1 600 − 32 = 1 568</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Gebruik dit agteruit</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>9 × 64 + 9 × 36: albei dele het 'n 9.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>9 × (64 + 36) = 9 × 100</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>9 × 100 = 900</span></div></div><div class=\"g4-sim\" id=\"g7-s103\"><h4>🎮 Vinnige dinker</h4><p class=\"how\">Gebruik 'n eienskap. Geen sakrekenaar en geen lang somme nie!</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const k = rnd(0, 2), a = rnd(6, 39); if (k === 0) { const c = rnd(1, 3); return { k, a, c, w: [a * 1e4, a * c * 100, a * (100 - c) * 100] }; } if (k === 1) { const p = [[25, 4], [5, 20], [50, 2], [125, 8]][rnd(0, 3)]; return { k, a, b: p[0], c: p[1], w: [p[0] * p[1] * 100, a * p[0] * p[1] * 100] }; } const b = rnd(11, 89); return { k, a, b, c: 100 - b, w: [1e4, a * 1e4] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\">' + (d.k === 0 ? d.a + ' × ' + (100 - d.c) : d.k === 1 ? d.b + ' × ' + d.a + ' × ' + d.c : d.a + ' × ' + d.b + ' + ' + d.a + ' × ' + d.c) + '</div><p>' + L.f(d.k) + '</p>' + (d.k === 0 ? L.inp(0, d.a + ' × 100 =') + L.inp(1, d.a + ' × ' + d.c + ' =') : L.inp(0, d.k === 1 ? d.b + ' × ' + d.c + ' =' : d.b + ' + ' + d.c + ' =')) + L.inp(d.w.length - 1, L.f(3))\"},\"err\":{\"__fn\":\"(i, d, L) => i < d.w.length - 1 ? L.f(4) : L.f(5 + d.k, d.a)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(8 + d.k)\"},\"ask\":\"Doen eers die klein stappe.\",\"t\":[\"Dink aan 100 minus 'n bietjie.\",\"Verander die volgorde: watter twee getalle maak 'n ronde getal?\",\"Albei dele het dieselfde faktor. Haal dit uit.\",\"Antwoord\",\"Kyk weer na hierdie klein stap.\",\"Trek die tweede antwoord van die eerste een af.\",\"Vermenigvuldig die ronde getal met {0}.\",\"Vermenigvuldig {0} met 100.\",\"Reg! Dit was die distributiewe eienskap.\",\"Reg! Jy het die kommutatiewe en assosiatiewe eienskappe gebruik.\",\"Reg! Jy het die distributiewe eienskap agteruit gebruik.\"]}), document.getElementById('g7-s103')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Kyk na die hele som voordat jy begin. Soek pare wat 10, 100 of 1 000 maak, soos 25 en 4 of 125 en 8.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Watter eienskap is dit? 51 + (19 + 46) = (51 + 19) + 46",
     "options": [
      "distributief",
      "omgekeerd",
      "kommutatief",
      "assosiatief"
     ],
     "answer": 3,
     "topic": "Eienskappe van getalle"
    },
    {
     "type": "input",
     "text": "Voltooi: 478 + □ = 478",
     "answer": "0",
     "topic": "Eienskappe van getalle"
    },
    {
     "type": "input",
     "text": "Gebruik 20 × 55 = 1 100 om 1 100 ÷ 55 te vind.",
     "answer": "20",
     "topic": "Eienskappe van getalle"
    },
    {
     "type": "input",
     "text": "Bereken op die maklike manier: 4 × 89 × 25",
     "answer": "8 900",
     "topic": "Eienskappe van getalle"
    },
    {
     "type": "mc",
     "text": "Watter een is gelyk aan 7 × 103?",
     "options": [
      "7 + 100 × 3",
      "7 × 100 × 3",
      "7 × 100 + 7 × 3",
      "7 × 100 + 3"
     ],
     "answer": 2,
     "topic": "Eienskappe van getalle"
    },
    {
     "type": "input",
     "text": "Bereken: 38 × 47 + 38 × 53",
     "answer": "3 800",
     "topic": "Eienskappe van getalle"
    },
    {
     "type": "mc",
     "text": "Watter stelling is NIE waar nie?",
     "options": [
      "As jy die volgorde in 20 × 8 verander, kry jy dieselfde antwoord.",
      "20 × (8 − 3) is dieselfde as 20 × 8 − 20 × 3.",
      "20 − (8 − 3) is dieselfde as (20 − 8) − 3.",
      "20 × 1 is dieselfde as 20."
     ],
     "answer": 2,
     "topic": "Eienskappe van getalle"
    },
    {
     "type": "input",
     "text": "'n Winkel verkoop 49 pette teen R35 elk en 49 serpe teen R65 elk. Hoeveel geld is dit altesaam?",
     "answer": "R4 900",
     "altAnswers": [
      "4900",
      "4 900"
     ],
     "topic": "Eienskappe van getalle"
    }
   ]
  },
  {
   "id": 104,
   "chapter": 1,
   "name": "Tel op, trek af, vermenigvuldig",
   "fullName": "Optel, aftrek en vermenigvuldig in kolomme",
   "lesson": {
    "heading": "Optel, aftrek en vermenigvuldig in kolomme",
    "sub": "Hoofstuk 1 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/cement-bag.webp\" srcset=\"/assets/stickers/cement-bag@2x.webp 2x\" alt=\"\"><p>'n Fabriek maak 2&nbsp;346 bakstene per uur en werk 24 uur per dag. Is dit meer of minder as 50&nbsp;000 bakstene per dag? Skat eers, bereken dit dan in kolomme.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Kolomme</div><p><span class='g4-col' style='display:block;font-size:20px;max-width:330px;box-sizing:border-box;margin:8px 0'>  342 806\n+  59 377\n─────────\n  402 183</span>Skryf ene onder ene en tiene onder tiene.<br>Toets met die omgekeerde: 402 183 − 59 377 = 342 806</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Vermenigvuldig met 'n 2-syfergetal</div><p><span class='g4-col' style='display:block;font-size:20px;max-width:330px;box-sizing:border-box;margin:8px 0'>   2 346\n×     24\n────────\n   9 384   × 4\n  46 920   × 20\n────────\n  56 304</span>Breek die tweede getal op: 24 = 20 + 4. Vermenigvuldig met elke deel en tel op.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Trek af oor nulle heen</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>500 000 − 168 427</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Neem 1 van albei getalle weg: 499 999 − 168 426. Nou hoef jy nooit te leen nie.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>499 999 − 168 426 = 331 573</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Toets: 331 573 + 168 427 = 500 000</span></div></div><div class=\"g4-sim\" id=\"g7-s104\"><h4>🎮 Twee rye</h4><p class=\"how\">Vermenigvuldig met die ene, dan met die tiene. Tel dan op. Jy mag papier gebruik.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const a = rnd(1012, 6987), t = rnd(1, 6), u = rnd(2, 9); return { k: u, a, t, u, b: t * 10 + u, w: [a * u * 100, a * t * 1000, a * (t * 10 + u) * 100] }; }\"},\"N\":{\"__fn\":\"v => String(v).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ')\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\">' + L.N(d.a) + ' × ' + d.b + '</div>' + L.inp(0, L.N(d.a) + ' × ' + d.u + ' =', '', 120) + L.inp(1, L.N(d.a) + ' × ' + d.t * 10 + ' =', '', 120) + L.inp(2, L.f(0), '', 120)\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(i + 1, d.u, d.t)\"},\"ok\":{\"__fn\":\"(d, L) => { const a = Math.round(d.a / 1000) * 1000, b = Math.round(d.b / 10) * 10; return L.f(4, L.N(a), b, L.N(a * b)); }\"},\"ask\":\"Skat eers. Bereken dit dan.\",\"t\":[\"Tel die twee rye op\",\"Vermenigvuldig met {0} van regs na links. Het jy bygetel wat jy oorgedra het?\",\"Vermenigvuldig met {1}. Skryf dan 'n 0 aan die einde, want dit is tiene.\",\"Albei rye is reg. Tel hulle op, ene onder ene.\",\"Reg! Die skatting is {0} × {1} = {2}. Maak jou antwoord sin?\"]}), document.getElementById('g7-s104')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Vir baie groot getalle is 'n sakrekenaar goed. Skat steeds eers, want een verkeerde knoppie gee baie vinnig 'n verkeerde antwoord.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Bereken: 238 416 + 57 895",
     "answer": "296 311",
     "topic": "Tel op, trek af, vermenigvuldig"
    },
    {
     "type": "input",
     "text": "Bereken: 703 052 − 418 677",
     "answer": "284 375",
     "topic": "Tel op, trek af, vermenigvuldig"
    },
    {
     "type": "input",
     "text": "Bereken: 1 508 × 36",
     "answer": "54 288",
     "topic": "Tel op, trek af, vermenigvuldig"
    },
    {
     "type": "mc",
     "text": "Sam sê die antwoord van 2 946 × 52 is 15 319. Hoe kan jy vinnig sien dat dit verkeerd is?",
     "options": [
      "Jy kan nie sulke groot getalle vermenigvuldig nie.",
      "Die antwoord moet omtrent 150 000 wees.",
      "Die antwoord is te groot.",
      "Die antwoord moet op 8 eindig."
     ],
     "answer": 1,
     "topic": "Tel op, trek af, vermenigvuldig"
    },
    {
     "type": "input",
     "text": "Watter getal moet jy by 468 250 tel om 1 000 000 te kry?",
     "answer": "531 750",
     "topic": "Tel op, trek af, vermenigvuldig"
    },
    {
     "type": "input",
     "text": "'n Watertrok dra 4 750 liter. Dit ry 18 keer. Hoeveel liter is dit?",
     "answer": "85 500",
     "topic": "Tel op, trek af, vermenigvuldig"
    },
    {
     "type": "input",
     "text": "Dorp A het 345 600 mense. Dorp B het 58 900 minder. Hoeveel mense woon altesaam in die twee dorpe?",
     "answer": "632 300",
     "topic": "Tel op, trek af, vermenigvuldig"
    },
    {
     "type": "input",
     "text": "Kaartjies kos R85 vir volwassenes en R45 vir kinders. 1 240 volwassenes en 1 860 kinders kom. Hoeveel geld kom in?",
     "answer": "R189 100",
     "altAnswers": [
      "189100",
      "189 100"
     ],
     "topic": "Tel op, trek af, vermenigvuldig"
    }
   ]
  },
  {
   "id": 105,
   "chapter": 1,
   "name": "Langdeling",
   "fullName": "Deel deur 2-syfergetalle",
   "lesson": {
    "heading": "Deel deur 2-syfergetalle",
    "sub": "Hoofstuk 1 · Onderwerp 5",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/truck.webp\" srcset=\"/assets/stickers/truck@2x.webp 2x\" alt=\"\"><p>'n Trok kan 36 yskaste dra. 'n Winkel het 1&nbsp;000 yskaste bestel. Hoeveel keer moet die trok ry? Deling gee die antwoord, maar die <strong>res</strong> is ook belangrik.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Langdeling: 4 968 ÷ 23</div><p><span class='g4-col' style='display:block;font-size:20px;max-width:330px;box-sizing:border-box;margin:8px 0'>      216\n   ┌─────\n23 │ 4 968\n    −4 6     2 × 23\n    ────\n      36\n     −23     1 × 23\n     ───\n     138\n    −138     6 × 23\n    ────\n       0</span>Deel, vermenigvuldig, trek af, bring die volgende syfer af. Doen dit dan weer.<br>Toets: 216 × 23 = 4 968</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die res</div><p>1 000 ÷ 36 gee 27 res 28, want 27 × 36 = 972 en 1 000 − 972 = 28.<br>Die trok moet 27 vol ritte ry en <strong>nog een</strong> vir die laaste 28 yskaste: 28 ritte.<br>Die res moet altyd kleiner wees as die getal waardeur jy deel.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Bou 'n leidraadbord: 3 094 ÷ 38</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>2 × 38 = 76; 5 × 38 = 190; 8 × 38 = 304</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>38 gaan 8 keer in 309: 309 − 304 = 5</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Bring die 4 af. 38 gaan een keer in 54: 54 − 38 = 16</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Die antwoord is 81 res 16. Toets: 81 × 38 + 16 = 3 094</span></div></div><div class=\"g4-sim\" id=\"g7-s105\"><h4>🎮 Deel en toets</h4><p class=\"how\">Gebruik die leidraadbord. Werk op papier, toets dan met vermenigvuldiging.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { let d; do d = rnd(12, 48); while (d % 10 === 0); const Q = rnd(31, 180), r = rnd(0, 3) ? rnd(1, d - 1) : 0; return { k: d, d, N: Q * d + r, Q, r, w: [Q * 100, r * 100, Q * d * 100] }; }\"},\"N\":{\"__fn\":\"v => String(v).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, ' ')\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\">' + L.N(d.N) + ' ÷ ' + d.d + '</div><p style=\\\"font-size:16px;opacity:.85\\\">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => '<span style=\\\"white-space:nowrap\\\">' + i + ' × ' + d.d + ' = ' + i * d.d + '</span>').join('; ') + '</p>' + L.inp(0, L.f(0)) + L.inp(1, L.f(1)) + L.inp(2, L.f(2, d.d))\"},\"err\":{\"__fn\":\"(i, d, L) => { const g = Math.floor(d.Q / 10) * 10; return i === 0 ? L.f(3, g, L.N(g * d.d)) : i === 1 ? L.f(4, d.Q, d.d) : L.f(5, d.Q, d.d); }\"},\"ok\":{\"__fn\":\"(d, L) => L.f(6, L.N(d.Q * d.d), d.r, L.N(d.N))\"},\"ask\":\"Hoeveel keer gaan dit in die eerste syfers in?\",\"t\":[\"Antwoord (sonder die res)\",\"Res (0 as daar nie een is nie)\",\"Toets: antwoord × {0}\",\"Nog nie. {0} groepe gebruik {1} op. Hoeveel groepe pas nog in wat oorbly?\",\"Die antwoord is reg. Bereken {0} × {1} en kyk hoeveel bly oor.\",\"Vermenigvuldig {0} met {1}.\",\"Reg! {0} + {1} = {2}\"]}), document.getElementById('g7-s105')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>As die getal nie pas nie, skryf 'n 0 in die antwoord. 7 344 ÷ 36 = 204, nie 24 nie.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Bereken: 864 ÷ 24",
     "answer": "36",
     "topic": "Langdeling"
    },
    {
     "type": "input",
     "text": "Bereken: 5 265 ÷ 27",
     "answer": "195",
     "topic": "Langdeling"
    },
    {
     "type": "input",
     "text": "Wat is die res van 2 000 ÷ 45?",
     "answer": "20",
     "topic": "Langdeling"
    },
    {
     "type": "mc",
     "text": "Bereken: 9 180 ÷ 45",
     "options": [
      "204",
      "240",
      "2 004",
      "24"
     ],
     "answer": 0,
     "topic": "Langdeling"
    },
    {
     "type": "mc",
     "text": "Skat 6 123 ÷ 29.",
     "options": [
      "2 000",
      "2",
      "20",
      "200"
     ],
     "answer": 3,
     "topic": "Langdeling"
    },
    {
     "type": "input",
     "text": "'n Bus vat 65 mense. Hoeveel busse is nodig vir 1 500 mense?",
     "answer": "24",
     "topic": "Langdeling"
    },
    {
     "type": "input",
     "text": "'n Getal gedeel deur 32 gee 147 res 9. Wat is die getal?",
     "answer": "4 713",
     "topic": "Langdeling"
    },
    {
     "type": "input",
     "text": "'n Bakker maak 2 500 rolletjies en pak dit in sakkies van 12. Elke vol sakkie word vir R18 verkoop. Hoeveel geld bring die vol sakkies in?",
     "answer": "R3 744",
     "altAnswers": [
      "3744",
      "3 744"
     ],
     "topic": "Langdeling"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 1,
  "chapterName": "Heelgetalle",
  "topics": [
   {
    "name": "Orden en vergelyk",
    "questions": [
     {
      "num": "1",
      "text": "Skryf van die kleinste na die grootste.",
      "parts": [
       {
        "label": "a)",
        "text": "540 209; 504 920; 540 290; 504 902",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "87 654 321; 187 654 312; 187 645 321",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Vul &lt;, = of &gt; in.",
      "parts": [
       {
        "label": "a)",
        "text": "247 889 □ 247 898",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "3 000 000 □ 2 999 999",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "45 miljoen □ 45 000 000",
        "marks": 1
       }
      ]
     },
     {
      "num": "3",
      "text": "Werk met die getal 613 407 258.",
      "parts": [
       {
        "label": "a)",
        "text": "Wat is die waarde van die 4?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Skryf die getal wat 1 000 000 meer is.",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Skryf die getal wat 10 000 minder is.",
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
      "num": "4",
      "text": "Rond 64 857 af tot die naaste:",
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
      "num": "5",
      "text": "Skat deur tot die naaste 100 af te rond. Bereken dan die presiese antwoord.",
      "parts": [
       {
        "label": "a)",
        "text": "3 981 − 1 207",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "689 × 5",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "Rond af tot die naaste R5.",
      "parts": [
       {
        "label": "a)",
        "text": "R1 998",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "R432",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Eienskappe van getalle",
    "questions": [
     {
      "num": "7",
      "text": "Gebruik 'n eienskap om elke antwoord sonder 'n sakrekenaar te bereken. Wys jou stappe.",
      "parts": [
       {
        "label": "a)",
        "text": "23 × 99",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "125 × 17 × 8",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "64 × 12 − 54 × 12",
        "marks": 2
       }
      ]
     },
     {
      "num": "8",
      "text": "Noem die eienskap of die feit.",
      "parts": [
       {
        "label": "a)",
        "text": "33 + 99 = 99 + 33",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "4 × (12 + 9) = 4 × 12 + 4 × 9",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "615 × 1 = 615",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Tel op, trek af, vermenigvuldig",
    "questions": [
     {
      "num": "9",
      "text": "Bereken. Toets elke antwoord met die omgekeerde bewerking of 'n skatting.",
      "parts": [
       {
        "label": "a)",
        "text": "624 918 + 187 365",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "900 000 − 345 678",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "3 067 × 48",
        "marks": 3
       }
      ]
     },
     {
      "num": "10",
      "text": "'n Boer het 6 250 bome. Elke boom gee 64 kg lemoene.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel kilogram is dit?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Die boer het 285 900 kg verkoop. Hoeveel bly oor?",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Langdeling",
    "questions": [
     {
      "num": "11",
      "text": "Bereken met langdeling. Toets elke antwoord.",
      "parts": [
       {
        "label": "a)",
        "text": "7 812 ÷ 36",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "5 000 ÷ 64",
        "marks": 3
       }
      ]
     },
     {
      "num": "12",
      "text": "'n Skool het R9 500 om handboeke teen R78 elk te koop.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel boeke kan dit koop?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Hoeveel geld bly oor?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Hoeveel geld kort nog om een boek meer te koop?",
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
    "name": "Orden en vergelyk",
    "answers": [
     {
      "num": "Q1a",
      "ans": "504 902; 504 920; 540 209; 540 290",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "87 654 321; 187 645 321; 187 654 312",
      "note": ""
     },
     {
      "num": "Q2a",
      "ans": "&lt;",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "&gt;",
      "note": ""
     },
     {
      "num": "Q2c",
      "ans": "=",
      "note": ""
     },
     {
      "num": "Q3a",
      "ans": "400 000",
      "note": ""
     },
     {
      "num": "Q3b",
      "ans": "614 407 258",
      "note": ""
     },
     {
      "num": "Q3c",
      "ans": "613 397 258",
      "note": "613 407 258 − 10 000 = 613 397 258"
     }
    ]
   },
   {
    "name": "Afronding",
    "answers": [
     {
      "num": "Q4a",
      "ans": "64 855",
      "note": ""
     },
     {
      "num": "Q4b",
      "ans": "64 860",
      "note": ""
     },
     {
      "num": "Q4c",
      "ans": "64 900",
      "note": ""
     },
     {
      "num": "Q4d",
      "ans": "65 000",
      "note": ""
     },
     {
      "num": "Q5a",
      "ans": "2 774",
      "note": "Skatting: 4 000 − 1 200 = 2 800"
     },
     {
      "num": "Q5b",
      "ans": "3 445",
      "note": "Skatting: 700 × 5 = 3 500"
     },
     {
      "num": "Q6a",
      "ans": "R2 000",
      "note": ""
     },
     {
      "num": "Q6b",
      "ans": "R430",
      "note": ""
     }
    ]
   },
   {
    "name": "Eienskappe van getalle",
    "answers": [
     {
      "num": "Q7a",
      "ans": "2 277",
      "note": "2 300 − 23 = 2 277"
     },
     {
      "num": "Q7b",
      "ans": "17 000",
      "note": "125 × 8 = 1 000; 1 000 × 17 = 17 000"
     },
     {
      "num": "Q7c",
      "ans": "120",
      "note": "10 × 12 = 120"
     },
     {
      "num": "Q8a",
      "ans": "kommutatiewe eienskap van optelling",
      "note": ""
     },
     {
      "num": "Q8b",
      "ans": "distributiewe eienskap",
      "note": ""
     },
     {
      "num": "Q8c",
      "ans": "vermenigvuldig met 1 verander niks nie (1 is die identiteitselement)",
      "note": ""
     }
    ]
   },
   {
    "name": "Tel op, trek af, vermenigvuldig",
    "answers": [
     {
      "num": "Q9a",
      "ans": "812 283",
      "note": ""
     },
     {
      "num": "Q9b",
      "ans": "554 322",
      "note": ""
     },
     {
      "num": "Q9c",
      "ans": "147 216",
      "note": "24 536 + 122 680 = 147 216"
     },
     {
      "num": "Q10a",
      "ans": "400 000 kg",
      "note": "25 000 + 375 000 = 400 000"
     },
     {
      "num": "Q10b",
      "ans": "114 100 kg",
      "note": "400 000 − 285 900 = 114 100"
     }
    ]
   },
   {
    "name": "Langdeling",
    "answers": [
     {
      "num": "Q11a",
      "ans": "217",
      "note": "217 × 36 = 7 812"
     },
     {
      "num": "Q11b",
      "ans": "78 res 8",
      "note": "78 × 64 = 4 992; 5 000 − 4 992 = 8"
     },
     {
      "num": "Q12a",
      "ans": "121",
      "note": "121 × 78 = 9 438"
     },
     {
      "num": "Q12b",
      "ans": "R62",
      "note": "9 500 − 9 438 = 62"
     },
     {
      "num": "Q12c",
      "ans": "R16",
      "note": "78 − 62 = 16"
     }
    ]
   }
  ]
 }
});
