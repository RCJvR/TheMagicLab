// Memory Mirror flashcards for Grade 4 Natural Sciences & Technology (Science Sage gr4), one deck per lesson, EN + AF.
// Run: node scripts/science-gr4/flashcards.js
// Writes assets/memory-mirror/science-sage-gr4-<strand>.json (one group per lesson folder, so assets/lesson-toc.js shows
// "Revise with flashcards" on each lesson) and adds the groups to assets/memory-mirror/manifest.json.
// Cards follow the lesson wording and the Afrikaans terms of the .af.html twins. Card: [q EN, a EN, q AF, a AF].
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', '..', 'assets', 'memory-mirror');
const STRANDS = {
  life: { en: 'Life and Living', af: 'Lewe en Lewende Dinge' },
  structures: { en: 'Structures', af: 'Strukture' },
  matter: { en: 'Matter and Materials', af: 'Materie en Materiale' },
  energy: { en: 'Energy and Change', af: 'Energie en Verandering' },
  earth: { en: 'Planet Earth and Beyond', af: 'Planeet Aarde en die Ruimte' }
};
const G = {}; Object.keys(STRANDS).forEach(k => { G[k] = []; });
let n = 0;
const deck = (strand, slug, en, af, term, cards) => {
  n++;
  G[strand].push({ lesson: slug, title: { en, af }, term, papers: [], cards: cards.map((c, i) => ({ id: 'g4ns' + n + '-' + String(i + 1).padStart(2, '0'), q: c[0], a: c[1], qAf: c[2], aAf: c[3] })) });
};

/* ── Term 1 ── */
deck('life', 'living-non-living', 'Living and non-living things', 'Lewende en nie-lewende dinge', 1, [
  ['What are the 7 life processes? (MRS GREN)', 'Move, Respire (breathe), Sense, Grow, Reproduce, Excrete, Nutrition (feed).', 'Wat is die 7 lewensprosesse?', 'Beweging, asemhaling, sensitiwiteit, groei, voortplanting, uitskeiding en voeding.'],
  ['When is something living?', 'Only when it does all 7 life processes.', 'Wanneer is iets lewend?', 'Net as dit al 7 lewensprosesse uitvoer.'],
  ['Is a car living? Why?', 'No. It moves and uses fuel, but it cannot grow or reproduce.', "Is 'n motor lewend? Hoekom?", 'Nee. Dit beweeg en gebruik brandstof, maar dit kan nie groei of voortplant nie.'],
  ['What does "excrete" mean?', 'Get rid of waste.', 'Wat beteken "uitskeiding"?', 'Om van afval ontslae te raak.'],
  ['What does "reproduce" mean?', 'Make babies or seeds.', 'Wat beteken "voortplanting"?', 'Om kleintjies te kry of sade te maak.'],
  ['What are the 3 groups everything fits into?', 'Living; never alive; once living, now dead.', 'In watter 3 groepe pas alles?', 'Lewend; nooit lewend nie; eens lewend, nou dood.'],
  ['Give two examples of things that were never alive.', 'Rocks, rivers, fire, plastic (any two).', 'Gee twee voorbeelde van dinge wat nooit lewend was nie.', 'Rotse, riviere, vuur, plastiek (enige twee).'],
  ['Give two examples of things that were once living and are now dead.', 'Dead wood, dry leaves, feathers, bones (any two).', 'Gee twee voorbeelde van dinge wat eens lewend was en nou dood is.', 'Dooie hout, droë blare, vere, bene (enige twee).'],
  ['Are germs and bread mould living?', 'Yes. Germs are so small that we need a microscope to see them.', 'Is kieme en broodskimmel lewend?', "Ja. Kieme is so klein dat ons 'n mikroskoop nodig het om hulle te sien."],
  ['A dry bean seed looks dead. What makes it start growing (germinate)?', 'Water and warmth.', "'n Droë boontjiesaad lyk dood. Wat laat dit begin groei (ontkiem)?", 'Water en warmte.']
]);
deck('life', 'plant-animal-parts', 'Structure of plants and animals', 'Struktuur van plante en diere', 1, [
  ['What are the main parts of a plant?', 'Roots, stem, leaves, flowers, and fruit with seeds.', "Wat is die hoofdele van 'n plant?", "Wortels, 'n stam, blare, blomme, en vrugte met sade."],
  ['What do roots do?', 'Take in water and hold the plant in the soil.', 'Wat doen wortels?', 'Neem water op en hou die plant in die grond vas.'],
  ['What does the stem do?', 'Holds the plant up and carries water.', 'Wat doen die stam?', 'Hou die plant regop en vervoer water.'],
  ['What do leaves do?', 'Make food using sunlight.', 'Wat doen blare?', 'Maak kos met sonlig.'],
  ['What do the flower and the fruit do?', 'The flower makes the seeds; the fruit holds and protects the seeds.', 'Wat doen die blom en die vrug?', 'Die blom maak die sade; die vrug hou en beskerm die sade.'],
  ['Which part of the plant is a carrot?', 'The root.', 'Watter deel van die plant is \'n wortel (groente)?', 'Die wortel.'],
  ['How can plants of different kinds look different?', 'Their parts have a different size, shape and colour.', 'Hoe kan plante van verskillende soorte verskillend lyk?', "Hulle dele het 'n ander grootte, vorm en kleur."],
  ['What are the main parts of an animal?', 'Head, body, limbs, a tail and sense organs.', "Wat is die hoofdele van 'n dier?", "'n Kop, lyf, ledemate, 'n stert en sintuie."],
  ['What are limbs? Give examples.', 'Body parts that help an animal move: legs, wings or fins.', 'Wat is ledemate? Gee voorbeelde.', "Liggaamsdele wat 'n dier help beweeg: bene, vlerke of vinne."],
  ['Name three kinds of body covering.', 'Fur, feathers and scales.', 'Noem drie soorte liggaamsbedekking.', 'Pels, vere en skubbe.']
]);
deck('life', 'what-plants-need', 'What plants need to grow', 'Wat plante nodig het om te groei', 1, [
  ['What do plants need to grow?', 'Light, water and air.', 'Wat het plante nodig om te groei?', 'Lig, water en lug.'],
  ['What do seeds need to germinate (start growing)?', 'Water and warmth.', 'Wat het sade nodig om te ontkiem (te begin groei)?', 'Water en warmte.'],
  ['A plant is droopy and its soil is dry. What does it need?', 'Water.', "'n Plant hang slap en sy grond is droog. Wat het dit nodig?", 'Water.'],
  ['A plant is tall, thin and pale yellow. What does it need?', 'Light.', "'n Plant is lank, dun en bleekgeel. Wat het dit nodig?", 'Lig.'],
  ['A plant has yellow leaves and soggy soil. What is wrong?', 'It gets far too much water.', "'n Plant het geel blare en papnat grond. Wat is fout?", 'Dit kry heeltemal te veel water.'],
  ['How do we measure how a plant grows?', 'Measure the height of the stem in cm with a ruler and count the leaves every few days.', "Hoe meet ons hoe 'n plant groei?", "Meet die hoogte van die stam in cm met 'n liniaal en tel die blare elke paar dae."],
  ['What is a fair test?', 'A test where you change only one thing (like light or water) and keep everything else the same.', "Wat is 'n regverdige toets?", "'n Toets waar jy net een ding verander (soos lig of water) en alles anders dieselfde hou."],
  ['What is a cutting?', 'A piece of stem cut from a plant that can grow into a new plant.', "Wat is 'n steggie?", "'n Stukkie stam wat van 'n plant afgesny is en tot 'n nuwe plant kan groei."],
  ['What grows first on a cutting standing in water?', 'New roots, then new leaves.', "Wat groei eerste aan 'n steggie wat in water staan?", 'Nuwe wortels, dan nuwe blare.'],
  ['Name two ways to grow new plants.', 'From seeds and from cuttings.', 'Noem twee maniere om nuwe plante te kweek.', 'Uit sade en uit steggies.']
]);
deck('life', 'habitats', 'Habitats of animals', 'Habitatte van diere', 1, [
  ['What is a habitat?', 'The place where a plant or animal lives.', "Wat is 'n habitat?", "Die plek waar 'n plant of dier woon."],
  ['What five things does an animal need from its habitat?', 'Food, water, shelter, a safe place to have babies, and safety from danger.', "Watter vyf dinge het 'n dier van sy habitat nodig?", "Kos, water, skuiling, 'n veilige plek vir kleintjies, en veiligheid teen gevaar."],
  ['Name four kinds of habitats.', 'Grassland, forest, river and sea.', 'Noem vier soorte habitatte.', 'Grasveld, woud, rivier en see.'],
  ['Which habitat has salty water?', 'The sea. Rivers have fresh water.', 'Watter habitat het sout water?', 'Die see. Riviere het vars water.'],
  ['How is a giraffe suited to the grassland?', 'Its long neck reaches leaves high up in thorn trees.', "Hoe pas 'n kameelperd by die grasveld?", "Sy lang nek bereik blare hoog in die doringbome."],
  ['How is a hippo suited to the river?', 'Its eyes and nose are on top of its head, so it can hide in water and still see and breathe.', "Hoe pas 'n seekoei by die rivier?", "Sy oë en neus is bo-op sy kop, sodat dit in die water kan wegkruip en steeds kan sien en asemhaal."],
  ['How is a Cape fur seal suited to the sea?', 'Thick fur and fat keep it warm in the cold sea.', "Hoe pas 'n Kaapse pelsrob by die see?", 'Dik pels en vet hou dit warm in die koue see.'],
  ['Where does a zebra live, and why?', 'On the grassland: it eats grass.', "Waar woon 'n sebra, en hoekom?", 'Op die grasveld: dit eet gras.'],
  ['What does a forest look like?', 'Lots of tall trees growing close together.', "Hoe lyk 'n woud?", 'Baie hoë bome wat dig bymekaar groei.']
]);
deck('structures', 'animal-shelters', 'Animal shelters', 'Dierskuilings', 1, [
  ['What does a shelter do for an animal?', 'Keeps it safe, dry and comfortable: out of rain, wind and sun, and safe from danger.', "Wat doen 'n skuiling vir 'n dier?", 'Hou dit veilig, droog en gemaklik: uit die reën, wind en son, en veilig teen gevaar.'],
  ['Give two examples of natural shelters.', 'Bird nests, snail shells, hollow trees, wasp nests (any two).', 'Gee twee voorbeelde van natuurlike skuilings.', 'Voëlneste, slakdoppe, hol bome, perdebyneste (enige twee).'],
  ['Give two examples of human-made shelters.', 'Dog kennels, bird cages, kraals, stables (any two).', 'Gee twee voorbeelde van mensgemaakte skuilings.', 'Hondehokke, voëlhokke, krale, stalle (enige twee).'],
  ['What is a shell structure?', 'A hard, solid covering, hollow inside: an egg, a snail shell, a tortoise shell.', "Wat is 'n dopstruktuur?", "'n Harde, soliede bedekking, hol binne: 'n eier, 'n slakdop, 'n skilpaddop."],
  ['What is a frame structure?', 'Bars or poles joined together: a bird cage, a kraal fence, a tent.', "Wat is 'n raamstruktuur?", "Stawe of pale wat aan mekaar vas is: 'n voëlhok, 'n kraalheining, 'n tent."],
  ['Is a bird cage a shell or a frame structure?', 'A frame structure.', "Is 'n voëlhok 'n dop- of 'n raamstruktuur?", "'n Raamstruktuur."],
  ['What do engineers do with a design?', 'Design it, draw it and then evaluate (check) it.', "Wat doen ingenieurs met 'n ontwerp?", 'Hulle ontwerp dit, teken dit en evalueer (toets) dit dan.'],
  ['What three things must you think about when you design a shelter?', 'Its purpose, its shape and size, and its materials.', "Aan watter drie dinge moet jy dink as jy 'n skuiling ontwerp?", 'Sy doel, sy vorm en grootte, en sy materiale.'],
  ['How big must an animal shelter be?', 'Big enough for the animal to stand, turn and lie down.', "Hoe groot moet 'n dierskuiling wees?", 'Groot genoeg vir die dier om te staan, te draai en te lê.']
]);

/* ── Term 2 ── */
deck('matter', 'materials-around-us', 'Materials around us', 'Materiale rondom ons', 2, [
  ['What are the three states of materials?', 'Solid, liquid and gas.', 'Wat is die drie toestande van materiale?', 'Vaste stof, vloeistof en gas.'],
  ['How does a solid behave?', 'It keeps its shape (wood, stone, plastic).', "Hoe gedra 'n vaste stof hom?", 'Dit behou sy vorm (hout, klip, plastiek).'],
  ['How does a liquid behave?', 'It flows and takes the shape of its container (water, juice, cooking oil).', "Hoe gedra 'n vloeistof hom?", 'Dit vloei en neem die vorm van sy houer aan (water, sap, kookolie).'],
  ['How does a gas behave?', 'It spreads out and has no shape, but can be kept in a container (air in a balloon, cooking gas).', "Hoe gedra 'n gas hom?", "Dit versprei en het geen vorm nie, maar kan in 'n houer gehou word (lug in 'n ballon, kookgas)."],
  ['What is melting?', 'A solid changing into a liquid when heated: ice melts into water.', 'Wat is smelt?', "'n Vaste stof wat in 'n vloeistof verander as dit verhit word: ys smelt tot water."],
  ['What is evaporating?', 'A liquid changing into a gas when heated: water turns into water vapour.', 'Wat is verdamp?', "'n Vloeistof wat in 'n gas verander as dit verhit word: water word waterdamp."],
  ['What is condensing?', 'A gas changing into a liquid when cooled: drops form on a cold glass.', 'Wat is kondenseer?', "'n Gas wat in 'n vloeistof verander as dit afkoel: druppels vorm op 'n koue glas."],
  ['What is freezing?', 'A liquid changing into a solid when cooled: water freezes into ice.', 'Wat is vries?', "'n Vloeistof wat in 'n vaste stof verander as dit afkoel: water vries tot ys."],
  ['What are the steps of the water cycle?', 'Evaporate (the sun heats the sea), condense (clouds form), fall (rain or snow), flow back (rivers carry water to the sea).', 'Wat is die stappe van die watersiklus?', 'Verdamp (die son verhit die see), kondenseer (wolke vorm), val (reën of sneeu), vloei terug (riviere dra water terug see toe).'],
  ['What is a cloud made of?', 'Tiny drops of water that formed when water vapour cooled high up.', "Waarvan is 'n wolk gemaak?", 'Klein waterdruppeltjies wat gevorm het toe waterdamp hoog bo afgekoel het.']
]);
deck('matter', 'solid-materials', 'Solid materials', 'Vaste materiale', 2, [
  ['What is a raw material?', 'A material that comes from nature, like sand, clay, wood or wool.', "Wat is 'n rou materiaal?", "'n Materiaal wat uit die natuur kom, soos sand, klei, hout of wol."],
  ['What is a manufactured material?', 'A material people make by changing raw materials, like glass, ceramics, plastic or paper.', "Wat is 'n vervaardigde materiaal?", "'n Materiaal wat mense maak deur rou materiale te verander, soos glas, keramiek, plastiek of papier."],
  ['Which raw material is used to make glass?', 'Sand (it is melted).', 'Watter rou materiaal word gebruik om glas te maak?', 'Sand (dit word gesmelt).'],
  ['What is made from clay?', 'Ceramics: mugs, plates and tiles (clay is shaped and baked).', 'Wat word van klei gemaak?', 'Keramiek: bekers, borde en teëls (klei word gevorm en gebak).'],
  ['Which raw materials are used to make plastic?', 'Coal and oil.', 'Watter rou materiale word gebruik om plastiek te maak?', 'Steenkool en olie.'],
  ['What is paper made from?', 'Plant fibres, mostly from wood.', 'Waarvan word papier gemaak?', 'Plantvesels, meestal van hout.'],
  ['What are the steps of making paper?', 'Cut logs into wood chips, mash them with water into pulp, spread thin, press and dry.', 'Wat is die stappe om papier te maak?', 'Sny stompe in houtspaanders, druk dit met water fyn tot pulp, sprei dit dun uit, pers en droog dit.'],
  ['Why should we recycle paper?', 'Old paper can be made into new paper, which saves trees.', 'Hoekom moet ons papier herwin?', 'Ou papier kan nuwe papier word, en dit spaar bome.'],
  ['What are the properties of a material?', 'What it is like: hard or soft, stiff or flexible, strong or weak, light or heavy, waterproof or absorbent.', "Wat is die eienskappe van 'n materiaal?", 'Hoe dit is: hard of sag, styf of buigsaam, sterk of swak, lig of swaar, waterdig of absorberend.'],
  ['Which property must a raincoat material have?', 'It must be waterproof.', "Watter eienskap moet 'n reënjasmateriaal hê?", 'Dit moet waterdig wees.']
]);
deck('structures', 'strengthening-materials', 'Strengthening materials', 'Materiale versterk', 2, [
  ['How can you make a flat sheet of paper stronger?', 'Fold it: folded edges or a zigzag make it much stiffer.', "Hoe kan jy 'n plat vel papier sterker maak?", "Vou dit: opgevoude kante of 'n sigsag maak dit baie stywer."],
  ['Where do you find zigzag folds that make a material strong?', 'Inside a cardboard box.', 'Waar kry jy sigsagvoue wat \'n materiaal sterk maak?', "Binne-in 'n kartondoos."],
  ['Which three shapes of hollow pillar can you fold from paper?', 'Circular, triangular and square.', 'Watter drie vorms hol pilare kan jy van papier vou?', 'Rond, driehoekig en vierkantig.'],
  ['How do you make a fair test of three paper pillars?', 'Use the same paper for each, add books one at a time, and count how many each holds.', 'Hoe maak jy \'n regverdige toets van drie papierpilare?', 'Gebruik dieselfde papier vir elkeen, sit boeke een op \'n slag bo-op, en tel hoeveel elkeen dra.'],
  ['How can you show the results of the pillar test?', 'In a bar graph, so you can compare them.', 'Hoe kan jy die resultate van die pilaartoets wys?', "In 'n staafgrafiek, sodat jy hulle kan vergelyk."],
  ['What is a strut?', 'A long, thin, strong and light tube (like rolled paper) that we join to build frames.', "Wat is 'n stut?", "'n Lang, dun, sterk en ligte buis (soos gerolde papier) wat ons aanmekaarlas om rame te bou."],
  ['How do you roll a paper strut?', 'Roll the sheet tightly around a pencil from one corner, tape the end and slide the pencil out.', "Hoe rol jy 'n papierstut?", "Rol die vel styf om 'n potlood van een hoek af, plak die punt vas en trek die potlood uit."],
  ['How can you make a paper strut stronger?', 'Roll it tighter and use more layers.', "Hoe kan jy 'n papierstut sterker maak?", 'Rol dit stywer en gebruik meer lae.']
]);
deck('structures', 'frame-structures', 'Frame structures', 'Raamstrukture', 2, [
  ['Which shape keeps its shape when you push it: a square or a triangle?', 'A triangle. A square frame wobbles and squashes flat.', "Watter vorm behou sy vorm as jy daarteen druk: 'n vierkant of 'n driehoek?", "'n Driehoek. 'n Vierkantige raam wiebel en druk plat."],
  ['How can you make a square frame strong?', 'Add a strut across it (a diagonal) to make two triangles.', "Hoe kan jy 'n vierkantige raam sterk maak?", "Sit 'n stut dwarsoor (\'n hoeklyn) om twee driehoeke te maak."],
  ['Name three frame structures full of triangles.', 'Roof trusses, bridges, cranes, pylons (any three).', 'Noem drie raamstrukture vol driehoeke.', 'Dakkappe, brûe, hyskrane, kragmaste (enige drie).'],
  ['How is our skeleton like a frame structure?', 'Our leg and arm bones are strong struts.', "Hoe is ons geraamte soos 'n raamstruktuur?", 'Ons been- en armbene is sterk stutte.'],
  ['What holds up the roof of a house?', 'Roof trusses: triangles of wood.', "Wat hou die dak van 'n huis op?", 'Dakkappe: driehoeke van hout.'],
  ['How is a Zulu uguqa built?', 'Bent saplings tied into a dome and covered with grass thatch.', "Hoe word 'n Zulu-uguqa gebou?", "Geboë jong boompies word tot 'n koepel vasgebind en met grasdak bedek."],
  ['What is a Nama matjieshuis?', 'A dome of bent branches covered with reed mats; it can be packed up and moved.', "Wat is 'n Nama-matjieshuis?", "'n Koepel van geboë takke wat met riete matte bedek is; dit kan opgepak en verskuif word."],
  ['What are the three steps of a design project?', 'Design, make and evaluate.', "Wat is die drie stappe van 'n ontwerpprojek?", 'Ontwerp, maak en evalueer.']
]);

/* ── Term 3 ── */
deck('energy', 'energy-for-life', 'Energy for life', 'Energie vir lewe', 3, [
  ['What do we need energy for?', 'Everything we do: moving, thinking, growing, breathing and even sleeping.', 'Waarvoor het ons energie nodig?', 'Vir alles wat ons doen: beweeg, dink, groei, asemhaal en selfs slaap.'],
  ['Where do we get our energy from?', 'From food. Food is like fuel for our bodies.', 'Waar kry ons ons energie vandaan?', 'Van kos. Kos is soos brandstof vir ons liggame.'],
  ['Who needs more energy: an active person or a resting person?', 'An active person. The more active we are, the more energy we need.', "Wie het meer energie nodig: 'n aktiewe persoon of iemand wat rus?", "'n Aktiewe persoon. Hoe meer aktief ons is, hoe meer energie het ons nodig."],
  ['Where does the energy in our food come from?', 'The Sun.', 'Waar kom die energie in ons kos vandaan?', 'Van die Son.'],
  ['How do plants get energy?', 'They use sunlight to make their own food.', 'Hoe kry plante energie?', 'Hulle gebruik sonlig om hulle eie kos te maak.'],
  ['What is an energy chain?', 'A chain that shows how energy moves from the Sun to plants and animals, e.g. Sun → grass → cow → person.', "Wat is 'n energieketting?", "'n Ketting wat wys hoe energie van die Son na plante en diere beweeg, bv. Son → gras → koei → mens."],
  ['What do the arrows in an energy chain show?', 'The direction the energy moves.', "Wat wys die pyle in 'n energieketting?", 'Die rigting waarin die energie beweeg.'],
  ['Why do you feel tired before lunch?', 'You have not eaten for a while, so you run low on energy.', 'Hoekom voel jy moeg voor middagete?', 'Jy het lanklaas geëet, so jou energie raak min.']
]);
deck('energy', 'energy-around-us', 'Energy around us', 'Energie rondom ons', 3, [
  ['Name four ways we notice energy around us.', 'Movement, heat, light and sound.', 'Noem vier maniere waarop ons energie rondom ons opmerk.', 'Beweging, hitte, lig en klank.'],
  ['Give an example of light energy.', 'The sun, a light bulb or a torch.', "Gee 'n voorbeeld van ligenergie.", "Die son, 'n gloeilamp of 'n flits."],
  ['Name five sources of stored energy.', 'Food, wood, coal, oil products and natural gas.', 'Noem vyf bronne van gestoorde energie.', 'Kos, hout, steenkool, olieprodukte en aardgas.'],
  ['Name three products made from crude oil.', 'Petrol, diesel, paraffin, jet fuel, candle wax (any three).', 'Noem drie produkte wat van ruolie gemaak word.', 'Petrol, diesel, paraffien, vliegtuigbrandstof, kerswas (enige drie).'],
  ['What is input energy?', 'The energy that goes into a machine to make it work, like electricity, petrol or movement.', 'Wat is insetenergie?', "Die energie wat in 'n masjien ingaan om dit te laat werk, soos elektrisiteit, petrol of beweging."],
  ['What is output energy?', 'The useful energy that comes out of a machine: heat, light, sound or movement.', 'Wat is uitsetenergie?', "Die nuttige energie wat uit 'n masjien kom: hitte, lig, klank of beweging."],
  ['What are the input and output energy of a kettle?', 'Input: electricity. Output: heat.', "Wat is die inset- en uitsetenergie van 'n ketel?", 'Inset: elektrisiteit. Uitset: hitte.'],
  ['What is the input energy of a bicycle?', 'Movement energy from your body (your legs).', "Wat is die insetenergie van 'n fiets?", 'Bewegingsenergie van jou liggaam (jou bene).']
]);
deck('energy', 'musical-instruments', 'Musical instruments', 'Musiekinstrumente', 3, [
  ['Why is a musical instrument a system?', 'We put in movement energy (input) and get sound out (output).', "Hoekom is 'n musiekinstrument 'n stelsel?", 'Ons sit bewegingsenergie in (inset) en kry klank uit (uitset).'],
  ['What are the four ways to put energy into an instrument?', 'Blow, beat, pluck or shake.', "Wat is die vier maniere om energie in 'n instrument te sit?", 'Blaas, slaan, tokkel of skud.'],
  ['How do you play a guitar or a thumb piano?', 'Pluck it.', "Hoe speel jy 'n kitaar of 'n duimklavier?", 'Tokkel dit.'],
  ['How do you play a drum or a marimba?', 'Beat it.', "Hoe speel jy 'n trom of 'n marimba?", 'Slaan dit.'],
  ['What does "vibrate" mean?', 'Shake very fast.', 'Wat beteken "vibreer"?', 'Baie vinnig skud.'],
  ['Which part of a drum vibrates?', 'The drum skin.', "Watter deel van 'n trom vibreer?", 'Die tromvel.'],
  ['What vibrates in a flute or a horn?', 'The air in the tube.', "Wat vibreer in 'n fluit of 'n horing?", 'Die lug in die buis.'],
  ['Name three indigenous South African instruments.', 'Musical bow, thumb piano, ngoma drum, kudu horn, leg rattles, marimba (any three).', 'Noem drie inheemse Suid-Afrikaanse instrumente.', 'Musiekboog, duimklavier, ngoma-trom, koedoehoring, beenratels, marimba (enige drie).'],
  ['What are the steps for designing your own instrument?', 'Research, design, make and evaluate.', 'Wat is die stappe om jou eie instrument te ontwerp?', 'Ondersoek, ontwerp, maak en evalueer.']
]);
deck('energy', 'sound', 'Sound', 'Klank', 3, [
  ['What makes all sounds?', 'Vibrations.', 'Wat maak alle klanke?', 'Vibrasies.'],
  ['What can sound travel through?', 'Air, water and solids like wood and metal. It is fastest in solids.', 'Waardeur kan klank beweeg?', 'Lug, water en vaste stowwe soos hout en metaal. Dit is die vinnigste in vaste stowwe.'],
  ['What path does sound take through your ear?', 'Outer ear → ear canal → eardrum → tiny bones → inner ear, then a nerve carries the message to the brain.', 'Watter pad volg klank deur jou oor?', "Buiteoor → gehoorkanaal → trommelvlies → klein beentjies → binneoor, dan dra 'n senuwee die boodskap na die brein."],
  ['What is volume?', 'How loud or soft a sound is. Big vibrations make loud sounds.', 'Wat is volume?', "Hoe hard of sag 'n klank is. Groot vibrasies maak harde klanke."],
  ['What is pitch?', 'How high or low a sound is. Fast vibrations make high sounds.', 'Wat is toonhoogte?', "Hoe hoog of laag 'n klank is. Vinnige vibrasies maak hoë klanke."],
  ['Which gives a lower note: a long string or a short string?', 'A long string (slower vibrations).', "Watter een gee 'n laer noot: 'n lang snaar of 'n kort snaar?", "'n Lang snaar (stadiger vibrasies)."],
  ['How do you make a drum sound softer?', 'Tap it gently: small vibrations.', "Hoe maak jy 'n trom sagter?", 'Tik dit saggies: klein vibrasies.'],
  ['What is noise pollution?', 'Sound that is loud, unpleasant or harmful and goes on for a long time.', 'Wat is geraasbesoedeling?', 'Klank wat hard, onaangenaam of skadelik is en lank aanhou.'],
  ['How can you protect your ears from noise?', 'Move away, turn it down, cover your ears, or wear earmuffs or earplugs.', 'Hoe kan jy jou ore teen geraas beskerm?', 'Beweeg weg, draai dit sagter, bedek jou ore, of dra oorskutte of oorproppe.'],
  ['What helps people who are hearing-impaired to hear better?', 'Hearing aids.', 'Wat help mense met gehoorgestremdheid om beter te hoor?', 'Gehoorapparate.']
]);

/* ── Term 4 ── */
deck('earth', 'planet-earth', 'Planet Earth', 'Planeet Aarde', 4, [
  ['What shape is the Earth?', 'Round like a ball: a sphere.', 'Watter vorm het die Aarde?', "Rond soos 'n bal: 'n sfeer."],
  ['What are the Earth\'s three main features?', 'Land (rocks and soil), water and air.', 'Wat is die Aarde se drie hoofkenmerke?', 'Land (rotse en grond), water en lug.'],
  ['Name the 7 continents.', 'Africa, Europe, Asia, North America, South America, Australia and Antarctica.', 'Noem die 7 kontinente.', 'Afrika, Europa, Asië, Noord-Amerika, Suid-Amerika, Australië en Antarktika.'],
  ['Name the 5 oceans.', 'Atlantic, Pacific, Indian, Arctic and Southern.', 'Noem die 5 oseane.', 'Atlantiese, Stille, Indiese, Arktiese en Suidelike Oseaan.'],
  ['What is an island?', 'Land with water all around it, like Madagascar.', "Wat is 'n eiland?", 'Land met water rondom, soos Madagaskar.'],
  ['What is the difference between an island and a lake?', 'An island is land with water all around; a lake is water with land all around.', "Wat is die verskil tussen 'n eiland en 'n meer?", "'n Eiland is land met water rondom; 'n meer is water met land rondom."],
  ['How much of the Earth\'s surface is covered with water?', 'About 70%: 7 parts out of 10.', 'Hoeveel van die Aarde se oppervlak is met water bedek?', 'Omtrent 70%: 7 dele uit 10.'],
  ['Where are the polar ice caps?', 'At the North Pole and the South Pole.', 'Waar is die poolyskappe?', 'By die Noordpool en die Suidpool.'],
  ['What can we see in space from the Earth?', 'The Sun, the Moon and the stars.', 'Wat kan ons van die Aarde af in die ruimte sien?', 'Die Son, die Maan en die sterre.']
]);
deck('earth', 'sun-and-earth', 'The Sun and the Earth', 'Die Son en die Aarde', 4, [
  ['What is the Sun?', 'A star: a giant ball of hot, glowing gas that gives out heat and light.', 'Wat is die Son?', "'n Ster: 'n reuse bal van warm, gloeiende gas wat hitte en lig afgee."],
  ['How many Earths could fit side by side across the Sun?', 'About 109.', 'Hoeveel Aardes kan langs mekaar oor die Son pas?', 'Omtrent 109.'],
  ['How far away is the Sun?', 'About 150 million kilometres. Sunlight takes about 8 minutes to reach us.', 'Hoe ver is die Son?', 'Omtrent 150 miljoen kilometer. Sonlig neem omtrent 8 minute om ons te bereik.'],
  ['Why must you never look straight at the Sun?', 'It can damage your eyes.', 'Hoekom moet jy nooit reguit na die Son kyk nie?', 'Dit kan jou oë beskadig.'],
  ['What is at the centre of the solar system?', 'The Sun.', 'Wat is in die middel van die sonnestelsel?', 'Die Son.'],
  ['What is an orbit?', 'The path a planet follows around the Sun.', "Wat is 'n wentelbaan?", "Die pad wat 'n planeet om die Son volg."],
  ['How long does the Earth take to go around the Sun once?', 'About 365 days: one year.', 'Hoe lank neem die Aarde om een keer om die Son te gaan?', 'Omtrent 365 dae: een jaar.'],
  ['Name the 8 planets in order from the Sun.', 'Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.', 'Noem die 8 planete in volgorde van die Son af.', 'Mercurius, Venus, Aarde, Mars, Jupiter, Saturnus, Uranus, Neptunus.'],
  ['Why is the Earth just right for life?', 'It gets the right amount of light and heat from the Sun: not too hot, not too cold, so water stays liquid.', 'Hoekom is die Aarde net reg vir lewe?', 'Dit kry die regte hoeveelheid lig en hitte van die Son: nie te warm en nie te koud nie, sodat water vloeibaar bly.']
]);
deck('earth', 'the-moon', 'The Moon', 'Die Maan', 4, [
  ['What is the Moon made of?', 'Rock: grey rock and dust, with round holes called craters.', 'Waarvan is die Maan gemaak?', 'Rots: grys rots en stof, met ronde gate wat kraters genoem word.'],
  ['Is there air or water on the Moon?', 'No. Nothing can live there; astronauts must take air with them.', 'Is daar lug of water op die Maan?', 'Nee. Niks kan daar lewe nie; ruimtevaarders moet lug saamneem.'],
  ['How many Moons fit side by side across the Earth?', 'About 4.', 'Hoeveel Mane pas langs mekaar oor die Aarde?', 'Omtrent 4.'],
  ['How far away is the Moon?', 'About 384 000 km. The Sun is about 400 times further.', 'Hoe ver is die Maan?', 'Omtrent 384 000 km. Die Son is omtrent 400 keer verder.'],
  ['Does the Moon make its own light?', 'No. The Sun\'s light shines on it, and we see the lit part.', 'Maak die Maan sy eie lig?', 'Nee. Die Son se lig skyn daarop, en ons sien die verligte deel.'],
  ['What are the phases of the Moon?', 'The changing shape of the lit part we see: new moon, crescent, quarter, full moon.', 'Wat is die fases van die Maan?', 'Die veranderende vorm van die verligte deel wat ons sien: nuwemaan, sekelmaan, kwartier, volmaan.'],
  ['Why can we not see a new moon?', 'Its lit side faces away from us.', "Hoekom kan ons nie 'n nuwemaan sien nie?", 'Sy verligte kant wys weg van ons.'],
  ['How long does the pattern of Moon phases take?', 'About 29½ days: about a month.', 'Hoe lank neem die patroon van die maanfases?', "Omtrent 29½ dae: omtrent 'n maand."],
  ['What have people used the Moon for, for thousands of years?', 'To count months, plan planting and tell stories.', 'Waarvoor gebruik mense al duisende jare die Maan?', 'Om maande te tel, plantyd te beplan en stories te vertel.']
]);
deck('earth', 'rocket-systems', 'Rocket systems', 'Vuurpylstelsels', 4, [
  ['What do rockets carry into space?', 'People and satellites (which help with weather, phones and maps).', 'Wat dra vuurpyle die ruimte in?', 'Mense en satelliete (wat help met weer, fone en kaarte).'],
  ['What was Sputnik 1?', 'The first satellite, launched in 1957.', 'Wat was Spoetnik 1?', 'Die eerste satelliet, gelanseer in 1957.'],
  ['Who was the first person in space?', 'Yuri Gagarin, in 1961.', 'Wie was die eerste mens in die ruimte?', 'Joeri Gagarin, in 1961.'],
  ['Who walked on the Moon in 1969?', 'Neil Armstrong and Buzz Aldrin.', 'Wie het in 1969 op die Maan geloop?', 'Neil Armstrong en Buzz Aldrin.'],
  ['Who was the first South African in space?', 'Mark Shuttleworth, in 2002.', 'Wie was die eerste Suid-Afrikaner in die ruimte?', 'Mark Shuttleworth, in 2002.'],
  ['What are the input, process and output of a rocket system?', 'Input: fuel. Process: the fuel burns and hot gases are pushed out of the back. Output: the rocket moves up.', "Wat is die inset, proses en uitset van 'n vuurpylstelsel?", 'Inset: brandstof. Proses: die brandstof brand en warm gasse word by die agterkant uitgestoot. Uitset: die vuurpyl beweeg op.'],
  ['Why does a rocket go up?', 'It pushes hot gases out downwards, so the rocket moves the other way: up.', "Hoekom gaan 'n vuurpyl op?", 'Dit stoot warm gasse afwaarts uit, so die vuurpyl beweeg die ander kant toe: op.'],
  ['How is a balloon like a rocket?', 'Air rushes out one way and the balloon flies the other way.', "Hoe is 'n ballon soos 'n vuurpyl?", 'Lug jaag een kant toe uit en die ballon vlieg die ander kant toe.'],
  ['How do you compare how far different balloon rockets travel?', 'Measure each distance in metres and draw a bar graph.', 'Hoe vergelyk jy hoe ver verskillende ballonvuurpyle beweeg?', "Meet elke afstand in meter en teken 'n staafgrafiek."]
]);

const man = JSON.parse(fs.readFileSync(path.join(OUT, 'manifest.json'), 'utf8'));
let cards = 0;
Object.keys(G).forEach(k => {
  const id = 'science-sage-gr4-' + k, file = id + '.json';
  fs.writeFileSync(path.join(OUT, file), JSON.stringify({ id, decks: G[k] }, null, 1) + '\n');
  cards += G[k].reduce((a, d) => a + d.cards.length, 0);
  const entry = { id, file, path: 'science-sage/gr4/' + k, grade: 4, subject: { en: 'Natural Sciences & Technology', af: 'Natuurwetenskappe en Tegnologie' }, part: STRANDS[k] };
  const i = man.groups.findIndex(g => g.id === id);
  if (i >= 0) man.groups[i] = entry; else man.groups.push(entry);
});
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(man, null, 2) + '\n');
console.log('wrote', n, 'decks,', cards, 'cards in', Object.keys(G).length, 'groups');
