// Memory Mirror flashcards for Grade 5 Natural Sciences & Technology (Science Sage gr5), one deck per lesson, EN + AF.
// Run: node scripts/science-gr5/flashcards.js
// Writes assets/memory-mirror/science-sage-gr5-<strand>.json (one group per lesson folder, so assets/lesson-toc.js shows
// "Revise with flashcards" on each lesson) and adds the groups to assets/memory-mirror/manifest.json.
// Cards follow the lesson wording (scripts/science-gr5/lessons). Card: [q EN, a EN, q AF, a AF].
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', '..', 'assets', 'memory-mirror');
const STRANDS = {
  life: { en: 'Life and Living', af: 'Lewe en Lewende Dinge' },
  structures: { en: 'Structures', af: 'Strukture' },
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
  G[strand].push({ lesson: slug, title: { en, af }, term, papers: [], cards: cards.map((c, i) => ({ id: 'g5ns' + n + '-' + String(i + 1).padStart(2, '0'), q: c[0], a: c[1], qAf: c[2], aAf: c[3] })) });
};

/* ── Term 1 ── */
deck('life', 'plants-animals-on-earth', 'Plants and animals on Earth', 'Plante en diere op aarde', 1, [
  ['What is biodiversity?', 'All the different plants and animals on Earth and the habitats they live in.', 'Wat is biodiversiteit?', 'Al die verskillende plante en diere op aarde en die habitatte waarin hulle leef.'],
  ['What does "indigenous" mean?', 'It grows or lives in a place naturally.', 'Wat beteken "inheems"?', 'Dit groei of leef natuurlik op ’n plek.'],
  ['Name four South African habitats.', 'Fynbos, savanna (bushveld), Karoo, and ocean and coast.', 'Noem vier Suid-Afrikaanse habitatte.', 'Fynbos, savanne (bosveld), Karoo, en oseaan en kus.'],
  ['How do scientists tell different kinds of plants apart?', 'By the shape and colour of their leaves, and by their flowers and fruit.', 'Hoe onderskei wetenskaplikes verskillende soorte plante?', 'Aan die vorm en kleur van hul blare, en aan hul blomme en vrugte.'],
  ['What happens in pollination?', 'Pollen is carried from flower to flower, for example by a bee, so the plant can make seeds.', 'Wat gebeur tydens bestuiwing?', 'Stuifmeel word van blom na blom gedra, byvoorbeeld deur ’n by, sodat die plant sade kan maak.'],
  ['How do dung beetles help plants?', 'They bury dung. It rots and feeds the soil.', 'Hoe help miskruiers plante?', 'Hulle begrawe mis. Dit vrot en voed die grond.'],
  ['What is a vertebrate?', 'An animal with a backbone and bones inside its body.', 'Wat is ’n gewerwelde?', '’n Dier met ’n ruggraat en bene binne-in sy liggaam.'],
  ['What is an invertebrate? Give two examples.', 'An animal without bones, such as an earthworm, insect, spider, crab or snail.', 'Wat is ’n ongewerwelde? Gee twee voorbeelde.', '’n Dier sonder bene, soos ’n erdwurm, insek, spinnekop, krap of slak.'],
  ['Name the five groups of vertebrates.', 'Fish, frogs (amphibians), reptiles, birds and mammals.', 'Noem die vyf groepe gewerweldes.', 'Visse, paddas (amfibieë), reptiele, voëls en soogdiere.'],
  ['What covers the body of a reptile, a bird and a mammal?', 'Reptile: dry scales. Bird: feathers. Mammal: hair or fur.', 'Wat bedek die liggaam van ’n reptiel, ’n voël en ’n soogdier?', 'Reptiel: droë skubbe. Voël: vere. Soogdier: hare of pels.']
]);
deck('life', 'animal-skeletons', 'Animal skeletons', 'Diereskelette', 1, [
  ['What is a vertebrate’s skeleton made of?', 'Bones and joints.', 'Waaruit bestaan ’n gewerwelde se skelet?', 'Bene en gewrigte.'],
  ['What is a joint?', 'A place where two bones meet, like the elbow or knee.', 'Wat is ’n gewrig?', '’n Plek waar twee bene bymekaarkom, soos die elmboog of knie.'],
  ['What three jobs does the skeleton do?', 'It supports the body and gives it its shape, protects soft organs, and helps the body move.', 'Watter drie take doen die skelet?', 'Dit ondersteun die liggaam en gee dit sy vorm, beskerm sagte organe, en help die liggaam beweeg.'],
  ['What does the skull protect?', 'The brain.', 'Wat beskerm die skedel?', 'Die brein.'],
  ['What do the ribs protect?', 'The heart and lungs.', 'Wat beskerm die ribbes?', 'Die hart en longe.'],
  ['What is the backbone made of, and what does it protect?', 'Small bones called vertebrae. It protects the spinal cord.', 'Waaruit bestaan die ruggraat, en wat beskerm dit?', 'Klein beentjies wat werwels genoem word. Dit beskerm die rugmurg.'],
  ['How do muscles make bones move?', 'A muscle gets shorter and pulls on the bone, and the bone moves at the joint.', 'Hoe laat spiere bene beweeg?', '’n Spier word korter en trek aan die been, en die been beweeg by die gewrig.'],
  ['What do the shoulder girdle and hip girdle do?', 'They join the limbs (arms and legs) to the backbone.', 'Wat doen die skouergordel en die heupgordel?', 'Hulle verbind die ledemate (arms en bene) met die ruggraat.'],
  ['How is a snake’s skeleton different from a dog’s?', 'A snake has no limbs and no girdles, but hundreds of vertebrae and ribs.', 'Hoe verskil ’n slang se skelet van ’n hond s’n?', '’n Slang het geen ledemate en geen gordels nie, maar honderde werwels en ribbes.']
]);
deck('structures', 'skeletons-as-structures', 'Skeletons as structures', 'Skelette as strukture', 1, [
  ['What is a frame structure?', 'Thin, strong parts (struts) joined together to make a frame.', 'Wat is ’n raamstruktuur?', 'Dun, sterk dele (stutte) wat aan mekaar verbind is om ’n raam te maak.'],
  ['What are the struts in a skeleton?', 'The bones.', 'Wat is die stutte in ’n skelet?', 'Die bene.'],
  ['What is a shell structure?', 'A hard, curved outer covering that protects what is inside.', 'Wat is ’n dopstruktuur?', '’n Harde, geboë buitebedekking wat beskerm wat binne is.'],
  ['Where is a crab’s skeleton?', 'On the outside of its body. It is a shell structure.', 'Waar is ’n krap se skelet?', 'Aan die buitekant van sy liggaam. Dit is ’n dopstruktuur.'],
  ['Give two frame structures that people make.', 'Bicycle, tent, electricity pylon, roof truss (any two).', 'Gee twee raamstrukture wat mense maak.', 'Fiets, tent, kragmas, dakkap (enige twee).'],
  ['Give two shell structures that people make.', 'Helmet, bowl, egg box, car body (any two).', 'Gee twee dopstrukture wat mense maak.', 'Helm, bak, eierdoos, motorbak (enige twee).'],
  ['Why are curved shells so strong for their weight?', 'A push on any part is spread over the whole shell.', 'Hoekom is geboë doppe so sterk vir hul gewig?', '’n Druk op enige deel word oor die hele dop versprei.'],
  ['What are the four steps of the design process in this lesson?', 'Investigate, design, make, evaluate.', 'Wat is die vier stappe van die ontwerpproses in hierdie les?', 'Ondersoek, ontwerp, maak, evalueer.'],
  ['How can you make a fixed joint and a moving joint in a model?', 'Sticky tape makes a fixed joint; a metal paper fastener makes a moving joint.', 'Hoe maak jy ’n vaste en ’n bewegende verbinding in ’n model?', 'Kleeflint maak ’n vaste verbinding; ’n metaalpapierklem maak ’n bewegende verbinding.']
]);
deck('life', 'food-chains', 'Food chains', 'Voedselkettings', 1, [
  ['What three things does a green plant use to make food?', 'Water, carbon dioxide and energy from sunlight.', 'Watter drie dinge gebruik ’n groen plant om kos te maak?', 'Water, koolstofdioksied en energie van sonlig.'],
  ['Which gas do plants give off when they make food?', 'Oxygen.', 'Watter gas gee plante af as hulle kos maak?', 'Suurstof.'],
  ['What is the process called when plants make food?', 'Photosynthesis.', 'Wat word die proses genoem waarin plante kos maak?', 'Fotosintese.'],
  ['Why do animals need food?', 'For energy to carry out their life processes. They cannot make their own food.', 'Hoekom het diere kos nodig?', 'Vir energie om hul lewensprosesse uit te voer. Hulle kan nie hul eie kos maak nie.'],
  ['What does a herbivore eat? Give an example.', 'Only plants, for example a zebra.', 'Wat eet ’n herbivoor? Gee ’n voorbeeld.', 'Net plante, byvoorbeeld ’n sebra.'],
  ['What does a carnivore eat? Give an example.', 'Other animals, for example a lion.', 'Wat eet ’n karnivoor? Gee ’n voorbeeld.', 'Ander diere, byvoorbeeld ’n leeu.'],
  ['What does an omnivore eat? Give an example.', 'Plants and animals, for example a baboon.', 'Wat eet ’n omnivoor? Gee ’n voorbeeld.', 'Plante en diere, byvoorbeeld ’n bobbejaan.'],
  ['What does every food chain start with?', 'A plant (the producer).', 'Waarmee begin elke voedselketting?', '’n Plant (die produsent).'],
  ['What does an arrow in a food chain mean?', '"Is eaten by". It shows the way the energy flows.', 'Wat beteken ’n pyltjie in ’n voedselketting?', '"Word geëet deur". Dit wys die rigting waarin die energie vloei.'],
  ['Who are the consumers in a food chain?', 'The animals, because they eat food.', 'Wie is die verbruikers in ’n voedselketting?', 'Die diere, want hulle eet kos.']
]);
deck('life', 'life-cycles', 'Life cycles', 'Lewensiklusse', 1, [
  ['What does a life cycle show?', 'The stages a plant or animal goes through, and the processes between them.', 'Wat wys ’n lewensiklus?', 'Die stadiums waardeur ’n plant of dier gaan, en die prosesse tussen hulle.'],
  ['Name the five stages of a flowering plant’s life cycle in order.', 'Seed, seedling, adult plant, flowering plant, fruiting plant.', 'Noem die vyf stadiums van ’n blomplant se lewensiklus in volgorde.', 'Saad, saailing, volwasse plant, blomplant, vrugdraende plant.'],
  ['What happens when a seed germinates?', 'A root and a shoot grow out of the seed.', 'Wat gebeur as ’n saad ontkiem?', '’n Wortel en ’n loot groei uit die saad.'],
  ['What does "dispersing seeds" mean?', 'Spreading the seeds by wind, water or animals.', 'Wat beteken "sade versprei"?', 'Die sade word deur wind, water of diere na ander plekke gedra.'],
  ['Why is it called a life cycle?', 'Adults reproduce, one generation gives rise to the next, and it starts again.', 'Hoekom word dit ’n lewensiklus genoem?', 'Volwassenes plant voort, een generasie gee oorsprong aan die volgende, en dit begin weer.'],
  ['Name the stages of a chicken’s life cycle in order.', 'Egg, chick, young chicken, adult hen or rooster.', 'Noem die stadiums van ’n hoender se lewensiklus in volgorde.', 'Eier, kuiken, jong hoender, volwasse hen of haan.'],
  ['What must a male and a female adult do before there are eggs or babies?', 'Mate.', 'Wat moet ’n volwasse mannetjie en wyfie doen voordat daar eiers of kleintjies is?', 'Paar.'],
  ['Why do some animals lay lots and lots of eggs?', 'They do not care for their young, so most of them will not survive.', 'Hoekom lê party diere baie, baie eiers?', 'Hulle versorg nie hul kleintjies nie, so die meeste sal nie oorleef nie.'],
  ['When can a living thing die?', 'At any stage of its life cycle.', 'Wanneer kan ’n lewende ding doodgaan?', 'In enige stadium van sy lewensiklus.']
]);

/* ── Term 2 ── */
deck('matter', 'metals-non-metals', 'Metals and non-metals', 'Metale en niemetale', 2, [
  ['Name three properties of metals.', 'Shiny, hard and strong (also malleable, ductile and with a high melting point).', 'Noem drie eienskappe van metale.', 'Blink, hard en sterk (ook smeebaar, rekbaar en met ’n hoë smeltpunt).'],
  ['What does "malleable" mean?', 'It can be hammered and shaped without breaking.', 'Wat beteken "smeebaar"?', 'Dit kan geslaan en gevorm word sonder om te breek.'],
  ['What does "ductile" mean?', 'It can be pulled into thin wires without breaking.', 'Wat beteken "rekbaar"?', 'Dit kan in dun drade getrek word sonder om te breek.'],
  ['Where do metals come from?', 'They are mined from rocks in the Earth.', 'Waar kom metale vandaan?', 'Hulle word uit rotse in die aarde ontgin.'],
  ['What are the two most common properties of solid non-metals?', 'Dull and brittle.', 'Wat is die twee algemeenste eienskappe van vaste niemetale?', 'Dof en bros.'],
  ['What does "brittle" mean?', 'It breaks or crumbles easily.', 'Wat beteken "bros"?', 'Dit breek of verkrummel maklik.'],
  ['Give three examples of non-metals.', 'Chalk, stone, sand and coal (any three).', 'Gee drie voorbeelde van niemetale.', 'Kryt, klip, sand en steenkool (enige drie).'],
  ['What is tarnishing?', 'A metal becomes dull because its surface reacts with the air.', 'Wat is verkleuring (aanslag)?', '’n Metaal word dof omdat sy oppervlak met die lug reageer.'],
  ['How can you clean copper that has turned brown?', 'With vinegar and salt.', 'Hoe kan jy koper skoonmaak wat bruin geword het?', 'Met asyn en sout.']
]);
deck('matter', 'uses-of-metals', 'Uses of metals', 'Gebruike van metale', 2, [
  ['What does it mean that metals conduct heat?', 'Heat moves through them quickly.', 'Wat beteken dit dat metale hitte gelei?', 'Hitte beweeg vinnig deur hulle.'],
  ['Why are pots made of metal but their handles often of wood or plastic?', 'Metal conducts heat to the food; wood and plastic do not conduct heat well, so you do not burn your hand.', 'Hoekom is potte van metaal, maar hul handvatsels dikwels van hout of plastiek?', 'Metaal gelei hitte na die kos; hout en plastiek gelei nie hitte goed nie, so jy brand nie jou hand nie.'],
  ['Which metals are attracted by a magnet?', 'Iron and steel.', 'Watter metale word deur ’n magneet aangetrek?', 'Yster en staal.'],
  ['Name three metals that a magnet does not attract.', 'Copper, aluminium, gold and silver (any three).', 'Noem drie metale wat ’n magneet nie aantrek nie.', 'Koper, aluminium, goud en silwer (enige drie).'],
  ['How can a magnet help with recycling?', 'It attracts steel cans but not aluminium cans, so it sorts them.', 'Hoe kan ’n magneet met herwinning help?', 'Dit trek staalblikke aan, maar nie aluminiumblikke nie, so dit skei hulle.'],
  ['Which metal rusts?', 'Only iron (and steel, which is mostly iron).', 'Watter metaal roes?', 'Net yster (en staal, wat meestal yster is).'],
  ['What two things does iron need to rust?', 'Water and air.', 'Watter twee dinge het yster nodig om te roes?', 'Water en lug.'],
  ['Name two ways to stop iron from rusting.', 'Paint, oil or a coating of zinc (any two).', 'Noem twee maniere om te keer dat yster roes.', 'Verf, olie of ’n lagie sink (enige twee).'],
  ['Why is copper used for electrical wire?', 'It is ductile and carries electricity.', 'Hoekom word koper vir elektriese draad gebruik?', 'Dit is rekbaar en dra elektrisiteit.']
]);
deck('processing', 'processing-materials', 'Processing materials', 'Materiale prosesseer', 2, [
  ['What does it mean when a mixture sets?', 'It turns hard.', 'Wat beteken dit as ’n mengsel stol?', 'Dit word hard.'],
  ['What is concrete made of?', 'Cement, sand, gravel and water.', 'Waarvan word beton gemaak?', 'Sement, sand, gruis en water.'],
  ['What is plaster of Paris used for?', 'Casts on broken arms and filling holes in walls.', 'Waarvoor word gips gebruik?', 'Gipsverbande op gebreekte arms en om gate in mure te vul.'],
  ['How do the properties of plaster change when it is mixed with water and sets?', 'A soft, dry powder becomes a hard, strong solid.', 'Hoe verander gips se eienskappe as dit met water gemeng word en stol?', '’n Sagte, droë poeier word ’n harde, sterk vaste stof.'],
  ['What is dough made of, and how does it become bread?', 'Flour, water and yeast, mixed and kneaded. Then it is baked.', 'Waaruit bestaan deeg, en hoe word dit brood?', 'Meel, water en gis, gemeng en geknie. Dan word dit gebak.'],
  ['How is jelly made?', 'Mix jelly powder with hot water and let it cool.', 'Hoe word jellie gemaak?', 'Meng jelliepoeier met warm water en laat dit afkoel.'],
  ['What is a kiln?', 'A very hot oven for firing clay.', 'Wat is ’n brandoond?', '’n Baie warm oond waarin klei gebak word.'],
  ['Why is straw mixed into mud bricks?', 'It holds the clay together so the brick does not crack as it dries.', 'Hoekom word strooi in rou stene gemeng?', 'Dit hou die klei bymekaar sodat die steen nie kraak terwyl dit droog word nie.'],
  ['How is a fired brick better than a mud brick?', 'It is very hard and waterproof. A mud brick softens if it gets very wet.', 'Hoe is ’n gebakte steen beter as ’n rousteen?', 'Dit is baie hard en waterdig. ’n Rousteen word sag as dit baie nat word.']
]);
deck('processing', 'processed-materials', 'Processed materials', 'Geprosesseerde materiale', 2, [
  ['Give four examples of processed materials.', 'Plaster, concrete, fabric, ceramics, glass, plastic and paint (any four).', 'Gee vier voorbeelde van geprosesseerde materiale.', 'Gips, beton, materiaal (stof), keramiek, glas, plastiek en verf (enige vier).'],
  ['Why is glass used for windows?', 'It is transparent: it lets light through.', 'Hoekom word glas vir vensters gebruik?', 'Dit is deursigtig: dit laat lig deur.'],
  ['Why is concrete used for bridges?', 'It is strong and durable: it lasts for many years.', 'Hoekom word beton vir brûe gebruik?', 'Dit is sterk en duursaam: dit hou baie jare lank.'],
  ['What special property must a firefighter’s clothes have?', 'They must be fire resistant.', 'Watter spesiale eienskap moet ’n brandweermens se klere hê?', 'Hulle moet brandbestand wees.'],
  ['What does firing do to a clay pot?', 'It changes soft clay into hard, waterproof ceramic.', 'Wat doen bak aan ’n kleipot?', 'Dit verander sagte klei in harde, waterdigte keramiek.'],
  ['What are the steps for making a coil pot?', 'Dig and knead the clay, roll and stack coils, smooth and decorate, dry, then fire.', 'Wat is die stappe om ’n rolpot te maak?', 'Grawe en knie die klei, rol en stapel die rolle, maak glad en versier, laat droog word, en bak dan.'],
  ['What is made from woven plant fibres?', 'Baskets, hats, sleeping mats and thatched roofs.', 'Wat word van geweefde plantvesels gemaak?', 'Mandjies, hoede, slaapmatte en grasdakke.'],
  ['What is the pattern of plain weave?', 'Over one, under one. The next row starts the other way round.', 'Wat is die patroon van eenvoudige weefwerk?', 'Oor een, onder een. Die volgende ry begin andersom.'],
  ['Give one advantage of a thatched roof.', 'It sheds the rain and keeps a hut cool.', 'Gee een voordeel van ’n grasdak.', 'Dit laat die reën afloop en hou ’n hut koel.']
]);

/* ── Term 3 ── */
deck('energy', 'stored-energy-in-fuels', 'Stored energy in fuels', 'Gestoorde energie in brandstowwe', 3, [
  ['What is a fuel?', 'A material that stores energy.', 'Wat is ’n brandstof?', '’n Materiaal wat energie stoor.'],
  ['What useful output energy do we get when a fuel burns?', 'Heat and light.', 'Watter nuttige uitsetenergie kry ons as ’n brandstof brand?', 'Hitte en lig.'],
  ['Name four fuels.', 'Wood, coal, petrol, paraffin, gas and candle wax (any four).', 'Noem vier brandstowwe.', 'Hout, steenkool, petrol, paraffien, gas en kerswas (enige vier).'],
  ['Why is food a fuel?', 'It stores energy that your body uses to move and grow.', 'Hoekom is kos ’n brandstof?', 'Dit stoor energie wat jou liggaam gebruik om te beweeg en te groei.'],
  ['What are the three sides of the fire triangle?', 'Fuel, heat and oxygen.', 'Wat is die drie kante van die vuurdriehoek?', 'Brandstof, hitte en suurstof.'],
  ['A candle under a glass jar goes out. Why?', 'It uses up the oxygen it needs in the jar.', '’n Kers onder ’n glasfles gaan dood. Hoekom?', 'Dit gebruik die suurstof op wat dit in die fles nodig het.'],
  ['How does water put out a wood fire, and how does a blanket?', 'Water removes heat. A blanket removes oxygen.', 'Hoe blus water ’n houtvuur, en hoe doen ’n kombers dit?', 'Water neem die hitte weg. ’n Kombers neem die suurstof weg.'],
  ['What must you do if your clothes catch fire?', 'Stop, drop and roll. Do not run.', 'Wat moet jy doen as jou klere aan die brand raak?', 'Stop, val en rol. Moenie hardloop nie.'],
  ['How do you get out of a smoky room, and whom do you call?', 'Crawl low under the smoke, get out, and call 112 from a cellphone.', 'Hoe kom jy uit ’n kamer vol rook, en wie bel jy?', 'Kruip laag onder die rook, gaan uit, en bel 112 van ’n selfoon af.']
]);
deck('energy', 'energy-and-electricity', 'Energy and electricity', 'Energie en elektrisiteit', 3, [
  ['What is an electric circuit?', 'A system that carries electrical energy from a cell to where it is needed, such as a bulb.', 'Wat is ’n elektriese stroombaan?', '’n Stelsel wat elektriese energie van ’n sel af dra na waar dit nodig is, soos ’n gloeilamp.'],
  ['What is the difference between a cell and a battery?', 'A battery is two or more cells joined together.', 'Wat is die verskil tussen ’n sel en ’n battery?', '’n Battery is twee of meer selle wat verbind is.'],
  ['When does electricity flow in a circuit?', 'Only when the circuit is a complete loop with no gaps.', 'Wanneer vloei elektrisiteit in ’n stroombaan?', 'Net as die stroombaan ’n volledige lus sonder gapings is.'],
  ['What does a switch do?', 'It opens or closes a gap in the circuit.', 'Wat doen ’n skakelaar?', 'Dit maak ’n gaping in die stroombaan oop of toe.'],
  ['What does a bulb change electrical energy into?', 'Light and some heat.', 'Waarin verander ’n gloeilamp elektriese energie?', 'Lig en ’n bietjie hitte.'],
  ['What do most South African power stations burn?', 'Coal.', 'Wat brand die meeste Suid-Afrikaanse kragstasies?', 'Steenkool.'],
  ['How does a coal power station make electricity?', 'Heat boils water into steam, the steam spins a turbine, and the turbine turns a generator.', 'Hoe maak ’n steenkoolkragstasie elektrisiteit?', 'Hitte kook water tot stoom, die stoom draai ’n turbine, en die turbine laat ’n kragopwekker draai.'],
  ['How does electricity get from the power station to a kettle?', 'Power station, pylons, substation, electricity box, wall socket, plug, kettle.', 'Hoe kom elektrisiteit van die kragstasie by ’n ketel uit?', 'Kragstasie, kragmaste, substasie, elektrisiteitskas, muurprop, prop, ketel.'],
  ['Give three rules for using electricity safely.', 'No wet hands, do not overload adapters, stay away from pylons and substations, do not use damaged cords (any three).', 'Gee drie reëls om elektrisiteit veilig te gebruik.', 'Geen nat hande nie, moenie verdeelproppe oorlaai nie, bly weg van kragmaste en substasies, moenie beskadigde koorde gebruik nie (enige drie).']
]);
deck('energy', 'energy-and-movement', 'Energy and movement', 'Energie en beweging', 3, [
  ['How can you store energy in an elastic band?', 'Stretch it or twist it.', 'Hoe kan jy energie in ’n rekkie stoor?', 'Rek dit of draai dit.'],
  ['What does the stored energy become when you let go?', 'Movement energy.', 'Wat word die gestoorde energie as jy laat los?', 'Bewegingsenergie.'],
  ['What happens if you stretch the elastic further?', 'It stores more energy, so the object moves further or faster.', 'Wat gebeur as jy die rek verder rek?', 'Dit stoor meer energie, so die voorwerp beweeg verder of vinniger.'],
  ['What does a twisted elastic band do as it untwists?', 'It turns things round, like a propeller.', 'Wat doen ’n gedraaide rekkie terwyl dit terugdraai?', 'Dit laat dinge in die rondte draai, soos ’n skroef.'],
  ['What does "compress" mean?', 'To squash something, such as a spring.', 'Wat beteken "saamdruk"?', 'Om iets, soos ’n veer, kleiner te druk.'],
  ['What happens when you let go of a compressed spring?', 'It pushes back and makes things move.', 'Wat gebeur as jy ’n saamgedrukte veer laat los?', 'Dit druk terug en laat dinge beweeg.'],
  ['Name two things that use a compressed spring.', 'Jack-in-the-box, clicky pen, mattress (any two).', 'Noem twee dinge wat ’n saamgedrukte veer gebruik.', 'Duiweltjie-in-die-boks, klikpen, matras (enige twee).'],
  ['Why does a trampoline bounce you up?', 'Its stretched springs and fabric store energy and then give it back.', 'Hoekom wip ’n trampolien jou op?', 'Sy gerekte vere en materiaal stoor energie en gee dit dan terug.'],
  ['What can go wrong if you twist an elastic band too many times?', 'It can snap.', 'Wat kan verkeerd gaan as jy ’n rekkie te veel keer draai?', 'Dit kan breek.']
]);
deck('systems', 'wheels-and-axles', 'Systems for moving things', 'Stelsels om dinge te beweeg', 3, [
  ['What is a system?', 'A set of parts that work together to do a job.', 'Wat is ’n stelsel?', '’n Stel dele wat saamwerk om ’n werk te doen.'],
  ['What is an axle?', 'A rod through the centre of a wheel.', 'Wat is ’n as?', '’n Staaf deur die middel van ’n wiel.'],
  ['How many wheels and axles does a car have?', 'Four wheels on two axles.', 'Hoeveel wiele en asse het ’n motor?', 'Vier wiele op twee asse.'],
  ['What is friction?', 'The rubbing between two surfaces. It makes things hard to move.', 'Wat is wrywing?', 'Die skuur tussen twee oppervlakke. Dit maak dinge moeilik om te beweeg.'],
  ['Why is it easier to roll a load than to drag it?', 'A wheel rolls instead of rubbing, so there is much less friction.', 'Hoekom is dit makliker om ’n vrag te rol as om dit te sleep?', '’n Wiel rol eerder as om te skuur, so daar is baie minder wrywing.'],
  ['What does the body (chassis) of a vehicle do?', 'It holds the axles and carries the load.', 'Wat doen die bak (onderstel) van ’n voertuig?', 'Dit hou die asse en dra die vrag.'],
  ['Where must the axle go through a wheel?', 'Through the exact centre.', 'Waar moet die as deur ’n wiel gaan?', 'Presies deur die middel.'],
  ['What can you use for bearings in a model vehicle, and why?', 'Pieces of drinking straw, so the axle can turn freely.', 'Wat kan jy vir laers in ’n modelvoertuig gebruik, en hoekom?', 'Stukkies drinkstrooitjie, sodat die as vry kan draai.'],
  ['Name five vehicles with wheels and axles.', 'Pram, bicycle, motorbike, car and truck (also a wheelbarrow or skateboard).', 'Noem vyf voertuie met wiele en asse.', 'Stootwaentjie, fiets, motorfiets, motor en vragmotor (ook ’n kruiwa of skaatsplank).']
]);

/* ── Term 4 ── */
deck('earth', 'planet-earth', 'Planet Earth', 'Planeet Aarde', 4, [
  ['What is an orbit?', 'The path that the Earth follows around the Sun.', 'Wat is ’n wentelbaan?', 'Die pad wat die aarde om die Son volg.'],
  ['How long does the Earth take to travel around the Sun once?', 'About 365 days: one year.', 'Hoe lank neem die aarde om een keer om die Son te beweeg?', 'Omtrent 365 dae: een jaar.'],
  ['How many days does a leap year have, and how often do we have one?', '366 days, every fourth year.', 'Hoeveel dae het ’n skrikkeljaar, en hoe dikwels kry ons een?', '366 dae, elke vierde jaar.'],
  ['What is the Earth’s axis?', 'An imaginary line from the North Pole to the South Pole.', 'Wat is die aarde se as?', '’n Denkbeeldige lyn van die Noordpool tot by die Suidpool.'],
  ['How long does the Earth take to spin once on its axis?', 'About 24 hours: one day.', 'Hoe lank neem die aarde om een keer om sy as te draai?', 'Omtrent 24 uur: een dag.'],
  ['Why do we have day and night?', 'The Earth spins. The half facing the Sun has day; the other half has night.', 'Hoekom het ons dag en nag?', 'Die aarde draai. Die helfte wat na die Son kyk, het dag; die ander helfte het nag.'],
  ['Does the Sun really move across the sky each day?', 'No. It only seems to, because the Earth is spinning.', 'Beweeg die Son regtig elke dag oor die lug?', 'Nee. Dit lyk net so, omdat die aarde draai.'],
  ['What is the solar system?', 'The Sun and everything that moves around it.', 'Wat is die sonnestelsel?', 'Die Son en alles wat om hom beweeg.'],
  ['Name the eight planets in order from the Sun.', 'Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.', 'Noem die agt planete in volgorde van die Son af.', 'Mercurius, Venus, Aarde, Mars, Jupiter, Saturnus, Uranus, Neptunus.'],
  ['Which planet is the biggest, and which is the smallest?', 'Jupiter is the biggest; Mercury is the smallest.', 'Watter planeet is die grootste, en watter een is die kleinste?', 'Jupiter is die grootste; Mercurius is die kleinste.']
]);
deck('earth', 'surface-of-the-earth', 'The surface of the Earth', 'Die oppervlak van die aarde', 4, [
  ['What is the Earth’s crust, and what is it made of?', 'The outer layer of the Earth. It is made of rock and soil.', 'Wat is die aarde se kors, en waaruit bestaan dit?', 'Die buitenste laag van die aarde. Dit bestaan uit rots en grond.'],
  ['Which four things together support life on Earth?', 'Soil, air, water and sunlight.', 'Watter vier dinge ondersteun saam lewe op aarde?', 'Grond, lug, water en sonlig.'],
  ['Where does soil come from?', 'Rocks break into small grains over a very long time and mix with the remains of dead plants and animals.', 'Waar kom grond vandaan?', 'Rotse breek oor ’n baie lang tyd in klein korrels en meng met die oorblyfsels van dooie plante en diere.'],
  ['Name three things that break rocks down.', 'Sun, rain, wind, ice and plant roots (any three).', 'Noem drie dinge wat rotse afbreek.', 'Son, reën, wind, ys en plantwortels (enige drie).'],
  ['Name the layers you see in a deep hole, from the top.', 'Topsoil, subsoil, rock.', 'Noem die lae wat jy in ’n diep gat sien, van bo af.', 'Bogrond, ondergrond, rots.'],
  ['Why must we conserve topsoil?', 'It forms very slowly, so once it is lost it cannot be replaced.', 'Hoekom moet ons bogrond bewaar?', 'Dit vorm baie stadig, so as dit verlore is, kan dit nie vervang word nie.'],
  ['How do plants protect topsoil?', 'Their roots hold the soil and their leaves soften the rain.', 'Hoe beskerm plante bogrond?', 'Hul wortels hou die grond vas en hul blare maak die reën sagter.'],
  ['Which soil holds the most water, and which holds the least?', 'Clayey soil holds the most; sandy soil holds the least.', 'Watter grond hou die meeste water, en watter een die minste?', 'Kleierige grond hou die meeste; sanderige grond hou die minste.'],
  ['What is humus?', 'Rotted (decomposed) plant and animal material in the soil.', 'Wat is humus?', 'Verrotte (ontbinde) plant- en dieremateriaal in die grond.'],
  ['Why is loamy soil best for most plants?', 'It holds enough water, lets air in and contains humus.', 'Hoekom is leemgrond die beste vir die meeste plante?', 'Dit hou genoeg water, laat lug in en bevat humus.']
]);
deck('earth', 'sedimentary-rocks', 'Sedimentary rocks', 'Sedimentêre gesteentes', 4, [
  ['What is sediment?', 'Mud and sand that settle in layers.', 'Wat is sediment?', 'Modder en sand wat in lae gaan lê.'],
  ['Name the five steps in which sedimentary rock forms.', 'Break down, move, settle, pile up, harden.', 'Noem die vyf stappe waarin sedimentêre gesteente vorm.', 'Breek af, beweeg, gaan lê, stapel op, verhard.'],
  ['What moves mud and sand to low-lying places?', 'Wind and water.', 'Wat dra modder en sand na laagliggende plekke?', 'Wind en water.'],
  ['What makes the lower layers compact and harden?', 'The weight of the layers on top, over a very long time.', 'Wat laat die onderste lae saamdruk en verhard?', 'Die gewig van die lae bo-op, oor ’n baie lang tyd.'],
  ['What can you always see in sedimentary rock?', 'Layers.', 'Wat kan jy altyd in sedimentêre gesteente sien?', 'Lae.'],
  ['Name three sedimentary rocks.', 'Shale, sandstone and limestone.', 'Noem drie sedimentêre gesteentes.', 'Skalie, sandsteen en kalksteen.'],
  ['Which rock fizzes when you drop vinegar on it?', 'Limestone.', 'Watter rots bruis as jy asyn daarop drup?', 'Kalksteen.'],
  ['How can you recognise shale, and how sandstone?', 'Shale is smooth and splits into thin, flat sheets. Sandstone is gritty and you can see the sand grains.', 'Hoe herken jy skalie, en hoe herken jy sandsteen?', 'Skalie is glad en splyt in dun, plat plate. Sandsteen is korrelrig en jy kan die sandkorrels sien.'],
  ['Which layer in a cliff is the oldest?', 'The bottom layer, because it settled first.', 'Watter laag in ’n krans is die oudste?', 'Die onderste laag, want dit het eerste gaan lê.'],
  ['What are limestone, sandstone and shale used for?', 'Limestone makes cement. Sandstone and shale are used in buildings.', 'Waarvoor word kalksteen, sandsteen en skalie gebruik?', 'Kalksteen maak sement. Sandsteen en skalie word in geboue gebruik.']
]);
deck('earth', 'fossils', 'Fossils', 'Fossiele', 4, [
  ['What are fossils?', 'The remains of ancient plants and animals preserved in rock.', 'Wat is fossiele?', 'Die oorblyfsels van antieke plante en diere wat in rots bewaar is.'],
  ['In which kind of rock are fossils found?', 'In some layers of sedimentary rock.', 'In watter soort gesteente word fossiele gevind?', 'In sommige lae sedimentêre gesteente.'],
  ['Why are fossils important?', 'They are a record of the history of life on Earth.', 'Hoekom is fossiele belangrik?', 'Hulle is ’n rekord van die geskiedenis van lewe op aarde.'],
  ['What is a body fossil? Give two examples.', 'A fossil formed from the hard parts of a plant or animal, such as teeth, bones, shells, stems, leaves or seeds.', 'Wat is ’n liggaamsfossiel? Gee twee voorbeelde.', '’n Fossiel wat uit die harde dele van ’n plant of dier vorm, soos tande, bene, skulpe, stingels, blare of sade.'],
  ['What is a trace fossil? Give two examples.', 'A fossil formed from traces left by animals, such as footprints, nests, eggs or droppings.', 'Wat is ’n spoorfossiel? Gee twee voorbeelde.', '’n Fossiel wat vorm uit spore wat diere agterlaat, soos voetspore, neste, eiers of mis.'],
  ['Why do bones become fossils more often than skin?', 'Soft parts rot away, but hard parts remain.', 'Hoekom word bene meer dikwels fossiele as vel?', 'Sagte dele verrot, maar harde dele bly oor.'],
  ['What do we call a scientist who studies fossils?', 'A palaeontologist.', 'Wat noem ons ’n wetenskaplike wat fossiele bestudeer?', '’n Paleontoloog.'],
  ['What is special about the coelacanth?', 'It was known only from fossils until a living one was caught near East London in 1938.', 'Wat is spesiaal aan die selakant?', 'Dit was net uit fossiele bekend totdat ’n lewende een in 1938 naby Oos-Londen gevang is.'],
  ['What is the Cradle of Humankind?', 'Caves near Johannesburg where important fossils of early humans have been found.', 'Wat is die Wieg van die Mensdom?', 'Grotte naby Johannesburg waar belangrike fossiele van vroeë mense gevind is.'],
  ['Which South African dinosaur’s nests and eggs were found in the Free State?', 'Massospondylus.', 'Watter Suid-Afrikaanse dinosourus se neste en eiers is in die Vrystaat gevind?', 'Massospondylus.']
]);

const man = JSON.parse(fs.readFileSync(path.join(OUT, 'manifest.json'), 'utf8'));
let cards = 0;
Object.keys(G).forEach(k => {
  G[k].forEach(d => { if (!fs.existsSync(path.join(OUT, '..', '..', 'science-sage', 'gr5', k, d.lesson + '.html'))) throw new Error('no lesson ' + k + '/' + d.lesson); });
  const id = 'science-sage-gr5-' + k, file = id + '.json';
  fs.writeFileSync(path.join(OUT, file), JSON.stringify({ id, decks: G[k] }, null, 1) + '\n');
  cards += G[k].reduce((a, d) => a + d.cards.length, 0);
  const entry = { id, file, path: 'science-sage/gr5/' + k, grade: 5, subject: { en: 'Natural Sciences & Technology', af: 'Natuurwetenskappe en Tegnologie' }, part: STRANDS[k] };
  const i = man.groups.findIndex(g => g.id === id);
  if (i >= 0) man.groups[i] = entry; else man.groups.push(entry);
});
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(man, null, 2) + '\n');
console.log('wrote', n, 'decks,', cards, 'cards in', Object.keys(G).length, 'groups');
