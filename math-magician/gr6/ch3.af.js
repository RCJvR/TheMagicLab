// Math Magician — Grade 6, Chapter 3 (Optel en Aftrek) — Afrikaans
// Generated from one bilingual source (scripts/math-gr6/gen_ch3.js); edit both languages there.
MathMagician.registerChapter(3, {
 "topics": [
  {
   "id": 301,
   "chapter": 3,
   "name": "Groot getalle optel",
   "fullName": "5- en 6-syfergetalle in kolomme optel",
   "lesson": {
    "heading": "5- en 6-syfergetalle in kolomme optel",
    "sub": "Hoofstuk 3 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/light-switch.webp\" srcset=\"/assets/stickers/light-switch@2x.webp 2x\" alt=\"\"><p>'n Windplaas het in een maand 347&nbsp;586 eenhede elektrisiteit gemaak en in die volgende maand 285&nbsp;279. Om sulke groot getalle op te tel, werk ons <strong>kolom vir kolom</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Kolomoptelling</div><p>Skryf die getalle onder mekaar met die <strong>ene in lyn</strong>. Tel van regs na links op. As 'n kolom 10 of meer maak, skryf die ene-syfer en <strong>dra</strong> die 1 <strong>oor</strong> na die volgende kolom.<span class=\"g4-col\" style=\"display:block\" role=\"img\" aria-label=\"347 586 + 285 279 = 632 865\"><span class=\"carry\" style=\"font-size:inherit\">  11  11</span>\n  347 586\n+ 285 279\n─────────\n  632 865</span></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Uitgewerkte voorbeeld: 347 586 + 285 279</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Ene: 6 + 9 = 15. Skryf 5, dra 1 oor.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Tiene: 8 + 7 + 1 = 16. Skryf 6, dra 1 oor.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Honderde: 5 + 2 + 1 = 8. Skryf 8.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Duisende: 7 + 5 = 12. Skryf 2, dra 1 oor.</span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>Tienduisende: 4 + 8 + 1 = 13. Skryf 3, dra 1 oor.</span></div><div class=\"example-step\"><span class=\"step-num\">6</span><span>Honderdduisende: 3 + 2 + 1 = 6. Die antwoord is <strong>632 865</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Drie getalle: 248 375 + 167 486 + 93 759</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Ene: 5 + 6 + 9 = 20. Skryf 0, dra <strong>2</strong> oor.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Tiene: 7 + 8 + 5 + 2 = 22. Skryf 2, dra 2 oor.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Honderde: 3 + 4 + 7 + 2 = 16. Skryf 6, dra 1 oor.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Duisende: 8 + 7 + 3 + 1 = 19. Skryf 9, dra 1 oor.</span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>Tienduisende: 4 + 6 + 9 + 1 = 20. Skryf 0, dra 2 oor.</span></div><div class=\"example-step\"><span class=\"step-num\">6</span><span>Honderdduisende: 2 + 1 + 2 = 5. Die antwoord is <strong>509 620</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vind die ontbrekende syfer: 2□8 364 + 351 270 = 629 634</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Jy weet die totaal en een van die getalle. Trek af om die ander getal te vind.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">629 634 − 351 270 = 278 364</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Vergelyk 2□8 364 met 278 364. Die ontbrekende syfer is <strong>7</strong>.</span></div></div><div class=\"g4-sim\" id=\"g6-s301\"><h4>🎮 Kolomsakrekenaar</h4><p class=\"how\">Tel elke kolom van regs na links op. As 'n kolom 10 of meer is, dra die 1 oor.</p><div class=\"g4-stage\" data-k=\"grid\" style=\"padding:12px 4px;overflow-x:auto\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4;\n  const grid = q(root, 'grid'), out = q(root, 'out');\n  const add = L.op === '+';\n  let a = 0, b = 0, ans = 0, n = 6;\n  function fresh() {\n    if (add) { a = rnd(100000, 849999); b = Math.random() < 0.6 ? rnd(100000, 999999 - a) : rnd(10000, 99999); }\n    else { a = rnd(200000, 999999); if (Math.random() < 0.5) a = Math.floor(a / 10000) * 10000 + rnd(0, 9) * 10; b = rnd(10000, a - 10000); }\n    ans = add ? a + b : a - b; n = Math.max(String(a).length, String(ans).length);\n    const row = (v, lab) => '<tr><td style=\"padding:0 6px;font-size:24px;text-align:right\">' + lab + '</td>' + String(v).padStart(n, ' ').split('').map(d => '<td style=\"width:34px;text-align:center\">' + (d === ' ' ? '' : d) + '</td>').join('') + '</tr>';\n    grid.innerHTML = '<table style=\"border-collapse:collapse;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:28px;margin:0 auto;color:#fff\">' +\n      '<tr><td></td>' + L.cols.slice(6 - n).map(c => '<th style=\"font-size:12px;font-family:inherit;opacity:.6;font-weight:600\">' + c + '</th>').join('') + '</tr>' +\n      row(a, '') + row(b, add ? '+' : '−') +\n      '<tr><td></td>' + Array.from({ length: n }, (_, i) => '<td style=\"border-top:3px solid #e2e8f0;padding-top:6px\"><input class=\"g4-input\" data-i=\"' + i + '\" inputmode=\"numeric\" maxlength=\"1\" aria-label=\"' + L.digit + ' ' + L.cols[6 - n + i] + '\" style=\"width:34px;padding:4px 0;text-align:center;font-size:24px\"></td>').join('') + '</tr></table>';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const want = String(ans).padStart(n, ' ');\n    const ins = [...grid.querySelectorAll('input')];\n    let bad = -1;\n    for (let i = n - 1; i >= 0; i--) {\n      const v = ins[i].value.trim(), w = want[i] === ' ' ? '' : want[i];\n      const ok = v === w || (w === '' && v === '0');\n      ins[i].style.borderColor = ok ? '#22c55e' : '#f43f5e';\n      if (!ok && bad < 0) bad = i;\n    }\n    if (bad < 0) { out.className = 'g4-out good'; out.innerHTML = L.good(add ? '+' : '−'); return; }\n    // explain the first wrong column from the right\n    const da = String(a).padStart(n, '0').split('').map(Number), db = String(b).padStart(n, '0').split('').map(Number);\n    let carry = 0;\n    for (let i = n - 1; i >= 0; i--) {\n      if (add) {\n        const s = da[i] + db[i] + carry;\n        if (i === bad) { out.className = 'g4-out bad'; out.innerHTML = L.why(L.names[6 - n + i], da[i], db[i], carry, s); return; }\n        carry = s >= 10 ? 1 : 0;\n      } else {\n        const top = da[i] - carry, ex = top < db[i];\n        if (i === bad) { out.className = 'g4-out bad'; out.innerHTML = top < 0 ? L.zero(L.names[6 - n + i], db[i], 9 - db[i]) : L.why(L.names[6 - n + i], top, db[i], ex, (ex ? top + 10 : top) - db[i]); return; }\n        carry = ex ? 1 : 0;\n      }\n    }\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('input', e => {\n    if (!e.target.matches('input[data-i]')) return;\n    const i = +e.target.dataset.i;\n    if (e.target.value && i > 0) grid.querySelector('[data-i=\"' + (i - 1) + '\"]').focus();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"op\":\"+\",\"cols\":[\"HD\",\"TD\",\"D\",\"H\",\"T\",\"E\"],\"names\":[\"honderdduisende\",\"tienduisende\",\"duisende\",\"honderde\",\"tiene\",\"ene\"],\"digit\":\"antwoordsyfer\",\"ask\":\"Tik die antwoord een syfer op 'n slag, en begin by die ene aan die regterkant. Tik dan op Toets.\",\"good\":{\"__fn\":\"() => 'Reg! Jy het elke kolom opgetel en oorgedra waar nodig.'\"},\"why\":{\"__fn\":\"(p, a, b, c, s) => 'Kyk na die <b>' + p + '</b>-kolom: ' + a + ' + ' + b + (c ? ' + 1 (oorgedra)' : '') + ' = ' + s + '. Skryf ' + (s % 10) + (s >= 10 ? ' en dra 1 oor na die volgende kolom.' : '.')\"},\"zero\":{\"__fn\":\"() => ''\"}}), document.getElementById('g6-s301')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Om drie getalle op te tel, gebruik een lang som. 'n Kolom kan dan 20 of meer maak, so jy moet dalk 'n 2 oordra.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Tel op: 45 268 + 23 517",
     "options": [
      "68 785",
      "68 775",
      "69 785",
      "68 885"
     ],
     "answer": 0,
     "topic": "Groot getalle optel"
    },
    {
     "type": "input",
     "text": "Tel op: 236 458 + 152 379",
     "answer": "388 837",
     "topic": "Groot getalle optel"
    },
    {
     "type": "input",
     "text": "Tel op: 478 695 + 386 748",
     "answer": "865 443",
     "topic": "Groot getalle optel"
    },
    {
     "type": "input",
     "text": "Tel op: 305 060 + 48 975",
     "answer": "354 035",
     "topic": "Groot getalle optel"
    },
    {
     "type": "input",
     "text": "Tel op: 125 400 + 89 650 + 304 075",
     "answer": "519 125",
     "topic": "Groot getalle optel"
    },
    {
     "type": "mc",
     "text": "Sam tel 57 386 + 28 475 op en kry 75 861. Wat het Sam verkeerd gedoen?",
     "options": [
      "Sam het nie die ene in lyn geskryf nie.",
      "Sam het die ene verkeerd opgetel.",
      "Sam het vergeet om van die tiene af oor te dra.",
      "Sam het vergeet om van die duisende af oor te dra."
     ],
     "answer": 3,
     "topic": "Groot getalle optel"
    },
    {
     "type": "input",
     "text": "Vind die ontbrekende syfer: 3□7 245 + 268 930 = 636 175",
     "answer": "6",
     "topic": "Groot getalle optel"
    },
    {
     "type": "input",
     "text": "'n Biblioteek het 164 870 Engelse boeke, 97 385 Afrikaanse boeke en 58 600 boeke in ander tale. Hoeveel boeke is dit altesaam?",
     "answer": "320 855",
     "topic": "Groot getalle optel"
    }
   ]
  },
  {
   "id": 302,
   "chapter": 3,
   "name": "Groot getalle aftrek",
   "fullName": "5- en 6-syfergetalle in kolomme aftrek",
   "lesson": {
    "heading": "5- en 6-syfergetalle in kolomme aftrek",
    "sub": "Hoofstuk 3 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/water.webp\" srcset=\"/assets/stickers/water@2x.webp 2x\" alt=\"\"><p>'n Dam het 602&nbsp;415 liter water gehad. Die plaas het 248&nbsp;367 liter gebruik. Hoeveel is oor? Ons trek <strong>kolom vir kolom</strong> af en ruil om as 'n syfer te klein is.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Kolomaftrekking</div><p>Skryf die groter getal bo, met die ene in lyn. Trek van regs na links af. As die boonste syfer te klein is, <strong>ruil</strong> 1 van die kolom links daarvan <strong>om</strong> vir 10.<span class=\"g4-col\" style=\"display:block\" role=\"img\" aria-label=\"602 415 − 248 367 = 354 048\">  602 415\n− 248 367\n─────────\n  354 048</span></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Uitgewerkte voorbeeld: 602 415 − 248 367</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Ene: 5 is te klein. Ruil 1 tien om: <span class=\"math\">15 − 7 = 8</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Tiene: 1 het 0 geword. Ruil 1 honderd om: <span class=\"math\">10 − 6 = 4</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Honderde: 4 het 3 geword: <span class=\"math\">3 − 3 = 0</span></span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Duisende: 2 is te klein. Die volgende syfer is 0, so ruil eers van die 6 af om. Dan word 60 tienduisende 59, en <span class=\"math\">12 − 8 = 4</span></span></div><div class=\"example-step\"><span class=\"step-num\">5</span><span>Tienduisende: <span class=\"math\">9 − 4 = 5</span>. Honderdduisende: <span class=\"math\">5 − 2 = 3</span>. Die antwoord is <strong>354 048</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Vind die ontbrekende syfer: 7□2 650 − 315 480 = 417 170</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Die syfer ontbreek in die <strong>eerste</strong> getal. Maak die aftrek ongedaan: tel op.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><span class=\"math\">417 170 + 315 480 = 732 650</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Vergelyk 7□2 650 met 732 650. Die ontbrekende syfer is <strong>3</strong>.</span></div></div><div class=\"g4-sim\" id=\"g6-s302\"><h4>🎮 Kolomsakrekenaar</h4><p class=\"how\">Trek elke kolom van regs na links af. As die boonste syfer te klein is, ruil 1 van die kolom links daarvan om.</p><div class=\"g4-stage\" data-k=\"grid\" style=\"padding:12px 4px;overflow-x:auto\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4;\n  const grid = q(root, 'grid'), out = q(root, 'out');\n  const add = L.op === '+';\n  let a = 0, b = 0, ans = 0, n = 6;\n  function fresh() {\n    if (add) { a = rnd(100000, 849999); b = Math.random() < 0.6 ? rnd(100000, 999999 - a) : rnd(10000, 99999); }\n    else { a = rnd(200000, 999999); if (Math.random() < 0.5) a = Math.floor(a / 10000) * 10000 + rnd(0, 9) * 10; b = rnd(10000, a - 10000); }\n    ans = add ? a + b : a - b; n = Math.max(String(a).length, String(ans).length);\n    const row = (v, lab) => '<tr><td style=\"padding:0 6px;font-size:24px;text-align:right\">' + lab + '</td>' + String(v).padStart(n, ' ').split('').map(d => '<td style=\"width:34px;text-align:center\">' + (d === ' ' ? '' : d) + '</td>').join('') + '</tr>';\n    grid.innerHTML = '<table style=\"border-collapse:collapse;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:28px;margin:0 auto;color:#fff\">' +\n      '<tr><td></td>' + L.cols.slice(6 - n).map(c => '<th style=\"font-size:12px;font-family:inherit;opacity:.6;font-weight:600\">' + c + '</th>').join('') + '</tr>' +\n      row(a, '') + row(b, add ? '+' : '−') +\n      '<tr><td></td>' + Array.from({ length: n }, (_, i) => '<td style=\"border-top:3px solid #e2e8f0;padding-top:6px\"><input class=\"g4-input\" data-i=\"' + i + '\" inputmode=\"numeric\" maxlength=\"1\" aria-label=\"' + L.digit + ' ' + L.cols[6 - n + i] + '\" style=\"width:34px;padding:4px 0;text-align:center;font-size:24px\"></td>').join('') + '</tr></table>';\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const want = String(ans).padStart(n, ' ');\n    const ins = [...grid.querySelectorAll('input')];\n    let bad = -1;\n    for (let i = n - 1; i >= 0; i--) {\n      const v = ins[i].value.trim(), w = want[i] === ' ' ? '' : want[i];\n      const ok = v === w || (w === '' && v === '0');\n      ins[i].style.borderColor = ok ? '#22c55e' : '#f43f5e';\n      if (!ok && bad < 0) bad = i;\n    }\n    if (bad < 0) { out.className = 'g4-out good'; out.innerHTML = L.good(add ? '+' : '−'); return; }\n    // explain the first wrong column from the right\n    const da = String(a).padStart(n, '0').split('').map(Number), db = String(b).padStart(n, '0').split('').map(Number);\n    let carry = 0;\n    for (let i = n - 1; i >= 0; i--) {\n      if (add) {\n        const s = da[i] + db[i] + carry;\n        if (i === bad) { out.className = 'g4-out bad'; out.innerHTML = L.why(L.names[6 - n + i], da[i], db[i], carry, s); return; }\n        carry = s >= 10 ? 1 : 0;\n      } else {\n        const top = da[i] - carry, ex = top < db[i];\n        if (i === bad) { out.className = 'g4-out bad'; out.innerHTML = top < 0 ? L.zero(L.names[6 - n + i], db[i], 9 - db[i]) : L.why(L.names[6 - n + i], top, db[i], ex, (ex ? top + 10 : top) - db[i]); return; }\n        carry = ex ? 1 : 0;\n      }\n    }\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'check') check(); else if (t.dataset.k === 'new') fresh();\n  });\n  root.addEventListener('input', e => {\n    if (!e.target.matches('input[data-i]')) return;\n    const i = +e.target.dataset.i;\n    if (e.target.value && i > 0) grid.querySelector('[data-i=\"' + (i - 1) + '\"]').focus();\n  });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) check(); });\n  fresh();\n})(__rev({\"op\":\"−\",\"cols\":[\"HD\",\"TD\",\"D\",\"H\",\"T\",\"E\"],\"names\":[\"honderdduisende\",\"tienduisende\",\"duisende\",\"honderde\",\"tiene\",\"ene\"],\"digit\":\"antwoordsyfer\",\"ask\":\"Tik die antwoord een syfer op 'n slag, en begin by die ene aan die regterkant. Tik dan op Toets.\",\"good\":{\"__fn\":\"() => 'Reg! Jy het omgeruil oral waar die boonste syfer te klein was.'\"},\"why\":{\"__fn\":\"(p, t, b, ex, r) => 'Kyk na die <b>' + p + '</b>-kolom: ' + (ex ? t + ' is kleiner as ' + b + ', so ruil 1 van die volgende kolom om: ' + (t + 10) + ' − ' + b + ' = ' + r : t + ' − ' + b + ' = ' + r) + '.'\"},\"zero\":{\"__fn\":\"(p, b, r) => 'Kyk na die <b>' + p + '</b>-kolom: hierdie 0 moes 1 na regs gee, so dit ruil eers van links om en word 9. 9 − ' + b + ' = ' + r + '.'\"}}), document.getElementById('g6-s302')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Baie nulle bo? Trek eers 1 van albei getalle af: 400 000 − 187 634 = 399 999 − 187 633. Die antwoord is dieselfde, en daar is niks om om te ruil nie.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Trek af: 78 946 − 35 624",
     "options": [
      "43 222",
      "42 322",
      "43 322",
      "43 332"
     ],
     "answer": 2,
     "topic": "Groot getalle aftrek"
    },
    {
     "type": "input",
     "text": "Trek af: 684 572 − 259 348",
     "answer": "425 224",
     "topic": "Groot getalle aftrek"
    },
    {
     "type": "input",
     "text": "Trek af: 531 206 − 178 459",
     "answer": "352 747",
     "topic": "Groot getalle aftrek"
    },
    {
     "type": "input",
     "text": "Trek af: 700 000 − 246 815",
     "answer": "453 185",
     "topic": "Groot getalle aftrek"
    },
    {
     "type": "input",
     "text": "Wat moet jy by 368 450 tel om 500 000 te kry?",
     "answer": "131 550",
     "topic": "Groot getalle aftrek"
    },
    {
     "type": "input",
     "text": "Vind die ontbrekende syfer: 8□4 316 − 257 108 = 587 208",
     "answer": "4",
     "topic": "Groot getalle aftrek"
    },
    {
     "type": "mc",
     "text": "Watter som het dieselfde antwoord as 600 000 − 345 678?",
     "options": [
      "600 001 − 345 677",
      "599 999 − 345 677",
      "599 999 − 345 678",
      "599 999 − 345 679"
     ],
     "answer": 1,
     "topic": "Groot getalle aftrek"
    },
    {
     "type": "input",
     "text": "'n Vragmotor se afstandmeter wys 183 675 km in Januarie en 210 050 km in Desember. Hoeveel kilometer het die vragmotor gery?",
     "answer": "26 375",
     "topic": "Groot getalle aftrek"
    }
   ]
  },
  {
   "id": 303,
   "chapter": 3,
   "name": "Skat en kontroleer",
   "fullName": "Skat, kompenseer en antwoorde kontroleer",
   "lesson": {
    "heading": "Skat, kompenseer en antwoorde kontroleer",
    "sub": "Hoofstuk 3 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/eyes-front.webp\" srcset=\"/assets/stickers/eyes-front@2x.webp 2x\" alt=\"\"><p>'n Sakrekenaar is net so slim soos die mens wat dit gebruik. As jy een verkeerde knoppie druk, wys 'n <strong>skatting</strong> dat iets nie reg is nie.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Drie nuttige hulpmiddels</div><p><strong>Skat:</strong> rond eers die getalle af. Die antwoord moet naby jou skatting wees.<br><strong>Rond af en kompenseer:</strong> werk met 'n maklike getal en maak dan die verskil reg.<br><strong>Kontroleer met die omgekeerde:</strong> kontroleer + met −, en − met +.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Uitgewerkte voorbeelde</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Skat 412 875 + 186 240 tot die naaste 1 000: <span class=\"math\">413 000 + 186 000 = 599 000</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Presiese antwoord: <span class=\"math\">412 875 + 186 240 = 599 115</span>. Dit is naby 599 000, so dit is redelik.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Kontroleer: <span class=\"math\">599 115 − 186 240 = 412 875</span> ✓</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Kompenseer: <span class=\"math\">456 800 + 99 900 = 456 800 + 100 000 − 100 = 556 700</span></span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Kompenseer wanneer jy aftrek: 564 200 − 297 000</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>297 000 is amper 300 000. <span class=\"math\">564 200 − 300 000 = 264 200</span></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Jy het 3 000 <strong>te veel</strong> afgetrek, so gee dit terug: <span class=\"math\">264 200 + 3 000 = 267 200</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>By − tel jy die verskil weer by. By + trek jy dit af.</span></div></div><div class=\"g4-sim\" id=\"g6-s303\"><h4>🎮 Maak dit sin?</h4><p class=\"how\">Iemand het hierdie somme gedoen. Gebruik 'n skatting om te besluit of elke antwoord redelik is.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:22px;min-height:40px\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-v=\"yes\">Redelik</button><button class=\"g4-btn\" data-v=\"no\">Nie redelik nie</button></div><p data-k=\"score\" style=\"font-size:16px;margin:8px 0 0\"></p><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, fmt } = window.G4;\n  const task = q(root, 'task'), out = q(root, 'out'), sc = q(root, 'score');\n  let a = 0, b = 0, add = true, real = 0, shown = 0, done = false, right = 0, tries = 0;\n  const r1000 = v => Math.round(v / 1000) * 1000;\n  function fresh() {\n    add = Math.random() < 0.5; a = rnd(120000, 890000); b = rnd(20000, add ? 99999 : a - 20000);\n    if (!add && b > 600000) b = rnd(20000, 400000);\n    real = add ? a + b : a - b;\n    const k = rnd(0, 3);\n    shown = k === 0 ? real + (Math.random() < 0.5 ? 100000 : -100000) : k === 1 ? real + (add ? -1 : 1) * 2 * b : real;\n    if (shown <= 0) shown = real;\n    done = false;\n    task.innerHTML = fmt(a) + ' ' + (add ? '+' : '−') + ' ' + fmt(b) + ' = ' + fmt(shown);\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  root.addEventListener('click', e => {\n    const t = e.target.closest('button'); if (!t) return;\n    if (t.dataset.k === 'new') return fresh();\n    if (!t.dataset.v || done) return;\n    done = true; tries++;\n    const ok = shown === real, said = t.dataset.v === 'yes', est = add ? r1000(a) + r1000(b) : r1000(a) - r1000(b);\n    const good = said === ok; if (good) right++;\n    const check = add ? fmt(real) + ' − ' + fmt(b) + ' = ' + fmt(a) : fmt(real) + ' + ' + fmt(b) + ' = ' + fmt(a);\n    out.className = 'g4-out ' + (good ? 'good' : 'bad');\n    out.innerHTML = L.res(good, ok, fmt(r1000(a)) + ' ' + (add ? '+' : '−') + ' ' + fmt(r1000(b)) + ' = ' + fmt(est), fmt(real), check);\n    sc.textContent = L.score(right, tries);\n  });\n  fresh();\n})(__rev({\"ask\":\"Skat deur tot die naaste 1 000 af te rond. Is die antwoord wat gewys word redelik?\",\"score\":{\"__fn\":\"(a, b) => 'Telling: ' + a + ' uit ' + b\"},\"res\":{\"__fn\":\"(good, ok, est, real, chk) => (good ? 'Goed geoordeel! ' : 'Kyk weer. ') + 'Skatting: ' + est + '. ' + (ok ? 'Die antwoord wat gewys word, is reg.' : 'Die antwoord wat gewys word, is verkeerd: dit moet ' + real + ' wees.') + ' Kontroleer met die omgekeerde bewerking: ' + chk + '.'\"}}), document.getElementById('g6-s303')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Skat <strong>voordat</strong> jy bereken. As jy eers agterna skat, is dit maklik om 'n verkeerde antwoord te glo.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Watter som kontroleer 652 300 − 248 700 = 403 600?",
     "options": [
      "652 300 + 403 600",
      "403 600 + 248 700",
      "403 600 − 248 700",
      "652 300 + 248 700"
     ],
     "answer": 1,
     "topic": "Skat en kontroleer"
    },
    {
     "type": "input",
     "text": "Rond elke getal af tot die naaste 1 000 en skat: 348 720 + 151 480",
     "answer": "500 000",
     "topic": "Skat en kontroleer"
    },
    {
     "type": "input",
     "text": "Rond elke getal af tot die naaste 1 000 en skat: 806 215 − 394 870",
     "answer": "411 000",
     "topic": "Skat en kontroleer"
    },
    {
     "type": "mc",
     "text": "Gebruik 'n skatting om die regte antwoord te kies: 298 764 + 401 350",
     "options": [
      "700 114",
      "800 114",
      "70 114",
      "600 114"
     ],
     "answer": 0,
     "topic": "Skat en kontroleer"
    },
    {
     "type": "input",
     "text": "Rond af en kompenseer: 725 300 − 198 000",
     "answer": "527 300",
     "topic": "Skat en kontroleer"
    },
    {
     "type": "mc",
     "text": "Om 364 500 + 49 800 uit te werk, tel Anele 50 000 by. Wat moet Anele volgende doen?",
     "options": [
      "Trek 800 af",
      "Tel 800 by",
      "Tel 200 by",
      "Trek 200 af"
     ],
     "answer": 3,
     "topic": "Skat en kontroleer"
    },
    {
     "type": "input",
     "text": "Rond 64 380 en 27 540 af tot die naaste 1 000 en tel op. Wat is die verskil tussen hierdie skatting en die presiese antwoord?",
     "answer": "80",
     "topic": "Skat en kontroleer"
    },
    {
     "type": "input",
     "text": "'n Skool het R250 000. Hy betaal R128 750 vir lessenaars en R96 480 vir rekenaars. Rond die pryse af tot die naaste R1 000. Omtrent hoeveel geld bly oor?",
     "answer": "R25 000",
     "topic": "Skat en kontroleer"
    }
   ]
  },
  {
   "id": 304,
   "chapter": 3,
   "name": "Woordprobleme",
   "fullName": "Optel- en aftrekprobleme oplos",
   "lesson": {
    "heading": "Optel- en aftrekprobleme oplos",
    "sub": "Hoofstuk 3 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/truck.webp\" srcset=\"/assets/stickers/truck@2x.webp 2x\" alt=\"\"><p>Die moeilikste deel van 'n woordprobleem is dikwels om te besluit <strong>wat om te doen</strong>. 'n Vinnige <strong>balktekening</strong> wys wat jy weet en wat jy moet vind.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Teken 'n balk</div><p>Die hele balk is die totaal. Die stukke is die dele.<br>As jy die dele weet, <strong>tel op</strong> om die totaal te vind. As jy die totaal en een deel weet, <strong>trek af</strong> om die ander deel te vind.<svg viewBox=\"0 0 400 90\" style=\"display:block;width:100%;max-width:400px;margin:10px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M4 38 V28 H396 V38\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"200\" y=\"20\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\">463 500</text><rect x=\"4\" y=\"40\" width=\"220\" height=\"42\" fill=\"#f59e0b\" fill-opacity=\"0.35\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"114\" y=\"68\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">287 250</text><rect x=\"224\" y=\"40\" width=\"172\" height=\"42\" fill=\"#94a3b8\" fill-opacity=\"0.12\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"310\" y=\"68\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">?</text></svg></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Twee stappe</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n Skoolfonds het R750 000. Dit bestee R284 600 aan 'n dak en R196 750 aan 'n speelgrond. Hoeveel bly oor?</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Stap 1, tel op wat bestee is: <span class=\"math\">284 600 + 196 750 = 481 350</span></span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Stap 2, trek van die totaal af: <span class=\"math\">750 000 − 481 350 = 268 650</span></span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>R268 650 bly oor. Kontroleer: <span class=\"math\">268 650 + 481 350 = 750 000</span> ✓</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Meer as en minder as: teken twee stawe</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Winkel A het 52 400 kaartjies verkoop. Winkel B het 17 600 <strong>minder</strong> verkoop. Hoeveel kaartjies het Winkel B verkoop?<svg viewBox=\"0 0 400 152\" style=\"display:block;width:100%;max-width:400px;margin:10px 0\" role=\"img\" aria-hidden=\"true\"><text x=\"4\" y=\"20\" font-size=\"18\" fill=\"currentColor\">Winkel A</text><rect x=\"4\" y=\"28\" width=\"300\" height=\"42\" fill=\"#f59e0b\" fill-opacity=\"0.35\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"154\" y=\"56\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">52 400</text><text x=\"4\" y=\"94\" font-size=\"18\" fill=\"currentColor\">Winkel B</text><rect x=\"4\" y=\"102\" width=\"200\" height=\"42\" fill=\"#94a3b8\" fill-opacity=\"0.12\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"104\" y=\"130\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">?</text><rect x=\"204\" y=\"102\" width=\"100\" height=\"42\" fill=\"#38bdf8\" fill-opacity=\"0.35\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"254\" y=\"130\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">17 600</text></svg></span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Winkel B het die korter staaf, so trek af: <span class=\"math\">52 400 − 17 600 = 34 800</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>As Winkel B 17 600 <strong>meer</strong> verkoop het, sou sy staaf langer wees. Dan tel jy op: <span class=\"math\">52 400 + 17 600 = 70 000</span>.</span></div><div class=\"example-step\"><span class=\"step-num\">4</span><span>Vir die twee winkels saam het jy nog een stap nodig: tel die twee stawe bymekaar.</span></div></div><div class=\"g4-sim\" id=\"g6-s304\"><h4>🎮 Balkstories</h4><p class=\"how\">Lees die storie en kyk na die balke. Werk op papier en tik dan die getal wat by die vraagteken hoort.</p><p data-k=\"story\" style=\"font-size:19px;margin:10px 0\"></p><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 96\" aria-hidden=\"true\"></svg></div><div class=\"g4-row\"><input class=\"g4-input\" data-k=\"ans\" inputmode=\"numeric\" aria-label=\"jou antwoord\" style=\"width:170px\"></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, num, fmt } = window.G4;\n  const story = q(root, 'story'), svg = q(root, 'svg'), inp = q(root, 'ans'), out = q(root, 'out');\n  let ans = 0, steps = [], kind = -1;\n  const bar = (x, y, w, t, col) => '<rect x=\"' + x + '\" y=\"' + y + '\" width=\"' + w + '\" height=\"44\" rx=\"4\" fill=\"' + col + '\" stroke=\"#e2e8f0\" stroke-width=\"2\"/><text x=\"' + (x + w / 2) + '\" y=\"' + (y + 29) + '\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"#fff\">' + t + '</text>';\n  const A = 'rgba(245,158,11,.45)', B = 'rgba(56,189,248,.35)', C = 'rgba(148,163,184,.2)', D = 'rgba(158,212,60,.3)';\n  const lab = (x, y, t) => '<text x=\"' + x + '\" y=\"' + y + '\" font-size=\"18\" fill=\"#e2e8f0\">' + t + '</text>';\n  const brace = (y, t) => '<path d=\"M6 ' + (y + 12) + ' V' + y + ' H394 V' + (y + 12) + '\" fill=\"none\" stroke=\"#e2e8f0\" stroke-width=\"2\"/><text x=\"200\" y=\"' + (y - 7) + '\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"#fff\">' + t + '</text>';\n  function fresh() {\n    let k; do k = rnd(0, 4); while (k === kind); kind = k;\n    const p = rnd(110000, 480000), r = rnd(60000, 190000), s = rnd(21000, 99000); let g = '', v = [];\n    if (k === 0) { v = [p, r, p + r]; ans = p + r; g = brace(28, '?') + bar(6, 44, 240, fmt(p), A) + bar(246, 44, 148, fmt(r), B); steps = [fmt(p) + ' + ' + fmt(r) + ' = ' + fmt(ans)]; }\n    else if (k === 1) { const t = p + r; v = [t, r]; ans = p; g = brace(28, fmt(t)) + bar(6, 44, 240, '?', C) + bar(246, 44, 148, fmt(r), B); steps = [fmt(t) + ' − ' + fmt(r) + ' = ' + fmt(ans)]; }\n    else if (k === 2) { v = [p, r]; ans = p + r; g = lab(6, 18, L.a) + bar(6, 26, 240, fmt(p), A) + lab(6, 92, L.b) + bar(6, 100, 240, fmt(p), C) + bar(246, 100, 148, '+ ' + fmt(r), B); steps = [fmt(p) + ' + ' + fmt(r) + ' = ' + fmt(ans)]; }\n    else if (k === 3) { const t = p + r + s; v = [t, p, r]; ans = s; g = brace(28, fmt(t)) + bar(6, 44, 160, fmt(p), A) + bar(166, 44, 130, fmt(r), B) + bar(296, 44, 98, '?', C); steps = [fmt(p) + ' + ' + fmt(r) + ' = ' + fmt(p + r), fmt(t) + ' − ' + fmt(p + r) + ' = ' + fmt(ans)]; }\n    else { v = [p, s]; ans = p + p - s; g = brace(28, '?') + bar(6, 44, 180, fmt(p), A) + bar(186, 44, 208, fmt(p) + ' − ' + fmt(s), D); steps = [fmt(p) + ' − ' + fmt(s) + ' = ' + fmt(p - s), fmt(p) + ' + ' + fmt(p - s) + ' = ' + fmt(ans)]; }\n    story.innerHTML = L.st[k].replace('{0}', fmt(v[0])).replace('{1}', fmt(v[1])).replace('{2}', fmt(v[2] || 0));\n    svg.setAttribute('viewBox', '0 0 400 ' + (k === 2 ? 152 : 96)); svg.innerHTML = g; inp.value = '';\n    out.className = 'g4-out'; out.innerHTML = L.ask(steps.length);\n  }\n  function check() {\n    const v = num(inp.value); if (v === null) return;\n    const ok = v === ans; out.className = 'g4-out ' + (ok ? 'good' : 'bad');\n    out.innerHTML = ok ? L.good + '<br>' + steps.join('<br>') : L.hint[kind] + (steps.length === 2 && steps[0].endsWith('= ' + fmt(v)) ? ' ' + L.half : '');\n  }\n  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh(); });\n  root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === inp) check(); });\n  fresh();\n})(__rev({\"a\":\"Dorp A\",\"b\":\"Dorp B\",\"ask\":{\"__fn\":\"n => n === 1 ? 'Hierdie storie het een stap.' : 'Hierdie storie het twee stappe.'\"},\"good\":\"Reg!\",\"half\":\"Jy het die eerste stap gedoen. Doen nou die tweede stap.\",\"st\":[\"'n Dam bevat {0} liter. Dan vloei nog {1} liter in. Hoeveel liter is nou in die dam?\",\"'n Pakhuis het {0} bokse. {1} bokse word na winkels gestuur. Hoeveel bokse bly oor?\",\"Dorp A het {0} mense. Dorp B het {1} meer mense as Dorp A. Hoeveel mense woon in Dorp B?\",\"{0} mense stem. Die Rooi span kry {1} stemme en die Blou span kry {2} stemme. Die Groen span kry die res. Hoeveel stemme kry die Groen span?\",\"'n Bakkery bak {0} brode in Mei. In Junie bak hy {1} minder brode as in Mei. Hoeveel brode bak hy in Mei en Junie saam?\"],\"hint\":[\"Jy weet albei dele en moet die totaal vind. Tel op.\",\"Jy weet die totaal en een deel. Trek af.\",\"Dorp B het net soveel soos Dorp A en dan nog meer. Tel op.\",\"Tel eers die stemme van Rooi en Blou op. Trek dit dan van die totaal af.\",\"Vind eers die brode vir Junie. Tel dan Mei en Junie op.\"]}), document.getElementById('g6-s304')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Skryf jou antwoord in 'n volsin met die eenheid: “Daar is 176 250 bokse oor.” Vra dan: maak dit sin?</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Watter berekening vind die vraagteken?<svg viewBox=\"0 0 400 90\" style=\"display:block;width:100%;max-width:400px;margin:10px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M4 38 V28 H396 V38\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"200\" y=\"20\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\">528 400</text><rect x=\"4\" y=\"40\" width=\"236\" height=\"42\" fill=\"#f59e0b\" fill-opacity=\"0.35\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"122\" y=\"68\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">316 750</text><rect x=\"240\" y=\"40\" width=\"156\" height=\"42\" fill=\"#94a3b8\" fill-opacity=\"0.12\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"318\" y=\"68\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">?</text></svg>",
     "options": [
      "316 750 + 316 750",
      "528 400 + 316 750",
      "528 400 − 316 750",
      "316 750 − 528 400"
     ],
     "answer": 2,
     "topic": "Woordprobleme"
    },
    {
     "type": "input",
     "text": "Dorp A het 312 640 mense. Dorp B het 85 900 minder mense. Hoeveel mense woon in Dorp B?<svg viewBox=\"0 0 400 152\" style=\"display:block;width:100%;max-width:400px;margin:10px 0\" role=\"img\" aria-hidden=\"true\"><text x=\"4\" y=\"20\" font-size=\"18\" fill=\"currentColor\">Dorp A</text><rect x=\"4\" y=\"28\" width=\"300\" height=\"42\" fill=\"#f59e0b\" fill-opacity=\"0.35\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"154\" y=\"56\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">312 640</text><text x=\"4\" y=\"94\" font-size=\"18\" fill=\"currentColor\">Dorp B</text><rect x=\"4\" y=\"102\" width=\"200\" height=\"42\" fill=\"#94a3b8\" fill-opacity=\"0.12\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"104\" y=\"130\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">?</text><rect x=\"204\" y=\"102\" width=\"100\" height=\"42\" fill=\"#38bdf8\" fill-opacity=\"0.35\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"254\" y=\"130\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">85 900</text></svg>",
     "answer": "226 740",
     "topic": "Woordprobleme"
    },
    {
     "type": "input",
     "text": "Nadat 'n winkel 48 600 bottels verkoop het, was daar 276 900 bottels oor. Hoeveel bottels was daar aan die begin?",
     "answer": "325 500",
     "topic": "Woordprobleme"
    },
    {
     "type": "input",
     "text": "'n Plaas pluk 145 800 lemoene in Junie. In Julie word 23 450 meer lemoene as in Junie gepluk. Hoeveel lemoene word in die twee maande saam gepluk?",
     "answer": "315 050",
     "topic": "Woordprobleme"
    },
    {
     "type": "input",
     "text": "Die balk wys 600 000 stemme. Hoeveel stemme is by die vraagteken?<svg viewBox=\"0 0 400 90\" style=\"display:block;width:100%;max-width:400px;margin:10px 0\" role=\"img\" aria-hidden=\"true\"><path d=\"M4 38 V28 H396 V38\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"200\" y=\"20\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"800\" fill=\"currentColor\">600 000</text><rect x=\"4\" y=\"40\" width=\"140\" height=\"42\" fill=\"#f59e0b\" fill-opacity=\"0.35\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"74\" y=\"68\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">215 300</text><rect x=\"144\" y=\"40\" width=\"130\" height=\"42\" fill=\"#38bdf8\" fill-opacity=\"0.35\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"209\" y=\"68\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">198 450</text><rect x=\"274\" y=\"40\" width=\"122\" height=\"42\" fill=\"#94a3b8\" fill-opacity=\"0.12\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"335\" y=\"68\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"currentColor\">?</text></svg>",
     "answer": "186 250",
     "topic": "Woordprobleme"
    },
    {
     "type": "input",
     "text": "'n Klub het R400 000 vir 'n nuwe saal nodig. Hy spaar R125 500 in die eerste jaar en R138 750 in die tweede jaar. Hoeveel kort nog?",
     "answer": "R135 750",
     "topic": "Woordprobleme"
    },
    {
     "type": "mc",
     "text": "Watter storie pas by 520 000 − 175 400?",
     "options": [
      "Een skool het R520 000 en 'n ander het R175 400. Hoeveel het hulle saam?",
      "'n Plaas het 520 000 bome en plant nog 175 400. Hoeveel bome is daar?",
      "'n Tenk het 520 000 liter en 175 400 liter word gebruik. Hoeveel bly oor?",
      "'n Dam het 520 000 liter en 175 400 liter vloei in. Hoeveel is nou daar?"
     ],
     "answer": 2,
     "topic": "Woordprobleme"
    },
    {
     "type": "input",
     "text": "'n Fabriek maak 5 dae lank elke dag 24 500 brode. Dit verkoop 118 750 brode. Hoeveel brode bly oor?",
     "answer": "3 750",
     "topic": "Woordprobleme"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 3,
  "chapterName": "Optel en Aftrek",
  "topics": [
   {
    "name": "Groot getalle optel",
    "questions": [
     {
      "num": "1",
      "text": "Tel op. Skryf die getalle in kolomme.",
      "parts": [
       {
        "label": "a)",
        "text": "38 467 + 45 289",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "254 803 + 167 498",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "609 075 + 93 986",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "184 260 + 75 900 + 312 845",
        "marks": 3
       }
      ]
     },
     {
      "num": "2",
      "text": "Vind die ontbrekende syfers.",
      "parts": [
       {
        "label": "a)",
        "text": "52□ 318 + 246 590 = 770 908",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "1□5 607 + 350 4□5 = 516 032",
        "marks": 3
       }
      ]
     },
     {
      "num": "3",
      "text": "In een jaar verkoop 'n kwekery 86 450 tamatieplante, 124 700 koolplante en 98 375 uieplante. Hoeveel plante is dit altesaam?",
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
    "name": "Groot getalle aftrek",
    "questions": [
     {
      "num": "4",
      "text": "Trek af. Skryf die getalle in kolomme.",
      "parts": [
       {
        "label": "a)",
        "text": "84 213 − 36 547",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "450 862 − 218 395",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "800 000 − 423 156",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "305 040 − 97 264",
        "marks": 2
       }
      ]
     },
     {
      "num": "5",
      "text": "Hoeveel groter is 642 180 as 388 905?",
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
      "text": "Vind die ontbrekende getal.",
      "parts": [
       {
        "label": "a)",
        "text": "□ − 145 320 = 268 790",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "520 000 − □ = 375 500",
        "marks": 2
       }
      ]
     },
     {
      "num": "7",
      "text": "'n Webwerf het 925 400 besoekers in 2025 en 1 000 000 besoekers in 2026 gehad. Hoeveel meer besoekers was daar in 2026?",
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
    "name": "Skat en kontroleer",
    "questions": [
     {
      "num": "8",
      "text": "Skat tot die naaste 1 000. Werk dan die presiese antwoord uit.",
      "parts": [
       {
        "label": "a)",
        "text": "214 685 + 362 190",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "908 340 − 475 620",
        "marks": 3
       }
      ]
     },
     {
      "num": "9",
      "text": "Rond af en kompenseer. Wys jou stappe.",
      "parts": [
       {
        "label": "a)",
        "text": "537 400 + 29 900",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "645 000 − 99 500",
        "marks": 2
       }
      ]
     },
     {
      "num": "10",
      "text": "Kontroleer elke antwoord met die omgekeerde bewerking. Skryf “reg” of die korrekte antwoord.",
      "parts": [
       {
        "label": "a)",
        "text": "386 250 + 147 900 = 534 150",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "720 500 − 264 300 = 466 200",
        "marks": 2
       }
      ]
     }
    ]
   },
   {
    "name": "Woordprobleme",
    "questions": [
     {
      "num": "11",
      "text": "Teken 'n balk vir elke probleem. Los dit dan op.",
      "parts": [
       {
        "label": "a)",
        "text": "'n Park het 85 600 bome. 28 750 is doringbome. Hoeveel is ander bome?",
        "marks": 3
       },
       {
        "label": "b)",
        "text": "Stad A het 462 300 mense. Stad B het 137 950 meer mense as Stad A. Hoeveel mense woon in Stad B?",
        "marks": 3
       }
      ]
     },
     {
      "num": "12",
      "text": "'n Museum het in Januarie 98 450 besoekers gehad, in Februarie 76 380 en in Maart 105 900.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel besoekers het in die drie maande gekom?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Die museum wil teen Junie 400 000 besoekers hê. Hoeveel besoekers moet nog kom?",
        "marks": 2
       }
      ]
     },
     {
      "num": "13",
      "text": "Skryf jou eie storie vir 350 000 − (120 000 + 85 000) en los dit op.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 4
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 3,
  "chapterName": "Hoofstuk 3 — Optel en Aftrek",
  "topics": [
   {
    "name": "Groot getalle optel",
    "answers": [
     {
      "num": "Q1a",
      "ans": "83 756",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "422 301",
      "note": ""
     },
     {
      "num": "Q1c",
      "ans": "703 061",
      "note": ""
     },
     {
      "num": "Q1d",
      "ans": "573 005",
      "note": "184 260 + 75 900 = 260 160"
     },
     {
      "num": "Q2a",
      "ans": "4",
      "note": "770 908 − 246 590 = 524 318"
     },
     {
      "num": "Q2b",
      "ans": "6; 2",
      "note": "165 607 + 350 425 = 516 032"
     },
     {
      "num": "Q3",
      "ans": "309 525",
      "note": "plante: 86 450 + 124 700 = 211 150; 211 150 + 98 375 = 309 525"
     }
    ]
   },
   {
    "name": "Groot getalle aftrek",
    "answers": [
     {
      "num": "Q4a",
      "ans": "47 666",
      "note": ""
     },
     {
      "num": "Q4b",
      "ans": "232 467",
      "note": ""
     },
     {
      "num": "Q4c",
      "ans": "376 844",
      "note": ""
     },
     {
      "num": "Q4d",
      "ans": "207 776",
      "note": ""
     },
     {
      "num": "Q5",
      "ans": "253 275",
      "note": ""
     },
     {
      "num": "Q6a",
      "ans": "414 110",
      "note": "268 790 + 145 320 = 414 110"
     },
     {
      "num": "Q6b",
      "ans": "144 500",
      "note": "520 000 − 375 500 = 144 500"
     },
     {
      "num": "Q7",
      "ans": "74 600",
      "note": "besoekers"
     }
    ]
   },
   {
    "name": "Skat en kontroleer",
    "answers": [
     {
      "num": "Q8a",
      "ans": "577 000; 576 875",
      "note": "215 000 + 362 000 = 577 000"
     },
     {
      "num": "Q8b",
      "ans": "432 000; 432 720",
      "note": "908 000 − 476 000 = 432 000"
     },
     {
      "num": "Q9a",
      "ans": "567 300",
      "note": "537 400 + 30 000 − 100 = 567 300"
     },
     {
      "num": "Q9b",
      "ans": "545 500",
      "note": "645 000 − 100 000 + 500 = 545 500"
     },
     {
      "num": "Q10a",
      "ans": "✓",
      "note": "reg: 534 150 − 147 900 = 386 250"
     },
     {
      "num": "Q10b",
      "ans": "456 200",
      "note": "466 200 + 264 300 = 730 500, nie 720 500 nie"
     }
    ]
   },
   {
    "name": "Woordprobleme",
    "answers": [
     {
      "num": "Q11a",
      "ans": "56 850",
      "note": "ander bome"
     },
     {
      "num": "Q11b",
      "ans": "600 250",
      "note": "mense"
     },
     {
      "num": "Q12a",
      "ans": "280 730",
      "note": ""
     },
     {
      "num": "Q12b",
      "ans": "119 270",
      "note": ""
     },
     {
      "num": "Q13",
      "ans": "145 000",
      "note": "Enige storie waar twee bedrae van 350 000 afgaan: 350 000 − 205 000 = 145 000"
     }
    ]
   }
  ]
 }
});
