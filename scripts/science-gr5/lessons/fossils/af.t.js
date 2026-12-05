{
  intro: 'Drie simulasies, een vir elke deel van die les. Speel hulle in volgorde, of spring na die een wat jy nodig het.',
  next: 'Volgende', back: 'Terug', again: 'Speel weer', right: 'Reg!', notQuite: 'Nie heeltemal nie.', restart: 'Begin weer', check: 'Kontroleer',
  // Sim 1
  s1tag: 'Verken 1 · Hoe ’n fossiel vorm', s1title: 'Fossielmaker',
  s1how: 'Stap deur die vyf stadiums om te sien hoe ’n vis wat lank gelede doodgegaan het, ’n fossiel in rots geword het.',
  s1predict: '<strong>Voorspel eers:</strong> Watter dele van die vis dink jy sal ’n fossiel word: die sagte dele of die harde dele? <strong>Toets dit dan:</strong> stap deur.',
  s1aria: '’n Vis gaan dood en sink na die seebodem, word in lae modder en sand begrawe, word klip en word later deur wetenskaplikes gevind',
  stepOf: n => `Stap ${n} van 5`,
  millions: 'Miljoene jare gaan verby…', found: '’n Paleontoloog vind die fossiel!',
  steps: [
    { name: '1. ’n Vis gaan dood', say: '<b>Stap 1:</b> Lank gelede gaan ’n vis dood en sink na die bodem van die see.' },
    { name: '2. Sagte dele verrot', say: '<b>Stap 2:</b> Die sagte dele van sy liggaam verrot of word opgevreet. Die <b>harde dele</b>, die bene, bly op die seebodem agter.' },
    { name: '3. Begrawe', say: '<b>Stap 3:</b> Modder en sand gaan bo-op lê en bedek die bene vinnig, sodat hulle beskerm word.' },
    { name: '4. Word klip', say: '<b>Stap 4:</b> Nog lae stapel op. Oor <b>miljoene jare</b> verhard die lae tot sedimentêre gesteente, en minerale uit die water verander die bene stadig in klip.' },
    { name: '5. Gevind!', say: '<b>Stap 5:</b> Baie later is die see weg, en wind en reën slyt die rots weg. Die fossiel kom bloot, en ’n paleontoloog grawe dit versigtig uit. Dit is ’n rekord van lewe lank gelede.' }
  ],
  // Sim 2
  s2tag: 'Verken 2 · Liggaams- en spoorfossiele', s2title: 'Liggaam of Spoor?',
  s2how: 'Is elke fossiel deel van ’n liggaam, of ’n spoor wat ’n dier agtergelaat het? Sorteer hulle.',
  s2predict: '<strong>Voorspel eers:</strong> Is ’n dinosourusvoetspoor ’n liggaamsfossiel of ’n spoorfossiel? <strong>Toets dit dan:</strong> sorteer die kaarte.',
  bodyBin: 'Liggaamsfossiel<small>harde liggaamsdele</small>', traceBin: 'Spoorfossiel<small>tekens agtergelaat</small>',
  ask: 'Liggaamsfossiel of spoorfossiel?',
  obj: { bone: '’n Fossielbeen', 'sharp-teeth': 'Fossiel-haaitande', 'snail-shell': '’n Fossielskulp', 'dry-leaf': '’n Fossielblaar', fish: '’n Fossiel-visgeraamte', 'paw-prints': 'Fossielvoetspore', 'nest-eggs': 'Fossieleiers in ’n nes', earthworm: 'Fossiel-wurmgange' },
  why: {
    bone: 'Bene is harde liggaamsdele: ’n <b>liggaamsfossiel</b>.',
    'sharp-teeth': 'Tande is die hardste deel van ’n dier en word dikwels <b>liggaamsfossiele</b>.',
    'snail-shell': '’n Skulp is ’n harde liggaamsdeel: ’n <b>liggaamsfossiel</b>.',
    'dry-leaf': 'Blare, stingels en sade van plante kan <b>liggaamsfossiele</b> word.',
    fish: 'Die geraamte is deel van die vis se liggaam: ’n <b>liggaamsfossiel</b>.',
    'paw-prints': '’n Voetspoor is ’n teken wat die dier agtergelaat het, nie deel van sy liggaam nie: ’n <b>spoorfossiel</b>.',
    'nest-eggs': 'Neste en eiers wys hoe diere geleef en gebroei het. KABV tel hulle as <b>spoorfossiele</b>.',
    earthworm: 'Die gang is ’n tonnel wat die dier gegrawe het, nie deel van sy liggaam nie: ’n <b>spoorfossiel</b>.'
  },
  end: (p, n) => `Jy het ${p} uit ${n} reg gesorteer!`, endTip: 'Liggaamsfossiele kom van harde liggaamsdele; spoorfossiele is tekens wat diere agtergelaat het. Druk <b>Speel weer</b> om weer te probeer.',
  // Sim 3
  s3tag: 'Verken 3 · Suid-Afrika se fossiele', s3title: 'Fossielkaart van Suid-Afrika',
  s3how: 'Tik op elke genommerde kolletjie op die kaart om oor ’n belangrike fossielterrein te lees.',
  s3predict: '<strong>Voorspel eers:</strong> Waar dink jy is die Wieg van die Mensdom? <strong>Toets dit dan:</strong> tik op die kolletjies.',
  s3aria: '’n Eenvoudige kaart van Suid-Afrika met ses fossielterreine gemerk',
  mapNote: 'Vereenvoudigde kaart, nie volgens skaal nie.',
  saName: 'SUID-AFRIKA', lesotho: 'Lesotho', ocean: 'Indiese Oseaan',
  cardStart: 'Tik op ’n kolletjie op die kaart om te lees oor die fossiele wat daar gevind is.',
  s3start: 'Ses beroemde fossielterreine is op die kaart gemerk. Tik op almal.',
  keepGoing: n => `Nog ${n} terrein${n > 1 ? 'e' : ''} om te verken.`,
  allSeen: '<b>Jy het al ses terreine besoek!</b> Suid-Afrika het fossiele van vroeë mense, dinosourusse, reptiele ouer as die dinosourusse, en selfs ’n "lewende fossiel"-vis.',
  seen: (n, m) => `${n} van ${m} terreine verken`,
  site: {
    cradle: { name: 'Wieg van die Mensdom', age: 'Meer as 2 miljoen jaar oud', txt: 'Grotte naby Johannesburg, soos Sterkfontein, waar baie fossiele van vroeë mense gevind is. Hulle sluit in <b>Mrs Ples</b> (’n skedel wat in 1947 gevind is), <b>Little Foot</b> (’n amper volledige geraamte) en <i>Homo naledi</i>. Dit is ’n Wêrelderfenisgebied.' },
    taung: { name: 'Taung', age: 'Omtrent 2,8 miljoen jaar oud', txt: 'In 1924 is die skedel van ’n jong kind hier in Noordwes gevind. Die <b>Taung-kind</b> was die eerste fossiel van sy soort wat ooit gevind is, en dit het gewys dat Afrika baie belangrik is in die storie van vroeë mense.' },
    golden: { name: 'Golden Gate-hoogland', age: 'Omtrent 190 miljoen jaar oud', txt: 'In die Vrystaat het wetenskaplikes neste en eiers van die dinosourus <b><i>Massospondylus</i></b> gevind, sommige met klein babatjies nog binne-in. Dit was ’n planteter van omtrent 5 m lank.' },
    karoo: { name: 'Die Karoo', age: 'Omtrent 250 miljoen jaar oud', txt: 'Die rotse van die Karoo bevat fossiele van reptiele wat selfs voor die dinosourusse geleef het, sommige met kenmerke soos dié van soogdiere. Jy kan hulle by die fossielsentrum in Nieu-Bethesda sien.' },
    east: { name: 'Oos-Londen: die selakant', age: 'Fossiele meer as 300 miljoen jaar oud', txt: 'Wetenskaplikes het die <b>selakant</b> net uit fossiele geken en gedink dit het saam met die dinosourusse uitgesterf. Toe vang ’n visser in 1938 ’n lewende een naby Oos-Londen! Museumkurator Marjorie Courtenay-Latimer het gesien hoe spesiaal dit is. Dit lyk baie soos sy fossielfamilie.' },
    west: { name: 'Weskus-fossielpark', age: 'Omtrent 5 miljoen jaar oud', txt: 'Naby Langebaan in die Wes-Kaap. Duisende fossiele van diere wat lank gelede hier geleef het, is gevind, insluitend bere, sabeltandkatte en kortnekkameelperde.' }
  }
}
