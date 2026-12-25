// Math Magician — Grade 7, Chapter 20 (Datahantering) — Afrikaans
// Generated from one bilingual source (scripts/math-gr7/gen_ch20.js); edit both languages there.
MathMagician.registerChapter(20, {
 "topics": [
  {
   "id": 2001,
   "chapter": 20,
   "name": "Versamel data",
   "fullName": "Vrae, steekproewe en vraelyste",
   "lesson": {
    "heading": "Vrae, steekproewe en vraelyste",
    "sub": "Hoofstuk 20 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/bee.webp\" srcset=\"/assets/stickers/bee@2x.webp 2x\" alt=\"\"><p>'n Byeboer wil weet of die heuning reg is. Hulle proe nie elke fles nie: hulle proe een lepel uit 'n paar korwe. Dit is 'n <strong>steekproef</strong>. In datahantering doen jy dikwels dieselfde: vra sommige mense om iets oor almal uit te vind.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Populasie en steekproef</div><p><strong>Populasie:</strong> almal of alles waaroor jy iets wil weet<br><strong>Steekproef:</strong> die deel van die populasie wat jy regtig vra of meet<br>'n Goeie steekproef is <strong>groot genoeg</strong> en <strong>regverdig</strong>: almal het dieselfde kans om gekies te word. Anders is die steekproef <strong>bevooroordeeld</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Goeie vrae op 'n vraelys</div><p><strong>Ja/nee:</strong> Het jy 'n troeteldier? ☐ ja ☐ nee<br><strong>Meerkeuse:</strong> Hoe lank lees jy elke dag? ☐ 0 tot 15 min ☐ 16 tot 30 min ☐ meer as 30 min<br>Die keuses mag nie oorvleuel nie, daar moet een vir almal wees, en die vraag mag mense nie na 'n antwoord druk nie.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Maak 'n vraag beter</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Swak: “Dink jy nie ook sokker is die beste sport nie?” Dit druk jou om ja te sê.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Goed: “Van watter sport hou jy die meeste? ☐ sokker ☐ netbal ☐ rugby ☐ krieket ☐ ander”</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Waar kom data vandaan?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Jy versamel dit self: jy vra, tel of meet.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Iemand anders het dit versamel: koerante, boeke, webwerwe soos dié van Stats SA.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Vra altyd wie dit versamel het, wanneer, en hoekom.</span></div></div><div class=\"g4-sim\" id=\"g7-s2001\"><h4>🎮 Beplan 'n opname</h4><p class=\"how\">Kies die populasie, die beste steekproef en die beste vraag.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const i = rnd(0, 4), r = [rnd(0, 2), rnd(0, 2), rnd(0, 2)]; return { k: i, i, r, w: r.map(v => ((3 - v) % 3 + 1) * 100) }; }\"},\"sel\":{\"__fn\":\"(i, t, opts) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><select class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" style=\\\"width:auto;min-width:92px;padding:8px 4px\\\"><option value=\\\"\\\">?</option>' + opts.map((o, k) => '<option value=\\\"' + (k + 1) + '\\\">' + o + '</option>').join('') + '</select></label>'\"},\"show\":{\"__fn\":\"(d, L) => '<p><strong>' + L.S[d.i][0] + '</strong></p>' + [0, 1, 2].map(j => '<p>' + [0, 1, 2].map(n => (n + 1) + '. ' + L.S[d.i][1 + j][(n + d.r[j]) % 3]).join('<br>') + '</p>' + L.sel(j, L.f(j), ['1', '2', '3'])).join('')\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(3 + i)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(6)\"},\"ask\":\"Oor wie wil jy iets weet?\",\"S\":[[\"Watter kos moet die skool se snoepie verkoop?\",[\"al die leerders van die skool\",\"al die mense in Suid-Afrika\",\"die mense wat in die snoepie werk\"],[\"10 leerders uit elke graad\",\"jou 3 beste maats\",\"net die eerste rugbyspan\"],[\"Watter kos sal jy die meeste koop? (pastei, vrugte, toebroodjie, ander)\",\"Jy hou van pasteie, nè?\",\"Is jy honger?\"]],[\"Hoe kom leerders van 'n skool by die skool?\",[\"al die leerders van die skool\",\"al die taxibestuurders\",\"leerders wat met die bus kom\"],[\"elke 10de naam op die lys van alle leerders\",\"leerders by die bushalte\",\"een leerder uit Graad 1\"],[\"Hoe kom jy skool toe? (stap, motor, taxi, bus, fiets, ander)\",\"Kom jy met die motor of met die taxi?\",\"Hoekom is die bus so sleg?\"]],[\"Hoeveel uur slaap mense in 'n dorp?\",[\"al die mense wat in die dorp woon\",\"al die babas in die dorp\",\"mense wat beddens verkoop\"],[\"200 mense van alle ouderdomme, uit die hele dorp gekies\",\"mense wat middernag rondloop\",\"twee bure\"],[\"Hoe lank slaap jy? (minder as 6 h, 6 tot 8 h, meer as 8 h)\",\"Slaap jy genoeg, soos 'n slim mens?\",\"Hoe lank slaap jy? (4 tot 6 h, 6 tot 8 h)\"]],[\"Moet die biblioteek op Saterdae oop wees?\",[\"almal wat die biblioteek mag gebruik\",\"net die bibliotekarisse\",\"al die boeke in die biblioteek\"],[\"80 lede, gekies deur name te trek\",\"mense wat Maandag om 10:00 in die biblioteek is\",\"die bibliotekaris se familie\"],[\"Sal jy die biblioteek op 'n Saterdag gebruik? (ja, nee)\",\"Is dit nie hartseer dat die biblioteek toe is nie?\",\"Hou jy van boeke?\"]],[\"Hou 'n fabriek se gloeilampe 1 000 uur?\",[\"al die gloeilampe wat die fabriek maak\",\"al die gloeilampe in die wêreld\",\"die werkers in die fabriek\"],[\"50 lampe, lukraak uit baie bokse geneem\",\"die 5 lampe bo in een boks\",\"net die lampe wat mooi lyk\"],[\"Hoeveel uur brand hierdie lamp?\",\"Is dit 'n goeie lamp?\",\"Hoeveel lampe is in 'n boks?\"]]],\"t\":[\"Die populasie\",\"Die beste steekproef\",\"Die beste vraag\",\"Die populasie is almal of alles waaroor jy iets wil weet.\",\"'n Regverdige steekproef is groot genoeg, en almal het dieselfde kans om daarin te wees.\",\"'n Goeie vraag is duidelik, het 'n keuse vir almal en druk jou nie na 'n antwoord nie.\",\"Reg! Nou kan jy jou data versamel.\"]}), document.getElementById('g7-s2001')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>'n Groot steekproef is nie altyd regverdig nie. 1 000 mense by 'n sokkerwedstryd kan jou steeds nie sê wat die hele land se gunstelingsport is nie.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Jy vra 50 van die 900 leerders in 'n skool oor huiswerk. Wat is die populasie?",
     "options": [
      "die 900 leerders",
      "die onderwysers",
      "die huiswerk",
      "die 50 leerders"
     ],
     "answer": 0,
     "topic": "Versamel data"
    },
    {
     "type": "mc",
     "text": "Watter vraag is 'n ja/nee-vraag?",
     "options": [
      "Hoeveel troeteldiere het jy?",
      "Hoe oud is jy?",
      "Wat is jou gunstelingkleur?",
      "Het jy 'n broer?"
     ],
     "answer": 3,
     "topic": "Versamel data"
    },
    {
     "type": "mc",
     "text": "Jy wil weet van watter sport leerders hou. Watter steekproef is die regverdigste?",
     "options": [
      "leerders by 'n rugbywedstryd",
      "jou eie maats",
      "name wat uit elke klas getrek word",
      "die netbalspan"
     ],
     "answer": 2,
     "topic": "Versamel data"
    },
    {
     "type": "mc",
     "text": "'n Vraag het hierdie keuses: ☐ 0 tot 10 ☐ 10 tot 20 ☐ 20 tot 30. Wat is verkeerd?",
     "options": [
      "Niks is verkeerd nie.",
      "Die keuses oorvleuel.",
      "Daar is te min getalle.",
      "Dit is 'n ja/nee-vraag."
     ],
     "answer": 1,
     "topic": "Versamel data"
    },
    {
     "type": "input",
     "text": "'n Skool het 840 leerders. Jy wil 1 uit elke 12 vra. Hoeveel leerders is dit?",
     "answer": "70",
     "topic": "Versamel data"
    },
    {
     "type": "input",
     "text": "In 'n steekproef van 40 leerders stap 10 skool toe. Die skool het 600 leerders. Omtrent hoeveel van hulle stap?",
     "answer": "150",
     "topic": "Versamel data"
    },
    {
     "type": "mc",
     "text": "Hoekom is “Dink jy nie ons wonderlike nuwe park moet oop bly nie?” 'n swak vraag?",
     "options": [
      "Dit is te lank.",
      "Dit druk mense na een antwoord.",
      "Dit het 'n getal in.",
      "Jy kan dit nie beantwoord nie."
     ],
     "answer": 1,
     "topic": "Versamel data"
    },
    {
     "type": "mc",
     "text": "'n Telefoonopname bel mense Dinsdag om 11:00 by die huis en vind dat 80% nie werk het nie. Hoekom kan dit bevooroordeeld wees?",
     "options": [
      "Mense wat werk, is dan nie by die huis nie.",
      "Telefone is duur.",
      "80% is te groot.",
      "Dinsdag is 'n vakansiedag."
     ],
     "answer": 0,
     "topic": "Versamel data"
    }
   ]
  },
  {
   "id": 2002,
   "chapter": 20,
   "name": "Organiseer data",
   "fullName": "Telmerke, tabelle, intervalle en stam-en-blaar-diagramme",
   "lesson": {
    "heading": "Telmerke, tabelle, intervalle en stam-en-blaar-diagramme",
    "sub": "Hoofstuk 20 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/pea-pod.webp\" srcset=\"/assets/stickers/pea-pod@2x.webp 2x\" alt=\"\"><p>Hier is 'n klas se punte: 34, 27, 41, 35, 28, 19, 34, 46, 22, 30, 34, 25. Kan jy dadelik sien hoe die klas gevaar het? Nie regtig nie. Ons moet eers die data <strong>organiseer</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Stam-en-blaar-diagram</div><p><table style=\"border-collapse:collapse;margin:8px auto;font-size:18px\"><tr><th style=\"padding:4px 12px;border-right:2.5px solid currentColor;border-bottom:1.5px solid currentColor\">Stam</th><th style=\"padding:4px 12px;text-align:left;border-bottom:1.5px solid currentColor\">Blare</th></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">1</td><td style=\"padding:3px 12px\">9</td></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">2</td><td style=\"padding:3px 12px\">2&nbsp;&nbsp;5&nbsp;&nbsp;7&nbsp;&nbsp;8</td></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">3</td><td style=\"padding:3px 12px\">0&nbsp;&nbsp;4&nbsp;&nbsp;4&nbsp;&nbsp;4&nbsp;&nbsp;5</td></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">4</td><td style=\"padding:3px 12px\">1&nbsp;&nbsp;6</td></tr></table>Die <strong>stam</strong> is die tienesyfer en die <strong>blaar</strong> is die ene-syfer. 2 | 7 beteken 27.<br>Die blare staan in volgorde van klein na groot. Elke getal word geskryf, ook as dit herhaal: 34 is drie keer daar.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Groepeer in intervalle</div><p><div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Punt</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">Telmerke</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">Frekwensie</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">10–19</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\"><svg viewBox=\"0 0 13 28\" style=\"height:26px;vertical-align:middle\" role=\"img\" aria-hidden=\"true\"><path d=\"M4 3 V25 \" stroke=\"currentColor\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/></svg></td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">1</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">20–29</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\"><svg viewBox=\"0 0 34 28\" style=\"height:26px;vertical-align:middle\" role=\"img\" aria-hidden=\"true\"><path d=\"M4 3 V25 M11 3 V25 M18 3 V25 M25 3 V25 \" stroke=\"currentColor\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/></svg></td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">4</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">30–39</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\"><svg viewBox=\"0 0 42 28\" style=\"height:26px;vertical-align:middle\" role=\"img\" aria-hidden=\"true\"><path d=\"M4 3 V25 M11 3 V25 M18 3 V25 M25 3 V25 M0 22 L30 6 \" stroke=\"currentColor\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/></svg></td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">5</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">40–49</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\"><svg viewBox=\"0 0 20 28\" style=\"height:26px;vertical-align:middle\" role=\"img\" aria-hidden=\"true\"><path d=\"M4 3 V25 M11 3 V25 \" stroke=\"currentColor\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/></svg></td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">2</td></tr></table></div><strong>Frekwensie</strong> is hoeveel daar is. Die intervalle is ewe groot en oorvleuel nie.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Maak 'n stam-en-blaar-diagram</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Vind die kleinste en die grootste getal: 19 en 46. Die stamme is 1, 2, 3 en 4.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Gaan deur die lys en skryf elke blaar langs sy stam.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Sit die blare in volgorde.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Tel hulle: 1 + 4 + 5 + 2 = 12 ✓</span></div></div><div class=\"g4-sim\" id=\"g7-s2002\"><h4>🎮 Sorteer die punte</h4><p class=\"how\">Hoeveel punte val in elke interval?</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const A = Array.from({ length: 14 }, () => rnd(10, 49)), c = [1, 2, 3, 4].map(s => A.filter(v => Math.floor(v / 10) === s).length); return { k: A + '', A, w: c.map(v => v * 100) }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"stem\":{\"__fn\":\"function (A, h) {\\n  const S = A.map(v => Math.floor(v / 10)), lo = Math.min(...S), hi = Math.max(...S), R = []; for (let s = lo; s <= hi; s++) R.push([s, A.filter(v => Math.floor(v / 10) === s).sort((a, b) => a - b).map(v => v % 10).join('&nbsp;&nbsp;')]);\\n  return '<table style=\\\"border-collapse:collapse;margin:8px auto;font-size:18px\\\"><tr><th style=\\\"padding:4px 12px;border-right:2.5px solid currentColor;border-bottom:1.5px solid currentColor\\\">' + h[0] + '</th><th style=\\\"padding:4px 12px;text-align:left;border-bottom:1.5px solid currentColor\\\">' + h[1] + '</th></tr>' + R.map(r => '<tr><td style=\\\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\\\">' + r[0] + '</td><td style=\\\"padding:3px 12px\\\">' + r[1] + '</td></tr>').join('') + '</table>';\\n}\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\" style=\\\"font-size:22px;line-height:1.5\\\">' + d.A.join(', ') + '</div>' + [1, 2, 3, 4].map(s => L.inp(s - 1, s + '0–' + s + '9')).join('')\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(0, (i + 1) + '0', (i + 1) + '9')\"},\"ok\":{\"__fn\":\"(d, L) => L.f(1) + L.stem(d.A, L.h)\"},\"ask\":\"Trek elke getal dood wanneer jy dit getel het. Daar is 14.\",\"h\":[\"Stam\",\"Blare\"],\"t\":[\"Tel weer: hoeveel getalle is van {0} tot {1}? Saam het jy 14 nodig.\",\"Reg! Dit is die stam-en-blaar-diagram:\"]}), document.getElementById('g7-s2002')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Tel aan die einde. As daar 12 getalle in die lys was, moet daar 12 blare wees en moet die frekwensies saam 12 wees.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Watter getal wys hierdie telmerke? <svg viewBox=\"0 0 99 28\" style=\"height:26px;vertical-align:middle\" role=\"img\" aria-hidden=\"true\"><path d=\"M4 3 V25 M11 3 V25 M18 3 V25 M25 3 V25 M0 22 L30 6 M40 3 V25 M47 3 V25 M54 3 V25 M61 3 V25 M36 22 L66 6 M76 3 V25 M83 3 V25 M90 3 V25 \" stroke=\"currentColor\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/></svg>",
     "answer": "13",
     "topic": "Organiseer data"
    },
    {
     "type": "mc",
     "text": "Wat beteken 6 | 4 in 'n stam-en-blaar-diagram?",
     "options": [
      "10",
      "24",
      "46",
      "64"
     ],
     "answer": 3,
     "topic": "Organiseer data"
    },
    {
     "type": "input",
     "text": "Hoeveel getalle is in hierdie diagram?<table style=\"border-collapse:collapse;margin:8px auto;font-size:18px\"><tr><th style=\"padding:4px 12px;border-right:2.5px solid currentColor;border-bottom:1.5px solid currentColor\">Stam</th><th style=\"padding:4px 12px;text-align:left;border-bottom:1.5px solid currentColor\">Blare</th></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">4</td><td style=\"padding:3px 12px\">3&nbsp;&nbsp;7&nbsp;&nbsp;9</td></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">5</td><td style=\"padding:3px 12px\">2&nbsp;&nbsp;2&nbsp;&nbsp;2&nbsp;&nbsp;5&nbsp;&nbsp;8</td></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">6</td><td style=\"padding:3px 12px\">1&nbsp;&nbsp;6</td></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">7</td><td style=\"padding:3px 12px\">0</td></tr></table>",
     "answer": "11",
     "topic": "Organiseer data"
    },
    {
     "type": "input",
     "text": "Wat is die grootste getal in die diagram?<table style=\"border-collapse:collapse;margin:8px auto;font-size:18px\"><tr><th style=\"padding:4px 12px;border-right:2.5px solid currentColor;border-bottom:1.5px solid currentColor\">Stam</th><th style=\"padding:4px 12px;text-align:left;border-bottom:1.5px solid currentColor\">Blare</th></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">4</td><td style=\"padding:3px 12px\">3&nbsp;&nbsp;7&nbsp;&nbsp;9</td></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">5</td><td style=\"padding:3px 12px\">2&nbsp;&nbsp;2&nbsp;&nbsp;2&nbsp;&nbsp;5&nbsp;&nbsp;8</td></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">6</td><td style=\"padding:3px 12px\">1&nbsp;&nbsp;6</td></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">7</td><td style=\"padding:3px 12px\">0</td></tr></table>",
     "answer": "70",
     "topic": "Organiseer data"
    },
    {
     "type": "mc",
     "text": "In watter interval hoort 30?",
     "options": [
      "20–29",
      "10–19",
      "30–39",
      "40–49"
     ],
     "answer": 2,
     "topic": "Organiseer data"
    },
    {
     "type": "input",
     "text": "'n Frekwensietabel wys 4, 9, 12 en 6, en een ry ontbreek. Daar is 40 leerders. Wat is die ontbrekende frekwensie?",
     "answer": "9",
     "topic": "Organiseer data"
    },
    {
     "type": "mc",
     "text": "Wat kan jy in 'n stam-en-blaar-diagram sien, maar nie in 'n tabel met intervalle nie?",
     "options": [
      "die grootste groep",
      "die getal leerders",
      "elke enkele getal",
      "hoeveel daar is"
     ],
     "answer": 2,
     "topic": "Organiseer data"
    },
    {
     "type": "input",
     "text": "Jy groepeer punte van 0 tot 99 in gelyke intervalle wat met 0–19 begin. Hoeveel intervalle het jy nodig?",
     "answer": "5",
     "topic": "Organiseer data"
    }
   ]
  },
  {
   "id": 2003,
   "chapter": 20,
   "name": "Gemiddelde, mediaan, modus",
   "fullName": "Som data op: gemiddelde, mediaan, modus en variasiewydte",
   "lesson": {
    "heading": "Som data op: gemiddelde, mediaan, modus en variasiewydte",
    "sub": "Hoofstuk 20 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/giraffe.webp\" srcset=\"/assets/stickers/giraffe@2x.webp 2x\" alt=\"\"><p>Hoe hoog is 'n kameelperd? Jy kan nie met 'n lys van 500 hoogtes antwoord nie. Mense wil <strong>een getal</strong> hê wat almal beskryf. Daar is drie sulke getalle, en elkeen vertel 'n ander storie.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Drie soorte gemiddeldes en die verspreiding</div><p>Data: 4; 9; 5; 4; 8<br><strong>Gemiddelde:</strong> tel alles op en deel deur hoeveel daar is: (4 + 9 + 5 + 4 + 8) ÷ 5 = 30 ÷ 5 = 6<br><strong>Mediaan:</strong> die middelste getal <em>in volgorde</em>: 4; 4; <strong>5</strong>; 8; 9<br><strong>Modus:</strong> die getal wat die meeste voorkom: 4<br><strong>Variasiewydte:</strong> grootste − kleinste: 9 − 4 = 5. Dit wys hoe ver die data versprei is.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Twee getalle in die middel</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>3; 7; 8; 12; 13; 20</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Daar is 6 getalle, so daar is twee in die middel: 8 en 12.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Die mediaan is halfpad tussen hulle: (8 + 12) ÷ 2 = 10</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Geen modus, of meer as een</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>2; 5; 9 het geen modus nie: elke getal kom een keer voor.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>1; 3; 3; 6; 6 het twee modusse: 3 en 6.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Gemiddelde, mediaan of modus?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Die ouderdomme van vyf mense by 'n partytjie: 11; 12; 12; 13; 62</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Die <strong>gemiddelde</strong> is 110 ÷ 5 = 22, maar niemand is naby 22 nie. Een baie groot getal trek die gemiddelde op. Gebruik die gemiddelde as die getalle naby mekaar lê.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Die <strong>mediaan</strong> is 12. Een baie groot of baie klein getal verander dit nie veel nie, so hier gee dit die beste beeld.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Die <strong>modus</strong> sê wat die meeste voorkom. Gebruik dit byvoorbeeld om die gewildste roomysgeur te vind.</span></div></div><div class=\"g4-sim\" id=\"g7-s2003\"><h4>🎮 Vier getalle</h4><p class=\"how\">Som die data met vier getalle op.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { for (;;) { const n = rnd(0, 1) ? 5 : 7, b = rnd(2, 30), A = Array.from({ length: n }, () => b + rnd(0, 12)), s = A.slice().sort((x, y) => x - y), t = A.reduce((x, y) => x + y, 0), f = {}; A.forEach(v => { f[v] = (f[v] || 0) + 1; }); const m = Math.max(...Object.values(f)), M = Object.keys(f).filter(v => f[v] === m); if (t % n || m < 2 || M.length > 1 || t / n === s[n >> 1]) continue; return { k: A + '', A, s, n, t, w: [t / n * 100, s[n >> 1] * 100, M[0] * 100, (s[n - 1] - s[0]) * 100] }; } }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"show\":{\"__fn\":\"(d, L) => '<div class=\\\"g4-big\\\" style=\\\"font-size:26px\\\">' + d.A.join('; ') + '</div>' + [0, 1, 2, 3].map(i => L.inp(i, L.f(i))).join('')\"},\"err\":{\"__fn\":\"(i, d, L) => L.f(4 + i, d.t, d.n, d.s.join('; '), d.s[d.n - 1], d.s[0])\"},\"ok\":{\"__fn\":\"(d, L) => L.f(8, d.s.join('; '))\"},\"ask\":\"Skryf eers die getalle van klein na groot.\",\"t\":[\"Gemiddelde\",\"Mediaan\",\"Modus\",\"Variasiewydte\",\"Die som is {0} en daar is {1} getalle: {0} ÷ {1}\",\"In volgorde: {2}. Watter een is in die middel?\",\"Watter getal kom die meeste voor?\",\"Grootste − kleinste: {3} − {4}\",\"Reg! In volgorde: {0}\"]}), document.getElementById('g7-s2003')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Vir die mediaan moet jy <strong>eers</strong> die getalle in volgorde sit. Die middel van 'n deurmekaar lys beteken niks.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Wat is die modus? 7; 3; 9; 3; 8; 3; 9",
     "answer": "3",
     "topic": "Gemiddelde, mediaan, modus"
    },
    {
     "type": "mc",
     "text": "Wat is die variasiewydte? 15; 42; 28; 9; 31",
     "options": [
      "16",
      "33",
      "42",
      "25"
     ],
     "answer": 1,
     "topic": "Gemiddelde, mediaan, modus"
    },
    {
     "type": "input",
     "text": "Wat is die gemiddelde? 6; 10; 11; 5",
     "answer": "8",
     "topic": "Gemiddelde, mediaan, modus"
    },
    {
     "type": "input",
     "text": "Wat is die mediaan? 12; 5; 20; 8; 15",
     "answer": "12",
     "topic": "Gemiddelde, mediaan, modus"
    },
    {
     "type": "mc",
     "text": "Wat is die mediaan van hierdie data?<table style=\"border-collapse:collapse;margin:8px auto;font-size:18px\"><tr><th style=\"padding:4px 12px;border-right:2.5px solid currentColor;border-bottom:1.5px solid currentColor\">Stam</th><th style=\"padding:4px 12px;text-align:left;border-bottom:1.5px solid currentColor\">Blare</th></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">2</td><td style=\"padding:3px 12px\">1&nbsp;&nbsp;4&nbsp;&nbsp;4</td></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">3</td><td style=\"padding:3px 12px\">0&nbsp;&nbsp;3&nbsp;&nbsp;7</td></tr><tr><td style=\"padding:3px 12px;text-align:right;font-weight:800;border-right:2.5px solid currentColor\">4</td><td style=\"padding:3px 12px\">1&nbsp;&nbsp;5</td></tr></table>",
     "options": [
      "31,5",
      "24",
      "30",
      "33"
     ],
     "answer": 0,
     "topic": "Gemiddelde, mediaan, modus"
    },
    {
     "type": "input",
     "text": "Die gemiddelde van 5 getalle is 14. Vier van hulle is 10, 12, 15 en 20. Wat is die vyfde getal?",
     "answer": "13",
     "topic": "Gemiddelde, mediaan, modus"
    },
    {
     "type": "mc",
     "text": "Salarisse by 'n klein winkel: R5 000, R5 000, R6 000, R6 500 en R40 000 vir die eienaar. Watter getal beskryf 'n gewone salaris daar die beste?",
     "options": [
      "die gemiddelde, R12 500",
      "die variasiewydte, R35 000",
      "die grootste, R40 000",
      "die mediaan, R6 000"
     ],
     "answer": 3,
     "topic": "Gemiddelde, mediaan, modus"
    },
    {
     "type": "input",
     "text": "Vier heelgetalle het 'n modus van 4, 'n mediaan van 5 en 'n gemiddelde van 6. Wat is die grootste van die vier?",
     "answer": "10",
     "topic": "Gemiddelde, mediaan, modus"
    }
   ]
  },
  {
   "id": 2004,
   "chapter": 20,
   "name": "Staafgrafieke",
   "fullName": "Staafgrafieke en dubbelstaafgrafieke",
   "lesson": {
    "heading": "Staafgrafieke en dubbelstaafgrafieke",
    "sub": "Hoofstuk 20 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/plastic-bottle.webp\" srcset=\"/assets/stickers/plastic-bottle@2x.webp 2x\" alt=\"\"><p>Vier grade maak leë bottels bymekaar. Het hulle in die tweede kwartaal beter gedoen? Twee stawe langs mekaar wys dadelik die antwoord. Dit is 'n <strong>dubbelstaafgrafiek</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Lees 'n dubbelstaafgrafiek</div><p><svg viewBox=\"0 0 386 242\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"178.0\" x2=\"370\" y2=\"178.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"183.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"142.0\" x2=\"370\" y2=\"142.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"147.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">20</text><line x1=\"50\" y1=\"106.0\" x2=\"370\" y2=\"106.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"111.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">30</text><line x1=\"50\" y1=\"70.0\" x2=\"370\" y2=\"70.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"75.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">40</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">50</text><rect x=\"62.8\" y=\"88.0\" width=\"27.2\" height=\"126.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"142.8\" y=\"70.0\" width=\"27.2\" height=\"144.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"222.8\" y=\"124.0\" width=\"27.2\" height=\"90.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"302.8\" y=\"106.0\" width=\"27.2\" height=\"108.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"90.0\" y=\"106.0\" width=\"27.2\" height=\"108.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"170.0\" y=\"52.0\" width=\"27.2\" height=\"162.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"250.0\" y=\"70.0\" width=\"27.2\" height=\"144.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"330.0\" y=\"142.0\" width=\"27.2\" height=\"72.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"90.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Graad 4</text><text x=\"170.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Graad 5</text><text x=\"250.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Graad 6</text><text x=\"330.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Graad 7</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Bottels herwin</text></svg><div style=\"display:flex;flex-wrap:wrap;gap:4px 16px;justify-content:center;font-weight:700;margin:0 0 8px\"><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f59e0b;vertical-align:-2px\"></span> Kwartaal 1</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#38bdf8;vertical-align:-2px\"></span> Kwartaal 2</span></div>Lees eers die <strong>sleutel</strong>: watter kleur is wat?<br>Kyk dan na die <strong>skaal</strong>: die lyne gaan in tiene op, so halfpad tussen 30 en 40 is 35.<br>Graad 6 het van 25 na 40 gegaan: 40 − 25 = 15 bottels meer.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Teken 'n staafgrafiek</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Teken twee asse. Kategorieë kom op die horisontale as, getalle op die vertikale as.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Kies 'n skaal: die grootste getal moet pas, en die stappe moet gelyk wees.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Teken stawe wat ewe breed is, met gelyke gapings tussenin.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Gee die grafiek 'n titel, en 'n sleutel as daar twee soorte stawe is.</span></div></div><div class=\"g4-sim\" id=\"g7-s2004\"><h4>🎮 Lees die stawe</h4><p class=\"how\">Lees die sleutel en die skaal. Antwoord dan.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const st = [2, 10, 20][rnd(0, 2)], N = () => rnd(2, 10) * st / 2, A = [0, 1, 2, 3].map(N), B = A.map(a => { let v; do v = N(); while (v === a); return v; }), i = rnd(0, 3); let j; do j = rnd(0, 3); while (i === j); return { k: A + '', st, A, B, i, j, t: rnd(0, 1), w: [B[i] * 100, Math.abs(A[j] - B[j]) * 100, A.reduce((x, y) => x + y, 0) * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"bars\":{\"__fn\":\"function (o) {\\n  const lo = o.lo || 0, C = ['#f59e0b', '#38bdf8'], x0 = 50, y0 = 34, W = 320, H = 180, n = o.s[0].length, u = W / n, Y = v => y0 + H - (v - lo) / (o.Y - lo) * H, tx = (x, y, t, a, z) => '<text x=\\\"' + x.toFixed(1) + '\\\" y=\\\"' + y.toFixed(1) + '\\\" font-size=\\\"' + (z || 14) + '\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + a + '\\\" fill=\\\"currentColor\\\">' + t + '</text>'; let g = '';\\n  for (let v = lo; v <= o.Y; v += o.st) g += '<line x1=\\\"' + x0 + '\\\" y1=\\\"' + Y(v).toFixed(1) + '\\\" x2=\\\"' + (x0 + W) + '\\\" y2=\\\"' + Y(v).toFixed(1) + '\\\" stroke=\\\"currentColor\\\" stroke-opacity=\\\".25\\\"/>' + tx(x0 - 7, Y(v) + 5, String(v).replace(/\\\\B(?=(\\\\d{3})+$)/g, ' '), 'end');\\n  const k = o.s.length, bw = o.hist ? u : u * 0.68 / k;\\n  o.s.forEach((r, j) => r.forEach((v, i) => { const x = x0 + i * u + (o.hist ? 0 : u * 0.16 + j * bw); g += '<rect x=\\\"' + x.toFixed(1) + '\\\" y=\\\"' + Y(v).toFixed(1) + '\\\" width=\\\"' + bw.toFixed(1) + '\\\" height=\\\"' + (y0 + H - Y(v)).toFixed(1) + '\\\" fill=\\\"' + C[j] + '\\\" fill-opacity=\\\".85\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1.8\\\"/>'; }));\\n  o.c.forEach((t, i) => { g += tx(x0 + (o.hist ? i : i + 0.5) * u, y0 + H + 19, t, 'middle', n > 4 && !o.hist ? 12 : 14); });\\n  g += '<path d=\\\"M' + x0 + ' ' + (y0 - 8) + ' V' + (y0 + H) + ' H' + (x0 + W + 6) + '\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\"/>' + tx(4, 16, o.yl, 'start', 15) + (o.xl ? tx(x0 + W, y0 + H + 40, o.xl, 'end', 15) : '');\\n  return '<svg viewBox=\\\"0 0 386 ' + (y0 + H + (o.xl ? 48 : 28)) + '\\\" style=\\\"width:100%;max-width:' + (o.w || 440) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>' + (o.n ? '<div style=\\\"display:flex;flex-wrap:wrap;gap:4px 16px;justify-content:center;font-weight:700;margin:0 0 8px\\\">' + o.n.map((t, i) => '<span><span style=\\\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:' + C[i] + ';vertical-align:-2px\\\"></span> ' + t + '</span>').join('') + '</div>' : '');\\n}\"},\"show\":{\"__fn\":\"(d, L) => L.bars({ c: L.c[d.t], s: [d.A, d.B], n: L.n[d.t], Y: 5 * d.st, st: d.st, yl: L.y[d.t] }) + L.inp(0, L.c[d.t][d.i] + ', ' + L.n[d.t][1]) + L.inp(1, L.f(0, L.c[d.t][d.j])) + L.inp(2, L.f(1, L.n[d.t][0]))\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(2, d.st) : i === 1 ? L.f(3, Math.max(d.A[d.j], d.B[d.j]), Math.min(d.A[d.j], d.B[d.j])) : d.A.join(' + ')\"},\"ok\":{\"__fn\":\"(d, L) => L.f(4)\"},\"ask\":\"Hoeveel is een stap op die vertikale as?\",\"c\":[[\"Ma\",\"Di\",\"Wo\",\"Do\"],[\"appels\",\"pere\",\"pruime\",\"druiwe\"]],\"n\":[[\"seuns\",\"meisies\"],[\"2025\",\"2026\"]],\"y\":[\"Boeke uitgeneem\",\"Kaste verkoop\"],\"t\":[\"Verskil tussen die twee stawe: {0}\",\"Totaal: {0}\",\"Kyk na die blou staaf. Een stap is {0}; halfpad is die helfte daarvan.\",\"{0} − {1}\",\"Reg! Jy het die sleutel en die skaal gelees.\"]}), document.getElementById('g7-s2004')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>'n Staaf wat tussen twee lyne eindig, vra aandag: vind eers uit hoeveel een stap is.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Hoeveel leerders hou van netbal?<svg viewBox=\"0 0 386 242\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"191.5\" x2=\"370\" y2=\"191.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"196.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"50\" y1=\"169.0\" x2=\"370\" y2=\"169.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"174.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"50\" y1=\"146.5\" x2=\"370\" y2=\"146.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"151.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"50\" y1=\"124.0\" x2=\"370\" y2=\"124.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"129.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"50\" y1=\"101.5\" x2=\"370\" y2=\"101.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"106.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"79.0\" x2=\"370\" y2=\"79.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"84.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">12</text><line x1=\"50\" y1=\"56.5\" x2=\"370\" y2=\"56.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"61.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">14</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">16</text><rect x=\"62.8\" y=\"56.5\" width=\"54.4\" height=\"157.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"142.8\" y=\"90.3\" width=\"54.4\" height=\"123.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"222.8\" y=\"124.0\" width=\"54.4\" height=\"90.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"302.8\" y=\"157.8\" width=\"54.4\" height=\"56.3\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"90.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">sokker</text><text x=\"170.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">netbal</text><text x=\"250.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">rugby</text><text x=\"330.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">skaak</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Leerders</text></svg>",
     "answer": "11",
     "topic": "Staafgrafieke"
    },
    {
     "type": "mc",
     "text": "Wat sê die sleutel van 'n dubbelstaafgrafiek vir jou?",
     "options": [
      "die getal stawe",
      "die titel",
      "hoe hoog die stawe is",
      "watter kleur by watter groep hoort"
     ],
     "answer": 3,
     "topic": "Staafgrafieke"
    },
    {
     "type": "input",
     "text": "Hoeveel leerders is daar altesaam in hierdie grafiek?<svg viewBox=\"0 0 386 242\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"191.5\" x2=\"370\" y2=\"191.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"196.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"50\" y1=\"169.0\" x2=\"370\" y2=\"169.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"174.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"50\" y1=\"146.5\" x2=\"370\" y2=\"146.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"151.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"50\" y1=\"124.0\" x2=\"370\" y2=\"124.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"129.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"50\" y1=\"101.5\" x2=\"370\" y2=\"101.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"106.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"79.0\" x2=\"370\" y2=\"79.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"84.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">12</text><line x1=\"50\" y1=\"56.5\" x2=\"370\" y2=\"56.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"61.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">14</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">16</text><rect x=\"62.8\" y=\"56.5\" width=\"54.4\" height=\"157.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"142.8\" y=\"90.3\" width=\"54.4\" height=\"123.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"222.8\" y=\"124.0\" width=\"54.4\" height=\"90.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"302.8\" y=\"157.8\" width=\"54.4\" height=\"56.3\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"90.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">sokker</text><text x=\"170.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">netbal</text><text x=\"250.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">rugby</text><text x=\"330.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">skaak</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Leerders</text></svg>",
     "answer": "38",
     "topic": "Staafgrafieke"
    },
    {
     "type": "mc",
     "text": "Watter graad het in Kwartaal 2 minder bottels as in Kwartaal 1 herwin, en die meeste verloor?<svg viewBox=\"0 0 386 242\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"178.0\" x2=\"370\" y2=\"178.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"183.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"142.0\" x2=\"370\" y2=\"142.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"147.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">20</text><line x1=\"50\" y1=\"106.0\" x2=\"370\" y2=\"106.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"111.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">30</text><line x1=\"50\" y1=\"70.0\" x2=\"370\" y2=\"70.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"75.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">40</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">50</text><rect x=\"62.8\" y=\"88.0\" width=\"27.2\" height=\"126.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"142.8\" y=\"70.0\" width=\"27.2\" height=\"144.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"222.8\" y=\"124.0\" width=\"27.2\" height=\"90.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"302.8\" y=\"106.0\" width=\"27.2\" height=\"108.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"90.0\" y=\"106.0\" width=\"27.2\" height=\"108.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"170.0\" y=\"52.0\" width=\"27.2\" height=\"162.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"250.0\" y=\"70.0\" width=\"27.2\" height=\"144.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"330.0\" y=\"142.0\" width=\"27.2\" height=\"72.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"90.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Graad 4</text><text x=\"170.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Graad 5</text><text x=\"250.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Graad 6</text><text x=\"330.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Graad 7</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Bottels herwin</text></svg><div style=\"display:flex;flex-wrap:wrap;gap:4px 16px;justify-content:center;font-weight:700;margin:0 0 8px\"><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f59e0b;vertical-align:-2px\"></span> Kwartaal 1</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#38bdf8;vertical-align:-2px\"></span> Kwartaal 2</span></div>",
     "options": [
      "Graad 5",
      "Graad 6",
      "Graad 7",
      "Graad 4"
     ],
     "answer": 2,
     "topic": "Staafgrafieke"
    },
    {
     "type": "input",
     "text": "Hoeveel bottels het die vier grade in Kwartaal 2 herwin?<svg viewBox=\"0 0 386 242\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"178.0\" x2=\"370\" y2=\"178.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"183.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"142.0\" x2=\"370\" y2=\"142.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"147.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">20</text><line x1=\"50\" y1=\"106.0\" x2=\"370\" y2=\"106.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"111.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">30</text><line x1=\"50\" y1=\"70.0\" x2=\"370\" y2=\"70.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"75.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">40</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">50</text><rect x=\"62.8\" y=\"88.0\" width=\"27.2\" height=\"126.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"142.8\" y=\"70.0\" width=\"27.2\" height=\"144.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"222.8\" y=\"124.0\" width=\"27.2\" height=\"90.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"302.8\" y=\"106.0\" width=\"27.2\" height=\"108.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"90.0\" y=\"106.0\" width=\"27.2\" height=\"108.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"170.0\" y=\"52.0\" width=\"27.2\" height=\"162.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"250.0\" y=\"70.0\" width=\"27.2\" height=\"144.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"330.0\" y=\"142.0\" width=\"27.2\" height=\"72.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"90.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Graad 4</text><text x=\"170.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Graad 5</text><text x=\"250.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Graad 6</text><text x=\"330.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Graad 7</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Bottels herwin</text></svg><div style=\"display:flex;flex-wrap:wrap;gap:4px 16px;justify-content:center;font-weight:700;margin:0 0 8px\"><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f59e0b;vertical-align:-2px\"></span> Kwartaal 1</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#38bdf8;vertical-align:-2px\"></span> Kwartaal 2</span></div>",
     "answer": "135",
     "topic": "Staafgrafieke"
    },
    {
     "type": "input",
     "text": "Wat was die gemiddelde getal bottels per graad in Kwartaal 1?<svg viewBox=\"0 0 386 242\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"178.0\" x2=\"370\" y2=\"178.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"183.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"142.0\" x2=\"370\" y2=\"142.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"147.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">20</text><line x1=\"50\" y1=\"106.0\" x2=\"370\" y2=\"106.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"111.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">30</text><line x1=\"50\" y1=\"70.0\" x2=\"370\" y2=\"70.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"75.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">40</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">50</text><rect x=\"62.8\" y=\"88.0\" width=\"27.2\" height=\"126.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"142.8\" y=\"70.0\" width=\"27.2\" height=\"144.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"222.8\" y=\"124.0\" width=\"27.2\" height=\"90.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"302.8\" y=\"106.0\" width=\"27.2\" height=\"108.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"90.0\" y=\"106.0\" width=\"27.2\" height=\"108.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"170.0\" y=\"52.0\" width=\"27.2\" height=\"162.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"250.0\" y=\"70.0\" width=\"27.2\" height=\"144.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"330.0\" y=\"142.0\" width=\"27.2\" height=\"72.0\" fill=\"#38bdf8\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"90.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Graad 4</text><text x=\"170.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Graad 5</text><text x=\"250.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Graad 6</text><text x=\"330.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">Graad 7</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Bottels herwin</text></svg><div style=\"display:flex;flex-wrap:wrap;gap:4px 16px;justify-content:center;font-weight:700;margin:0 0 8px\"><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f59e0b;vertical-align:-2px\"></span> Kwartaal 1</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#38bdf8;vertical-align:-2px\"></span> Kwartaal 2</span></div>",
     "answer": "32,5",
     "topic": "Staafgrafieke"
    },
    {
     "type": "mc",
     "text": "Jou grootste getal is 470 en daar is plek vir 10 stappe op die as. Watter stap is die beste?",
     "options": [
      "20",
      "50",
      "200",
      "470"
     ],
     "answer": 1,
     "topic": "Staafgrafieke"
    },
    {
     "type": "input",
     "text": "In 'n dubbelstaafgrafiek is die stawe vir 2025 saam 240 en die stawe vir 2026 saam 300. Met watter persentasie het die totaal toegeneem, in %?",
     "answer": "25",
     "altAnswers": [
      "25%"
     ],
     "topic": "Staafgrafieke"
    }
   ]
  },
  {
   "id": 2005,
   "chapter": 20,
   "name": "Histogramme",
   "fullName": "Histogramme vir data in intervalle",
   "lesson": {
    "heading": "Histogramme vir data in intervalle",
    "sub": "Hoofstuk 20 · Onderwerp 5",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/alarm.webp\" srcset=\"/assets/stickers/alarm@2x.webp 2x\" alt=\"\"><p>Hoe lank neem dit jou om by die skool te kom? 17 minute, 23, 8 … Byna almal het 'n ander getal. Met een staaf vir elke getal sou die grafiek deurmekaar wees. Ons groepeer dus die tye in intervalle en teken 'n <strong>histogram</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Stawe wat raak</div><p><svg viewBox=\"0 0 386 262\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"188.3\" x2=\"370\" y2=\"188.3\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"193.3\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"50\" y1=\"162.6\" x2=\"370\" y2=\"162.6\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"167.6\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"50\" y1=\"136.9\" x2=\"370\" y2=\"136.9\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"141.9\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"50\" y1=\"111.1\" x2=\"370\" y2=\"111.1\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"116.1\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"50\" y1=\"85.4\" x2=\"370\" y2=\"85.4\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"90.4\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"59.7\" x2=\"370\" y2=\"59.7\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"64.7\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">12</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">14</text><rect x=\"50.0\" y=\"188.3\" width=\"64.0\" height=\"25.7\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"114.0\" y=\"149.7\" width=\"64.0\" height=\"64.3\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"178.0\" y=\"59.7\" width=\"64.0\" height=\"154.3\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"242.0\" y=\"111.1\" width=\"64.0\" height=\"102.9\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"306.0\" y=\"175.4\" width=\"64.0\" height=\"38.6\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"50.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"114.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">20</text><text x=\"178.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">40</text><text x=\"242.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">60</text><text x=\"306.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">80</text><text x=\"370.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">100</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Leerders</text><text x=\"370.0\" y=\"254.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">Punt (%)</text></svg>Die horisontale as is 'n getallelyn: 0 tot 20, 20 tot 40 ensovoorts.<br>Die stawe <strong>raak</strong> aan mekaar, want een interval begin waar die ander een eindig.<br>Die hoogte wys die <strong>frekwensie</strong>: 12 leerders het 'n punt van 40 tot by (maar nie ingesluit nie) 60.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Staafgrafiek of histogram?</div><p><div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\"></th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">Staafgrafiek</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">Histogram</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Wys</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">kategorieë</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">getalle in intervalle</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Stawe</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">met gapings</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">raak</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Volgorde</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">jy kies</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">van klein na groot</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Voorbeeld</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">gunstelingsport</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">toetspunte</td></tr></table></div></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Lees die histogram van die punte</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Hoeveel leerders het die toets geskryf? 2 + 5 + 12 + 8 + 3 = 30</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Hoeveel het 60 of meer gekry? 8 + 3 = 11</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Wat was die beste punt? Jy kan nie weet nie: jy sien net dat 3 leerders tussen 80 en 100 is.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ In watter staaf is die mediaan?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Die stawe van 'n ander histogram wys 4, 9, 6 en 2 leerders. Saam is dit 4 + 9 + 6 + 2 = 21 leerders.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Die mediaan hoort by die middelste leerder: die 11de een, met 10 voor en 10 na.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Tel van links af: die eerste staaf het leerders 1 tot 4. 4 + 9 = 13, so die tweede staaf het leerders 5 tot 13.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Die 11de leerder is in die tweede staaf, so die mediaan is in daardie interval.</span></div></div><div class=\"g4-sim\" id=\"g7-s2005\"><h4>🎮 Histogramleser</h4><p class=\"how\">Lees die frekwensie van elke interval.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const u = [5, 10, 20][rnd(0, 2)], F = [0, 1, 2, 3, 4].map(() => rnd(1, 12)), i = rnd(0, 4), b = rnd(2, 4); return { k: F + '', u, F, i, b, c: [0, 1, 2, 3, 4, 5].map(v => v * u), w: [F[i] * 100, F.reduce((x, y) => x + y, 0) * 100, F.slice(b).reduce((x, y) => x + y, 0) * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"bars\":{\"__fn\":\"function (o) {\\n  const lo = o.lo || 0, C = ['#f59e0b', '#38bdf8'], x0 = 50, y0 = 34, W = 320, H = 180, n = o.s[0].length, u = W / n, Y = v => y0 + H - (v - lo) / (o.Y - lo) * H, tx = (x, y, t, a, z) => '<text x=\\\"' + x.toFixed(1) + '\\\" y=\\\"' + y.toFixed(1) + '\\\" font-size=\\\"' + (z || 14) + '\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + a + '\\\" fill=\\\"currentColor\\\">' + t + '</text>'; let g = '';\\n  for (let v = lo; v <= o.Y; v += o.st) g += '<line x1=\\\"' + x0 + '\\\" y1=\\\"' + Y(v).toFixed(1) + '\\\" x2=\\\"' + (x0 + W) + '\\\" y2=\\\"' + Y(v).toFixed(1) + '\\\" stroke=\\\"currentColor\\\" stroke-opacity=\\\".25\\\"/>' + tx(x0 - 7, Y(v) + 5, String(v).replace(/\\\\B(?=(\\\\d{3})+$)/g, ' '), 'end');\\n  const k = o.s.length, bw = o.hist ? u : u * 0.68 / k;\\n  o.s.forEach((r, j) => r.forEach((v, i) => { const x = x0 + i * u + (o.hist ? 0 : u * 0.16 + j * bw); g += '<rect x=\\\"' + x.toFixed(1) + '\\\" y=\\\"' + Y(v).toFixed(1) + '\\\" width=\\\"' + bw.toFixed(1) + '\\\" height=\\\"' + (y0 + H - Y(v)).toFixed(1) + '\\\" fill=\\\"' + C[j] + '\\\" fill-opacity=\\\".85\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1.8\\\"/>'; }));\\n  o.c.forEach((t, i) => { g += tx(x0 + (o.hist ? i : i + 0.5) * u, y0 + H + 19, t, 'middle', n > 4 && !o.hist ? 12 : 14); });\\n  g += '<path d=\\\"M' + x0 + ' ' + (y0 - 8) + ' V' + (y0 + H) + ' H' + (x0 + W + 6) + '\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\"/>' + tx(4, 16, o.yl, 'start', 15) + (o.xl ? tx(x0 + W, y0 + H + 40, o.xl, 'end', 15) : '');\\n  return '<svg viewBox=\\\"0 0 386 ' + (y0 + H + (o.xl ? 48 : 28)) + '\\\" style=\\\"width:100%;max-width:' + (o.w || 440) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>' + (o.n ? '<div style=\\\"display:flex;flex-wrap:wrap;gap:4px 16px;justify-content:center;font-weight:700;margin:0 0 8px\\\">' + o.n.map((t, i) => '<span><span style=\\\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:' + C[i] + ';vertical-align:-2px\\\"></span> ' + t + '</span>').join('') + '</div>' : '');\\n}\"},\"show\":{\"__fn\":\"(d, L) => L.bars({ hist: 1, c: d.c, s: [d.F], Y: 12, st: 2, yl: L.f(0), xl: L.f(1) }) + L.inp(0, L.f(2, d.c[d.i], d.c[d.i + 1])) + L.inp(1, L.f(3)) + L.inp(2, L.f(4, d.c[d.b]))\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(5, d.c[d.i], d.c[d.i + 1]) : i === 1 ? L.f(6) + ' ' + d.F.join(' + ') : L.f(7, d.c[d.b]) + ' ' + d.F.slice(d.b).join(' + ')\"},\"ok\":{\"__fn\":\"(d, L) => L.f(8, d.w[1] / 100)\"},\"ask\":\"Een stap op die vertikale as is 2.\",\"t\":[\"Mense\",\"Minute se wag\",\"Van {0} tot {1} minute\",\"Al die mense saam\",\"{0} minute of langer\",\"Vind die staaf tussen {0} en {1}. Lees sy hoogte.\",\"Tel al die stawe op:\",\"Neem die stawe regs van {0}:\",\"Reg! Daar was {0} mense.\"]}), document.getElementById('g7-s2005')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>In 'n histogram staan die getalle by die <strong>rande</strong> van die stawe, nie onder die middel nie.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Hoeveel leerders neem van 10 tot 20 minute om by die skool te kom?<svg viewBox=\"0 0 386 262\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"191.5\" x2=\"370\" y2=\"191.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"196.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"50\" y1=\"169.0\" x2=\"370\" y2=\"169.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"174.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"50\" y1=\"146.5\" x2=\"370\" y2=\"146.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"151.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"50\" y1=\"124.0\" x2=\"370\" y2=\"124.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"129.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"50\" y1=\"101.5\" x2=\"370\" y2=\"101.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"106.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"79.0\" x2=\"370\" y2=\"79.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"84.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">12</text><line x1=\"50\" y1=\"56.5\" x2=\"370\" y2=\"56.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"61.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">14</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">16</text><rect x=\"50.0\" y=\"146.5\" width=\"64.0\" height=\"67.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"114.0\" y=\"56.5\" width=\"64.0\" height=\"157.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"178.0\" y=\"101.5\" width=\"64.0\" height=\"112.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"242.0\" y=\"135.3\" width=\"64.0\" height=\"78.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"306.0\" y=\"180.3\" width=\"64.0\" height=\"33.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"50.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"114.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">10</text><text x=\"178.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">20</text><text x=\"242.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">30</text><text x=\"306.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">40</text><text x=\"370.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">50</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Leerders</text><text x=\"370.0\" y=\"254.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">Minute na die skool</text></svg>",
     "answer": "14",
     "topic": "Histogramme"
    },
    {
     "type": "mc",
     "text": "Watter data wys jy met 'n histogram?",
     "options": [
      "die lengtes van 60 leerders",
      "gunstelingkleure",
      "soorte troeteldiere",
      "huistale"
     ],
     "answer": 0,
     "topic": "Histogramme"
    },
    {
     "type": "input",
     "text": "Hoeveel leerders is in hierdie histogram?<svg viewBox=\"0 0 386 262\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"191.5\" x2=\"370\" y2=\"191.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"196.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"50\" y1=\"169.0\" x2=\"370\" y2=\"169.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"174.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"50\" y1=\"146.5\" x2=\"370\" y2=\"146.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"151.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"50\" y1=\"124.0\" x2=\"370\" y2=\"124.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"129.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"50\" y1=\"101.5\" x2=\"370\" y2=\"101.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"106.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"79.0\" x2=\"370\" y2=\"79.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"84.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">12</text><line x1=\"50\" y1=\"56.5\" x2=\"370\" y2=\"56.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"61.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">14</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">16</text><rect x=\"50.0\" y=\"146.5\" width=\"64.0\" height=\"67.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"114.0\" y=\"56.5\" width=\"64.0\" height=\"157.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"178.0\" y=\"101.5\" width=\"64.0\" height=\"112.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"242.0\" y=\"135.3\" width=\"64.0\" height=\"78.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"306.0\" y=\"180.3\" width=\"64.0\" height=\"33.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"50.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"114.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">10</text><text x=\"178.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">20</text><text x=\"242.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">30</text><text x=\"306.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">40</text><text x=\"370.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">50</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Leerders</text><text x=\"370.0\" y=\"254.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">Minute na die skool</text></svg>",
     "answer": "40",
     "topic": "Histogramme"
    },
    {
     "type": "mc",
     "text": "Hoeveel leerders neem minder as 20 minute?<svg viewBox=\"0 0 386 262\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"191.5\" x2=\"370\" y2=\"191.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"196.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"50\" y1=\"169.0\" x2=\"370\" y2=\"169.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"174.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"50\" y1=\"146.5\" x2=\"370\" y2=\"146.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"151.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"50\" y1=\"124.0\" x2=\"370\" y2=\"124.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"129.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"50\" y1=\"101.5\" x2=\"370\" y2=\"101.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"106.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"79.0\" x2=\"370\" y2=\"79.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"84.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">12</text><line x1=\"50\" y1=\"56.5\" x2=\"370\" y2=\"56.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"61.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">14</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">16</text><rect x=\"50.0\" y=\"146.5\" width=\"64.0\" height=\"67.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"114.0\" y=\"56.5\" width=\"64.0\" height=\"157.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"178.0\" y=\"101.5\" width=\"64.0\" height=\"112.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"242.0\" y=\"135.3\" width=\"64.0\" height=\"78.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"306.0\" y=\"180.3\" width=\"64.0\" height=\"33.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"50.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"114.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">10</text><text x=\"178.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">20</text><text x=\"242.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">30</text><text x=\"306.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">40</text><text x=\"370.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">50</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Leerders</text><text x=\"370.0\" y=\"254.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">Minute na die skool</text></svg>",
     "options": [
      "20",
      "6",
      "14",
      "30"
     ],
     "answer": 0,
     "topic": "Histogramme"
    },
    {
     "type": "input",
     "text": "Watter persentasie van die leerders neem 30 minute of langer, in %?<svg viewBox=\"0 0 386 262\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"191.5\" x2=\"370\" y2=\"191.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"196.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"50\" y1=\"169.0\" x2=\"370\" y2=\"169.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"174.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"50\" y1=\"146.5\" x2=\"370\" y2=\"146.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"151.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"50\" y1=\"124.0\" x2=\"370\" y2=\"124.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"129.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"50\" y1=\"101.5\" x2=\"370\" y2=\"101.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"106.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"79.0\" x2=\"370\" y2=\"79.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"84.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">12</text><line x1=\"50\" y1=\"56.5\" x2=\"370\" y2=\"56.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"61.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">14</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">16</text><rect x=\"50.0\" y=\"146.5\" width=\"64.0\" height=\"67.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"114.0\" y=\"56.5\" width=\"64.0\" height=\"157.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"178.0\" y=\"101.5\" width=\"64.0\" height=\"112.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"242.0\" y=\"135.3\" width=\"64.0\" height=\"78.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"306.0\" y=\"180.3\" width=\"64.0\" height=\"33.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"50.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"114.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">10</text><text x=\"178.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">20</text><text x=\"242.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">30</text><text x=\"306.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">40</text><text x=\"370.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">50</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Leerders</text><text x=\"370.0\" y=\"254.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">Minute na die skool</text></svg>",
     "answer": "25",
     "altAnswers": [
      "25%"
     ],
     "topic": "Histogramme"
    },
    {
     "type": "mc",
     "text": "Hoekom raak die stawe van 'n histogram aan mekaar?",
     "options": [
      "Dit lyk mooier.",
      "Daar is nie plek vir gapings nie.",
      "Die stawe is ewe hoog.",
      "Die intervalle volg op mekaar."
     ],
     "answer": 3,
     "topic": "Histogramme"
    },
    {
     "type": "mc",
     "text": "Wat kan jy <strong>nie</strong> van hierdie histogram aflees nie?<svg viewBox=\"0 0 386 262\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"191.5\" x2=\"370\" y2=\"191.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"196.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"50\" y1=\"169.0\" x2=\"370\" y2=\"169.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"174.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"50\" y1=\"146.5\" x2=\"370\" y2=\"146.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"151.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"50\" y1=\"124.0\" x2=\"370\" y2=\"124.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"129.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"50\" y1=\"101.5\" x2=\"370\" y2=\"101.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"106.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"79.0\" x2=\"370\" y2=\"79.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"84.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">12</text><line x1=\"50\" y1=\"56.5\" x2=\"370\" y2=\"56.5\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"61.5\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">14</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">16</text><rect x=\"50.0\" y=\"146.5\" width=\"64.0\" height=\"67.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"114.0\" y=\"56.5\" width=\"64.0\" height=\"157.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"178.0\" y=\"101.5\" width=\"64.0\" height=\"112.5\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"242.0\" y=\"135.3\" width=\"64.0\" height=\"78.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"306.0\" y=\"180.3\" width=\"64.0\" height=\"33.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"50.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"114.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">10</text><text x=\"178.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">20</text><text x=\"242.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">30</text><text x=\"306.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">40</text><text x=\"370.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">50</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Leerders</text><text x=\"370.0\" y=\"254.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">Minute na die skool</text></svg>",
     "options": [
      "hoeveel neem minder as 10 minute",
      "hoeveel leerders daar is",
      "die presiese langste tyd",
      "die interval met die meeste leerders"
     ],
     "answer": 2,
     "topic": "Histogramme"
    },
    {
     "type": "mc",
     "text": "In watter interval is die mediaanpunt van hierdie 30 leerders?<svg viewBox=\"0 0 386 262\" style=\"width:100%;max-width:440px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"188.3\" x2=\"370\" y2=\"188.3\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"193.3\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">2</text><line x1=\"50\" y1=\"162.6\" x2=\"370\" y2=\"162.6\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"167.6\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">4</text><line x1=\"50\" y1=\"136.9\" x2=\"370\" y2=\"136.9\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"141.9\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">6</text><line x1=\"50\" y1=\"111.1\" x2=\"370\" y2=\"111.1\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"116.1\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">8</text><line x1=\"50\" y1=\"85.4\" x2=\"370\" y2=\"85.4\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"90.4\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">10</text><line x1=\"50\" y1=\"59.7\" x2=\"370\" y2=\"59.7\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"64.7\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">12</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">14</text><rect x=\"50.0\" y=\"188.3\" width=\"64.0\" height=\"25.7\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"114.0\" y=\"149.7\" width=\"64.0\" height=\"64.3\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"178.0\" y=\"59.7\" width=\"64.0\" height=\"154.3\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"242.0\" y=\"111.1\" width=\"64.0\" height=\"102.9\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"306.0\" y=\"175.4\" width=\"64.0\" height=\"38.6\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"50.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">0</text><text x=\"114.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">20</text><text x=\"178.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">40</text><text x=\"242.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">60</text><text x=\"306.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">80</text><text x=\"370.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">100</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Leerders</text><text x=\"370.0\" y=\"254.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">Punt (%)</text></svg>",
     "options": [
      "0 tot 20",
      "40 tot 60",
      "20 tot 40",
      "60 tot 80"
     ],
     "answer": 1,
     "topic": "Histogramme"
    }
   ]
  },
  {
   "id": 2006,
   "chapter": 20,
   "name": "Sirkelgrafieke",
   "fullName": "Lees en teken sirkelgrafieke",
   "lesson": {
    "heading": "Lees en teken sirkelgrafieke",
    "sub": "Hoofstuk 20 · Onderwerp 6",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/cheese.webp\" srcset=\"/assets/stickers/cheese@2x.webp 2x\" alt=\"\"><p>Sny 'n ronde kaas in stukke, 'n groter stuk vir die groep met meer mense. Dit is 'n <strong>sirkelgrafiek</strong>. Die hele sirkel is altyd 100%, of daar nou 20 mense of 2 miljoen mense is.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Dele van 'n geheel</div><p><svg viewBox=\"0 0 220 220\" style=\"width:210px;max-width:100%;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M110 110 L110.0 8.0 A102 102 0 0 1 170.0 192.5 Z\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"172.8\" y=\"96.6\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">40%</text><path d=\"M110 110 L170.0 192.5 A102 102 0 0 1 27.5 170.0 Z\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"99.7\" y=\"182.2\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">25%</text><path d=\"M110 110 L27.5 170.0 A102 102 0 0 1 27.5 50.0 Z\" fill=\"#9ed43c\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"44.0\" y=\"117\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">20%</text><path d=\"M110 110 L27.5 50.0 A102 102 0 0 1 110.0 8.0 Z\" fill=\"#f472b6\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"80.0\" y=\"58.2\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">15%</text></svg><div style=\"display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;font-weight:700;margin:4px 0 8px\"><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f59e0b;vertical-align:-2px\"></span> taxi</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#38bdf8;vertical-align:-2px\"></span> stap</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#9ed43c;vertical-align:-2px\"></span> motor</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f472b6;vertical-align:-2px\"></span> bus</span></div>Elke stuk is 'n <strong>sektor</strong>. Al die persentasies saam maak 100%.<br>25% is 'n kwart van die sirkel, want 25% = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>4</span></span><br>As 300 leerders gevra is, dan stap 25% van 300 = 300 ÷ 4 = 75 leerders.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Teken 'n sirkelgrafiek sonder 'n gradeboog</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Trek om 'n koppie. Vou die sirkel in helftes, kwarte en agtstes.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>12 uit 24 leerders: <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">12</span><span>24</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span>, so die helfte van die sirkel</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>6 uit 24: <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">6</span><span>24</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>4</span></span>, so 'n kwart van die sirkel</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>3 en 3 uit 24: <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">3</span><span>24</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>8</span></span> elk</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Van 'n getal na 'n persentasie</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>18 uit 60 leerders neem die bus.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">18</span><span>60</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">3</span><span>10</span></span> = 30%</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Van een stuk na almal</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>In 'n sirkelgrafiek is 35% gelyk aan 84 leerders. Hoeveel leerders is gevra?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>35% is 7 dele van 5%. Een deel: 84 ÷ 7 = 12</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>100% is 20 dele van 5%: 20 × 12 = 240 leerders</span></div></div><div class=\"g4-sim\" id=\"g7-s2006\"><h4>🎮 Verdeel die sirkel</h4><p class=\"how\">Vind die ontbrekende persentasie. Bereken dan hoeveel mense dit is.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { let a, b, c; do { a = rnd(3, 9) * 5; b = rnd(2, 7) * 5; c = rnd(2, 6) * 5; } while (a + b + c > 90 || a === b || b === c || a === c); const N = rnd(2, 30) * 20, m = 100 - a - b - c; return { k: a + '-' + b, P: [a, b, c, m], N, t: rnd(0, 1), w: [m * 100, m * N, (a + b) * N] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"ppie\":{\"__fn\":\"function (parts, names, w) {\\n  const C = ['#f59e0b', '#38bdf8', '#9ed43c', '#f472b6', '#c4b5fd']; let a = -90, g = '';\\n  parts.forEach(([p, t], i) => { const b = a + p * 3.6, P = (x, r) => (110 + r * Math.cos(x * Math.PI / 180)).toFixed(1) + ' ' + (110 + r * Math.sin(x * Math.PI / 180)).toFixed(1), m = P((a + b) / 2, p < 15 ? 78 : 66).split(' '); g += '<path d=\\\"M110 110 L' + P(a, 102) + ' A102 102 0 ' + (p > 50 ? 1 : 0) + ' 1 ' + P(b, 102) + ' Z\\\" fill=\\\"' + C[i] + '\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2\\\"/><text x=\\\"' + m[0] + '\\\" y=\\\"' + (+m[1] + 7) + '\\\" font-size=\\\"20\\\" font-weight=\\\"800\\\" text-anchor=\\\"middle\\\" fill=\\\"#111\\\">' + t + '</text>'; a = b; });\\n  return '<svg viewBox=\\\"0 0 220 220\\\" style=\\\"width:' + (w || 210) + 'px;max-width:100%;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg><div style=\\\"display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;font-weight:700;margin:4px 0 8px\\\">' + names.map((n, i) => '<span><span style=\\\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:' + C[i] + ';vertical-align:-2px\\\"></span> ' + n + '</span>').join('') + '</div>';\\n}\"},\"show\":{\"__fn\":\"(d, L) => '<p>' + L.f(d.t, d.N) + '</p>' + L.ppie(d.P.map((p, i) => [p, i === 3 ? '?' : p + '%']), L.n[d.t], 210) + L.inp(0, L.f(2, L.n[d.t][3]), '%') + L.inp(1, L.f(3, L.n[d.t][3])) + L.inp(2, L.f(4, L.n[d.t][0], L.n[d.t][1]))\"},\"err\":{\"__fn\":\"(i, d, L) => i === 0 ? L.f(5) : L.f(6, i === 1 ? d.P[3] : d.P[0] + d.P[1], d.N)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(7, d.P.join('% + '))\"},\"ask\":\"Al die sektore saam is 100%.\",\"n\":[[\"mielies\",\"gras\",\"bome\",\"huise\"],[\"sokker\",\"musiek\",\"lees\",\"speletjies\"]],\"t\":[\"'n Kaart van {0} hektaar grond\",\"{0} leerders het 'n stokperdjie gekies\",\"Persentasie: {0}\",\"Hoeveel: {0}\",\"Hoeveel: {0} en {1} saam\",\"Tel die ander drie op en trek van 100 af.\",\"{0}% van {1}: vind eers 10%, of 1%.\",\"Reg! {0}% = 100%\"]}), document.getElementById('g7-s2006')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>'n Sirkelgrafiek wys dele, nie getalle nie. 30% van 'n klein skool kan minder leerders wees as 10% van 'n groot skool.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Hoeveel is al die persentasies in 'n sirkelgrafiek saam, in %?",
     "answer": "100",
     "altAnswers": [
      "100%"
     ],
     "topic": "Sirkelgrafieke"
    },
    {
     "type": "mc",
     "text": "Watter persentasie hoort by melk?<svg viewBox=\"0 0 220 220\" style=\"width:200px;max-width:100%;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M110 110 L110.0 8.0 A102 102 0 0 1 110.0 212.0 Z\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"176.0\" y=\"117\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">50%</text><path d=\"M110 110 L110.0 212.0 A102 102 0 0 1 8.0 110.0 Z\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"63.3\" y=\"163.7\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">25%</text><path d=\"M110 110 L8.0 110.0 A102 102 0 0 1 50.0 27.5 Z\" fill=\"#9ed43c\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"51.2\" y=\"87\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">?</text><path d=\"M110 110 L50.0 27.5 A102 102 0 0 1 110.0 8.0 Z\" fill=\"#f472b6\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"85.9\" y=\"42.8\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">10%</text></svg><div style=\"display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;font-weight:700;margin:4px 0 8px\"><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f59e0b;vertical-align:-2px\"></span> water</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#38bdf8;vertical-align:-2px\"></span> sap</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#9ed43c;vertical-align:-2px\"></span> melk</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f472b6;vertical-align:-2px\"></span> tee</span></div>",
     "options": [
      "10%",
      "15%",
      "20%",
      "85%"
     ],
     "answer": 1,
     "topic": "Sirkelgrafieke"
    },
    {
     "type": "input",
     "text": "200 leerders is gevra hoe hulle skool toe kom. Hoeveel neem 'n taxi?<svg viewBox=\"0 0 220 220\" style=\"width:210px;max-width:100%;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M110 110 L110.0 8.0 A102 102 0 0 1 170.0 192.5 Z\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"172.8\" y=\"96.6\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">40%</text><path d=\"M110 110 L170.0 192.5 A102 102 0 0 1 27.5 170.0 Z\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"99.7\" y=\"182.2\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">25%</text><path d=\"M110 110 L27.5 170.0 A102 102 0 0 1 27.5 50.0 Z\" fill=\"#9ed43c\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"44.0\" y=\"117\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">20%</text><path d=\"M110 110 L27.5 50.0 A102 102 0 0 1 110.0 8.0 Z\" fill=\"#f472b6\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"80.0\" y=\"58.2\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">15%</text></svg><div style=\"display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;font-weight:700;margin:4px 0 8px\"><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f59e0b;vertical-align:-2px\"></span> taxi</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#38bdf8;vertical-align:-2px\"></span> stap</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#9ed43c;vertical-align:-2px\"></span> motor</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f472b6;vertical-align:-2px\"></span> bus</span></div>",
     "answer": "80",
     "topic": "Sirkelgrafieke"
    },
    {
     "type": "mc",
     "text": "Watter breuk van die sirkel is 12,5%?",
     "options": [
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>8</span></span>",
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>12</span></span>",
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>5</span></span>",
      "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>4</span></span>"
     ],
     "answer": 0,
     "topic": "Sirkelgrafieke"
    },
    {
     "type": "input",
     "text": "In 'n klas van 32 het 8 leerders 'n kat. Watter persentasie is dit, in %?",
     "answer": "25",
     "altAnswers": [
      "25%"
     ],
     "topic": "Sirkelgrafieke"
    },
    {
     "type": "input",
     "text": "In die sirkelgrafiek neem 30 leerders die bus. Hoeveel leerders is gevra?<svg viewBox=\"0 0 220 220\" style=\"width:210px;max-width:100%;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M110 110 L110.0 8.0 A102 102 0 0 1 170.0 192.5 Z\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"172.8\" y=\"96.6\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">40%</text><path d=\"M110 110 L170.0 192.5 A102 102 0 0 1 27.5 170.0 Z\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"99.7\" y=\"182.2\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">25%</text><path d=\"M110 110 L27.5 170.0 A102 102 0 0 1 27.5 50.0 Z\" fill=\"#9ed43c\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"44.0\" y=\"117\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">20%</text><path d=\"M110 110 L27.5 50.0 A102 102 0 0 1 110.0 8.0 Z\" fill=\"#f472b6\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"80.0\" y=\"58.2\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">15%</text></svg><div style=\"display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;font-weight:700;margin:4px 0 8px\"><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f59e0b;vertical-align:-2px\"></span> taxi</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#38bdf8;vertical-align:-2px\"></span> stap</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#9ed43c;vertical-align:-2px\"></span> motor</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f472b6;vertical-align:-2px\"></span> bus</span></div>",
     "answer": "200",
     "topic": "Sirkelgrafieke"
    },
    {
     "type": "mc",
     "text": "Watter data is die beste vir 'n sirkelgrafiek?",
     "options": [
      "die punte van 40 leerders",
      "die temperatuur in 'n week",
      "die hoogtes van vyf berge",
      "hoe jy jou sakgeld bestee"
     ],
     "answer": 3,
     "topic": "Sirkelgrafieke"
    },
    {
     "type": "input",
     "text": "Skool A het 200 leerders en 30% speel skaak. Skool B het 500 leerders en 14% speel skaak. Hoeveel skaakspelers het Skool B meer?",
     "answer": "10",
     "topic": "Sirkelgrafieke"
    }
   ]
  },
  {
   "id": 2007,
   "chapter": 20,
   "name": "Dink oor die data",
   "fullName": "Ontleed, vergelyk en rapporteer data",
   "lesson": {
    "heading": "Ontleed, vergelyk en rapporteer data",
    "sub": "Hoofstuk 20 · Onderwerp 7",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/eyes-front.webp\" srcset=\"/assets/stickers/eyes-front@2x.webp 2x\" alt=\"\"><p>“Ons skool word twee keer so goed!” sê 'n plakkaat, en dit lyk of die grafiek dit bewys. Maar kyk na die getalle op die as. Grafieke jok nie vanself nie, maar mense kan hulle so teken dat jy die verkeerde idee kry.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Dieselfde data, twee grafieke</div><p><svg viewBox=\"0 0 386 242\" style=\"width:100%;max-width:300px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">80</text><line x1=\"50\" y1=\"169.0\" x2=\"370\" y2=\"169.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"174.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">82</text><line x1=\"50\" y1=\"124.0\" x2=\"370\" y2=\"124.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"129.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">84</text><line x1=\"50\" y1=\"79.0\" x2=\"370\" y2=\"79.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"84.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">86</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">88</text><rect x=\"75.6\" y=\"169.0\" width=\"108.8\" height=\"45.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"235.6\" y=\"79.0\" width=\"108.8\" height=\"135.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"130.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">2025</text><text x=\"290.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">2026</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Slaagsyfer (%)</text></svg><svg viewBox=\"0 0 386 242\" style=\"width:100%;max-width:300px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">0</text><line x1=\"50\" y1=\"178.0\" x2=\"370\" y2=\"178.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"183.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">20</text><line x1=\"50\" y1=\"142.0\" x2=\"370\" y2=\"142.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"147.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">40</text><line x1=\"50\" y1=\"106.0\" x2=\"370\" y2=\"106.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"111.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">60</text><line x1=\"50\" y1=\"70.0\" x2=\"370\" y2=\"70.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"75.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">80</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">100</text><rect x=\"75.6\" y=\"66.4\" width=\"108.8\" height=\"147.6\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"235.6\" y=\"59.2\" width=\"108.8\" height=\"154.8\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"130.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">2025</text><text x=\"290.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">2026</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Slaagsyfer (%)</text></svg>Albei grafieke wys 82% en 86%. Die eerste as begin by 80, so die tweede staaf <strong>lyk</strong> drie keer so hoog. Die tweede as begin by 0 en gee 'n regverdige beeld: die slaagsyfer het met 4 gestyg.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Vrae om te vra</div><p><strong>Bron:</strong> Wie het die data versamel? Wanneer? Waar? Hoeveel mense?<br><strong>Bevooroordeeldheid:</strong> Is almal gevra, of net een soort mense?<br><strong>Grafiek:</strong> Begin die as by 0? Is die stappe gelyk?<br><strong>Gemiddelde:</strong> Is dit die gemiddelde, die mediaan of die modus? Is daar een baie groot of baie klein getal? Dit trek die gemiddelde op of af, maar nie die mediaan nie.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Skryf 'n kort verslag</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><strong>Wat:</strong> Ons het 40 leerders van al die grade gevra hoe hulle skool toe kom.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><strong>Gevind:</strong> Die meeste leerders (40%) neem 'n taxi. Net 15% neem die bus.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><strong>Beteken:</strong> 'n Veilige plek waar taxi's kan stop, is belangrik.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span><strong>Versigtig:</strong> Ons het op 'n sonnige dag gevra. Op reëndae stap dalk minder leerders.</span></div></div><div class=\"g4-sim\" id=\"g7-s2007\"><h4>🎮 Is dit regverdig?</h4><p class=\"how\">Lees die regte waardes. Sê dan of die grafiek 'n regverdige beeld gee.</p><div data-k=\"st\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4; const st = q(root, 'st'), out = q(root, 'out'); let d = {}, last = '';\n  const rd = s => { s = String(s).replace(/[\\s R%°C]|mm|cm|km|kg|ml|[mgℓl]/g, '').replace(',', '.'); return /^(\\d+\\.?\\d*|\\.\\d+)$/.test(s) ? Math.round(parseFloat(s) * 1e6) / 1e4 : null; };\n  function fresh() { let t = 0; do d = L.gen(rnd); while (d.k !== undefined && d.k === last && t++ < 30); last = d.k; st.innerHTML = L.show(d, L); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    let first = -1; st.querySelectorAll('[data-i]').forEach(e => { const i = +e.dataset.i, ok = rd(e.value) === d.w[i]; e.style.borderColor = ok ? '#22c55e' : '#f43f5e'; if (!ok && first < 0) first = i; });\n    out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad'); out.innerHTML = first < 0 ? L.ok(d, L) : L.err(first, d, L);\n  }\n  root.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"f\":{\"__fn\":\"function (i) { const a = arguments; return this.t[i].replace(/\\\\{(\\\\d)\\\\}/g, (_, n) => a[+n + 1]); }\"},\"gen\":{\"__fn\":\"rnd => { const st = [10, 20, 50][rnd(0, 2)], z = rnd(0, 2), lo = z ? rnd(3, 9) * st : 0; let a, b; do { a = rnd(1, 10); b = rnd(1, 10); } while (Math.abs(a - b) < 2); const A = lo + a * st / 2, B = lo + b * st / 2; return { k: A + '-' + B, st, lo, A, B, t: rnd(0, 1), w: [A * 100, B * 100, Math.abs(A - B) * 100, (z ? 2 : 1) * 100] }; }\"},\"inp\":{\"__fn\":\"(i, t, u, w) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><span style=\\\"white-space:nowrap\\\"><input class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" inputmode=\\\"decimal\\\" style=\\\"width:' + (w || 92) + 'px;padding:8px 4px;text-align:center\\\"> ' + (u || '') + '</span></label>'\"},\"sel\":{\"__fn\":\"(i, t, opts) => '<label class=\\\"g4-row\\\" style=\\\"font-size:18px;margin:5px 0;gap:8px\\\"><span style=\\\"flex:1 1 auto;max-width:250px\\\">' + t + '</span><select class=\\\"g4-input\\\" data-i=\\\"' + i + '\\\" style=\\\"width:auto;min-width:92px;padding:8px 4px\\\"><option value=\\\"\\\">?</option>' + opts.map((o, k) => '<option value=\\\"' + (k + 1) + '\\\">' + o + '</option>').join('') + '</select></label>'\"},\"bars\":{\"__fn\":\"function (o) {\\n  const lo = o.lo || 0, C = ['#f59e0b', '#38bdf8'], x0 = 50, y0 = 34, W = 320, H = 180, n = o.s[0].length, u = W / n, Y = v => y0 + H - (v - lo) / (o.Y - lo) * H, tx = (x, y, t, a, z) => '<text x=\\\"' + x.toFixed(1) + '\\\" y=\\\"' + y.toFixed(1) + '\\\" font-size=\\\"' + (z || 14) + '\\\" font-weight=\\\"700\\\" text-anchor=\\\"' + a + '\\\" fill=\\\"currentColor\\\">' + t + '</text>'; let g = '';\\n  for (let v = lo; v <= o.Y; v += o.st) g += '<line x1=\\\"' + x0 + '\\\" y1=\\\"' + Y(v).toFixed(1) + '\\\" x2=\\\"' + (x0 + W) + '\\\" y2=\\\"' + Y(v).toFixed(1) + '\\\" stroke=\\\"currentColor\\\" stroke-opacity=\\\".25\\\"/>' + tx(x0 - 7, Y(v) + 5, String(v).replace(/\\\\B(?=(\\\\d{3})+$)/g, ' '), 'end');\\n  const k = o.s.length, bw = o.hist ? u : u * 0.68 / k;\\n  o.s.forEach((r, j) => r.forEach((v, i) => { const x = x0 + i * u + (o.hist ? 0 : u * 0.16 + j * bw); g += '<rect x=\\\"' + x.toFixed(1) + '\\\" y=\\\"' + Y(v).toFixed(1) + '\\\" width=\\\"' + bw.toFixed(1) + '\\\" height=\\\"' + (y0 + H - Y(v)).toFixed(1) + '\\\" fill=\\\"' + C[j] + '\\\" fill-opacity=\\\".85\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1.8\\\"/>'; }));\\n  o.c.forEach((t, i) => { g += tx(x0 + (o.hist ? i : i + 0.5) * u, y0 + H + 19, t, 'middle', n > 4 && !o.hist ? 12 : 14); });\\n  g += '<path d=\\\"M' + x0 + ' ' + (y0 - 8) + ' V' + (y0 + H) + ' H' + (x0 + W + 6) + '\\\" fill=\\\"none\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"2.5\\\"/>' + tx(4, 16, o.yl, 'start', 15) + (o.xl ? tx(x0 + W, y0 + H + 40, o.xl, 'end', 15) : '');\\n  return '<svg viewBox=\\\"0 0 386 ' + (y0 + H + (o.xl ? 48 : 28)) + '\\\" style=\\\"width:100%;max-width:' + (o.w || 440) + 'px;display:block;margin:8px auto\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>' + (o.n ? '<div style=\\\"display:flex;flex-wrap:wrap;gap:4px 16px;justify-content:center;font-weight:700;margin:0 0 8px\\\">' + o.n.map((t, i) => '<span><span style=\\\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:' + C[i] + ';vertical-align:-2px\\\"></span> ' + t + '</span>').join('') + '</div>' : '');\\n}\"},\"show\":{\"__fn\":\"(d, L) => L.bars({ c: L.c[d.t], s: [[d.A, d.B]], lo: d.lo, Y: d.lo + 5 * d.st, st: d.st, yl: L.y[d.t], w: 320 }) + L.inp(0, L.c[d.t][0]) + L.inp(1, L.c[d.t][1]) + L.inp(2, L.f(0)) + L.sel(3, L.f(1), [L.f(2), L.f(3)])\"},\"err\":{\"__fn\":\"(i, d, L) => i < 2 ? L.f(4, d.st) : i === 2 ? L.f(5, Math.max(d.A, d.B), Math.min(d.A, d.B)) : L.f(6, d.lo)\"},\"ok\":{\"__fn\":\"(d, L) => L.f(d.lo ? 8 : 7, d.lo)\"},\"ask\":\"Waar begin die vertikale as?\",\"c\":[[\"Winkel A\",\"Winkel B\"],[\"verlede jaar\",\"vanjaar\"]],\"y\":[\"Klante\",\"Besoekers\"],\"t\":[\"Regte verskil\",\"Die beeld is\",\"regverdig: die as begin by 0\",\"misleidend: dit begin nie by 0 nie\",\"Een stap is {0}. Begin tel by die laagste getal op die as.\",\"{0} − {1}\",\"Kyk na die laagste getal op die vertikale as. Dit is {0}.\",\"Reg! Die as begin by 0, so jy mag die hoogtes van die stawe vergelyk.\",\"Reg! Die as begin by {0}, so die verskil lyk groter as wat dit is.\"]}), document.getElementById('g7-s2007')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Lees die getalle op die as voordat jy na die stawe kyk.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Wat is misleidend in hierdie grafiek?<svg viewBox=\"0 0 386 242\" style=\"width:100%;max-width:300px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">80</text><line x1=\"50\" y1=\"169.0\" x2=\"370\" y2=\"169.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"174.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">82</text><line x1=\"50\" y1=\"124.0\" x2=\"370\" y2=\"124.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"129.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">84</text><line x1=\"50\" y1=\"79.0\" x2=\"370\" y2=\"79.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"84.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">86</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">88</text><rect x=\"75.6\" y=\"169.0\" width=\"108.8\" height=\"45.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"235.6\" y=\"79.0\" width=\"108.8\" height=\"135.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"130.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">2025</text><text x=\"290.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">2026</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Slaagsyfer (%)</text></svg>",
     "options": [
      "Daar is net twee stawe.",
      "Die stawe is oranje.",
      "Die as begin nie by 0 nie.",
      "Dit wys persentasies."
     ],
     "answer": 2,
     "topic": "Dink oor die data"
    },
    {
     "type": "input",
     "text": "Wat is die regte verskil tussen die twee stawe, in %?<svg viewBox=\"0 0 386 242\" style=\"width:100%;max-width:300px;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><line x1=\"50\" y1=\"214.0\" x2=\"370\" y2=\"214.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"219.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">80</text><line x1=\"50\" y1=\"169.0\" x2=\"370\" y2=\"169.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"174.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">82</text><line x1=\"50\" y1=\"124.0\" x2=\"370\" y2=\"124.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"129.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">84</text><line x1=\"50\" y1=\"79.0\" x2=\"370\" y2=\"79.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"84.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">86</text><line x1=\"50\" y1=\"34.0\" x2=\"370\" y2=\"34.0\" stroke=\"currentColor\" stroke-opacity=\".25\"/><text x=\"43.0\" y=\"39.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"end\" fill=\"currentColor\">88</text><rect x=\"75.6\" y=\"169.0\" width=\"108.8\" height=\"45.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><rect x=\"235.6\" y=\"79.0\" width=\"108.8\" height=\"135.0\" fill=\"#f59e0b\" fill-opacity=\".85\" stroke=\"currentColor\" stroke-width=\"1.8\"/><text x=\"130.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">2025</text><text x=\"290.0\" y=\"233.0\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"currentColor\">2026</text><path d=\"M50 26 V214 H376\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><text x=\"4.0\" y=\"16.0\" font-size=\"15\" font-weight=\"700\" text-anchor=\"start\" fill=\"currentColor\">Slaagsyfer (%)</text></svg>",
     "answer": "4",
     "altAnswers": [
      "4%"
     ],
     "topic": "Dink oor die data"
    },
    {
     "type": "mc",
     "text": "Jy wil die presiese punte van 25 leerders in 'n klein spasie wys. Watter een is die beste?",
     "options": [
      "'n dubbelstaafgrafiek",
      "'n sirkelgrafiek",
      "'n stam-en-blaar-diagram",
      "'n histogram"
     ],
     "answer": 2,
     "topic": "Dink oor die data"
    },
    {
     "type": "mc",
     "text": "“9 uit 10 mense is mal oor ons sap!” Hulle het 10 mense in die sapwinkel gevra. Wat is die probleem?",
     "options": [
      "Hulle moet 100% gebruik.",
      "Die steekproef is klein en bevooroordeeld.",
      "9 is nie 10 nie.",
      "Sap is gesond."
     ],
     "answer": 1,
     "topic": "Dink oor die data"
    },
    {
     "type": "input",
     "text": "Sewe huise in 'n straat kos (in R1 000): 600; 650; 650; 700; 750; 800; 4 250. Wat is die gemiddelde, in R1 000?",
     "answer": "1 200",
     "topic": "Dink oor die data"
    },
    {
     "type": "mc",
     "text": "'n Agent sê: “Die gemiddelde huis in hierdie straat kos R1 200 000.” Die pryse in R1 000 is 600; 650; 650; 700; 750; 800; 4 250. Watter getal gee 'n beter idee?",
     "options": [
      "die mediaan, R700 000",
      "die variasiewydte, R3 650 000",
      "die grootste, R4 250 000",
      "die gemiddelde, R1 200 000"
     ],
     "answer": 0,
     "topic": "Dink oor die data"
    },
    {
     "type": "input",
     "text": "'n Dorp het 120 besoekers in Januarie gehad, 150 in Februarie en 180 in Maart. As dit so aangaan, hoeveel besoekers voorspel jy vir Mei?",
     "answer": "240",
     "topic": "Dink oor die data"
    },
    {
     "type": "input",
     "text": "Op 'n grafiek met 'n as wat by 50 begin, eindig staaf A by 60 en staaf B by 80. Hoeveel keer so hoog <strong>lyk</strong> B?",
     "answer": "3",
     "topic": "Dink oor die data"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 20,
  "chapterName": "Datahantering",
  "topics": [
   {
    "name": "Versamel data",
    "questions": [
     {
      "num": "1",
      "text": "Noem die populasie, en beskryf 'n regverdige steekproef.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel uur gebruik Graad 7-leerders in jou skool 'n foon?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Hoeveel plastiek lê op 'n strand?",
        "marks": 2
       }
      ]
     },
     {
      "num": "2",
      "text": "Begin jou eie dataprojek.",
      "parts": [
       {
        "label": "a)",
        "text": "Skryf 'n vraag oor jou skool of jou gemeenskap.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Skryf een ja/nee-vraag en twee meerkeusevrae vir 'n vraelys.",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "Vra ten minste 20 mense en hou die antwoorde vir die volgende temas.",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Organiseer data",
    "questions": [
     {
      "num": "3",
      "text": "Die hoogtes van 15 saailinge in millimeter: 23, 31, 45, 28, 36, 31, 52, 40, 37, 29, 31, 44, 38, 50, 26",
      "parts": [
       {
        "label": "a)",
        "text": "Teken 'n stam-en-blaar-diagram.",
        "marks": 4
       },
       {
        "label": "b)",
        "text": "Maak 'n frekwensietabel met die intervalle 20–29, 30–39, 40–49 en 50–59.",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "Watter interval het die meeste saailinge?",
        "marks": 1
       }
      ]
     },
     {
      "num": "4",
      "text": "Maak 'n telmerktabel van die kleure van die eerste 30 motors wat jy sien. Wat sal jy met skaars kleure doen?",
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
    "name": "Gemiddelde, mediaan, modus",
    "questions": [
     {
      "num": "5",
      "text": "'n Netbalspan se doele in 8 wedstryde: 18, 25, 21, 18, 30, 24, 18, 22",
      "parts": [
       {
        "label": "a)",
        "text": "Gemiddelde",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Mediaan",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "Modus",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "Variasiewydte",
        "marks": 1
       }
      ]
     },
     {
      "num": "6",
      "text": "Skryf vyf getalle met 'n gemiddelde van 10 en 'n variasiewydte van 8.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     },
     {
      "num": "7",
      "text": "'n Skoenwinkel wil net een grootte bestel. Watter een gebruik die winkel: gemiddelde, mediaan of modus? Hoekom?",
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
    "name": "Staafgrafieke",
    "questions": [
     {
      "num": "8",
      "text": "Reënval in millimeter:<div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Maand</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">Jan</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">Feb</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">Mrt</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">Apr</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Durban</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">130</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">115</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">120</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">75</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Kaapstad</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">15</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">15</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">20</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">45</td></tr></table></div>",
      "parts": [
       {
        "label": "a)",
        "text": "Teken 'n dubbelstaafgrafiek met 'n sleutel.",
        "marks": 6
       },
       {
        "label": "b)",
        "text": "In watter maand is die verskil die kleinste?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "Watter stad het 'n totaal van 440 mm gehad?",
        "marks": 1
       }
      ]
     },
     {
      "num": "9",
      "text": "Teken 'n staafgrafiek van een vraag uit jou eie vraelys.",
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
    "name": "Histogramme",
    "questions": [
     {
      "num": "10",
      "text": "Die massas van 30 skooltasse:<div style=\"overflow-x:auto;margin:8px 0\"><table style=\"border-collapse:collapse\"><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Massa (kg)</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">0–2</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">2–4</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">4–6</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">6–8</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">8–10</td></tr><tr><th style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:800\">Tasse</th><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">2</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">7</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">11</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">8</td><td style=\"border:1.5px solid currentColor;padding:6px 10px;min-width:26px;text-align:center;font-size:18px;font-weight:600\">2</td></tr></table></div>",
      "parts": [
       {
        "label": "a)",
        "text": "Teken die histogram. ('n Tas van presies 4 kg hoort in 4–6.)",
        "marks": 5
       },
       {
        "label": "b)",
        "text": "Hoeveel tasse is 6 kg of swaarder?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Watter breuk is dit?",
        "marks": 1
       }
      ]
     },
     {
      "num": "11",
      "text": "Verduidelik twee verskille tussen 'n staafgrafiek en 'n histogram.",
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
    "name": "Sirkelgrafieke",
    "questions": [
     {
      "num": "12",
      "text": "'n Gesin gee R12 000 per maand uit:<svg viewBox=\"0 0 220 220\" style=\"width:200px;max-width:100%;display:block;margin:8px auto\" role=\"img\" aria-hidden=\"true\"><path d=\"M110 110 L110.0 8.0 A102 102 0 0 1 192.5 170.0 Z\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"168.8\" y=\"87\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">35%</text><path d=\"M110 110 L192.5 170.0 A102 102 0 0 1 27.5 170.0 Z\" fill=\"#38bdf8\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"110.0\" y=\"183\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">30%</text><path d=\"M110 110 L27.5 170.0 A102 102 0 0 1 13.0 78.5 Z\" fill=\"#9ed43c\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"44.8\" y=\"127.3\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">15%</text><path d=\"M110 110 L13.0 78.5 A102 102 0 0 1 110.0 8.0 Z\" fill=\"#f472b6\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"71.2\" y=\"63.6\" font-size=\"20\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">20%</text></svg><div style=\"display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;font-weight:700;margin:4px 0 8px\"><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f59e0b;vertical-align:-2px\"></span> kos</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#38bdf8;vertical-align:-2px\"></span> huis</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#9ed43c;vertical-align:-2px\"></span> vervoer</span><span><span style=\"display:inline-block;width:14px;height:14px;border:1px solid #111;background:#f472b6;vertical-align:-2px\"></span> ander</span></div>",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel gee hulle aan kos uit?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Hoeveel meer gaan aan die huis as aan vervoer?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "Watter breuk is “ander”?",
        "marks": 1
       }
      ]
     },
     {
      "num": "13",
      "text": "40 leerders het 'n vrug gekies: appel 20, piesang 10, lemoen 5, druiwe 5. Teken 'n sirkelgrafiek. Gebruik 'n ronde voorwerp.",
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
    "name": "Dink oor die data",
    "questions": [
     {
      "num": "14",
      "text": "'n Koeldrankmaatskappy teken twee stawe: Merk X 48 en Merk Y 52. Die as begin by 46.",
      "parts": [
       {
        "label": "a)",
        "text": "Teken hierdie grafiek, en dan 'n regverdige een wat by 0 begin.",
        "marks": 4
       },
       {
        "label": "b)",
        "text": "Watter merk het die eerste grafiek geteken, dink jy? Hoekom?",
        "marks": 2
       }
      ]
     },
     {
      "num": "15",
      "text": "Skryf 'n verslag van 5 sinne oor jou eie dataprojek.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 5
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 20,
  "chapterName": "Hoofstuk 20 — Datahantering",
  "topics": [
   {
    "name": "Versamel data",
    "answers": [
     {
      "num": "Q1a",
      "ans": "Populasie: al die Graad 7-leerders van die skool. Steekproef: byvoorbeeld 5 name uit elke klas getrek.",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "Populasie: die hele strand. Steekproef: byvoorbeeld tien vierkante van 1 m² op verskillende plekke.",
      "note": ""
     },
     {
      "num": "Q2a",
      "ans": "Eie antwoord",
      "note": ""
     },
     {
      "num": "Q2b",
      "ans": "Die keuses mag nie oorvleuel nie en daar moet een vir almal wees.",
      "note": ""
     },
     {
      "num": "Q2c",
      "ans": "Eie data",
      "note": ""
     }
    ]
   },
   {
    "name": "Organiseer data",
    "answers": [
     {
      "num": "Q3a",
      "ans": "2 | 3 6 8 9; 3 | 1 1 1 6 7 8; 4 | 0 4 5; 5 | 0 2",
      "note": ""
     },
     {
      "num": "Q3b",
      "ans": "4; 6; 3; 2",
      "note": "4 + 6 + 3 + 2 = 15"
     },
     {
      "num": "Q3c",
      "ans": "30–39",
      "note": ""
     },
     {
      "num": "Q4",
      "ans": "Eie data. Sit skaars kleure saam as “ander”.",
      "note": ""
     }
    ]
   },
   {
    "name": "Gemiddelde, mediaan, modus",
    "answers": [
     {
      "num": "Q5a",
      "ans": "22",
      "note": "176 ÷ 8 = 22"
     },
     {
      "num": "Q5b",
      "ans": "21,5",
      "note": "(21 + 22) ÷ 2 = 21,5"
     },
     {
      "num": "Q5c",
      "ans": "18",
      "note": ""
     },
     {
      "num": "Q5d",
      "ans": "12",
      "note": "30 − 18 = 12"
     },
     {
      "num": "Q6",
      "ans": "byvoorbeeld 6; 8; 10; 12; 14 (som 50, variasiewydte 14 − 6 = 8)",
      "note": ""
     },
     {
      "num": "Q7",
      "ans": "die modus",
      "note": "Dit is die grootte wat die meeste mense koop."
     }
    ]
   },
   {
    "name": "Staafgrafieke",
    "answers": [
     {
      "num": "Q8a",
      "ans": "Stappe van 20 tot by 140 werk goed.",
      "note": ""
     },
     {
      "num": "Q8b",
      "ans": "April",
      "note": "75 − 45 = 30"
     },
     {
      "num": "Q8c",
      "ans": "Durban",
      "note": "130 + 115 + 120 + 75 = 440"
     },
     {
      "num": "Q9",
      "ans": "Titel, name op albei asse, gelyke stappe en gelyke stawe",
      "note": ""
     }
    ]
   },
   {
    "name": "Histogramme",
    "answers": [
     {
      "num": "Q10a",
      "ans": "Die stawe raak. Rande by 0, 2, 4, 6, 8, 10.",
      "note": ""
     },
     {
      "num": "Q10b",
      "ans": "10",
      "note": "8 + 2 = 10"
     },
     {
      "num": "Q10c",
      "ans": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>3</span></span>",
      "note": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">10</span><span>30</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>3</span></span>"
     },
     {
      "num": "Q11",
      "ans": "Stawe met gapings wys kategorieë; stawe wat raak, wys getalintervalle in volgorde.",
      "note": ""
     }
    ]
   },
   {
    "name": "Sirkelgrafieke",
    "answers": [
     {
      "num": "Q12a",
      "ans": "R4 200",
      "note": "35 × 120 = 4 200"
     },
     {
      "num": "Q12b",
      "ans": "R1 800",
      "note": "30 − 15 = 15; 15 × 120 = 1 800"
     },
     {
      "num": "Q12c",
      "ans": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>5</span></span>",
      "note": "<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">20</span><span>100</span></span> = <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>5</span></span>"
     },
     {
      "num": "Q13",
      "ans": "appel <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>2</span></span> (50%), piesang <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>4</span></span> (25%), lemoen en druiwe <span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:800;margin:0 2px\"><span style=\"border-bottom:2px solid currentColor;padding:0 3px\">1</span><span>8</span></span> (12,5%) elk",
      "note": ""
     }
    ]
   },
   {
    "name": "Dink oor die data",
    "answers": [
     {
      "num": "Q14a",
      "ans": "In die eerste grafiek is staaf Y 3 keer so hoog; in die tweede is hulle byna gelyk.",
      "note": ""
     },
     {
      "num": "Q14b",
      "ans": "Merk Y, want dit lyk daar baie beter",
      "note": ""
     },
     {
      "num": "Q15",
      "ans": "Wat jy gevra het en vir wie, wat jy gevind het (met 'n gemiddelde, mediaan of modus), wat dit beteken, en wat met die data verkeerd kan wees",
      "note": ""
     }
    ]
   }
  ]
 }
});
