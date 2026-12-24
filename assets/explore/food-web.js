/* Gr8 Ecosystems — three views in one module.
 *  Food web: a South African savanna web. Arrows point from the food to the eater (the way energy flows).
 *    Remove a species and the first effects show: its prey increase (fewer predators), its predators decline
 *    (less food) or starve if it was their only food. Tap a picture to choose it, drag it to move it.
 *    The Sun and the decomposers are shown but cannot be removed. Dashed arrows are dead matter and nutrients.
 *    Pictures: food-web-icons.webp, 5 × 3 cells of 160 px, made in Canva.
 *  Energy pyramid: about 10% of the energy at one trophic level passes to the next; the rest is used for
 *    life processes or lost as heat. The learner can change the producer energy and the % passed on.
 *  Predator and prey: impala and cheetahs, Lotka–Volterra model (dx/dt = a·x − b·x·y, dy/dt = d·b·x·y − c·y),
 *    a = 0,6, b = 0,04, c = 0,5, d = 0,25, solved with RK4. The predator peaks follow the prey peaks.
 */
MLX.ready(function () {
  const root = document.getElementById('mlx-root');
  if (!root) return;
  const { L, text } = MLX;
  const num = (v, d) => v >= 1000 ? MLX.big(v) : MLX.num(v, d);
  const T = {
    aria: { en: 'Ecosystem simulator: a savanna food web, an energy pyramid and a predator–prey graph', af: 'Ekosisteemsimulator: ’n savanne-voedselweb, ’n energiepiramide en ’n roofdier–prooi-grafiek' },
    view: { en: 'View', af: 'Aansig' }, vWeb: { en: 'Food web', af: 'Voedselweb' }, vPyr: { en: 'Energy pyramid', af: 'Energiepiramide' }, vPP: { en: 'Predator and prey', af: 'Roofdier en prooi' },
    pick: { en: 'Choose a species', af: 'Kies ’n spesie' }, remove: { en: 'Remove it', af: 'Verwyder dit' }, back: { en: 'Put it back', af: 'Sit dit terug' }, all: { en: 'Reset food web', af: 'Herstel voedselweb' },
    level: { en: 'Trophic level', af: 'Trofiese vlak' }, role: { en: 'Role', af: 'Rol' }, eats: { en: 'Eats', af: 'Eet' }, eatenBy: { en: 'Eaten by', af: 'Geëet deur' },
    nothingE: { en: 'nothing: makes its own food', af: 'niks: maak sy eie kos' }, nobody: { en: 'nothing in this web', af: 'niks in hierdie web nie' },
    lv: [{ en: 'producer', af: 'produsent' }, { en: 'primary consumer (herbivore)', af: 'primêre verbruiker (herbivoor)' }, { en: 'secondary consumer (carnivore)', af: 'sekondêre verbruiker (karnivoor)' }, { en: 'tertiary consumer', af: 'tersiêre verbruiker' }],
    up: { en: 'more', af: 'meer' }, down: { en: 'fewer', af: 'minder' }, gone: { en: 'no food left', af: 'geen kos oor nie' }, goneS: { en: 'no food', af: 'geen kos' }, removed: { en: 'removed', af: 'verwyder' },
    sun: { en: 'Sun', af: 'Son' }, arrow: { en: 'solid arrows: energy, from food to eater', af: 'soliede pyle: energie, van kos na eter' }, dash: { en: 'dashed: dead matter and nutrients', af: 'stippellyn: dooie materiaal en voedingstowwe' },
    rows: [{ en: 'Producers', af: 'Produsente' }, { en: 'Primary consumers', af: 'Primêre verbruikers' }, { en: 'Secondary consumers', af: 'Sekondêre verbruikers' }, { en: 'Tertiary consumers', af: 'Tersiêre verbruikers' }],
    rSun: { en: 'source of energy', af: 'bron van energie' }, rDec: { en: 'decomposers', af: 'ontbinders' },
    noFood: { en: 'nothing: it is not alive', af: 'niks: dit leef nie' }, sunTo: { en: 'gives light to the producers', af: 'gee lig aan die produsente' }, dead: { en: 'dead plants and animals, dung', af: 'dooie plante en diere, mis' },
    about: { en: 'About', af: 'Meer oor' }, fact: { en: 'Did you know?', af: 'Het jy geweet?' },
    lUp: { en: 'More', af: 'Meer' }, lDown: { en: 'Fewer', af: 'Minder' }, lGone: { en: 'No food left', af: 'Geen kos oor nie' },
    E0: { en: 'Energy in the producers', af: 'Energie in die produsente' }, pct: { en: 'Energy passed on to the next level', af: 'Energie wat na die volgende vlak oorgedra word' },
    topE: { en: 'Energy reaching the top level', af: 'Energie wat die boonste vlak bereik' }, lost: { en: 'Used or lost as heat at each step', af: 'Gebruik of as hitte verloor by elke stap' },
    notScale: { en: 'not drawn to scale', af: 'nie volgens skaal geteken nie' },
    pl: [{ en: 'Producers (grass)', af: 'Produsente (gras)' }, { en: 'Primary consumers (impala)', af: 'Primêre verbruikers (rooibokke)' }, { en: 'Secondary consumers (cheetahs)', af: 'Sekondêre verbruikers (jagluiperds)' }, { en: 'Tertiary consumers', af: 'Tersiêre verbruikers' }],
    prey0: { en: 'Impala at the start', af: 'Rooibokke aan die begin' }, pred0: { en: 'Cheetahs at the start', af: 'Jagluiperds aan die begin' },
    play: { en: 'Run 40 years', af: 'Speel 40 jaar' }, pause: { en: 'Pause', af: 'Pouseer' }, reset: { en: 'Start again', af: 'Begin weer' },
    year: { en: 'Year', af: 'Jaar' }, preyN: { en: 'Impala', af: 'Rooibokke' }, predN: { en: 'Cheetahs', af: 'Jagluiperds' }, years: { en: 'years', af: 'jaar' }, number: { en: 'number of animals', af: 'aantal diere' },
    capWeb: { en: 'Tap a picture to see what it eats and what eats it. Drag it to move it. Remove it to see what happens to the rest of the web.', af: 'Tik op ’n prent om te sien wat dit eet en deur wat dit geëet word. Sleep dit om dit te skuif. Verwyder dit om te sien wat met die res van die web gebeur.' },
    capRem: { en: 'Removing one species affects the others: its prey increase because fewer are eaten, and the animals that eat it have less food.', af: 'As een spesie verwyder word, raak dit die ander: sy prooi neem toe omdat minder geëet word, en die diere wat dit eet, het minder kos.' },
    capPyr: { en: 'Only about 10% of the energy at one level passes to the next. The rest is used for moving, growing and keeping warm, and is lost as heat. That is why food chains are short.', af: 'Net ongeveer 10% van die energie op een vlak gaan na die volgende. Die res word gebruik om te beweeg, te groei en warm te bly, en gaan as hitte verlore. Daarom is voedselkettings kort.' },
    capPP: { en: 'When there are many impala, cheetahs have plenty of food and increase. More cheetahs eat more impala, so the impala decrease, and then the cheetahs decrease too. The cycle repeats.', af: 'Wanneer daar baie rooibokke is, het jagluiperds genoeg kos en neem toe. Meer jagluiperds eet meer rooibokke, dus neem die rooibokke af, en dan neem die jagluiperds ook af. Die siklus herhaal.' },
  };
  // species: key, name, level, x, y (0..1), eats, picture [column, row]. Listed from the lowest level up: effects() relies on it.
  const SP = [
    ['grass', { en: 'Grass', af: 'Gras' }, 0, 0.36, 0, [], [1, 0]],
    ['acacia', { en: 'Acacia tree', af: 'Doringboom' }, 0, 0.68, 0, [], [2, 0]],
    ['hopper', { en: 'Grasshopper', af: 'Sprinkaan' }, 1, 0, 0, ['grass'], [3, 0]],
    ['zebra', { en: 'Zebra', af: 'Sebra' }, 1, 0.25, 1, ['grass'], [4, 0]],
    ['wildebeest', { en: 'Wildebeest', af: 'Wildebees' }, 1, 0.5, 0, ['grass'], [0, 1]],
    ['impala', { en: 'Impala', af: 'Rooibok' }, 1, 0.75, 1, ['grass', 'acacia'], [1, 1]],
    ['giraffe', { en: 'Giraffe', af: 'Kameelperd' }, 1, 1, 0, ['acacia'], [2, 1]],
    ['roller', { en: 'Roller (bird)', af: 'Troupant (voël)' }, 2, 0, 0, ['hopper'], [3, 1]],
    ['lion', { en: 'Lion', af: 'Leeu' }, 2, 0.34, 0, ['zebra', 'wildebeest', 'impala', 'giraffe'], [1, 2]],
    ['wilddog', { en: 'Wild dog', af: 'Wildehond' }, 2, 0.67, 0, ['wildebeest', 'impala'], [0, 2]],
    ['cheetah', { en: 'Cheetah', af: 'Jagluiperd' }, 2, 1, 0, ['wildebeest', 'impala'], [4, 1]],
    ['eagle', { en: 'Martial eagle', af: 'Breëkoparend' }, 3, 0.16, 0, ['roller', 'impala'], [2, 2]],
  ];
  // drawn in the web but not species: they cannot be removed
  const SUN = ['sun', T.sun, -1, 0.02, 0, [], [0, 0]];
  const DEC = ['decomp', { en: 'Decomposers', af: 'Ontbinders' }, -2, 1, 0, [], [4, 2]];
  const NODES = [SUN, ...SP, DEC];
  const INFO = {
    sun: [{ en: 'The Sun provides the energy for almost every ecosystem. Producers trap it by photosynthesis. Without sunlight they could not make food, and the whole food web would collapse.', af: 'Die Son voorsien die energie vir byna elke ekosisteem. Produsente vang dit deur fotosintese vas. Sonder sonlig kan hulle nie kos maak nie, en die hele voedselweb sal ineenstort.' },
      { en: 'Plants turn only about 1% of the light energy that reaches them into food.', af: 'Plante skakel net ongeveer 1% van die ligenergie wat hulle bereik in kos om.' }],
    grass: [{ en: 'Grasses are the main producers of the savanna. They use sunlight to make glucose, and many animals depend on them.', af: 'Grasse is die hoofprodusente van die savanne. Hulle gebruik sonlig om glukose te maak, en baie diere is van hulle afhanklik.' },
      { en: 'After a fire, savanna grass can grow back within days, because its growing points are protected at or below the ground.', af: 'Ná ’n brand kan savannegras binne dae weer uitloop, omdat sy groeipunte by of onder die grond beskerm is.' }],
    acacia: [{ en: 'Acacias (thorn trees) are producers. Their thorns help to protect the leaves, but giraffe and impala still browse on them.', af: 'Doringbome is produsente. Hul dorings help om die blare te beskerm, maar kameelperde en rooibokke vreet steeds daaraan.' },
      { en: 'Bacteria in the root nodules of many acacias turn nitrogen from the air into a form that plants can use.', af: 'Bakterieë in die wortelknoppies van baie doringbome skakel stikstof uit die lug om in ’n vorm wat plante kan gebruik.' }],
    hopper: [{ en: 'Grasshoppers are small herbivores. There are very many of them, so together they eat a lot of grass and feed many birds.', af: 'Sprinkane is klein herbivore. Daar is baie van hulle, so saam eet hulle baie gras en voed hulle baie voëls.' },
      { en: 'Many grasshoppers have their hearing organs on the abdomen, not on the head.', af: 'Baie sprinkane se gehoororgane is op die agterlyf, nie op die kop nie.' }],
    zebra: [{ en: 'Zebras are grazers: they eat grass. They walk long distances to find fresh grass and water, and are important prey for lions.', af: 'Sebras is weiders: hulle eet gras. Hulle loop ver om vars gras en water te vind, en is belangrike prooi vir leeus.' },
      { en: 'Experiments show that biting flies land less often on striped coats.', af: 'Eksperimente wys dat bytende vlieë minder dikwels op gestreepte velle gaan sit.' }],
    wildebeest: [{ en: 'Blue wildebeest graze on short grass in large herds. Lions hunt the adults; cheetahs and wild dogs mostly take calves.', af: 'Blouwildebeeste wei in groot troppe op kort gras. Leeus jag die volwassenes; jagluiperds en wildehonde vang meestal kalwers.' },
      { en: 'A wildebeest calf can stand and run within minutes of being born.', af: '’n Wildebeeskalf kan binne minute ná geboorte staan en hardloop.' }],
    impala: [{ en: 'Impala eat both grass and leaves, so they can live in many places. Many predators depend on them.', af: 'Rooibokke eet gras én blare, daarom kan hulle op baie plekke leef. Baie roofdiere is van hulle afhanklik.' },
      { en: 'An impala can jump about 3 m high and 10 m far to escape a predator.', af: '’n Rooibok kan omtrent 3 m hoog en 10 m ver spring om van ’n roofdier te ontsnap.' }],
    giraffe: [{ en: 'Giraffes are the tallest animals on Earth. They reach leaves high in the trees that other herbivores cannot reach.', af: 'Kameelperde is die langste diere op Aarde. Hulle bereik blare hoog in die bome waar ander herbivore nie kan bykom nie.' },
      { en: 'A giraffe’s tongue is about 45 cm long and can pull leaves from between the thorns.', af: '’n Kameelperd se tong is omtrent 45 cm lank en kan blare tussen die dorings uittrek.' }],
    roller: [{ en: 'The lilac-breasted roller watches from a perch and drops down to catch grasshoppers and other small animals.', af: 'Die gewone troupant hou van ’n sitplek af dop en duik af om sprinkane en ander klein diere te vang.' },
      { en: 'Rollers get their English name from the way they roll and dive in the air when they display.', af: 'Troupante rol en duik in die lug wanneer hulle vertoon; daarvandaan kom hul Engelse naam, “roller”.' }],
    lion: [{ en: 'Lions hunt in groups and can catch large prey. No animal in this web hunts them, so they are apex predators.', af: 'Leeus jag in groepe en kan groot prooi vang. Geen dier in hierdie web jag hulle nie, daarom is hulle toproofdiere.' },
      { en: 'Lions rest for up to 20 hours a day, which saves energy between large meals.', af: 'Leeus rus tot 20 uur per dag, wat energie tussen groot maaltye bespaar.' }],
    wilddog: [{ en: 'African wild dogs hunt in packs and share the food. They are endangered: only about 6 600 are left.', af: 'Afrika-wildehonde jag in troppe en deel die kos. Hulle is bedreig: net omtrent 6 600 is oor.' },
      { en: 'Wild dogs in Botswana were seen to sneeze before a hunt. The more sneezes, the more likely the pack was to leave.', af: 'Wildehonde in Botswana is gesien nies voor ’n jagtog. Hoe meer niese, hoe waarskynliker het die trop vertrek.' }],
    cheetah: [{ en: 'Cheetahs are the fastest land animals and hunt mostly by day. They often lose their catch to lions and hyenas.', af: 'Jagluiperds is die vinnigste landdiere en jag meestal in die dag. Hulle verloor dikwels hul prooi aan leeus en hiënas.' },
      { en: 'Only about 7 000 cheetahs are left in the wild. They are listed as Vulnerable.', af: 'Net omtrent 7 000 jagluiperds is in die natuur oor. Hulle word as Kwesbaar gelys.' }],
    eagle: [{ en: 'The martial eagle is one of Africa’s largest eagles. It hunts birds, monitor lizards and small mammals, including young impala.', af: 'Die breëkoparend is een van Afrika se grootste arende. Hy jag voëls, likkewane en klein soogdiere, ook jong rooibokke.' },
      { en: 'It feeds at more than one trophic level: tertiary consumer when it eats a roller, secondary when it eats an impala.', af: 'Hy vreet op meer as een trofiese vlak: tersiêre verbruiker as hy ’n troupant eet, sekondêre as hy ’n rooibok eet.' }],
    decomp: [{ en: 'Fungi and bacteria break down dead plants, dead animals and dung. This returns nutrients to the soil, and the producers use them to grow.', af: 'Swamme en bakterieë breek dooie plante, dooie diere en mis af. Dit gee voedingstowwe aan die grond terug, en die produsente gebruik dit om te groei.' },
      { en: 'Nutrients are recycled, but energy is not: it leaves the ecosystem as heat. That is why the Sun must keep supplying it.', af: 'Voedingstowwe word hersirkuleer, maar energie nie: dit verlaat die ekosisteem as hitte. Daarom moet die Son dit aanhou voorsien.' }],
  };
  const byK = Object.fromEntries(NODES.map(s => [s[0], s]));
  // data-view="pyr" on #mlx-root opens another view first (Gr 10 uses the energy pyramid)
  const S = { view: ['web', 'pyr', 'pp'].includes(root.dataset.view) ? root.dataset.view : 'web', sel: 'impala', removed: new Set(), moved: {}, flow: 0, E0: 10000, pct: 10, x0: 80, y0: 10, t: 0, run: false };

  const ui = MLX.layout(root, { height: (w) => S.view === 'web' ? (w < 640 ? 470 : 560) : w < 640 ? 430 : Math.max(360, Math.min(430, Math.round(w * 0.45))), ariaLabel: T.aria, draw });
  ui.wrap.classList.add('mlx-sticky'); ui.cv.el.classList.add('mlx-themed');
  const prim = MLX.primary(ui.side, { label: T.level, unit: '' });
  const ro = MLX.readout(prim.el, [['c', T.role], ['a', T.eats], ['b', T.eatenBy]]);
  const cv = MLX.card(ui.side, T.view);
  MLX.seg(cv, { options: [['web', T.vWeb], ['pyr', T.vPyr], ['pp', T.vPP]], value: S.view, onChange: (v) => { S.view = v; S.run = false; show(); } });

  const cW = MLX.card(ui.side, null);
  const fld = MLX.h('div', { class: 'mlx-field' }); cW.appendChild(fld);
  fld.appendChild(MLX.h('div', { class: 'mlx-field-head' }, [MLX.h('span', { text: L(T.pick) })]));
  const sel = MLX.h('select', { class: 'mlx-select', 'aria-label': L(T.pick) }); fld.appendChild(sel);
  NODES.forEach(s => { const o = MLX.h('option', { value: s[0], text: L(s[1]) }); sel.appendChild(o); });
  sel.value = S.sel; sel.addEventListener('change', () => { S.sel = sel.value; update(); });
  const bW = MLX.h('div', { class: 'mlx-btns' }); cW.appendChild(bW);
  const bRem = MLX.button(bW, T.remove, () => { S.removed.has(S.sel) ? S.removed.delete(S.sel) : S.removed.add(S.sel); update(); }, 'primary');
  MLX.button(bW, T.all, () => { S.removed.clear(); S.moved = {}; update(); });

  const cI = MLX.card(ui.side, T.about), iHead = cI.querySelector('.mlx-card-title');
  const iBody = MLX.h('p', { class: 'mlx-note' }), iFact = MLX.h('p', { class: 'mlx-note', style: 'margin-top:10px' });
  const iFactText = MLX.h('span');
  iFact.appendChild(MLX.h('strong', { text: L(T.fact) + ' ' })); iFact.appendChild(iFactText);
  cI.appendChild(iBody); cI.appendChild(iFact);

  const cP = MLX.card(ui.side, null);
  MLX.slider(cP, { label: T.E0, min: 1000, max: 100000, step: 1000, value: S.E0, fmt: (v) => MLX.big(v) + ' kJ', onInput: (v) => { S.E0 = v; update(); } });
  MLX.slider(cP, { label: T.pct, min: 5, max: 20, step: 1, value: S.pct, fmt: (v) => v + '%', onInput: (v) => { S.pct = v; update(); } });

  const cQ = MLX.card(ui.side, null);
  MLX.slider(cQ, { label: T.prey0, min: 20, max: 150, step: 5, value: S.x0, onInput: (v) => { S.x0 = v; S.t = 0; update(); } });
  MLX.slider(cQ, { label: T.pred0, min: 2, max: 40, step: 1, value: S.y0, onInput: (v) => { S.y0 = v; S.t = 0; update(); } });
  const bQ = MLX.h('div', { class: 'mlx-btns' }); cQ.appendChild(bQ);
  const bPlay = MLX.button(bQ, T.play, () => { if (S.t >= 40) S.t = 0; S.run = !S.run; update(); }, 'primary');
  MLX.button(bQ, T.reset, () => { S.t = 0; S.run = false; update(); });

  // On a narrow screen the web is tall and is worked by tapping it, so it is not pinned there;
  // the species menu and the Remove button come straight after it instead.
  const narrow = window.matchMedia('(max-width: 880px)');
  narrow.addEventListener('change', () => show());
  function show() {
    const web = S.view === 'web';
    ui.wrap.classList.toggle('mlx-sticky', !web); cW.style.order = web && narrow.matches ? '-1' : '';
    cW.style.display = cI.style.display = S.view === 'web' ? '' : 'none'; cP.style.display = S.view === 'pyr' ? '' : 'none'; cQ.style.display = S.view === 'pp' ? '' : 'none'; update();
  }

  // ---- food web logic ----
  const eaters = (k) => SP.filter(s => s[5].includes(k)).map(s => s[0]);
  function effects() {
    const out = {};
    SP.forEach(([k, , , , , eats]) => {
      if (S.removed.has(k)) { out[k] = 'removed'; return; }
      const food = eats.filter(f => !S.removed.has(f) && out[f] !== 'gone');
      const lostFood = eats.some(f => S.removed.has(f)) || eats.some(f => out[f] === 'gone');
      const lostPred = eaters(k).some(e => S.removed.has(e));
      if (eats.length && !food.length) out[k] = 'gone';
      else if (lostFood) out[k] = 'down';
      else if (lostPred) out[k] = 'up';
    });
    // more of an animal means more of its food is eaten
    SP.forEach(([k, , , , , eats]) => { if (out[k] === 'up') eats.forEach(f => { if (!out[f]) out[f] = 'down'; }); });
    return out;
  }
  // what the learner sees under the web after removing something: who increases, who declines, who starves
  function summary() {
    const ef = effects(), names = (e) => SP.filter(s => ef[s[0]] === e).map(s => L(s[1]).toLowerCase()).join(', ');
    return [[T.removed, 'removed'], [T.lUp, 'up'], [T.lDown, 'down'], [T.lGone, 'gone']]
      .map(([lab, e]) => names(e) && L(lab).replace(/^./, m => m.toUpperCase()) + ': ' + names(e) + '.').filter(Boolean).join(' ') + (narrow.matches ? '' : ' ' + L(T.capRem));
  }

  // ---- energy pyramid ----
  const levels = () => [0, 1, 2, 3].map(i => S.E0 * Math.pow(S.pct / 100, i));

  // ---- predator–prey (RK4) ----
  const A = 0.6, B = 0.04, C = 0.5, D = 0.25, DT = 0.02;
  let series = null, key = '';
  function solve() {
    const k = S.x0 + ',' + S.y0; if (k === key) return series; key = k;
    let x = S.x0, y = S.y0; const pts = [[0, x, y]];
    const f = (x, y) => [A * x - B * x * y, D * B * x * y - C * y];
    for (let i = 1; i <= 40 / DT; i++) {
      const [a1, b1] = f(x, y), [a2, b2] = f(x + a1 * DT / 2, y + b1 * DT / 2), [a3, b3] = f(x + a2 * DT / 2, y + b2 * DT / 2), [a4, b4] = f(x + a3 * DT, y + b3 * DT);
      x += DT / 6 * (a1 + 2 * a2 + 2 * a3 + a4); y += DT / 6 * (b1 + 2 * b2 + 2 * b3 + b4);
      if (i % 5 === 0) pts.push([i * DT, x, y]);
    }
    return (series = pts);
  }
  const at = (t) => { const p = solve(); return p[Math.min(p.length - 1, Math.round(t / (DT * 5)))]; };

  function update() {
    const head = prim.el.querySelector('.mlx-card-title'), unit = prim.el.querySelector('.mlx-primary-unit');
    const rowsEl = prim.el.querySelectorAll('.mlx-row'), rows0 = prim.el.querySelectorAll('.mlx-row > span:first-child');
    rowsEl[0].style.display = S.view === 'web' ? '' : 'none';
    const rows = [rows0[1], rows0[2]];
    let cap, aria;
    if (S.view === 'web') {
      const s = byK[S.sel], eats = s[5], by = eaters(S.sel), isSun = s === SUN, isDec = s === DEC;
      const role = isSun ? T.rSun : isDec ? T.rDec : T.lv[s[2]];
      head.textContent = L(T.level); unit.textContent = ''; prim.set(s[2] < 0 ? '–' : String(s[2] + 1)); ro.set('c', L(role));
      rows[0].textContent = L(T.eats); rows[1].textContent = L(T.eatenBy);
      ro.set('a', eats.length ? eats.map(k => L(byK[k][1])).join(', ') : L(isSun ? T.noFood : isDec ? T.dead : T.nothingE));
      ro.set('b', by.length ? by.map(k => L(byK[k][1])).join(', ') : L(isSun ? T.sunTo : T.nobody));
      bRem.textContent = L(S.removed.has(S.sel) ? T.back : T.remove);
      bRem.disabled = isSun || isDec;
      iHead.textContent = L(T.about) + ': ' + L(s[1]); iBody.textContent = L(INFO[S.sel][0]); iFactText.textContent = L(INFO[S.sel][1]);
      cap = S.removed.size ? summary() : T.capWeb;
      aria = L(s[1]) + ': ' + L(role);
    } else if (S.view === 'pyr') {
      const lv = levels();
      head.textContent = L(T.topE); unit.textContent = 'kJ'; prim.set(num(lv[3], lv[3] < 10 ? 1 : 0));
      rows[0].textContent = L(T.pct); rows[1].textContent = L(T.lost);
      ro.set('a', S.pct + '%'); ro.set('b', (100 - S.pct) + '%');
      cap = T.capPyr; aria = lv.map(v => num(v, 1) + ' kJ').join(', ');
    } else {
      const p = at(S.t);
      head.textContent = L(T.year); unit.textContent = ''; prim.set(num(S.t, 0));
      rows[0].textContent = L(T.preyN); rows[1].textContent = L(T.predN);
      ro.set('a', num(p[1], 0)); ro.set('b', num(p[2], 0));
      bPlay.textContent = L(S.run ? T.pause : T.play);
      cap = T.capPP; aria = L(T.year) + ' ' + num(S.t, 0) + ': ' + num(p[1], 0) + ' / ' + num(p[2], 0);
    }
    ui.setCaption(cap);
    ui.cv.el.setAttribute('aria-label', L(T.aria) + '. ' + aria + '.');
    ui.cv.draw();
  }

  function tick(dt) {
    if (S.view === 'web' && !MLX.reducedMotion) { S.flow = (S.flow + dt * 0.45) % 1; ui.cv.draw(); }
    if (S.view === 'pp' && S.run) { S.t = Math.min(40, S.t + dt * 4); if (S.t >= 40) S.run = false; update(); }
  }
  MLX.loop(ui.cv.el, tick).start();
  MLX.onTheme(() => ui.cv.draw());

  let c, ctx, spots = {}, drag = null;
  const pics = new Image(); pics.onload = () => ui.cv.draw(); pics.src = '/assets/explore/food-web-icons.webp';
  const pt = (e) => { const r = ui.cv.el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const hit = (x, y) => { const n = [...NODES].reverse().find(s => { const p = spots[s[0]]; return p && Math.hypot(x - p.x, y - p.y) <= p.r + 6; }); return n && n[0]; };
  ui.cv.el.addEventListener('pointerdown', (e) => {
    if (S.view !== 'web') return;
    const [x, y] = pt(e), k = hit(x, y); if (!k) return;
    drag = { k, dx: spots[k].x - x, dy: spots[k].y - y, x, y, on: false };
    try { ui.cv.el.setPointerCapture(e.pointerId); } catch (_) { /* pointer already gone */ }
    S.sel = k; sel.value = k; update();
  });
  ui.cv.el.addEventListener('pointermove', (e) => {
    if (S.view !== 'web') return;
    const [x, y] = pt(e);
    if (!drag) { ui.cv.el.style.cursor = hit(x, y) ? 'grab' : ''; return; }
    if (!drag.on && Math.hypot(x - drag.x, y - drag.y) < 5) return; // a small wobble is still a tap
    drag.on = true; ui.cv.el.style.cursor = 'grabbing';
    S.moved[drag.k] = [(x + drag.dx) / ui.cv.W, (y + drag.dy) / ui.cv.H]; ui.cv.draw();
  });
  ['pointerup', 'pointercancel'].forEach(t => ui.cv.el.addEventListener(t, () => { drag = null; ui.cv.el.style.cursor = ''; }));
  const pal = () => c.light ? { up: '#1f8a3e', down: '#b45309', gone: '#b91c1c', sel: '#2563eb', prey: '#1f8a3e', pred: '#c2410c', ring: ['#1f8a3e', '#2563eb', '#c2410c', '#b91c1c'], sun: '#b7791f', dec: '#7c3aed' } : { up: '#4acf6b', down: '#f5b23d', gone: '#f87171', sel: '#7cb3ff', prey: '#4acf6b', pred: '#f5a524', ring: ['#4acf6b', '#7cb3ff', '#fb923c', '#f87171'], sun: '#fbbf24', dec: '#a78bfa' };
  function draw(cx, W, H) {
    ctx = cx; c = MLX.colors(); ctx.fillStyle = c.stage; ctx.fillRect(0, 0, W, H);
    if (S.view === 'web') drawWeb(W, H); else if (S.view === 'pyr') drawPyr(W, H); else drawPP(W, H);
  }

  // a picture on a pale disc, so dark manes and horns show in every theme
  function pic(k, x, y, r) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = '#f3f1ea'; ctx.fill();
    const [i, j] = byK[k][6], z = r * 1.58;
    if (pics.complete && pics.naturalWidth) ctx.drawImage(pics, i * 160, j * 160, 160, 160, x - z / 2, y - z / 2, z, z);
  }
  const ringed = (k, x, y, r, col) => { pic(k, x, y, r); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); };

  function drawWeb(W, H) {
    const P = pal(), ef = effects(), phone = W < 640, R = phone ? 21 : 31, fs = phone ? 11 : 13;
    const top = 8, foot = phone ? 34 : 24, rowH = (H - top - foot) / 4, mx = phone ? 32 : 56;
    const ringOf = (s) => s === SUN ? P.sun : s === DEC ? P.dec : P.ring[s[2]];
    // one band per trophic level, producers at the bottom
    for (let i = 0; i < 4; i++) {
      const y = top + (3 - i) * rowH;
      if (i % 2 === 0) { ctx.fillStyle = c.lineSoft; ctx.fillRect(0, y, W, rowH); }
      text(ctx, T.rows[i], 8, y + 14, { size: 11, weight: 600, color: c.text3 });
    }
    // where each picture is: its place in the row, or where the learner dragged it
    spots = {};
    NODES.forEach(s => {
      const [k, , lv, fx, low] = s, e = ef[k], m = S.moved[k], row = Math.max(0, lv);
      const x = m ? m[0] * W : mx + fx * (W - 2 * mx), y = m ? m[1] * H : top + (3 - row) * rowH + rowH * 0.46 + (phone && low ? 12 : 0);
      const r = R * (e === 'up' ? 1.14 : e === 'down' ? 0.86 : e === 'gone' ? 0.8 : 1);
      spots[k] = { x: Math.max(R + 2, Math.min(W - R - 2, x)), y: Math.max(R + 2, Math.min(H - R - 30, y)), r };
    });
    // arrows, bent by `bend` px; the selected organism's own arrows stand out and carry moving dots
    const arrow = (from, to, o) => {
      const a = spots[from], b = spots[to], d = Math.hypot(b.x - a.x, b.y - a.y); if (d < a.r + b.r + 8) return;
      const hl = S.sel === from || S.sel === to, off = S.removed.has(from) || S.removed.has(to);
      const qx = (a.x + b.x) / 2, qy = (a.y + b.y) / 2 - (o.bend || 0);
      const cut = (p, r) => { const l = Math.hypot(qx - p.x, qy - p.y) || 1; return [p.x + (qx - p.x) / l * r, p.y + (qy - p.y) / l * r]; };
      const [x1, y1] = cut(a, a.r + 2), [x2, y2] = cut(b, b.r + 4), col = hl && !off ? o.col : c.lineHard;
      ctx.save(); ctx.globalAlpha = off ? 0.25 : hl ? 1 : 0.7;
      ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = hl && !off ? 2.4 : 1.2; if (o.dash) ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(qx, qy, x2, y2); ctx.stroke(); ctx.setLineDash([]);
      const g = Math.atan2(y2 - qy, x2 - qx), q = hl ? 10 : 8;
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - q * Math.cos(g - 0.4), y2 - q * Math.sin(g - 0.4)); ctx.lineTo(x2 - q * Math.cos(g + 0.4), y2 - q * Math.sin(g + 0.4)); ctx.closePath(); ctx.fill();
      if (hl && !off && !o.dash && !MLX.reducedMotion) [0, 0.5].forEach(z => {
        const t = (S.flow + z) % 1, u = 1 - t;
        ctx.beginPath(); ctx.arc(u * u * x1 + 2 * u * t * qx + t * t * x2, u * u * y1 + 2 * u * t * qy + t * t * y2, phone ? 3 : 4, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();
    };
    arrow('sun', 'grass', { col: P.sun }); arrow('sun', 'acacia', { col: P.sun, bend: phone ? 62 : 84 });
    arrow('decomp', 'acacia', { col: P.dec, dash: true }); arrow('decomp', 'grass', { col: P.dec, dash: true, bend: phone ? 62 : 84 });
    SP.forEach(s => s[5].forEach(f => arrow(f, s[0], { col: ringOf(byK[f]) })));
    if (S.sel === 'decomp') SP.forEach(s => { if (s[2] > 0) arrow(s[0], 'decomp', { col: P.dec, dash: true }); });
    else if (byK[S.sel][2] > 0) arrow(S.sel, 'decomp', { col: P.dec, dash: true, bend: S.sel === 'lion' ? -70 : S.sel === 'eagle' ? 90 : 0 });
    const near = (k) => k === S.sel || byK[S.sel][5].includes(k) || byK[k][5].includes(S.sel);
    const label = (s, x, y, o) => { // name with a halo, so arrows do not run through it
      ctx.save(); ctx.lineJoin = 'round'; ctx.lineWidth = 4; ctx.strokeStyle = c.stage; ctx.font = o.weight + ' ' + o.size + 'px "Cabinet Grotesk", sans-serif'; ctx.textAlign = 'center';
      const w = ctx.measureText(L(s)).width / 2, lx = Math.max(w + 3, Math.min(W - w - 3, x)); ctx.strokeText(L(s), lx, y); ctx.restore();
      text(ctx, s, lx, y, Object.assign({ align: 'center' }, o));
    };
    NODES.forEach(s => {
      const k = s[0], p = spots[k], e = ef[k], rem = e === 'removed', on = S.sel === k;
      ctx.save(); ctx.globalAlpha = rem ? 0.3 : e === 'gone' ? 0.5 : 1;
      pic(k, p.x, p.y, p.r);
      ctx.strokeStyle = ringOf(s); ctx.lineWidth = on ? 4 : near(k) ? 3 : 2; if (rem) ctx.setLineDash([4, 3]); ctx.stroke(); ctx.restore();
      if (on) { ctx.strokeStyle = c.ink; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(p.x, p.y, p.r + 4, 0, Math.PI * 2); ctx.stroke(); }
      const short = phone ? L(s[1]).replace(/ \(.*/, '') : s[1];
      label(short, p.x, p.y + R + fs + 5, { size: fs, weight: on ? 800 : 600, color: rem ? c.text3 : c.ink });
      if (e) label(L(T[phone && e === 'gone' ? 'goneS' : e]) + (e === 'up' ? ' ↑' : e === 'down' ? ' ↓' : ''), p.x, p.y + R + 2 * fs + 6, { size: 11, weight: 700, color: e === 'up' ? P.up : e === 'down' ? P.down : e === 'gone' ? P.gone : c.text3 });
    });
    text(ctx, T.arrow, 8, H - (phone ? 19 : 6), { size: 11, color: c.text3 });
    text(ctx, T.dash, phone ? 8 : W - 8, H - 6, { size: 11, align: phone ? 'left' : 'right', color: c.text3 });
  }

  function drawPyr(W, H) {
    const lv = levels(), cx = W / 2, top = 24, bot = H - 30, n = 4, lh = (bot - top) / n;
    const cols = c.light ? ['#86efac', '#fde68a', '#fdba74', '#fca5a5'] : ['#166534', '#854d0e', '#9a3412', '#991b1b'];
    const maxW = Math.min(W - 30, 560);
    for (let i = 0; i < n; i++) {
      const w = maxW * (1 - i * 0.22), y = bot - (i + 1) * lh;
      ctx.fillStyle = cols[i]; ctx.fillRect(cx - w / 2, y + 2, w, lh - 4);
      text(ctx, T.pl[i], cx, y + lh / 2 - 2, { size: W < 640 ? 11 : 13, weight: 600, align: 'center', color: c.light ? '#16181d' : '#f2f5f9' });
      // the picture stands left of the bar, or left of the name where the name is wider than the bar
      const r = W < 640 ? 17 : 26, half = Math.max(w, ctx.measureText(L(T.pl[i])).width) / 2;
      ringed(['grass', 'impala', 'cheetah', 'eagle'][i], Math.max(r + 3, cx - half - r - 6), y + lh / 2, r, pal().ring[i]);
      text(ctx, num(lv[i], lv[i] < 10 ? 1 : 0) + ' kJ', cx, y + lh / 2 + 15, { size: 12, mono: true, weight: 700, align: 'center', color: c.light ? '#16181d' : '#f2f5f9' });
      if (i < n - 1 && W >= 520) {
        const xr = cx + w / 2 - 4;
        text(ctx, '→ ' + num(lv[i] - lv[i + 1], lv[i] < 100 ? 1 : 0) + ' kJ ' + (MLX.af ? 'hitte' : 'heat'), Math.min(W - 6, xr + 6 + 0), y + 4, { size: 11, align: 'right', color: c.text3 });
      }
    }
    text(ctx, L(T.sun) + ' → ', cx - maxW / 2, bot + 18, { size: 12, color: c.warn });
    text(ctx, T.notScale, W - 10, bot + 18, { size: 11, align: 'right', color: c.text3 });
  }

  function drawPP(W, H) {
    const P = pal(), pts = solve(), maxN = Math.ceil(Math.max(...pts.map(p => Math.max(p[1], p[2]))) * 1.1 / 10) * 10;
    const { X, Y, box } = MLX.axes(ctx, { x0: 8, y0: 8, w: W - 16, h: H - 16, xMin: 0, xMax: 40, yMin: 0, yMax: maxN, xTitle: L(T.years), yTitle: L(T.number) });
    const x1 = box.x1, y0 = box.y0;
    [[1, P.prey, T.preyN], [2, P.pred, T.predN]].forEach(([k, col, lab], j) => {
      ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.beginPath();
      pts.forEach((p, i) => { if (p[0] > S.t + 1e-9) return; i ? ctx.lineTo(X(p[0]), Y(p[k])) : ctx.moveTo(X(p[0]), Y(p[k])); });
      ctx.stroke();
      const p = at(S.t); ringed(j ? 'cheetah' : 'impala', X(p[0]), Y(p[k]), W < 640 ? 13 : 17, col); ctx.fillStyle = col;
      ctx.fillRect(x1 - 120, y0 + 4 + j * 18, 14, 3); text(ctx, lab, x1 - 100, y0 + 10 + j * 18, { size: 12, color: c.text2 });
    });
  }

  show();
  window.FoodWeb = { set: (o) => { Object.assign(S, o); show(); }, effects, levels, at, frames: (n) => { for (let i = 0; i < n; i++) tick(1 / 60); }, state: S };
});
