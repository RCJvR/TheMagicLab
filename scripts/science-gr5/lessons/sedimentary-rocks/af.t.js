{
  intro: 'Drie simulasies, een vir elke deel van die les. Speel hulle in volgorde, of spring na die een wat jy nodig het.',
  next: 'Volgende', back: 'Terug', again: 'Speel weer', right: 'Reg!', notQuite: 'Nie heeltemal nie.', restart: 'Begin weer', check: 'Kontroleer',
  rn: { shale: 'Skalie', sandstone: 'Sandsteen', limestone: 'Kalksteen' },
  // Sim 1
  s1tag: 'Verken 1 · Hoe sedimentêre gesteente vorm', s1title: 'Rots word Gemaak',
  s1how: 'Stap deur die vyf stadiums. Kyk waar die modder en sand vandaan kom en waar dit eindig.',
  s1predict: '<strong>Voorspel eers:</strong> Watter laag sedimentêre gesteente is die oudste: die boonste of die onderste een? <strong>Toets dit dan:</strong> kyk hoe die lae opbou.',
  s1aria: '’n Berg, ’n rivier en die see. Sand en modder spoel in die see en gaan lê in lae wat tot rots verhard.',
  stepOf: n => `Stap ${n} van 5`,
  oldest: 'oudste', youngest: 'jongste', squeeze: 'Gewig van die lae druk saam', sedRock: 'Sedimentêre gesteente',
  steps: [
    { name: '1. Breek af', say: '<b>Stap 1:</b> Son, reën, ys en plantwortels breek die rotse van die berg stadig in klein korrels.' },
    { name: '2. Beweeg', say: '<b>Stap 2:</b> Riviere (en die wind) dra die modder en sand weg, af na die see.' },
    { name: '3. Gaan lê', say: '<b>Stap 3:</b> In die stil water van die see sink die modder en sand en gaan lê op die bodem. Dit word <b>deponering</b> genoem.' },
    { name: '4. Stapel op', say: '<b>Stap 4:</b> Oor duisende jare gaan lê nuwe lae bo-op die ouer lae. Die onderste laag is die oudste.' },
    { name: '5. Verhard', say: '<b>Stap 5:</b> Die gewig van al die lae bo druk die lae onder saam. Ná <b>miljoene jare</b> verhard hulle tot <b>sedimentêre gesteente</b>, en die lae is steeds sigbaar.' }
  ],
  // Sim 2
  s2tag: 'Verken 2 · Skalie, sandsteen en kalksteen', s2title: 'Rotsspeurder',
  s2how: 'Drie raaiselrotse: A, B en C. Kies ’n monster, doen die toetse, en gee dan die rots se naam.',
  s2predict: '<strong>Voorspel eers:</strong> Watter rots sal bruis as jy asyn daarop drup? <strong>Toets dit dan:</strong> doen die asyntoets op elke monster.',
  s2aria: '’n Raaiselrotsmonster om te toets en te identifiseer',
  s2sample: 'Monster', s2test: 'Toetse', s2name: 'Hierdie rots is…', sample: 'Monster',
  test: { look: 'Kyk met ’n vergrootglas', feel: 'Voel daaraan', vinegar: 'Drup asyn' },
  obs: {
    shale: { look: 'Donkergrys met baie, baie dun lae. Jy kan nie aparte korrels sien nie.', feel: 'Glad. Dit splyt maklik in dun, plat plate.', vinegar: 'Niks gebeur nie. Dit bruis nie.' },
    sandstone: { look: 'Geelbruin. Jy kan baie klein sandkorrels sien wat aan mekaar vassit, en ’n paar lae.', feel: 'Grof en korrelrig, soos skuurpapier. ’n Paar korrels vryf af.', vinegar: 'Niks gebeur nie. Dit bruis nie.' },
    limestone: { look: 'Bleek roomkleurig met dowwe lae. Jy kan klein skulpfossiele daarin sien!', feel: 'Taamlik glad en nogal sag.', vinegar: 'Dit <b>bruis</b>! Gasborrels vorm waar die asyn die rots raak.' }
  },
  fizzWord: 'bruis bruis!',
  s2start: 'Begin met <b>Monster A</b>. Doen ’n toets of twee, en kies dan ’n naam.',
  pickTest: 'Doen ’n toets op hierdie monster.',
  yes: k => `Ja! Dit is <b>${k}</b>. Probeer nou ’n ander monster.`,
  no: k => `Dit is nie ${k} nie. Doen nog ’n toets en kyk weer.`,
  already: k => `Jy het hierdie een al geïdentifiseer: <b>${k}</b>.`,
  allSolved: '<b>Saak opgelos!</b> Skalie het dun lae en splyt in plate, sandsteen is korrelrig met sandkorrels, en kalksteen bruis met asyn.',
  solved: n => `${n} van 3 geïdentifiseer`,
  // Sim 3
  s3tag: 'Verken 3 · Lae en gebruike', s3title: 'Lees die Krans',
  s3how: 'Tik op die lae van die krans van die oudste tot die jongste. Beantwoord dan die vrae oor hoe ons die rotse gebruik.',
  s3predict: '<strong>Voorspel eers:</strong> Op watter laag sal jy eerste tik? <strong>Toets dit dan:</strong> tik op die lae.',
  s3aria: '’n Krans met vyf lae sedimentêre gesteente',
  tapOldest: 'Tik op die lae: oudste eerste', cliffDone: 'Oudste onder, jongste bo',
  orderQ: 'Tik op die lae van die krans, en begin by die oudste.',
  s3start: 'Watter laag het eerste gaan lê? Tik daarop.',
  notOldest: 'Nog nie. Onthou: die laag wat eerste gaan lê het, is <b>onder</b>, onder al die ander.',
  layerOk: (n, k) => `Laag ${n}: ${k}. Nou die volgende oudste een.`,
  orderDone: '<b>Mooi so!</b> Die onderste laag is die oudste en die boonste laag is die jongste. Kyk: die kalksteen het skulpfossiele in.',
  useQ: (n, q) => `Vraag ${n}: ${q}`,
  uses: [
    { q: 'Watter rots word gebruik om sement te maak?', a: 'limestone', why: 'Reg: kalksteen word verhit en fyngemaal om <b>sement</b> te maak.' },
    { q: 'Watter rots word in blokke vir geboue gesny, soos die Uniegebou?', a: 'sandstone', why: 'Reg: <b>sandsteen</b>blokke word vir geboue en mure gebruik.' },
    { q: 'Watter rots word fyngemaal en gebak om stene te maak?', a: 'shale', why: 'Reg: <b>skalie</b> word gebruik om stene en teëls vir geboue te maak.' }
  ],
  tryAgainUse: 'Nie daardie een nie. Kyk terug na die les en probeer weer.',
  allDoneQ: 'Klaar! Kalksteen maak sement; sandsteen en skalie word in geboue gebruik.',
  usesScore: (n, m) => `${n} van ${m} beantwoord`
}
