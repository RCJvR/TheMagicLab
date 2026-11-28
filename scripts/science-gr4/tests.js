// Test Tome term tests for Grade 4 Natural Sciences & Technology (one per term, 25 marks, every question marks itself).
// Run: node scripts/science-gr4/tests.js   (writes assets/test-tome/gr4-ns-term{1..4}.json and their manifest entries)
// Written only from the Science Sage Grade 4 lessons (science-sage/gr4); Afrikaans terms from the .af.html twins.
// Blueprint per test: 8 multiple choice, 5 true/false, one match (4), one put-in-order (4), one find-the-pairs (4) = 25 marks.
// Topics are the term's lessons; test-tome.html NS_LESSONS[4] links each topic to its lesson for revision.
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..', '..', 'assets', 'test-tome');

const mcq = (topic, q, qAf, options, optionsAf, explain, explainAf, skill) => ({ type: 'mcq', topic, ...(skill ? { skill } : {}), q, qAf, options, optionsAf, answer: 0, explain, explainAf });
const tf = (topic, q, qAf, answer, explain, explainAf, skill) => ({ type: 'tf', topic, ...(skill ? { skill } : {}), q, qAf, answer, explain, explainAf });
function test(n, topics, topicsAf, s) {
  const id = 'gr4-ns-term' + n;
  const quiz = {
    id, rev: 1, title: 'Grade 4 Natural Sciences & Technology: Term ' + n + ' Test', titleAf: 'Graad 4 Natuurwetenskappe en Tegnologie: Kwartaal ' + n + '-toets',
    grade: 4, subject: 'Natural Sciences & Technology', subjectAf: 'Natuurwetenskappe en Tegnologie', minutes: 25, topics, topicsAf,
    sections: [
      { title: 'Multiple choice', titleAf: 'Meervoudige keuse', intro: 'Choose the best answer.', introAf: 'Kies die beste antwoord.', questions: s.mcq },
      { title: 'True or false', titleAf: 'Waar of onwaar', intro: 'Is the sentence true or false?', introAf: 'Is die sin waar of onwaar?', questions: s.tf },
      { title: 'Match, order and pairs', titleAf: 'Pas, orden en paar', intro: 'Every correct link or step earns a mark.', introAf: 'Elke regte skakel of stap kry \'n punt.', questions: [s.match, s.order, s.pairs] }
    ]
  };
  let marks = 0; quiz.sections.forEach(sec => sec.questions.forEach(q => { marks += q.type === 'mcq' || q.type === 'tf' ? 1 : (q.pairs || q.steps).length; }));
  if (marks !== 25) throw new Error(id + ' has ' + marks + ' marks');
  fs.writeFileSync(path.join(DIR, id + '.json'), JSON.stringify(quiz, null, 1) + '\n');
  return { id, file: id + '.json', set: 'gr4-ns-t' + n, version: 'A', grade: 4, subject: quiz.subject, subjectAf: quiz.subjectAf, title: quiz.title, titleAf: quiz.titleAf };
}

const E = [];
/* ───────── Term 1 ───────── */
E.push(test(1,
  { living: 'Living and non-living things', parts: 'Structure of plants and animals', needs: 'What plants need', habitats: 'Habitats', shelters: 'Animal shelters' },
  { living: 'Lewende en nie-lewende dinge', parts: 'Struktuur van plante en diere', needs: 'Wat plante nodig het', habitats: 'Habitatte', shelters: 'Dierskuilings' }, {
  mcq: [
    mcq('living', 'Which of these is a life process?', 'Watter een hiervan is \'n lewensproses?', ['Growing', 'Shining', 'Rolling', 'Melting'], ['Groei', 'Skyn', 'Rol', 'Smelt'], 'The 7 life processes are move, breathe, sense, grow, reproduce, excrete and feed.', 'Die 7 lewensprosesse is beweging, asemhaling, sensitiwiteit, groei, voortplanting, uitskeiding en voeding.'),
    mcq('living', 'A car moves and uses fuel. Why is it NOT living?', "'n Motor beweeg en gebruik brandstof. Hoekom is dit NIE lewend nie?", ['It cannot grow or reproduce', 'It is made of metal', 'It is too big', 'It has wheels'], ['Dit kan nie groei of voortplant nie', 'Dit is van metaal gemaak', 'Dit is te groot', 'Dit het wiele'], 'Something is living only if it does all 7 life processes. A car cannot grow or reproduce.', 'Iets is net lewend as dit al 7 lewensprosesse uitvoer. \'n Motor kan nie groei of voortplant nie.', 'application'),
    mcq('living', 'Which of these was once living and is now dead?', 'Watter een hiervan was eens lewend en is nou dood?', ['A dry leaf', 'A rock', 'A plastic cup', 'Fire'], ['\'n Droë blaar', '\'n Rots', '\'n Plastiekbeker', 'Vuur'], 'A dry leaf was part of a living plant. Rocks, plastic and fire were never alive.', '\'n Droë blaar was deel van \'n lewende plant. Rotse, plastiek en vuur was nooit lewend nie.'),
    mcq('parts', 'Which part of a plant takes in water and holds the plant in the soil?', "Watter deel van 'n plant neem water op en hou die plant in die grond vas?", ['The roots', 'The leaves', 'The flower', 'The fruit'], ['Die wortels', 'Die blare', 'Die blom', 'Die vrug'], 'Roots take in water and anchor the plant.', 'Wortels neem water op en hou die plant vas.'),
    mcq('parts', 'Fur, feathers and scales are examples of an animal\'s …', "Pels, vere en skubbe is voorbeelde van 'n dier se …", ['body covering', 'limbs', 'sense organs', 'food'], ['liggaamsbedekking', 'ledemate', 'sintuie', 'kos'], 'Fur, feathers and scales cover and protect the body.', 'Pels, vere en skubbe bedek en beskerm die lyf.'),
    mcq('needs', 'A plant is tall, thin and pale yellow. What does it need most?', "'n Plant is lank, dun en bleekgeel. Wat het dit die nodigste?", ['More light', 'More water', 'Less air', 'A bigger pot'], ['Meer lig', 'Meer water', 'Minder lug', "'n Groter pot"], 'Plants that grow in the dark become tall, thin and pale. They need light to make food.', 'Plante wat in die donker groei, word lank, dun en bleek. Hulle het lig nodig om kos te maak.', 'application'),
    mcq('habitats', 'Why can a hippo hide in a river and still breathe?', "Hoekom kan 'n seekoei in 'n rivier wegkruip en steeds asemhaal?", ['Its eyes and nose are on top of its head', 'It has gills like a fish', 'It does not need air', 'It has very long legs'], ['Sy oë en neus is bo-op sy kop', "Dit het kieue soos 'n vis", 'Dit het nie lug nodig nie', 'Dit het baie lang bene'], 'A hippo\'s eyes and nose are on top of its head, so it can stay almost under water.', "'n Seekoei se oë en neus is bo-op sy kop, sodat dit amper heeltemal onder die water kan bly.", 'application'),
    mcq('shelters', 'Which of these is a frame structure?', "Watter een hiervan is 'n raamstruktuur?", ['A bird cage', 'An egg', 'A snail shell', 'A tortoise shell'], ["'n Voëlhok", "'n Eier", "'n Slakdop", "'n Skilpaddop"], 'A bird cage is made of bars joined together. An egg and shells are shell structures.', "'n Voëlhok is van stawe gemaak wat aanmekaar vas is. 'n Eier en doppe is dopstrukture.")
  ],
  tf: [
    tf('living', 'Germs are living things.', 'Kieme is lewende dinge.', true, 'Germs are living, but so small that we need a microscope to see them.', "Kieme is lewend, maar so klein dat ons 'n mikroskoop nodig het om hulle te sien."),
    tf('needs', 'Seeds need water and warmth to start growing.', 'Sade het water en warmte nodig om te begin groei.', true, 'Water and warmth make a seed germinate.', 'Water en warmte laat \'n saad ontkiem.'),
    tf('needs', 'In a fair test you change everything at the same time.', "In 'n regverdige toets verander jy alles op dieselfde tyd.", false, 'In a fair test you change only one thing and keep everything else the same.', "In 'n regverdige toets verander jy net een ding en hou jy alles anders dieselfde."),
    tf('habitats', 'The sea has fresh water.', 'Die see het vars water.', false, 'The sea has salty water. Rivers have fresh water.', 'Die see het sout water. Riviere het vars water.'),
    tf('shelters', 'A dog kennel is a human-made shelter.', "'n Hondehok is 'n mensgemaakte skuiling.", true, 'People build kennels. Bird nests and hollow trees are natural shelters.', 'Mense bou hondehokke. Voëlneste en hol bome is natuurlike skuilings.')
  ],
  match: { type: 'match', topic: 'habitats', skill: 'application', q: 'Match each animal to the habitat it is suited to.', qAf: 'Pas elke dier by die habitat waarby dit pas.',
    pairs: [['Giraffe', 'Grassland'], ['Hippo', 'River'], ['Cape fur seal', 'Sea'], ['Chameleon', 'Forest']], pairsAf: [['Kameelperd', 'Grasveld'], ['Seekoei', 'Rivier'], ['Kaapse pelsrob', 'See'], ['Verkleurmannetjie', 'Woud']],
    explain: 'The giraffe reaches high leaves on the grassland, the hippo hides in the river, the seal\'s thick fur keeps it warm in the sea, and the chameleon climbs in the trees of the forest.', explainAf: 'Die kameelperd bereik hoë blare op die grasveld, die seekoei kruip in die rivier weg, die rob se dik pels hou dit warm in die see, en die verkleurmannetjie klim in die bome van die woud.' },
  order: { type: 'order', topic: 'needs', q: 'Put the steps for growing a new plant from a cutting in order.', qAf: "Sit die stappe om 'n nuwe plant uit 'n steggie te kweek in volgorde.",
    steps: ['Cut a piece of stem with a few leaves', 'Stand it in a jar of water', 'New roots grow from the stem', 'New leaves grow'], stepsAf: ["Sny 'n stukkie stam met 'n paar blare af", "Sit dit in 'n fles water", 'Nuwe wortels groei uit die stam', 'Nuwe blare groei'],
    explain: 'A cutting first grows new roots, then new leaves.', explainAf: "'n Steggie kry eers nuwe wortels, dan nuwe blare." },
  pairs: { type: 'pairs', topic: 'parts', q: 'Find the pairs: each plant part and its job.', qAf: 'Vind die pare: elke plantdeel en sy werk.',
    pairs: [['Leaves', 'Make food using sunlight'], ['Stem', 'Holds the plant up'], ['Flower', 'Makes the seeds'], ['Fruit', 'Protects the seeds']], pairsAf: [['Blare', 'Maak kos met sonlig'], ['Stam', 'Hou die plant regop'], ['Blom', 'Maak die sade'], ['Vrug', 'Beskerm die sade']],
    explain: 'Each part of a plant has its own job.', explainAf: "Elke deel van 'n plant het sy eie werk." }
}));

/* ───────── Term 2 ───────── */
E.push(test(2,
  { states: 'Materials around us', solids: 'Solid materials', strengthen: 'Strengthening materials', frames: 'Frame structures' },
  { states: 'Materiale rondom ons', solids: 'Vaste materiale', strengthen: 'Materiale versterk', frames: 'Raamstrukture' }, {
  mcq: [
    mcq('states', 'Which material is a liquid?', 'Watter materiaal is \'n vloeistof?', ['Cooking oil', 'Wood', 'Stone', 'Air'], ['Kookolie', 'Hout', 'Klip', 'Lug'], 'Cooking oil flows and takes the shape of its container.', 'Kookolie vloei en neem die vorm van sy houer aan.'),
    mcq('states', 'Ice changes into water in the sun. What is this change called?', 'Ys verander in die son in water. Wat noem ons hierdie verandering?', ['Melting', 'Freezing', 'Condensing', 'Evaporating'], ['Smelt', 'Vries', 'Kondenseer', 'Verdamp'], 'A solid turning into a liquid when it is heated is melting.', "'n Vaste stof wat in 'n vloeistof verander as dit verhit word, is smelt."),
    mcq('states', 'Drops of water form on the outside of a cold glass. Which change makes them?', "Waterdruppels vorm aan die buitekant van 'n koue glas. Watter verandering maak hulle?", ['Condensing', 'Melting', 'Freezing', 'Evaporating'], ['Kondenseer', 'Smelt', 'Vries', 'Verdamp'], 'Water vapour in the air cools on the cold glass and condenses into liquid drops.', 'Waterdamp in die lug koel af op die koue glas en kondenseer tot vloeistofdruppels.', 'application'),
    mcq('states', 'In the water cycle, what forms when water vapour cools high up in the sky?', 'Wat vorm in die watersiklus as waterdamp hoog in die lug afkoel?', ['Clouds', 'Rivers', 'Ice caps', 'Soil'], ['Wolke', 'Riviere', 'Yskappe', 'Grond'], 'High up it is cold, so the vapour condenses into tiny drops: a cloud.', 'Hoog bo is dit koud, so die damp kondenseer tot klein druppeltjies: \'n wolk.'),
    mcq('solids', 'Which raw material is melted to make glass?', 'Watter rou materiaal word gesmelt om glas te maak?', ['Sand', 'Clay', 'Wool', 'Wood'], ['Sand', 'Klei', 'Wol', 'Hout'], 'Glass is made by melting sand.', 'Glas word gemaak deur sand te smelt.'),
    mcq('solids', 'Which property makes a material good for a raincoat?', "Watter eienskap maak 'n materiaal goed vir 'n reënjas?", ['Waterproof', 'Absorbent', 'Heavy', 'Hard'], ['Waterdig', 'Absorberend', 'Swaar', 'Hard'], 'A raincoat must keep the rain out, so water must run off it.', "'n Reënjas moet die reën uithou, so water moet daarvan afloop.", 'application'),
    mcq('strengthen', 'How can you make a sheet of paper strong enough to hold more coins as a bridge?', "Hoe kan jy 'n vel papier sterk genoeg maak om as 'n brug meer muntstukke te dra?", ['Fold it into a zigzag', 'Make it wet', 'Cut it in half', 'Crumple it into a ball'], ["Vou dit in 'n sigsag", 'Maak dit nat', 'Sny dit middeldeur', "Frommel dit in 'n bal"], 'Folds, especially many zigzag folds, make paper much stiffer and stronger.', 'Voue, veral baie sigsagvoue, maak papier baie stywer en sterker.', 'application'),
    mcq('frames', 'Why do we add a strut across a square frame?', "Hoekom sit ons 'n stut dwarsoor 'n vierkantige raam?", ['It makes two triangles, which keep their shape', 'It makes the frame lighter', 'It makes the frame wobble', 'It makes it look pretty'], ['Dit maak twee driehoeke, wat hulle vorm behou', 'Dit maak die raam ligter', 'Dit laat die raam wiebel', 'Dit laat dit mooi lyk'], 'A square wobbles, but a triangle keeps its shape. One strut turns a square into two triangles.', "'n Vierkant wiebel, maar 'n driehoek behou sy vorm. Een stut maak van 'n vierkant twee driehoeke.")
  ],
  tf: [
    tf('states', 'A gas keeps its shape.', "'n Gas behou sy vorm.", false, 'A gas spreads out and has no shape. A solid keeps its shape.', "'n Gas versprei en het geen vorm nie. 'n Vaste stof behou sy vorm."),
    tf('solids', 'Paper is made from plant fibres, mostly from wood.', 'Papier word van plantvesels gemaak, meestal van hout.', true, 'Wood chips are mashed with water into pulp, which is pressed and dried into paper.', 'Houtspaanders word met water tot pulp fyngedruk, wat tot papier gepers en gedroog word.'),
    tf('solids', 'Recycling old paper saves trees.', 'Om ou papier te herwin, spaar bome.', true, 'Old paper can be made into new paper, so fewer trees are cut down.', 'Ou papier kan nuwe papier word, so minder bome word afgekap.'),
    tf('strengthen', 'A tightly rolled paper strut with more layers is weaker than a loose one.', "'n Styf gerolde papierstut met meer lae is swakker as 'n los een.", false, 'Tighter rolls and more layers make a stronger strut.', "Stywer rolle en meer lae maak 'n sterker stut."),
    tf('frames', 'Our leg and arm bones work like strong struts.', 'Ons been- en armbene werk soos sterk stutte.', true, 'Our skeleton is a frame: the limb bones are struts.', "Ons geraamte is 'n raam: die ledemaatbene is stutte.")
  ],
  match: { type: 'match', topic: 'states', q: 'Match each change of state to what happens.', qAf: 'Pas elke toestandsverandering by wat gebeur.',
    pairs: [['Melting', 'Solid to liquid'], ['Freezing', 'Liquid to solid'], ['Evaporating', 'Liquid to gas'], ['Condensing', 'Gas to liquid']], pairsAf: [['Smelt', 'Vaste stof na vloeistof'], ['Vries', 'Vloeistof na vaste stof'], ['Verdamp', 'Vloeistof na gas'], ['Kondenseer', 'Gas na vloeistof']],
    explain: 'Heating melts and evaporates; cooling condenses and freezes.', explainAf: 'Verhitting smelt en verdamp; afkoeling kondenseer en vries.' },
  order: { type: 'order', topic: 'solids', q: 'Put the steps for making paper in order.', qAf: 'Sit die stappe om papier te maak in volgorde.',
    steps: ['Cut logs into tiny wood chips', 'Mash the chips with water into pulp', 'Spread the pulp in thin layers', 'Press and dry the layers'], stepsAf: ['Sny stompe in klein houtspaanders', 'Druk die spaanders met water fyn tot pulp', 'Sprei die pulp in dun lae uit', 'Pers en droog die lae'],
    explain: 'Trees → wood chips → pulp → thin layers → pressed and dried paper.', explainAf: 'Bome → houtspaanders → pulp → dun lae → gepers en gedroog tot papier.' },
  pairs: { type: 'pairs', topic: 'solids', q: 'Find the pairs: each raw material and the manufactured material made from it.', qAf: 'Vind die pare: elke rou materiaal en die vervaardigde materiaal wat daarvan gemaak word.',
    pairs: [['Sand', 'Glass'], ['Clay', 'Ceramic mug'], ['Coal and oil', 'Plastic'], ['Wool', 'Fabric']], pairsAf: [['Sand', 'Glas'], ['Klei', 'Keramiekbeker'], ['Steenkool en olie', 'Plastiek'], ['Wol', 'Materiaal']],
    explain: 'People change raw materials from nature into manufactured materials.', explainAf: 'Mense verander rou materiale uit die natuur in vervaardigde materiale.' }
}));

/* ───────── Term 3 ───────── */
E.push(test(3,
  { life: 'Energy for life', around: 'Energy around us', instruments: 'Musical instruments', sound: 'Sound' },
  { life: 'Energie vir lewe', around: 'Energie rondom ons', instruments: 'Musiekinstrumente', sound: 'Klank' }, {
  mcq: [
    mcq('life', 'Where do people get their energy from?', 'Waar kry mense hulle energie vandaan?', ['Food', 'Water only', 'Sleep only', 'Clothes'], ['Kos', 'Net water', 'Net slaap', 'Klere'], 'Food is like fuel for our bodies.', 'Kos is soos brandstof vir ons liggame.'),
    mcq('life', 'Where does the energy in all our food first come from?', 'Waar kom die energie in al ons kos eerste vandaan?', ['The Sun', 'The soil', 'The Moon', 'The rain'], ['Die Son', 'Die grond', 'Die Maan', 'Die reën'], 'Plants use sunlight to make food, and animals and people eat plants or animals that ate plants.', 'Plante gebruik sonlig om kos te maak, en diere en mense eet plante of diere wat plante geëet het.'),
    mcq('around', 'A torch gives out mainly which kind of energy?', "Watter soort energie gee 'n flits hoofsaaklik af?", ['Light', 'Sound', 'Movement', 'Stored food energy'], ['Lig', 'Klank', 'Beweging', 'Gestoorde kosenergie'], 'A torch is a source of light energy.', "'n Flits is 'n bron van ligenergie."),
    mcq('around', 'What is the input energy of an electric kettle?', "Wat is die insetenergie van 'n elektriese ketel?", ['Electricity', 'Heat', 'Sound', 'Light'], ['Elektrisiteit', 'Hitte', 'Klank', 'Lig'], 'Electricity goes in (input); heat comes out (output).', 'Elektrisiteit gaan in (inset); hitte kom uit (uitset).', 'application'),
    mcq('around', 'Which of these stores energy?', 'Watter een hiervan stoor energie?', ['Coal', 'A glass of water', 'A stone', 'Sand'], ['Steenkool', "'n Glas water", "'n Klip", 'Sand'], 'Coal stores energy: we burn it to get heat and light.', 'Steenkool stoor energie: ons brand dit om hitte en lig te kry.'),
    mcq('instruments', 'How do you put energy into a guitar?', "Hoe sit jy energie in 'n kitaar?", ['Pluck the strings', 'Blow into it', 'Shake it', 'Fill it with water'], ['Tokkel die snare', 'Blaas daarin', 'Skud dit', 'Vul dit met water'], 'Guitars and thumb pianos are plucked.', 'Kitare en duimklaviere word getokkel.'),
    mcq('sound', 'Which sound has the highest pitch?', 'Watter klank het die hoogste toonhoogte?', ['A bird singing', "A lion's roar", 'A big drum', 'A long string'], ["'n Voël wat sing", "'n Leeu se brul", "'n Groot trom", "'n Lang snaar"], 'High sounds come from fast vibrations, like a bird or a whistle.', "Hoë klanke kom van vinnige vibrasies, soos 'n voël of 'n fluitjie.", 'application'),
    mcq('sound', 'Which is the best way to protect your ears at a very loud place?', "Wat is die beste manier om jou ore by 'n baie harde plek te beskerm?", ['Wear earmuffs or earplugs', 'Turn your headphones up', 'Stand closer to the noise', 'Shout louder'], ['Dra oorskutte of oorproppe', 'Draai jou oorfone harder', 'Staan nader aan die geraas', 'Skree harder'], 'Move away, turn it down, cover your ears or wear earmuffs or earplugs.', 'Beweeg weg, draai dit sagter, bedek jou ore of dra oorskutte of oorproppe.', 'application')
  ],
  tf: [
    tf('life', 'We use energy even while we sleep.', 'Ons gebruik energie selfs terwyl ons slaap.', true, 'All the life processes need energy, even while you sleep.', 'Al die lewensprosesse het energie nodig, selfs terwyl jy slaap.'),
    tf('life', 'In an energy chain, the arrows show the direction the energy moves.', "In 'n energieketting wys die pyle die rigting waarin die energie beweeg.", true, 'Sun → grass → cow → person: the arrows point where the energy goes.', 'Son → gras → koei → mens: die pyle wys waarheen die energie gaan.'),
    tf('instruments', 'Instruments make sound because parts of them vibrate.', 'Instrumente maak klank omdat dele van hulle vibreer.', true, 'A drum skin, strings or the air in a tube vibrate to make sound.', "'n Tromvel, snare of die lug in 'n buis vibreer om klank te maak."),
    tf('sound', 'Sound cannot travel through water.', 'Klank kan nie deur water beweeg nie.', false, 'Sound travels through air, water and solids. It is fastest in solids.', 'Klank beweeg deur lug, water en vaste stowwe. Dit is die vinnigste in vaste stowwe.'),
    tf('sound', 'Loud noise that goes on for a long time can damage your hearing forever.', 'Harde geraas wat lank aanhou, kan jou gehoor vir altyd beskadig.', true, 'This is noise pollution. Protect your ears.', 'Dit is geraasbesoedeling. Beskerm jou ore.')
  ],
  match: { type: 'match', topic: 'instruments', q: 'Match each instrument to how you put energy into it.', qAf: 'Pas elke instrument by hoe jy energie daarin sit.',
    pairs: [['Flute', 'Blow'], ['Drum', 'Beat'], ['Thumb piano', 'Pluck'], ['Leg rattles', 'Shake']], pairsAf: [['Fluit', 'Blaas'], ['Trom', 'Slaan'], ['Duimklavier', 'Tokkel'], ['Beenratels', 'Skud']],
    explain: 'The input energy is movement: blowing, beating, plucking or shaking. The output is sound.', explainAf: 'Die insetenergie is beweging: blaas, slaan, tokkel of skud. Die uitset is klank.' },
  order: { type: 'order', topic: 'sound', q: 'Put the parts of the ear in the order the sound passes through them.', qAf: 'Sit die dele van die oor in die volgorde waarin die klank daardeur beweeg.',
    steps: ['Outer ear', 'Ear canal', 'Eardrum', 'Inner ear'], stepsAf: ['Buiteoor', 'Gehoorkanaal', 'Trommelvlies', 'Binneoor'],
    explain: 'Outer ear → ear canal → eardrum → tiny bones → inner ear; then a nerve carries the message to the brain.', explainAf: "Buiteoor → gehoorkanaal → trommelvlies → klein beentjies → binneoor; dan dra 'n senuwee die boodskap na die brein." },
  pairs: { type: 'pairs', topic: 'around', skill: 'application', q: 'Find the pairs: each machine and its useful output energy.', qAf: 'Vind die pare: elke masjien en sy nuttige uitsetenergie.',
    pairs: [['Kettle', 'Heat'], ['Torch', 'Light'], ['Radio', 'Sound'], ['Fan', 'Movement']], pairsAf: [['Ketel', 'Hitte'], ['Flits', 'Lig'], ['Radio', 'Klank'], ['Waaier', 'Beweging']],
    explain: 'Machines change input energy into a useful output: heat, light, sound or movement.', explainAf: "Masjiene verander insetenergie in 'n nuttige uitset: hitte, lig, klank of beweging." }
}));

/* ───────── Term 4 ───────── */
E.push(test(4,
  { earth: 'Planet Earth', sun: 'The Sun and the Earth', moon: 'The Moon', rockets: 'Rocket systems' },
  { earth: 'Planeet Aarde', sun: 'Die Son en die Aarde', moon: 'Die Maan', rockets: 'Vuurpylstelsels' }, {
  mcq: [
    mcq('earth', 'What shape is the Earth?', 'Watter vorm het die Aarde?', ['A sphere', 'A flat circle', 'A cube', 'A triangle'], ["'n Sfeer", "'n Plat sirkel", "'n Kubus", "'n Driehoek"], 'The Earth is round like a ball: a sphere.', "Die Aarde is rond soos 'n bal: 'n sfeer."),
    mcq('earth', 'About how much of the Earth\'s surface is covered with water?', 'Omtrent hoeveel van die Aarde se oppervlak is met water bedek?', ['About 7 parts out of 10', 'About 1 part out of 10', 'About half', 'All of it'], ['Omtrent 7 dele uit 10', 'Omtrent 1 deel uit 10', 'Omtrent die helfte', 'Alles'], 'About 70% of the surface is water and about 30% is land.', 'Omtrent 70% van die oppervlak is water en omtrent 30% is land.'),
    mcq('earth', 'Madagascar is land with water all around it. What is it?', "Madagaskar is land met water rondom. Wat is dit?", ['An island', 'A lake', 'A continent', 'An ocean'], ["'n Eiland", "'n Meer", "'n Kontinent", "'n Oseaan"], 'An island is land with water all around it. A lake is water with land all around it.', "'n Eiland is land met water rondom. 'n Meer is water met land rondom."),
    mcq('sun', 'What is the Sun?', 'Wat is die Son?', ['A star', 'A planet', 'A moon', 'A rock'], ["'n Ster", "'n Planeet", "'n Maan", "'n Rots"], 'The Sun is a star: a giant ball of hot, glowing gas.', "Die Son is 'n ster: 'n reuse bal van warm, gloeiende gas."),
    mcq('sun', 'How long does the Earth take to orbit the Sun once?', 'Hoe lank neem die Aarde om een keer om die Son te wentel?', ['About 365 days', 'One day', 'About 29½ days', 'One week'], ['Omtrent 365 dae', 'Een dag', 'Omtrent 29½ dae', 'Een week'], 'One trip around the Sun takes about 365 days: one year.', 'Een rondte om die Son neem omtrent 365 dae: een jaar.'),
    mcq('sun', 'What would happen to the Earth if it were much closer to the Sun?', 'Wat sou met die Aarde gebeur as dit baie nader aan die Son was?', ['It would be too hot for life', 'It would be too cold for life', 'Nothing would change', 'It would have more water'], ['Dit sou te warm wees vir lewe', 'Dit sou te koud wees vir lewe', 'Niks sou verander nie', 'Dit sou meer water hê'], 'The Earth is just the right distance from the Sun. Closer would be too hot; further would be too cold.', 'Die Aarde is net die regte afstand van die Son. Nader sou te warm wees; verder sou te koud wees.', 'application'),
    mcq('moon', 'Why does the Moon shine at night?', 'Hoekom skyn die Maan snags?', ["The Sun's light shines on it", 'It makes its own light', 'It is on fire', 'It reflects light from the Earth\'s cities'], ['Die Son se lig skyn daarop', 'Dit maak sy eie lig', 'Dit brand', "Dit weerkaats lig van die Aarde se stede"], 'The Moon does not make its own light. We see the part that sunlight shines on.', 'Die Maan maak nie sy eie lig nie. Ons sien die deel waarop sonlig skyn.'),
    mcq('rockets', 'Why does a rocket go up?', "Hoekom gaan 'n vuurpyl op?", ['It pushes hot gases out of its back end, downwards', 'It is lighter than air', 'Its wings lift it', 'The Moon pulls it up'], ['Dit stoot warm gasse by sy agterkant uit, afwaarts', 'Dit is ligter as lug', 'Sy vlerke lig dit op', 'Die Maan trek dit op'], 'The gases go down, so the rocket goes up, just like a balloon letting out air.', "Die gasse gaan af, so die vuurpyl gaan op, net soos 'n ballon wat lug uitlaat.", 'application')
  ],
  tf: [
    tf('earth', 'There are 7 continents on the Earth.', 'Daar is 7 kontinente op die Aarde.', true, 'Africa, Europe, Asia, North America, South America, Australia and Antarctica.', 'Afrika, Europa, Asië, Noord-Amerika, Suid-Amerika, Australië en Antarktika.'),
    tf('sun', 'It is safe to look straight at the Sun for a few minutes.', 'Dit is veilig om \'n paar minute lank reguit na die Son te kyk.', false, 'Never look straight at the Sun. It can damage your eyes.', 'Moet nooit reguit na die Son kyk nie. Dit kan jou oë beskadig.'),
    tf('moon', 'There is no air and no water on the Moon.', 'Daar is geen lug en geen water op die Maan nie.', true, 'Nothing can live on the Moon; astronauts must take air with them.', 'Niks kan op die Maan lewe nie; ruimtevaarders moet lug saamneem.'),
    tf('moon', 'The Moon is bigger than the Earth.', 'Die Maan is groter as die Aarde.', false, 'The Moon is smaller: about 4 Moons fit side by side across the Earth.', 'Die Maan is kleiner: omtrent 4 Mane pas langs mekaar oor die Aarde.'),
    tf('rockets', 'The input of a rocket system is fuel.', "Die inset van 'n vuurpylstelsel is brandstof.", true, 'Input: fuel. Process: the fuel burns. Output: the rocket moves.', 'Inset: brandstof. Proses: die brandstof brand. Uitset: die vuurpyl beweeg.')
  ],
  match: { type: 'match', topic: 'moon', q: 'Match each phase of the Moon to what we see.', qAf: 'Pas elke fase van die Maan by wat ons sien.',
    pairs: [['New moon', 'We cannot see the Moon'], ['Crescent', 'A thin curve of light'], ['Quarter', 'Half of the round face is lit'], ['Full moon', 'The whole round face is lit']], pairsAf: [['Nuwemaan', 'Ons kan die Maan nie sien nie'], ['Sekelmaan', "'n Dun boog lig"], ['Kwartier', 'Die helfte van die ronde gesig is verlig'], ['Volmaan', 'Die hele ronde gesig is verlig']],
    explain: 'The phases repeat every 29½ days, about a month.', explainAf: "Die fases herhaal elke 29½ dae, omtrent 'n maand." },
  order: { type: 'order', topic: 'rockets', q: 'Put these space events in order, from the earliest.', qAf: 'Sit hierdie ruimtegebeure in volgorde, van die vroegste af.',
    steps: ['Sputnik 1, the first satellite (1957)', 'Yuri Gagarin, the first person in space (1961)', 'Neil Armstrong and Buzz Aldrin walk on the Moon (1969)', 'Mark Shuttleworth, the first South African in space (2002)'], stepsAf: ['Spoetnik 1, die eerste satelliet (1957)', 'Joeri Gagarin, die eerste mens in die ruimte (1961)', 'Neil Armstrong en Buzz Aldrin loop op die Maan (1969)', 'Mark Shuttleworth, die eerste Suid-Afrikaner in die ruimte (2002)'],
    explain: '1957 → 1961 → 1969 → 2002.', explainAf: '1957 → 1961 → 1969 → 2002.' },
  pairs: { type: 'pairs', topic: 'sun', q: 'Find the pairs: each word and its meaning.', qAf: 'Vind die pare: elke woord en sy betekenis.',
    pairs: [['Orbit', 'The path of a planet around the Sun'], ['Crater', 'A round hole on the Moon'], ['Satellite', 'Carried into space by a rocket; helps with weather and phones'], ['Sphere', 'Round like a ball']], pairsAf: [['Wentelbaan', "Die pad van 'n planeet om die Son"], ['Krater', "'n Ronde gat op die Maan"], ['Satelliet', "Word deur 'n vuurpyl die ruimte in gedra; help met weer en fone"], ['Sfeer', "Rond soos 'n bal"]],
    explain: 'These words come from the Term 4 lessons on the Earth, the Sun, the Moon and rockets.', explainAf: 'Hierdie woorde kom uit die Kwartaal 4-lesse oor die Aarde, die Son, die Maan en vuurpyle.' }
}));

const mf = path.join(DIR, 'manifest.json'), man = JSON.parse(fs.readFileSync(mf, 'utf8'));
E.forEach(e => { const i = man.quizzes.findIndex(q => q.id === e.id); if (i >= 0) man.quizzes[i] = e; else man.quizzes.push(e); });
// Keep the manifest's one-entry-per-line style.
fs.writeFileSync(mf, '{\n  "version": ' + man.version + ',\n  "quizzes": [\n' + man.quizzes.map(q => '    ' + JSON.stringify(q).replace(/":/g, '": ').replace(/,"/g, ', "').replace(/^\{/, '{ ').replace(/\}$/, ' }')).join(',\n') + '\n  ]' + Object.keys(man).filter(k => k !== 'version' && k !== 'quizzes').map(k => ',\n  "' + k + '": ' + JSON.stringify(man[k])).join('') + '\n}\n');
console.log('wrote', E.map(e => e.id).join(', '));
