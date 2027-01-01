/* The Magic Lab — the homepage. It takes the look of the grade chosen in assets/my-grade.js:
   Grades 4–6 their sticker albums, Grades 7–9 their building, Grades 10–12 their subject posters.
   The tools themselves are listed once, in index.html (#tools); everything here is drawn from that list. */
(function () {
'use strict';
const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)], root = document.documentElement, O = window.MLObjects;
const get = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } }, put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const esc = t => String(t).replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;');
const W = {
  en: { tools: 'All tools', about: 'About', pricing: 'Pricing', other: 'Afrikaans', upgrade: 'Upgrade to Pro', signin: 'Sign in', skip: 'Skip to the tools', grade: 'Grade', any: 'All grades', choose: 'Choose a grade',
    pitch: 'All your STEM tools,<br>right here.', sub: 'Maths, science, coding and robotics for Grades 4 to 12, in line with CAPS and IEB.',
    inst: { link: 'Save to home screen', h: 'Keep The Magic Lab on your home screen', p: 'It opens like an app. There is nothing to download.', go: 'Save it', no: 'Not now', ok: 'Got it',
      ios: s => [`Tap Share ${s}. If you don’t see it, tap ••• first.`, 'Scroll down and tap <b>Add to Home Screen</b>.', 'Tap <b>Add</b>.'], iosN: 'You may need to sign in again the first time you open it.',
      other: ['Open your browser’s menu (⋮ or ≡).', 'Tap <b>Add to Home screen</b> or <b>Install app</b>.', 'Tap <b>Add</b> or <b>Install</b>.'], inapp: 'Open themagiclab.co.za in Chrome or Safari first, then choose this again.' },
    w1: 'Grades 4 to 6', w2: 'Grades 7 to 9', w3: 'Grades 10 to 12', w1t: 'Every lesson wins a sticker for your album.', w2t: 'Every science, technology and coding lesson lights up a room.', w3t: 'Every topic is a poster that moves with you.',
    forT: 'For teachers', th: 'For teachers', tp: 'Set work your learners can do on a phone or in the computer room, and see who did it.', tb: 'Create a teacher account', tq: 'Prices for schools', tn: 'Free for 30 days. We check every teacher account by hand before it opens, to keep learners safe.',
    t1: 'Make a class', t1t: 'Give it a name and a grade.', t2: 'Send the link', t2t: 'Learners tap it in WhatsApp, make an account and are in your class.', t3: 'Set work and see results', t3t: 'Lessons, homework and tests that mark themselves, with a mark book for the class.',
    k2: 'The toy room', k2t: '<b>Grades 1 to 3:</b> maths with wooden toys you can move. Free, no sign-in.', k1: 'Picture Robot', k1t: '<b>Grades 1 to 3:</b> code with pictures, no reading needed. Free, no sign-in.', k1b: 'Play',
    fh: 'Try a full lesson', fp: 'The simulation and the questions are all there. Free, no sign-in.', f1g: 'Grade 4 science', f1: 'Sound', f2g: 'Grade 8 science', f2: 'Atoms', f3g: 'Grade 10 physics', f3: 'Motion in a straight line',
    notebook: 'Notebook', cards: 'Flashcards', tests: 'Tests', timer: 'Timer', teacher: 'Teacher dashboard', change: 'Change subjects', yours: 'Your subjects', two: 'Choose two to four.', save: 'Save', close: 'Close', open: 'Open', preview: 'Preview',
    theme: { dark: 'Dark', light: 'Light', prism: 'Prism' }, colours: t => 'Colours: ' + t, terms: 'Terms', privacy: 'Privacy', contact: 'Contact', hw: n => `Homework (${n})`, lv: (l, x) => `Level ${l}, ${x} XP`, days: n => n + ' days in a row',
    low: (n, g) => `All ${n} Grade ${g} tools`, all: g => g ? `Every Grade ${g} tool` : 'Every tool', only: g => `Grade ${g} only`, count: (n, a) => n === a ? a + ' tools' : `${n} of ${a} tools`,
    fam: { '': 'All', sciences: 'Science and maths', computing: 'Computing', design: 'Design', engineering: 'Robotics and technology', practice: 'Practice', planning: 'Planning' }, curr: 'Curriculum', either: 'CAPS or IEB', free: 'Free tools', teach: 'Teacher resources', none: 'No tool matches these choices.', reset: 'Show every tool',
    album: (g, own) => own ? `My Grade ${g} albums` : `The Grade ${g} albums`, won: (n, a) => `${n} of ${a} stickers so far.`, full: 'Every album is full!', win: (s, m, c) => `${s} science lessons${c ? ', ' : ' and '}${m} maths chapters${c ? ` and ${c} coding lessons` : ''}, with a sticker to win in each one.`, coding: 'Coding & Robotics', play: 'Play, practise and plan', sci: 'Science', maths: 'Maths', openAll: n => `Open all ${n}`, build: 'Build and play', plan: 'Practise and plan', next: 'Next sticker', first: 'Start here',
    bld: (g, own) => own ? `My Grade ${g} building` : `The Grade ${g} building`, lit: (n, a) => n ? `${n} of ${a} rooms lit.` : 'Answer the questions in a lesson to light its room.', lits: (n, t, c, i, m) => `${m} maths, ${n} science${t ? `, ${t} technology` : ''}${i ? `, ${c} coding and ${i} AI` : ` and ${c} coding`} lessons, each with its own room.`, tech: 'Technology', code: 'Coding', rooms: n => `Open all ${n} rooms`, nextR: 'Next room', on: 'Carry on', cls: 'Classrooms', clsT: 'Lessons', clsW: 'Lessons and code', wrk: 'Workshop', wrkT: 'Code and build', std: 'Study room',
    state: { no: 'not earned yet', yes: 'earned', shiny: 'shiny', '': 'dark', half: 'started', lit: 'lit' }, subjects: g => `Grade ${g} subjects`,
    demo: ['See full albums', 'Back to the empty albums'], demoOn: 'An example of full albums.', demoR: ['See every room lit', 'Turn the lights off'], demoOnR: 'An example with every room lit.' },
  af: { tools: 'Alle hulpmiddels', about: 'Oor ons', pricing: 'Pryse', other: 'English', upgrade: 'Gradeer op na Pro', signin: 'Meld aan', skip: 'Gaan na die hulpmiddels', grade: 'Graad', any: 'Alle grade', choose: 'Kies ’n graad',
    pitch: 'Al jou STEM-hulpmiddels,<br>net hier.', sub: 'Wiskunde, wetenskap, kodering en robotika vir Graad 4 tot 12, volgens KABV en IEB.',
    inst: { link: 'Stoor op tuisskerm', h: 'Hou The Magic Lab op jou tuisskerm', p: 'Dit maak oop soos ’n toep. Daar is niks om af te laai nie.', go: 'Stoor dit', no: 'Nie nou nie', ok: 'Reg so',
      ios: s => [`Tik op Share ${s}. As jy dit nie sien nie, tik eers op •••.`, 'Rol af en tik op <b>Add to Home Screen</b>.', 'Tik op <b>Add</b>.'], iosN: 'Jy moet dalk weer aanmeld wanneer jy dit die eerste keer oopmaak.',
      other: ['Maak jou blaaier se kieslys oop (⋮ of ≡).', 'Tik op <b>Add to Home screen</b> of <b>Install app</b>.', 'Tik op <b>Add</b> of <b>Install</b>.'], inapp: 'Maak themagiclab.co.za eers in Chrome of Safari oop, en kies dit dan weer.' },
    w1: 'Graad 4 tot 6', w2: 'Graad 7 tot 9', w3: 'Graad 10 tot 12', w1t: 'Elke les wen ’n plakker vir jou album.', w2t: 'Elke wetenskap-, tegnologie- en kodeerles verlig ’n kamer.', w3t: 'Elke onderwerp is ’n plakkaat wat saam met jou beweeg.',
    forT: 'Vir onderwysers', th: 'Vir onderwysers', tp: 'Gee werk wat jou leerders op ’n foon of in die rekenaarlokaal kan doen, en sien wie dit gedoen het.', tb: 'Skep ’n onderwyserrekening', tq: 'Pryse vir skole', tn: 'Gratis vir 30 dae. Ons kyk self na elke onderwyserrekening voordat dit oopmaak, om leerders veilig te hou.',
    t1: 'Maak ’n klas', t1t: 'Gee dit ’n naam en ’n graad.', t2: 'Stuur die skakel', t2t: 'Leerders tik daarop in WhatsApp, skep ’n rekening en is in jou klas.', t3: 'Gee werk en sien uitslae', t3t: 'Lesse, huiswerk en toetse wat hulself nasien, met ’n puntelys vir die klas.',
    k2: 'Die speelgoedkamer', k2t: '<b>Graad 1 tot 3:</b> wiskunde met houtspeelgoed wat jy kan skuif. Gratis, sonder om aan te meld.', k1: 'Picture Robot', k1t: '<b>Graad 1 tot 3:</b> kodeer met prentjies, sonder om te lees. Gratis, sonder om aan te meld.', k1b: 'Speel',
    fh: 'Probeer ’n volledige les', fp: 'Die simulasie en die vrae is alles daar. Gratis, sonder om aan te meld.', f1g: 'Graad 4-wetenskap', f1: 'Klank', f2g: 'Graad 8-wetenskap', f2: 'Atome', f3g: 'Graad 10-fisika', f3: 'Beweging in ’n reguit lyn',
    notebook: 'Notaboek', cards: 'Flitskaarte', tests: 'Toetse', timer: 'Tydhouer', teacher: 'Onderwyserpaneel', change: 'Verander vakke', yours: 'Jou vakke', two: 'Kies twee tot vier.', save: 'Stoor', close: 'Maak toe', open: 'Maak oop', preview: 'Voorskou',
    theme: { dark: 'Donker', light: 'Lig', prism: 'Prisma' }, colours: t => 'Kleure: ' + t, terms: 'Bepalings', privacy: 'Privaatheid', contact: 'Kontak', hw: n => `Huiswerk (${n})`, lv: (l, x) => `Vlak ${l}, ${x} XP`, days: n => n + ' dae na mekaar',
    low: (n, g) => `Al ${n} hulpmiddels vir Graad ${g}`, all: g => g ? `Elke hulpmiddel vir Graad ${g}` : 'Elke hulpmiddel', only: g => `Net Graad ${g}`, count: (n, a) => n === a ? a + ' hulpmiddels' : `${n} van ${a} hulpmiddels`,
    fam: { '': 'Almal', sciences: 'Wetenskap en wiskunde', computing: 'Rekenaars', design: 'Ontwerp', engineering: 'Robotika en tegnologie', practice: 'Oefening', planning: 'Beplanning' }, curr: 'Kurrikulum', either: 'KABV of IEB', free: 'Gratis hulpmiddels', teach: 'Hulpbronne vir onderwysers', none: 'Geen hulpmiddel pas by hierdie keuses nie.', reset: 'Wys elke hulpmiddel',
    album: (g, own) => own ? `My Graad ${g}-albums` : `Die Graad ${g}-albums`, won: (n, a) => `${n} van ${a} plakkers tot dusver.`, full: 'Al die albums is vol!', win: (s, m, c) => `${s} wetenskaplesse${c ? ', ' : ' en '}${m} wiskundehoofstukke${c ? ` en ${c} koderingslesse` : ''}, met ’n plakker om in elkeen te wen.`, coding: 'Kodering en Robotika', play: 'Speel, oefen en beplan', sci: 'Wetenskap', maths: 'Wiskunde', openAll: n => `Wys al ${n}`, build: 'Bou en speel', plan: 'Oefen en beplan', next: 'Volgende plakker', first: 'Begin hier',
    bld: (g, own) => own ? `My Graad ${g}-gebou` : `Die Graad ${g}-gebou`, lit: (n, a) => n ? `${n} van ${a} kamers verlig.` : 'Beantwoord die vrae in ’n les om sy kamer te verlig.', lits: (n, t, c, i, m) => `${m} wiskunde-, ${n} wetenskap-${t ? `, ${t} tegnologie-` : ''}${i ? `, ${c} koderings- en ${i} KI-lesse` : ` en ${c} koderingslesse`}, elkeen met sy eie kamer.`, tech: 'Tegnologie', code: 'Kodering', rooms: n => `Wys al ${n} kamers`, nextR: 'Volgende kamer', on: 'Gaan voort', cls: 'Klaskamers', clsT: 'Lesse', clsW: 'Lesse en kodering', wrk: 'Werkswinkel', wrkT: 'Kodeer en bou', std: 'Studeerkamer',
    state: { no: 'nog nie verdien nie', yes: 'verdien', shiny: 'blink', '': 'donker', half: 'begin', lit: 'verlig' }, subjects: g => `Graad ${g}-vakke`,
    demo: ['Kyk na vol albums', 'Terug na die leë albums'], demoOn: '’n Voorbeeld van vol albums.', demoR: ['Kyk hoe al die kamers verlig lyk', 'Skakel die ligte af'], demoOnR: '’n Voorbeeld met elke kamer verlig.' }
};
// The list in index.html is in English; these are the Afrikaans names, descriptions and picture captions.
const AF = {
  'code-conjurer': ['Java vir IT', 'Gevorderde Java vir IT-leerders. Klasse, skikkings, algoritmes, uitsonderingshantering en volledige objekgerigte programmering, volgens die KABV en IEB vir Graad 10–12 IT.', 'Gr 10–12, KABV en IEB'],
  'ai-oracle': ['Hoe KI werk', 'Verstaan hoe KI werklik werk, leer om goeie opdragte te skryf, en gebruik KI eties vir studie, navorsing en take.', 'Gr 8–12'],
  'java-genie': ['Java-tekeninge', 'Leer Java deur te teken, met lusse en interaktiewe lesse. Skryf van dag een af regte programme en kyk hoe hulle op die skerm teken.', 'Gr 8–9'],
  'computer-codex': ['RTT, IT en Kodering', 'Die teorie vir Kodering en Robotika (Gr 7–9), en vir RTT en IT (Gr 10–12) in aparte KABV- en IEB-bane. 229 lesse, elk met ’n vasvra.', 'Gr 7–12, KABV en IEB'],
  'coding-cauldron': ['Blokkodering', 'Kodeer met blokke: laat karakters praat, beweeg en antwoord, en skakel ligte en ’n gonser op ’n mikrobeheerder aan. Met Kodering en Robotika-lesse vir Graad 4 (al vier kwartale) en Graad 5 (Kwartaal 1). Graad 6 kan projekte op die verhoog bou, maar het nog nie lesse nie.', 'Gr 4–6, KABV'],
  'web-wizard': ['Webbladbouer', 'Ontwerp webwerwe in HTML en CSS. Elke verandering verskyn dadelik in ’n voorskou. Geen bediener en geen opstelling nodig nie.', 'Gr 8–9'],
  'model-mage-cad': ['3D-ontwerp (CAD)', 'Ontwerp 3D-onderdele in die blaaier. Skets ’n vorm, trek dit uit tot ’n soliede voorwerp, sny gate en rond kante af, en voer dit dan uit vir 3D-drukwerk.', 'Gr 9–12, werk die beste op ’n rekenaar'],
  'model-mage': ['Stroombaan&shy;simuleerder', 'Bou stroombane op ’n virtuele broodbord, skakel hulle aan en meet hulle, en programmeer dan ’n mikrobeheerder met blokke of kode.', 'Gr 8–12, werk die beste op ’n rekenaar'],
  'drawing-druid': ['Ingenieurs&shy;grafika en -ontwerp', 'Die volledige IGO-kursus vir Gr 10–12: elke tekening word stap vir stap opgebou, met oefeninge, 3D-aansigte en velle om te druk.', 'Gr 10–12, KABV, werk die beste op ’n rekenaar'],
  'science-sage': ['Wetenskap', 'Natuurwetenskappe vir Gr 4–9, en Lewenswetenskappe en Fisiese Wetenskappe vir Gr 10–12. Eksperimente, begrippe en inhoud volgens KABV.', 'Gr 4–12, KABV en IEB'],
  'math-magician': ['Wiskunde', 'Interaktiewe wiskunde oor die hele skoolkurrikulum. Algebra, meetkunde, trigonometrie en statistiek met visuele hulpmiddels en uitgewerkte voorbeelde.', 'Gr 4–12, KABV en IEB'],
  'spike-spellcaster': ['SPIKE-robotkodering', 'Kodeer ’n LEGO® SPIKE Prime in Python of blokke. Oefen in die ingeboude simuleerder, koppel dan jou eie spilpunt oor Bluetooth en laat jou kode op die regte robot loop. Gebou vir WRO RoboMission.', 'Gr 4–9, werk die beste op ’n rekenaar'],
  'picture-robot': ['Picture Robot', 'Las prentjieblokke aanmekaar en laat die robot na die appel ry, verby die klippe en die bome. 60 raaisels, en ’n mat om self te bou. Jy hoef nie te kan lees nie.', 'Kodeer met prentjies, Gr 1–3, gratis, sonder om aan te meld'],
  'tech-tower': ['Tegnologie', 'KABV Tegnologie, prakties. Raamstrukture, ratte en meganiese voordeel, hidroulika, stroombane, logiese hekke, en verwerking en materiale, met ’n interaktiewe simulasie vir elke les.', 'Gr 7–9, KABV'],
  'robot-realm': ['Robotsimuleerder', 'Programmeer en simuleer robotte in ’n 2D-arena. Skryf kode om motors te beheer, sensors te lees, hindernisse te vermy en lyne te volg. Geen hardeware nodig nie.', 'Gr 8–12, werk die beste op ’n rekenaar'],
  'time-turner': ['Weekbeplanner', '’n Weeklikse tydbeplanner. Beplan skool, huiswerk, aktiwiteite, etes, takies en rus, en druk dan ’n plan wat gebou is rondom wat die week werklik kortkom.', 'Elke graad'],
  'timer-talisman': ['Eksamen- en studietydhouer', '’n Eksamen- en studietydhouer vir die bord of projektor. Pomodoro, aftelling, horlosie en stophorlosie, plus ’n eksamentydhouer met leestyd, vak, datum en instruksies, analoog of digitaal, in jou eie kleure.', 'Elke graad'],
  'exam-enchanter': ['Eksamenbeplanner', '’n Studiebeplanner vir eksamens. Voeg jou vakke en eksamendatums by, sien hulle op die kalender, klik om studiesessies by te voeg en sleep hulle om te pas. Stoor die plan as ’n agtergrond vir jou foon of rekenaar.', 'Gr 8–12'],
  'arena': ['Klasvasvra', 'Vasvrae teen mekaar oor regte lesinhoud. Onderwysers begin ’n ronde vanaf hul paneel; leerders sluit met ’n kode op hul eie toestel aan.', 'Elke graad'],
  'memory-mirror': ['Flitskaarte', 'Flitskaarte wat uit die lesse geskryf is. Kaarte wat jy ken kom later terug en kaarte wat jy mis kom gouer terug, of druk hulle as kaarte om uit te knip.', 'Gr 4–12'],
  'test-tome': ['Oefentoetse', 'Oefentoetse wat soos die eksamen uiteengesit is, in verskeie weergawes, wat hulself nasien met ’n verduideliking vir elke antwoord. Onderwysers kry die klas se punte.', 'Gr 4–12']
};
// Shorter names for a sticker, a room or a tile.
const SHORT = { en: { 'memory-mirror': 'Flash&shy;cards', 'computer-codex': 'CAT, IT & Coding', 'drawing-druid': 'Engineering Graphics', 'timer-talisman': 'Exam Timer' }, af: { 'memory-mirror': 'Flits&shy;kaarte', 'test-tome': 'Oefen&shy;toetse', 'time-turner': 'Week&shy;beplanner', 'drawing-druid': 'Ingenieurs&shy;grafika', 'timer-talisman': 'Eksamen&shy;tydhouer', 'exam-enchanter': 'Eksamen&shy;beplanner', 'robot-realm': 'Robot&shy;simuleerder', 'spike-spellcaster': 'SPIKE-robot&shy;kodering' } };

const items = $$('#tools .li'), T = {};
items.forEach(li => { const d = li.dataset, a = li.querySelector('h3 a');
  T[d.id] = { id: d.id, li, href: a.getAttribute('href'), color: d.color, lo: +d.gmin, hi: +d.gmax, fam: d.subject, en: [a.innerHTML, li.querySelector('p').innerHTML, li.querySelector('small').innerHTML] };
  li.style.setProperty('--c', d.color); li.querySelector('.pr').innerHTML = O.two(d.id); });
const params = new URLSearchParams(location.search);
let lang = params.get('lang') === 'af' || (!params.get('lang') && get('ml_lang') === 'af') ? 'af' : 'en', w = W[lang], G = 0, role = '', run = 0, demo = 0, stats = null;
const af = () => lang === 'af' ? 1 : 0, name = t => (SHORT[lang][t.id] || (af() ? AF[t.id][0] : t.en[0])), inG = t => !G || (G >= t.lo && G <= t.hi), look = () => !G ? 'front' : G < 7 ? 'album' : G < 10 ? 'building' : 'posters';
const ns = $('[data-next-step]'), out = $('#look');

/* ── Only what this look needs ── */
const got = {};
const load = src => got[src] || (got[src] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.async = false; s.onload = ok; s.onerror = () => { delete got[src]; no(new Error(src)); }; document.head.appendChild(s); }));
const need = l => Promise.all(l.map(load));
const FILES = {
  front: () => ['/assets/building/data.js'],
  album: () => ['/assets/album/data.js', '/assets/album/maths.js', '/lesson-results.js', '/math-magician/practice-results.js'],
  building: () => ['/assets/building/data.js', `/assets/building/exhibits-${G}.js`, '/assets/building/exhibits-tech.js', '/assets/building/code-kit.js', `/assets/building/exhibits-code-${G === 7 ? 7 : 8}.js`, ...(G > 7 ? ['/assets/building/exhibits-ai.js'] : []), '/assets/building/maths.js', '/assets/building/maths-kit.js', `/assets/building/exhibits-maths-${G}.js`, '/lesson-results.js', '/math-magician/practice-results.js'],
  posters: () => ['/assets/posters/drawings.js', '/assets/posters/topics.js', ...(role === 'student' ? ['/drawing-druid/chapter-manifest.js', '/assets/posters/lessons.js'] : []), '/assets/posters/shared.js']
};

/* ── Grades 4–6 ── */
const around = (l, i) => { const a = Math.max(0, Math.min((i < 0 ? 0 : i) - 2, l.length - 6)); return l.slice(a, a + 6); };
function album() {
  const A = window.MLAlbum, d = A.read(), a = af();
  const les = t => [0, 1, 2, 3].flatMap(i => A.list(G, i, t)).map(x => ({ n: x[1], st: x[2], name: x[3 + a], href: A.href(G, x[0], a, t), s: A.state(A.best(G, x[0], d, t)), f: Math.min(.92, ((d[`${t}:${G}:${x[0]}`] || {}).seen || []).length / 9) })), sci = les('ss'), code = les('cc');
  const ma = [0, 1, 2, 3].flatMap(i => A.chapters(G, i)).sort((x, y) => x[0] - y[0]).map(c => { const t = c[4], st = x => A.state(A.bestTopic(G, x, d)), s = A.chapterState(G, c, d), go = t.find(x => st(x) === 'no') || t.find(x => st(x) !== 'shiny') || t[0];
    return { n: c[0], st: c[1], name: c[2 + a], href: A.topicHref(G, go[0], a), s, f: t.some(x => ((d[`mm:${G}:${x[0]}`] || {}).seen || []).length) || t.some(x => st(x) !== 'no') ? .01 : 0, sl: s === 'no' && A.slices(G, c, d) }; });
  const all = [...sci, ...ma, ...code], own = role === 'student' || (!role && all.some(x => x.f || x.s !== 'no')), won = all.filter(x => x.s !== 'no').length;
  const one = x => { const v = own ? x : demo ? { s: 'yes', f: 1 } : { s: 'no', f: 0 }, img = A.sticker(x.st); return `<a class="s ${v.s === 'no' ? '' : 'won'}" href="${x.href}" style="--r:${x.n * 47 % 13 - 6}deg;--f:${v.f.toFixed(2)}${v.sl ? ';--sl:' + v.sl : ''}"><span class="pic"><img class="sh" src="${img}" alt=""><img class="co" src="${img}" alt=""></span><span class="t">${A.soft(x.name)}${own ? `<span class="vh">, ${w.state[v.s]}</span>` : ''}</span></a>`; };
  const show = (l, n = 6) => around(l, own ? l.findIndex(x => x.s === 'no') : 0).slice(0, n).map(one).join('');
  const tools = l => l.filter(k => inG(T[k])).map((k, i) => `<a class="s" href="${T[k].href}"><span class="pic stk" style="--r:${i * 5 % 9 - 4}deg">${O.full(k, T[k].color)}</span><span class="t">${name(T[k])}</span></a>`).join('');
  const page = (id, h, link, b) => `<section class="page ${id}"><svg class="art" viewBox="0 330 600 310" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${A.SCENES[id]}</svg><h2>${h}${link}</h2><div class="st">${b}</div></section>`;
  const nx = own ? sci.find(x => x.s === 'no') || ma.find(x => x.s === 'no') || code.find(x => x.s === 'no') : sci[0];
  return `<div class="hd"><div><h1>${w.album(G, own)}</h1><p>${!own ? demo ? w.demoOn : w.win(sci.length, ma.length, code.length) : won === all.length ? w.full : w.won(won, all.length)}</p>${own ? '' : `<button class="demo" type="button">${w.demo[demo]}</button>`}</div>${nx ? `<a class="go ${!own && demo ? 'col' : ''}" href="${nx.href}"><img src="${A.sticker(nx.st)}" alt=""><span>${own && won ? w.next : w.first}<b>${A.soft(nx.name)}</b></span></a>` : ''}</div><div id="ns"></div>
  <div class="book">${page('life', w.sci, `<a href="/album.html?g=${G}">${w.openAll(sci.length)}</a>`, show(sci))}${page('num', w.maths, `<a href="/album.html?g=${G}&s=maths">${w.openAll(ma.length)}</a>`, show(ma))}
  ${code.length ? page('c1', w.coding, `<a href="/album.html?g=${G}&s=code">${w.openAll(code.length)}</a>`, show(code, 5) + tools(['coding-cauldron'])) + page('earth', w.play, '', tools(['spike-spellcaster', 'arena', 'memory-mirror', 'test-tome', 'time-turner', 'timer-talisman']))
    : page('energy', w.build, '', tools(['coding-cauldron', 'spike-spellcaster', 'arena'])) + page('earth', w.plan, '', tools(['memory-mirror', 'test-tome', 'time-turner', 'timer-talisman']))}</div>`;
}

/* ── Grades 7–9 ── */
const ROOF = '<svg class="roof" viewBox="0 0 1200 120" aria-hidden="true"><path d="M0 120V96H1200V120Z" fill="#c9b697"/><path d="M880 96A92 92 0 0 1 1064 96Z" fill="#cfd6df"/><path d="M972 4A92 92 0 0 1 1064 96H1010Q1012 40 972 4Z" fill="#aab4c0"/><path d="M934 96V50H962V96Z" fill="#1b2030"/><path d="M932 60L896 12L914 0L952 46Z" fill="#ffcb45"/><path d="M120 96V52H196V96ZM132 52V36H146V52ZM168 52V30H182V52Z" fill="#a8947a"/></svg>';
const WALL = { computing: '#1c2c4a', design: '#123c3b', sciences: '#1c3a26', engineering: '#46301a', planning: '#46202f', practice: '#33294d' };
function building() {
  const R = window.MLRooms, a = af(), d = R.read(), T1 = window.ML_TECH[G] || [], room1 = x => ({ x, s: R.state(G, x, d) }), sci = window.ML_ROOMS[G].flat().map(room1), tech = T1.flat().map(room1), code = window.ML_CODE[G].flat().map(room1), think = (window.ML_AI[G] || []).flat().map(room1), sums = window.ML_MATHS[G].flat().map(room1), wings = [...sums, ...code, ...think];
  const every = [0, 1, 2, 3].flatMap(i => [...window.ML_ROOMS[G][i], ...(T1[i] || [])]).map(x => [...sci, ...tech].find(v => v.x === x)); // term by term
  const own = role === 'student' || (!role && [...every, ...wings].some(v => v.s)), lit = [...every, ...wings].filter(v => v.s === 'lit').length, half = own && [...every, ...wings].find(v => v.s === 'half'), nx = half || (own ? every.find(v => !v.s) : sci[0]);
  const win = v => { const e = R.ex(G, v.x), s = own ? v.s : demo ? 'lit' : ''; return `<a class="r ${s}" href="${R.href(G, v.x[0], a, v.x[3])}"><span class="win"><svg viewBox="0 0 340 300" aria-hidden="true" style="background:${e.bg}">${e.at(v.x[3] === 'mm' ? 1 : .6)[0]}</svg></span><span class="t">${esc(v.x[1 + a])}${own ? `<span class="vh">, ${w.state[s]}</span>` : ''}</span></a>`; };
  const ok = l => l.filter(k => inG(T[k])), room = k => `<a class="r tool lit" href="${k === 'math-magician' ? `/math-magician/gr${G}/index.html` : T[k].href}"><span class="win" style="--wall:${WALL[T[k].fam]}">${O.full(k, T[k].color)}</span><span class="t">${name(T[k])}</span></a>`;
  const floor = (c, h, sub, b) => `<section class="floor" style="--w:${c}"><h2>${h}${sub}</h2><div class="rooms">${b}</div></section>`;
  const c = ok(['math-magician', 'java-genie', 'web-wizard']), k = ok(['spike-spellcaster', 'robot-realm', 'model-mage', 'model-mage-cad']), s = ok(['memory-mirror', 'test-tome', 'arena', 'time-turner', 'timer-talisman', 'exam-enchanter']), few = c.length + k.length < 6;
  return `<div class="house">${ROOF}<img class="visitor" alt=""><div class="sign"><div><h1>${w.bld(G, own)}</h1><p>${own ? w.lit(lit, every.length + wings.length) : demo ? w.demoOnR : w.lits(sci.length, tech.length, code.length, think.length, sums.length)}</p>${own ? '' : `<button class="demo" type="button">${w.demoR[demo]}</button>`}</div>${nx ? `<a class="go" href="${R.href(G, nx.x[0], a, nx.x[3])}">${half ? w.on : own && lit ? w.nextR : w.first}<b>${esc(nx.x[1 + a])}</b></a>` : ''}</div><div id="ns"></div>
  ${floor('#54448a', w.sci, `<a href="/building.html?g=${G}">${w.rooms(sci.length)}</a>`, around(sci, own ? sci.findIndex(v => v.s !== 'lit') : 0).map(win).join(''))}
  ${floor('#1f6a6e', w.maths, `<a href="/building.html?g=${G}&s=maths">${w.rooms(sums.length)}</a>`, around(sums, own ? sums.findIndex(v => v.s !== 'lit') : 0).map(win).join(''))}${tech.length ? '\n  ' + floor('#8a6a1c', w.tech, `<a href="/tech-tower/index.html?g=${G}">${w.rooms(tech.length)}</a>`, around(tech, own ? tech.findIndex(v => v.s !== 'lit') : 0).map(win).join('')) : ''}
  ${floor('#7a3f66', w.code, `<a href="/building.html?g=${G}&s=code">${w.rooms(code.length)}</a>`, around(code, own ? code.findIndex(v => v.s !== 'lit') : 0).map(win).join(''))}${think.length ? '\n  ' + floor('#3f4a9c', name(T['ai-oracle']), `<a href="/building.html?g=${G}&s=ai">${w.rooms(think.length)}</a>`, around(think, own ? think.findIndex(v => v.s !== 'lit') : 0).map(win).join('')) : ''}
  ${floor('#2f6b4a', w.cls, `<span>${few ? w.clsW : w.clsT}</span>`, (few ? [...c, ...k] : c).map(room).join(''))}${few ? '' : floor('#8a4a2a', w.wrk, `<span>${w.wrkT}</span>`, k.map(room).join(''))}
  ${floor('#2f5f8a', w.std, `<span>${w.plan}</span>`, s.map(room).join(''))}
  </div><div class="ground" aria-hidden="true"><img src="/assets/stickers/thorn-tree@2x.webp" alt=""><img class="p-off" src="/assets/stickers/bicycle@2x.webp" alt=""><img src="/assets/stickers/teens@2x.webp" alt=""><img class="p-off" src="/assets/stickers/aloe@2x.webp" alt=""></div>`;
}
function sky() { // the real sky of this hour: behind the building, and in the middle of the front page
  const R = window.MLRooms, l = root.dataset.look; if (!R || (l !== 'front' && l !== 'building')) return;
  const f = l === 'front', el = f ? $('#sky2') : $('#sky'), box = f ? el.parentNode : $('.stage'), wd = box.clientWidth, phone = wd <= 620; if (!wd) return;
  const s = f ? R.sky(0, 0, 10, wd, box.clientHeight * .8) : R.sky(0, 0, phone ? 98 : 72, wd, phone ? 150 : 236), st = root.style, c = s.colours, lum = h => [1, 3, 5].reduce((a, i, k) => a + [.2126, .7152, .0722][k] * Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2), 0);
  c.forEach((x, i) => st.setProperty('--s' + (i + 1), x)); st.setProperty('--sun', s.day.toFixed(2)); st.setProperty('--ink', lum(c[0]) > .18 ? '#101116' : '#fff'); el.innerHTML = s.svg;
  const v = $('.visitor'); if (v) v.src = R.sticker(s.visitor);
}

/* ── Grades 10–12 ── */
let mine = [];
function posters() {
  const X = window.MLTopics, S = X.SUBJECTS, a = af(), topics = window.ML_TOPICS[G];
  mine = get('ml-subjects', '').split(',').filter(k => S[k] && !S[k][3]); if (mine.length < 2) mine = ['maths', 'phys', 'life'];
  const L = ['code-conjurer', 'computer-codex', 'drawing-druid', 'model-mage', 'model-mage-cad', 'robot-realm', 'ai-oracle', 'memory-mirror', 'test-tome', 'arena', 'time-turner', 'exam-enchanter'];
  return `<h1 class="vh">${w.subjects(G)}</h1><div id="ns"></div><div class="wall" style="--n:${mine.length}">${mine.map(k => { const t = topics[k][X.now(G, k)], r = X.art(t, t[2]); return `<a class="po" data-k="${k}" href="/subjects.html?g=${G}&s=${k}" style="--c:${S[k][2]}">${X.svg(r[0], t)}<span class="f"><h2>${S[k][a]}</h2><b>${X.name(t)}</b><span class="cap">${esc(r[1])}</span></span></a>`; }).join('')}</div>
  <div class="set">${L.map(k => `<a href="${k === 'ai-oracle' ? `/subjects.html?g=${G}&s=ai` : T[k].href}" style="--c:${T[k].color}"><h3>${name(T[k])}</h3>${O.two(k)}</a>`).join('')}</div>`;
}
out.addEventListener('pointermove', e => { // move across a poster and its one value changes with you
  const p = e.target.closest('.po'); if (!p || e.pointerType === 'touch') return;
  const X = window.MLTopics, b = p.getBoundingClientRect(), t = window.ML_TOPICS[G][p.dataset.k][X.now(G, p.dataset.k)], r = X.art(t, Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)));
  p.querySelector('svg').innerHTML = r[0]; p.querySelector('.cap').textContent = r[1];
});

/* ── The page around it ── */
function chrome() {
  w = W[lang]; root.lang = af() ? 'af' : 'en-ZA'; const signed = !!role;
  $$('[data-w]').forEach(e => { const k = e.dataset.w; e.innerHTML = k === 'pitch' && signed ? w.choose : w[k]; });
  $$('[data-lesson]').forEach(e => { e.href = e.getAttribute('href').replace(/(\.af)?\.html$/, af() ? '.af.html' : '.html'); });
  $('.pitch p').hidden = signed; $('#lg').lang = af() ? 'en' : 'af';
  const lo = G < 7 ? 4 : G < 10 ? 7 : 10, gr = $('.gr'); gr.setAttribute('aria-label', w.grade);
  gr.innerHTML = G ? `<span>${w.grade}</span>${[0, 1, 2].map(i => `<button type="button" data-g="${lo + i}" aria-pressed="${G === lo + i}" aria-label="${w.grade} ${lo + i}">${lo + i}</button>`).join('')}<button type="button" class="any" data-g="0">${w.any}</button>` : '';
  $$('.pick button').forEach(b => b.setAttribute('aria-label', w.grade + ' ' + b.dataset.g));
  const s = $('.top button.ml-auth-btn'); if (s && !s.querySelector('.ml-user-chip')) s.textContent = w.signin;
  $('.low .first').textContent = G ? w.low(items.filter(li => inG(T[li.dataset.id])).length, G) : w.tools;
  $('#tch').hidden = role !== 'teacher'; $('#subj').hidden = G < 10; $('#tmr').hidden = G !== 10 && G !== 11;
  $('#inst').textContent = w.inst.link; $('#theme').textContent = w.colours(w.theme[root.dataset.theme] || w.theme.dark);
  xp();
}
function xp() { const e = $('.xp'); e.hidden = !stats; if (stats) e.innerHTML = `<a href="/dashboard-student.html">${w.lv(stats.level.level, stats.xp.toLocaleString('en-ZA'))}</a>${stats.streak_current >= 2 ? `<span class="m-off">${w.days(stats.streak_current)}</span>` : ''}`; }
window.MLDrawXP = s => { stats = s; xp(); }; // xp.js hands over the learner's level instead of drawing its own label

async function draw() {
  const me = ++run, l = look();
  chrome(); list();
  try { await need(FILES[l]()); if (l === 'posters') { const X = window.MLTopics; X.lang = lang; await X.needAf(); await progress(X); } } catch (e) { console.warn('[home]', e); if (me === run && l !== 'front') { root.dataset.look = 'front'; } return; }
  if (me !== run) return;
  if (l === 'album' || l === 'building') results();
  $('#nsbox').append(ns); // the panel keeps its place in the page while the rest is drawn again
  root.dataset.look = l; out.innerHTML = l === 'front' ? '' : { album, building, posters }[l]();
  const slot = $('#ns'); if (slot) slot.replaceWith(ns);
  sky();
}
let read = null;
async function progress(X) { // the learner's own topics, once per person
  const p = profile(), id = p && p.role === 'student' ? p.id : ''; if (read === id) return;
  X.index(); try { await X.progress(); read = id; } catch (e) { console.warn('[home] progress', e); X.learner = false; }
}
const synced = {};
function results() {
  if (window.MLResults) { MLResults.use('science-sage'); MLResults.use('computer-codex'); if (G > 7) MLResults.use('tech-tower'); }
  const M = window.MagicLabAuth; if (G < 10 && window.MMResults && !synced[G] && M && M.isLoggedIn && M.isLoggedIn()) { synced[G] = 1; MMResults.sync(G); }
}
['ml-album', 'ml-rooms'].forEach(n => document.addEventListener(n, () => { const l = root.dataset.look; if (G && l === look() && (l === 'album' || l === 'building') && window.MMResults) { /* the last of their files has loaded */ $('#nsbox').append(ns); out.innerHTML = l === 'album' ? album() : building(); $('#ns').replaceWith(ns); sky(); } }));

/* ── The list of tools ── */
let fam = '', only = true;
const F = { curr: $('#lvCurr'), free: $('#lvFree'), teach: $('#lvTeach'), only: $('#lvOnly') };
function list() {
  const g = only ? G : 0; let n = 0, all = 0;
  $('#toolsH').textContent = w.all(g); F.only.parentNode.hidden = !G; F.only.checked = only; F.only.nextElementSibling.textContent = w.only(G);
  $$('[data-f]').forEach(b => { b.setAttribute('aria-pressed', b.dataset.f === fam); b.textContent = w.fam[b.dataset.f]; });
  items.forEach(li => { const t = T[li.dataset.id], d = li.dataset, x = af() ? AF[t.id] : t.en, grade = !g || (g >= t.lo && g <= t.hi);
    const ok = grade && (!fam || t.fam === fam) && (!F.curr.value || (' ' + d.curr + ' ').includes(' ' + F.curr.value + ' ')) && (!F.free.checked || d.access !== 'pro') && (!F.teach.checked || 'teacher' in d);
    li.hidden = !ok; n += ok; all += grade; li.lang = af() ? 'af' : 'en-ZA';
    li.querySelector('h3 a').innerHTML = x[0]; li.querySelector('p').innerHTML = x[1]; li.querySelector('small').innerHTML = x[2]; const b = li.querySelector('.pv'); b.textContent = w.preview; b.setAttribute('aria-label', w.preview + ': ' + x[0].replace(/&shy;/g, '')); });
  $('#lvCount').textContent = w.count(n, all); $('.none').hidden = n > 0;
}
$('#tools').addEventListener('click', e => { const b = e.target.closest('[data-f]'), p = e.target.closest('.li .pv'); if (b) { fam = b.dataset.f; list(); } if (p) shot(p.closest('.li')); });
$('#tools').addEventListener('change', () => { only = F.only.checked; list(); });
$('#lvReset').onclick = () => { fam = ''; F.curr.value = ''; F.free.checked = F.teach.checked = false; list(); };

/* ── Windows ── */
function box(cls, html) { const d = document.createElement('dialog'); d.className = 'box ' + cls; d.innerHTML = html; document.body.append(d); d.addEventListener('close', () => d.remove()); d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-x]')) d.close(); }); d.showModal(); return d; }
function shot(li) { const t = T[li.dataset.id], n = af() ? AF[t.id][0] : t.en[0]; box('shot', `<h2>${n}</h2><img src="${li.dataset.shot}" width="800" height="500" alt="${li.dataset.alt}"><div class="row"><a class="y" href="${t.href}">${w.open}</a><button type="button" data-x>${w.close}</button></div>`); }
$('#subj').onclick = () => {
  const S = window.MLTopics.SUBJECTS, d = box('', `<h2>${w.yours}</h2><p>${w.two}</p>${Object.keys(S).filter(k => !S[k][3]).map(k => `<label style="--c:${S[k][2]}"><input type="checkbox" value="${k}" ${mine.includes(k) ? 'checked' : ''}><i></i>${S[k][af()].replace(/&shy;/g, '')}</label>`).join('')}<div class="row"><button type="button" class="y">${w.save}</button><button type="button" data-x>${w.close}</button></div>`);
  const c = [...d.querySelectorAll('input')], save = d.querySelector('.y'), limit = () => { const n = c.filter(x => x.checked).length; c.forEach(x => { x.disabled = !x.checked && n >= 4; }); save.disabled = n < 2; };
  limit(); d.onchange = limit; save.onclick = () => { put('ml-subjects', c.filter(x => x.checked).map(x => x.value).join(',')); d.close(); draw(); };
};

/* ── Saving the site to the home screen ──
   A phone or tablet is asked once, on a later visit; after that it is the link at the foot of the page.
   Chrome and Edge hand over their own install question (beforeinstallprompt); iPhones have none, so they get the steps. */
let ask = null;
const ua = navigator.userAgent, IOS = /iPhone|iPad|iPod/.test(ua) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1), INAPP = /FBAN|FBAV|Instagram|; wv\)/.test(ua);
const TOUCH = IOS || /Android/.test(ua), saved = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const SHARE = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const link = () => { $('#inst').hidden = saved() || !(TOUCH || ask); };
function install() {
  put('ml-home-asked', 1);
  const i = w.inst, steps = ask ? '' : INAPP ? `<p>${i.inapp}</p>` : `<ol>${(IOS ? i.ios(SHARE) : i.other).map(x => `<li>${x}</li>`).join('')}</ol>${IOS ? `<p>${i.iosN}</p>` : ''}`;
  const d = box('inst', `<img src="/assets/icon-192.png" width="64" height="64" alt=""><h2>${i.h}</h2><p>${i.p}</p>${steps}<div class="row">${ask ? `<button type="button" class="y">${i.go}</button><button type="button" data-x>${i.no}</button>` : `<button type="button" class="y" data-x>${i.ok}</button>`}</div>`);
  if (ask) d.querySelector('.y').onclick = () => { const a = ask; ask = null; d.close(); link(); a.prompt(); };
}
addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; link(); });
addEventListener('appinstalled', () => { ask = null; $('#inst').hidden = true; });
$('#inst').onclick = install; link();
try { if (!sessionStorage.getItem('ml-visit')) { sessionStorage.setItem('ml-visit', 1); put('ml-visits', +get('ml-visits', 0) + 1); } } catch (e) {}
if (TOUCH && !INAPP && !saved() && +get('ml-visits', 0) > 1 && !get('ml-home-asked', '') && !/[?&]auth=/.test(location.search))
  setTimeout(() => { if (!document.hidden && !$('dialog[open]') && !$('#ml-overlay.ml-open')) install(); }, 4000);

/* ── Choosing: grade, language, colours ── */
document.addEventListener('click', e => {
  if (e.target.closest('.demo')) { demo = 1 - demo; draw().then(() => { const d = $('.demo'); if (d) d.focus({ preventScroll: true }); if (window.MLNextStep) MLNextStep.render(); }); return; }
  const b = e.target.closest('[data-g]'); if (!b) return;
  const g = +b.dataset.g, p = profile(), A = window.MagicLabAuth; fam = ''; only = true; scrollTo(0, 0); MLGrade.set(g);
  // A learner whose account has no grade yet: keep this one with the account, and show the first lesson for it.
  if (g && p && p.role === 'student' && !p.grade) A.updateProfile({ grade: g }).then(r => { if (r && r.error) console.warn('[home] grade not saved', r.error); if (window.MLNextStep) MLNextStep.render(); });
  const f = $(g ? `.gr [data-g="${g}"]` : '.pick button'); if (f) f.focus({ preventScroll: true });
});
document.addEventListener('ml-grade', e => { G = e.detail.grade; draw(); });
$('#lg').onclick = () => { lang = af() ? 'en' : 'af'; put('ml_lang', lang); draw().then(() => { if (window.MLNextStep) MLNextStep.render(); }); homework(); };
$('#theme').onclick = () => { const t = { dark: 'light', light: 'prism', prism: 'dark' }[root.dataset.theme] || 'light'; put('ml-theme', t); root.dataset.theme = t; chrome(); };

/* ── The person ── */
function profile() { const A = window.MagicLabAuth; return (A && A.getProfile && A.getProfile()) || null; }
async function homework() {
  const a = $('.hw'), M = window.MagicLabAssignments; let n = 0;
  if (role === 'student' && M) n = (await M.getMyAssignments().catch(() => [])).filter(x => !x.done).length;
  a.hidden = !n; if (n) a.textContent = w.hw(n > 9 ? '9+' : n);
}
function upgrade() { const p = profile(); $('.up').hidden = !(window.MagicLabPayments && MagicLabPayments.live && p && p.package !== 'pro' && p.package !== 'school'); }
let who = null;
function person() {
  const p = profile(), id = p ? p.id + p.role : ''; upgrade(); if (id === who) { chrome(); return; }
  who = id; role = p ? p.role || 'student' : ''; if (!p) stats = null; draw(); homework();
}
['magiclab:auth:ready', 'magiclab:auth:change'].forEach(n => document.addEventListener(n, () => setTimeout(person, 0)));
document.addEventListener('magiclab:nav:rendered', () => { upgrade(); chrome(); });
document.addEventListener('magiclab:assignments:ready', homework);
addEventListener('pageshow', e => { if (e.persisted) { read = null; G = MLGrade.get(); draw(); } });
let rs; addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(sky, 150); }); setInterval(sky, 30000);

/* ── Afrikaans lesson names for the "Carry on" panel ── */
window.MLLessonAf = ref => {
  const [t, g, ...k] = ref.split(':'), key = k.join(':');
  if (t === 'ss' && window.ML_ALBUM && ML_ALBUM[g]) { const x = ML_ALBUM[g].flat().find(x => x[0] === key); return x && x[4]; }
  if (t === 'cc' && window.ML_ALBUM_CODE && ML_ALBUM_CODE[g]) { const x = ML_ALBUM_CODE[g].flat().find(x => x[0] === key); return x && x[4]; }
  if (t === 'mm' && window.ML_ALBUM_MATHS && ML_ALBUM_MATHS[g]) { const x = MLAlbum.topic(g, +key); return x && x.topic[2]; }
  if (t === 'ss' && window.ML_ROOMS && ML_ROOMS[g]) { const x = ML_ROOMS[g].flat().find(x => x[0] === key); return x && x[2]; }
  if (t === 'tt' && window.ML_TECH && ML_TECH[g]) { const x = ML_TECH[g].flat().find(x => x[0] === key); return x && x[2]; }
  if (t === 'cc' && window.ML_CODE && ML_CODE[g]) { const x = ML_CODE[g].flat().find(x => x[0] === key); return x && x[2]; }
  const n = (window.ML_POSTER_LESSONS || {})[ref]; return n && n[1];
};

G = MLGrade.get(); draw();
})();
