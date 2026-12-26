// Math Magician — Grade 6, Chapter 8 (Datahantering) — Afrikaans
// Generated from one bilingual source (scripts/math-gr6/gen_ch8.js); edit both languages there.
MathMagician.registerChapter(8, {
 "topics": [
  {
   "id": 801,
   "chapter": 8,
   "name": "Data versamel en sorteer",
   "fullName": "Versamel data en sorteer dit in intervalle",
   "lesson": {
    "heading": "Versamel data en sorteer dit in intervalle",
    "sub": "Hoofstuk 8 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/water.webp\" srcset=\"/assets/stickers/water@2x.webp 2x\" alt=\"\"><p>Hoe lank reis leerders in jou skool elke oggend? Om so 'n vraag te beantwoord, versamel ons <strong>data</strong>: feite en getalle oor mense of dinge.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Vra, tel, sorteer</div><p>'n <strong>Vraelys</strong> is 'n lys vrae. In hierdie graad gebruik ons vrae met die antwoord <strong>ja</strong> of <strong>nee</strong>, byvoorbeeld: “Herwin julle by die huis?”<br>Tel die antwoorde met <strong>telmerke</strong>. Elke vyfde merk gaan oordwars: <svg viewBox=\"0 0 84 42\" style=\"height:38px;display:inline-block;vertical-align:middle;margin:0 6px\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M6 6 V36\"/><path d=\"M16 6 V36\"/><path d=\"M26 6 V36\"/><path d=\"M36 6 V36\"/><path d=\"M6 34 L44 8\"/><path d=\"M60 6 V36\"/><path d=\"M70 6 V36\"/></g></svg> = 7.<br>As daar baie verskillende getalle is, sorteer jy hulle in <strong>intervalle</strong> (groepe wat ewe groot is), soos 10 – 19 en 20 – 29.<br>Kan jy nie almal vra nie? Vra dan 'n <strong>regverdige</strong> groep: allerhande mense, en nie net jou vriende of net een klas nie.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Sorteer hierdie reistye (in minute) in intervalle</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>5; 12; 18; 25; 31; 8; 15; 22; 10; 45; 14; 27; 35; 9; 20; 16; 38; 24; 11; 29</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Gaan een getal op 'n slag deur die lys. Maak 'n telmerk langs die regte interval.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">Minute</th><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">Leerders</th></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">0 – 9</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">3</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">10 – 19</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">7</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">20 – 29</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">6</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">30 – 39</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">3</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">40 – 49</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">1</td></tr></table></span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Toets: 3 + 7 + 6 + 3 + 1 = 20, en daar is 20 getalle in die lys.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Van 'n klein groep na die hele skool</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Jy vra 25 leerders. 5 van hulle kom met 'n fiets skool toe. Die skool het 500 leerders.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Hoeveel groepe van 25 is daar in die skool? <span class=\"math\">500 ÷ 25 = 20</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Verwag omtrent 5 in elke groep: <span class=\"math\">20 × 5 = 100</span> leerders. Dit is nie presies nie, maar dit is 'n goeie skatting as jou groep regverdig is.</span></div></div><div class=\"g4-sim\" id=\"g6-s801\"><h4>🎮 Sorteer in intervalle</h4><p class=\"how\">Tel hoeveel getalle in elke interval hoort.</p><p data-k=\"task\" style=\"font-size:20px;font-weight:800;margin:6px 0\"></p><div data-k=\"data\" style=\"text-align:center\"></div><div data-k=\"tb\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const task = q(root, 'task'), data = q(root, 'data'), tb = q(root, 'tb'), out = q(root, 'out');\n  let v = [], lo = 0, st = 10, set = -1;\n  const inI = (x, i) => x >= lo + i * st && x < lo + (i + 1) * st, nm = i => (lo + i * st) + ' – ' + (lo + (i + 1) * st - 1);\n  const show = hi => { data.innerHTML = v.map(x => '<span style=\"display:inline-block;min-width:34px;text-align:center;margin:3px;padding:4px 5px;border:2px solid ' + (hi !== undefined && inI(x, hi) ? '#f59e0b;background:rgba(245,158,11,.25)' : 'rgba(148,163,184,.5)') + ';border-radius:6px;font-size:18px;font-weight:800\">' + x + '</span>').join(''); };\n  function fresh() {\n    const o = set; do set = rnd(0, L.sets.length - 1); while (set === o);\n    [, lo, st] = L.sets[set]; v = Array.from({ length: rnd(13, 18) }, () => rnd(lo, lo + 4 * st - 1)); v[0] = lo + st; v[1] = lo + 2 * st - 1; v.sort(() => Math.random() - 0.5);\n    task.innerHTML = L.sets[set][0]; show();\n    tb.innerHTML = '<table style=\"margin:8px auto;border-collapse:collapse;font-size:18px\"><tr><th style=\"padding:4px 14px;text-align:left\">' + L.int + '</th><th style=\"padding:4px 10px\">' + L.freq + '</th></tr>' + [0, 1, 2, 3].map(i => '<tr><td style=\"padding:3px 14px;font-weight:800\">' + nm(i) + '</td><td style=\"padding:3px 10px;text-align:center\"><input class=\"g4-input\" data-i=\"' + i + '\" inputmode=\"numeric\" aria-label=\"' + nm(i) + '\" style=\"width:64px\"></td></tr>').join('') + '</table>';\n    out.className = 'g4-out'; out.innerHTML = L.ask(v.length);\n  }\n  function check() {\n    let first = -1, sum = 0;\n    [0, 1, 2, 3].forEach(i => { const e = tb.querySelector('[data-i=\"' + i + '\"]'), n = num(e.value), w = v.filter(x => inI(x, i)).length; sum += w; e.style.borderColor = n === w ? '#22c55e' : '#f43f5e'; if (n !== w && first < 0) first = i; });\n    show(first < 0 ? undefined : first); out.className = 'g4-out ' + (first < 0 ? 'good' : 'bad');\n    out.innerHTML = first < 0 ? L.good(sum) : L.bad(nm(first), lo + first * st, lo + (first + 1) * st - 1);\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"int\":\"Interval\",\"freq\":\"Hoeveel\",\"sets\":[[\"Liter water wat huise per dag gebruik\",100,25],[\"Punte uit 50\",10,10],[\"Ouderdomme van mense by 'n kliniek\",0,20],[\"Temperatuur om 12-uur die middag, in °C\",12,5],[\"Minute wat leerders in 'n week lees\",30,30]],\"ask\":{\"__fn\":\"n => `Daar is ${n} getalle. Jou antwoorde moet saam ${n} wees.`\"},\"good\":{\"__fn\":\"n => `Reg! Al ${n} getalle is in die regte interval.`\"},\"bad\":{\"__fn\":\"(t, a, b) => `Kyk na die interval ${t}. Die getalle van ${a} tot ${b} is nou oranje. Tel hulle.`\"}}), document.getElementById('g6-s801')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Intervalle mag nie oorvleuel nie. Met 10 – 20 en 20 – 30 sal jy nie weet waar om 20 te sit nie.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Watter getal wys hierdie telmerke?<svg viewBox=\"0 0 192 42\" style=\"height:38px;display:inline-block;vertical-align:middle;margin:0 6px\" role=\"img\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M6 6 V36\"/><path d=\"M16 6 V36\"/><path d=\"M26 6 V36\"/><path d=\"M36 6 V36\"/><path d=\"M6 34 L44 8\"/><path d=\"M60 6 V36\"/><path d=\"M70 6 V36\"/><path d=\"M80 6 V36\"/><path d=\"M90 6 V36\"/><path d=\"M60 34 L98 8\"/><path d=\"M114 6 V36\"/><path d=\"M124 6 V36\"/><path d=\"M134 6 V36\"/><path d=\"M144 6 V36\"/><path d=\"M114 34 L152 8\"/><path d=\"M168 6 V36\"/><path d=\"M178 6 V36\"/></g></svg>",
     "answer": "17",
     "topic": "Data versamel en sorteer"
    },
    {
     "type": "mc",
     "text": "Watter vraag kan jy met net ja of nee beantwoord?",
     "options": [
      "Het julle 'n watertenk by die huis?",
      "Wat is jou gunstelingvrug?",
      "Hoe kom jy by die skool?",
      "Hoe oud is jy?"
     ],
     "answer": 0,
     "topic": "Data versamel en sorteer"
    },
    {
     "type": "input",
     "text": "Ouderdomme by 'n kliniek: 34; 7; 41; 29; 38; 62; 30; 15; 39; 40. Hoeveel ouderdomme is in die interval 30 – 39?",
     "answer": "4",
     "topic": "Data versamel en sorteer"
    },
    {
     "type": "input",
     "text": "Die tabel wys hoe lank 'n ander klas skool toe reis. Hoeveel leerders is daar altesaam?<table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">Minute</th><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">Leerders</th></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">0 – 9</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">5</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">10 – 19</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">8</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">20 – 29</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">9</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">30 – 39</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">4</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">40 – 49</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">2</td></tr></table>",
     "answer": "28",
     "topic": "Data versamel en sorteer"
    },
    {
     "type": "mc",
     "text": "Die intervalle is 100 – 119; 120 – 139; 140 – 159. In watter interval hoort 140?",
     "options": [
      "in twee intervalle",
      "100 – 119",
      "120 – 139",
      "140 – 159"
     ],
     "answer": 3,
     "topic": "Data versamel en sorteer"
    },
    {
     "type": "mc",
     "text": "Jy wil weet van watter sport die leerders in jou skool die meeste hou. Watter groep is die regverdigste om te vra?",
     "options": [
      "jou beste vriende",
      "net die Graad 1-leerders",
      "10 leerders uit elke graad",
      "die sokkerspan"
     ],
     "answer": 2,
     "topic": "Data versamel en sorteer"
    },
    {
     "type": "input",
     "text": "32 leerders het 'n toets geskryf. Die tabel wys hul punte, maar een getal kort. Wat is □?<table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">Punte</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">0 – 9</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">10 – 19</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">20 – 29</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">30 – 39</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">Leerders</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">4</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">9</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">□</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">8</td></tr></table>",
     "answer": "11",
     "topic": "Data versamel en sorteer"
    },
    {
     "type": "input",
     "text": "In 'n groep van 20 leerders reis 10 leerders 20 minute of langer. Die skool het 640 leerders. Omtrent hoeveel leerders in die hele skool verwag jy reis 20 minute of langer?",
     "answer": "320",
     "topic": "Data versamel en sorteer"
    }
   ]
  },
  {
   "id": 802,
   "chapter": 8,
   "name": "Modus en mediaan",
   "fullName": "Vind die modus en die mediaan",
   "lesson": {
    "heading": "Vind die modus en die mediaan",
    "sub": "Hoofstuk 8 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/leather-shoe.webp\" srcset=\"/assets/stickers/leather-shoe@2x.webp 2x\" alt=\"\"><p>'n Skoenwinkel verkoop baie groottes. Watter grootte moet hulle die meeste bestel? En wat is die grootte in die middel? Een getal kan ons baie van 'n hele lys vertel.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Modus en mediaan</div><p>Die <strong>modus</strong> is die waarde wat die <strong>meeste voorkom</strong>.<br>Die <strong>mediaan</strong> is die waarde in die <strong>middel</strong> as al die waardes in volgorde is. Daar is ewe veel waardes voor dit as ná dit.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Skoengroottes: 5; 3; 6; 5; 4; 7; 5. Vind die modus en die mediaan.</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Skryf die waardes in volgorde: 3; 4; 5; 5; 5; 6; 7</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Modus: 5 kom drie keer voor, meer as enige ander grootte.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Mediaan: daar is 7 waardes, so die 4de een is in die middel. Die mediaan is 5.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Toetspunte: 18; 9; 14; 9; 20</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>In volgorde: 9; 9; 14; 18; 20</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Modus: 9. Mediaan: 14, die 3de van die 5 waardes.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Die modus en die mediaan hoef nie dieselfde te wees nie.</span></div></div><div class=\"g4-sim\" id=\"g6-s802\"><h4>🎮 Rangskik en vind</h4><p class=\"how\">Tik op die getalle van die kleinste na die grootste. Tik dan die mediaan en die modus in.</p><p data-k=\"task\" style=\"font-size:20px;font-weight:800;margin:6px 0\"></p><div class=\"g4-row\" data-k=\"box\" style=\"min-height:48px\"></div><div data-k=\"line\" style=\"text-align:center;margin:8px 0\"></div><div class=\"g4-row\" style=\"align-items:center;font-size:19px\"><span>Mediaan</span><input class=\"g4-input\" data-k=\"med\" inputmode=\"numeric\" aria-label=\"mediaan\" style=\"width:70px\"><span>Modus</span><input class=\"g4-input\" data-k=\"mod\" inputmode=\"numeric\" aria-label=\"modus\" style=\"width:70px\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, shuffle } = window.G4;\n  const task = q(root, 'task'), box = q(root, 'box'), line = q(root, 'line'), med = q(root, 'med'), mod = q(root, 'mod'), out = q(root, 'out');\n  let v = [], done = [], set = 0, md = 0, mo = 0;\n  const say = (c, t) => { out.className = 'g4-out' + (c ? ' ' + c : ''); out.innerHTML = t; };\n  function draw(mark) {\n    box.innerHTML = v.map((x, i) => done.includes(i) ? '' : '<button class=\"g4-btn ghost\" data-i=\"' + i + '\" style=\"min-width:58px;font-size:20px\">' + x + '</button>').join('');\n    const mid = (v.length - 1) / 2;\n    line.innerHTML = v.map((_, i) => '<span style=\"display:inline-block;min-width:34px;height:36px;line-height:34px;margin:2px;text-align:center;font-size:18px;font-weight:800;border-bottom:4px solid ' + (mark && i === mid ? '#f59e0b' : 'rgba(148,163,184,.6)') + '\">' + (i < done.length ? v[done[i]] : '') + '</span>').join('');\n  }\n  function fresh() {\n    const n = [5, 7, 7, 9][rnd(0, 3)], o = set; do set = rnd(0, L.sets.length - 1); while (set === o); const [, a, b] = L.sets[set], s = new Set(); while (s.size < n - 1) s.add(rnd(a, b));\n    v = [...s]; mo = v[rnd(0, v.length - 1)]; v.push(mo); if (n === 9) { const i = v.findIndex(x => x !== mo); v[i] = mo; }\n    const so = v.slice().sort((x, y) => x - y); md = so[(n - 1) / 2]; v = shuffle(v); done = []; med.value = mod.value = ''; med.style.borderColor = mod.style.borderColor = '';\n    task.innerHTML = L.sets[set][0]; draw(); say('', L.ask);\n  }\n  function check() {\n    if (done.length < v.length) return say('bad', L.first);\n    const a = num(med.value) === md, b = num(mod.value) === mo; med.style.borderColor = a ? '#22c55e' : '#f43f5e'; mod.style.borderColor = b ? '#22c55e' : '#f43f5e'; draw(true);\n    say(a && b ? 'good' : 'bad', a && b ? L.good(md, mo) : !a ? L.badMed((v.length - 1) / 2) : L.badMod);\n  }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.i) { const i = +b.dataset.i, rest = v.filter((_, j) => !done.includes(j)); if (v[i] !== Math.min(...rest)) return say('bad', L.small(v[i])); done.push(i); draw(); return say('', done.length === v.length ? L.now : L.ask); }\n    if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"sets\":[[\"Temperature in °C\",8,34],[\"Doele wat spanne aangeteken het\",1,15],[\"Punte uit 50\",15,49],[\"Ouderdomme van mense in 'n taxi\",6,70]],\"ask\":\"Watter getal is die kleinste een wat oor is?\",\"small\":{\"__fn\":\"n => `${n} is nie die kleinste een wat oor is nie.`\"},\"now\":\"In volgorde! Vind nou die middelste waarde en die waarde wat die meeste voorkom.\",\"first\":\"Rangskik eers al die getalle.\",\"good\":{\"__fn\":\"(a, b) => `Reg! Die mediaan is ${a} en die modus is ${b}.`\"},\"badMed\":{\"__fn\":\"n => `Die mediaan is die middelste waarde. Daar is ${n} waardes voor dit en ${n} waardes ná dit. Kyk na die oranje lyn.`\"},\"badMod\":\"Die mediaan is reg. Die modus is die waarde wat die meeste voorkom.\"}), document.getElementById('g6-s802')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Rangskik altyd die waardes voordat jy die mediaan soek. Die middel van 'n deurmekaar lys is nie die mediaan nie.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Wat is die modus van 4; 7; 7; 9; 3?",
     "answer": "7",
     "topic": "Modus en mediaan"
    },
    {
     "type": "mc",
     "text": "Wat is die mediaan?",
     "options": [
      "al die waardes saamgetel",
      "die middelste waarde as die waardes in volgorde is",
      "die grootste waarde",
      "die waarde wat die meeste voorkom"
     ],
     "answer": 1,
     "topic": "Modus en mediaan"
    },
    {
     "type": "input",
     "text": "Wat is die mediaan van 12; 5; 9; 20; 7?",
     "answer": "9",
     "topic": "Modus en mediaan"
    },
    {
     "type": "input",
     "text": "Sewe leerders het soveel blikkies versamel: 38; 45; 29; 41; 38; 52; 33. Wat is die mediaan?",
     "answer": "38",
     "topic": "Modus en mediaan"
    },
    {
     "type": "mc",
     "text": "'n Winkel het hierdie hempgroottes verkoop: M; L; S; M; XL; M; L; S; M. Wat is die modus?",
     "options": [
      "S",
      "M",
      "L",
      "XL"
     ],
     "answer": 1,
     "topic": "Modus en mediaan"
    },
    {
     "type": "input",
     "text": "Vyftien leerders staan in 'n ry van die kortste na die langste. In watter posisie is die leerder met die mediaanlengte? Tik net die getal.",
     "answer": "8",
     "altAnswers": [
      "8th",
      "8ste"
     ],
     "topic": "Modus en mediaan"
    },
    {
     "type": "input",
     "text": "Vyf punte is 8; 10; 12; 15; 20. Die onderwyser verander 20 na 25. Wat is die nuwe mediaan?",
     "answer": "12",
     "topic": "Modus en mediaan"
    },
    {
     "type": "input",
     "text": "Reën in vyf maande, in mm. Dorp A: 42; 65; 38; 71; 50. Dorp B: 88; 35; 61; 90; 74. Hoeveel mm groter is die mediaan van Dorp B as die mediaan van Dorp A?",
     "answer": "24",
     "altAnswers": [
      "24 mm"
     ],
     "topic": "Modus en mediaan"
    }
   ]
  },
  {
   "id": 803,
   "chapter": 8,
   "name": "Dubbelstaafgrafieke",
   "fullName": "Lees, teken en vergelyk met dubbelstaafgrafieke",
   "lesson": {
    "heading": "Lees, teken en vergelyk met dubbelstaafgrafieke",
    "sub": "Hoofstuk 8 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/aluminium-can.webp\" srcset=\"/assets/stickers/aluminium-can@2x.webp 2x\" alt=\"\"><p>Graad 5 en Graad 6 versamel albei rommel vir herwinning. 'n <strong>Dubbelstaafgrafiek</strong> sit die stawe van twee groepe langs mekaar, sodat ons hulle dadelik kan vergelyk.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Dele van 'n dubbelstaafgrafiek</div><p><svg viewBox=\"0 0 400 280\" style=\"width:100%;max-width:440px;display:block;margin:8px 0\" role=\"img\" aria-label=\"Graad 5, Graad 6\"><line x1=\"52\" y1=\"222\" x2=\"388\" y2=\"222\" stroke=\"currentColor\" stroke-opacity=\"1\" stroke-width=\"2.5\"/><text x=\"45\" y=\"228\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">0</text><line x1=\"52\" y1=\"190.33333333333334\" x2=\"388\" y2=\"190.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"196.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">10</text><line x1=\"52\" y1=\"158.66666666666669\" x2=\"388\" y2=\"158.66666666666669\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"164.66666666666669\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">20</text><line x1=\"52\" y1=\"127\" x2=\"388\" y2=\"127\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"133\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">30</text><line x1=\"52\" y1=\"95.33333333333334\" x2=\"388\" y2=\"95.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"101.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">40</text><line x1=\"52\" y1=\"63.66666666666666\" x2=\"388\" y2=\"63.66666666666666\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"69.66666666666666\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">50</text><line x1=\"52\" y1=\"32\" x2=\"388\" y2=\"32\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"38\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">60</text><rect x=\"60\" y=\"95.33333333333334\" width=\"34\" height=\"126.66666666666666\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"94\" y=\"47.83333333333334\" width=\"34\" height=\"174.16666666666666\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"94\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">papier</text><rect x=\"144\" y=\"142.83333333333331\" width=\"34\" height=\"79.16666666666669\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"178\" y=\"111.16666666666666\" width=\"34\" height=\"110.83333333333334\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"178\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">plastiek</text><rect x=\"228\" y=\"174.5\" width=\"34\" height=\"47.5\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"262\" y=\"158.66666666666669\" width=\"34\" height=\"63.333333333333314\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"262\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">blikkies</text><rect x=\"312\" y=\"127\" width=\"34\" height=\"95\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"346\" y=\"190.33333333333334\" width=\"34\" height=\"31.666666666666657\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"346\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">glas</text><text x=\"6\" y=\"17\" font-size=\"18\" fill=\"currentColor\">kg</text><rect x=\"90\" y=\"256\" width=\"17\" height=\"17\" fill=\"#f59e0b\"/><text x=\"113\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Graad 5</text><rect x=\"230\" y=\"256\" width=\"17\" height=\"17\" fill=\"#0284c7\"/><text x=\"253\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Graad 6</text></svg>Hierdie grafiek wys hoeveel kilogram materiaal elke graad herwin het.<br>Die <strong>sleutel</strong> sê vir jou watter kleur by watter groep hoort.<br>Die <strong>skaal</strong> aan die linkerkant gaan in stappe van 10 op. 'n Staaf wat halfpad tussen 20 en 30 eindig, wys 25.<br>'n Grafiek het ook 'n <strong>opskrif</strong> en <strong>byskrifte</strong> nodig.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Hoeveel meer papier het Graad 6 as Graad 5 herwin?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Vind “papier” en lees albei stawe: Graad 5 het 40 kg en Graad 6 het 55 kg.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>55 − 40 = 15, so Graad 6 het 15 kg meer herwin.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Gevolgtrekking: Graad 6 het meer van elke materiaal behalwe glas herwin.</span></div></div><div class=\"g4-sim\" id=\"g6-s803\"><h4>🎮 Vra die grafiek</h4><p class=\"how\">Lees die stawe en beantwoord die vraag. Gebruik die sleutel en die skaal.</p><p data-k=\"title\" style=\"font-size:18px;font-weight:800;margin:6px 0\"></p><div class=\"g4-stage\" data-k=\"g\"></div><p data-k=\"task\" style=\"font-size:20px;font-weight:700;margin:8px 0\"></p><div class=\"g4-row\"><input class=\"g4-input\" data-k=\"ans\" inputmode=\"numeric\" aria-label=\"antwoord\" style=\"width:90px\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const title = q(root, 'title'), g = q(root, 'g'), task = q(root, 'task'), inp = q(root, 'ans'), out = q(root, 'out');\n  let c = {}, k = 0, i = 0, w = 0, set = -1;\n  const sum = a => a.reduce((x, y) => x + y, 0);\n  function fresh() {\n    const o = set; do set = rnd(0, L.sets.length - 1); while (set === o);\n    const s = L.sets[set], step = s[4]; let r = () => rnd(2, 15) * step / 2;\n    do c = { cats: s[2], names: s[1], unit: s[3], step, max: step * 8, a: s[2].map(r), b: s[2].map(r) }; while (c.a.some((x, j) => x === c.b[j]) || sum(c.a) <= sum(c.b));\n    const ok = k; do k = rnd(0, 4); while (k === ok); i = rnd(0, c.cats.length - 1);\n    w = k === 0 ? c.a[i] : k === 1 ? Math.abs(c.a[i] - c.b[i]) : k === 2 ? sum(c.b) : k === 3 ? c.a[i] + c.b[i] : sum(c.a) - sum(c.b);\n    title.innerHTML = s[0]; g.innerHTML = L.dbar(c); task.innerHTML = L.task(k, c.names[0], c.names[1], c.cats[i], c.unit); inp.value = ''; inp.style.borderColor = ''; out.className = 'g4-out'; out.innerHTML = L.ask(step / 2);\n  }\n  function check() {\n    const ok = num(inp.value) === w; inp.style.borderColor = ok ? '#22c55e' : '#f43f5e'; out.className = 'g4-out ' + (ok ? 'good' : 'bad');\n    const A = c.a[i], B = c.b[i], how = k === 0 ? '' : k === 1 ? Math.max(A, B) + ' − ' + Math.min(A, B) + ' = ' + w : k === 2 ? c.b.join(' + ') + ' = ' + w : k === 3 ? A + ' + ' + B + ' = ' + w : sum(c.a) + ' − ' + sum(c.b) + ' = ' + w;\n    out.innerHTML = ok ? L.good + ' ' + how : L.bad(k, c.step / 2);\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });\n  fresh();\n})(__rev({\"dbar\":{\"__fn\":\"function (c) {\\n  const L = 52, B = 222, H = 190, W = 336, y = v => B - v / c.max * H, gw = W / c.cats.length, bw = Math.min(34, gw / 2 - 8);\\n  let s = '';\\n  for (let v = 0; v <= c.max; v += c.step) s += '<line x1=\\\"' + L + '\\\" y1=\\\"' + y(v) + '\\\" x2=\\\"' + (L + W) + '\\\" y2=\\\"' + y(v) + '\\\" stroke=\\\"currentColor\\\" stroke-opacity=\\\"' + (v ? 0.25 : 1) + '\\\" stroke-width=\\\"' + (v ? 1 : 2.5) + '\\\"/><text x=\\\"' + (L - 7) + '\\\" y=\\\"' + (y(v) + 6) + '\\\" text-anchor=\\\"end\\\" font-size=\\\"17\\\" fill=\\\"currentColor\\\">' + v + '</text>';\\n  c.cats.forEach((t, i) => {\\n    const x = L + gw * (i + 0.5);\\n    s += '<rect x=\\\"' + (x - bw) + '\\\" y=\\\"' + y(c.a[i]) + '\\\" width=\\\"' + bw + '\\\" height=\\\"' + (B - y(c.a[i])) + '\\\" fill=\\\"#f59e0b\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1\\\"/><rect x=\\\"' + x + '\\\" y=\\\"' + y(c.b[i]) + '\\\" width=\\\"' + bw + '\\\" height=\\\"' + (B - y(c.b[i])) + '\\\" fill=\\\"#0284c7\\\" stroke=\\\"currentColor\\\" stroke-width=\\\"1\\\"/><text x=\\\"' + x + '\\\" y=\\\"' + (B + 21) + '\\\" text-anchor=\\\"middle\\\" font-size=\\\"17\\\" font-weight=\\\"700\\\" fill=\\\"currentColor\\\">' + t + '</text>';\\n  });\\n  s += '<text x=\\\"6\\\" y=\\\"17\\\" font-size=\\\"18\\\" fill=\\\"currentColor\\\">' + c.unit + '</text>';\\n  s += '<rect x=\\\"90\\\" y=\\\"256\\\" width=\\\"17\\\" height=\\\"17\\\" fill=\\\"#f59e0b\\\"/><text x=\\\"113\\\" y=\\\"270\\\" font-size=\\\"17\\\" font-weight=\\\"700\\\" fill=\\\"currentColor\\\">' + c.names[0] + '</text><rect x=\\\"230\\\" y=\\\"256\\\" width=\\\"17\\\" height=\\\"17\\\" fill=\\\"#0284c7\\\"/><text x=\\\"253\\\" y=\\\"270\\\" font-size=\\\"17\\\" font-weight=\\\"700\\\" fill=\\\"currentColor\\\">' + c.names[1] + '</text>';\\n  return '<svg viewBox=\\\"0 0 400 280\\\" style=\\\"width:100%;max-width:440px;display:block;margin:8px 0\\\" role=\\\"img\\\" aria-label=\\\"' + c.names.join(', ') + '\\\">' + s + '</svg>';\\n}\"},\"sets\":[[\"Besoekers aan die biblioteek\",[\"Seuns\",\"Meisies\"],[\"Ma\",\"Di\",\"Wo\",\"Do\"],\"besoekers\",10],[\"Huise met water en elektrisiteit\",[\"Water\",\"Elektrisiteit\"],[\"A-dorp\",\"B-dorp\",\"C-dorp\"],\"huise\",100],[\"Rommel wat by twee strande opgetel is\",[\"2025\",\"2026\"],[\"plastiek\",\"blikkies\",\"glas\",\"papier\"],\"kg\",20],[\"Sport wat leerders speel\",[\"Graad 6A\",\"Graad 6B\"],[\"sokker\",\"netbal\",\"skaak\"],\"leerders\",2],[\"Groente wat by 'n mark verkoop is\",[\"Vrydag\",\"Saterdag\"],[\"wortels\",\"uie\",\"bone\",\"pampoen\"],\"sakke\",50]],\"task\":{\"__fn\":\"(k, A, B, c, u) => [`${A}: watter getal wys die staaf vir “${c}”?`, `Wat is die verskil tussen ${A} en ${B} vir “${c}”?`, `Tel al die stawe vir ${B} op. Wat is die totaal?`, `Wat het ${A} en ${B} saam vir “${c}”?`, `Vind die totaal vir ${A} en die totaal vir ${B}. Hoeveel groter is die totaal vir ${A}?`][k]\"},\"ask\":{\"__fn\":\"h => `Halfpad tussen twee lyne op die skaal is ${h} meer as die onderste lyn.`\"},\"good\":\"Reg!\",\"bad\":{\"__fn\":\"(k, h) => ['Vind die kleur in die sleutel en volg dan die bokant van die staaf na die skaal. ', 'Lees albei stawe en trek af. ', 'Lees elke staaf van daardie kleur en tel op. ', 'Lees albei stawe en tel op. ', 'Tel eers die stawe van elke kleur op. Trek dan af. '][k] + `'n Halwe stap op die skaal is ${h}.`\"}}), document.getElementById('g6-s803')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Lees altyd die sleutel en die skaal voordat jy antwoord. Een lyn op die skaal kan vir 2, 10 of selfs 100 staan.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Hoeveel kilogram blikkies het Graad 5 herwin?<svg viewBox=\"0 0 400 280\" style=\"width:100%;max-width:440px;display:block;margin:8px 0\" role=\"img\" aria-label=\"Graad 5, Graad 6\"><line x1=\"52\" y1=\"222\" x2=\"388\" y2=\"222\" stroke=\"currentColor\" stroke-opacity=\"1\" stroke-width=\"2.5\"/><text x=\"45\" y=\"228\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">0</text><line x1=\"52\" y1=\"190.33333333333334\" x2=\"388\" y2=\"190.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"196.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">10</text><line x1=\"52\" y1=\"158.66666666666669\" x2=\"388\" y2=\"158.66666666666669\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"164.66666666666669\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">20</text><line x1=\"52\" y1=\"127\" x2=\"388\" y2=\"127\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"133\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">30</text><line x1=\"52\" y1=\"95.33333333333334\" x2=\"388\" y2=\"95.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"101.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">40</text><line x1=\"52\" y1=\"63.66666666666666\" x2=\"388\" y2=\"63.66666666666666\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"69.66666666666666\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">50</text><line x1=\"52\" y1=\"32\" x2=\"388\" y2=\"32\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"38\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">60</text><rect x=\"60\" y=\"95.33333333333334\" width=\"34\" height=\"126.66666666666666\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"94\" y=\"47.83333333333334\" width=\"34\" height=\"174.16666666666666\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"94\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">papier</text><rect x=\"144\" y=\"142.83333333333331\" width=\"34\" height=\"79.16666666666669\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"178\" y=\"111.16666666666666\" width=\"34\" height=\"110.83333333333334\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"178\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">plastiek</text><rect x=\"228\" y=\"174.5\" width=\"34\" height=\"47.5\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"262\" y=\"158.66666666666669\" width=\"34\" height=\"63.333333333333314\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"262\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">blikkies</text><rect x=\"312\" y=\"127\" width=\"34\" height=\"95\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"346\" y=\"190.33333333333334\" width=\"34\" height=\"31.666666666666657\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"346\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">glas</text><text x=\"6\" y=\"17\" font-size=\"18\" fill=\"currentColor\">kg</text><rect x=\"90\" y=\"256\" width=\"17\" height=\"17\" fill=\"#f59e0b\"/><text x=\"113\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Graad 5</text><rect x=\"230\" y=\"256\" width=\"17\" height=\"17\" fill=\"#0284c7\"/><text x=\"253\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Graad 6</text></svg>",
     "answer": "15",
     "altAnswers": [
      "15 kg"
     ],
     "topic": "Dubbelstaafgrafieke"
    },
    {
     "type": "mc",
     "text": "Wat sê die sleutel van 'n dubbelstaafgrafiek vir jou?",
     "options": [
      "watter kleur by watter groep hoort",
      "die grootste getal",
      "wie die grafiek geteken het",
      "die antwoord"
     ],
     "answer": 0,
     "topic": "Dubbelstaafgrafieke"
    },
    {
     "type": "input",
     "text": "Hoeveel meer kilogram plastiek het Graad 6 as Graad 5 herwin?<svg viewBox=\"0 0 400 280\" style=\"width:100%;max-width:440px;display:block;margin:8px 0\" role=\"img\" aria-label=\"Graad 5, Graad 6\"><line x1=\"52\" y1=\"222\" x2=\"388\" y2=\"222\" stroke=\"currentColor\" stroke-opacity=\"1\" stroke-width=\"2.5\"/><text x=\"45\" y=\"228\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">0</text><line x1=\"52\" y1=\"190.33333333333334\" x2=\"388\" y2=\"190.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"196.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">10</text><line x1=\"52\" y1=\"158.66666666666669\" x2=\"388\" y2=\"158.66666666666669\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"164.66666666666669\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">20</text><line x1=\"52\" y1=\"127\" x2=\"388\" y2=\"127\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"133\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">30</text><line x1=\"52\" y1=\"95.33333333333334\" x2=\"388\" y2=\"95.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"101.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">40</text><line x1=\"52\" y1=\"63.66666666666666\" x2=\"388\" y2=\"63.66666666666666\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"69.66666666666666\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">50</text><line x1=\"52\" y1=\"32\" x2=\"388\" y2=\"32\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"38\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">60</text><rect x=\"60\" y=\"95.33333333333334\" width=\"34\" height=\"126.66666666666666\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"94\" y=\"47.83333333333334\" width=\"34\" height=\"174.16666666666666\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"94\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">papier</text><rect x=\"144\" y=\"142.83333333333331\" width=\"34\" height=\"79.16666666666669\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"178\" y=\"111.16666666666666\" width=\"34\" height=\"110.83333333333334\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"178\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">plastiek</text><rect x=\"228\" y=\"174.5\" width=\"34\" height=\"47.5\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"262\" y=\"158.66666666666669\" width=\"34\" height=\"63.333333333333314\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"262\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">blikkies</text><rect x=\"312\" y=\"127\" width=\"34\" height=\"95\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"346\" y=\"190.33333333333334\" width=\"34\" height=\"31.666666666666657\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"346\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">glas</text><text x=\"6\" y=\"17\" font-size=\"18\" fill=\"currentColor\">kg</text><rect x=\"90\" y=\"256\" width=\"17\" height=\"17\" fill=\"#f59e0b\"/><text x=\"113\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Graad 5</text><rect x=\"230\" y=\"256\" width=\"17\" height=\"17\" fill=\"#0284c7\"/><text x=\"253\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Graad 6</text></svg>",
     "answer": "10",
     "altAnswers": [
      "10 kg"
     ],
     "topic": "Dubbelstaafgrafieke"
    },
    {
     "type": "input",
     "text": "Hoeveel kilogram het Graad 5 altesaam herwin?<svg viewBox=\"0 0 400 280\" style=\"width:100%;max-width:440px;display:block;margin:8px 0\" role=\"img\" aria-label=\"Graad 5, Graad 6\"><line x1=\"52\" y1=\"222\" x2=\"388\" y2=\"222\" stroke=\"currentColor\" stroke-opacity=\"1\" stroke-width=\"2.5\"/><text x=\"45\" y=\"228\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">0</text><line x1=\"52\" y1=\"190.33333333333334\" x2=\"388\" y2=\"190.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"196.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">10</text><line x1=\"52\" y1=\"158.66666666666669\" x2=\"388\" y2=\"158.66666666666669\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"164.66666666666669\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">20</text><line x1=\"52\" y1=\"127\" x2=\"388\" y2=\"127\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"133\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">30</text><line x1=\"52\" y1=\"95.33333333333334\" x2=\"388\" y2=\"95.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"101.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">40</text><line x1=\"52\" y1=\"63.66666666666666\" x2=\"388\" y2=\"63.66666666666666\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"69.66666666666666\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">50</text><line x1=\"52\" y1=\"32\" x2=\"388\" y2=\"32\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"38\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">60</text><rect x=\"60\" y=\"95.33333333333334\" width=\"34\" height=\"126.66666666666666\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"94\" y=\"47.83333333333334\" width=\"34\" height=\"174.16666666666666\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"94\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">papier</text><rect x=\"144\" y=\"142.83333333333331\" width=\"34\" height=\"79.16666666666669\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"178\" y=\"111.16666666666666\" width=\"34\" height=\"110.83333333333334\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"178\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">plastiek</text><rect x=\"228\" y=\"174.5\" width=\"34\" height=\"47.5\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"262\" y=\"158.66666666666669\" width=\"34\" height=\"63.333333333333314\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"262\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">blikkies</text><rect x=\"312\" y=\"127\" width=\"34\" height=\"95\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"346\" y=\"190.33333333333334\" width=\"34\" height=\"31.666666666666657\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"346\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">glas</text><text x=\"6\" y=\"17\" font-size=\"18\" fill=\"currentColor\">kg</text><rect x=\"90\" y=\"256\" width=\"17\" height=\"17\" fill=\"#f59e0b\"/><text x=\"113\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Graad 5</text><rect x=\"230\" y=\"256\" width=\"17\" height=\"17\" fill=\"#0284c7\"/><text x=\"253\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Graad 6</text></svg>",
     "answer": "110",
     "altAnswers": [
      "110 kg"
     ],
     "topic": "Dubbelstaafgrafieke"
    },
    {
     "type": "mc",
     "text": "Van watter materiaal het Graad 5 meer as Graad 6 herwin?<svg viewBox=\"0 0 400 280\" style=\"width:100%;max-width:440px;display:block;margin:8px 0\" role=\"img\" aria-label=\"Graad 5, Graad 6\"><line x1=\"52\" y1=\"222\" x2=\"388\" y2=\"222\" stroke=\"currentColor\" stroke-opacity=\"1\" stroke-width=\"2.5\"/><text x=\"45\" y=\"228\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">0</text><line x1=\"52\" y1=\"190.33333333333334\" x2=\"388\" y2=\"190.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"196.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">10</text><line x1=\"52\" y1=\"158.66666666666669\" x2=\"388\" y2=\"158.66666666666669\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"164.66666666666669\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">20</text><line x1=\"52\" y1=\"127\" x2=\"388\" y2=\"127\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"133\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">30</text><line x1=\"52\" y1=\"95.33333333333334\" x2=\"388\" y2=\"95.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"101.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">40</text><line x1=\"52\" y1=\"63.66666666666666\" x2=\"388\" y2=\"63.66666666666666\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"69.66666666666666\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">50</text><line x1=\"52\" y1=\"32\" x2=\"388\" y2=\"32\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"38\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">60</text><rect x=\"60\" y=\"95.33333333333334\" width=\"34\" height=\"126.66666666666666\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"94\" y=\"47.83333333333334\" width=\"34\" height=\"174.16666666666666\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"94\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">papier</text><rect x=\"144\" y=\"142.83333333333331\" width=\"34\" height=\"79.16666666666669\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"178\" y=\"111.16666666666666\" width=\"34\" height=\"110.83333333333334\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"178\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">plastiek</text><rect x=\"228\" y=\"174.5\" width=\"34\" height=\"47.5\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"262\" y=\"158.66666666666669\" width=\"34\" height=\"63.333333333333314\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"262\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">blikkies</text><rect x=\"312\" y=\"127\" width=\"34\" height=\"95\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"346\" y=\"190.33333333333334\" width=\"34\" height=\"31.666666666666657\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"346\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">glas</text><text x=\"6\" y=\"17\" font-size=\"18\" fill=\"currentColor\">kg</text><rect x=\"90\" y=\"256\" width=\"17\" height=\"17\" fill=\"#f59e0b\"/><text x=\"113\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Graad 5</text><rect x=\"230\" y=\"256\" width=\"17\" height=\"17\" fill=\"#0284c7\"/><text x=\"253\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Graad 6</text></svg>",
     "options": [
      "papier",
      "plastiek",
      "blikkies",
      "glas"
     ],
     "answer": 3,
     "topic": "Dubbelstaafgrafieke"
    },
    {
     "type": "mc",
     "text": "Vir watter data is 'n dubbelstaafgrafiek die beste keuse?",
     "options": [
      "die reën in een dorp in een jaar",
      "die tyd op 'n horlosie",
      "die aantal seuns en meisies in vier soorte sport",
      "die hoogte van een boom"
     ],
     "answer": 2,
     "topic": "Dubbelstaafgrafieke"
    },
    {
     "type": "input",
     "text": "Hoeveel meer kilogram het Graad 6 as Graad 5 herwin vir al die materiale saam?<svg viewBox=\"0 0 400 280\" style=\"width:100%;max-width:440px;display:block;margin:8px 0\" role=\"img\" aria-label=\"Graad 5, Graad 6\"><line x1=\"52\" y1=\"222\" x2=\"388\" y2=\"222\" stroke=\"currentColor\" stroke-opacity=\"1\" stroke-width=\"2.5\"/><text x=\"45\" y=\"228\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">0</text><line x1=\"52\" y1=\"190.33333333333334\" x2=\"388\" y2=\"190.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"196.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">10</text><line x1=\"52\" y1=\"158.66666666666669\" x2=\"388\" y2=\"158.66666666666669\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"164.66666666666669\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">20</text><line x1=\"52\" y1=\"127\" x2=\"388\" y2=\"127\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"133\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">30</text><line x1=\"52\" y1=\"95.33333333333334\" x2=\"388\" y2=\"95.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"101.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">40</text><line x1=\"52\" y1=\"63.66666666666666\" x2=\"388\" y2=\"63.66666666666666\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"69.66666666666666\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">50</text><line x1=\"52\" y1=\"32\" x2=\"388\" y2=\"32\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"38\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">60</text><rect x=\"60\" y=\"95.33333333333334\" width=\"34\" height=\"126.66666666666666\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"94\" y=\"47.83333333333334\" width=\"34\" height=\"174.16666666666666\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"94\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">papier</text><rect x=\"144\" y=\"142.83333333333331\" width=\"34\" height=\"79.16666666666669\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"178\" y=\"111.16666666666666\" width=\"34\" height=\"110.83333333333334\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"178\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">plastiek</text><rect x=\"228\" y=\"174.5\" width=\"34\" height=\"47.5\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"262\" y=\"158.66666666666669\" width=\"34\" height=\"63.333333333333314\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"262\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">blikkies</text><rect x=\"312\" y=\"127\" width=\"34\" height=\"95\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"346\" y=\"190.33333333333334\" width=\"34\" height=\"31.666666666666657\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"346\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">glas</text><text x=\"6\" y=\"17\" font-size=\"18\" fill=\"currentColor\">kg</text><rect x=\"90\" y=\"256\" width=\"17\" height=\"17\" fill=\"#f59e0b\"/><text x=\"113\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Graad 5</text><rect x=\"230\" y=\"256\" width=\"17\" height=\"17\" fill=\"#0284c7\"/><text x=\"253\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Graad 6</text></svg>",
     "answer": "10",
     "altAnswers": [
      "10 kg"
     ],
     "topic": "Dubbelstaafgrafieke"
    },
    {
     "type": "input",
     "text": "'n Koper betaal R2 vir 1 kg plastiek en R12 vir 1 kg blikkies. Hoeveel geld kry die twee grade saam vir hul plastiek en blikkies?<svg viewBox=\"0 0 400 280\" style=\"width:100%;max-width:440px;display:block;margin:8px 0\" role=\"img\" aria-label=\"Graad 5, Graad 6\"><line x1=\"52\" y1=\"222\" x2=\"388\" y2=\"222\" stroke=\"currentColor\" stroke-opacity=\"1\" stroke-width=\"2.5\"/><text x=\"45\" y=\"228\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">0</text><line x1=\"52\" y1=\"190.33333333333334\" x2=\"388\" y2=\"190.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"196.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">10</text><line x1=\"52\" y1=\"158.66666666666669\" x2=\"388\" y2=\"158.66666666666669\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"164.66666666666669\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">20</text><line x1=\"52\" y1=\"127\" x2=\"388\" y2=\"127\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"133\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">30</text><line x1=\"52\" y1=\"95.33333333333334\" x2=\"388\" y2=\"95.33333333333334\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"101.33333333333334\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">40</text><line x1=\"52\" y1=\"63.66666666666666\" x2=\"388\" y2=\"63.66666666666666\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"69.66666666666666\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">50</text><line x1=\"52\" y1=\"32\" x2=\"388\" y2=\"32\" stroke=\"currentColor\" stroke-opacity=\"0.25\" stroke-width=\"1\"/><text x=\"45\" y=\"38\" text-anchor=\"end\" font-size=\"17\" fill=\"currentColor\">60</text><rect x=\"60\" y=\"95.33333333333334\" width=\"34\" height=\"126.66666666666666\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"94\" y=\"47.83333333333334\" width=\"34\" height=\"174.16666666666666\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"94\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">papier</text><rect x=\"144\" y=\"142.83333333333331\" width=\"34\" height=\"79.16666666666669\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"178\" y=\"111.16666666666666\" width=\"34\" height=\"110.83333333333334\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"178\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">plastiek</text><rect x=\"228\" y=\"174.5\" width=\"34\" height=\"47.5\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"262\" y=\"158.66666666666669\" width=\"34\" height=\"63.333333333333314\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"262\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">blikkies</text><rect x=\"312\" y=\"127\" width=\"34\" height=\"95\" fill=\"#f59e0b\" stroke=\"currentColor\" stroke-width=\"1\"/><rect x=\"346\" y=\"190.33333333333334\" width=\"34\" height=\"31.666666666666657\" fill=\"#0284c7\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"346\" y=\"243\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">glas</text><text x=\"6\" y=\"17\" font-size=\"18\" fill=\"currentColor\">kg</text><rect x=\"90\" y=\"256\" width=\"17\" height=\"17\" fill=\"#f59e0b\"/><text x=\"113\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Graad 5</text><rect x=\"230\" y=\"256\" width=\"17\" height=\"17\" fill=\"#0284c7\"/><text x=\"253\" y=\"270\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Graad 6</text></svg>",
     "answer": "R540",
     "altAnswers": [
      "540"
     ],
     "topic": "Dubbelstaafgrafieke"
    }
   ]
  },
  {
   "id": 804,
   "chapter": 8,
   "name": "Piktogramme en sirkelgrafieke",
   "fullName": "Lees piktogramme en sirkelgrafieke",
   "lesson": {
    "heading": "Lees piktogramme en sirkelgrafieke",
    "sub": "Hoofstuk 8 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/tree.webp\" srcset=\"/assets/stickers/tree@2x.webp 2x\" alt=\"\"><p>Vier skole het honderde bome geplant. Ons kan nie elke boom teken nie, so <strong>een prentjie staan vir baie bome</strong>. 'n Sirkelgrafiek wys die dele van 'n hele groep.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Piktogram: lees eers die sleutel</div><p><svg viewBox=\"0 0 400 192\" style=\"width:100%;max-width:420px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><text x=\"4\" y=\"30\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Skool A</text><line x1=\"0\" y1=\"42\" x2=\"400\" y2=\"42\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M232 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M266 24 V11 A13 13 0 0 0 266 37 Z\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"4\" y=\"66\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Skool B</text><line x1=\"0\" y1=\"78\" x2=\"400\" y2=\"78\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 60 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 60 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 60 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"4\" y=\"102\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Skool C</text><line x1=\"0\" y1=\"114\" x2=\"400\" y2=\"114\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M232 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M266 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M300 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"4\" y=\"138\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Skool D</text><line x1=\"0\" y1=\"150\" x2=\"400\" y2=\"150\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 132 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 132 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 132 V119 A13 13 0 0 0 185 132 Z\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M20 172 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"42\" y=\"178\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">= 20 bome</text></svg>Een sirkel staan vir 20 bome, 'n halwe sirkel vir 10 bome en 'n kwart sirkel vir 5 bome. Skool D het <span class=\"math\">2 × 20 + 5 = 45</span> bome geplant.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Sirkelgrafiek: dele van 'n geheel</div><p><svg viewBox=\"0 0 160 160\" style=\"width:210px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 80.0 150.0 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"124.0\" y=\"85.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">stap</text><path d=\"M80 80 L80.0 150.0 A70 70 0 0 1 10.0 80.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"48.9\" y=\"116.1\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">taxi</text><path d=\"M80 80 L10.0 80.0 A70 70 0 0 1 30.5 30.5 Z\" fill=\"#4ade80\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"39.3\" y=\"68.2\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">bus</text><path d=\"M80 80 L30.5 30.5 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"63.2\" y=\"44.3\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">motor</text></svg>Hierdie sirkelgrafiek wys hoe leerders by die skool kom. Die hele sirkel is die <strong>hele groep</strong>. Die helfte van die leerders stap, 'n kwart kom met 'n taxi, een agtste met 'n bus en een agtste met 'n motor. Al die dele saam maak 1 geheel.<br>Vergelyk ook die skywe: die helfte van die sirkel is twee keer so groot soos 'n kwart, so twee keer soveel leerders stap as wat met 'n taxi kom.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Daar is 240 leerders in die sirkelgrafiek hierbo. Hoeveel kom met 'n bus?</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Die bus se skyf is een agtste van die sirkel.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>240 ÷ 8 = 30, so 30 leerders kom met 'n bus.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Toets: 120 stap, 60 neem 'n taxi, 30 neem 'n bus en 30 kom met 'n motor: 120 + 60 + 30 + 30 = 240</span></div></div><div class=\"g4-sim\" id=\"g6-s804\"><h4>🎮 Sirkelgrafiekleser</h4><p class=\"how\">Vind die breuk van die skyf. Vind dan daardie breuk van die hele groep.</p><p data-k=\"task\" style=\"font-size:20px;font-weight:700;margin:6px 0\"></p><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 280 280\" style=\"max-width:270px\" aria-hidden=\"true\"></svg></div><div data-k=\"leg\" style=\"text-align:center;margin:6px 0\"></div><div class=\"g4-row\"><input class=\"g4-input\" data-k=\"ans\" inputmode=\"numeric\" aria-label=\"antwoord\" style=\"width:90px\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, shuffle } = window.G4;\n  const svg = q(root, 'svg'), task = q(root, 'task'), leg = q(root, 'leg'), out = q(root, 'out'), inp = q(root, 'ans');\n  const SPLITS = [[[1, 2], [1, 4], [1, 8], [1, 8]], [[1, 3], [1, 3], [1, 6], [1, 6]], [[1, 4], [1, 4], [1, 4], [1, 4]], [[1, 2], [1, 4], [1, 4]], [[1, 2], [1, 6], [1, 6], [1, 6]], [[3, 8], [3, 8], [1, 8], [1, 8]]];\n  const COL = ['#f59e0b', '#38bdf8', '#22c55e', '#f472b6'];\n  let parts = [], N = 0, ask = 0, set = 0;\n  const fr = (n, d) => '<span style=\"display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-weight:900;margin:0 2px;font-size:15px\"><span style=\"border-bottom:2px solid currentColor;padding:0 2px\">' + n + '</span><span>' + d + '</span></span>';\n  function fresh() {\n    set = rnd(0, L.sets.length - 1); parts = shuffle(SPLITS[rnd(0, SPLITS.length - 1)].slice());\n    const den = parts.reduce((m, [, d]) => Math.max(m, d), 1), lcm = [2, 3, 4, 6, 8].includes(den) ? (parts.some(p => p[1] === 3 || p[1] === 6) ? 6 : 8) : den;\n    N = lcm * rnd(6, 45); ask = rnd(0, parts.length - 1);\n    let a0 = -90, g = '';\n    parts.forEach(([n, d], i) => {\n      const a1 = a0 + 360 * n / d, r = 120, c = 140, t0 = a0 * Math.PI / 180, t1 = a1 * Math.PI / 180, mid = (a0 + a1) / 2 * Math.PI / 180;\n      g += '<path d=\"M' + c + ' ' + c + ' L' + (c + r * Math.cos(t0)).toFixed(1) + ' ' + (c + r * Math.sin(t0)).toFixed(1) + ' A' + r + ' ' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' + (c + r * Math.cos(t1)).toFixed(1) + ' ' + (c + r * Math.sin(t1)).toFixed(1) + ' Z\" fill=\"' + COL[i] + '\" stroke=\"#0d1016\" stroke-width=\"3\"/>';\n      g += '<text x=\"' + (c + 74 * Math.cos(mid)).toFixed(1) + '\" y=\"' + (c + 74 * Math.sin(mid) + 8).toFixed(1) + '\" font-size=\"22\" font-weight=\"900\" text-anchor=\"middle\" fill=\"#111\">' + n + '/' + d + '</text>';\n      a0 = a1;\n    });\n    svg.innerHTML = g;\n    leg.innerHTML = parts.map((p, i) => '<span style=\"display:inline-flex;align-items:center;gap:5px;margin:3px 8px;font-size:16px\"><span style=\"width:16px;height:16px;border-radius:4px;background:' + COL[i] + ';display:inline-block\"></span>' + L.sets[set].cats[i] + '</span>').join('');\n    task.innerHTML = L.task(L.sets[set].title, N, L.sets[set].cats[ask]);\n    inp.value = ''; out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const [n, d] = parts[ask], want = N / d * n, v = num(inp.value); if (v === null) return;\n    out.className = 'g4-out ' + (v === want ? 'good' : 'bad');\n    out.innerHTML = v === want ? L.good(fr(n, d), N, want) : L.bad(fr(n, d), N, d);\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });\n  fresh();\n})(__rev({\"sets\":[{\"title\":\"Hoe leerders by die skool kom\",\"cats\":[\"stap\",\"taxi\",\"bus\",\"motor\"]},{\"title\":\"Water wat in 'n dorpie gebruik word\",\"cats\":[\"huise\",\"tuine\",\"winkels\",\"lekke\"]},{\"title\":\"Energie om mee te kook\",\"cats\":[\"elektrisiteit\",\"gas\",\"hout\",\"paraffien\"]},{\"title\":\"Rommel wat herwin is\",\"cats\":[\"papier\",\"plastiek\",\"glas\",\"blikkies\"]}],\"task\":{\"__fn\":\"(t, N, c) => `${t}. Die hele groep is ${N}. Hoeveel is in die deel “${c}”?`\"},\"ask\":\"Gebruik die kleure om die regte skyf te vind.\",\"good\":{\"__fn\":\"(f, N, w) => `Reg! ${f} van ${N} is ${w}.`\"},\"bad\":{\"__fn\":\"(f, N, d) => `Die skyf is ${f}. Werk eers ${N} ÷ ${d} uit. Vermenigvuldig dan met die boonste getal.`\"}}), document.getElementById('g6-s804')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>'n Sirkelgrafiek wys nie hoeveel daar is totdat jy weet hoe groot die hele groep is nie.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Hoeveel bome het Skool B geplant?<svg viewBox=\"0 0 400 192\" style=\"width:100%;max-width:420px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><text x=\"4\" y=\"30\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Skool A</text><line x1=\"0\" y1=\"42\" x2=\"400\" y2=\"42\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M232 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M266 24 V11 A13 13 0 0 0 266 37 Z\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"4\" y=\"66\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Skool B</text><line x1=\"0\" y1=\"78\" x2=\"400\" y2=\"78\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 60 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 60 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 60 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"4\" y=\"102\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Skool C</text><line x1=\"0\" y1=\"114\" x2=\"400\" y2=\"114\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M232 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M266 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M300 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"4\" y=\"138\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Skool D</text><line x1=\"0\" y1=\"150\" x2=\"400\" y2=\"150\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 132 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 132 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 132 V119 A13 13 0 0 0 185 132 Z\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M20 172 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"42\" y=\"178\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">= 20 bome</text></svg>",
     "answer": "60",
     "altAnswers": [
      "60 trees",
      "60 bome"
     ],
     "topic": "Piktogramme en sirkelgrafieke"
    },
    {
     "type": "mc",
     "text": "Wat wys die hele sirkel van 'n sirkelgrafiek?",
     "options": [
      "die modus",
      "die grootste deel",
      "die hele groep",
      "die helfte van die groep"
     ],
     "answer": 2,
     "topic": "Piktogramme en sirkelgrafieke"
    },
    {
     "type": "input",
     "text": "Hoeveel bome het Skool A geplant?<svg viewBox=\"0 0 400 192\" style=\"width:100%;max-width:420px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><text x=\"4\" y=\"30\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Skool A</text><line x1=\"0\" y1=\"42\" x2=\"400\" y2=\"42\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M232 24 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M266 24 V11 A13 13 0 0 0 266 37 Z\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"4\" y=\"66\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Skool B</text><line x1=\"0\" y1=\"78\" x2=\"400\" y2=\"78\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 60 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 60 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 60 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"4\" y=\"102\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Skool C</text><line x1=\"0\" y1=\"114\" x2=\"400\" y2=\"114\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M232 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M266 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M300 96 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"4\" y=\"138\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">Skool D</text><line x1=\"0\" y1=\"150\" x2=\"400\" y2=\"150\" stroke=\"currentColor\" stroke-opacity=\".3\"/><path d=\"M130 132 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M164 132 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M198 132 V119 A13 13 0 0 0 185 132 Z\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M20 172 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0\" fill=\"#22a447\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"42\" y=\"178\" font-size=\"17\" font-weight=\"700\" fill=\"currentColor\">= 20 bome</text></svg>",
     "answer": "90",
     "altAnswers": [
      "90 trees",
      "90 bome"
     ],
     "topic": "Piktogramme en sirkelgrafieke"
    },
    {
     "type": "input",
     "text": "Die sirkelgrafiek wys hoe 360 leerders by die skool kom. Hoeveel kom met 'n taxi?<svg viewBox=\"0 0 160 160\" style=\"width:210px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 80.0 150.0 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"124.0\" y=\"85.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">stap</text><path d=\"M80 80 L80.0 150.0 A70 70 0 0 1 10.0 80.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"48.9\" y=\"116.1\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">taxi</text><path d=\"M80 80 L10.0 80.0 A70 70 0 0 1 30.5 30.5 Z\" fill=\"#4ade80\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"39.3\" y=\"68.2\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">bus</text><path d=\"M80 80 L30.5 30.5 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"63.2\" y=\"44.3\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">motor</text></svg>",
     "answer": "90",
     "topic": "Piktogramme en sirkelgrafieke"
    },
    {
     "type": "input",
     "text": "'n Dorpie gebruik 4 000 kℓ water in 'n maand. Die huise gebruik 3/8 daarvan. Hoeveel kiloliter gebruik die huise?<svg viewBox=\"0 0 160 160\" style=\"width:220px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 129.5 129.5 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"120.7\" y=\"68.2\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">huise</text><path d=\"M80 80 L129.5 129.5 A70 70 0 0 1 10.0 80.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"63.2\" y=\"125.7\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">tuine</text><path d=\"M80 80 L10.0 80.0 A70 70 0 0 1 30.5 30.5 Z\" fill=\"#4ade80\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"39.3\" y=\"68.2\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">winkels</text><path d=\"M80 80 L30.5 30.5 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"63.2\" y=\"44.3\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">lekke</text></svg>",
     "answer": "1 500",
     "altAnswers": [
      "1 500 kℓ",
      "1 500 kl"
     ],
     "topic": "Piktogramme en sirkelgrafieke"
    },
    {
     "type": "mc",
     "text": "In 'n piktogram staan een prentjie vir 50 mense. Hoeveel prentjies het jy vir 425 mense nodig?",
     "options": [
      "9",
      "8 en 'n half",
      "4 en 'n kwart",
      "8"
     ],
     "answer": 1,
     "topic": "Piktogramme en sirkelgrafieke"
    },
    {
     "type": "input",
     "text": "Op 'n sirkelgrafiek hou 1/2 van die leerders van sokker, 1/4 van netbal en die res van skaak. Watter breuk hou van skaak? Tik dit soos 2/3.",
     "answer": "1/4",
     "altAnswers": [
      "2/8"
     ],
     "topic": "Piktogramme en sirkelgrafieke"
    },
    {
     "type": "input",
     "text": "Een sesde van die leerders in hierdie sirkelgrafiek hou van skaak. Dit is 35 leerders. Hoeveel leerders hou van sokker?<svg viewBox=\"0 0 160 160\" style=\"width:210px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M80 80 L80.0 10.0 A70 70 0 0 1 140.6 115.0 Z\" fill=\"#f59e0b\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"118.1\" y=\"63.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">sokker</text><path d=\"M80 80 L140.6 115.0 A70 70 0 0 1 19.4 115.0 Z\" fill=\"#38bdf8\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"80.0\" y=\"129.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">netbal</text><path d=\"M80 80 L19.4 115.0 A70 70 0 0 1 19.4 45.0 Z\" fill=\"#4ade80\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"36.0\" y=\"85.0\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">krieket</text><path d=\"M80 80 L19.4 45.0 A70 70 0 0 1 80.0 10.0 Z\" fill=\"#f472b6\" stroke=\"#fff\" stroke-width=\"2\"/><text x=\"58.0\" y=\"46.9\" font-size=\"13\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#111\">skaak</text></svg>",
     "answer": "70",
     "topic": "Piktogramme en sirkelgrafieke"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 8,
  "chapterName": "Datahantering",
  "topics": [
   {
    "name": "Data versamel en sorteer",
    "questions": [
     {
      "num": "1",
      "text": "Hierdie is 15 leerders se punte uit 40: 12; 35; 28; 19; 22; 31; 8; 25; 27; 39; 20; 16; 24; 33; 29. Voltooi 'n tabel met hierdie intervalle.",
      "parts": [
       {
        "label": "a)",
        "text": "0 – 9",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "10 – 19",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "20 – 29",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "30 – 39",
        "marks": 1
       }
      ]
     },
     {
      "num": "2",
      "text": "Skryf drie ja/nee-vrae vir 'n vraelys oor water spaar by die huis.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 3
       }
      ]
     },
     {
      "num": "3",
      "text": "Vra 20 leerders een van jou vrae. Wys die antwoorde met telmerke en skryf een sin oor wat jy gevind het.",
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
    "name": "Modus en mediaan",
    "questions": [
     {
      "num": "4",
      "text": "Vind die modus en die mediaan.",
      "parts": [
       {
        "label": "a)",
        "text": "6; 2; 9; 6; 4",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "27; 31; 25; 27; 40; 36; 33",
        "marks": 3
       }
      ]
     },
     {
      "num": "5",
      "text": "Skryf vyf verskillende getalle met 'n mediaan van 20.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "'n Winkel het skoene van groottes 4; 5; 5; 6; 5; 7; 8 verkoop. Die bestuurder moet meer skoene bestel. Wat is nuttiger, die modus of die mediaan? Gee 'n rede.",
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
    "name": "Dubbelstaafgrafieke",
    "questions": [
     {
      "num": "7",
      "text": "Die tabel wys hoeveel huise in twee dorpies elke soort energie gebruik om te kook.<table style=\"border-collapse:collapse;margin:8px 0;font-size:17px\"><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">Energie</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">Elektrisiteit</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">Gas</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">Hout</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">Dorpie A</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">60</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">25</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">15</td></tr><tr><th style=\"border:1px solid currentColor;padding:5px 10px;text-align:left\">Dorpie B</th><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">35</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">20</td><td style=\"border:1px solid currentColor;padding:5px 10px;text-align:center\">45</td></tr></table>",
      "parts": [
       {
        "label": "a)",
        "text": "Teken 'n dubbelstaafgrafiek. Gebruik stappe van 10 op die skaal.",
        "marks": 6
       },
       {
        "label": "b)",
        "text": "Hoeveel huise is daar in elke dorpie?",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "In watter dorpie sal meer bome afgekap word? Gee 'n rede.",
        "marks": 2
       }
      ]
     },
     {
      "num": "8",
      "text": "Gee twee dinge wat 'n grafiek behalwe die stawe nodig het.",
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
    "name": "Piktogramme en sirkelgrafieke",
    "questions": [
     {
      "num": "9",
      "text": "Gebruik die piktogram van die bome in hierdie les.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel bome het Skool C geplant?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Hoeveel bome het die vier skole altesaam geplant?",
        "marks": 3
       },
       {
        "label": "c)",
        "text": "Skool E het 70 bome geplant. Hoeveel sirkels moet jy teken?",
        "marks": 2
       }
      ]
     },
     {
      "num": "10",
      "text": "'n Sirkelgrafiek wys wat 480 mense van 'n nuwe busroete dink: 5/8 hou daarvan, 1/4 hou nie daarvan nie en die res weet nie.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel mense hou daarvan?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Hoeveel mense hou nie daarvan nie?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "Hoeveel mense weet nie?",
        "marks": 2
       }
      ]
     },
     {
      "num": "11",
      "text": "Teken 'n piktogram vir hierdie besoekers aan 'n kliniek: Maandag 60, Dinsdag 45, Woensdag 30, Donderdag 75. Kies jou eie prentjie en sleutel.",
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
  "chapter": 8,
  "chapterName": "Hoofstuk 8 — Datahantering",
  "topics": [
   {
    "name": "Data versamel en sorteer",
    "answers": [
     {
      "num": "Q1a",
      "ans": "1",
      "note": "(8)"
     },
     {
      "num": "Q1b",
      "ans": "3",
      "note": "(12; 19; 16)"
     },
     {
      "num": "Q1c",
      "ans": "7",
      "note": "(28; 22; 25; 27; 20; 24; 29)"
     },
     {
      "num": "Q1d",
      "ans": "4",
      "note": "(35; 31; 39; 33)"
     },
     {
      "num": "Q2",
      "ans": "Byvoorbeeld: Maak jy die kraan toe terwyl jy jou tande borsel? Het julle 'n watertenk? Stort jy korter as 5 minute?",
      "note": ""
     },
     {
      "num": "Q3",
      "ans": "Die telmerke vir ja en nee moet saam 20 wees. Die sin moet die getalle gebruik.",
      "note": ""
     }
    ]
   },
   {
    "name": "Modus en mediaan",
    "answers": [
     {
      "num": "Q4a",
      "ans": "modus 6; mediaan 6",
      "note": "in volgorde: 2; 4; 6; 6; 9"
     },
     {
      "num": "Q4b",
      "ans": "modus 27; mediaan 31",
      "note": "in volgorde: 25; 27; 27; 31; 33; 36; 40"
     },
     {
      "num": "Q5",
      "ans": "Twee getalle kleiner as 20, dan 20, dan twee getalle groter as 20. Voorbeeld: 11; 15; 20; 28; 30",
      "note": ""
     },
     {
      "num": "Q6",
      "ans": "die modus (5)",
      "note": "Dit wys die grootte wat die meeste mense koop."
     }
    ]
   },
   {
    "name": "Dubbelstaafgrafieke",
    "answers": [
     {
      "num": "Q7a",
      "ans": "Opskrif, sleutel, byskrifte, skaal en ses stawe: 60; 35; 25; 20; 15; 45.",
      "note": ""
     },
     {
      "num": "Q7b",
      "ans": "100 in elke dorpie",
      "note": "60 + 25 + 15 = 100; 35 + 20 + 45 = 100"
     },
     {
      "num": "Q7c",
      "ans": "Dorpie B",
      "note": "want 45 huise kook met hout en net 15 huise in Dorpie A doen dit"
     },
     {
      "num": "Q8",
      "ans": "Enige twee: 'n opskrif, 'n sleutel, byskrifte, 'n skaal.",
      "note": ""
     }
    ]
   },
   {
    "name": "Piktogramme en sirkelgrafieke",
    "answers": [
     {
      "num": "Q9a",
      "ans": "120",
      "note": "6 × 20 = 120"
     },
     {
      "num": "Q9b",
      "ans": "315",
      "note": "90 + 60 + 120 + 45 = 315"
     },
     {
      "num": "Q9c",
      "ans": "3 en 'n half",
      "note": "3 × 20 + 10 = 70"
     },
     {
      "num": "Q10a",
      "ans": "300",
      "note": "480 ÷ 8 × 5 = 300"
     },
     {
      "num": "Q10b",
      "ans": "120",
      "note": "480 ÷ 4 = 120"
     },
     {
      "num": "Q10c",
      "ans": "60",
      "note": "480 − 300 − 120 = 60"
     },
     {
      "num": "Q11",
      "ans": "Met 1 prentjie = 15 mense: 4; 3; 2 en 5 prentjies. Dit het 'n opskrif en 'n sleutel nodig.",
      "note": ""
     }
    ]
   }
  ]
 }
});
