// Math Magician — Grade 5, Chapter 6 (2D-vorms en Hoeke) — Afrikaans
// Generated from one bilingual source (scripts/math-gr5/gen_ch6.js); edit both languages there.
MathMagician.registerChapter(6, {
 "topics": [
  {
   "id": 601,
   "chapter": 6,
   "name": "2D-vorms benoem",
   "fullName": "Veelhoeke en sirkels: sye, hoekpunte en name",
   "lesson": {
    "heading": "Veelhoeke en sirkels: sye, hoekpunte en name",
    "sub": "Hoofstuk 6 · Onderwerp 1",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/kraal.webp\" srcset=\"/assets/stickers/kraal@2x.webp 2x\" alt=\"\"><p>'n <strong>2D-vorm</strong> is plat. 'n Geslote vorm met net <strong>reguit sye</strong> word benoem deur sy sye te tel. 'n <strong>Sirkel</strong> het een geboë sy en geen hoeke nie.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Name van vorms met reguit sye</div><p>Die hoeke word <strong>hoekpunte</strong> genoem. 'n Vorm het ewe veel hoekpunte as sye.<table class=\"g4-tbl\" style=\"border-collapse:collapse;margin:8px 0;font-size:16px\"><tr><th style=\"padding:4px 10px;text-align:left\">Sye</th><th style=\"padding:4px 10px;text-align:left\">Naam</th></tr><tr><td style=\"padding:4px 10px;border-top:1px solid rgba(128,128,128,.3)\">3</td><td style=\"padding:4px 10px;border-top:1px solid rgba(128,128,128,.3)\">driehoek</td></tr><tr><td style=\"padding:4px 10px;border-top:1px solid rgba(128,128,128,.3)\">4</td><td style=\"padding:4px 10px;border-top:1px solid rgba(128,128,128,.3)\">vierhoek (vierkante en reghoeke ook)</td></tr><tr><td style=\"padding:4px 10px;border-top:1px solid rgba(128,128,128,.3)\">5</td><td style=\"padding:4px 10px;border-top:1px solid rgba(128,128,128,.3)\">vyfhoek</td></tr><tr><td style=\"padding:4px 10px;border-top:1px solid rgba(128,128,128,.3)\">6</td><td style=\"padding:4px 10px;border-top:1px solid rgba(128,128,128,.3)\">seshoek</td></tr><tr><td style=\"padding:4px 10px;border-top:1px solid rgba(128,128,128,.3)\">7</td><td style=\"padding:4px 10px;border-top:1px solid rgba(128,128,128,.3)\"><strong>sewehoek</strong> (nuut vanjaar)</td></tr></table></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Sye hoef nie ewe lank te wees nie</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 138 138\" style=\"width:130px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"sewehoek\"><polygon points=\"36,14 80,14 124,36 124,80 80,124 36,102 14,58\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>Tel die sye: 7. Dit is 'n <strong>sewehoek</strong>, al is sy sye nie almal ewe lank nie.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><svg viewBox=\"0 0 116 94\" style=\"width:110px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"seshoek\"><polygon points=\"14,14 80,14 102,58 58,80 36,80 14,58\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>Hierdie vorm het 6 sye en 6 hoekpunte: 'n <strong>seshoek</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s601\"><h4>🎮 Vormsorteerder</h4><p class=\"how\">Lees die reël. Tik op die vorms wat daarby pas (tik weer om dit ongedaan te maak).</p><div class=\"g4-big\" data-k=\"rule\" style=\"font-size:22px\"></div><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 268\" role=\"group\" aria-label=\"ses vorms\"></svg></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, shuffle } = window.G4;\n  const svg = q(root, 'svg'), rule = q(root, 'rule'), out = q(root, 'out');\n  let items = [], pick = new Set(), rk = '';\n  const fits = (k, it) => k === 'curved' ? it.kind !== 'poly' : k === 'straight' ? it.kind === 'poly' : k === 'circle' ? it.kind === 'circle' : it.kind === 'poly' && it.n === +k;\n  function polyPts(n, cx, cy, R) {\n    const reg = Math.random() < 0.4, rot = Math.random() * Math.PI * 2, pts = [];\n    for (let i = 0; i < n; i++) {\n      const a = rot + (i + (reg ? 0 : (Math.random() - 0.5) * 0.45)) * 2 * Math.PI / n, r = reg ? R : R * (0.72 + Math.random() * 0.28);\n      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);\n    }\n    return pts;\n  }\n  function shapeSvg(it, cx, cy) {\n    const st = ' fill=\"rgba(158,212,60,.16)\" stroke=\"#e2e8f0\" stroke-width=\"3\" stroke-linejoin=\"round\"';\n    if (it.kind === 'circle') return '<circle cx=\"' + cx + '\" cy=\"' + cy + '\" r=\"44\"' + st + '/>';\n    if (it.kind === 'oval') return '<ellipse cx=\"' + cx + '\" cy=\"' + cy + '\" rx=\"52\" ry=\"30\"' + st + '/>';\n    if (it.kind === 'semi') return '<path d=\"M' + (cx - 48) + ' ' + (cy + 20) + ' A48 48 0 0 1 ' + (cx + 48) + ' ' + (cy + 20) + ' Z\"' + st + '/>';\n    if (it.kind === 'arch') return '<path d=\"M' + (cx - 34) + ' ' + (cy + 42) + ' V' + (cy - 6) + ' A34 34 0 0 1 ' + (cx + 34) + ' ' + (cy - 6) + ' V' + (cy + 42) + ' Z\"' + st + '/>';\n    if (it.kind === 'sector') return '<path d=\"M' + (cx - 36) + ' ' + (cy + 36) + ' V' + (cy - 40) + ' A76 76 0 0 1 ' + (cx + 40) + ' ' + (cy + 36) + ' Z\"' + st + '/>';\n    const P = polyPts(it.n, cx, cy, 48);\n    return '<polygon points=\"' + P.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + '\"' + st + '/>' + P.map(p => '<circle cx=\"' + p[0].toFixed(1) + '\" cy=\"' + p[1].toFixed(1) + '\" r=\"3.5\" fill=\"#fbbf24\"/>').join('');\n  }\n  function draw() {\n    svg.innerHTML = items.map((it, i) => {\n      const cx = 67 + (i % 3) * 133, cy = 67 + Math.floor(i / 3) * 133, on = pick.has(i);\n      return '<g data-i=\"' + i + '\" style=\"cursor:pointer\" role=\"button\" aria-pressed=\"' + on + '\" aria-label=\"' + L.shapeN(i + 1) + '\"><rect x=\"' + (cx - 63) + '\" y=\"' + (cy - 63) + '\" width=\"126\" height=\"126\" rx=\"12\" fill=\"' + (on ? 'rgba(251,191,36,.18)' : 'rgba(255,255,255,.03)') + '\" stroke=\"' + (on ? '#fbbf24' : 'rgba(255,255,255,.15)') + '\" stroke-width=\"' + (on ? 4 : 1.5) + '\"/>' + it.svg + '</g>';\n    }).join('');\n  }\n  function fresh() {\n    const KEYS = ['3', '4', '5', '6', '7', 'circle', 'curved', 'straight'];\n    rk = KEYS[rnd(0, KEYS.length - 1)];\n    const pool = () => { const r = rnd(0, 10); return r < 6 ? { kind: 'poly', n: rnd(3, 7) } : { kind: ['circle', 'oval', 'semi', 'arch', 'sector'][r - 6] }; };\n    do { items = Array.from({ length: 6 }, pool); } while (!items.some(it => fits(rk, it)) || items.every(it => fits(rk, it)));\n    // make sure the named shape is often there more than once\n    if (/^\\d$/.test(rk) && Math.random() < 0.5) items[rnd(0, 5)] = { kind: 'poly', n: +rk };\n    items = shuffle(items);\n    items.forEach((it, i) => { it.svg = shapeSvg(it, 67 + (i % 3) * 133, 67 + Math.floor(i / 3) * 133); });\n    pick = new Set(); rule.textContent = L.rule[rk]; draw();\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function check() {\n    const want = items.map((it, i) => fits(rk, it) ? i : -1).filter(i => i >= 0);\n    const missed = want.filter(i => !pick.has(i)).length, extra = [...pick].filter(i => !want.includes(i)).length;\n    if (!missed && !extra) { out.className = 'g4-out good'; out.innerHTML = L.good(want.length); }\n    else { out.className = 'g4-out bad'; out.innerHTML = L.bad(missed, extra); }\n  }\n  root.addEventListener('click', e => {\n    const g = e.target.closest('[data-i]');\n    if (g) { const i = +g.dataset.i; pick.has(i) ? pick.delete(i) : pick.add(i); draw(); return; }\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.k === 'check') check(); else if (b.dataset.k === 'new') fresh();\n  });\n  fresh();\n})(__rev({\"ask\":\"Tik op elke vorm wat by die reël pas, en tik dan op Toets.\",\"shapeN\":{\"__fn\":\"n => 'vorm ' + n\"},\"rule\":{\"3\":\"Tik op al die driehoeke.\",\"4\":\"Tik op al die vierhoeke.\",\"5\":\"Tik op al die vyfhoeke.\",\"6\":\"Tik op al die seshoeke.\",\"7\":\"Tik op al die sewehoeke.\",\"circle\":\"Tik op al die sirkels.\",\"curved\":\"Tik op al die vorms met 'n geboë sy.\",\"straight\":\"Tik op al die vorms met net reguit sye.\"},\"good\":{\"__fn\":\"n => 'Reg! ' + (n === 1 ? 'Daar was net 1.' : 'Jy het al ' + n + ' gekry.') + ' Tel die hoekpunte (die geel kolletjies) om \\\\'n veelhoek te benoem.'\"},\"bad\":{\"__fn\":\"(m, x) => 'Nog nie. ' + (m ? 'Jy het ' + m + ' uitgelaat. ' : '') + (x ? (x === 1 ? '1 vorm wat jy gekies het, pas' : x + ' vorms wat jy gekies het, pas') + ' nie by die reël nie. ' : '') + 'Tel die sye mooi.'\"}}), document.getElementById('g5-s601')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Vorms met 'n geboë sy (soos 'n halfsirkel) is nie veelhoeke nie. Die enigste een wat jy moet benoem, is die <strong>sirkel</strong>.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Hoeveel sye het 'n sewehoek?",
     "options": [
      "7",
      "8",
      "5",
      "6"
     ],
     "answer": 0,
     "topic": "2D-vorms benoem"
    },
    {
     "type": "mc",
     "text": "Wat is die naam van hierdie vorm?<svg viewBox=\"0 0 148 148\" style=\"width:148px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"vorm\"><polygon points=\"38,14 86,14 134,38 134,86 86,134 38,110 14,62\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
     "options": [
      "vierhoek",
      "vyfhoek",
      "seshoek",
      "sewehoek"
     ],
     "answer": 3,
     "topic": "2D-vorms benoem"
    },
    {
     "type": "mc",
     "text": "Watter vorm het net 'n geboë sy?",
     "options": [
      "vierkant",
      "halfsirkel",
      "sirkel",
      "seshoek"
     ],
     "answer": 2,
     "topic": "2D-vorms benoem"
    },
    {
     "type": "input",
     "text": "Hoeveel hoekpunte het hierdie vorm?<svg viewBox=\"0 0 132 106\" style=\"width:132px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"vorm\"><polygon points=\"14,14 92,14 118,66 66,92 40,92 14,66\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
     "answer": "6",
     "topic": "2D-vorms benoem"
    },
    {
     "type": "mc",
     "text": "'n Vorm het 5 reguit sye wat nie almal ewe lank is nie. Wat word dit genoem?",
     "options": [
      "vierhoek",
      "vyfhoek",
      "seshoek",
      "driehoek"
     ],
     "answer": 1,
     "topic": "2D-vorms benoem"
    },
    {
     "type": "mc",
     "text": "Wat is waar vir elke vierhoek?",
     "options": [
      "Dit het 'n geboë sy.",
      "Dit het 4 reguit sye.",
      "Al sy sye is ewe lank.",
      "Dit het 4 regte hoeke."
     ],
     "answer": 1,
     "topic": "2D-vorms benoem"
    },
    {
     "type": "mc",
     "text": "Watter vorm het een sy meer as 'n seshoek?",
     "options": [
      "sewehoek",
      "vierhoek",
      "driehoek",
      "vyfhoek"
     ],
     "answer": 0,
     "topic": "2D-vorms benoem"
    },
    {
     "type": "input",
     "text": "Thandi knip 2 driehoeke, 3 vyfhoeke en 1 sewehoek uit. Hoeveel reguit sye het haar vorms altesaam?",
     "answer": "28",
     "topic": "2D-vorms benoem"
    }
   ]
  },
  {
   "id": 602,
   "chapter": 6,
   "name": "Vierkante en reghoeke",
   "fullName": "Vierkante, reghoeke en ander vierhoeke",
   "lesson": {
    "heading": "Vierkante, reghoeke en ander vierhoeke",
    "sub": "Hoofstuk 6 · Onderwerp 2",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/window.webp\" srcset=\"/assets/stickers/window@2x.webp 2x\" alt=\"\"><p>Elke vorm met 4 reguit sye is 'n <strong>vierhoek</strong>. Twee vierhoeke het hul eie name: die <strong>vierkant</strong> en die <strong>reghoek</strong>. Ons onderskei hulle aan hul <strong>hoeke</strong> en die <strong>lengtes van hul sye</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Vierkant of reghoek?</div><p>'n <strong>Reghoek</strong> het 4 regte hoeke, en sy oorstaande sye is ewe lank. 'n <strong>Vierkant</strong> het ook 4 regte hoeke, maar <strong>al 4 sye</strong> is ewe lank. 'n Vierkant is dus 'n spesiale reghoek. Enige ander vierhoek word net 'n <strong>vierhoek</strong> genoem.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Kyk na die hoeke en die sye</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 138 94\" style=\"width:130px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"reghoek\"><polygon points=\"14,14 124,14 124,80 14,80\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polyline points=\"14.0,26.0 26.0,26.0 26.0,14.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"112.0,14.0 112.0,26.0 124.0,26.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"124.0,68.0 112.0,68.0 112.0,80.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"26.0,80.0 26.0,68.0 14.0,68.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/></svg>4 regte hoeke; die lang sye is 5 blokkies en die kort sye 3 blokkies: 'n <strong>reghoek</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><svg viewBox=\"0 0 116 116\" style=\"width:100px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"vierkant\"><polygon points=\"58,14 102,58 58,102 14,58\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polyline points=\"49.5,22.5 58.0,31.0 66.5,22.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"93.5,49.5 85.0,58.0 93.5,66.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"66.5,93.5 58.0,85.0 49.5,93.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"22.5,66.5 31.0,58.0 22.5,49.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/></svg>Dit staan op 'n hoek, maar al 4 sye is ewe lank en al 4 hoeke is regte hoeke: steeds 'n <strong>vierkant</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span><svg viewBox=\"0 0 138 94\" style=\"width:130px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"vierhoek\"><polygon points=\"36,14 124,14 102,80 14,80\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>Geen regte hoeke nie: 'n <strong>vierhoek</strong>.</span></div></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Die totale lengte van al die sye</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>'n Reghoek is 6 cm lank en 4 cm breed. Dit het twee lang sye en twee kort sye: <span class=\"math\">6 + 4 + 6 + 4 = 20</span> <strong>cm</strong>.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Een sy van 'n vierkant is 9 cm. Al 4 sye is ewe lank: <span class=\"math\">4 × 9 = 36</span> <strong>cm</strong>.</span></div></div><div class=\"g4-sim\" id=\"g5-s602\"><h4>🎮 Vierhoeklab</h4><p class=\"how\">Verander die vierhoek op die kolletjiespapier totdat dit by die opdrag pas.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:22px\"></div><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 310\" style=\"touch-action:none\" role=\"img\" aria-label=\"vierhoek op kolletjiespapier\"></svg></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, pt } = window.G4;\n  const svg = q(root, 'svg'), task = q(root, 'task'), out = q(root, 'out');\n  const S = 45, X0 = 20, Y0 = 20, COLS = 9, ROWS = 7;\n  let P = [], drag = -1, sel = -1, tk = '';\n  const geo = L.geo; // passed in from exports.geo by gen_ch6.js\n  const xy = p => [X0 + p[0] * S, Y0 + p[1] * S];\n  function draw() {\n    let s = '';\n    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) s += '<circle cx=\"' + (X0 + x * S) + '\" cy=\"' + (Y0 + y * S) + '\" r=\"3\" fill=\"rgba(226,232,240,0.62)\"/>';\n    const g = geo(P), Q = P.map(xy);\n    s += '<polygon points=\"' + Q.map(p => p.join(',')).join(' ') + '\" fill=\"rgba(158,212,60,.18)\" stroke=\"#e2e8f0\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/>';\n    if (!g.dup && !g.cross) {\n      // equal sides get the same number of ticks\n      const groups = {}; g.len2.forEach((l, i) => { (groups[l] = groups[l] || []).push(i); });\n      let tickN = 0;\n      Object.values(groups).filter(a => a.length > 1).forEach(a => { tickN++; a.forEach(i => {\n        const A = Q[i], B = Q[(i + 1) % 4], m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], d = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, u = [(B[0] - A[0]) / d, (B[1] - A[1]) / d], nrm = [-u[1], u[0]];\n        for (let t = 0; t < tickN; t++) { const o = (t - (tickN - 1) / 2) * 7, c = [m[0] + u[0] * o, m[1] + u[1] * o]; s += '<line x1=\"' + (c[0] - nrm[0] * 8).toFixed(1) + '\" y1=\"' + (c[1] - nrm[1] * 8).toFixed(1) + '\" x2=\"' + (c[0] + nrm[0] * 8).toFixed(1) + '\" y2=\"' + (c[1] + nrm[1] * 8).toFixed(1) + '\" stroke=\"#fbbf24\" stroke-width=\"3\"/>'; }\n      }); });\n      g.ra.forEach(i => {\n        const c = Q[i], a = Q[(i + 3) % 4], b = Q[(i + 1) % 4], k = 26, la = Math.hypot(a[0] - c[0], a[1] - c[1]), lb = Math.hypot(b[0] - c[0], b[1] - c[1]);\n        const p1 = [c[0] + (a[0] - c[0]) / la * k, c[1] + (a[1] - c[1]) / la * k], p3 = [c[0] + (b[0] - c[0]) / lb * k, c[1] + (b[1] - c[1]) / lb * k], p2 = [p1[0] + p3[0] - c[0], p1[1] + p3[1] - c[1]];\n        s += '<polyline points=\"' + [p1, p2, p3].map(p => p.map(v => v.toFixed(1)).join(',')).join(' ') + '\" fill=\"none\" stroke=\"#9ed43c\" stroke-width=\"3\"/>';\n      });\n    }\n    s += Q.map((p, i) => '<circle data-v=\"' + i + '\" cx=\"' + p[0] + '\" cy=\"' + p[1] + '\" r=\"15\" fill=\"' + (sel === i ? '#fbbf24' : 'rgba(251,191,36,.35)') + '\" stroke=\"#fbbf24\" stroke-width=\"2\" style=\"cursor:grab;touch-action:none\"/>').join('');\n    svg.innerHTML = s;\n  }\n  function kind(g) {\n    if (!g.ok) return 'none';\n    const eq = g.len2.every(l => l === g.len2[0]);\n    if (g.ra.length === 4) return eq ? 'square' : 'rect';\n    return 'quad' + g.ra.length;\n  }\n  function fresh() {\n    const TASKS = ['square', 'rect', 'quad0', 'quad1', 'quad2'];\n    tk = TASKS[rnd(0, TASKS.length - 1)];\n    do { P = [[rnd(1, 3), rnd(1, 2)], [rnd(5, 7), rnd(0, 2)], [rnd(5, 8), rnd(4, 6)], [rnd(0, 3), rnd(4, 6)]]; } while (!geo(P).ok || kind(geo(P)) === tk);\n    sel = -1; task.textContent = L.task[tk]; draw();\n    out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function snap(e) { const p = pt(svg, e); return [Math.max(0, Math.min(COLS - 1, Math.round((p.x - X0) / S))), Math.max(0, Math.min(ROWS - 1, Math.round((p.y - Y0) / S)))]; }\n  svg.addEventListener('pointerdown', e => {\n    const v = e.target.closest('[data-v]');\n    if (v) { drag = sel = +v.dataset.v; svg.setPointerCapture(e.pointerId); e.preventDefault(); draw(); }\n    else if (sel >= 0) { P[sel] = snap(e); draw(); }\n  });\n  svg.addEventListener('pointermove', e => { if (drag < 0) return; const s = snap(e); if (s[0] !== P[drag][0] || s[1] !== P[drag][1]) { P[drag] = s; draw(); } });\n  svg.addEventListener('pointerup', () => { drag = -1; });\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.k !== 'check') return;\n    const g = geo(P), k = kind(g);\n    out.className = 'g4-out ' + (k === tk ? 'good' : 'bad');\n    out.innerHTML = k === tk ? L.good[tk] : L.bad(L.is[k], g.ra.length);\n  });\n  fresh();\n})(__rev({\"ask\":\"Sleep die geel hoeke na kolletjies (of tik op 'n hoek en dan op 'n kolletjie). Groen merke wys regte hoeke; geel strepies wys sye wat ewe lank is.\",\"task\":{\"square\":\"Maak 'n vierkant.\",\"rect\":\"Maak 'n reghoek wat nie 'n vierkant is nie.\",\"quad0\":\"Maak 'n vierhoek met geen regte hoeke nie.\",\"quad1\":\"Maak 'n vierhoek met presies 1 regte hoek.\",\"quad2\":\"Maak 'n vierhoek met presies 2 regte hoeke.\"},\"good\":{\"square\":\"Reg! 4 regte hoeke en 4 sye wat ewe lank is: 'n vierkant.\",\"rect\":\"Reg! 4 regte hoeke, en net die oorstaande sye is ewe lank: 'n reghoek.\",\"quad0\":\"Reg! Geen groen merke nie: nie een van sy hoeke is 'n regte hoek nie.\",\"quad1\":\"Reg! Dit het net 1 regte hoek, so dit is nie 'n vierkant of 'n reghoek nie.\",\"quad2\":\"Reg! 2 regte hoeke. Om 'n reghoek te wees, sou dit al 4 nodig hê.\"},\"is\":{\"square\":\"'n vierkant\",\"rect\":\"'n reghoek\",\"quad0\":\"'n vierhoek met geen regte hoeke nie\",\"quad1\":\"'n vierhoek met 1 regte hoek\",\"quad2\":\"'n vierhoek met 2 regte hoeke\",\"quad3\":\"'n vierhoek met 3 regte hoeke\",\"none\":\"nie 'n vierhoek nie (sye kruis of 'n hoek is plat)\"},\"bad\":{\"__fn\":\"(k, n) => 'Nog nie. Jou vorm is ' + k + '. Tel die groen merke vir regte hoeke en kyk na die strepies op die sye.'\"},\"geo\":{\"__fn\":\"function (P) {\\n  const n = P.length, sub = (a, b) => [a[0] - b[0], a[1] - b[1]], cr = (a, b) => a[0] * b[1] - a[1] * b[0], dt = (a, b) => a[0] * b[0] + a[1] * b[1];\\n  let area = 0; for (let i = 0; i < n; i++) area += cr(P[i], P[(i + 1) % n]);\\n  const len2 = P.map((p, i) => { const d = sub(P[(i + 1) % n], p); return dt(d, d); });\\n  const corner = P.map((p, i) => { const a = sub(p, P[(i + n - 1) % n]), b = sub(P[(i + 1) % n], p); return { c: cr(a, b), d: dt(a, b) }; });\\n  const straight = corner.some(k => k.c === 0);\\n  const ra = corner.map((k, i) => k.d === 0 && k.c !== 0 && Math.sign(k.c) === Math.sign(area) ? i : -1).filter(i => i >= 0);\\n  const segX = (a, b, c, d) => { const d1 = cr(sub(b, a), sub(c, a)), d2 = cr(sub(b, a), sub(d, a)), d3 = cr(sub(d, c), sub(a, c)), d4 = cr(sub(d, c), sub(b, c)); return d1 * d2 < 0 && d3 * d4 < 0; };\\n  let cross = false;\\n  for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) { if (i === 0 && j === n - 1) continue; if (segX(P[i], P[(i + 1) % n], P[j], P[(j + 1) % n])) cross = true; }\\n  const dup = new Set(P.map(p => p.join(','))).size < n;\\n  return { area: Math.abs(area) / 2, len2, ra, straight, cross, dup, ok: !straight && !cross && !dup && area !== 0 };\\n}\"}}), document.getElementById('g5-s602')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Toets vir 'n regte hoek met die hoek van 'n bladsy. Toets die lengtes van sye deur roosterblokkies te tel of met 'n liniaal.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "Is hierdie vorm 'n vierkant?<svg viewBox=\"0 0 132 132\" style=\"width:132px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"vorm\"><polygon points=\"66,14 118,66 66,118 14,66\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
     "options": [
      "Nee: dit staan op 'n hoek.",
      "Nee: dit is 'n reghoek.",
      "Nee: dit het geen regte hoeke nie.",
      "Ja: dit het 4 ewe lang sye en 4 regte hoeke."
     ],
     "answer": 3,
     "topic": "Vierkante en reghoeke"
    },
    {
     "type": "mc",
     "text": "Hoe is 'n vierkant en 'n reghoek dieselfde?",
     "options": [
      "Albei het 5 sye.",
      "Albei het 'n geboë sy.",
      "Albei het 4 regte hoeke.",
      "Albei het al hul sye ewe lank."
     ],
     "answer": 2,
     "topic": "Vierkante en reghoeke"
    },
    {
     "type": "mc",
     "text": "Hoe verskil 'n reghoek (wat nie 'n vierkant is nie) van 'n vierkant?",
     "options": [
      "Dit het 3 sye.",
      "Dit het meer hoeke.",
      "Nie al sy sye is ewe lank nie.",
      "Dit het geen regte hoeke nie."
     ],
     "answer": 2,
     "topic": "Vierkante en reghoeke"
    },
    {
     "type": "mc",
     "text": "Wat is die beste naam vir hierdie vorm?<svg viewBox=\"0 0 158 106\" style=\"width:158px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"vorm\"><polygon points=\"40,14 144,14 118,92 14,92\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
     "options": [
      "reghoek",
      "vierhoek",
      "vyfhoek",
      "vierkant"
     ],
     "answer": 1,
     "topic": "Vierkante en reghoeke"
    },
    {
     "type": "input",
     "text": "'n Reghoek is 8 cm lank en 5 cm breed. Wat is die totale lengte van al sy sye, in cm?",
     "answer": "26",
     "topic": "Vierkante en reghoeke"
    },
    {
     "type": "input",
     "text": "Een sy van 'n vierkant is 7 cm. Wat is die totale lengte van al sy sye, in cm?",
     "answer": "28",
     "topic": "Vierkante en reghoeke"
    },
    {
     "type": "input",
     "text": "Hoeveel regte hoeke het hierdie vierhoek?<svg viewBox=\"0 0 158 106\" style=\"width:158px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"vierhoek\"><polygon points=\"14,14 92,14 144,92 14,92\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
     "answer": "2",
     "topic": "Vierkante en reghoeke"
    },
    {
     "type": "mc",
     "text": "Lindiwe het 4 stokkies: 6 cm, 6 cm, 9 cm en 9 cm. Sy lê hulle neer om 'n vorm met 4 regte hoeke te maak. Watter vorm is dit?",
     "options": [
      "reghoek",
      "vierkant",
      "vyfhoek",
      "driehoek"
     ],
     "answer": 0,
     "topic": "Vierkante en reghoeke"
    }
   ]
  },
  {
   "id": 603,
   "chapter": 6,
   "name": "Hoeke",
   "fullName": "Regte hoeke, en hoeke kleiner of groter as 'n regte hoek",
   "lesson": {
    "heading": "Regte hoeke, en hoeke kleiner of groter as 'n regte hoek",
    "sub": "Hoofstuk 6 · Onderwerp 3",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/paper.webp\" srcset=\"/assets/stickers/paper@2x.webp 2x\" alt=\"\"><p>'n <strong>Hoek</strong> wys hoeveel iets tussen twee arms <strong>gedraai</strong> het. 'n <strong>Regte hoek</strong> is 'n kwartdraai. Die hoek van 'n bladsy is 'n regte hoek, so jy kan dit gebruik om ander hoeke te toets.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Drie soorte hoeke (Graad 5)</div><p>Ons meet nog nie hoeke met getalle nie. Ons vergelyk hulle met 'n regte hoek:<br><span style=\"display:inline-block;text-align:center;margin:4px 6px;vertical-align:top;width:116px\"><svg viewBox=\"0 0 140 140\" style=\"width:110px;display:inline-block;margin:4px 8px;vertical-align:middle\" role=\"img\" aria-label=\"kleiner\"><line x1=\"70\" y1=\"70\" x2=\"128.0\" y2=\"70.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"70\" x2=\"111.0\" y2=\"29.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M88.0 70.0 A18 18 0 0 0 82.7 57.3\" fill=\"none\" stroke=\"#9ed43c\" stroke-width=\"2.5\"/></svg><br><span style=\"font-size:15px\">kleiner as 'n regte hoek</span></span><span style=\"display:inline-block;text-align:center;margin:4px 6px;vertical-align:top;width:116px\"><svg viewBox=\"0 0 140 140\" style=\"width:110px;display:inline-block;margin:4px 8px;vertical-align:middle\" role=\"img\" aria-label=\"regte hoek\"><line x1=\"70\" y1=\"70\" x2=\"128.0\" y2=\"70.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"70\" x2=\"70.0\" y2=\"12.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><polyline points=\"88.0,70.0 88.0,52.0 70.0,52.0\" fill=\"none\" stroke=\"#9ed43c\" stroke-width=\"2.5\"/></svg><br><span style=\"font-size:15px\">'n regte hoek</span></span><span style=\"display:inline-block;text-align:center;margin:4px 6px;vertical-align:top;width:116px\"><svg viewBox=\"0 0 140 140\" style=\"width:110px;display:inline-block;margin:4px 8px;vertical-align:middle\" role=\"img\" aria-label=\"groter\"><line x1=\"70\" y1=\"70\" x2=\"128.0\" y2=\"70.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"70\" x2=\"29.0\" y2=\"29.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M88.0 70.0 A18 18 0 0 0 57.3 57.3\" fill=\"none\" stroke=\"#9ed43c\" stroke-width=\"2.5\"/></svg><br><span style=\"font-size:15px\">groter as 'n regte hoek</span></span></p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ 'n Papierhoek gebruik</div><div class=\"example-step\"><span class=\"step-num\">1</span><span>Vou enige stuk papier middeldeur, en dan weer middeldeur. Die gevoude hoek is 'n regte hoek.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span>Sit die hoek op die hoek wat jy toets, met een kant langs een arm. As die ander arm <strong>binne</strong> die papier is, is die hoek kleiner. As dit <strong>buite</strong> is, is die hoek groter.</span></div><div class=\"example-step\"><span class=\"step-num\">3</span><span>Die wysers van 'n horlosie om 3-uur maak 'n regte hoek. Om 1-uur is die hoek kleiner; om 5-uur is dit groter.</span></div></div><div class=\"g4-sim\" id=\"g5-s603\"><h4>🎮 Hoekdraaier</h4><p class=\"how\">Maak die hoek oop of toe. Gebruik die papierhoek om dit met 'n regte hoek te vergelyk.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:22px\"></div><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 300\" style=\"touch-action:none;max-width:340px\" role=\"img\" aria-label=\"'n hoek met twee arms\"></svg></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-t=\"15\" aria-label=\"baie oopmaak\" style=\"min-width:58px;font-size:20px\">↺↺</button><button class=\"g4-btn ghost\" data-t=\"5\" aria-label=\"'n bietjie oopmaak\" style=\"min-width:58px;font-size:20px\">↺</button><button class=\"g4-btn ghost\" data-t=\"-5\" aria-label=\"'n bietjie toemaak\" style=\"min-width:58px;font-size:20px\">↻</button><button class=\"g4-btn ghost\" data-t=\"-15\" aria-label=\"baie toemaak\" style=\"min-width:58px;font-size:20px\">↻↻</button></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"corner\" aria-pressed=\"false\">📄 Papierhoek</button><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd, pt } = window.G4;\n  const svg = q(root, 'svg'), task = q(root, 'task'), out = q(root, 'out'), corner = q(root, 'corner');\n  let base = 0, deg = 30, tk = 'right', show = false, drag = false;\n  const C = [200, 150], R = 120, rad = Math.PI / 180, f = v => v.toFixed(1);\n  function draw() {\n    const a1 = -base * rad, a2 = -(base + deg) * rad;\n    const e1 = [C[0] + R * Math.cos(a1), C[1] + R * Math.sin(a1)], e2 = [C[0] + R * Math.cos(a2), C[1] + R * Math.sin(a2)];\n    const ar = 34, s1 = [C[0] + ar * Math.cos(a1), C[1] + ar * Math.sin(a1)], s2 = [C[0] + ar * Math.cos(a2), C[1] + ar * Math.sin(a2)];\n    let s = '';\n    if (show) { // paper corner: a quarter turn from the fixed arm\n      const b = -(base + 90) * rad, k = 92, p1 = [C[0] + k * Math.cos(a1), C[1] + k * Math.sin(a1)], p3 = [C[0] + k * Math.cos(b), C[1] + k * Math.sin(b)];\n      s += '<polygon points=\"' + C.join(',') + ' ' + f(p1[0]) + ',' + f(p1[1]) + ' ' + f(p1[0] + p3[0] - C[0]) + ',' + f(p1[1] + p3[1] - C[1]) + ' ' + f(p3[0]) + ',' + f(p3[1]) + '\" fill=\"rgba(255,255,255,.12)\" stroke=\"#fff\" stroke-width=\"2\" stroke-dasharray=\"7 5\"/>';\n    }\n    s += deg === 90 ? '<polyline points=\"' + f(s1[0]) + ',' + f(s1[1]) + ' ' + f(s1[0] + s2[0] - C[0]) + ',' + f(s1[1] + s2[1] - C[1]) + ' ' + f(s2[0]) + ',' + f(s2[1]) + '\" fill=\"none\" stroke=\"#9ed43c\" stroke-width=\"4\"/>'\n      : '<path d=\"M' + f(s1[0]) + ' ' + f(s1[1]) + ' A' + ar + ' ' + ar + ' 0 0 0 ' + f(s2[0]) + ' ' + f(s2[1]) + '\" fill=\"none\" stroke=\"#9ed43c\" stroke-width=\"4\"/>';\n    s += '<line x1=\"' + C[0] + '\" y1=\"' + C[1] + '\" x2=\"' + f(e1[0]) + '\" y2=\"' + f(e1[1]) + '\" stroke=\"#e2e8f0\" stroke-width=\"7\" stroke-linecap=\"round\"/>';\n    s += '<line x1=\"' + C[0] + '\" y1=\"' + C[1] + '\" x2=\"' + f(e2[0]) + '\" y2=\"' + f(e2[1]) + '\" stroke=\"#fbbf24\" stroke-width=\"7\" stroke-linecap=\"round\"/><circle data-h=\"1\" cx=\"' + f(e2[0]) + '\" cy=\"' + f(e2[1]) + '\" r=\"16\" fill=\"rgba(251,191,36,.45)\" stroke=\"#fbbf24\" stroke-width=\"2\" style=\"cursor:grab;touch-action:none\"/><circle cx=\"' + C[0] + '\" cy=\"' + C[1] + '\" r=\"7\" fill=\"#fff\"/>';\n    svg.innerHTML = s;\n    corner.setAttribute('aria-pressed', show);\n  }\n  function fresh() {\n    tk = ['right', 'small', 'big'][rnd(0, 2)]; base = rnd(0, 23) * 15; deg = [30, 45, 60, 120, 135, 150].filter(d => (tk === 'small' ? d > 90 : tk === 'big' ? d < 90 : true))[rnd(0, 2)];\n    show = false; task.textContent = L.task[tk]; draw(); out.className = 'g4-out'; out.innerHTML = L.ask;\n  }\n  function setDeg(d) { deg = Math.max(5, Math.min(175, d)); draw(); }\n  svg.addEventListener('pointerdown', e => { if (e.target.closest('[data-h]')) { drag = true; svg.setPointerCapture(e.pointerId); e.preventDefault(); } });\n  svg.addEventListener('pointermove', e => {\n    if (!drag) return; const p = pt(svg, e);\n    let a = Math.atan2(-(p.y - C[1]), p.x - C[0]) / rad - base; a = ((a % 360) + 360) % 360;\n    if (a > 180) a = a > 270 ? 5 : 175;\n    setDeg(Math.round(a / 5) * 5);\n  });\n  svg.addEventListener('pointerup', () => { drag = false; });\n  root.addEventListener('click', e => {\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.t) return setDeg(deg + +b.dataset.t);\n    if (b.dataset.k === 'corner') { show = !show; return draw(); }\n    if (b.dataset.k === 'new') return fresh();\n    if (b.dataset.k !== 'check') return;\n    const k = deg === 90 ? 'right' : deg < 90 ? 'small' : 'big';\n    show = true; draw();\n    out.className = 'g4-out ' + (k === tk ? 'good' : 'bad');\n    out.innerHTML = (k === tk ? L.good : L.bad) + ' ' + L.is[k];\n  });\n  fresh();\n})(__rev({\"ask\":\"Draai die geel arm met die knoppies of sleep sy punt. Tik dan op Toets.\",\"task\":{\"right\":\"Maak 'n regte hoek.\",\"small\":\"Maak 'n hoek kleiner as 'n regte hoek.\",\"big\":\"Maak 'n hoek groter as 'n regte hoek.\"},\"good\":\"Reg!\",\"bad\":\"Nog nie.\",\"is\":{\"right\":\"Dit is 'n regte hoek: 'n kwartdraai. Die papierhoek pas presies.\",\"small\":\"Hierdie hoek is kleiner as 'n regte hoek: die geel arm is binne die papierhoek.\",\"big\":\"Hierdie hoek is groter as 'n regte hoek: die geel arm is buite die papierhoek.\"}}), document.getElementById('g5-s603')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>Die lengte van die arms verander nie die hoek nie. Net die draai tussen hulle tel.</span></div>"
   },
   "questions": [
    {
     "type": "mc",
     "text": "'n Regte hoek is dieselfde as …",
     "options": [
      "'n halwe draai",
      "'n volle draai",
      "'n driekwartdraai",
      "'n kwartdraai"
     ],
     "answer": 3,
     "topic": "Hoeke"
    },
    {
     "type": "mc",
     "text": "Vergelyk hierdie hoek met 'n regte hoek.<svg viewBox=\"0 0 140 140\" style=\"width:110px;display:inline-block;margin:4px 8px;vertical-align:middle\" role=\"img\" aria-label=\"hoek\"><line x1=\"70\" y1=\"70\" x2=\"124.5\" y2=\"89.8\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"70\" x2=\"122.6\" y2=\"45.5\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M86.9 76.2 A18 18 0 0 0 86.3 62.4\" fill=\"none\" stroke=\"#9ed43c\" stroke-width=\"2.5\"/></svg>",
     "options": [
      "'n regte hoek",
      "groter as 'n regte hoek",
      "'n reguit lyn",
      "kleiner as 'n regte hoek"
     ],
     "answer": 3,
     "topic": "Hoeke"
    },
    {
     "type": "mc",
     "text": "Vergelyk hierdie hoek met 'n regte hoek.<svg viewBox=\"0 0 140 140\" style=\"width:110px;display:inline-block;margin:4px 8px;vertical-align:middle\" role=\"img\" aria-label=\"hoek\"><line x1=\"70\" y1=\"70\" x2=\"15.5\" y2=\"50.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"70\" x2=\"94.5\" y2=\"122.6\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M53.1 63.8 A18 18 0 0 0 77.6 86.3\" fill=\"none\" stroke=\"#9ed43c\" stroke-width=\"2.5\"/></svg>",
     "options": [
      "kleiner as 'n regte hoek",
      "'n regte hoek",
      "groter as 'n regte hoek",
      "'n reguit lyn"
     ],
     "answer": 2,
     "topic": "Hoeke"
    },
    {
     "type": "mc",
     "text": "Vergelyk hierdie hoek met 'n regte hoek.<svg viewBox=\"0 0 140 140\" style=\"width:110px;display:inline-block;margin:4px 8px;vertical-align:middle\" role=\"img\" aria-label=\"hoek\"><line x1=\"70\" y1=\"70\" x2=\"99.0\" y2=\"120.2\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"70\" x2=\"120.2\" y2=\"41.0\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\"/><polyline points=\"79.0,85.6 94.6,76.6 85.6,61.0\" fill=\"none\" stroke=\"#9ed43c\" stroke-width=\"2.5\"/></svg>",
     "options": [
      "kleiner as 'n regte hoek",
      "'n regte hoek",
      "groter as 'n regte hoek",
      "'n reguit lyn"
     ],
     "answer": 1,
     "topic": "Hoeke"
    },
    {
     "type": "input",
     "text": "Hoeveel regte hoeke maak 'n halwe draai?",
     "answer": "2",
     "topic": "Hoeke"
    },
    {
     "type": "mc",
     "text": "Watter een van hierdie het 'n hoek kleiner as 'n regte hoek?",
     "options": [
      "die punt van 'n sny pizza",
      "die hoek van 'n bladsy",
      "die hoek van 'n deur",
      "die hoek van 'n boek"
     ],
     "answer": 0,
     "topic": "Hoeke"
    },
    {
     "type": "mc",
     "text": "Watter hoek maak die wysers van 'n horlosie om 3-uur?",
     "options": [
      "'n regte hoek",
      "groter as 'n regte hoek",
      "'n reguit lyn",
      "kleiner as 'n regte hoek"
     ],
     "answer": 0,
     "topic": "Hoeke"
    },
    {
     "type": "input",
     "text": "Die minuutwyser begin by 12. Deur hoeveel regte hoeke draai dit tot kwart voor (45 minute later)?",
     "answer": "3",
     "topic": "Hoeke"
    }
   ]
  },
  {
   "id": 604,
   "chapter": 6,
   "name": "Vorms op roosterpapier",
   "fullName": "2D-vorms op roosterpapier teken",
   "lesson": {
    "heading": "2D-vorms op roosterpapier teken",
    "sub": "Hoofstuk 6 · Onderwerp 4",
    "body": "<div class=\"g4-hero\"><img class=\"g4-stk \" src=\"/assets/stickers/wooden-chair.webp\" srcset=\"/assets/stickers/wooden-chair@2x.webp 2x\" alt=\"\"><p>Roosterpapier en kolletjiespapier help jou om vorms netjies te teken. Sit elke hoek op 'n kolletjie en gebruik 'n liniaal vir die sye. Sye langs die roosterlyne ontmoet by <strong>regte hoeke</strong>.</p></div><div class=\"def-box\"><div class=\"def-box-title\">📖 Beplan 'n vorm</div><p>Besluit hoeveel <strong>sye</strong> die vorm nodig het, en hoeveel <strong>regte hoeke</strong>. Teken een sy op 'n slag van kolletjie tot kolletjie, en eindig waar jy begin het.</p></div><div class=\"example-box\"><div class=\"example-box-title\">✏️ Twee vorms op roosterpapier</div><div class=\"example-step\"><span class=\"step-num\">1</span><span><svg viewBox=\"0 0 116 138\" style=\"width:100px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"vyfhoek\"><polygon points=\"14,58 58,14 102,58 102,124 14,124\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polyline points=\"49.5,22.5 58.0,31.0 66.5,22.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"102.0,112.0 90.0,112.0 90.0,124.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"26.0,124.0 26.0,112.0 14.0,112.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/></svg>'n Huisvorm is 'n <strong>vyfhoek</strong>. Die 2 onderste hoeke en die boonste hoek is regte hoeke; die 2 dakhoeke is groter. Dit het dus <strong>3</strong> regte hoeke.</span></div><div class=\"example-step\"><span class=\"step-num\">2</span><span><svg viewBox=\"0 0 116 116\" style=\"width:100px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"seshoek\"><polygon points=\"14,14 58,14 58,58 102,58 102,102 14,102\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polyline points=\"14.0,26.0 26.0,26.0 26.0,14.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"46.0,14.0 46.0,26.0 58.0,26.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"90.0,58.0 90.0,70.0 102.0,70.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"102.0,90.0 90.0,90.0 90.0,102.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><polyline points=\"26.0,102.0 26.0,90.0 14.0,90.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/></svg>'n L-vorm is 'n <strong>seshoek</strong> met 5 regte hoeke. Die binnehoek is groter as 'n regte hoek.</span></div></div><div class=\"g4-sim\" id=\"g5-s604\"><h4>🎮 Spykerbord</h4><p class=\"how\">Teken die vorm in die opdrag met reguit sye van kolletjie tot kolletjie.</p><div class=\"g4-big\" data-k=\"task\" style=\"font-size:22px\"></div><div class=\"g4-stage\"><svg data-k=\"svg\" viewBox=\"0 0 400 310\" role=\"img\" aria-label=\"kolletjiesroosterpapier\"></svg></div><div class=\"g4-row\"><button class=\"g4-btn ghost\" data-k=\"undo\">↶ Ongedaan</button><button class=\"g4-btn ghost\" data-k=\"clear\">Vee uit</button></div><div class=\"g4-row\"><button class=\"g4-btn\" data-k=\"check\">Toets</button><button class=\"g4-btn ghost\" data-k=\"new\">Nog een</button></div><div class=\"g4-out\" data-k=\"out\" aria-live=\"polite\"></div></div><script>window.G4 = Object.assign(window.G4 || {}, {\n  fmt: n => String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u00a0'),\n  stk: (name, cls) => '<img class=\"g4-stk ' + (cls || '') + '\" src=\"/assets/stickers/' + name + '.webp\" srcset=\"/assets/stickers/' + name + '@2x.webp 2x\" alt=\"\">',\n  rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),\n  num: s => { const v = parseInt(String(s).replace(/[\\s\\u00a0]/g, ''), 10); return isNaN(v) ? null : v; },\n  q: (root, k) => root.querySelector('[data-k=\"' + k + '\"]'),\n  pt: (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); },\n  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }\n});\n{ const __rev = o => { for (const k in o) if (o[k] && o[k].__fn) o[k] = (0, eval)('(' + o[k].__fn + ')'); return o; };\n(function (L, root) {\n  const { q, rnd } = window.G4;\n  const svg = q(root, 'svg'), task = q(root, 'task'), out = q(root, 'out');\n  const S = 45, X0 = 20, Y0 = 20, COLS = 9, ROWS = 7;\n  const geo = L.geo; // passed in from exports.geo by gen_ch6.js\n  const TASKS = [{ k: 't1', n: 3, ra: 1 }, { k: 'sq', n: 4, sq: 1 }, { k: 'rect', n: 4, rect: 1 }, { k: 'q0', n: 4, ra: 0 }, { k: 'p2', n: 5, ra: 2 }, { k: 'p0', n: 5, ra: 0 }, { k: 'h', n: 6 }, { k: 'h5', n: 6, ra: 5 }, { k: 'hept', n: 7 }];\n  let P = [], closed = false, T = TASKS[0];\n  function draw() {\n    let s = '';\n    if (P.length) {\n      const Q = P.map(p => [X0 + p[0] * S, Y0 + p[1] * S]);\n      s += closed ? '<polygon points=\"' + Q.map(p => p.join(',')).join(' ') + '\" fill=\"rgba(158,212,60,.2)\" stroke=\"#e2e8f0\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/>'\n        : '<polyline points=\"' + Q.map(p => p.join(',')).join(' ') + '\" fill=\"none\" stroke=\"#e2e8f0\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/>';\n      if (closed) {\n        const g = geo(P), n = P.length;\n        if (g.ok) g.ra.forEach(i => {\n          const c = Q[i], a = Q[(i + n - 1) % n], b = Q[(i + 1) % n], k = 18, la = Math.hypot(a[0] - c[0], a[1] - c[1]), lb = Math.hypot(b[0] - c[0], b[1] - c[1]);\n          const p1 = [c[0] + (a[0] - c[0]) / la * k, c[1] + (a[1] - c[1]) / la * k], p3 = [c[0] + (b[0] - c[0]) / lb * k, c[1] + (b[1] - c[1]) / lb * k];\n          s += '<polyline points=\"' + [p1, [p1[0] + p3[0] - c[0], p1[1] + p3[1] - c[1]], p3].map(p => p.map(v => v.toFixed(1)).join(',')).join(' ') + '\" fill=\"none\" stroke=\"#9ed43c\" stroke-width=\"3\"/>';\n        });\n      }\n    }\n    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {\n      const i = P.findIndex(p => p[0] === x && p[1] === y);\n      s += '<circle data-x=\"' + x + '\" data-y=\"' + y + '\" cx=\"' + (X0 + x * S) + '\" cy=\"' + (Y0 + y * S) + '\" r=\"' + (i >= 0 ? 9 : 5) + '\" fill=\"' + (i === 0 && !closed && P.length > 2 ? '#fbbf24' : i >= 0 ? '#9ed43c' : 'rgba(226,232,240,.5)') + '\"/><circle data-x=\"' + x + '\" data-y=\"' + y + '\" cx=\"' + (X0 + x * S) + '\" cy=\"' + (Y0 + y * S) + '\" r=\"20\" fill=\"transparent\" style=\"cursor:pointer\"/>';\n    }\n    svg.innerHTML = s;\n  }\n  function fresh() { T = TASKS[rnd(0, TASKS.length - 1)]; P = []; closed = false; task.textContent = L.task[T.k]; draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }\n  function check() {\n    if (!closed) { out.className = 'g4-out bad'; out.innerHTML = L.notClosed; return; }\n    const g = geo(P), n = P.length;\n    if (!g.ok) { out.className = 'g4-out bad'; out.innerHTML = g.straight ? L.straight : L.crossing; return; }\n    const probs = [];\n    if (n !== T.n) probs.push(L.sides(n, T.n));\n    if (T.ra !== undefined && g.ra.length !== T.ra) probs.push(L.rights(g.ra.length, T.ra));\n    if ((T.sq || T.rect) && g.ra.length !== 4) probs.push(L.rights(g.ra.length, 4));\n    const eq = g.len2.every(l => l === g.len2[0]);\n    if (T.sq && g.ra.length === 4 && !eq) probs.push(L.notEqual);\n    if (T.rect && g.ra.length === 4 && eq) probs.push(L.isSquare);\n    out.className = 'g4-out ' + (probs.length ? 'bad' : 'good');\n    out.innerHTML = probs.length ? probs.join(' ') : L.good(g.ra.length);\n  }\n  root.addEventListener('click', e => {\n    const d = e.target.closest('[data-x]');\n    if (d && !closed) {\n      const p = [+d.dataset.x, +d.dataset.y];\n      if (P.length > 2 && p[0] === P[0][0] && p[1] === P[0][1]) closed = true;\n      else if (!P.some(o => o[0] === p[0] && o[1] === p[1])) P.push(p);\n      draw(); if (closed) check(); return;\n    }\n    const b = e.target.closest('button'); if (!b) return;\n    if (b.dataset.k === 'undo') { if (closed) closed = false; else P.pop(); draw(); }\n    else if (b.dataset.k === 'clear') { P = []; closed = false; draw(); out.className = 'g4-out'; out.innerHTML = L.ask; }\n    else if (b.dataset.k === 'check') check();\n    else if (b.dataset.k === 'new') fresh();\n  });\n  fresh();\n})(__rev({\"ask\":\"Tik op kolletjies om die sye te teken. Tik weer op die eerste kolletjie om die vorm toe te maak.\",\"task\":{\"t1\":\"Teken 'n driehoek met 'n regte hoek.\",\"sq\":\"Teken 'n vierkant.\",\"rect\":\"Teken 'n reghoek wat nie 'n vierkant is nie.\",\"q0\":\"Teken 'n vierhoek met geen regte hoeke nie.\",\"p2\":\"Teken 'n vyfhoek met presies 2 regte hoeke.\",\"p0\":\"Teken 'n vyfhoek met geen regte hoeke nie.\",\"h\":\"Teken 'n seshoek.\",\"h5\":\"Teken 'n seshoek met 5 regte hoeke.\",\"hept\":\"Teken 'n sewehoek.\"},\"notClosed\":\"Maak eers die vorm toe: tik op die geel beginkolletjie.\",\"straight\":\"Een van jou hoeke is nie 'n werklike hoek nie: die twee sye gaan in 'n reguit lyn aan. Maak ongedaan en probeer 'n ander kolletjie.\",\"crossing\":\"Twee van jou sye kruis mekaar. Maak ongedaan en probeer weer.\",\"sides\":{\"__fn\":\"(n, w) => 'Jou vorm het ' + n + ' sye; jy het ' + w + ' nodig.'\"},\"rights\":{\"__fn\":\"(n, w) => 'Dit het ' + n + ' regte hoek' + (n === 1 ? '' : 'e') + '; jy het ' + w + ' nodig.'\"},\"notEqual\":\"Die sye is nie almal ewe lank nie.\",\"isSquare\":\"Al vier sye is ewe lank, so dit is 'n vierkant.\",\"good\":{\"__fn\":\"n => 'Reg! Mooi geteken. ' + (n ? 'Groen merke wys sy ' + n + ' regte hoek' + (n === 1 ? '' : 'e') + '.' : 'Dit het geen regte hoeke nie.')\"},\"geo\":{\"__fn\":\"function (P) {\\n  const n = P.length, sub = (a, b) => [a[0] - b[0], a[1] - b[1]], cr = (a, b) => a[0] * b[1] - a[1] * b[0], dt = (a, b) => a[0] * b[0] + a[1] * b[1];\\n  let area = 0; for (let i = 0; i < n; i++) area += cr(P[i], P[(i + 1) % n]);\\n  const len2 = P.map((p, i) => { const d = sub(P[(i + 1) % n], p); return dt(d, d); });\\n  const corner = P.map((p, i) => { const a = sub(p, P[(i + n - 1) % n]), b = sub(P[(i + 1) % n], p); return { c: cr(a, b), d: dt(a, b) }; });\\n  const straight = corner.some(k => k.c === 0);\\n  const ra = corner.map((k, i) => k.d === 0 && k.c !== 0 && Math.sign(k.c) === Math.sign(area) ? i : -1).filter(i => i >= 0);\\n  const segX = (a, b, c, d) => { const d1 = cr(sub(b, a), sub(c, a)), d2 = cr(sub(b, a), sub(d, a)), d3 = cr(sub(d, c), sub(a, c)), d4 = cr(sub(d, c), sub(b, c)); return d1 * d2 < 0 && d3 * d4 < 0; };\\n  let cross = false;\\n  for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) { if (i === 0 && j === n - 1) continue; if (segX(P[i], P[(i + 1) % n], P[j], P[(j + 1) % n])) cross = true; }\\n  const dup = new Set(P.map(p => p.join(','))).size < n;\\n  return { area: Math.abs(area) / 2, len2, ra, straight, cross, dup, ok: !straight && !cross && !dup && area !== 0 };\\n}\"}}), document.getElementById('g5-s604')); }</script><div class=\"tip-box\"><span class=\"tip-icon\">💡</span><span>'n Skuins sy (byvoorbeeld 1 oor en 2 op) kan steeds 'n regte hoek met 'n ander skuins sy maak. Toets met 'n bladsyhoek.</span></div>"
   },
   "questions": [
    {
     "type": "input",
     "text": "Hoeveel regte hoeke het hierdie vyfhoek?<svg viewBox=\"0 0 132 132\" style=\"width:132px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"vyfhoek\"><polygon points=\"14,40 66,14 118,40 118,118 14,118\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
     "answer": "2",
     "topic": "Vorms op roosterpapier"
    },
    {
     "type": "input",
     "text": "Hoeveel regte hoeke het hierdie seshoek?<svg viewBox=\"0 0 158 158\" style=\"width:158px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"seshoek\"><polygon points=\"14,14 92,14 92,66 144,118 144,144 14,144\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
     "answer": "4",
     "topic": "Vorms op roosterpapier"
    },
    {
     "type": "input",
     "text": "Op roosterpapier teken Sipho 'n reghoek 5 blokkies lank en 3 blokkies breed. Hoeveel klein blokkies is binne-in dit?",
     "answer": "15",
     "topic": "Vorms op roosterpapier"
    },
    {
     "type": "mc",
     "text": "Watter vorm kan NIE met al sy hoeke op roosterkolletjies en reguit sye geteken word nie?",
     "options": [
      "vierkant",
      "reghoek",
      "seshoek",
      "sirkel"
     ],
     "answer": 3,
     "topic": "Vorms op roosterpapier"
    },
    {
     "type": "mc",
     "text": "Watter sin beskryf hierdie driehoek?<svg viewBox=\"0 0 132 106\" style=\"width:132px;max-width:100%;display:inline-block;margin:6px 10px 6px 0;vertical-align:middle;overflow:visible\" role=\"img\" aria-label=\"driehoek\"><polygon points=\"14,14 14,92 118,92\" fill=\"rgba(158,212,60,.18)\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
     "options": [
      "Dit het geen regte hoeke nie.",
      "Dit het twee regte hoeke.",
      "Dit het een regte hoek.",
      "Dit het drie regte hoeke."
     ],
     "answer": 2,
     "topic": "Vorms op roosterpapier"
    },
    {
     "type": "mc",
     "text": "'n Vorm op roosterpapier het 6 reguit sye en 5 regte hoeke. Wat is dit?",
     "options": [
      "vyfhoek",
      "seshoek",
      "sewehoek",
      "vierhoek"
     ],
     "answer": 1,
     "topic": "Vorms op roosterpapier"
    },
    {
     "type": "input",
     "text": "Hoeveel kolletjies gebruik Ayanda vir die hoeke as sy 'n sewehoek teken?",
     "answer": "7",
     "topic": "Vorms op roosterpapier"
    },
    {
     "type": "input",
     "text": "Zola teken 'n vierkant met sye van 4 roosterblokkies. Sy maak twee oorstaande sye 2 blokkies langer om 'n reghoek te kry. Wat is die totale lengte van al die reghoek se sye, in roosterblokkies?",
     "answer": "20",
     "topic": "Vorms op roosterpapier"
    }
   ]
  }
 ],
 "workbook": {
  "chapter": 6,
  "chapterName": "2D-vorms en Hoeke",
  "topics": [
   {
    "name": "2D-vorms benoem",
    "questions": [
     {
      "num": "1",
      "text": "Hoeveel sye het elke vorm?",
      "parts": [
       {
        "label": "a)",
        "text": "'n vyfhoek",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "'n sewehoek",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "'n vierhoek",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "'n seshoek",
        "marks": 1
       }
      ]
     },
     {
      "num": "2",
      "text": "Kyk na hierdie vorms: sirkel, vierkant, halfsirkel, seshoek, ovaal, driehoek, sewehoek.",
      "parts": [
       {
        "label": "a)",
        "text": "Hoeveel van hulle het net reguit sye?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "Hoeveel van hulle het minstens een geboë sy?",
        "marks": 1
       }
      ]
     },
     {
      "num": "3",
      "text": "Teken 'n sewehoek waarvan die sye nie almal ewe lank is nie. Merk sy hoekpunte met kolletjies.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     },
     {
      "num": "4",
      "text": "'n Patroon het 4 seshoeke en 3 sewehoeke. Hoeveel sye is dit altesaam?",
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
    "name": "Vierkante en reghoeke",
    "questions": [
     {
      "num": "5",
      "text": "Vul die ontbrekende getalle in.",
      "parts": [
       {
        "label": "a)",
        "text": "'n Vierkant het ? regte hoeke.",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "'n Reghoek het ? regte hoeke.",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "'n Vierkant het ? sye wat ewe lank is.",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "'n Reghoek wat nie 'n vierkant is nie, het ? pare ewe lang sye.",
        "marks": 1
       }
      ]
     },
     {
      "num": "6",
      "text": "'n Reghoek het sye van 12 cm en 7 cm.",
      "parts": [
       {
        "label": "a)",
        "text": "Wat is die totale lengte van al sy sye?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Hoeveel langer is 'n lang sy as 'n kort sy?",
        "marks": 1
       }
      ]
     },
     {
      "num": "7",
      "text": "Teken op roosterpapier 'n vierhoek met presies een regte hoek. Merk die regte hoek.",
      "parts": [
       {
        "label": "",
        "text": "",
        "marks": 2
       }
      ]
     },
     {
      "num": "8",
      "text": "Verduidelik waarom 'n vierkant ook 'n reghoek is.",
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
    "name": "Hoeke",
    "questions": [
     {
      "num": "9",
      "text": "Skryf = vir 'n regte hoek, < vir 'n hoek kleiner as 'n regte hoek en > vir 'n hoek groter as 'n regte hoek.",
      "parts": [
       {
        "label": "a)",
        "text": "die hoek van 'n bladsy",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "die punt van 'n sny pizza",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "die wysers van 'n horlosie om 2-uur",
        "marks": 1
       },
       {
        "label": "d)",
        "text": "die wysers van 'n horlosie om 5-uur",
        "marks": 1
       },
       {
        "label": "e)",
        "text": "die wysers van 'n horlosie om 9-uur",
        "marks": 1
       }
      ]
     },
     {
      "num": "10",
      "text": "Hoeveel regte hoeke is daar in:",
      "parts": [
       {
        "label": "a)",
        "text": "'n halwe draai?",
        "marks": 1
       },
       {
        "label": "b)",
        "text": "'n volle draai?",
        "marks": 1
       },
       {
        "label": "c)",
        "text": "'n driekwartdraai?",
        "marks": 1
       }
      ]
     },
     {
      "num": "11",
      "text": "Vou 'n stuk papier om 'n regtehoektoetser te maak. Soek een hoek in die klaskamer wat kleiner as 'n regte hoek is en een wat groter is. Teken en benoem hulle.",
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
    "name": "Vorms op roosterpapier",
    "questions": [
     {
      "num": "12",
      "text": "Gebruik roosterpapier.",
      "parts": [
       {
        "label": "a)",
        "text": "Teken 'n reghoek 6 blokkies lank en 2 blokkies breed. Hoeveel klein blokkies is binne-in dit?",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "Teken 'n vierkant met sye van 3 blokkies. Hoeveel klein blokkies is binne-in dit?",
        "marks": 2
       }
      ]
     },
     {
      "num": "13",
      "text": "Teken hierdie vorms op roosterpapier. Merk elke regte hoek met 'n klein vierkantjie.",
      "parts": [
       {
        "label": "a)",
        "text": "'n driehoek met een regte hoek",
        "marks": 2
       },
       {
        "label": "b)",
        "text": "'n seshoek met 5 regte hoeke",
        "marks": 2
       },
       {
        "label": "c)",
        "text": "'n vyfhoek met geen regte hoeke nie",
        "marks": 2
       },
       {
        "label": "d)",
        "text": "'n sewehoek",
        "marks": 2
       }
      ]
     }
    ]
   }
  ]
 },
 "answerKey": {
  "chapter": 6,
  "chapterName": "Hoofstuk 6 — 2D-vorms en Hoeke",
  "topics": [
   {
    "name": "2D-vorms benoem",
    "answers": [
     {
      "num": "Q1a",
      "ans": "5",
      "note": ""
     },
     {
      "num": "Q1b",
      "ans": "7",
      "note": ""
     },
     {
      "num": "Q1c",
      "ans": "4",
      "note": ""
     },
     {
      "num": "Q1d",
      "ans": "6",
      "note": ""
     },
     {
      "num": "Q2a",
      "ans": "4",
      "note": "vierkant, seshoek, driehoek, sewehoek"
     },
     {
      "num": "Q2b",
      "ans": "3",
      "note": "sirkel, halfsirkel, ovaal"
     },
     {
      "num": "Q3",
      "ans": "—",
      "note": "enige geslote vorm met 7 reguit sye en 7 hoekpunte"
     },
     {
      "num": "Q4",
      "ans": "45",
      "note": "4 × 6 + 3 × 7 = 24 + 21"
     }
    ]
   },
   {
    "name": "Vierkante en reghoeke",
    "answers": [
     {
      "num": "Q5a",
      "ans": "4",
      "note": ""
     },
     {
      "num": "Q5b",
      "ans": "4",
      "note": ""
     },
     {
      "num": "Q5c",
      "ans": "4",
      "note": ""
     },
     {
      "num": "Q5d",
      "ans": "2",
      "note": ""
     },
     {
      "num": "Q6a",
      "ans": "38 cm",
      "note": "12 + 7 + 12 + 7"
     },
     {
      "num": "Q6b",
      "ans": "5 cm",
      "note": "12 − 7"
     },
     {
      "num": "Q7",
      "ans": "—",
      "note": "enige vorm met 4 sye met een regte hoek en geen ander regte hoeke nie"
     },
     {
      "num": "Q8",
      "ans": "—",
      "note": "dit het 4 regte hoeke en sy oorstaande sye is ewe lank, soos elke reghoek; sy sye is net almal ewe lank"
     }
    ]
   },
   {
    "name": "Hoeke",
    "answers": [
     {
      "num": "Q9a",
      "ans": "=",
      "note": ""
     },
     {
      "num": "Q9b",
      "ans": "<",
      "note": ""
     },
     {
      "num": "Q9c",
      "ans": "<",
      "note": "minder as 'n kwart van die pad om"
     },
     {
      "num": "Q9d",
      "ans": ">",
      "note": "meer as 'n kwartdraai (maar minder as 'n helfte)"
     },
     {
      "num": "Q9e",
      "ans": "=",
      "note": "9 tot 12 is 'n kwartdraai"
     },
     {
      "num": "Q10a",
      "ans": "2",
      "note": ""
     },
     {
      "num": "Q10b",
      "ans": "4",
      "note": ""
     },
     {
      "num": "Q10c",
      "ans": "3",
      "note": ""
     },
     {
      "num": "Q11",
      "ans": "—",
      "note": "bv. kleiner: punt van 'n oop skêr; groter: 'n boek wat wyd oop lê, 'n deur wat wyd oop is"
     }
    ]
   },
   {
    "name": "Vorms op roosterpapier",
    "answers": [
     {
      "num": "Q12a",
      "ans": "12",
      "note": "2 × 6"
     },
     {
      "num": "Q12b",
      "ans": "9",
      "note": "3 × 3"
     },
     {
      "num": "Q13a",
      "ans": "—",
      "note": "twee sye langs roosterlyne ontmoet by die regte hoek"
     },
     {
      "num": "Q13b",
      "ans": "—",
      "note": "'n L-vorm"
     },
     {
      "num": "Q13c",
      "ans": "—",
      "note": "bv. 'n vyfhoek met skuins sye; geen hoek pas presies in 'n bladsyhoek nie"
     },
     {
      "num": "Q13d",
      "ans": "—",
      "note": "7 reguit sye, 7 hoeke op kolletjies"
     }
    ]
   }
  ]
 }
});
