// Memory Mirror flashcards for Grade 6 Natural Sciences & Technology (Science Sage gr6), one deck per lesson, EN + AF.
// Run: node scripts/science-gr6/flashcards.js
// Writes assets/memory-mirror/science-sage-gr6-<strand>.json (one group per lesson folder, so assets/lesson-toc.js shows
// "Revise with flashcards" on each lesson) and adds the groups to assets/memory-mirror/manifest.json.
// Cards follow the lesson wording (scripts/science-gr6/lessons). Card: [q EN, a EN, q AF, a AF].
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', '..', 'assets', 'memory-mirror');
const STRANDS = {
  life: { en: 'Life and Living', af: 'Lewe en Lewende Dinge' },
  matter: { en: 'Matter and Materials', af: 'Materie en Materiale' },
  processing: { en: 'Processing', af: 'Prosessering' },
  energy: { en: 'Energy and Change', af: 'Energie en Verandering' },
  systems: { en: 'Systems and Control', af: 'Stelsels en Beheer' },
  earth: { en: 'Planet Earth and Beyond', af: 'Planeet Aarde en die Ruimte' }
};
const G = {}; Object.keys(STRANDS).forEach(k => { G[k] = []; });
let n = 0;
const deck = (strand, slug, en, af, term, cards) => {
  n++;
  cards.forEach((c, i) => { if (c.length !== 4 || c.some(x => !x)) throw new Error(slug + ' card ' + (i + 1)); });
  G[strand].push({ lesson: slug, title: { en, af }, term, papers: [], cards: cards.map((c, i) => ({ id: 'g6ns' + n + '-' + String(i + 1).padStart(2, '0'), q: c[0], a: c[1], qAf: c[2], aAf: c[3] })) });
};

/* ── Term 1 ── */
deck('life', 'photosynthesis', 'Photosynthesis', 'Fotosintese', 1, [
  ['What is photosynthesis?', 'The process in which plants use the energy of sunlight to make their own food (glucose).', 'Wat is fotosintese?', 'Die proses waarin plante die energie van sonlig gebruik om hul eie kos (glukose) te maak.'],
  ['What goes into a leaf for photosynthesis?', 'Carbon dioxide, water and sunlight energy.', 'Wat gaan vir fotosintese in ’n blaar in?', 'Koolstofdioksied, water en sonligenergie.'],
  ['What comes out of photosynthesis?', 'Glucose and oxygen.', 'Wat kom uit fotosintese?', 'Glukose en suurstof.'],
  ['What is chlorophyll?', 'The green colouring in leaves that catches the energy of sunlight.', 'Wat is chlorofil?', 'Die groen kleurstof in blare wat die energie van sonlig vang.'],
  ['How does water get to the leaves?', 'The roots take it in, and the stem carries it up to the leaves.', 'Hoe kom water by die blare?', 'Die wortels neem dit op, en die stingel vervoer dit op na die blare.'],
  ['What do plants change some of their glucose into, and where do they store it?', 'Into starch. They store it in leaves, stems, roots, flowers, fruits and seeds.', 'Waarin verander plante van hul glukose, en waar berg hulle dit?', 'In stysel. Hulle berg dit in blare, stingels, wortels, blomme, vrugte en sade.'],
  ['How do you test a food for starch?', 'Put iodine solution on it. It turns blue-black if there is starch.', 'Hoe toets jy kos vir stysel?', 'Drup jodiumoplossing daarop. Dit word blouswart as daar stysel is.'],
  ['Give two differences between glucose and starch.', 'Glucose is sweet and dissolves easily. Starch is not sweet and does not dissolve in cold water.', 'Gee twee verskille tussen glukose en stysel.', 'Glukose is soet en los maklik op. Stysel is nie soet nie en los nie in koue water op nie.'],
  ['How do plants and animals help each other with gases?', 'Plants give off oxygen that animals breathe in. Animals breathe out carbon dioxide that plants use.', 'Hoe help plante en diere mekaar met gasse?', 'Plante gee suurstof af wat diere inasem. Diere asem koolstofdioksied uit wat plante gebruik.'],
  ['Why is there no photosynthesis in the dark?', 'Because plants need the energy of light for it.', 'Hoekom is daar geen fotosintese in die donker nie?', 'Omdat plante die energie van lig daarvoor nodig het.']
]);
deck('life', 'nutrients-in-food', 'Nutrients in food', 'Voedingstowwe in kos', 1, [
  ['What are nutrients?', 'The substances in food that your body needs.', 'Wat is voedingstowwe?', 'Die stowwe in kos wat jou liggaam nodig het.'],
  ['Name the four food groups.', 'Carbohydrates, proteins, fats and oils, and vitamins and minerals.', 'Noem die vier voedselgroepe.', 'Koolhidrate, proteïene, vette en olies, en vitamiene en minerale.'],
  ['What does the body use carbohydrates for? Give two examples.', 'For energy. Examples: bread, mealie meal, potato, rice, pasta, sugar (any two).', 'Waarvoor gebruik die liggaam koolhidrate? Gee twee voorbeelde.', 'Vir energie. Voorbeelde: brood, mieliemeel, aartappel, rys, pasta, suiker (enige twee).'],
  ['What does the body use proteins for? Give two examples.', 'For growth and repair. Examples: eggs, beans, meat, fish, cheese (any two).', 'Waarvoor gebruik die liggaam proteïene? Gee twee voorbeelde.', 'Vir groei en herstel. Voorbeelde: eiers, bone, vleis, vis, kaas (enige twee).'],
  ['What do fats and oils do in the body?', 'They store energy, keep the body warm, and protect nerves and organs.', 'Wat doen vette en olies in die liggaam?', 'Hulle berg energie, hou die liggaam warm, en beskerm senuwees en organe.'],
  ['What do vitamins and minerals do?', 'They keep bones, teeth and the immune system healthy.', 'Wat doen vitamiene en minerale?', 'Hulle hou bene, tande en die immuunstelsel gesond.'],
  ['What does your immune system do?', 'It fights germs.', 'Wat doen jou immuunstelsel?', 'Dit beveg kieme.'],
  ['Why do we call an egg a protein food if it also contains fat and vitamins?', 'We group a food by its main nutrient. Most natural foods contain a mixture of nutrients.', 'Hoekom noem ons ’n eier ’n proteïenkos as dit ook vet en vitamiene bevat?', 'Ons groepeer ’n kos volgens sy vernaamste voedingstof. Die meeste natuurlike kosse bevat ’n mengsel van voedingstowwe.'],
  ['What do preservatives do?', 'They make food last longer.', 'Wat doen preserveermiddels?', 'Hulle laat kos langer hou.'],
  ['Which ingredient comes first on a food label?', 'The ingredient there is most of.', 'Watter bestanddeel staan eerste op ’n voedseletiket?', 'Die bestanddeel waarvan daar die meeste is.']
]);
deck('life', 'nutrition', 'Nutrition', 'Voeding', 1, [
  ['What is a diet?', 'The selection of foods you eat every day.', 'Wat is ’n dieet?', 'Die verskeidenheid kosse wat jy elke dag eet.'],
  ['What is a balanced diet?', 'Enough food from all four nutrient groups, with water and fibre.', 'Wat is ’n gebalanseerde dieet?', 'Genoeg kos uit al vier voedingstofgroepe, met water en vesel.'],
  ['Why do we need water?', 'It carries nutrients around the body and helps to cool us down.', 'Hoekom het ons water nodig?', 'Dit vervoer voedingstowwe deur die liggaam en help om ons af te koel.'],
  ['What is fibre, and what does it do?', 'The part of plants that we cannot digest. It helps food and waste to move through the intestines.', 'Wat is vesel, en wat doen dit?', 'Die deel van plante wat ons nie kan verteer nie. Dit help kos en afval om deur die derms te beweeg.'],
  ['Name two foods with fibre and two without.', 'With: fruit, vegetables, beans, brown bread. Without: meat, eggs, cheese.', 'Noem twee kosse met vesel en twee daarsonder.', 'Met: vrugte, groente, bone, bruinbrood. Daarsonder: vleis, eiers, kaas.'],
  ['How does sugar cause tooth decay?', 'Germs in the mouth use sugar to make acid, which damages teeth.', 'Hoe veroorsaak suiker tandbederf?', 'Kieme in die mond gebruik suiker om suur te maak, wat tande beskadig.'],
  ['What is a deficiency disease?', 'An illness that you get because you have too little of a nutrient.', 'Wat is ’n gebreksiekte?', '’n Siekte wat jy kry omdat jy te min van ’n voedingstof inkry.'],
  ['Too little vitamin C causes …? Name a sign.', 'Scurvy. Gums bleed and wounds heal slowly.', 'Te min vitamien C veroorsaak …? Noem ’n teken.', 'Skeurbuik. Tandvleis bloei en wonde genees stadig.'],
  ['What causes rickets, and what happens to the bones?', 'Too little vitamin D or calcium. The bones are soft and bend.', 'Wat veroorsaak ragitis, en wat gebeur met die bene?', 'Te min vitamien D of kalsium. Die bene is sag en buig.'],
  ['Which nutrient is often too low in a person with anaemia?', 'Iron. The person is pale and tired.', 'Van watter voedingstof het ’n mens met bloedarmoede dikwels te min?', 'Yster. Die persoon is bleek en moeg.']
]);
deck('processing', 'food-processing', 'Food processing', 'Voedselprosessering', 1, [
  ['What does it mean to process food?', 'To change it before we eat it.', 'Wat beteken dit om kos te prosesseer?', 'Om dit te verander voordat ons dit eet.'],
  ['Give three reasons why we process food.', 'To make it edible, to make it last longer, and to improve its nutrient value.', 'Gee drie redes hoekom ons kos prosesseer.', 'Om dit eetbaar te maak, om dit langer te laat hou, en om sy voedingswaarde te verbeter.'],
  ['What does “edible” mean?', 'We can eat it safely.', 'Wat beteken “eetbaar”?', 'Ons kan dit veilig eet.'],
  ['Why does food spoil?', 'Microorganisms grow in it. They need water and warmth.', 'Hoekom bederf kos?', 'Mikroörganismes groei daarin. Hulle het water en warmte nodig.'],
  ['How does drying preserve food?', 'It takes out the water that microorganisms need.', 'Hoe preserveer droging kos?', 'Dit haal die water uit wat mikroörganismes nodig het.'],
  ['How does freezing preserve food?', 'It is too cold for germs to grow.', 'Hoe preserveer bevriesing kos?', 'Dit is te koud vir kieme om te groei.'],
  ['What does salt do to biltong?', 'It draws water out of the meat.', 'Wat doen sout aan biltong?', 'Dit trek water uit die vleis.'],
  ['What is fermenting? Give an example.', 'Helpful microorganisms change the food. Examples: amasi, yoghurt, mahewu.', 'Wat is fermentering? Gee ’n voorbeeld.', 'Nuttige mikroörganismes verander die kos. Voorbeelde: amasi, jogurt, mahewu.'],
  ['What can food lose during processing?', 'Some of its nutrients, for example vitamin C in vegetables that are boiled for a long time.', 'Wat kan kos tydens prosessering verloor?', 'Van sy voedingstowwe, byvoorbeeld vitamien C in groente wat lank gekook word.'],
  ['Why do you dip apple rings in lemon juice before drying them?', 'So that they do not turn brown.', 'Hoekom doop jy appelringe in suurlemoensap voordat jy dit droog?', 'Sodat hulle nie bruin word nie.']
]);
deck('life', 'ecosystems-food-webs', 'Ecosystems and food webs', 'Ekosisteme en voedselwebbe', 1, [
  ['What is an ecosystem?', 'An area where living and non-living things depend on each other.', 'Wat is ’n ekosisteem?', '’n Gebied waar lewende en nie-lewende dinge van mekaar afhanklik is.'],
  ['Name four non-living things in an ecosystem.', 'Air, water, sunlight and soil.', 'Noem vier nie-lewende dinge in ’n ekosisteem.', 'Lug, water, sonlig en grond.'],
  ['Name four kinds of ecosystem in South Africa.', 'Rivers, mountains, sea, rocky shores, ponds, wetlands, grasslands, forests, deserts (any four).', 'Noem vier soorte ekosisteme in Suid-Afrika.', 'Riviere, berge, see, rotsagtige kuste, damme, vleilande, grasvelde, woude, woestyne (enige vier).'],
  ['What is biodiversity?', 'Many different kinds of plants, animals and habitats.', 'Wat is biodiversiteit?', 'Baie verskillende soorte plante, diere en habitatte.'],
  ['What are producers?', 'Plants. They make their own food by photosynthesis.', 'Wat is produsente?', 'Plante. Hulle maak hul eie kos deur fotosintese.'],
  ['What do herbivores, carnivores and omnivores eat?', 'Herbivores eat plants, carnivores eat animals, and omnivores eat both.', 'Wat eet herbivore, karnivore en omnivore?', 'Herbivore eet plante, karnivore eet diere, en omnivore eet albei.'],
  ['What do decomposers do?', 'They break down dead plants and animals and return nutrients to the soil.', 'Wat doen ontbinders?', 'Hulle breek dooie plante en diere af en gee voedingstowwe aan die grond terug.'],
  ['What does the arrow in a food web mean?', '“Is eaten by”. It points the way the energy goes.', 'Wat beteken die pyl in ’n voedselweb?', '“Word geëet deur”. Dit wys waarheen die energie gaan.'],
  ['What is the difference between a food chain and a food web?', 'A food chain shows only one path. A food web joins many food chains.', 'Wat is die verskil tussen ’n voedselketting en ’n voedselweb?', '’n Voedselketting wys net een pad. ’n Voedselweb verbind baie voedselkettings.'],
  ['Name three threats to an ecosystem.', 'Litter, dirty water, fires, invasive alien plants, cutting down trees (any three).', 'Noem drie bedreigings vir ’n ekosisteem.', 'Rommel, vuil water, brande, uitheemse indringerplante, bome wat afgekap word (enige drie).']
]);
/* ── Term 2 ── */
deck('matter', 'solids-liquids-gases', 'Solids, liquids and gases', 'Vaste stowwe, vloeistowwe en gasse', 2, [
  ['What is matter?', 'Anything that takes up space and has mass.', 'Wat is materie?', 'Enigiets wat ruimte opneem en massa het.'],
  ['What is all matter made of?', 'Tiny particles that are far too small to see.', 'Waaruit bestaan alle materie?', 'Klein deeltjies wat heeltemal te klein is om te sien.'],
  ['How are the particles in a solid arranged, and how do they move?', 'Closely packed in a regular pattern. They vibrate in one place.', 'Hoe is die deeltjies in ’n vaste stof gerangskik, en hoe beweeg hulle?', 'Dig gepak in ’n reëlmatige patroon. Hulle vibreer op een plek.'],
  ['How are the particles in a liquid arranged, and how do they move?', 'Closely packed with no fixed pattern. They move around each other.', 'Hoe is die deeltjies in ’n vloeistof gerangskik, en hoe beweeg hulle?', 'Dig gepak sonder ’n vaste patroon. Hulle beweeg om mekaar.'],
  ['How are the particles in a gas arranged, and how do they move?', 'Far apart with no pattern. They move fast in all directions.', 'Hoe is die deeltjies in ’n gas gerangskik, en hoe beweeg hulle?', 'Ver uitmekaar sonder ’n patroon. Hulle beweeg vinnig in alle rigtings.'],
  ['What does “vibrate” mean?', 'To shake to and fro.', 'Wat beteken “vibreer”?', 'Om heen en weer te tril.'],
  ['What happens to the particles when ice melts?', 'The particles stay the same. Only their arrangement and movement change.', 'Wat gebeur met die deeltjies wanneer ys smelt?', 'Die deeltjies bly dieselfde. Net hul rangskikking en beweging verander.'],
  ['Which state keeps its own shape, and which one fills the whole container?', 'A solid keeps its own shape. A gas fills the whole container.', 'Watter toestand behou sy eie vorm, en watter een vul die hele houer?', '’n Vaste stof behou sy eie vorm. ’n Gas vul die hele houer.'],
  ['You draw the same substance as a solid, a liquid and a gas. What stays the same in each box?', 'The number of particles and their size.', 'Jy teken dieselfde stof as ’n vaste stof, ’n vloeistof en ’n gas. Wat bly in elke blok dieselfde?', 'Die aantal deeltjies en hul grootte.']
]);
deck('matter', 'mixtures', 'Mixtures', 'Mengsels', 2, [
  ['What is a mixture?', 'At least two different substances that are mixed together.', 'Wat is ’n mengsel?', 'Ten minste twee verskillende stowwe wat saam gemeng is.'],
  ['Give an example of a solid mixed with a liquid.', 'Sand and water, chalk powder and water, or curry powder and water.', 'Gee ’n voorbeeld van ’n vaste stof wat met ’n vloeistof gemeng is.', 'Sand en water, krytpoeier en water, of kerriepoeier en water.'],
  ['What happens when you mix oil and water?', 'The oil floats on top.', 'Wat gebeur as jy olie en water meng?', 'Die olie dryf bo-op.'],
  ['When can you use hand sorting?', 'When the pieces are big enough to see and hold.', 'Wanneer kan jy ’n mengsel met die hand uitsoek?', 'Wanneer die stukkies groot genoeg is om te sien en vas te hou.'],
  ['How does a sieve separate a mixture?', 'Small pieces fall through the holes, and big pieces stay behind.', 'Hoe skei ’n sif ’n mengsel?', 'Klein stukkies val deur die gaatjies, en groot stukkies bly agter.'],
  ['How does filter paper work?', 'It has tiny holes. Water goes through, and fine solid pieces stay behind.', 'Hoe werk filtreerpapier?', 'Dit het baie klein gaatjies. Water gaan deur, en fyn vaste stukkies bly agter.'],
  ['What is settling?', 'The mixture stands still and the heavier solid sinks to the bottom.', 'Wat is afsak?', 'Die mengsel staan stil en die swaarder vaste stof sink na die bodem.'],
  ['What is decanting?', 'Pouring the liquid off carefully and leaving the solid behind.', 'Wat is dekanteer?', 'Om die vloeistof versigtig af te gooi en die vaste stof agter te los.'],
  ['How do you separate a mixture of stones, sand and water?', 'Sieve out the stones. Then let the sand settle and decant the water, or filter it.', 'Hoe skei jy ’n mengsel van klippies, sand en water?', 'Sif die klippies uit. Laat dan die sand afsak en dekanteer die water, of filtreer dit.']
]);
deck('matter', 'solutions', 'Solutions', 'Oplossings', 2, [
  ['What is a solution?', 'A special mixture that looks the same all the way through, because the solid has dissolved.', 'Wat is ’n oplossing?', '’n Spesiale mengsel wat deur en deur dieselfde lyk, want die vaste stof het opgelos.'],
  ['What is a solute?', 'The solid that dissolves, such as salt.', 'Wat is ’n opgeloste stof?', 'Die vaste stof wat oplos, soos sout.'],
  ['What is a solvent?', 'The liquid in which the solute dissolves, such as water.', 'Wat is ’n oplosmiddel?', 'Die vloeistof waarin die vaste stof oplos, soos water.'],
  ['What is the difference between melting and dissolving?', 'Melting needs heat, and there is only one substance. In dissolving, two substances mix.', 'Wat is die verskil tussen smelt en oplos?', 'Smelt het hitte nodig, en daar is net een stof. By oplos meng twee stowwe met mekaar.'],
  ['What do “soluble” and “insoluble” mean?', 'Soluble: dissolves in water. Insoluble: does not dissolve in water.', 'Wat beteken “oplosbaar” en “onoplosbaar”?', 'Oplosbaar: los in water op. Onoplosbaar: los nie in water op nie.'],
  ['Name two soluble and two insoluble solids.', 'Soluble: salt, sugar. Insoluble: sand, flour, mealie meal, samp, curry powder (any two).', 'Noem twee oplosbare en twee onoplosbare vaste stowwe.', 'Oplosbaar: sout, suiker. Onoplosbaar: sand, koekmeel, mieliemeel, stampmielies, kerriepoeier (enige twee).'],
  ['When is a solution saturated?', 'When no more solute can dissolve in that amount of solvent.', 'Wanneer is ’n oplossing versadig?', 'Wanneer niks meer opgeloste stof in daardie hoeveelheid oplosmiddel kan oplos nie.'],
  ['Why can you not get salt out of salt water with a filter?', 'The dissolved particles are so small that they go through the filter paper with the water.', 'Hoekom kan jy nie sout met ’n filter uit soutwater haal nie?', 'Die opgeloste deeltjies is so klein dat hulle saam met die water deur die filtreerpapier gaan.'],
  ['How can you get the salt back from salt water?', 'Let the water evaporate. The salt stays behind as crystals.', 'Hoe kan jy die sout uit soutwater terugkry?', 'Laat die water verdamp. Die sout bly as kristalle agter.'],
  ['What is crystallisation?', 'The solute particles come together again and form crystals as the water evaporates.', 'Wat is kristallisasie?', 'Die deeltjies van die opgeloste stof kom weer bymekaar en vorm kristalle terwyl die water verdamp.']
]);
deck('matter', 'dissolving', 'Dissolving', 'Oplos', 2, [
  ['What does “rate of dissolving” mean?', 'How quickly a solute dissolves.', 'Wat beteken “tempo van oplos”?', 'Hoe vinnig ’n stof oplos.'],
  ['Name three things that make a solid dissolve faster.', 'A higher temperature, stirring or shaking, and smaller grains.', 'Noem drie dinge wat ’n vaste stof vinniger laat oplos.', '’n Hoër temperatuur, roer of skud, en kleiner korrels.'],
  ['Why does salt dissolve faster in hot water?', 'The particles move faster, so they mix faster.', 'Hoekom los sout vinniger in warm water op?', 'Die deeltjies beweeg vinniger, en meng dus vinniger.'],
  ['Why does fine salt dissolve faster than coarse salt?', 'Water can only touch the outside of a grain, and many small grains have more outside to touch.', 'Hoekom los fyn sout vinniger as growwe sout op?', 'Water kan net aan die buitekant van ’n korrel raak, en baie klein korrels het meer buitekant.'],
  ['What is a fair test?', 'You change only one thing and keep everything else the same.', 'Wat is ’n regverdige toets?', 'Jy verander net een ding en hou al die ander dinge dieselfde.'],
  ['You test whether hot water works faster. What do you change, and what do you measure?', 'Change the temperature. Measure the time.', 'Jy toets of warm water vinniger werk. Wat verander jy, en wat meet jy?', 'Verander die temperatuur. Meet die tyd.'],
  ['Salt A dissolves in 10 seconds and salt B in 60 seconds. Which one has the faster rate?', 'Salt A. A short time means a fast rate.', 'Sout A los in 10 sekondes op en sout B in 60 sekondes. Watter een se tempo is vinniger?', 'Sout A. ’n Kort tyd beteken ’n vinnige tempo.'],
  ['A bar graph shows the time that each solid took to dissolve. Which bar shows the fastest one?', 'The shortest bar.', '’n Staafgrafiek wys hoe lank elke vaste stof geneem het om op te los. Watter staaf wys die vinnigste een?', 'Die kortste staaf.']
]);
deck('matter', 'water-resources', 'Mixtures and water resources', 'Mengsels en waterbronne', 2, [
  ['When is water polluted?', 'When harmful substances or germs get into it.', 'Wanneer is water besoedel?', 'Wanneer skadelike stowwe of kieme daarin beland.'],
  ['Name three insoluble substances that pollute water.', 'Oil, plastic, tyres, tins, glass, toilet waste (any three).', 'Noem drie onoplosbare stowwe wat water besoedel.', 'Olie, plastiek, buitebande, blikkies, glas, toiletafval (enige drie).'],
  ['Why can water that looks clean still be polluted?', 'Soluble poisons and germs are invisible.', 'Hoekom kan water wat skoon lyk, steeds besoedel wees?', 'Oplosbare gifstowwe en kieme is onsigbaar.'],
  ['Name three soluble substances that pollute water.', 'Soap, fertilisers, insecticides, acids (any three).', 'Noem drie oplosbare stowwe wat water besoedel.', 'Seep, kunsmis, insekdoders, sure (enige drie).'],
  ['What is a water-borne illness? Give an example.', 'An illness that spreads through dirty water, such as diarrhoea or cholera.', 'Wat is ’n watergedraagde siekte? Gee ’n voorbeeld.', '’n Siekte wat deur vuil water versprei, soos diarree of cholera.'],
  ['What is a wetland?', 'Land that is covered or soaked with shallow water for all or part of the year.', 'Wat is ’n vleiland?', 'Land wat die hele jaar of ’n deel van die jaar met vlak water bedek of deurweek is.'],
  ['How does a wetland clean water?', 'The water flows slowly, so mud settles, plants take up dissolved substances, and many germs die.', 'Hoe maak ’n vleiland water skoon?', 'Die water vloei stadig, en daarom sak modder af, plante neem opgeloste stowwe op, en baie kieme gaan dood.'],
  ['Why is a wetland like a sponge?', 'It soaks up water when it rains hard and lets it go slowly in dry months.', 'Hoekom is ’n vleiland soos ’n spons?', 'Dit suig water op wanneer dit hard reën en laat dit stadig los in droë maande.'],
  ['Name three ways in which people destroy wetlands.', 'They drain them, fill them up to build on, let too many cattle graze, or pollute them (any three).', 'Noem drie maniere waarop mense vleilande vernietig.', 'Hulle dreineer dit, vul dit op om te bou, laat te veel beeste wei, of besoedel dit (enige drie).']
]);
deck('processing', 'purify-water', 'Processes to purify water', 'Prosesse om water te suiwer', 2, [
  ['What does it mean to purify water?', 'To make it clean.', 'Wat beteken dit om water te suiwer?', 'Om dit skoon te maak.'],
  ['What does sieving take out of dirty water?', 'Big things, such as leaves, twigs and litter.', 'Wat haal ’n sif uit vuil water?', 'Groot dinge, soos blare, takkies en rommel.'],
  ['Name two ways to kill germs in water.', 'Boil it, or add a chemical such as chlorine.', 'Noem twee maniere om kieme in water dood te maak.', 'Kook dit, of voeg ’n chemikalie soos chloor by.'],
  ['For how long must water boil strongly to kill germs?', 'At least one minute.', 'Hoe lank moet water sterk kook om kieme dood te maak?', 'Ten minste een minuut.'],
  ['Why must you not drink water from a home-made sand filter?', 'It looks clear, but germs are so small that they go right through the sand.', 'Hoekom moet jy nie water uit ’n tuisgemaakte sandfilter drink nie?', 'Dit lyk helder, maar kieme is so klein dat hulle reguit deur die sand gaan.'],
  ['What do the layers in a sand filter do?', 'Each layer catches smaller pieces than the layer above it.', 'Wat doen die lae in ’n sandfilter?', 'Elke laag vang kleiner stukkies as die laag bo hom.'],
  ['What are the specifications of a design?', 'A list of what the product must do.', 'Wat is die spesifikasies van ’n ontwerp?', '’n Lys van wat die produk moet doen.'],
  ['Name four steps that clean water between the dam and your tap.', 'Screens, settling of clumps, a sand filter, and chlorine.', 'Noem vier stappe wat water tussen die dam en jou kraan skoonmaak.', 'Roosters, klonte wat afsak, ’n sandfilter, en chloor.'],
  ['Where does used water go before it returns to the river?', 'Through sewers to a sewage works, where it is cleaned again.', 'Waarheen gaan gebruikte water voordat dit na die rivier terugkeer?', 'Deur rioolpype na ’n rioolwerke, waar dit weer skoongemaak word.']
]);
/* ── Term 3 ── */
deck('energy', 'electric-circuits', 'Electric circuits', 'Elektriese stroombane', 3, [
  ['What is an electric circuit?', 'A system that transfers energy from a source to a device that does something useful.', 'Wat is ’n elektriese stroombaan?', '’n Stelsel wat energie oordra van ’n bron na ’n toestel wat iets nuttigs doen.'],
  ['Name the three parts of every simple circuit.', 'A source of energy, a conducting material and a device.', 'Noem die drie dele van elke eenvoudige stroombaan.', '’n Energiebron, ’n geleidende materiaal en ’n toestel.'],
  ['What is the difference between a cell and a battery?', 'A battery is two or more cells that are connected.', 'Wat is die verskil tussen ’n sel en ’n battery?', '’n Battery is twee of meer selle wat verbind is.'],
  ['What useful output does each give: a bulb, a buzzer and a motor?', 'Bulb: light. Buzzer: sound. Motor: movement.', 'Watter nuttige uitset gee elk: ’n gloeilamp, ’n gonser en ’n motor?', 'Gloeilamp: lig. Gonser: klank. Motor: beweging.'],
  ['When does a circuit work?', 'When there is a complete, unbroken pathway from one end of the cell, through the device, to the other end.', 'Wanneer werk ’n stroombaan?', 'Wanneer daar ’n volledige, ononderbroke pad is van een kant van die sel, deur die toestel, na die ander kant.'],
  ['What is a switch?', 'A gap in a circuit that you can open and close.', 'Wat is ’n skakelaar?', '’n Gaping in ’n stroombaan wat jy kan oop- en toemaak.'],
  ['Is the bulb on or off when the switch is open? Why?', 'Off. There is a gap in the circuit.', 'Is die gloeilamp aan of af wanneer die skakelaar oop is? Hoekom?', 'Af. Daar is ’n gaping in die stroombaan.'],
  ['What is a circuit diagram?', 'A drawing that shows a circuit with symbols instead of pictures.', 'Wat is ’n stroombaandiagram?', '’n Tekening wat ’n stroombaan met simbole in plaas van prente wys.'],
  ['In the symbol for a cell, which line is the positive end?', 'The long thin line. The short thick line is the negative end.', 'Watter lyn in die simbool vir ’n sel is die positiewe kant?', 'Die lang dun lyn. Die kort dik lyn is die negatiewe kant.'],
  ['Why must you never join the two ends of a cell with only a wire?', 'The wire and the cell can get very hot.', 'Hoekom moet jy nooit die twee kante van ’n sel met net ’n draad verbind nie?', 'Die draad en die sel kan baie warm word.']
]);
deck('energy', 'conductors-insulators', 'Conductors and insulators', 'Geleiers en isolators', 3, [
  ['What is a conductor?', 'A material that lets electricity pass through it.', 'Wat is ’n geleier?', '’n Materiaal wat elektrisiteit deurlaat.'],
  ['What is an insulator?', 'A material that does not let electricity pass through it.', 'Wat is ’n isolator?', '’n Materiaal wat nie elektrisiteit deurlaat nie.'],
  ['Name three conductors.', 'Copper, steel, aluminium, gold (any three).', 'Noem drie geleiers.', 'Koper, staal, aluminium, goud (enige drie).'],
  ['Name three insulators.', 'Plastic, rubber, glass, ceramic, dry wood, paper, chalk (any three).', 'Noem drie isolators.', 'Plastiek, rubber, glas, keramiek, droë hout, papier, kryt (enige drie).'],
  ['How can you test whether a material is a conductor?', 'Put it in the gap of a circuit. If the bulb lights up, it is a conductor.', 'Hoe kan jy toets of ’n materiaal ’n geleier is?', 'Sit dit in die gaping van ’n stroombaan. As die gloeilamp brand, is dit ’n geleier.'],
  ['Why is an electric cord copper inside and plastic outside?', 'Copper conducts the electricity. Plastic insulates and keeps it away from people.', 'Hoekom is ’n elektriese koord binne van koper en buite van plastiek?', 'Koper gelei die elektrisiteit. Plastiek isoleer en hou dit weg van mense af.'],
  ['What holds the cables of power lines, and why?', 'Glass or ceramic discs, because they are insulators.', 'Wat hou die kabels van kraglyne vas, en hoekom?', 'Glas- of keramiekskywe, want hulle is isolators.'],
  ['Why must you never touch a plug with wet hands?', 'Your body and ordinary water let electricity through.', 'Hoekom moet jy nooit met nat hande aan ’n prop raak nie?', 'Jou liggaam en gewone water laat elektrisiteit deur.'],
  ['In a switch, which part must conduct and which part must insulate?', 'The part that moves must conduct. The base must insulate.', 'Watter deel van ’n skakelaar moet gelei, en watter deel moet isoleer?', 'Die deel wat beweeg, moet gelei. Die basis moet isoleer.']
]);
deck('systems', 'circuits-solve-problems', 'Systems to solve problems', 'Stelsels om probleme op te los', 3, [
  ['What kinds of problems do electric circuits solve?', 'Problems that need energy, such as seeing in the dark, warning people or moving things.', 'Watter soort probleme los elektriese stroombane op?', 'Probleme wat energie nodig het, soos om in die donker te sien, mense te waarsku of dinge te beweeg.'],
  ['What is the useful output of an alarm, a fan and a heater?', 'Alarm: sound. Fan: movement. Heater: heat.', 'Wat is die nuttige uitset van ’n alarm, ’n waaier en ’n verwarmer?', 'Alarm: klank. Waaier: beweging. Verwarmer: hitte.'],
  ['Which output do traffic lights give, and which problem do they solve?', 'Light. They tell cars from all sides when to go.', 'Watter uitset gee verkeersligte, en watter probleem los hulle op?', 'Lig. Hulle wys motors van alle kante af wanneer hulle kan ry.'],
  ['In a steady hand game, what is the switch?', 'The metal ring and the bent wire. When they touch, the circuit closes.', 'Wat is die skakelaar in ’n vaste-hand-speletjie?', 'Die metaalring en die gebuigde draad. Wanneer hulle raak, word die stroombaan gesluit.'],
  ['Why must the handle of the ring be an insulator?', 'So that the electricity does not go through the person who holds it.', 'Hoekom moet die ring se handvatsel ’n isolator wees?', 'Sodat die elektrisiteit nie deur die persoon gaan wat dit vashou nie.'],
  ['Name the five steps of the design process.', 'Investigate, design, make, evaluate, communicate.', 'Noem die vyf stappe van die ontwerpproses.', 'Ondersoek, ontwerp, maak, evalueer, kommunikeer.'],
  ['What do you do in the evaluate step?', 'Test the system against every specification and see what you can improve.', 'Wat doen jy in die evalueerstap?', 'Toets die stelsel teen elke spesifikasie en kyk wat jy kan verbeter.'],
  ['Why is heat a difficult output to make with cells?', 'It uses the cells’ energy very quickly, and the wires can burn you.', 'Hoekom is hitte ’n moeilike uitset om met selle te maak?', 'Dit gebruik die selle se energie baie vinnig op, en die drade kan jou brand.']
]);
deck('energy', 'mains-electricity', 'Mains electricity', 'Hoofstroom-elektrisiteit', 3, [
  ['Name three fossil fuels.', 'Coal, oil and natural gas.', 'Noem drie fossielbrandstowwe.', 'Steenkool, olie en aardgas.'],
  ['How did coal form?', 'Dead swamp plants were covered by mud and sand, pressed together and heated over millions of years.', 'Hoe het steenkool gevorm?', 'Dooie moerasplante is met modder en sand bedek, en oor miljoene jare saamgepers en verhit.'],
  ['Where did the energy in coal come from in the beginning?', 'From the Sun.', 'Waar het die energie in steenkool aan die begin vandaan gekom?', 'Van die Son af.'],
  ['What happens in a coal power station?', 'Burning coal boils water. The steam turns a turbine, and the turbine turns a generator.', 'Wat gebeur in ’n steenkoolkragstasie?', 'Brandende steenkool kook water. Die stoom draai ’n turbine, en die turbine draai ’n generator.'],
  ['What does “non-renewable” mean?', 'We use it much faster than it can form, so it will run out.', 'Wat beteken “nie-hernubaar”?', 'Ons gebruik dit baie vinniger as wat dit kan vorm, en daarom sal dit opraak.'],
  ['Name three renewable ways to generate electricity.', 'Wind, solar panels and hydro-electric power.', 'Noem drie hernubare maniere om elektrisiteit op te wek.', 'Wind, sonpanele en hidroëlektriese krag.'],
  ['Which appliances use the most electricity?', 'Appliances that make heat, such as a geyser, kettle and heater.', 'Watter toestelle gebruik die meeste elektrisiteit?', 'Toestelle wat hitte maak, soos ’n geiser, ketel en verwarmer.'],
  ['Give three ways to save electricity.', 'Use LED bulbs, use a solar water heater, switch things off, boil only the water you need (any three).', 'Gee drie maniere om elektrisiteit te bespaar.', 'Gebruik LED-gloeilampe, gebruik ’n sonwaterverwarmer, skakel dinge af, kook net die water wat jy nodig het (enige drie).'],
  ['Why are illegal connections dangerous?', 'The wires often have no insulation. They can shock and kill people or start a fire.', 'Hoekom is onwettige verbindings gevaarlik?', 'Die drade het dikwels geen isolasie nie. Hulle kan mense skok en doodmaak of ’n brand veroorsaak.'],
  ['What is the difference between a solar panel and a solar water heater?', 'A solar panel makes electricity. A solar water heater only makes water hot.', 'Wat is die verskil tussen ’n sonpaneel en ’n sonwaterverwarmer?', '’n Sonpaneel maak elektrisiteit. ’n Sonwaterverwarmer maak net water warm.']
]);
/* ── Term 4 ── */
deck('earth', 'solar-system', 'The Solar System', 'Die sonnestelsel', 4, [
  ['What is the Sun?', 'A star: a huge ball of hot, glowing gas at the centre of our Solar System.', 'Wat is die Son?', '’n Ster: ’n reusagtige bal van warm, gloeiende gas in die middel van ons sonnestelsel.'],
  ['Name the eight planets in order from the Sun.', 'Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.', 'Noem die agt planete in volgorde van die Son af.', 'Mercurius, Venus, Aarde, Mars, Jupiter, Saturnus, Uranus, Neptunus.'],
  ['Where is the asteroid belt?', 'Between Mars and Jupiter.', 'Waar is die asteroïedegordel?', 'Tussen Mars en Jupiter.'],
  ['What is an asteroid?', 'A lump of rock or metal, much smaller than a planet.', 'Wat is ’n asteroïed?', '’n Stuk rots of metaal, baie kleiner as ’n planeet.'],
  ['What is an orbit?', 'The path that a planet follows around the Sun.', 'Wat is ’n wentelbaan?', 'Die pad wat ’n planeet om die Son volg.'],
  ['Which planets are rocky, and which are gas planets?', 'Rocky: Mercury, Venus, Earth, Mars. Gas: Jupiter, Saturn, Uranus, Neptune.', 'Watter planete is rotsplanete, en watter is gasplanete?', 'Rots: Mercurius, Venus, Aarde, Mars. Gas: Jupiter, Saturnus, Uranus, Neptunus.'],
  ['Which planet is the largest, and which is the smallest?', 'Jupiter is the largest. Mercury is the smallest.', 'Watter planeet is die grootste, en watter een is die kleinste?', 'Jupiter is die grootste. Mercurius is die kleinste.'],
  ['Which planet is the hottest, and which is the farthest from the Sun?', 'Venus is the hottest. Neptune is the farthest.', 'Watter planeet is die warmste, en watter een is die verste van die Son af?', 'Venus is die warmste. Neptunus is die verste.'],
  ['Why can we see the Moon if it makes no light?', 'Sunlight shines on its surface and is reflected to us.', 'Hoekom kan ons die Maan sien as dit nie lig maak nie?', 'Sonlig skyn op die oppervlak en word na ons weerkaats.'],
  ['What are craters?', 'Round hollows that were made when rocks from space crashed into the Moon.', 'Wat is kraters?', 'Ronde holtes wat gevorm het toe rotse uit die ruimte teen die Maan gebots het.']
]);
deck('earth', 'movements-earth-planets', 'Movements of the Earth and planets', 'Bewegings van die Aarde en planete', 4, [
  ['What does “rotate” mean?', 'To spin on its own axis.', 'Wat beteken “roteer”?', 'Om om sy eie as te draai.'],
  ['What does “revolve” mean for a planet?', 'To travel around the Sun in its orbit.', 'Wat beteken “wentel” vir ’n planeet?', 'Om in sy wentelbaan om die Son te beweeg.'],
  ['How long does one rotation of the Earth take, and what does it cause?', 'About 24 hours. It causes day and night.', 'Hoe lank duur een rotasie van die Aarde, en wat veroorsaak dit?', 'Omtrent 24 uur. Dit veroorsaak dag en nag.'],
  ['How long does one revolution of the Earth take?', '365¼ days, which is one year.', 'Hoe lank duur een omwenteling van die Aarde?', '365¼ dae, en dit is een jaar.'],
  ['What is the Earth’s axis?', 'An imaginary line through the Earth from the North Pole to the South Pole.', 'Wat is die Aarde se as?', '’n Denkbeeldige lyn deur die Aarde van die Noordpool tot by die Suidpool.'],
  ['Why does the Sun seem to move across the sky?', 'Because the Earth turns, from west to east.', 'Hoekom lyk dit asof die Son oor die lug beweeg?', 'Omdat die Aarde draai, van wes na oos.'],
  ['Why do we have leap years?', 'The four extra quarter days make one whole day, which is added on 29 February.', 'Hoekom het ons skrikkeljare?', 'Die vier ekstra kwartdae maak een hele dag, wat op 29 Februarie bygevoeg word.'],
  ['Why does South Africa have night while other countries have day?', 'The Sun shines on only one half of the Earth at a time.', 'Hoekom is dit nag in Suid-Afrika terwyl dit in ander lande dag is?', 'Die Son skyn op net een helfte van die Aarde op ’n slag.'],
  ['Which planet rotates the fastest, and which one has the longest year?', 'Jupiter rotates the fastest. Neptune has the longest year.', 'Watter planeet roteer die vinnigste, en watter een het die langste jaar?', 'Jupiter roteer die vinnigste. Neptunus het die langste jaar.']
]);
deck('earth', 'movement-of-the-moon', 'The movement of the Moon', 'Die beweging van die Maan', 4, [
  ['How long does the Moon take to rotate once on its axis?', 'About 28 days.', 'Hoe lank neem die Maan om een keer om sy as te roteer?', 'Omtrent 28 dae.'],
  ['How long does the Moon take to revolve around the Earth once?', 'About 28 days, almost a month.', 'Hoe lank neem die Maan om een keer om die Aarde te wentel?', 'Omtrent 28 dae, amper ’n maand.'],
  ['Why do we always see the same side of the Moon?', 'It rotates once in the same time that it revolves around the Earth once.', 'Hoekom sien ons altyd dieselfde kant van die Maan?', 'Dit roteer een keer in dieselfde tyd as wat dit een keer om die Aarde wentel.'],
  ['How do the Earth and the Moon travel around the Sun?', 'Together. The Moon revolves around the Earth while the Earth revolves around the Sun.', 'Hoe beweeg die Aarde en die Maan om die Son?', 'Saam. Die Maan wentel om die Aarde terwyl die Aarde om die Son wentel.'],
  ['About how many times does the Moon go around the Earth in one year?', 'About 13 times.', 'Omtrent hoeveel keer gaan die Maan in een jaar om die Aarde?', 'Omtrent 13 keer.'],
  ['What kind of object is each: the Sun, the Earth and the Moon?', 'The Sun is a star, the Earth is a planet and the Moon is a moon.', 'Watter soort voorwerp is elk: die Son, die Aarde en die Maan?', 'Die Son is ’n ster, die Aarde is ’n planeet en die Maan is ’n maan.'],
  ['Which of the Sun, the Earth and the Moon makes its own light?', 'Only the Sun.', 'Watter een van die Son, die Aarde en die Maan maak sy eie lig?', 'Net die Son.'],
  ['Why do the Sun and the Moon look the same size in the sky?', 'The Sun is about 400 times wider, but also about 400 times farther away.', 'Hoekom lyk die Son en die Maan ewe groot in die lug?', 'Die Son is omtrent 400 keer breër, maar ook omtrent 400 keer verder weg.']
]);
deck('systems', 'telescopes', 'Systems for looking into space', 'Stelsels om in die ruimte in te kyk', 4, [
  ['What does a telescope do?', 'It collects light or radio waves from space, so that we can gather information about things far away.', 'Wat doen ’n teleskoop?', 'Dit vang lig of radiogolwe uit die ruimte, sodat ons inligting oor dinge ver weg kan insamel.'],
  ['What do the two lenses in a simple telescope do?', 'The big lens collects light. The eyepiece makes the picture look bigger.', 'Wat doen die twee lense in ’n eenvoudige teleskoop?', 'Die groot lens vang lig. Die oogstuk laat die beeld groter lyk.'],
  ['Why must you never look at the Sun through a telescope?', 'It can blind you at once.', 'Hoekom moet jy nooit deur ’n teleskoop na die Son kyk nie?', 'Dit kan jou dadelik blind maak.'],
  ['What is SALT, and where is it?', 'The Southern African Large Telescope, near Sutherland in the Northern Cape.', 'Wat is SALT, en waar is dit?', 'Die Suider-Afrikaanse Groot Teleskoop, naby Sutherland in die Noord-Kaap.'],
  ['What does SALT use to collect light?', 'A mirror about 11 metres wide, made of 91 pieces with six sides each.', 'Wat gebruik SALT om lig te vang?', '’n Spieël van omtrent 11 meter breed, met 91 stukke wat elk ses sye het.'],
  ['Give three reasons why Sutherland is a good place for SALT.', 'It is dark, dry with clear skies, and high.', 'Gee drie redes hoekom Sutherland ’n goeie plek vir SALT is.', 'Dit is donker, droog met helder lug, en hoog.'],
  ['What does a radio telescope collect, and with what?', 'Radio waves from space, with a big dish.', 'Wat vang ’n radioteleskoop, en waarmee?', 'Radiogolwe uit die ruimte, met ’n groot skottel.'],
  ['What do MeerKAT and the SKA have in common?', 'Both use many dishes that work together as one giant radio telescope.', 'Wat het MeerKAT en die SKA in gemeen?', 'Albei gebruik baie skottels wat soos een reuse-radioteleskoop saamwerk.'],
  ['Why are the radio telescopes far from towns?', 'Cellphones, radios and cars make radio waves that would disturb the weak signals from space.', 'Hoekom is die radioteleskope ver van dorpe af?', 'Selfone, radio’s en motors maak radiogolwe wat die swak seine uit die ruimte sou steur.']
]);
deck('systems', 'moon-mars-rovers', 'Systems to explore the Moon and Mars', 'Stelsels om die Maan en Mars te verken', 4, [
  ['What is the main difference between a Moon Rover and a Mars Rover?', 'Astronauts drove the Moon Rover. A Mars Rover is a robot without a driver.', 'Wat is die grootste verskil tussen ’n maanrover en ’n Marsrover?', 'Ruimtevaarders het die maanrover bestuur. ’n Marsrover is ’n robot sonder ’n bestuurder.'],
  ['Have people been to the Moon and to Mars?', 'Twelve astronauts have walked on the Moon. No person has been to Mars.', 'Was mense al op die Maan en op Mars?', 'Twaalf ruimtevaarders het op die Maan geloop. Geen mens was nog op Mars nie.'],
  ['Name two Mars Rovers.', 'Opportunity, Curiosity, Perseverance (any two).', 'Noem twee Marsrovers.', 'Opportunity, Curiosity, Perseverance (enige twee).'],
  ['What does a Mars Rover’s mechanical arm do?', 'It reaches out, drills into rocks and collects samples.', 'Wat doen ’n Marsrover se meganiese arm?', 'Dit reik uit, boor in rotse en samel monsters in.'],
  ['What does a rover’s antenna do?', 'It receives commands from the Earth and sends back photos and information.', 'Wat doen ’n rover se antenna?', 'Dit ontvang opdragte van die Aarde af en stuur foto’s en inligting terug.'],
  ['What do solar panels do on a rover?', 'They change sunlight into electricity.', 'Wat doen sonpanele op ’n rover?', 'Hulle verander sonlig in elektrisiteit.'],
  ['Why can nobody steer a Mars Rover with a joystick?', 'A signal takes between 3 and 22 minutes to reach Mars, so the team sends a list of commands.', 'Hoekom kan niemand ’n Marsrover met ’n stuurstok bestuur nie?', '’n Sein neem tussen 3 en 22 minute om by Mars te kom, en daarom stuur die span ’n lys opdragte.'],
  ['What do wheels and axles need in a good model rover?', 'They must turn easily and stay on.', 'Wat is belangrik vir die wiele en asse van ’n goeie modelrover?', 'Hulle moet maklik draai en mag nie afval nie.'],
  ['How do you make a ramp test fair?', 'All the rovers start at the same height on the same ramp.', 'Hoe maak jy ’n oprittoets regverdig?', 'Al die rovers begin op dieselfde hoogte op dieselfde oprit.']
]);

const man = JSON.parse(fs.readFileSync(path.join(OUT, 'manifest.json'), 'utf8'));
let cards = 0;
Object.keys(G).forEach(k => {
  G[k].forEach(d => { if (!fs.existsSync(path.join(OUT, '..', '..', 'science-sage', 'gr6', k, d.lesson + '.html'))) throw new Error('no lesson ' + k + '/' + d.lesson); });
  const id = 'science-sage-gr6-' + k, file = id + '.json';
  fs.writeFileSync(path.join(OUT, file), JSON.stringify({ id, decks: G[k] }, null, 1) + '\n');
  cards += G[k].reduce((a, d) => a + d.cards.length, 0);
  const entry = { id, file, path: 'science-sage/gr6/' + k, grade: 6, subject: { en: 'Natural Sciences & Technology', af: 'Natuurwetenskappe en Tegnologie' }, part: STRANDS[k] };
  const i = man.groups.findIndex(g => g.id === id);
  if (i >= 0) man.groups[i] = entry; else man.groups.push(entry);
});
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(man, null, 2) + '\n');
console.log('wrote', n, 'decks,', cards, 'cards in', Object.keys(G).length, 'groups');
