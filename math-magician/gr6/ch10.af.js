// Math Magician — Grade 6, Chapter 10 (Vermenigvuldiging, Verhouding en Koers) — Afrikaans
// Generated from one bilingual source (scripts/math-gr6/gen_ch10.js); edit both languages there.
MathMagician.registerChapter(10, {
 "topics": [
  {
   "id": 1001,
   "chapter": 10,
   "name": "Lang vermenigvuldiging",
   "fullName": "4-syfer- met 3-syfergetalle vermenigvuldig",
   "lesson": {
    "heading": "4-syfer- met 3-syfergetalle vermenigvuldig",
    "sub": "Hoofstuk 10 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/bread-loaf.webp\" srcset=\"/assets/stickers/bread-loaf@2x.webp 2x\" alt=\"\"><p>'n Bakkery bak elke dag 2&nbsp;350 brode. Hoeveel is dit in 'n jaar van 365 dae? Vir groot getalle soos hierdie vermenigvuldig ons in <strong>kolomme</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Breek die tweede getal op</div><p>Vermenigvuldig met die ene, dan met die tiene en dan met die honderde. Tel die deelprodukte op.<span class=\"g4-col\" style=\"display:block;font-size:20px;padding:8px;max-width:340px;box-sizing:border-box;margin:8px 0\" role=\"img\" aria-label=\"2413 × 122 = 294386\"><span style=\"display:block\">     2 413</span><span style=\"display:block\">     × 122</span><span style=\"display:block;border-top:2px solid currentColor\">     4 826<span style=\"font-size:15px;opacity:.75\">  2 413 × 2</span></span><span style=\"display:block\">    48 260<span style=\"font-size:15px;opacity:.75\">  2 413 × 20</span></span><span style=\"display:block\">   241 300<span style=\"font-size:15px;opacity:.75\">  2 413 × 100</span></span><span style=\"display:block;border-top:2px solid currentColor\">   294 386</span></span>122 = 2 + 20 + 100. As jy met tiene vermenigvuldig, eindig die ry op 0. As jy met honderde vermenigvuldig, eindig dit op 00.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Skat eers: 4 362 × 108</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Rond albei getalle af: 4 000 × 100 = 400 000</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Rond net een getal af: 4 400 × 108 = 475 200. Dit is nader, maar moeiliker om uit te werk.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><span class=\"g4-col\" style=\"display:block;font-size:20px;padding:8px;max-width:340px;box-sizing:border-box;margin:8px 0\" role=\"img\" aria-label=\"4362 × 108 = 471096\"><span style=\"display:block\">     4 362</span><span style=\"display:block\">     × 108</span><span style=\"display:block;border-top:2px solid currentColor\">    34 896<span style=\"font-size:15px;opacity:.75\">  4 362 × 8</span></span><span style=\"display:block\">   436 200<span style=\"font-size:15px;opacity:.75\">  4 362 × 100</span></span><span style=\"display:block;border-top:2px solid currentColor\">   471 096</span></span>Daar is 0 tiene, so daar is nie 'n ry vir die tiene nie.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>471 096 is naby albei skattings, so dit maak sin.</span></div></div><div class=\"g4-sim\" id=\"g6-s1001\"><h4>🎮 Drie rye</h4><p class=\"how\">Skat, vul die drie deelprodukte in en tel hulle op.</p><div data-k=\"frame\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const fr = q(root, 'frame'), out = q(root, 'out'); let a = 0, b = 0;\n  const parts = () => [b % 10, Math.floor(b / 10) % 10 * 10, Math.floor(b / 100) * 100];\n  const box = k => '<input class=\"g4-input\" data-b=\"' + k + '\" inputmode=\"numeric\" aria-label=\"' + L.lab[k] + '\" style=\"width:128px;text-align:right;font-family:inherit\">';\n  const line = (s, r, note) => '<div style=\"display:flex;justify-content:flex-end;align-items:center;gap:6px;min-height:46px\"><span style=\"opacity:.8;font-size:15px;margin-right:auto\">' + (note || '') + '</span><span style=\"font-size:22px\">' + s + '</span>' + r + '</div>';\n  const rule = '<div style=\"border-top:3px solid currentColor;margin:2px 0 4px auto;width:150px\"></div>';\n  function fresh() {\n    a = rnd(1012, 5989); b = rnd(1, 9) * 100 + rnd(0, 9) * 10 + rnd(1, 9); const p = parts();\n    const big = s => '<span style=\"font-size:26px;font-weight:800;min-width:128px;padding-right:13px;box-sizing:border-box;text-align:right\">' + s + '</span>';\n    fr.innerHTML = '<div style=\"max-width:330px;margin:0 auto\">' + line('', box('est'), L.est(fmt(Math.round(a / 1000) * 1000), Math.round(b / 100) * 100)) + '<hr style=\"border:0;border-top:1px dashed rgba(148,163,184,.5);margin:6px 0\">' +\n      line('', big(fmt(a))) + line('×', big(b)) + rule + p.map((v, i) => line(i === 2 ? '+' : '', box('p' + i), fmt(a) + ' × ' + v)).join('') + rule + line('', box('tot'), L.lab.tot) + '</div>';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const p = parts(), want = { est: Math.round(a / 1000) * 1000 * Math.round(b / 100) * 100, p0: a * p[0], p1: a * p[1], p2: a * p[2], tot: a * b }; let first = null;\n    ['est', 'p0', 'p1', 'p2', 'tot'].forEach(k => { const i = fr.querySelector('[data-b=\"' + k + '\"]'), ok = num(i.value) === want[k]; i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && !first) first = k; });\n    out.className = 'g4-out ' + (first ? 'bad' : 'good');\n    out.innerHTML = !first ? L.good(fmt(a * b), fmt(want.est)) : first[0] === 'p' ? L.badP(fmt(a), p[+first[1]], +first[1]) : L.bad[first];\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"lab\":{\"est\":\"skatting\",\"p0\":\"ry vir die ene\",\"p1\":\"ry vir die tiene\",\"p2\":\"ry vir die honderde\",\"tot\":\"totaal\"},\"est\":{\"__fn\":\"(a, b) => `Skatting:<br>${a} × ${b}`\"},\"ask\":\"Begin by die skatting. Jy mag papier gebruik.\",\"good\":{\"__fn\":\"(t, e) => `Reg! Die antwoord is ${t}. Jou skatting was ${e}.`\"},\"badP\":{\"__fn\":\"(a, p, i) => `Kyk weer na die ry ${a} × ${p}.` + (p === 0 ? ' Enige getal × 0 = 0.' : i ? ` Dit moet op ${i === 1 ? '0' : '00'} eindig.` : '')\"},\"bad\":{\"est\":\"Kyk weer na die skatting. Vermenigvuldig die voorste syfers en tel dan die nulle.\",\"tot\":\"Die deelprodukte is reg. Tel hulle weer op, kolom vir kolom.\"}}), document.getElementById('g6-s1001')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Is jou antwoord ver van die skatting? Dan het jy waarskynlik 'n nul in die ry vir die tiene of die honderde uitgelaat.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Bereken: 4 000 × 200",
     "answer": "800 000",
     "topic": "Lang vermenigvuldiging"
    },
    {
     "type": "mc",
     "text": "Watter een is die beste skatting vir 3 892 × 104?",
     "options": [
      "400 000",
      "4 000 000",
      "300 000",
      "40 000"
     ],
     "answer": 0,
     "topic": "Lang vermenigvuldiging"
    },
    {
     "type": "input",
     "text": "Bereken: 3 214 × 132",
     "answer": "424 248",
     "topic": "Lang vermenigvuldiging"
    },
    {
     "type": "input",
     "text": "Bereken: 3 526 × 214",
     "answer": "754 564",
     "topic": "Lang vermenigvuldiging"
    },
    {
     "type": "input",
     "text": "Bereken: 4 082 × 305",
     "answer": "1 245 010",
     "topic": "Lang vermenigvuldiging"
    },
    {
     "type": "mc",
     "text": "Kyk na hierdie werk. Wat is verkeerd?<br>1 234 × 203<br>3 702 + 24 680 → 28 382",
     "options": [
      "Daar moet 'n ry vir die tiene wees.",
      "1 234 × 3 is nie 3 702 nie.",
      "Die rye moet afgetrek word.",
      "Die tweede ry moet 246 800 wees."
     ],
     "answer": 3,
     "topic": "Lang vermenigvuldiging"
    },
    {
     "type": "input",
     "text": "Hoeveel groter is 2 368 × 145 as 2 368 × 144?",
     "answer": "2 368",
     "topic": "Lang vermenigvuldiging"
    },
    {
     "type": "input",
     "text": "'n Skool bestel 1 245 boeke teen R136 elk. Wat kos al die boeke?",
     "answer": "R169 320",
     "altAnswers": [
      "169 320"
     ],
     "topic": "Lang vermenigvuldiging"
    }
   ]
  },
  {
   "id": 1002,
   "chapter": 10,
   "name": "Slim vermenigvuldig",
   "fullName": "Vermenigvuldig met faktore en maklike getalle",
   "lesson": {
    "heading": "Vermenigvuldig met faktore en maklike getalle",
    "sub": "Hoofstuk 10 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/owl.webp\" srcset=\"/assets/stickers/owl@2x.webp 2x\" alt=\"\"><p>Wat is 36 × 99? Jy het nie kolomme nodig nie. 99 is amper 100, en 36 × 100 is maklik. <strong>Kyk eers na die getalle</strong> en kies dan 'n metode.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Drie slim maniere</div><p><strong>Rond af en kompenseer:</strong> <span class=\"math\">547 × 45 = 547 × 50 − 547 × 5</span><br>50 groepe is 5 groepe te veel, so neem 5 groepe weg.<br><strong>Gebruik faktore:</strong> <span class=\"math\">547 × 42 = 547 × 6 × 7</span><br>Vermenigvuldig met 6 en dan met 7, want 6 × 7 = 42.<br><strong>Verdubbel en halveer:</strong> <span class=\"math\">16 × 25 = 8 × 50 = 4 × 100</span><br>Halveer een getal en verdubbel die ander. Die antwoord bly dieselfde.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Rond af en kompenseer: 547 × 45</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>547 × 50 = 27 350</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>547 × 5 = 2 735</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>27 350 − 2 735 = 24 615</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Gebruik faktore: 547 × 42</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>42 = 6 × 7</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>547 × 6 = 3 282</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>3 282 × 7 = 22 974</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Naby 100: 43 × 98 en 57 × 102</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>98 is 2 minder as 100. <span class=\"math\">43 × 100 = 4 300</span>. Dit is <strong>2 groepe</strong> van 43 te veel: <span class=\"math\">4 300 − 86 = 4 214</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>102 is 2 meer as 100. <span class=\"math\">57 × 100 = 5 700</span>. Dit is 2 groepe van 57 <strong>te min</strong>, so tel hulle by: <span class=\"math\">5 700 + 114 = 5 814</span>.</span></div></div><div class=\"g4-sim\" id=\"g6-s1002\"><h4>🎮 Maklike getal</h4><p class=\"how\">Verander die tweede getal na 'n ronde getal. Neem dan weg wat te veel is, of tel by wat te min is.</p><div class=\"g4-big\" data-k=\"task\"></div><div class=\"g4-row\" style=\"font-size:21px;font-weight:800;gap:6px\"><span style=\"white-space:nowrap\">= <span data-a></span> × <input class=\"g4-input\" data-k=\"r\" inputmode=\"numeric\" aria-label=\"ronde getal\" style=\"width:72px;padding:8px 6px;text-align:center\"></span><span style=\"white-space:nowrap\"><span data-k=\"op\">−</span> <span data-a></span> × <input class=\"g4-input\" data-k=\"d\" inputmode=\"numeric\" aria-label=\"verskil\" style=\"width:52px;padding:8px 6px;text-align:center\"></span></div><div class=\"g4-row\" style=\"font-size:21px;font-weight:800\">= <input class=\"g4-input\" data-k=\"a\" inputmode=\"numeric\" aria-label=\"antwoord\" style=\"width:130px;padding:8px 6px;text-align:center\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const task = q(root, 'task'), out = q(root, 'out'), ir = q(root, 'r'), id = q(root, 'd'), ia = q(root, 'a'); let a = 0, b = 0, s = 1;\n  function fresh() {\n    const r = [50, 100, 100, 200, 300, 500, 1000][rnd(0, 6)], d = [1, 1, 2, 2, 5][rnd(0, 4)]; s = rnd(0, 2) ? -1 : 1; b = r + s * d; a = rnd(12, 99); if (rnd(0, 1)) a = rnd(101, 499);\n    task.textContent = fmt(a) + ' × ' + fmt(b); root.querySelectorAll('[data-a]').forEach(x => { x.textContent = fmt(a); }); q(root, 'op').textContent = s < 0 ? '−' : '+';\n    [ir, id, ia].forEach(i => { i.value = ''; i.style.borderColor = ''; }); out.className = 'g4-out'; out.innerHTML = L.ask(fmt(b));\n  }\n  function check() {\n    const r = num(ir.value), d = num(id.value), okR = r !== null && d !== null && d > 0 && d < 10 && r % 10 === 0 && r + s * d === b, okA = num(ia.value) === a * b;\n    [ir, id].forEach(i => { i.style.borderColor = okR ? '#22c55e' : '#f43f5e'; }); ia.style.borderColor = okA ? '#22c55e' : '#f43f5e';\n    out.className = 'g4-out ' + (okR && okA ? 'good' : 'bad');\n    out.innerHTML = !okR ? L.badR(fmt(b)) : !okA ? L.badA(fmt(a * r), fmt(a * d), s < 0) : L.good(fmt(a * r) + (s < 0 ? ' − ' : ' + ') + fmt(a * d) + ' = ' + fmt(a * b));\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"ask\":{\"__fn\":\"b => `Watter ronde getal is naby aan ${b}?`\"},\"badR\":{\"__fn\":\"b => `Die twee boonste blokkies moet saam ${b} maak. Kies 'n ronde getal naby aan ${b}, en dan die verskil.`\"},\"badA\":{\"__fn\":\"(x, y, m) => `Die plan is reg. Werk nou ${x} ${m ? '−' : '+'} ${y} uit.`\"},\"good\":{\"__fn\":\"s => `Reg! ${s}`\"}}), document.getElementById('g6-s1002')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Soek pare wat 'n ronde getal maak: 2 × 5 = 10, 4 × 25 = 100 en 8 × 125 = 1 000. Vermenigvuldig hulle eerste.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Vul die ontbrekende getal in: 47 × 99 = 47 × 100 − □",
     "answer": "47",
     "topic": "Slim vermenigvuldig"
    },
    {
     "type": "mc",
     "text": "Watter een het dieselfde antwoord as 25 × 48?",
     "options": [
      "25 × 24",
      "30 × 43",
      "50 × 24",
      "50 × 96"
     ],
     "answer": 2,
     "topic": "Slim vermenigvuldig"
    },
    {
     "type": "input",
     "text": "Bereken: 326 × 101",
     "answer": "32 926",
     "topic": "Slim vermenigvuldig"
    },
    {
     "type": "input",
     "text": "Bereken: 75 × 198",
     "answer": "14 850",
     "topic": "Slim vermenigvuldig"
    },
    {
     "type": "input",
     "text": "Bereken: 64 × 125",
     "answer": "8 000",
     "topic": "Slim vermenigvuldig"
    },
    {
     "type": "input",
     "text": "Gebruik 35 = 5 × 7 om 243 × 35 te bereken.",
     "answer": "8 505",
     "topic": "Slim vermenigvuldig"
    },
    {
     "type": "mc",
     "text": "Thandi wil 48 × 99 uitwerk. Thandi skryf 48 × 100 − 1. Wat moet Thandi verander?",
     "options": [
      "Trek 99 af.",
      "Trek 48 af en nie 1 nie.",
      "Tel 1 by en moenie 1 aftrek nie.",
      "Gebruik 48 × 90."
     ],
     "answer": 1,
     "topic": "Slim vermenigvuldig"
    },
    {
     "type": "input",
     "text": "'n Boer het 4 boorde. Elke boord het 25 rye met 16 bome in 'n ry. Hoeveel bome is daar altesaam?",
     "answer": "1 600",
     "topic": "Slim vermenigvuldig"
    }
   ]
  },
  {
   "id": 1003,
   "chapter": 10,
   "name": "Verhouding",
   "fullName": "Vergelyk en verdeel met verhouding",
   "lesson": {
    "heading": "Vergelyk en verdeel met verhouding",
    "sub": "Hoofstuk 10 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/cool-drink.webp\" srcset=\"/assets/stickers/cool-drink@2x.webp 2x\" alt=\"\"><p>Om 'n koeldrank te maak, meng jy 1 koppie sap met 4 koppies water. Vir 'n partytjie het jy baie meer nodig, maar dit moet <strong>dieselfde proe</strong>. 'n <strong>Verhouding</strong> help jou.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Wat is 'n verhouding?</div><p>'n Verhouding vergelyk twee hoeveelhede van <strong>dieselfde soort</strong>. Dit sê: <strong>vir elke</strong> …<svg viewBox=\"0 0 390 36\" style=\"width:448.49999999999994px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><circle cx=\"14\" cy=\"18\" r=\"10\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"18\" r=\"10\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"53\" y=\"9\" width=\"18\" height=\"18\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"77\" y=\"9\" width=\"18\" height=\"18\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"101\" y=\"9\" width=\"18\" height=\"18\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"2\" y=\"3\" width=\"120\" height=\"30\" rx=\"6\" fill=\"none\" stroke=\"currentColor\" stroke-dasharray=\"4 3\"/><circle cx=\"146\" cy=\"18\" r=\"10\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"170\" cy=\"18\" r=\"10\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"185\" y=\"9\" width=\"18\" height=\"18\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"209\" y=\"9\" width=\"18\" height=\"18\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"233\" y=\"9\" width=\"18\" height=\"18\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"134\" y=\"3\" width=\"120\" height=\"30\" rx=\"6\" fill=\"none\" stroke=\"currentColor\" stroke-dasharray=\"4 3\"/><circle cx=\"278\" cy=\"18\" r=\"10\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"302\" cy=\"18\" r=\"10\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"317\" y=\"9\" width=\"18\" height=\"18\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"341\" y=\"9\" width=\"18\" height=\"18\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"365\" y=\"9\" width=\"18\" height=\"18\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"266\" y=\"3\" width=\"120\" height=\"30\" rx=\"6\" fill=\"none\" stroke=\"currentColor\" stroke-dasharray=\"4 3\"/></svg>Vir elke 2 ronde krale is daar 3 vierkantige krale. Die verhouding van rond tot vierkantig is <span class=\"math\">2 : 3</span>. Ons sê “2 tot 3”.<br>Daar is altesaam 6 ronde en 9 vierkantige krale. <span class=\"math\">6 : 9</span> en <span class=\"math\">2 : 3</span> is gelyke verhoudings: albei getalle is met 3 vermenigvuldig.<br>Die <strong>volgorde</strong> is belangrik: vierkantig tot rond is 3 : 2.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Dieselfde smaak</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Sap tot water is 1 : 4.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Jy het 6 koppies sap. Dit is 6 keer soveel sap.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Jy het ook 6 keer soveel water nodig: 6 × 4 = 24 koppies.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Verdeel R350 in die verhouding 3 : 4</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Daar is 3 + 4 = 7 gelyke dele.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Een deel is R350 ÷ 7 = R50.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Die aandele is 3 × R50 = R150 en 4 × R50 = R200.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Toets: R150 + R200 = R350</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Skryf 'n verhouding met kleiner getalle</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n Boks het 15 blou krale en 25 wit krale. Die verhouding van blou tot wit is 15 : 25.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Jy mag albei getalle deur dieselfde getal <strong>deel</strong>: <span class=\"math\">15 ÷ 5 = 3</span> en <span class=\"math\">25 ÷ 5 = 5</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>So 15 : 25 is gelyk aan <strong>3 : 5</strong>. Geen heelgetal groter as 1 deel in albei 3 en 5 nie, so dit is die kleinste heelgetalle.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Watter mengsel is soeter?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Mengsel P het 1 koppie stroop en 3 koppies water. Mengsel Q het 2 koppies stroop en 5 koppies water.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Maak die stroop dieselfde. Verdubbel Mengsel P: 2 koppies stroop en 6 koppies water.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Vir dieselfde 2 koppies stroop het Mengsel Q minder water (5 en nie 6 nie). So <strong>Mengsel Q</strong> is soeter.</span></div></div><div class=\"g4-sim\" id=\"g6-s1003\"><h4>🎮 Regverdige aandele</h4><p class=\"how\">Verdeel die krale in die gegewe verhouding.</p><p data-k=\"task\" style=\"font-size:19px;margin:6px 0\"></p><div data-k=\"pic\"></div><div style=\"display:flex;align-items:center;gap:8px;margin:5px 0;font-size:18px\"><span style=\"flex:1;max-width:210px\">Aantal dele</span><input class=\"g4-input\" data-k=\"n\" inputmode=\"numeric\" aria-label=\"Aantal dele\" style=\"width:84px;padding:8px 6px;text-align:center\"></div><div style=\"display:flex;align-items:center;gap:8px;margin:5px 0;font-size:18px\"><span style=\"flex:1;max-width:210px\">Krale in een deel</span><input class=\"g4-input\" data-k=\"one\" inputmode=\"numeric\" aria-label=\"Krale in een deel\" style=\"width:84px;padding:8px 6px;text-align:center\"></div><div style=\"display:flex;align-items:center;gap:8px;margin:5px 0;font-size:18px\"><span style=\"flex:1;max-width:210px\">Ronde krale</span><input class=\"g4-input\" data-k=\"a\" inputmode=\"numeric\" aria-label=\"Ronde krale\" style=\"width:84px;padding:8px 6px;text-align:center\"></div><div style=\"display:flex;align-items:center;gap:8px;margin:5px 0;font-size:18px\"><span style=\"flex:1;max-width:210px\">Vierkantige krale</span><input class=\"g4-input\" data-k=\"b\" inputmode=\"numeric\" aria-label=\"Vierkantige krale\" style=\"width:84px;padding:8px 6px;text-align:center\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const pic = q(root, 'pic'), task = q(root, 'task'), out = q(root, 'out'), I = ['n', 'one', 'a', 'b'].map(k => q(root, k)); let a = 1, b = 2, u = 3;\n  const gcd = (x, y) => y ? gcd(y, x % y) : x;\n  function fresh() {\n    do { a = rnd(1, 7); b = rnd(1, 7); } while (a === b || gcd(a, b) > 1); u = rnd(3, 12); if (rnd(0, 2) === 0) u = rnd(2, 9) * 10;\n    task.innerHTML = L.task((a + b) * u, a, b); pic.innerHTML = L.beads(a, b, 1); I.forEach(i => { i.value = ''; i.style.borderColor = ''; }); out.className = 'g4-out'; out.innerHTML = L.ask(a, b);\n  }\n  function check() {\n    const want = [a + b, u, a * u, b * u]; let first = -1; I.forEach((i, j) => { const ok = num(i.value) === want[j]; i.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = j; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.good(a * u, b * u, (a + b) * u) : L.bad(first, a, b, (a + b) * u);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"beads\":{\"__fn\":\"function (a, b, groups) {\\n  let x = 14, g = '';\\n  for (let k = 0; k < groups; k++) { const x0 = x - 12; for (let i = 0; i < a + b; i++) { g += i < a ? '<circle cx=\\\"' + x + '\\\" cy=\\\"18\\\" r=\\\"10\\\" fill=\\\"#f59e0b\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1.5\\\"/>' : '<rect x=\\\"' + (x - 9) + '\\\" y=\\\"9\\\" width=\\\"18\\\" height=\\\"18\\\" fill=\\\"#38bdf8\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1.5\\\"/>'; x += 24; } if (groups > 1) g += '<rect x=\\\"' + x0 + '\\\" y=\\\"3\\\" width=\\\"' + (x - x0 - 12) + '\\\" height=\\\"30\\\" rx=\\\"6\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-dasharray=\\\"4 3\\\"/>'; x += 12; }\\n  return '<svg viewBox=\\\"0 0 ' + (x - 20) + ' 36\\\" style=\\\"width:' + (x - 20) * 1.15 + 'px;max-width:100%;display:block;margin:8px 0\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\n}\"},\"task\":{\"__fn\":\"(N, a, b) => `Daar is <b>${N}</b> krale. Rond tot vierkantig is <b>${a} : ${b}</b>.`\"},\"ask\":{\"__fn\":\"(a, b) => `Vir elke ${a} ronde is daar ${b} vierkantige. Hoeveel dele is dit altesaam?`\"},\"good\":{\"__fn\":\"(x, y, N) => `Reg! Toets: ${x} + ${y} = ${N}`\"},\"bad\":{\"__fn\":\"(i, a, b, N) => [`Tel die dele bymekaar: ${a} + ${b}.`, `Deel die krale deur die aantal dele: ${N} ÷ ${a + b}.`, `Die ronde krale kry ${a} ${a > 1 ? 'dele' : 'deel'}. Vermenigvuldig ${a} met die grootte van een deel.`, `Die vierkantige krale kry ${b} ${b > 1 ? 'dele' : 'deel'}. Vermenigvuldig ${b} met die grootte van een deel.`][i]\"}}), document.getElementById('g6-s1003')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Verhouding gaan oor vermenigvuldig, nie oor bytel nie. As 2 : 3 verander na 4 : □, is die antwoord 6 (× 2), nie 5 (+ 2) nie.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Wat is die verhouding van ronde krale tot vierkantige krale?<svg viewBox=\"0 0 126 36\" style=\"width:144.89999999999998px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><circle cx=\"14\" cy=\"18\" r=\"10\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"38\" cy=\"18\" r=\"10\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"62\" cy=\"18\" r=\"10\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"77\" y=\"9\" width=\"18\" height=\"18\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"101\" y=\"9\" width=\"18\" height=\"18\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>",
     "options": [
      "5 : 2",
      "3 : 2",
      "2 : 3",
      "3 : 5"
     ],
     "answer": 1,
     "topic": "Verhouding"
    },
    {
     "type": "input",
     "text": "'n Drankie het 4 koppies water vir elke 1 koppie sap. Hoeveel koppies water het jy vir 3 koppies sap nodig?",
     "answer": "12",
     "topic": "Verhouding"
    },
    {
     "type": "mc",
     "text": "'n Boks het 12 rooi penne en 8 groen penne. Watter verhouding van rooi tot groen is gelyk hieraan?",
     "options": [
      "3 : 2",
      "12 : 20",
      "4 : 3",
      "2 : 3"
     ],
     "answer": 0,
     "topic": "Verhouding"
    },
    {
     "type": "input",
     "text": "Die verhouding van seuns tot meisies in 'n koor is 4 : 5. Daar is 20 meisies. Hoeveel seuns is daar?",
     "answer": "16",
     "topic": "Verhouding"
    },
    {
     "type": "input",
     "text": "Twee vriende verdeel 24 lekkers in die verhouding 1 : 3. Hoeveel lekkers is in die groter aandeel?",
     "answer": "18",
     "topic": "Verhouding"
    },
    {
     "type": "mc",
     "text": "Mengsel A het 2 koppies stroop en 5 koppies water. Mengsel B het 3 koppies stroop en 10 koppies water. Watter mengsel is soeter?",
     "options": [
      "Ons kan nie weet nie.",
      "Mengsel B",
      "Hulle is ewe soet.",
      "Mengsel A"
     ],
     "answer": 3,
     "topic": "Verhouding"
    },
    {
     "type": "input",
     "text": "Verdeel R420 in die verhouding 3 : 4. Hoeveel is die kleiner aandeel?",
     "answer": "R180",
     "altAnswers": [
      "180"
     ],
     "topic": "Verhouding"
    },
    {
     "type": "input",
     "text": "Naledi werk 5 uur en Pieter werk 3 uur. Saam verdien hulle R640. Hulle verdeel dit regverdig. Hoeveel moet Naledi kry?",
     "answer": "R400",
     "altAnswers": [
      "400"
     ],
     "topic": "Verhouding"
    }
   ]
  },
  {
   "id": 1004,
   "chapter": 10,
   "name": "Koers",
   "fullName": "Koers: hoeveel vir een?",
   "lesson": {
    "heading": "Koers: hoeveel vir een?",
    "sub": "Hoofstuk 10 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/tomato.webp\" srcset=\"/assets/stickers/tomato@2x.webp 2x\" alt=\"\"><p>Tamaties kos R24 <strong>per</strong> kilogram. 'n Taxi ry 80 km <strong>per</strong> uur. Die woord “per” beteken “vir elke een”. Dit is <strong>koerse</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Koers</div><p>'n Koers vergelyk twee hoeveelhede van <strong>verskillende soorte</strong>, soos rand en kilogram, of kilometer en uur.<br>Om 'n koersprobleem op te los, <strong>vind eers 1</strong>:<br>deel om die hoeveelheid vir 1 te vind, en vermenigvuldig dan.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 6 penne kos R54. Wat kos 15 penne?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>1 pen: R54 ÷ 6 = R9</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>15 penne: 15 × R9 = R135</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Wat is die beter koop: 4 broodrolletjies vir R28 of 6 vir R36?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>4 rolletjies: R28 ÷ 4 = R7 per rolletjie</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>6 rolletjies: R36 ÷ 6 = R6 per rolletjie</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Die pak van 6 is goedkoper per rolletjie.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Hoeveel, of hoe lank? Deel deur die hoeveelheid vir 1</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n Masjien maak 36 bottels vol in 4 minute. In 1 minuut maak dit <span class=\"math\">36 ÷ 4 = 9</span> bottels vol.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Hoe lank neem dit om 90 bottels vol te maak? Kyk hoeveel keer 9 in 90 ingaan: <span class=\"math\">90 ÷ 9 = 10</span> minute.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>3 koeke kos R36, so 1 koek kos R12. Met R84 kan jy <span class=\"math\">84 ÷ 12 = 7</span> koeke koop.</span></div></div><div class=\"g4-sim\" id=\"g6-s1004\"><h4>🎮 Vind eers een</h4><p class=\"how\">Werk die hoeveelheid vir 1 uit. Gebruik dit dan.</p><p data-k=\"story\" style=\"font-size:19px;margin:6px 0\"></p><div style=\"display:flex;align-items:center;gap:8px;margin:6px 0;font-size:18px\"><span data-k=\"l1\" style=\"flex:1;max-width:210px\"></span><input class=\"g4-input\" data-k=\"one\" inputmode=\"numeric\" aria-label=\"hoeveelheid vir 1\" style=\"width:100px;padding:8px 6px;text-align:center\"></div><div style=\"display:flex;align-items:center;gap:8px;margin:6px 0;font-size:18px\"><span data-k=\"lm\" style=\"flex:1;max-width:210px\"></span><input class=\"g4-input\" data-k=\"many\" inputmode=\"numeric\" aria-label=\"hoeveelheid vir baie\" style=\"width:100px;padding:8px 6px;text-align:center\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const story = q(root, 'story'), out = q(root, 'out'), i1 = q(root, 'one'), im = q(root, 'many'); let k = 0, n = 4, r = 9, m = 10, last = -1;\n  function fresh() {\n    do k = rnd(0, 4); while (k === last); last = k; r = [rnd(6, 45), rnd(12, 25), rnd(6, 11) * 10, rnd(6, 24), rnd(35, 95)][k]; n = rnd(3, k === 2 ? 6 : 12); do m = k === 2 ? rnd(2, 12) : rnd(5, 30); while (m === n);\n    story.innerHTML = L.story(k, n, fmt(n * r), m); q(root, 'l1').innerHTML = L.one(k); q(root, 'lm').innerHTML = L.many(k, m);\n    [i1, im].forEach(i => { i.value = ''; i.style.borderColor = ''; }); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const v = i => num(i.value.replace(/^\\s*R/i, '')), a = v(i1) === r, b = v(im) === r * m; i1.style.borderColor = a ? '#22c55e' : '#f43f5e'; im.style.borderColor = b ? '#22c55e' : '#f43f5e';\n    out.className = 'g4-out ' + (a && b ? 'good' : 'bad'); out.innerHTML = a && b ? L.good(m, r, fmt(m * r)) : !a ? L.bad1(fmt(n * r), n) : L.badM(r, m);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"story\":{\"__fn\":\"(k, n, t, m) => [`${n} notaboeke kos R${t}. Wat kos ${m} notaboeke?`, `${n} sakke rys het 'n massa van ${t} kg. Wat is die massa van ${m} sakke?`, `'n Motor ry ${t} km in ${n} uur teen dieselfde spoed. Hoe ver ry dit in ${m} uur?`, `'n Kraan gee ${t} liter water in ${n} minute. Hoeveel liter gee dit in ${m} minute?`, `'n Werker verdien R${t} vir ${n} uur. Wat verdien die werker vir ${m} uur?`][k]\"},\"one\":{\"__fn\":\"k => ['1 notaboek (R)', '1 sak (kg)', '1 uur (km)', '1 minuut (liter)', '1 uur (R)'][k]\"},\"many\":{\"__fn\":\"(k, m) => [m + ' notaboeke (R)', m + ' sakke (kg)', m + ' uur (km)', m + ' minute (liter)', m + ' uur (R)'][k]\"},\"ask\":\"Deel eers om die hoeveelheid vir 1 te vind.\",\"good\":{\"__fn\":\"(m, r, t) => `Reg! ${m} × ${r} = ${t}`\"},\"bad1\":{\"__fn\":\"(t, n) => `Om 1 te vind, verdeel jy die totaal gelykop: ${t} ÷ ${n}.`\"},\"badM\":{\"__fn\":\"(r, m) => `${r} vir een is reg. Vermenigvuldig nou: ${m} × ${r}.`\"}}), document.getElementById('g6-s1004')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Kyk in 'n winkel na die prys per kilogram of per liter op die rak. Die grootste pak is nie altyd die goedkoopste per kilogram nie.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Een brood kos R18. Wat kos 7 brode?",
     "answer": "R126",
     "altAnswers": [
      "126"
     ],
     "topic": "Koers"
    },
    {
     "type": "input",
     "text": "'n Motor ry 320 km in 4 uur. Hoeveel kilometer ry dit per uur?",
     "answer": "80",
     "altAnswers": [
      "80 km"
     ],
     "topic": "Koers"
    },
    {
     "type": "input",
     "text": "Die massa van 15 gelyke sakke mieliemeel is 375 kg. Wat is die massa van 1 sak in kg?",
     "answer": "25",
     "altAnswers": [
      "25 kg"
     ],
     "topic": "Koers"
    },
    {
     "type": "input",
     "text": "8 potlode kos R56. Wat kos 20 van hierdie potlode?",
     "answer": "R140",
     "altAnswers": [
      "140"
     ],
     "topic": "Koers"
    },
    {
     "type": "input",
     "text": "'n Kraan gee 45 liter in 5 minute. Hoeveel liter gee dit in 12 minute?",
     "answer": "108",
     "topic": "Koers"
    },
    {
     "type": "mc",
     "text": "Watter sak rys is die goedkoopste per kilogram?",
     "options": [
      "2 kg vir R46",
      "5 kg vir R100",
      "10 kg vir R190",
      "1 kg vir R25"
     ],
     "answer": 2,
     "topic": "Koers"
    },
    {
     "type": "input",
     "text": "'n Drukker druk 24 bladsye in 3 minute. Hoeveel minute neem dit om 120 bladsye te druk?",
     "answer": "15",
     "topic": "Koers"
    },
    {
     "type": "input",
     "text": "16 stoele kos R7 200. Hoeveel kos 124 van dieselfde stoele?",
     "answer": "R55 800",
     "altAnswers": [
      "55 800"
     ],
     "topic": "Koers"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 10,
  "chapterName": "Vermenigvuldiging, Verhouding en Koers",
  "topics": [
   {
    "name": "Lang vermenigvuldiging",
    "questions": [
     {
      "num": "1",
      "text": "Bereken in kolomme.",
      "parts": [
       {
        "label": "a)",
        "text": "1 432 × 231",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "2 607 × 408",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "5 290 × 126",
        "marks": 3
       }
      ]
     },
     {
      "num": "2",
      "text": "Kyk na 3 890 × 212.",
      "parts": [
       {
        "label": "a)",
        "text": "Skat: rond albei getalle af.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Bereken die antwoord.",
        "marks": 3
       }
      ]
     },
     {
      "num": "3",
      "text": "'n Bakkery bak 2 350 brode per dag. Hoeveel brode bak dit in 365 dae?",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 4
       }
      ]
     }
    ]
   },
   {
    "name": "Slim vermenigvuldig",
    "questions": [
     {
      "num": "4",
      "text": "Gebruik 'n slim manier. Wys jou stappe.",
      "parts": [
       {
        "label": "a)",
        "text": "428 × 99",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "84 × 25",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "512 × 105",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "37 × 98",
        "marks": 2
       }
      ]
     },
     {
      "num": "5",
      "text": "Gebruik faktore om 236 × 24 te bereken.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     },
     {
      "num": "6",
      "text": "Is dit waar: 8 × 53 = 8 × 50 + 8 × 3? Verduidelik.",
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
    "name": "Verhouding",
    "questions": [
     {
      "num": "7",
      "text": "'n Resep gebruik meel en melk in die verhouding 3 : 2. Hoeveel koppies melk het jy vir hierdie meel nodig?",
      "parts": [
       {
        "label": "a)",
        "text": "6 koppies",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "15 koppies",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "30 koppies",
        "marks": 1
       }
      ]
     },
     {
      "num": "8",
      "text": "Verdeel 72 albasters in die verhouding 5 : 4.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     },
     {
      "num": "9",
      "text": "Kagiso het 60 plakkers en Anna het 15.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel keer soveel plakkers het Kagiso?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Skryf die verhouding van Kagiso se plakkers tot Anna se plakkers met die kleinste heelgetalle.",
        "marks": 1
       }
      ]
     }
    ]
   },
   {
    "name": "Koers",
    "questions": [
     {
      "num": "10",
      "text": "9 notaboeke kos R117.",
      "parts": [
       {
        "label": "a)",
        "text": "Wat kos 1 notaboek?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Wat kos 25 notaboeke?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "Hoeveel notaboeke kan jy vir R182 koop?",
        "marks": 2
       }
      ]
     },
     {
      "num": "11",
      "text": "'n Hardloper hardloop 1 200 m in 6 minute en hou dieselfde spoed.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoe ver kom die hardloper in 1 minuut?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Hoeveel kilometer in 30 minute?",
        "marks": 2
       }
      ]
     },
     {
      "num": "12",
      "text": "Wat is die beter koop: 3 ℓ melk vir R54 of 5 ℓ melk vir R85? Wys hoekom.",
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
  "chapter": 10,
  "chapterName": "Hoofstuk 10 — Vermenigvuldiging, Verhouding en Koers",
  "topics": [
   {
    "name": "Lang vermenigvuldiging",
    "answers": [
     {
      "num": "Q1a",
      "ans": "330 792",
      "note": "1 432 + 42 960 + 286 400 = 330 792"
     },
     {
      "num": "Q1b",
      "ans": "1 063 656",
      "note": "20 856 + 1 042 800 = 1 063 656"
     },
     {
      "num": "Q1c",
      "ans": "666 540",
      "note": "31 740 + 105 800 + 529 000 = 666 540"
     },
     {
      "num": "Q2a",
      "ans": "800 000",
      "note": "4 000 × 200 = 800 000"
     },
     {
      "num": "Q2b",
      "ans": "824 680",
      "note": "7 780 + 38 900 + 778 000 = 824 680"
     },
     {
      "num": "Q3",
      "ans": "857 750",
      "note": "11 750 + 141 000 + 705 000 = 857 750"
     }
    ]
   },
   {
    "name": "Slim vermenigvuldig",
    "answers": [
     {
      "num": "Q4a",
      "ans": "42 372",
      "note": "42 800 − 428 = 42 372"
     },
     {
      "num": "Q4b",
      "ans": "2 100",
      "note": "42 × 50 = 21 × 100 = 2 100"
     },
     {
      "num": "Q4c",
      "ans": "53 760",
      "note": "51 200 + 2 560 = 53 760"
     },
     {
      "num": "Q4d",
      "ans": "3 626",
      "note": "3 700 − 74 = 3 626"
     },
     {
      "num": "Q5",
      "ans": "5 664",
      "note": "Byvoorbeeld: 236 × 4 = 944; 944 × 6 = 5 664"
     },
     {
      "num": "Q6",
      "ans": "Ja",
      "note": "53 = 50 + 3, so 8 groepe van 53 is 400 + 24 = 424"
     }
    ]
   },
   {
    "name": "Verhouding",
    "answers": [
     {
      "num": "Q7a",
      "ans": "4",
      "note": ""
     },
     {
      "num": "Q7b",
      "ans": "10",
      "note": ""
     },
     {
      "num": "Q7c",
      "ans": "20",
      "note": ""
     },
     {
      "num": "Q8",
      "ans": "40; 32",
      "note": "72 ÷ 9 = 8; 5 × 8 = 40; 4 × 8 = 32"
     },
     {
      "num": "Q9a",
      "ans": "4",
      "note": "60 ÷ 15 = 4"
     },
     {
      "num": "Q9b",
      "ans": "4 : 1",
      "note": ""
     }
    ]
   },
   {
    "name": "Koers",
    "answers": [
     {
      "num": "Q10a",
      "ans": "R13",
      "note": "117 ÷ 9 = 13"
     },
     {
      "num": "Q10b",
      "ans": "R325",
      "note": "25 × 13 = 325"
     },
     {
      "num": "Q10c",
      "ans": "14",
      "note": "182 ÷ 13 = 14"
     },
     {
      "num": "Q11a",
      "ans": "200 m",
      "note": "1 200 ÷ 6 = 200"
     },
     {
      "num": "Q11b",
      "ans": "6 km",
      "note": "30 × 200 = 6 000 m"
     },
     {
      "num": "Q12",
      "ans": "5 ℓ",
      "note": "R54 ÷ 3 = R18 per liter; R85 ÷ 5 = R17 per liter"
     }
    ]
   }
  ]
 }
});
