// Math Magician — Grade 5, Chapter 15 (Omtrek, Oppervlakte en Volume) — Afrikaans
// Generated from one bilingual source (scripts/math-gr5/gen_ch15.js); edit both languages there.
MathMagician.registerChapter(15, {
 "topics": [
  {
   "id": 1501,
   "chapter": 15,
   "name": "Omtrek",
   "fullName": "Omtrek: die afstand om 'n vorm",
   "lesson": {
    "heading": "Omtrek: die afstand om 'n vorm",
    "sub": "Hoofstuk 15 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/kraal.webp\" srcset=\"/assets/stickers/kraal@2x.webp 2x\" alt=\"\"><p>Die <strong>omtrek</strong> van 'n vorm is die totale afstand om sy rand. Om dit te vind, meet elke sy en tel die lengtes op, in mm, cm of m.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Die sye optel</div><p>'n Reghoek 9 cm by 4 cm: 9 + 4 + 9 + 4 = <strong>26 cm</strong>.<br>Skryf eers al die sye in dieselfde eenheid: 1 m 20 cm + 80 cm + 1 m 20 cm + 80 cm = 120 + 80 + 120 + 80 = <strong>400 cm</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Op roosterpapier</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 120 120\" style=\"width:110px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"4\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"4\" y=\"60\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"60\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"60\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>Tel die sye van die blokkies om die rand van die vorm: <strong>12 eenhede</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Tel net langs roosterlyne. 'n Skuins lyn oor 'n blokkie is <strong>langer</strong> as 1 eenheid.</span></div></div><div class=\"g4-sim\" id=\"g5-s1501\"><h4>🎮 Reghoekmaker</h4><p class=\"how\">Elke roosterspasie is 1 m.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:20px\"></div><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 380 240\" role=\"img\" aria-label=\"reghoek op 'n rooster\"></svg></div><p data-k=\"info\" style=\"text-align:center;font-size:17px;margin:4px 0\"></p><div class=\"g4-row\" style=\"align-items:center\"><span style=\"white-space:nowrap\">lengte <button class=\"g4-btn ghost\" data-l=\"-1\" style=\"min-width:48px\">−</button><button class=\"g4-btn ghost\" data-l=\"1\" style=\"min-width:48px\">+</button></span> <span style=\"white-space:nowrap\">breedte <button class=\"g4-btn ghost\" data-w=\"-1\" style=\"min-width:48px\">−</button><button class=\"g4-btn ghost\" data-w=\"1\" style=\"min-width:48px\">+</button></span></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"add\">Hou dit</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><ul data-k=\"found\" style=\"font-size:17px;margin:4px 0 4px 18px\"></ul><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4;\n  const svg = q(root, 'svg'), info = q(root, 'info'), found = q(root, 'found'), task = q(root, 'task'), out = q(root, 'out');\n  let P = 20, l = 1, w = 1, list = [];\n  function draw() {\n    const s = Math.min(26, 360 / Math.max(l, 1), 220 / Math.max(w, 1)); let g = '';\n    for (let x = 0; x <= 13; x++) for (let y = 0; y <= 8; y++) g += '<circle cx=\"' + (20 + x * 26) + '\" cy=\"' + (20 + y * 26) + '\" r=\"1.6\" fill=\"rgba(226,232,240,0.62)\"/>';\n    g += '<rect x=\"20\" y=\"20\" width=\"' + l * 26 + '\" height=\"' + w * 26 + '\" fill=\"rgba(158,212,60,.25)\" stroke=\"#fbbf24\" stroke-width=\"4\"/>';\n    g += '<text x=\"' + (20 + l * 13) + '\" y=\"14\" font-size=\"16\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#fff\">' + l + ' m</text><text x=\"' + (26 + l * 26) + '\" y=\"' + (25 + w * 13) + '\" font-size=\"16\" font-weight=\"800\" fill=\"#fff\">' + w + ' m</text>';\n    svg.innerHTML = g; void s;\n    info.innerHTML = L.info(l, w, 2 * (l + w), l * w);\n    found.innerHTML = list.length ? list.map(([a, b]) => '<li>' + L.item(a, b, a * b) + '</li>').join('') : '';\n  }\n  function fresh() { P = [12, 14, 16, 18, 20, 22, 24][rnd(0, 6)]; l = 1; w = 1; list = []; task.textContent = L.task(P); draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.l) { l = Math.max(1, Math.min(13, l + +b.dataset.l)); draw(); return; }\n    if (b.dataset.w) { w = Math.max(1, Math.min(8, w + +b.dataset.w)); draw(); return; }\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.k !== 'add') return;\n    const per = 2 * (l + w);\n    if (per !== P) { out.className = 'g4-out bad'; out.innerHTML = L.notP(per, P); return; }\n    if (list.some(([a, c]) => (a === l && c === w) || (a === w && c === l))) { out.className = 'g4-out'; out.innerHTML = L.dup; return; }\n    list.push([l, w]); draw();\n    const need = 3; // every perimeter offered has at least 3 rectangles\n    out.className = 'g4-out ' + (list.length >= need ? 'good' : '');\n    out.innerHTML = list.length >= need ? L.good(list.length) : L.more(list.length, need);\n  });\n  fresh();\n})(__rev({\"task\":{\"__fn\":\"P => 'Vind 3 verskillende reghoeke met \\\\'n omtrek van ' + P + ' m.'\"},\"info\":{\"__fn\":\"(l, w, p, a) => 'Omtrek: ' + l + ' + ' + w + ' + ' + l + ' + ' + w + ' = <strong>' + p + ' m</strong> · Oppervlakte: <strong>' + a + ' blokkies</strong>'\"},\"item\":{\"__fn\":\"(a, b, ar) => a + ' m by ' + b + ' m (oppervlakte ' + ar + ' blokkies)'\"},\"ask\":\"Verander die lengte en breedte, en tik op \\\"Hou dit\\\" as die omtrek reg is.\",\"notP\":{\"__fn\":\"(p, P) => 'Hierdie omtrek is ' + p + ' m, nie ' + P + ' m nie. Verander die sye.'\"},\"dup\":\"Jy het hierdie reghoek reeds (omgedraai is dit dieselfde).\",\"more\":{\"__fn\":\"(n, k) => 'Goed! ' + n + ' gevind; vind nog ' + (k - n) + '.'\"},\"good\":{\"__fn\":\"n => 'Mooi so! ' + n + ' reghoeke met dieselfde omtrek, maar kyk: hul oppervlaktes verskil.'\"}}), document.getElementById('g5-s1501')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Vorms met dieselfde omtrek kan verskillende oppervlaktes hê: 'n 5 × 1-reghoek en 'n 3 × 3-vierkant het albei 'n omtrek van 12.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "'n Reghoek is 12 cm lank en 5 cm breed. Wat is sy omtrek, in cm?",
     "answer": "34",
     "topic": "Omtrek"
    },
    {
     "type": "input",
     "text": "'n Driehoek het sye van 7 cm, 8 cm en 10 cm. Wat is sy omtrek, in cm?",
     "answer": "25",
     "topic": "Omtrek"
    },
    {
     "type": "input",
     "text": "'n Vierkantige park het sye van 120 m. Hoe ver is dit heeltemal om, in m?",
     "answer": "480",
     "topic": "Omtrek"
    },
    {
     "type": "input",
     "text": "Wat is die omtrek van hierdie vorm, in eenhede? (Tel die sye van die blokkies.)<svg viewBox=\"0 0 148 92\" style=\"width:150px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"88\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"4\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"88\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>",
     "answer": "14",
     "topic": "Omtrek"
    },
    {
     "type": "mc",
     "text": "Watter reghoek het 'n omtrek van 20 cm?",
     "options": [
      "7 cm by 3 cm",
      "10 cm by 2 cm",
      "6 cm by 5 cm",
      "4 cm by 4 cm"
     ],
     "answer": 0,
     "topic": "Omtrek"
    },
    {
     "type": "input",
     "text": "'n Vorm het sye van 1 m 35 cm, 90 cm, 1 m 35 cm en 90 cm. Wat is sy omtrek, in cm?",
     "answer": "450",
     "topic": "Omtrek"
    },
    {
     "type": "mc",
     "text": "Waarom mag jy nie 'n skuins lyn oor 'n roosterblokkie as 1 eenheid tel nie?",
     "options": [
      "Dit is korter as die sy van 'n blokkie.",
      "Dit is presies dieselfde as 'n sy.",
      "Dit is geboë.",
      "Dit is langer as die sy van 'n blokkie."
     ],
     "answer": 3,
     "topic": "Omtrek"
    },
    {
     "type": "input",
     "text": "'n Tuin is 12 m lank en 8 m breed. Heining kos R25 per meter. Hoeveel rand kos dit om die hele tuin te omhein?",
     "answer": "1 000",
     "topic": "Omtrek"
    }
   ]
  },
  {
   "id": 1502,
   "chapter": 15,
   "name": "Oppervlakte",
   "fullName": "Oppervlakte: blokkies tel",
   "lesson": {
    "heading": "Oppervlakte: blokkies tel",
    "sub": "Hoofstuk 15 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/window.webp\" srcset=\"/assets/stickers/window@2x.webp 2x\" alt=\"\"><p>Die <strong>oppervlakte</strong> van 'n vorm is die hoeveelheid plat oppervlak wat dit bedek. In Graad 5 meet ons oppervlakte deur die <strong>blokkies te tel</strong> wat 'n vorm op blokkiespapier bedek.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Hele en halwe blokkies</div><p><svg viewBox=\"0 0 148 120\" style=\"width:150px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"4\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"60\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polygon points=\"88,4 116,4 88,32\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polygon points=\"88,32 116,32 88,60\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>7 hele blokkies en 2 halwe blokkies. Twee helftes maak een heel, so die oppervlakte is 7 + 1 = <strong>8 blokkies</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vinnig tel</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n Reghoek 6 blokkies lank en 4 blokkies breed het 4 rye van 6: <strong>24 blokkies</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Vir 'n vorm met geboë sye, tel die hele blokkies, en tel dan die dele wat omtrent 'n halwe blokkie of meer is, elkeen as een. Laat klein stukkies uit. Dit gee 'n <strong>skatting</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s1502\"><h4>🎮 Tel die Blokkies</h4><p class=\"how\">Elke blou driehoek is presies 'n halwe blokkie.</p><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 380 260\" role=\"img\" aria-label=\"vorm op blokkiespapier\"></svg></div><div class=\"g4-row\" style=\"font-size:20px;align-items:center\"><input class=\"g4-input\" data-k=\"ans\" aria-label=\"oppervlakte\" style=\"width:90px\"> blokkies</div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4;\n  const svg = q(root, 'svg'), out = q(root, 'out'), inp = q(root, 'ans');\n  let cells = [], halves = [];\n  function draw(show) {\n    const s = 40; let g = '';\n    for (let x = 0; x < 9; x++) for (let y = 0; y < 6; y++) g += '<rect x=\"' + (10 + x * s) + '\" y=\"' + (10 + y * s) + '\" width=\"' + s + '\" height=\"' + s + '\" fill=\"none\" stroke=\"rgba(226,232,240,.3)\"/>';\n    cells.forEach(([x, y], i) => { g += '<rect x=\"' + (10 + x * s) + '\" y=\"' + (10 + y * s) + '\" width=\"' + s + '\" height=\"' + s + '\" fill=\"rgba(245,158,11,.6)\" stroke=\"#fde68a\" stroke-width=\"1.5\"/>' + (show ? '<text x=\"' + (10 + x * s + s / 2) + '\" y=\"' + (10 + y * s + s / 2 + 6) + '\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"#fff\">' + (i + 1) + '</text>' : ''); });\n    halves.forEach(([x, y, c]) => { const X = 10 + x * s, Y = 10 + y * s, P = [[X, Y], [X + s, Y], [X + s, Y + s], [X, Y + s]], t = [P[c], P[(c + 1) % 4], P[(c + 3) % 4]]; g += '<polygon points=\"' + t.map(p => p.join(',')).join(' ') + '\" fill=\"rgba(56,189,248,.65)\" stroke=\"#bae6fd\" stroke-width=\"1.5\"/>'; });\n    svg.innerHTML = g;\n  }\n  function fresh() {\n    const n = rnd(6, 12), has = (x, y) => cells.some(c => c[0] === x && c[1] === y);\n    cells = [[rnd(2, 5), rnd(1, 3)]];\n    while (cells.length < n) { const c = cells[rnd(0, cells.length - 1)], d = [[1, 0], [-1, 0], [0, 1], [0, -1]][rnd(0, 3)], x = c[0] + d[0], y = c[1] + d[1]; if (x >= 0 && y >= 0 && x < 9 && y < 6 && !has(x, y)) cells.push([x, y]); }\n    halves = []; const want = rnd(1, 4);\n    for (let t = 0; t < 60 && halves.length < want; t++) {\n      const c = cells[rnd(0, cells.length - 1)], d = [[1, 0], [-1, 0], [0, 1], [0, -1]][rnd(0, 3)], x = c[0] + d[0], y = c[1] + d[1];\n      if (x < 0 || y < 0 || x >= 9 || y >= 6 || has(x, y) || halves.some(h => h[0] === x && h[1] === y)) continue;\n      // the triangle's right-angle corner touches the full square it is next to\n      const corner = d[0] === 1 ? [0, 3][rnd(0, 1)] : d[0] === -1 ? [1, 2][rnd(0, 1)] : d[1] === 1 ? [0, 1][rnd(0, 1)] : [2, 3][rnd(0, 1)];\n      halves.push([x, y, corner]);\n    }\n    inp.value = ''; draw(false); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const v = inp.value.replace(/\\s+/g, ' ').trim().replace('½', ' 1/2').replace(/\\s+/g, ' '), m = v.match(/^(\\d+)(?: 1\\/2)?$/);\n    if (!m) { out.className = 'g4-out bad'; out.innerHTML = L.form; return; }\n    const got = +m[1] * 2 + (/1\\/2/.test(v) ? 1 : 0), want = cells.length * 2 + halves.length;\n    draw(true); out.className = 'g4-out ' + (got === want ? 'good' : 'bad');\n    out.innerHTML = got === want ? L.good(cells.length, halves.length) : L.bad(cells.length, halves.length);\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });\n  fresh();\n})(__rev({\"ask\":\"Tel die hele blokkies (oranje) en die halwe blokkies (blou). Tik die oppervlakte, soos 9 of 9 1/2.\",\"form\":\"Tik 'n heelgetal, of 'n heelgetal en 1/2, soos 9 1/2.\",\"good\":{\"__fn\":\"(f, h) => 'Reg! ' + f + ' hele blokkies' + (h ? ' en ' + h + ' halwe blok' + (h === 1 ? 'kie' : 'kies') + ' (twee helftes maak een heel)' : '') + '.'\"},\"bad\":{\"__fn\":\"(f, h) => 'Nie heeltemal nie. Daar is ' + f + ' hele blokkies (genommer) en ' + h + ' halwe blok' + (h === 1 ? 'kie' : 'kies') + '. Twee helftes maak een heel.'\"}}), document.getElementById('g5-s1502')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Merk elke blokkie terwyl jy tel, sodat jy nie een twee keer tel nie.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Wat is die oppervlakte van hierdie vorm, in blokkies?<svg viewBox=\"0 0 120 92\" style=\"width:120px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"4\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>",
     "answer": "6",
     "topic": "Oppervlakte"
    },
    {
     "type": "input",
     "text": "Wat is die oppervlakte van hierdie vorm, in blokkies?<svg viewBox=\"0 0 148 148\" style=\"width:150px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"116\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"116\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"116\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"116\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"116\" y=\"116\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"4\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"4\" y=\"60\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"60\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"60\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"88\" y=\"60\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polygon points=\"88,4 116,4 88,32\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polygon points=\"88,32 116,32 88,60\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polygon points=\"4,88 32,88 4,116\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polygon points=\"32,88 60,88 32,116\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>",
     "answer": "12",
     "topic": "Oppervlakte"
    },
    {
     "type": "mc",
     "text": "Twee halwe blokkies maak …",
     "options": [
      "'n kwart van 'n blokkie",
      "vier blokkies",
      "een hele blokkie",
      "twee hele blokkies"
     ],
     "answer": 2,
     "topic": "Oppervlakte"
    },
    {
     "type": "input",
     "text": "'n Reghoek op blokkiespapier is 7 blokkies lank en 5 blokkies breed. Wat is sy oppervlakte, in blokkies?",
     "answer": "35",
     "topic": "Oppervlakte"
    },
    {
     "type": "input",
     "text": "Wat is die oppervlakte van hierdie vorm, in blokkies? (Tik dit soos 4 1/2.)<svg viewBox=\"0 0 120 120\" style=\"width:120px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"32\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"60\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"4\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"32\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"60\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"88\" y=\"88\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".35\"/><rect x=\"4\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"60\" y=\"4\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"32\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"32\" y=\"60\" width=\"28\" height=\"28\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/><polygon points=\"60,32 88,32 60,60\" fill=\"rgba(245,158,11,.55)\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg>",
     "answer": "5 1/2",
     "altAnswers": [
      "5,5",
      "5.5",
      "11/2"
     ],
     "topic": "Oppervlakte"
    },
    {
     "type": "mc",
     "text": "Twee vorms het elk 'n omtrek van 12 eenhede. Het hulle dieselfde oppervlakte?",
     "options": [
      "Net as hulle albei driehoeke is.",
      "Nie altyd nie: 'n 5 × 1-reghoek het oppervlakte 5 en 'n 3 × 3-vierkant het oppervlakte 9.",
      "Ja, altyd.",
      "Nee, nooit nie."
     ],
     "answer": 1,
     "topic": "Oppervlakte"
    },
    {
     "type": "mc",
     "text": "Hoe kan jy die oppervlakte van 'n blaar op blokkiespapier vind?",
     "options": [
      "Weeg die blaar.",
      "Tel die hele blokkies, en die dele wat omtrent 'n halwe blokkie of meer is.",
      "Meet daarom met 'n liniaal.",
      "Tel net die blokkies op die rand."
     ],
     "answer": 1,
     "topic": "Oppervlakte"
    },
    {
     "type": "input",
     "text": "'n Vloer is bedek met 9 rye van 12 teëls. 15 teëls is gebreek. Hoeveel teëls is nie gebreek nie?",
     "answer": "93",
     "topic": "Oppervlakte"
    }
   ]
  },
  {
   "id": 1503,
   "chapter": 15,
   "name": "Volume",
   "fullName": "Volume: blokkies tel",
   "lesson": {
    "heading": "Volume: blokkies tel",
    "sub": "Hoofstuk 15 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/oil-drum.webp\" srcset=\"/assets/stickers/oil-drum@2x.webp 2x\" alt=\"\"><p>Die <strong>volume</strong> van 'n voorwerp is die hoeveelheid ruimte wat dit inneem. In Graad 5 meet ons volume deur te tel hoeveel <strong>blokkies</strong> (of dosies) dit vul of bou.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Lae blokkies</div><p><svg viewBox=\"20 0 170 170\" style=\"width:180px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><polygon points=\"85.0,135.0 100.0,120.0 100.0,90.0 85.0,105.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,105.0 85.0,105.0 100.0,90.0 70.0,90.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,135.0 85.0,135.0 85.0,105.0 55.0,105.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,105.0 100.0,90.0 100.0,60.0 85.0,75.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,75.0 85.0,75.0 100.0,60.0 70.0,60.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,105.0 85.0,105.0 85.0,75.0 55.0,75.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"115.0,135.0 130.0,120.0 130.0,90.0 115.0,105.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,105.0 115.0,105.0 130.0,90.0 100.0,90.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,135.0 115.0,135.0 115.0,105.0 85.0,105.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"115.0,105.0 130.0,90.0 130.0,60.0 115.0,75.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,75.0 115.0,75.0 130.0,60.0 100.0,60.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,105.0 115.0,105.0 115.0,75.0 85.0,75.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"145.0,135.0 160.0,120.0 160.0,90.0 145.0,105.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"115.0,105.0 145.0,105.0 160.0,90.0 130.0,90.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"115.0,135.0 145.0,135.0 145.0,105.0 115.0,105.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"145.0,105.0 160.0,90.0 160.0,60.0 145.0,75.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"115.0,75.0 145.0,75.0 160.0,60.0 130.0,60.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"115.0,105.0 145.0,105.0 145.0,75.0 115.0,75.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,150.0 85.0,135.0 85.0,105.0 70.0,120.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,120.0 70.0,120.0 85.0,105.0 55.0,105.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,150.0 70.0,150.0 70.0,120.0 40.0,120.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,120.0 85.0,105.0 85.0,75.0 70.0,90.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,90.0 70.0,90.0 85.0,75.0 55.0,75.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,120.0 70.0,120.0 70.0,90.0 40.0,90.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,150.0 115.0,135.0 115.0,105.0 100.0,120.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,120.0 100.0,120.0 115.0,105.0 85.0,105.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,150.0 100.0,150.0 100.0,120.0 70.0,120.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,120.0 115.0,105.0 115.0,75.0 100.0,90.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,90.0 100.0,90.0 115.0,75.0 85.0,75.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,120.0 100.0,120.0 100.0,90.0 70.0,90.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"130.0,150.0 145.0,135.0 145.0,105.0 130.0,120.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,120.0 130.0,120.0 145.0,105.0 115.0,105.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,150.0 130.0,150.0 130.0,120.0 100.0,120.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"130.0,120.0 145.0,105.0 145.0,75.0 130.0,90.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,90.0 130.0,90.0 145.0,75.0 115.0,75.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,120.0 130.0,120.0 130.0,90.0 100.0,90.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/></svg>Hierdie stapel het 2 lae. Elke laag het 2 rye van 3 = 6 blokkies, so die volume is 6 + 6 = <strong>12 blokkies</strong>.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Inhoudsmaat en volume</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n Doos wat met 3 lae van 12 blokkies gepak is, hou 3 × 12 = <strong>36 blokkies</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>'n 1 ℓ-bottel het 'n <strong>inhoudsmaat</strong> van 1 ℓ (wat dit kan hou). As dit 250 mℓ sap hou, is die <strong>volume</strong> sap 250 mℓ.</span></div></div><div class=\"g4-sim\" id=\"g5-s1503\"><h4>🎮 Tel die Blokkies</h4><p class=\"how\">Party blokkies is agter ander weggesteek. Dink na oor hoe hoog elke stapel is.</p><div class=\"g4-stage\" data-k=\"pic\"></div><div class=\"g4-row\" style=\"font-size:20px;align-items:center\"><input class=\"g4-input\" data-k=\"ans\" inputmode=\"numeric\" aria-label=\"getal blokkies\" style=\"width:80px\"> blokkies</div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div data-k=\"top\"></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num } = window.G4;\n  const pic = q(root, 'pic'), topv = q(root, 'top'), out = q(root, 'out'), inp = q(root, 'ans');\n  let H = [];\n  function fresh() {\n    const R = rnd(2, 3), Cn = rnd(2, 4);\n    do { H = Array.from({ length: R }, (_, r) => Array.from({ length: Cn }, () => rnd(0, 3))); } while (H.flat().reduce((a, b) => a + b, 0) < 5);\n    // back stacks are never shorter than the stack in front of them, so no stack is hidden\n    for (let x = 0; x < Cn; x++) { const col = H.map(r => r[x]).sort((p, q) => q - p); H.forEach((r, i) => { r[x] = col[i]; }); }\n    // make sure the front-left column is not empty so the stack looks grounded\n    if (!H[R - 1][0]) H[R - 1][0] = 1;\n    pic.innerHTML = L.stack(H, 300); topv.innerHTML = ''; inp.value = '';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const want = H.flat().reduce((a, b) => a + b, 0), v = num(inp.value); if (v === null) return;\n    topv.innerHTML = '<p style=\"text-align:center;margin:4px 0\">' + L.topLab + '</p><table style=\"margin:0 auto;border-collapse:collapse\">' + H.map(r => '<tr>' + r.map(h => '<td style=\"width:40px;height:40px;text-align:center;border:2px solid #94a3b8;font-size:20px;font-weight:900;background:' + (h ? 'rgba(59,130,246,.35)' : 'transparent') + '\">' + h + '</td>').join('') + '</tr>').join('') + '</table>';\n    out.className = 'g4-out ' + (v === want ? 'good' : 'bad'); out.innerHTML = v === want ? L.good(want) : L.bad(want);\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });\n  fresh();\n})(__rev({\"stack\":{\"__fn\":\"function (H, w) {\\n  const s = 30, k = 0.5 * s, R = H.length, Cn = H[0].length;\\n  const P = (x, d, z) => [40 + x * s + d * k, 150 - z * s - d * k];\\n  let g = '';\\n  const pg = (a, f) => { g += '<polygon points=\\\"' + a.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + '\\\" fill=\\\"' + f + '\\\" stroke=\\\"#1e3a8a\\\" stroke-width=\\\"1.5\\\" stroke-linejoin=\\\"round\\\"/>'; };\\n  for (let d = R - 1; d >= 0; d--) { const row = H[R - 1 - d]; for (let x = 0; x < Cn; x++) for (let z = 0; z < row[x]; z++) { pg([P(x + 1, d, z), P(x + 1, d + 1, z), P(x + 1, d + 1, z + 1), P(x + 1, d, z + 1)], '#3b82f6'); pg([P(x, d, z + 1), P(x + 1, d, z + 1), P(x + 1, d + 1, z + 1), P(x, d + 1, z + 1)], '#bfdbfe'); pg([P(x, d, z), P(x + 1, d, z), P(x + 1, d, z + 1), P(x, d, z + 1)], '#60a5fa'); } }\\n  return '<svg viewBox=\\\"20 0 ' + (Cn * s + R * k + 50) + ' 170\\\" style=\\\"width:' + (w || 200) + 'px;display:block;margin:8px 0\\\" role=\\\"img\\\" aria-hidden=\\\"true\\\">' + g + '</svg>';\\n}\"},\"topLab\":\"Van bo gesien, met die getal blokkies in elke stapel:\",\"ask\":\"Hoeveel blokkies is in die stapel? Daar is geen gapings onder enige blokkie nie.\",\"good\":{\"__fn\":\"n => 'Reg! Die volume is ' + n + ' blokkies.'\"},\"bad\":{\"__fn\":\"n => 'Nie heeltemal nie: die stapel het ' + n + ' blokkies. Tel die stapels in die boaansig op.'\"}}), document.getElementById('g5-s1503')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Tel laag vir laag, van onder af op, sodat jy nie die weggesteekte blokkies vergeet nie.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Hoeveel blokkies is in hierdie stapel?<svg viewBox=\"20 0 140 170\" style=\"width:150px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><polygon points=\"85.0,135.0 100.0,120.0 100.0,90.0 85.0,105.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,105.0 85.0,105.0 100.0,90.0 70.0,90.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,135.0 85.0,135.0 85.0,105.0 55.0,105.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,105.0 100.0,90.0 100.0,60.0 85.0,75.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,75.0 85.0,75.0 100.0,60.0 70.0,60.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,105.0 85.0,105.0 85.0,75.0 55.0,75.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"115.0,135.0 130.0,120.0 130.0,90.0 115.0,105.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,105.0 115.0,105.0 130.0,90.0 100.0,90.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,135.0 115.0,135.0 115.0,105.0 85.0,105.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"115.0,105.0 130.0,90.0 130.0,60.0 115.0,75.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,75.0 115.0,75.0 130.0,60.0 100.0,60.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,105.0 115.0,105.0 115.0,75.0 85.0,75.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,150.0 85.0,135.0 85.0,105.0 70.0,120.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,120.0 70.0,120.0 85.0,105.0 55.0,105.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,150.0 70.0,150.0 70.0,120.0 40.0,120.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,120.0 85.0,105.0 85.0,75.0 70.0,90.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,90.0 70.0,90.0 85.0,75.0 55.0,75.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,120.0 70.0,120.0 70.0,90.0 40.0,90.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,150.0 115.0,135.0 115.0,105.0 100.0,120.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,120.0 100.0,120.0 115.0,105.0 85.0,105.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,150.0 100.0,150.0 100.0,120.0 70.0,120.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,120.0 115.0,105.0 115.0,75.0 100.0,90.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,90.0 100.0,90.0 115.0,75.0 85.0,75.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,120.0 100.0,120.0 100.0,90.0 70.0,90.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/></svg>",
     "answer": "8",
     "topic": "Volume"
    },
    {
     "type": "input",
     "text": "'n Doos is met 4 lae van 14 blokkies gepak. Hoeveel blokkies is in die doos?",
     "answer": "56",
     "topic": "Volume"
    },
    {
     "type": "input",
     "text": "Hoeveel blokkies is in hierdie trap?<svg viewBox=\"20 0 155 170\" style=\"width:150px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><polygon points=\"70.0,150.0 85.0,135.0 85.0,105.0 70.0,120.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,120.0 70.0,120.0 85.0,105.0 55.0,105.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,150.0 70.0,150.0 70.0,120.0 40.0,120.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,120.0 85.0,105.0 85.0,75.0 70.0,90.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,90.0 70.0,90.0 85.0,75.0 55.0,75.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,120.0 70.0,120.0 70.0,90.0 40.0,90.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,90.0 85.0,75.0 85.0,45.0 70.0,60.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,60.0 70.0,60.0 85.0,45.0 55.0,45.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,90.0 70.0,90.0 70.0,60.0 40.0,60.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,150.0 115.0,135.0 115.0,105.0 100.0,120.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,120.0 100.0,120.0 115.0,105.0 85.0,105.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,150.0 100.0,150.0 100.0,120.0 70.0,120.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,120.0 115.0,105.0 115.0,75.0 100.0,90.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,90.0 100.0,90.0 115.0,75.0 85.0,75.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,120.0 100.0,120.0 100.0,90.0 70.0,90.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"130.0,150.0 145.0,135.0 145.0,105.0 130.0,120.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,120.0 130.0,120.0 145.0,105.0 115.0,105.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,150.0 130.0,150.0 130.0,120.0 100.0,120.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/></svg>",
     "answer": "6",
     "topic": "Volume"
    },
    {
     "type": "mc",
     "text": "Wat is volume?",
     "options": [
      "die hoeveelheid ruimte wat 'n voorwerp inneem",
      "die afstand om 'n vorm",
      "die plat oppervlak binne 'n vorm",
      "hoe swaar iets is"
     ],
     "answer": 0,
     "topic": "Volume"
    },
    {
     "type": "input",
     "text": "Elke laag van 'n doos hou 4 rye van 5 blokkies. Die doos het 3 lae. Wat is sy volume, in blokkies?",
     "answer": "60",
     "topic": "Volume"
    },
    {
     "type": "input",
     "text": "Hoeveel blokkies is in hierdie stapel? Daar is geen gapings onder nie.<svg viewBox=\"20 0 140 170\" style=\"width:150px;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><polygon points=\"85.0,135.0 100.0,120.0 100.0,90.0 85.0,105.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,105.0 85.0,105.0 100.0,90.0 70.0,90.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,135.0 85.0,135.0 85.0,105.0 55.0,105.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,105.0 100.0,90.0 100.0,60.0 85.0,75.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,75.0 85.0,75.0 100.0,60.0 70.0,60.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,105.0 85.0,105.0 85.0,75.0 55.0,75.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,75.0 100.0,60.0 100.0,30.0 85.0,45.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,45.0 85.0,45.0 100.0,30.0 70.0,30.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"55.0,75.0 85.0,75.0 85.0,45.0 55.0,45.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"115.0,135.0 130.0,120.0 130.0,90.0 115.0,105.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,105.0 115.0,105.0 130.0,90.0 100.0,90.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,135.0 115.0,135.0 115.0,105.0 85.0,105.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"115.0,105.0 130.0,90.0 130.0,60.0 115.0,75.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,75.0 115.0,75.0 130.0,60.0 100.0,60.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"85.0,105.0 115.0,105.0 115.0,75.0 85.0,75.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,150.0 85.0,135.0 85.0,105.0 70.0,120.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,120.0 70.0,120.0 85.0,105.0 55.0,105.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,150.0 70.0,150.0 70.0,120.0 40.0,120.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,120.0 85.0,105.0 85.0,75.0 70.0,90.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,90.0 70.0,90.0 85.0,75.0 55.0,75.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"40.0,120.0 70.0,120.0 70.0,90.0 40.0,90.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"100.0,150.0 115.0,135.0 115.0,105.0 100.0,120.0\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,120.0 100.0,120.0 115.0,105.0 85.0,105.0\" fill=\"#bfdbfe\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><polygon points=\"70.0,150.0 100.0,150.0 100.0,120.0 70.0,120.0\" fill=\"#60a5fa\" stroke=\"#1e3a8a\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/></svg>",
     "answer": "8",
     "topic": "Volume"
    },
    {
     "type": "mc",
     "text": "'n 2 ℓ-bottel het 600 mℓ sap in. Wat is die inhoudsmaat van die bottel?",
     "options": [
      "600 mℓ",
      "1 400 mℓ",
      "2 600 mℓ",
      "2 ℓ"
     ],
     "answer": 3,
     "topic": "Volume"
    },
    {
     "type": "input",
     "text": "'n Doos het 2 lae blokkies, elk 6 blokkies by 4 blokkies. Hoeveel meer blokkies is nodig om dit 3 lae hoog te maak?",
     "answer": "24",
     "topic": "Volume"
    }
   ]
  },
  {
   "id": 1504,
   "chapter": 15,
   "name": "Watter meting?",
   "fullName": "Omtrek, oppervlakte of volume? Probleme oplos",
   "lesson": {
    "heading": "Omtrek, oppervlakte of volume? Probleme oplos",
    "sub": "Hoofstuk 15 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/tractor.webp\" srcset=\"/assets/stickers/tractor@2x.webp 2x\" alt=\"\"><p>Voordat jy meet, besluit <strong>wat</strong> jy meet: die afstand <strong>om</strong> (omtrek), die plat oppervlak wat <strong>bedek</strong> word (oppervlakte) of die ruimte wat <strong>gevul</strong> word (volume).</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Drie metings</div><p><strong>Omtrek</strong>: in mm, cm, m of km.<br><strong>Oppervlakte</strong>: in blokkies (op roosterpapier).<br><strong>Volume</strong>: in blokkies, of in mℓ en ℓ vir vloeistowwe.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Probleme</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n Prentraam vir 'n prent van 30 cm by 20 cm het 30 + 20 + 30 + 20 = <strong>100 cm</strong> hout nodig (omtrek).</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>'n Muur 5 teëls lank en 3 teëls hoog het 3 × 5 = <strong>15 teëls</strong> nodig (oppervlakte).</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Die sy van 'n vierkant uit sy omtrek</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n Vierkant het 'n omtrek van 52 cm. Dit het 4 gelyke sye, so deel deur 4.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">52 ÷ 4 = 13</span>, so elke sy is <strong>13 cm</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Paadjie om 'n tuin</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 300 208\" style=\"width:280px;max-width:100%;display:block;margin:8px 0\" role=\"img\" aria-hidden=\"true\"><rect x=\"8\" y=\"8\" width=\"238\" height=\"170\" fill=\"rgba(245,158,11,.35)\" stroke=\"currentColor\" stroke-width=\"2\"/><rect x=\"42\" y=\"42\" width=\"170\" height=\"102\" fill=\"rgba(34,197,94,.45)\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"127\" y=\"98\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">tuin</text><text x=\"127\" y=\"31\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">paadjie</text><text x=\"127\" y=\"137\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">5 m</text><text x=\"204\" y=\"98\" font-size=\"15\" font-weight=\"800\" text-anchor=\"end\" fill=\"currentColor\">3 m</text><text x=\"127\" y=\"200\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">7 m</text><text x=\"254\" y=\"98\" font-size=\"15\" font-weight=\"800\" text-anchor=\"start\" fill=\"currentColor\">5 m</text><text x=\"25\" y=\"98\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\" fill=\"currentColor\">1 m</text></svg>Die tuin is 5 m by 3 m. 'n Paadjie van 1 m breed loop heeltemal daarom.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Die paadjie voeg 1 m aan <strong>albei</strong> kante van elke sy by. Die buitekant is <span class=\"math\">5 + 1 + 1 = 7</span> m lank en <span class=\"math\">3 + 1 + 1 = 5</span> m breed.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Die omtrek van die buiterand is <span class=\"math\">7 + 5 + 7 + 5 = 24</span> <strong>m</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s1504\"><h4>🎮 Watter Meting?</h4><p class=\"how\">Om die rand, 'n oppervlak bedek, of 'n ruimte vul?</p><div class=\"g4-big\" data-k=\"card\" style=\"font-size:21px;min-height:60px\"></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-m=\"p\">Omtrek</button><button class=\"g4-btn ghost\" data-m=\"a\">Oppervlakte</button><button class=\"g4-btn ghost\" data-m=\"v\">Volume</button></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"next\">Volgende</button><button class=\"g4-btn ghost\" data-k=\"new\">Speel weer</button></div><p data-k=\"score\" style=\"text-align:center;font-weight:700\"></p><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, shuffle } = window.G4;\n  const card = q(root, 'card'), out = q(root, 'out'), sc = q(root, 'score');\n  let order = [], i = 0, right = 0, done = false;\n  function show() { const j = L.jobs[order[i]]; card.textContent = j[0]; done = false; out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function fresh() { order = shuffle(L.jobs.map((_, k) => k)); i = 0; right = 0; sc.textContent = ''; show(); }\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.k === 'next') { if (done) { i = (i + 1) % order.length; show(); } return; }\n    if (!b.dataset.m || done) return;\n    const j = L.jobs[order[i]], ok = b.dataset.m === j[1]; done = true; if (ok) right++;\n    out.className = 'g4-out ' + (ok ? 'good' : 'bad'); out.innerHTML = (ok ? L.yes : L.no) + ' ' + j[2];\n    sc.textContent = L.score(right, i + 1);\n  });\n  fresh();\n})(__rev({\"ask\":\"Het jy die omtrek, die oppervlakte of die volume nodig?\",\"yes\":\"Reg!\",\"no\":\"Nie heeltemal nie.\",\"score\":{\"__fn\":\"(a, b) => 'Telling: ' + a + ' uit ' + b + '.'\"},\"jobs\":[[\"Hoeveel heining gaan om 'n tuin?\",\"p\",\"'n Heining gaan om die rand: omtrek.\"],[\"Hoeveel mat bedek 'n vloer?\",\"a\",\"'n Mat bedek 'n plat oppervlak: oppervlakte.\"],[\"Hoeveel sand vul 'n sandbak?\",\"v\",\"Sand vul ruimte: volume.\"],[\"Hoeveel lint gaan om die rand van 'n kaartjie?\",\"p\",\"Om die rand: omtrek.\"],[\"Hoeveel teëls bedek 'n muur?\",\"a\",\"Teëls bedek 'n plat oppervlak: oppervlakte.\"],[\"Hoeveel blokke pas in 'n speelgoedkis?\",\"v\",\"Blokke vul ruimte: volume.\"],[\"Hoeveel verf is nodig vir 'n deur?\",\"a\",\"Verf bedek 'n plat oppervlak: oppervlakte.\"],[\"Hoe ver hardloop 'n atleet om 'n veld?\",\"p\",\"Om die veld: omtrek.\"],[\"Hoeveel water hou 'n vistenk?\",\"v\",\"Water vul ruimte: volume (inhoudsmaat).\"],[\"Hoeveel hout is nodig vir 'n prentraam?\",\"p\",\"Die raam gaan om die rand: omtrek.\"]]}), document.getElementById('g5-s1504')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Heining, raam, lint, rand → omtrek. Mat, verf, teëls → oppervlakte. Sand, water, blokke → volume.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Watter meting sê vir jou hoeveel heining om 'n veld gaan?",
     "options": [
      "volume",
      "massa",
      "omtrek",
      "oppervlakte"
     ],
     "answer": 2,
     "topic": "Watter meting?"
    },
    {
     "type": "mc",
     "text": "Watter meting sê vir jou hoeveel mat 'n vloer bedek?",
     "options": [
      "massa",
      "omtrek",
      "oppervlakte",
      "volume"
     ],
     "answer": 2,
     "topic": "Watter meting?"
    },
    {
     "type": "mc",
     "text": "Watter meting sê vir jou hoeveel sand 'n sandbak vul?",
     "options": [
      "oppervlakte",
      "volume",
      "massa",
      "omtrek"
     ],
     "answer": 1,
     "topic": "Watter meting?"
    },
    {
     "type": "input",
     "text": "'n Prent is 45 cm by 35 cm. Hoeveel cm hout is nodig vir 'n raam daarom?",
     "answer": "160",
     "topic": "Watter meting?"
    },
    {
     "type": "input",
     "text": "'n Muur is 8 teëls lank en 4 teëls hoog. Hoeveel teëls bedek dit?",
     "answer": "32",
     "topic": "Watter meting?"
    },
    {
     "type": "mc",
     "text": "In watter eenheid gee ons in Graad 5 die oppervlakte van 'n vorm wat op roosterpapier geteken is?",
     "options": [
      "blokkies",
      "cm",
      "mℓ",
      "kg"
     ],
     "answer": 0,
     "topic": "Watter meting?"
    },
    {
     "type": "input",
     "text": "'n Vierkantige tuin het 'n omtrek van 36 m. Hoe lank is een sy, in m?",
     "answer": "9",
     "topic": "Watter meting?"
    },
    {
     "type": "input",
     "text": "'n Swembad is 10 m lank en 6 m breed. Plaveisel 1 m breed gaan heeltemal om die buitekant van die swembad. Wat is die omtrek van die buitenste rand van die plaveisel, in m?",
     "answer": "40",
     "topic": "Watter meting?"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 15,
  "chapterName": "Omtrek, Oppervlakte en Volume",
  "topics": [
   {
    "name": "Omtrek",
    "questions": [
     {
      "num": "1",
      "text": "Vind die omtrek.",
      "parts": [
       {
        "label": "a)",
        "text": "'n reghoek 15 cm by 6 cm",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "'n vierkant met sye van 25 m",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "'n driehoek met sye van 9 cm, 12 cm en 15 cm",
        "marks": 1
       }
      ]
     },
     {
      "num": "2",
      "text": "Teken op roosterpapier twee verskillende reghoeke wat elk 'n omtrek van 16 eenhede het. Skryf die oppervlakte van elkeen.",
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
    "name": "Oppervlakte",
    "questions": [
     {
      "num": "3",
      "text": "Vind die oppervlakte in blokkies.",
      "parts": [
       {
        "label": "a)",
        "text": "'n reghoek 5 blokkies lank en 3 blokkies breed",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "'n reghoek 7 blokkies lank en 2 blokkies breed",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "'n vorm wat uit 9 hele blokkies en 4 halwe blokkies bestaan",
        "marks": 2
       }
      ]
     },
     {
      "num": "4",
      "text": "Teken op blokkiespapier 'n vorm met 'n oppervlakte van 6 ½ blokkies.",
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
    "name": "Volume",
    "questions": [
     {
      "num": "5",
      "text": "Hoeveel blokkies vul elke doos?",
      "parts": [
       {
        "label": "a)",
        "text": "3 lae van 8 blokkies",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "2 blokkies lank, 2 blokkies breed en 2 blokkies hoog",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "5 blokkies lank, 3 blokkies breed en 2 blokkies hoog",
        "marks": 2
       }
      ]
     },
     {
      "num": "6",
      "text": "Verduidelik die verskil tussen die inhoudsmaat van 'n koppie en die volume tee daarin.",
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
    "name": "Watter meting?",
    "questions": [
     {
      "num": "7",
      "text": "Wat het jy nodig: omtrek, oppervlakte of volume?",
      "parts": [
       {
        "label": "a)",
        "text": "'n heining om 'n sokkerveld",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "teëls vir 'n badkamervloer",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "grond om 'n blombak te vul",
        "marks": 1
       }
      ]
     },
     {
      "num": "8",
      "text": "'n Prentraam is vir 'n prent van 40 cm by 25 cm. Hoeveel hout is nodig?",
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
  "chapter": 15,
  "chapterName": "Hoofstuk 15 — Omtrek, Oppervlakte en Volume",
  "topics": [
   {
    "name": "Omtrek",
    "answers": [
     {
      "num": "Q1a",
      "ans": "42 cm",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "100 m",
      "note": "4 × 25"
     },
     {
      "num": "Q1c",
      "ans": "36 cm",
      "note": ""
     },
     {
      "num": "Q2",
      "ans": "—",
      "note": "enige twee van 7 × 1 (oppervlakte 7), 6 × 2 (12), 5 × 3 (15), 4 × 4 (16)"
     }
    ]
   },
   {
    "name": "Oppervlakte",
    "answers": [
     {
      "num": "Q3a",
      "ans": "15",
      "note": "3 × 5"
     },
     {
      "num": "Q3b",
      "ans": "14",
      "note": "2 × 7"
     },
     {
      "num": "Q3c",
      "ans": "11",
      "note": "9 + 2"
     },
     {
      "num": "Q4",
      "ans": "—",
      "note": "bv. 6 hele blokkies en 1 halwe blokkie"
     }
    ]
   },
   {
    "name": "Volume",
    "answers": [
     {
      "num": "Q5a",
      "ans": "24",
      "note": ""
     },
     {
      "num": "Q5b",
      "ans": "8",
      "note": ""
     },
     {
      "num": "Q5c",
      "ans": "30",
      "note": "5 × 3 = 15 per laag; × 2"
     },
     {
      "num": "Q6",
      "ans": "—",
      "note": "inhoudsmaat: hoeveel die koppie kan hou; volume: hoeveel tee werklik daarin is"
     }
    ]
   },
   {
    "name": "Watter meting?",
    "answers": [
     {
      "num": "Q7a",
      "ans": "—",
      "note": "omtrek"
     },
     {
      "num": "Q7b",
      "ans": "—",
      "note": "oppervlakte"
     },
     {
      "num": "Q7c",
      "ans": "—",
      "note": "volume"
     },
     {
      "num": "Q8",
      "ans": "130 cm",
      "note": "40 + 25 + 40 + 25"
     }
    ]
   }
  ]
 }
});
