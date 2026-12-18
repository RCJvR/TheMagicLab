// Math Magician — Grade 7, Chapter 21 (Waarskynlikheid) — Afrikaans
// Generated from one bilingual source (scripts/math-gr7/gen_ch21.js); edit both languages there.
MathMagician.registerChapter(21, {
 "topics": [
  {
   "id": 2101,
   "chapter": 21,
   "name": "Moontlike uitkomste",
   "fullName": "Lys al die moontlike uitkomste",
   "lesson": {
    "heading": "Lys al die moontlike uitkomste",
    "sub": "Hoofstuk 21 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/sweets.webp\" srcset=\"/assets/stickers/sweets@2x.webp 2x\" alt=\"\"><p>Jy steek jou hand in 'n sakkie lekkers sonder om te kyk. Watter kleur kom uit? Jy kan dit nie vooraf weet nie. Maar jy kan <strong>alles wat kan gebeur</strong> neerskryf, en dit is waar waarskynlikheid begin.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Woorde wat jy nodig het</div><p><strong>Eksperiment:</strong> iets wat jy kan herhaal, soos om 'n dobbelsteen te gooi<br><strong>Uitkoms:</strong> een moontlike resultaat. 'n Dobbelsteen het 6 uitkomste: 1; 2; 3; 4; 5; 6<br><strong>Gebeurtenis:</strong> een of meer uitkomste waarin jy belang stel. “'n Ewe getal” het 3 gunstige uitkomste: 2; 4; 6<br><strong>Ewe waarskynlik:</strong> elke uitkoms het dieselfde kans</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Tel elke voorwerp</div><p><svg viewBox=\"0 0 188 102\" style=\"width:100%;max-width:216px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M56.4 4 Q94 20 131.6 4 L124.08000000000001 18 Q185 24 185 60 V78 Q185 99 164 99 H24 Q3 99 3 78 V60 Q3 24 63.92 18 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"30\" cy=\"46\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"30\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"60\" cy=\"46\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"60\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"90\" cy=\"46\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"90\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"120\" cy=\"46\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"120\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"150\" cy=\"46\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"150\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"38\" cy=\"76\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"38\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"68\" cy=\"76\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"68\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"98\" cy=\"76\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"98\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"128\" cy=\"76\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"128\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"158\" cy=\"76\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"158\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text></svg>Neem een knoop sonder om te kyk. Daar is 3 kleure, maar daar is <strong>10</strong> knope: 3 + 5 + 2 = 10. Elke <em>knoop</em> is ewe waarskynlik, die kleure nie. Blou het 5 gunstige uitkomste.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Twee dinge saam</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Gooi twee munte: 'n R1-munt en 'n R2-munt.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Werk in volgorde: kop–kop, kop–stert, stert–kop, stert–stert</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Daar is 4 moontlike uitkomste. Kop–stert en stert–kop verskil, want die munte verskil.</span></div></div><div class=\"g4-sim\" id=\"g7-s2101\"><h4>🎮 Trek 'n kaart</h4><p class=\"how\">Jy trek een kaart sonder om te kyk. Tel die uitkomste.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => {\\n  const n = rnd(6, 16), F = [v => v % 2 === 0, v => v % 2 === 1, (v, k) => v > k, (v, k) => v % k === 0, (v, k) => k % v === 0], N = Array.from({ length: n }, (_, i) => i + 1);\\n  const one = a => { const k = [0, 0, rnd(2, n - 2), rnd(3, 5), rnd(6, n)][a]; return { a, k, A: N.filter(v => F[a](v, k)) }; }; const a = rnd(0, 4); let b; do b = rnd(2, 4); while (b === a); const E = [one(a), one(b)];\\n  return { k: n + '-' + a + E[0].k + b + E[1].k, n, E, w: [n * 100, E[0].A.length * 100, E[1].A.length * 100] };\\n}\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"cards\":{\"__fn\":\"n => '<div style=\\\"display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin:8px 0\\\">' + Array.from({ length: n }, (_, i) => '<span style=\\\"display:inline-block;min-width:32px;padding:8px 3px;box-sizing:border-box;text-align:center;font-weight:800;border:2px solid currentColor;border-radius:6px\\\">' + (i + 1) + '</span>').join('') + '</div>'\"},\"show\":{\"__fn\":\"(d, L) => L.cards(d.n) + L.inp(0, L.f(0)) + d.E.map((e, i) => L.inp(i + 1, L.f(1 + e.a, e.k))).join('')\"},\"err\":{\"__fn\":\"(i, d, L) => i ? L.f(7) : L.f(6)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(8) + ' ' + d.E.map(e => L.f(1 + e.a, e.k) + ' → ' + (e.A.join('; ') || L.f(9))).join('. ')\"},\"ask\":\"Wys na elke kaart wat pas.\",\"t\":[\"Al die moontlike uitkomste\",\"Ewe getal\",\"Onewe getal\",\"Getal groter as {0}\",\"Veelvoud van {0}\",\"Faktor van {0}\",\"Elke kaart is een moontlike uitkoms. Hoeveel kaarte is daar?\",\"Gaan een vir een deur die kaarte en tel net dié wat pas.\",\"Reg!\",\"geen\"]}), document.getElementById('g7-s2101')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Skryf die uitkomste in 'n vaste volgorde. Dan vergeet jy nie een nie en skryf jy nie een twee keer nie.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Hoeveel moontlike uitkomste is daar as jy een dobbelsteen gooi?",
     "answer": "6",
     "topic": "Moontlike uitkomste"
    },
    {
     "type": "mc",
     "text": "Watter lys wys al die uitkomste as jy een munt gooi?",
     "options": [
      "kop; stert",
      "kop; stert; albei",
      "1; 2",
      "kop"
     ],
     "answer": 0,
     "topic": "Moontlike uitkomste"
    },
    {
     "type": "input",
     "text": "Kaarte met die getalle 1 tot 12 lê onderstebo. Hoeveel uitkomste is gunstig vir “veelvoud van 3”?",
     "answer": "4",
     "topic": "Moontlike uitkomste"
    },
    {
     "type": "input",
     "text": "Jy neem een knoop. Hoeveel uitkomste is gunstig vir “nie blou nie”?<svg viewBox=\"0 0 278 132\" style=\"width:100%;max-width:320px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M83.39999999999999 4 Q139 20 194.6 4 L183.48000000000002 18 Q275 24 275 60 V108 Q275 129 254 129 H24 Q3 129 3 108 V60 Q3 24 94.52000000000001 18 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"30\" cy=\"46\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"30\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"60\" cy=\"46\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"60\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"90\" cy=\"46\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"90\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"120\" cy=\"46\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"120\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"150\" cy=\"46\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"150\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"180\" cy=\"46\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"180\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"210\" cy=\"46\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"210\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"240\" cy=\"46\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"240\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"38\" cy=\"76\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"38\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"68\" cy=\"76\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"68\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"98\" cy=\"76\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"98\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"128\" cy=\"76\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"128\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"158\" cy=\"76\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"158\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"188\" cy=\"76\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"188\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"218\" cy=\"76\" r=\"12.5\" fill=\"#f472b6\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"218\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">P</text><circle cx=\"248\" cy=\"76\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"248\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"30\" cy=\"106\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"30\" y=\"111\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"60\" cy=\"106\" r=\"12.5\" fill=\"#f472b6\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"60\" y=\"111\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">P</text><circle cx=\"90\" cy=\"106\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"90\" y=\"111\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"120\" cy=\"106\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"120\" y=\"111\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text></svg>",
     "answer": "14",
     "topic": "Moontlike uitkomste"
    },
    {
     "type": "mc",
     "text": "Vier tolletjies het elk 6 gelyke sektore. Op watter een is die kleure ewe waarskynlik?",
     "options": [
      "4 oranje en 2 blou",
      "3 oranje, 2 blou en 1 groen",
      "1 oranje en 5 blou",
      "2 oranje, 2 blou en 2 groen"
     ],
     "answer": 3,
     "topic": "Moontlike uitkomste"
    },
    {
     "type": "input",
     "text": "Jy gooi 'n munt en 'n dobbelsteen saam. Hoeveel moontlike uitkomste is daar?",
     "answer": "12",
     "topic": "Moontlike uitkomste"
    },
    {
     "type": "mc",
     "text": "Sam sê: “'n Sak het 9 rooi balle en 1 wit bal. Daar is 2 kleure, so rooi en wit is ewe waarskynlik.” Wat is verkeerd?",
     "options": [
      "Wit is meer waarskynlik.",
      "Daar is 9 kleure.",
      "Die balle is ewe waarskynlik, nie die kleure nie.",
      "Niks is verkeerd nie."
     ],
     "answer": 2,
     "topic": "Moontlike uitkomste"
    },
    {
     "type": "input",
     "text": "Jy gooi twee dobbelstene en tel die getalle op. Op hoeveel maniere kan die som 7 wees? (2 + 5 en 5 + 2 is verskillend.)",
     "answer": "6",
     "topic": "Moontlike uitkomste"
    }
   ]
  },
  {
   "id": 2102,
   "chapter": 21,
   "name": "Bereken 'n waarskynlikheid",
   "fullName": "Waarskynlikheid as breuk, desimaal en persentasie",
   "lesson": {
    "heading": "Waarskynlikheid as breuk, desimaal en persentasie",
    "sub": "Hoofstuk 21 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/shaker.webp\" srcset=\"/assets/stickers/shaker@2x.webp 2x\" alt=\"\"><p>“Reën: 20%.” “Die kans is een uit ses.” Ons kan 'n kans met 'n <strong>getal</strong> meet. Die getal 0 beteken dat dit nooit kan gebeur nie. Die getal 1, of 100%, beteken dat dit moet gebeur. Al die ander lê tussenin.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die reël</div><p>As al die uitkomste ewe waarskynlik is:<br><strong>waarskynlikheid = getal gunstige uitkomste ÷ getal moontlike uitkomste</strong><svg viewBox=\"0 0 188 102\" style=\"width:100%;max-width:216px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M56.4 4 Q94 20 131.6 4 L124.08000000000001 18 Q185 24 185 60 V78 Q185 99 164 99 H24 Q3 99 3 78 V60 Q3 24 63.92 18 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"30\" cy=\"46\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"30\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"60\" cy=\"46\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"60\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"90\" cy=\"46\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"90\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"120\" cy=\"46\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"120\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"150\" cy=\"46\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"150\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"38\" cy=\"76\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"38\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"68\" cy=\"76\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"68\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"98\" cy=\"76\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"98\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"128\" cy=\"76\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"128\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"158\" cy=\"76\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"158\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text></svg>Waarskynlikheid van blou: <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">5</span><span>10</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> = 0,5 = 50%<br>Waarskynlikheid van oranje: <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">3</span><span>10</span></span> = 0,3 = 30%<br>Waarskynlikheid van groen: <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">2</span><span>10</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>5</span></span> = 0,2 = 20%<br>Almal saam: 50 + 30 + 20 = 100, so 100%</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Een dobbelsteen</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n 4: 1 gunstige uitkoms uit 6, so <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>6</span></span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Meer as 4: die uitkomste 5 en 6, so <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">2</span><span>6</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>3</span></span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>'n 7: 0 uitkomste, so 0. Dit is onmoontlik.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Minder as 10: 6 uitkomste, so <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">6</span><span>6</span></span> = 1. Dit is seker.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Dit gebeur nie</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Die waarskynlikheid van reën is 20%.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Die waarskynlikheid van geen reën is 100 − 20 = 80, so 80%.</span></div></div><div class=\"g4-sim\" id=\"g7-s2102\"><h4>🎮 Knope in 'n sak</h4><p class=\"how\">Jy neem een knoop sonder om te kyk. Gee die waarskynlikhede as persentasies.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const n = [10, 20, 25][rnd(0, 2)]; let a, b; do { a = rnd(1, Math.floor(n * 0.6)); b = rnd(1, Math.floor(n * 0.6)); } while (n - a - b < 1 || a === b); const A = [a, b, n - a - b], c = rnd(0, 2), p = A[c] * 100 / n; return { k: A + '/' + c, n, A, c, p, w: [n * 100, p * 100, (100 - p) * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"bag\":{\"__fn\":\"(A, names, w) => {\\n  const C = ['#f59e0b', '#38bdf8', '#9ed43c', '#f472b6'], S = []; A.forEach((a, i) => { for (let k = 0; k < a; k++) S.push(i); }); const n = S.length, c = n > 12 ? 8 : 5, r = Math.ceil(n / c); let g = '';\\n  for (let k = 0; k < n; k++) { const i = S[k * 7 % n], x = 30 + k % c * 30 + (Math.floor(k / c) % 2) * 8, y = 46 + Math.floor(k / c) * 30; g += '<circle cx=\\\"' + x + '\\\" cy=\\\"' + y + '\\\" r=\\\"12.5\\\" fill=\\\"' + C[i] + '\\\" stroke=\\\"#111\\\" stroke-width=\\\"1.6\\\"/><text x=\\\"' + x + '\\\" y=\\\"' + (y + 5) + '\\\" font-size=\\\"14\\\" font-weight=\\\"800\\\" text-anchor=\\\"middle\\\" fill=\\\"#111\\\">' + names[i][0].toUpperCase() + '</text>'; }\\n  const W = 38 + c * 30, H = 42 + r * 30;\\n  return '<svg viewBox=\\\"0 0 ' + W + ' ' + H + '\\\" style=\\\"width:100%;max-width:' + (w || Math.round(W * 1.15)) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\"><path d=\\\"M' + W * 0.3 + ' 4 Q' + W / 2 + ' 20 ' + W * 0.7 + ' 4 L' + W * 0.66 + ' 18 Q' + (W - 3) + ' 24 ' + (W - 3) + ' 60 V' + (H - 24) + ' Q' + (W - 3) + ' ' + (H - 3) + ' ' + (W - 24) + ' ' + (H - 3) + ' H24 Q3 ' + (H - 3) + ' 3 ' + (H - 24) + ' V60 Q3 24 ' + W * 0.34 + ' 18 Z\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\" stroke-linejoin=\\\"round\\\"/>' + g + '</svg>';\\n}\"},\"show\":{\"__fn\":\"(d, L) => L.bag(d.A, L.c) + '<p style=\\\"text-align:center;font-weight:700\\\">' + d.A.map((a, i) => a + ' ' + L.c[i]).join(', ') + '</p>' + L.inp(0, L.f(0)) + L.inp(1, L.f(1, L.c[d.c]), '%') + L.inp(2, L.f(2, L.c[d.c]), '%')\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? d.A.join(' + ') : i === 1 ? L.f(3, d.A[d.c], d.n, 100 / d.n) : L.f(4)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(5, d.A[d.c], d.n, d.p)\"},\"ask\":\"Hoeveel knope is daar altesaam?\",\"c\":[\"oranje\",\"blou\",\"groen\"],\"t\":[\"Al die moontlike uitkomste\",\"Waarskynlikheid van {0}\",\"Waarskynlikheid van nie {0} nie\",\"{0} uit {1}. Vermenigvuldig albei getalle met {2} om “uit 100” te kry.\",\"Saam maak die twee waarskynlikhede 100%.\",\"Reg! {0} uit {1} is {2}%.\"]}), document.getElementById('g7-s2102')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>'n Waarskynlikheid is nooit minder as 0 en nooit meer as 1 (100%) nie. As jy <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">7</span><span>5</span></span> of 120% kry, soek vir 'n fout.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Jy gooi 'n munt. Wat is die waarskynlikheid van kop?",
     "options": [
      "2",
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span>",
      "1",
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>4</span></span>"
     ],
     "answer": 1,
     "topic": "Bereken 'n waarskynlikheid"
    },
    {
     "type": "input",
     "text": "Jy gooi 'n dobbelsteen. Wat is die waarskynlikheid van 'n 3? Skryf 'n breuk.",
     "answer": "1/6",
     "topic": "Bereken 'n waarskynlikheid"
    },
    {
     "type": "input",
     "text": "Jy neem een knoop. Wat is die waarskynlikheid van groen, in %?<svg viewBox=\"0 0 278 132\" style=\"width:100%;max-width:320px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M83.39999999999999 4 Q139 20 194.6 4 L183.48000000000002 18 Q275 24 275 60 V108 Q275 129 254 129 H24 Q3 129 3 108 V60 Q3 24 94.52000000000001 18 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"30\" cy=\"46\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"30\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"60\" cy=\"46\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"60\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"90\" cy=\"46\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"90\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"120\" cy=\"46\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"120\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"150\" cy=\"46\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"150\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"180\" cy=\"46\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"180\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"210\" cy=\"46\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"210\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"240\" cy=\"46\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"240\" y=\"51\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"38\" cy=\"76\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"38\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"68\" cy=\"76\" r=\"12.5\" fill=\"#f59e0b\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"68\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">O</text><circle cx=\"98\" cy=\"76\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"98\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"128\" cy=\"76\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"128\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"158\" cy=\"76\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"158\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"188\" cy=\"76\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"188\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"218\" cy=\"76\" r=\"12.5\" fill=\"#f472b6\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"218\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">P</text><circle cx=\"248\" cy=\"76\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"248\" y=\"81\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"30\" cy=\"106\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"30\" y=\"111\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text><circle cx=\"60\" cy=\"106\" r=\"12.5\" fill=\"#f472b6\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"60\" y=\"111\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">P</text><circle cx=\"90\" cy=\"106\" r=\"12.5\" fill=\"#38bdf8\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"90\" y=\"111\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">B</text><circle cx=\"120\" cy=\"106\" r=\"12.5\" fill=\"#9ed43c\" stroke=\"#111\" stroke-width=\"1.6\"/><text x=\"120\" y=\"111\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">G</text></svg>",
     "answer": "40",
     "altAnswers": [
      "40%"
     ],
     "topic": "Bereken 'n waarskynlikheid"
    },
    {
     "type": "input",
     "text": "Wat is die waarskynlikheid dat die tolletjie op blou stop? Skryf 'n breuk.<svg viewBox=\"0 0 160 160\" style=\"width:150px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 8.0 A72 72 0 0 1 130.9 29.1 Z\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 80 L130.9 29.1 A72 72 0 0 1 152.0 80.0 Z\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 80 L152.0 80.0 A72 72 0 0 1 130.9 130.9 Z\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 80 L130.9 130.9 A72 72 0 0 1 80.0 152.0 Z\" fill=\"#9ed43c\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 80 L80.0 152.0 A72 72 0 0 1 29.1 130.9 Z\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 80 L29.1 130.9 A72 72 0 0 1 8.0 80.0 Z\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 80 L8.0 80.0 A72 72 0 0 1 29.1 29.1 Z\" fill=\"#9ed43c\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 80 L29.1 29.1 A72 72 0 0 1 80.0 8.0 Z\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 86 L74 80 L80 34 L86 80 Z\" fill=\"#111\"/><circle cx=\"80\" cy=\"80\" r=\"7\" fill=\"#111\"/></svg><div style=\"display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;font-weight:700;margin:4px 0 8px\"><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f59e0b;vertical-align:-2px\"></span> oranje</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#38bdf8;vertical-align:-2px\"></span> blou</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#9ed43c;vertical-align:-2px\"></span> groen</span></div>",
     "answer": "3/8",
     "topic": "Bereken 'n waarskynlikheid"
    },
    {
     "type": "mc",
     "text": "Die getalle 1 tot 10 is op kaarte. Wat is die waarskynlikheid van 'n faktor van 10?",
     "options": [
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>4</span></span>",
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">2</span><span>5</span></span>",
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>10</span></span>",
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span>"
     ],
     "answer": 1,
     "topic": "Bereken 'n waarskynlikheid"
    },
    {
     "type": "input",
     "text": "'n Sak het 25 balle. Die waarskynlikheid van 'n rooi bal is 36%. Hoeveel balle is <strong>nie</strong> rooi nie?",
     "answer": "16",
     "topic": "Bereken 'n waarskynlikheid"
    },
    {
     "type": "mc",
     "text": "Sak A het 3 rooi en 5 blou balle. Sak B het 4 rooi en 8 blou balle. Jy wen met rooi. Watter sak kies jy?",
     "options": [
      "Sak A",
      "Dit maak geen verskil nie",
      "Nie een nie: rooi is onmoontlik",
      "Sak B, dit het meer rooi balle"
     ],
     "answer": 0,
     "topic": "Bereken 'n waarskynlikheid"
    },
    {
     "type": "input",
     "text": "'n Sak het 6 rooi en 9 wit balle. Hoeveel rooi balle moet jy bysit sodat die waarskynlikheid van rooi <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> is?",
     "answer": "3",
     "topic": "Bereken 'n waarskynlikheid"
    }
   ]
  },
  {
   "id": 2103,
   "chapter": 21,
   "name": "Eksperimente",
   "fullName": "Doen eksperimente en vergelyk die resultate",
   "lesson": {
    "heading": "Doen eksperimente en vergelyk die resultate",
    "sub": "Hoofstuk 21 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/coins.webp\" srcset=\"/assets/stickers/coins@2x.webp 2x\" alt=\"\"><p>Die waarskynlikheid van kop is <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span>. Kry jy presies 5 koppe as jy 'n munt 10 keer gooi? Probeer dit! Jy kry dalk 3, of 7. Maar gooi dit 1&nbsp;000 keer, en jy sal naby 500 uitkom.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Wat jy verwag en wat jy kry</div><p><strong>Wat jy verwag</strong> = waarskynlikheid × getal probeerslae<br>60 gooie van 'n dobbelsteen: <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>6</span></span> van 60 is 60 ÷ 6 = 10 drieë<br><strong>Wat jy kry</strong>, heet die <strong>frekwensie</strong>. Dit is byna altyd 'n bietjie anders.<br><div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Gooie van 'n munt</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">10</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">100</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1 000</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Koppe verwag</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">5</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">50</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">500</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Koppe in 'n eksperiment</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">3</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">46</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">507</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">In %</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">30%</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">46%</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">50,7%</td></tr></table></div>Hoe meer probeerslae jy doen, hoe nader kom die persentasie gewoonlik aan die waarskynlikheid.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Doen jou eie eksperiment</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Sit 2 rooi en 3 blou knope in 'n sak. Neem een, skryf die kleur neer en <strong>sit dit terug</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Doen dit 50 keer en gebruik telmerke.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Rooi wat jy verwag: <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">2</span><span>5</span></span> van 50 is 50 ÷ 5 × 2 = 20</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Vergelyk jou getal met 20, en sit die resultate van die hele klas bymekaar.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Munt onthou niks</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Jy het vyf keer na mekaar kop gegooi. Wat is die waarskynlikheid van kop nou?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Steeds <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span>. Die munt weet nie wat vooraf gebeur het nie.</span></div></div><div class=\"g4-sim\" id=\"g7-s2103\"><h4>🎮 Voorspel en probeer</h4><p class=\"how\">Bereken eers wat jy verwag. Doen dan die eksperiment baie keer.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { rnd, q, num, fmt } = window.G4, st = q(root, 'st'), out = q(root, 'out'), K = [[2, 1], [6, 1], [6, 3], [4, 1], [5, 2], [10, 3]]; let i = rnd(0, 5), N, n, hit, ok;\n  const pc = v => (Math.round(v * 10) / 10 + '%').replace('.', ',');\n  const bar = (y, v, c) => '<rect x=\"10\" y=\"' + y + '\" width=\"' + (v * 3.1).toFixed(1) + '\" height=\"24\" fill=\"' + c + '\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"' + (17 + v * 3.1).toFixed(1) + '\" y=\"' + (y + 18) + '\" font-size=\"15\" font-weight=\"700\" fill=\"currentColor\">' + pc(v) + '</text>';\n  const draw = () => {\n    const [m, f] = K[i], e = n * f / m, hd = (y, t) => '<text x=\"10\" y=\"' + y + '\" font-size=\"15\" font-weight=\"700\" fill=\"currentColor\">' + t + '</text>';\n    q(root, 'fig').innerHTML = !n ? '' : '<p>' + L.f(2, fmt(n), fmt(hit), (Math.round(e * 10) / 10 + '').replace('.', ',')) + '</p><svg viewBox=\"0 0 390 108\" style=\"width:100%;max-width:460px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\">' + hd(16, L.f(3)) + bar(22, f / m * 100, '#38bdf8') + hd(70, L.f(4)) + bar(76, hit / n * 100, '#f59e0b') + '</svg>';\n    root.querySelectorAll('[data-n]').forEach(b => { b.disabled = !ok; b.style.opacity = ok ? '' : '.45'; });\n  };\n  const fresh = () => {\n    i = (i + rnd(1, 5)) % 6; N = K[i][0] * [10, 20, 30, 50][rnd(0, 3)]; n = hit = 0; ok = false;\n    st.innerHTML = '<p><strong>' + L.S[i] + '</strong></p><div class=\"g4-row\"><label>' + L.f(0, N) + ' <input class=\"g4-input\" data-k=\"p\" inputmode=\"numeric\" autocomplete=\"off\" style=\"width:90px\"></label></div><div class=\"g4-row\">' + [1, 10, 100].map(v => '<button class=\"g4-btn\" data-n=\"' + v + '\">' + L.f(1, v) + '</button>').join('') + '</div><div data-k=\"fig\"></div>';\n    out.className = 'g4-out'; out.innerHTML = L.ask; draw();\n  };\n  const check = () => { const [m, f] = K[i], g = num(q(root, 'p').value) === N * f / m; if (g) ok = true; out.className = 'g4-out ' + (g ? 'good' : 'bad'); out.innerHTML = g ? L.f(6, N * f / m) : L.f(5, f, m, N); draw(); };\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset.k === 'p') check(); });\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.n) { if (!ok) return; for (let t = 0; t < +b.dataset.n; t++) { n++; if (rnd(1, K[i][0]) <= K[i][1]) hit++; } draw(); out.className = 'g4-out'; out.innerHTML = L.f(n < 100 ? 7 : 8); }\n    else if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh();\n  }); fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"ask\":\"Watter deel van al die probeerslae verwag jy?\",\"S\":[\"Gooi 'n munt. Jy wil kop hê.\",\"Gooi 'n dobbelsteen. Jy wil 'n 6 hê.\",\"Gooi 'n dobbelsteen. Jy wil 'n ewe getal hê.\",\"Trek een van vier kaarte: harte, skoppens, klawers, ruitens. Jy wil harte hê. Sit die kaart elke keer terug.\",\"'n Sak het 2 rooi en 3 blou knope. Jy wil rooi hê. Sit die knoop elke keer terug.\",\"'n Tolletjie het 10 gelyke sektore en 3 van hulle is groen. Jy wil groen hê.\"],\"t\":[\"Jy probeer {0} keer. Hoeveel keer verwag jy dit?\",\"Probeer × {0}\",\"Probeerslae: {0}. Dit het {1} keer gebeur. Verwag: {2}\",\"Waarskynlikheid\",\"Jou eksperiment\",\"Die waarskynlikheid is {0} uit {1}. Neem daardie deel van {2}.\",\"Reg! Jy verwag {0}. Probeer dit nou met die knoppies.\",\"Met 'n paar probeerslae kan enigiets gebeur. Probeer meer!\",\"Kyk na die twee stawe. Kom hulle nader as jy meer probeer?\"]}), document.getElementById('g7-s2103')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>“Verwag” beteken nie “gewaarborg” nie. 10 drieë in 60 gooie is die beste raaiskoot, nie 'n belofte nie.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Jy gooi 'n munt 80 keer. Hoeveel koppe verwag jy?",
     "answer": "40",
     "topic": "Eksperimente"
    },
    {
     "type": "mc",
     "text": "Jy het 'n munt 10 keer gegooi en 7 koppe gekry. Wat sê dit vir jou?",
     "options": [
      "Die waarskynlikheid van kop is 70%.",
      "Die munt is stukkend.",
      "Die volgende gooi sal stert wees.",
      "Niks besonders nie: dit kan maklik gebeur."
     ],
     "answer": 3,
     "topic": "Eksperimente"
    },
    {
     "type": "input",
     "text": "'n Dobbelsteen word 150 keer gegooi. Hoeveel vywe verwag jy?",
     "answer": "25",
     "topic": "Eksperimente"
    },
    {
     "type": "input",
     "text": "Jy draai hierdie tolletjie 200 keer. Hoeveel keer verwag jy blou?<svg viewBox=\"0 0 160 160\" style=\"width:150px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 8.0 A72 72 0 0 1 148.5 57.8 Z\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 80 L148.5 57.8 A72 72 0 0 1 122.3 138.2 Z\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 80 L122.3 138.2 A72 72 0 0 1 37.7 138.2 Z\" fill=\"#9ed43c\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 80 L37.7 138.2 A72 72 0 0 1 11.5 57.8 Z\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 80 L11.5 57.8 A72 72 0 0 1 80.0 8.0 Z\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M80 86 L74 80 L80 34 L86 80 Z\" fill=\"#111\"/><circle cx=\"80\" cy=\"80\" r=\"7\" fill=\"#111\"/></svg><div style=\"display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;font-weight:700;margin:4px 0 8px\"><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f59e0b;vertical-align:-2px\"></span> oranje</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#38bdf8;vertical-align:-2px\"></span> blou</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#9ed43c;vertical-align:-2px\"></span> groen</span></div>",
     "answer": "120",
     "topic": "Eksperimente"
    },
    {
     "type": "input",
     "text": "In 50 probeerslae het 'n duimspyker 32 keer met die punt na bo geval. Watter persentasie is dit, in %?",
     "answer": "64",
     "altAnswers": [
      "64%"
     ],
     "topic": "Eksperimente"
    },
    {
     "type": "mc",
     "text": "Vier leerders gooi 'n dobbelsteen en tel die sesse. Wie se resultaat is waarskynlik die naaste aan <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>6</span></span>?",
     "options": [
      "Mia, 60 gooie",
      "Jan, 12 gooie",
      "Palesa, 600 gooie",
      "Ravi, 30 gooie"
     ],
     "answer": 2,
     "topic": "Eksperimente"
    },
    {
     "type": "mc",
     "text": "'n Munt het ses keer na mekaar op kop geval. Wat is die waarskynlikheid dat die volgende gooi stert is?",
     "options": [
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">6</span><span>7</span></span>",
      "1",
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span>",
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>7</span></span>"
     ],
     "answer": 2,
     "topic": "Eksperimente"
    },
    {
     "type": "input",
     "text": "'n Sak het 10 balle, rooi en wit. Jy neem 'n bal en sit dit terug, 500 keer, en kry 203 keer rooi. Hoeveel rooi balle is waarskynlik in die sak?",
     "answer": "4",
     "topic": "Eksperimente"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 21,
  "chapterName": "Waarskynlikheid",
  "topics": [
   {
    "name": "Moontlike uitkomste",
    "questions": [
     {
      "num": "1",
      "text": "Lys al die moontlike uitkomste.",
      "parts": [
       {
        "label": "a)",
        "text": "Jy neem een letter uit die woord MAGIC.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Jy kies een toebroodjie (kaas of konfyt) en een drankie (melk, tee of water).",
        "marks": 3
       }
      ]
     },
     {
      "num": "2",
      "text": "Kaarte met die getalle 1 tot 20 lê onderstebo. Skryf die gunstige uitkomste neer.",
      "parts": [
       {
        "label": "a)",
        "text": "'n priemgetal",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "'n vierkantsgetal",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "'n veelvoud van 25",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Bereken 'n waarskynlikheid",
    "questions": [
     {
      "num": "3",
      "text": "'n Dobbelsteen word gegooi. Skryf elke waarskynlikheid as 'n breuk in eenvoudigste vorm.",
      "parts": [
       {
        "label": "a)",
        "text": "'n onewe getal",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "'n getal kleiner as 3",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "nie 'n 6 nie",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "'n 8",
        "marks": 1
       }
      ]
     },
     {
      "num": "4",
      "text": "'n Boks het 50 kaartjies: 1 eerste prys, 4 tweede pryse en 45 sonder 'n prys.",
      "parts": [
       {
        "label": "a)",
        "text": "Wat is die waarskynlikheid van die eerste prys, as 'n persentasie?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Wat is die waarskynlikheid van enige prys, as 'n persentasie?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "Wat is die waarskynlikheid van geen prys nie, as 'n persentasie?",
        "marks": 1
       }
      ]
     },
     {
      "num": "5",
      "text": "Teken 'n tolletjie met 10 gelyke sektore. Die waarskynlikheid van blou moet 40% wees, rooi <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> en groen 0,1.",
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
    "name": "Eksperimente",
    "questions": [
     {
      "num": "6",
      "text": "Gooi 'n dobbelsteen 60 keer. Gebruik telmerke.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel keer verwag jy elke getal?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Maak 'n frekwensietabel en teken 'n staafgrafiek van jou resultate.",
        "marks": 5
       },
       {
        "label": "c)",
        "text": "Vergelyk met 'n maat. Hoekom verskil julle resultate?",
        "marks": 2
       }
      ]
     },
     {
      "num": "7",
      "text": "'n Speletjie kos R5. Jy gooi 'n dobbelsteen. Met 'n 6 wen jy R20, anders niks. Jy speel 60 keer.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel betaal jy?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Hoeveel verwag jy om te wen?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "Is dit 'n goeie speletjie vir jou?",
        "marks": 1
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 21,
  "chapterName": "Hoofstuk 21 — Waarskynlikheid",
  "topics": [
   {
    "name": "Moontlike uitkomste",
    "answers": [
     {
      "num": "Q1a",
      "ans": "M; A; G; I; C",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "kaas–melk; kaas–tee; kaas–water; konfyt–melk; konfyt–tee; konfyt–water",
      "note": ""
     },
     {
      "num": "Q2a",
      "ans": "2; 3; 5; 7; 11; 13; 17; 19",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "1; 4; 9; 16",
      "note": ""
     },
     {
      "num": "Q2c",
      "ans": "geen",
      "note": ""
     }
    ]
   },
   {
    "name": "Bereken 'n waarskynlikheid",
    "answers": [
     {
      "num": "Q3a",
      "ans": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span>",
      "note": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">3</span><span>6</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span>"
     },
     {
      "num": "Q3b",
      "ans": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>3</span></span>",
      "note": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">2</span><span>6</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>3</span></span>"
     },
     {
      "num": "Q3c",
      "ans": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">5</span><span>6</span></span>",
      "note": ""
     },
     {
      "num": "Q3d",
      "ans": "0",
      "note": "onmoontlik"
     },
     {
      "num": "Q4a",
      "ans": "2%",
      "note": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>50</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">2</span><span>100</span></span> = 2%"
     },
     {
      "num": "Q4b",
      "ans": "10%",
      "note": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">5</span><span>50</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>10</span></span> = 10%"
     },
     {
      "num": "Q4c",
      "ans": "90%",
      "note": "100 − 10 = 90"
     },
     {
      "num": "Q5",
      "ans": "4 blou, 5 rooi en 1 groen sektor",
      "note": "4 + 5 + 1 = 10"
     }
    ]
   },
   {
    "name": "Eksperimente",
    "answers": [
     {
      "num": "Q6a",
      "ans": "10",
      "note": "60 ÷ 6 = 10"
     },
     {
      "num": "Q6b",
      "ans": "Eie resultate. Die frekwensies moet saam 60 wees.",
      "note": ""
     },
     {
      "num": "Q6c",
      "ans": "Elke gooi is toeval. Met meer gooie kom die resultate gewoonlik nader aan <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>6</span></span>.",
      "note": ""
     },
     {
      "num": "Q7a",
      "ans": "R300",
      "note": "60 × 5 = 300"
     },
     {
      "num": "Q7b",
      "ans": "R200",
      "note": "60 ÷ 6 = 10; 10 × 20 = 200"
     },
     {
      "num": "Q7c",
      "ans": "Nee",
      "note": "Jy verwag om R100 te verloor."
     }
    ]
   }
  ]
 }
});
