// Memory Mirror flashcards for Grade 7 Natural Sciences (Science Sage gr7), one deck per lesson, EN + AF.
// Run: node scripts/science-gr7/flashcards.js
// Writes assets/memory-mirror/science-sage-gr7-<strand>.json (one group per lesson folder, so assets/lesson-toc.js shows
// "Revise with flashcards" on each lesson) and adds the groups to assets/memory-mirror/manifest.json.
// Cards follow the lesson wording (scripts/science-gr7/lessons). Card: [q EN, a EN, q AF, a AF].
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..', '..', 'assets', 'memory-mirror');
const STRANDS = {
  life: { en: 'Life and Living', af: 'Lewe en Lewende Dinge' },
  matter: { en: 'Matter and Materials', af: 'Materie en Materiale' },
  energy: { en: 'Energy and Change', af: 'Energie en Verandering' },
  earth: { en: 'Planet Earth and Beyond', af: 'Planeet Aarde en die Ruimte' }
};
const G = {}; Object.keys(STRANDS).forEach(k => { G[k] = []; });
let n = 0;
const deck = (strand, slug, en, af, term, cards) => {
  n++;
  cards.forEach((c, i) => { if (c.length !== 4 || c.some(x => !x)) throw new Error(slug + ' card ' + (i + 1)); });
  G[strand].push({ lesson: slug, title: { en, af }, term, papers: [], cards: cards.map((c, i) => ({ id: 'g7ns' + n + '-' + String(i + 1).padStart(2, '0'), q: c[0], a: c[1], qAf: c[2], aAf: c[3] })) });
};

/* ── Term 1 ── */
deck('life', 'biosphere', 'The biosphere', 'Die biosfeer', 1, [
  ['What is the biosphere?', 'The part of the Earth where living things are found. It includes the soil and rocks, the water and the air.', 'Wat is die biosfeer?', 'Die deel van die Aarde waar lewende dinge voorkom. Dit sluit die grond en rotse, die water en die lug in.'],
  ['What is the lithosphere?', 'The soil and rocks of the Earth.', 'Wat is die litosfeer?', 'Die grond en rotse van die Aarde.'],
  ['What is the hydrosphere?', 'All the Earth’s water: oceans, rivers, dams, groundwater and ice.', 'Wat is die hidrosfeer?', 'Al die water op Aarde: oseane, riviere, damme, grondwater en ys.'],
  ['What is the atmosphere?', 'The layer of gases around the Earth.', 'Wat is die atmosfeer?', 'Die laag gasse rondom die Aarde.'],
  ['Name the seven life processes.', 'Feeding, growth, reproduction, respiration, excretion, sensitivity and movement.', 'Noem die sewe lewensprosesse.', 'Voeding, groei, voortplanting, respirasie, uitskeiding, sensitiwiteit en beweging.'],
  ['What is respiration?', 'Releasing energy from food inside the body.', 'Wat is respirasie?', 'Om energie uit kos binne die liggaam vry te stel.'],
  ['What is excretion?', 'Getting rid of waste that the body has made.', 'Wat is uitskeiding?', 'Om ontslae te raak van afval wat die liggaam gemaak het.'],
  ['A car moves, uses fuel and gives off waste gases. Why is it not living?', 'It does not grow or reproduce. A living thing carries out all seven life processes.', '’n Motor beweeg, gebruik brandstof en gee afvalgasse af. Hoekom is dit nie lewend nie?', 'Dit groei nie en plant nie voort nie. ’n Lewende ding voer al sewe lewensprosesse uit.'],
  ['Name five things that living things need.', 'Energy, gases, water, soil and a favourable temperature.', 'Noem vyf dinge wat lewende dinge nodig het.', 'Energie, gasse, water, grond en ’n gunstige temperatuur.'],
  ['How is a fish adapted to life in water?', 'It has fins to move easily through water, and gills to take in oxygen from the water.', 'Hoe is ’n vis by die lewe in water aangepas?', 'Dit het vinne om maklik deur water te beweeg, en kieue om suurstof uit die water op te neem.'],
  ['What is the control in an investigation with seedlings?', 'The pot that is kept in good conditions. You compare the other pots with it.', 'Wat is die kontrole in ’n ondersoek met saailinge?', 'Die pot wat in goeie toestande gehou word. Jy vergelyk die ander potte daarmee.']
]);
deck('life', 'biodiversity', 'Biodiversity and classification', 'Biodiversiteit en klassifikasie', 1, [
  ['What is the Earth’s biodiversity?', 'All the plants, animals and microorganisms on Earth, together with their habitats.', 'Wat is die Aarde se biodiversiteit?', 'Al die plante, diere en mikroörganismes op Aarde, saam met hulle habitatte.'],
  ['What does it mean to classify living things?', 'To sort them into groups according to the characteristics that they share.', 'Wat beteken dit om lewende dinge te klassifiseer?', 'Om hulle in groepe te sorteer volgens die kenmerke wat hulle deel.'],
  ['Name the five kingdoms.', 'Bacteria, protista, fungi, plants and animals.', 'Noem die vyf ryke.', 'Bakterieë, protista, swamme, plante en diere.'],
  ['What is special about the cell of a bacterium?', 'It has no nucleus.', 'Wat is besonders aan ’n bakterie se sel?', 'Dit het nie ’n kern nie.'],
  ['To which kingdom do mushrooms, moulds and yeast belong? How do they feed?', 'Fungi. They absorb food from dead or living things.', 'Aan watter ryk behoort paddastoele, muwwe en gis? Hoe voed hulle?', 'Swamme. Hulle neem kos uit dooie of lewende dinge op.'],
  ['Name the seven levels of classification from the largest to the smallest.', 'Kingdom, phylum, class, order, family, genus, species.', 'Noem die sewe vlakke van klassifikasie van die grootste tot die kleinste.', 'Ryk, filum, klas, orde, familie, genus, spesie.'],
  ['Which two parts make up a scientific name?', 'The genus and the species, for example Panthera leo (lion).', 'Uit watter twee dele bestaan ’n wetenskaplike naam?', 'Die genus en die spesie, byvoorbeeld Panthera leo (leeu).'],
  ['What do a lion (Panthera leo) and a leopard (Panthera pardus) share?', 'The same genus. They are different species.', 'Wat deel ’n leeu (Panthera leo) en ’n luiperd (Panthera pardus)?', 'Dieselfde genus. Hulle is verskillende spesies.'],
  ['What is an observable feature? Give two examples.', 'Something that we can see, such as shape, colour, size or the number of legs (any two).', 'Wat is ’n waarneembare kenmerk? Gee twee voorbeelde.', 'Iets wat ons kan sien, soos vorm, kleur, grootte of die aantal pote (enige twee).'],
  ['Give two differences between plants and animals.', 'Plants stay in one place and make their own food. Most animals move around, and they eat plants or other animals.', 'Gee twee verskille tussen plante en diere.', 'Plante bly op een plek en maak hulle eie kos. Die meeste diere beweeg rond, en hulle eet plante of ander diere.'],
  ['How does an identification key work?', 'At each step it asks a question with only two answers. Each answer leads you closer to the name.', 'Hoe werk ’n sleutel waarmee ons dinge identifiseer?', 'By elke stap vra dit ’n vraag met net twee antwoorde. Elke antwoord bring jou nader aan die naam.']
]);
deck('life', 'animal-diversity', 'The diversity of animals', 'Die verskeidenheid van diere', 1, [
  ['What is the difference between vertebrates and invertebrates?', 'Vertebrates have a backbone. Invertebrates do not.', 'Wat is die verskil tussen vertebrate en invertebrate?', 'Vertebrate het ’n ruggraat. Invertebrate het nie een nie.'],
  ['What is the backbone made of, and what does it do?', 'A row of small bones called vertebrae. It holds up the body and protects the nerves inside it.', 'Waaruit bestaan die ruggraat, en wat doen dit?', '’n Ry klein beentjies wat werwels genoem word. Dit hou die liggaam regop en beskerm die senuwees daarbinne.'],
  ['Name the five classes of vertebrates.', 'Fish, amphibians, reptiles, birds and mammals.', 'Noem die vyf klasse vertebrate.', 'Visse, amfibieë, reptiele, voëls en soogdiere.'],
  ['Which features show that an animal is a mammal?', 'It has hair or fur, breathes with lungs and feeds its young on milk.', 'Watter kenmerke wys dat ’n dier ’n soogdier is?', 'Dit het hare of pels, haal met longe asem en voed sy kleintjies met melk.'],
  ['What is the difference between the skin of an amphibian and the skin of a reptile?', 'An amphibian has smooth, moist skin. A reptile has dry skin with scales.', 'Wat is die verskil tussen die vel van ’n amfibie en die vel van ’n reptiel?', '’n Amfibie het ’n gladde, klam vel. ’n Reptiel het ’n droë vel met skubbe.'],
  ['Which two classes of vertebrates keep a warm body temperature?', 'Birds and mammals.', 'Watter twee klasse vertebrate se liggaamstemperatuur bly warm?', 'Voëls en soogdiere.'],
  ['Why is a dolphin a mammal and not a fish?', 'It breathes with lungs and feeds its calf on milk.', 'Hoekom is ’n dolfyn ’n soogdier en nie ’n vis nie?', 'Dit haal met longe asem en voed sy kalfie met melk.'],
  ['Which two features do all arthropods have?', 'A hard outer covering (exoskeleton) and jointed legs.', 'Watter twee kenmerke het alle geleedpotiges?', '’n Harde buitebedekking (eksoskelet) en gelede pote.'],
  ['How many body parts and legs does an insect have?', 'Three body parts and six legs.', 'Hoeveel liggaamsdele en pote het ’n insek?', 'Drie liggaamsdele en ses pote.'],
  ['How many body parts and legs does an arachnid have? Give an example.', 'Two body parts and eight legs. Examples: spider, scorpion.', 'Hoeveel liggaamsdele en pote het ’n spinagtige? Gee ’n voorbeeld.', 'Twee liggaamsdele en agt pote. Voorbeelde: spinnekop, skerpioen.'],
  ['What is a mollusc? Give two examples.', 'An invertebrate with a soft body, and often a shell. Examples: snail, mussel, octopus (any two).', 'Wat is ’n weekdier? Gee twee voorbeelde.', '’n Invertebraat met ’n sagte liggaam, en dikwels ’n skulp. Voorbeelde: slak, mossel, seekat (enige twee).']
]);
deck('life', 'plant-diversity', 'The diversity of plants', 'Die verskeidenheid van plante', 1, [
  ['Name two kinds of plants without seeds. What do they make instead?', 'Ferns and mosses. They make spores.', 'Noem twee soorte plante sonder sade. Wat maak hulle in plaas daarvan?', 'Varings en mosse. Hulle maak spore.'],
  ['What is the difference between a spore and a seed?', 'A spore is one tiny cell without a food store. A seed holds a young plant, a food store and a seed coat.', 'Wat is die verskil tussen ’n spoor en ’n saad?', '’n Spoor is een piepklein sel sonder ’n kosvoorraad. ’n Saad bevat ’n jong plantjie, ’n kosvoorraad en ’n saadhuid.'],
  ['What are gymnosperms? Give two examples.', 'Plants that make their seeds in cones. Examples: cycad, pine, yellowwood (any two).', 'Wat is gimnosperme? Gee twee voorbeelde.', 'Plante wat hulle sade in keëls maak. Voorbeelde: broodboom, den, geelhout (enige twee).'],
  ['What are angiosperms? Give two examples.', 'Plants that make their seeds in flowers. Examples: protea, grass, fruit tree (any two).', 'Wat is angiosperme? Gee twee voorbeelde.', 'Plante wat hulle sade in blomme maak. Voorbeelde: protea, gras, vrugteboom (enige twee).'],
  ['Why are many of South Africa’s cycads in danger?', 'People steal them from nature.', 'Hoekom is baie van Suid-Afrika se broodbome in gevaar?', 'Mense steel hulle uit die natuur.'],
  ['What is a cotyledon?', 'A seed leaf inside a seed.', 'Wat is ’n kotiel?', '’n Saadlob binne-in ’n saad.'],
  ['How many cotyledons do monocotyledons and dicotyledons have?', 'Monocotyledons have one. Dicotyledons have two.', 'Hoeveel saadlobbe het monokotiele en dikotiele?', 'Monokotiele het een. Dikotiele het twee.'],
  ['How do the leaves of monocots and dicots differ?', 'Monocots have long, narrow leaves with parallel veins. Dicots have broad leaves with a network of veins.', 'Hoe verskil die blare van monokotiele en dikotiele?', 'Monokotiele het lang, smal blare met parallelle are. Dikotiele het breë blare met ’n netwerk van are.'],
  ['How do the roots of monocots and dicots differ?', 'Monocots have many thin roots (fibrous roots). Dicots have one main root with side roots (taproot).', 'Hoe verskil die wortels van monokotiele en dikotiele?', 'Monokotiele het baie dun wortels (bywortels). Dikotiele het een hoofwortel met sywortels (penwortel).'],
  ['A flower has six petals. Is the plant more likely a monocot or a dicot?', 'A monocot. Its petals are in multiples of three.', '’n Blom het ses kroonblare. Is die plant eerder ’n monokotiel of ’n dikotiel?', '’n Monokotiel. Die kroonblare kom in veelvoude van drie voor.'],
  ['Are these monocots or dicots: maize, bean, onion, sunflower?', 'Monocots: maize and onion. Dicots: bean and sunflower.', 'Is hierdie plante monokotiele of dikotiele: mielie, boontjie, ui, sonneblom?', 'Monokotiele: mielie en ui. Dikotiele: boontjie en sonneblom.']
]);
deck('life', 'flowers-pollination', 'Flowers and pollination', 'Blomme en bestuiwing', 1, [
  ['What is the function of flowers?', 'They are the sexual organs of angiosperms. Seeds are produced in them.', 'Wat is die funksie van blomme?', 'Hulle is die geslagsorgane van angiosperme. Sade word daarin gevorm.'],
  ['What is the male part of a flower called, and what are its two parts?', 'The stamen. It has an anther on a thin stalk, the filament.', 'Wat word die manlike deel van ’n blom genoem, en wat is die twee dele daarvan?', 'Die meeldraad. Dit het ’n helmknop op ’n dun steeltjie, die helmdraad.'],
  ['What does the anther make?', 'Pollen, which contains the male sex cells.', 'Wat maak die helmknop?', 'Stuifmeel, wat die manlike geslagselle bevat.'],
  ['Name the three female parts of a flower from top to bottom.', 'Stigma, style and ovary.', 'Noem die drie vroulike dele van ’n blom van bo na onder.', 'Stempel, styl en vrugbeginsel.'],
  ['What is inside the ovary of a flower?', 'The ovules, in which the female sex cells are produced.', 'Wat is binne-in die vrugbeginsel van ’n blom?', 'Die saadknoppe, waarin die vroulike geslagselle gevorm word.'],
  ['What do petals and sepals do?', 'Petals attract pollinators with colour and scent. Sepals protect the flower while it is a bud.', 'Wat doen kroonblare en kelkblare?', 'Kroonblare lok bestuiwers met kleur en geur. Kelkblare beskerm die blom terwyl dit ’n knop is.'],
  ['What is pollination?', 'The transfer of pollen from the anthers to the stigma of a flower of the same species.', 'Wat is bestuiwing?', 'Die oordrag van stuifmeel van die helmknoppe na die stempel van ’n blom van dieselfde spesie.'],
  ['What is cross-pollination?', 'Pollen moves from one plant to another plant of the same species.', 'Wat is kruisbestuiwing?', 'Stuifmeel beweeg van een plant na ’n ander plant van dieselfde spesie.'],
  ['What is a pollinator? Give two examples.', 'An animal that carries pollen between flowers. Examples: insects, birds, bats (any two).', 'Wat is ’n bestuiwer? Gee twee voorbeelde.', '’n Dier wat stuifmeel tussen blomme dra. Voorbeelde: insekte, voëls, vlermuise (enige twee).'],
  ['What does a wind-pollinated flower look like?', 'Small and green, without scent or nectar, with long stamens that hang out and a lot of light pollen.', 'Hoe lyk ’n blom wat deur wind bestuif word?', 'Klein en groen, sonder geur of nektar, met lang meeldrade wat uithang en baie ligte stuifmeel.'],
  ['What does a typical bird-pollinated flower look like?', 'Strong, red or orange and often tube-shaped, with plenty of nectar but little scent.', 'Hoe lyk ’n tipiese blom wat deur voëls bestuif word?', 'Stewig, rooi of oranje en dikwels buisvormig, met baie nektar maar min geur.']
]);
deck('life', 'fertilisation-seeds', 'Fertilisation, fruit and seeds', 'Bevrugting, vrugte en sade', 1, [
  ['What is fertilisation?', 'The joining of a male sex cell with a female sex cell.', 'Wat is bevrugting?', 'Die vereniging van ’n manlike geslagsel met ’n vroulike geslagsel.'],
  ['Where does fertilisation take place in a flowering plant?', 'Inside the ovule.', 'Waar vind bevrugting in ’n blomplant plaas?', 'Binne-in die saadknop.'],
  ['What is the difference between pollination and fertilisation?', 'Pollination brings pollen to the stigma. Fertilisation is when the sex cells join.', 'Wat is die verskil tussen bestuiwing en bevrugting?', 'Bestuiwing bring stuifmeel na die stempel. Bevrugting is wanneer die geslagselle verenig.'],
  ['How do the male sex cells get from the stigma to the ovule?', 'The pollen grain grows a pollen tube down through the style, and they travel down it.', 'Hoe kom die manlike geslagselle van die stempel by die saadknop?', 'Die stuifmeelkorrel groei ’n stuifmeelbuis deur die styl af, en hulle beweeg daarin af.'],
  ['What is the endosperm?', 'Starchy food for the developing seed.', 'Wat is die endosperm?', 'Styselryke kos vir die saad wat ontwikkel.'],
  ['What do the ovule and the ovary become after fertilisation?', 'The ovule becomes a seed. The ovary becomes the fruit.', 'Wat word die saadknop en die vrugbeginsel na bevrugting?', 'Die saadknop word ’n saad. Die vrugbeginsel word die vrug.'],
  ['Why is a tomato a fruit to a scientist?', 'It grows from the ovary of the flower and contains seeds.', 'Hoekom is ’n tamatie vir ’n wetenskaplike ’n vrug?', 'Dit groei uit die vrugbeginsel van die blom en bevat sade.'],
  ['What is germination, and what does a seed need for it?', 'The seed starts to grow. It needs water, oxygen and the right temperature.', 'Wat is ontkieming, en wat het ’n saad daarvoor nodig?', 'Die saad begin groei. Dit het water, suurstof en die regte temperatuur nodig.'],
  ['What is seed dispersal, and why is it useful?', 'The spreading of seeds away from the parent plant. Young plants then do not have to share the same light, water and minerals.', 'Wat is saadverspreiding, en hoekom is dit nuttig?', 'Die verspreiding van sade weg van die ouerplant af. Jong plante hoef dan nie dieselfde lig, water en minerale te deel nie.'],
  ['Name four ways in which seeds are spread.', 'By wind, by water, by animals, or the fruit bursts open.', 'Noem vier maniere waarop sade versprei word.', 'Deur wind, deur water, deur diere, of die vrug bars oop.'],
  ['A seed has tiny hooks. How is it spread?', 'By animals. The hooks cling to their fur.', '’n Saad het klein hakies. Hoe word dit versprei?', 'Deur diere. Die hakies klou aan hulle pels vas.']
]);
deck('life', 'human-reproduction', 'Human reproduction', 'Menslike voortplanting', 1, [
  ['What is puberty?', 'The time when a child’s body develops into an adult body that is able to reproduce.', 'Wat is puberteit?', 'Die tyd wanneer ’n kind se liggaam ontwikkel tot ’n volwasse liggaam wat kan voortplant.'],
  ['What are hormones?', 'Chemical messengers that travel in the blood.', 'Wat is hormone?', 'Chemiese boodskappers wat in die bloed beweeg.'],
  ['Name the main hormone of puberty in boys and in girls, and where each is made.', 'Boys: testosterone, made in the testes. Girls: oestrogen, made in the ovaries.', 'Noem die belangrikste hormoon van puberteit by seuns en by meisies, en waar elkeen gemaak word.', 'Seuns: testosteroon, in die testes. Meisies: estrogeen, in die ovariums.'],
  ['Name two changes of puberty that both boys and girls have.', 'They grow fast, sweat more, may get pimples, and hair grows under the arms (any two).', 'Noem twee veranderinge van puberteit wat by seuns én meisies voorkom.', 'Hulle groei vinnig, sweet meer, kry dalk puisies, en hare groei onder die arms (enige twee).'],
  ['What is fertilisation in humans?', 'A sperm cell from a man joins with an egg cell from a woman.', 'Wat is bevrugting by mense?', '’n Spermsel van ’n man verenig met ’n eiersel van ’n vrou.'],
  ['What do the testes do?', 'They make sperm cells and testosterone.', 'Wat doen die testes?', 'Hulle maak spermselle en testosteroon.'],
  ['What do the ovaries do?', 'They store and release egg cells, and make oestrogen.', 'Wat doen die ovariums?', 'Hulle berg eierselle en stel hulle vry, en maak estrogeen.'],
  ['Where does fertilisation happen, and where does the baby grow?', 'Fertilisation happens in an oviduct. The baby grows in the uterus.', 'Waar vind bevrugting plaas, en waar groei die baba?', 'Bevrugting vind in ’n eierleier plaas. Die baba groei in die uterus.'],
  ['What is ovulation?', 'An ovary releases an egg cell, about once a month.', 'Wat is ovulasie?', '’n Ovarium stel ’n eiersel vry, omtrent een keer per maand.'],
  ['What is menstruation?', 'If the egg is not fertilised, the lining of the uterus breaks down and leaves the body through the vagina as blood and tissue.', 'Wat is menstruasie?', 'As die eiersel nie bevrug word nie, breek die voering van die uterus af en verlaat dit die liggaam deur die vagina as bloed en weefsel.'],
  ['What is the only method that always prevents pregnancy and sexually transmitted infections?', 'Not having sex.', 'Wat is die enigste metode wat altyd swangerskap en seksueel oordraagbare infeksies voorkom?', 'Om nie seks te hê nie.'],
  ['What is HIV, and how does it spread?', 'A virus that attacks the immune system. It spreads through unprotected sex, infected blood and from a mother to her baby.', 'Wat is MIV, en hoe versprei dit?', '’n Virus wat die immuunstelsel aanval. Dit versprei deur onbeskermde seks, besmette bloed en van ’n ma na haar baba.'],
  ['Somebody touches you in a way that feels wrong. What can you do?', 'Tell an adult whom you trust, or call Childline on 116 for free. It is never your fault.', 'Iemand raak aan jou op ’n manier wat verkeerd voel. Wat kan jy doen?', 'Vertel dit vir ’n grootmens wat jy vertrou, of bel Childline gratis by 116. Dit is nooit jou skuld nie.']
]);
deck('life', 'variation', 'Variation', 'Variasie', 1, [
  ['What is variation?', 'The differences between living things of the same species.', 'Wat is variasie?', 'Die verskille tussen lewende dinge van dieselfde spesie.'],
  ['When do two living things belong to the same species?', 'When they can breed with each other and their young can also have young.', 'Wanneer behoort twee lewende dinge aan dieselfde spesie?', 'As hulle met mekaar kan voortplant en hulle kleintjies ook kleintjies kan kry.'],
  ['Why are a horse and a donkey two species?', 'Their young, mules, can almost never have young of their own.', 'Hoekom is ’n perd en ’n donkie twee spesies?', 'Hulle kleintjies, muile, kan byna nooit self kleintjies kry nie.'],
  ['What kind of graph shows the heights of a class in groups?', 'A bar graph. Most learners fall in the middle groups.', 'Watter soort grafiek wys ’n klas se lengtes in groepe?', '’n Staafgrafiek. Die meeste leerders val in die middelste groepe.'],
  ['Name two features that are mostly inherited.', 'Natural eye colour, natural hair colour, blood type (any two).', 'Noem twee kenmerke wat meestal geërf word.', 'Natuurlike oogkleur, natuurlike haarkleur, bloedgroep (enige twee).'],
  ['Name two features that come from your surroundings.', 'A scar, a language that you speak, pierced ears (any two).', 'Noem twee kenmerke wat van jou omgewing kom.', '’n Letsel, ’n taal wat jy praat, gaatjies in jou ore (enige twee).'],
  ['Why is height a mixture of inheritance and surroundings?', 'Your parents pass on a possible height, but food, sleep and health decide how close you get to it.', 'Hoekom is lengte ’n mengsel van oorerwing en omgewing?', 'Jou ouers gee ’n moontlike lengte aan, maar kos, slaap en gesondheid bepaal hoe naby jy daaraan kom.'],
  ['Why do brothers and sisters differ?', 'Each child gets a new mixture of features from both parents.', 'Hoekom verskil broers en susters?', 'Elke kind kry ’n nuwe mengsel van kenmerke van albei ouers.'],
  ['Why is variation useful to a species?', 'If a disease or a drought strikes, some members may survive because they are a little different.', 'Hoekom is variasie vir ’n spesie nuttig?', 'As ’n siekte of ’n droogte toeslaan, kan party lede dalk oorleef omdat hulle ’n bietjie anders is.'],
  ['12 of 20 people can roll their tongues. What percentage is that?', '12 ÷ 20 × 100 = 60%', '12 uit 20 mense kan hulle tong rol. Watter persentasie is dit?', '12 ÷ 20 × 100 = 60%']
]);

/* ── Term 2 ── */
deck('matter', 'properties-of-materials', 'Properties of materials', 'Eienskappe van materiale', 2, [
  ['What do the physical properties of a material tell us?', 'What it is like and what it can do. They decide what we use it for.', 'Wat sê die fisiese eienskappe van ’n materiaal vir ons?', 'Hoe dit is en wat dit kan doen. Hulle bepaal waarvoor ons dit gebruik.'],
  ['What is the strength of a material?', 'How much force it can take before it breaks.', 'Wat is die sterkte van ’n materiaal?', 'Hoeveel krag dit kan weerstaan voordat dit breek.'],
  ['What does “flexible” mean?', 'It bends without breaking.', 'Wat beteken “buigbaar”?', 'Dit buig sonder om te breek.'],
  ['Which conducts electricity well: copper or plastic?', 'Copper. Plastic does not.', 'Watter een gelei elektrisiteit goed: koper of plastiek?', 'Koper. Plastiek doen dit nie.'],
  ['What is the melting point?', 'The temperature at which a solid becomes a liquid.', 'Wat is die smeltpunt?', 'Die temperatuur waarby ’n vaste stof ’n vloeistof word.'],
  ['What is the boiling point?', 'The temperature at which a liquid starts to boil and changes quickly into a gas.', 'Wat is die kookpunt?', 'Die temperatuur waarby ’n vloeistof begin kook en vinnig in ’n gas verander.'],
  ['What happens to the temperature of water while it boils?', 'It stays the same. The extra heat changes the liquid into a gas.', 'Wat gebeur met water se temperatuur terwyl dit kook?', 'Dit bly dieselfde. Die ekstra hitte verander die vloeistof in ’n gas.'],
  ['Why does water boil at about 94 °C in Johannesburg and at 100 °C at the coast?', 'Johannesburg is high above the sea, so the air pressure is lower.', 'Hoekom kook water in Johannesburg by omtrent 94 °C en by die kus by 100 °C?', 'Johannesburg is hoog bo die see, en daarom is die lugdruk laer.'],
  ['Besides its physical properties, what else do we think about when we choose a material?', 'Its cost, colour and texture, and its effect on the environment.', 'Waaraan dink ons nog, behalwe fisiese eienskappe, as ons ’n materiaal kies?', 'Die koste, kleur en tekstuur, en die uitwerking op die omgewing.'],
  ['Name one way in which each harms the environment: metals, plastics, fuels.', 'Metals: mines can pollute water. Plastics: they do not rot. Fuels: burning them pollutes the air.', 'Noem een manier waarop elkeen die omgewing skaad: metale, plastiek, brandstof.', 'Metale: myne kan water besoedel. Plastiek: dit verrot nie. Brandstof: dit besoedel die lug as dit brand.']
]);
deck('matter', 'separating-mixtures', 'Separating mixtures', 'Skeiding van mengsels', 2, [
  ['What is a mixture?', 'Two or more substances together that keep their own physical properties.', 'Wat is ’n mengsel?', 'Twee of meer stowwe saam wat hulle eie fisiese eienskappe behou.'],
  ['When do you use sieving?', 'For solids with different sizes, such as stones and sand.', 'Wanneer gebruik jy ’n sif?', 'Vir vaste stowwe van verskillende groottes, soos klippe en sand.'],
  ['When do you use filtration?', 'To separate a solid that has not dissolved from a liquid, such as sand from water.', 'Wanneer gebruik jy filtrering?', 'Om ’n vaste stof wat nie opgelos het nie, van ’n vloeistof te skei, soos sand van water.'],
  ['What are the residue and the filtrate?', 'The residue stays on the filter paper. The filtrate is the liquid that goes through.', 'Wat is die residu en die filtraat?', 'Die residu bly op die filtreerpapier agter. Die filtraat is die vloeistof wat deurgaan.'],
  ['Why can you not filter salt out of salt water?', 'The salt has dissolved, so it goes through the paper with the water.', 'Hoekom kan jy nie sout uit soutwater filtreer nie?', 'Die sout het opgelos en gaan saam met die water deur die papier.'],
  ['How do you separate iron filings and sand?', 'With a magnet. It attracts the iron.', 'Hoe skei jy ystervylsels en sand?', 'Met ’n magneet. Dit trek die yster aan.'],
  ['How do you get salt back from sea water?', 'By evaporation. The water changes into a gas and the salt stays behind.', 'Hoe kry jy sout uit seewater terug?', 'Deur verdamping. Die water verander in ’n gas en die sout bly agter.'],
  ['What are the two steps of distillation?', 'The liquid boils and becomes a gas. Then the gas cools and condenses back into a liquid in another container.', 'Wat is die twee stappe van distillasie?', 'Die vloeistof kook en word ’n gas. Dan koel die gas af en kondenseer dit terug na ’n vloeistof in ’n ander houer.'],
  ['What can distillation do that evaporation cannot?', 'It also collects the pure liquid.', 'Wat kan distillasie doen wat verdamping nie kan nie?', 'Dit vang ook die suiwer vloeistof op.'],
  ['What does a Liebig condenser do?', 'It cools the gas with cold water that flows around the inner tube.', 'Wat doen ’n Liebig-kondensator?', 'Dit koel die gas af met koue water wat om die binneste buis vloei.'],
  ['What is chromatography used for?', 'To separate the different colours in an ink.', 'Waarvoor word chromatografie gebruik?', 'Om die verskillende kleure in ’n ink te skei.'],
  ['In chromatography, which dyes move the furthest?', 'Those that dissolve well in the solvent and do not cling to the paper.', 'Watter kleurstowwe beweeg in chromatografie die verste?', 'Dié wat goed in die oplosmiddel oplos en nie aan die papier vasklou nie.']
]);
deck('matter', 'sorting-recycling', 'Sorting and recycling', 'Sorteer en herwin', 2, [
  ['Name four kinds of materials that can be recycled.', 'Metal, glass, paper (and cardboard) and many plastics.', 'Noem vier soorte materiale wat herwin kan word.', 'Metaal, glas, papier (en karton) en baie soorte plastiek.'],
  ['What is organic waste, and what can you do with it?', 'Waste that rots, such as peels, leaves and grass. You can make compost with it.', 'Wat is organiese afval, en wat kan jy daarmee doen?', 'Afval wat verrot, soos skille, blare en gras. Jy kan kompos daarvan maak.'],
  ['Why do batteries, light bulbs and paint go to a special drop-off?', 'They contain harmful substances.', 'Hoekom gaan batterye, gloeilampe en verf na ’n spesiale aflaaipunt?', 'Hulle bevat skadelike stowwe.'],
  ['Put in the best order: recycle, reduce, reuse.', 'Reduce first, then reuse, and only then recycle.', 'Plaas in die beste volgorde: herwin, verminder, hergebruik.', 'Verminder eers, hergebruik dan, en herwin eers daarna.'],
  ['Why is it best to sort waste at home?', 'Leftover food can make clean paper useless for recycling.', 'Hoekom is dit die beste om afval tuis te sorteer?', 'Oorskietkos kan skoon papier onbruikbaar maak vir herwinning.'],
  ['How does a sorting centre separate steel cans and light paper from the rest?', 'A magnet pulls out the steel cans. Air blows the light paper away.', 'Hoe skei ’n sorteersentrum staalblikke en ligte papier van die res?', '’n Magneet trek die staalblikke uit. Lug blaas die ligte papier weg.'],
  ['What do waste reclaimers do?', 'They collect recyclable materials from bins and landfills and earn money with it.', 'Wat doen afvalherwinners?', 'Hulle versamel herwinbare materiaal uit vullisdromme en op stortingsterreine en verdien geld daarmee.'],
  ['Why does a modern landfill have a strong lining?', 'So that dirty water cannot leak into the soil.', 'Hoekom het ’n moderne stortingsterrein ’n sterk voering?', 'Sodat vuil water nie in die grond kan inlek nie.'],
  ['How does badly managed waste spread disease?', 'Rats, flies and mosquitoes breed in rubbish and dirty water.', 'Hoe versprei afval wat swak bestuur word, siektes?', 'Rotte, vlieë en muskiete broei in rommel en vuil water.'],
  ['Why should you never burn plastic?', 'It gives off poisonous smoke.', 'Hoekom moet jy nooit plastiek verbrand nie?', 'Dit gee giftige rook af.']
]);
deck('matter', 'acids-bases-neutrals', 'Acids, bases and neutrals', 'Sure, basisse en neutrale stowwe', 2, [
  ['Name four tastes that your tongue can sense.', 'Sweet, sour, salty and bitter.', 'Noem vier smake wat jou tong kan waarneem.', 'Soet, suur, sout en bitter.'],
  ['Why do we never taste a substance to find out what it is?', 'Many substances are poisonous or can burn you.', 'Hoekom proe ons nooit ’n stof om uit te vind wat dit is nie?', 'Baie stowwe is giftig of kan jou brand.'],
  ['How do acids taste? Name two acids.', 'Sour. Examples: lemon juice, vinegar, tartaric acid (any two).', 'Hoe proe sure? Noem twee sure.', 'Suur. Voorbeelde: suurlemoensap, asyn, wynsteensuur (enige twee).'],
  ['How do bases taste and feel? Name two bases.', 'Bitter and slippery. Examples: bicarbonate of soda, soap, washing powder, bleach (any two).', 'Hoe proe en voel basisse? Noem twee basisse.', 'Bitter en glibberig. Voorbeelde: koeksoda, seep, waspoeier, bleikmiddel (enige twee).'],
  ['What is a neutral substance? Give two examples.', 'Neither an acid nor a base. Examples: pure water, salt water, sugar water, cooking oil (any two).', 'Wat is ’n neutrale stof? Gee twee voorbeelde.', 'Nie ’n suur of ’n basis nie. Voorbeelde: suiwer water, soutwater, suikerwater, kookolie (enige twee).'],
  ['What is an alkali?', 'A base that dissolves in water.', 'Wat is ’n alkali?', '’n Basis wat in water oplos.'],
  ['What does “corrosive” mean?', 'It eats away skin and other materials.', 'Wat beteken “bytend”?', 'Dit vreet vel en ander materiale weg.'],
  ['A strong acid gets on your skin. What do you do?', 'Rinse with lots of running water straight away and call an adult.', '’n Sterk suur kom op jou vel. Wat doen jy?', 'Spoel dadelik met baie lopende water en roep ’n grootmens.'],
  ['What is an indicator?', 'A substance that changes colour to show whether something is an acid or a base.', 'Wat is ’n indikator?', '’n Stof wat van kleur verander om te wys of iets ’n suur of ’n basis is.'],
  ['What happens to red and to blue litmus in an acid?', 'Red stays red. Blue turns red.', 'Wat gebeur met rooi en met blou lakmoes in ’n suur?', 'Rooi bly rooi. Blou word rooi.'],
  ['What happens to red and to blue litmus in a base?', 'Red turns blue. Blue stays blue.', 'Wat gebeur met rooi en met blou lakmoes in ’n basis?', 'Rooi word blou. Blou bly blou.'],
  ['Red litmus stays red and blue litmus stays blue. What kind of substance is it?', 'A neutral.', 'Rooi lakmoes bly rooi en blou lakmoes bly blou. Watter soort stof is dit?', '’n Neutrale stof.']
]);
// The first twenty elements, which the lesson asks learners to know by name and symbol.
const EL = [['H', 'Hydrogen', 'Waterstof'], ['He', 'Helium', 'Helium'], ['Li', 'Lithium', 'Litium'], ['Be', 'Beryllium', 'Berillium'], ['B', 'Boron', 'Boor'], ['C', 'Carbon', 'Koolstof'], ['N', 'Nitrogen', 'Stikstof'], ['O', 'Oxygen', 'Suurstof'], ['F', 'Fluorine', 'Fluoor'], ['Ne', 'Neon', 'Neon'], ['Na', 'Sodium', 'Natrium'], ['Mg', 'Magnesium', 'Magnesium'], ['Al', 'Aluminium', 'Aluminium'], ['Si', 'Silicon', 'Silikon'], ['P', 'Phosphorus', 'Fosfor'], ['S', 'Sulfur', 'Swael'], ['Cl', 'Chlorine', 'Chloor'], ['Ar', 'Argon', 'Argon'], ['K', 'Potassium', 'Kalium'], ['Ca', 'Calcium', 'Kalsium']];
deck('matter', 'periodic-table', 'The Periodic Table', 'Die Periodieke Tabel', 2, [
  ['What is an element?', 'A pure substance that cannot be broken down into simpler substances.', 'Wat is ’n element?', '’n Suiwer stof wat nie in eenvoudiger stowwe afgebreek kan word nie.'],
  ['What is the Periodic Table?', 'A classification system for all the elements.', 'Wat is die Periodieke Tabel?', '’n Klassifikasiestelsel vir al die elemente.'],
  ['Why is water not an element?', 'It can be broken down into hydrogen and oxygen.', 'Hoekom is water nie ’n element nie?', 'Dit kan in waterstof en suurstof afgebreek word.'],
  ['Where on the Periodic Table are the metals, semi-metals and non-metals?', 'Metals: left and middle. Semi-metals: a narrow zigzag band. Non-metals: far right, with hydrogen at the top left.', 'Waar op die Periodieke Tabel is die metale, halfmetale en nie-metale?', 'Metale: links en in die middel. Halfmetale: ’n smal sigsagband. Nie-metale: heel regs, met waterstof links bo.'],
  ['What are the rules for writing a symbol with two letters?', 'The first is a capital letter and the second is a small letter, such as He.', 'Wat is die reëls om ’n simbool met twee letters te skryf?', 'Die eerste is ’n hoofletter en die tweede ’n kleinletter, soos He.'],
  ['What is the difference between Co and CO?', 'Co is the metal cobalt. CO is carbon and oxygen joined together.', 'Wat is die verskil tussen Co en CO?', 'Co is die metaal kobalt. CO is koolstof en suurstof wat verbind is.'],
  ['What did Mendeleev do in 1869?', 'He arranged the 63 known elements in a table according to their properties.', 'Wat het Mendelejef in 1869 gedoen?', 'Hy het die 63 bekende elemente volgens hulle eienskappe in ’n tabel gerangskik.'],
  ['Why did Mendeleev leave gaps in his table?', 'For elements that had not been discovered yet. He even predicted their properties.', 'Hoekom het Mendelejef gapings in sy tabel gelaat?', 'Vir elemente wat nog nie ontdek was nie. Hy het selfs hulle eienskappe voorspel.'],
  ['In what order are the elements arranged today?', 'By atomic number.', 'In watter volgorde word die elemente vandag gerangskik?', 'Volgens atoomgetal.']
].concat(EL.map(e => ['Which element has the symbol ' + e[0] + '?', e[1], 'Watter element het die simbool ' + e[0] + '?', e[2]])));
deck('matter', 'metals-non-metals', 'Metals, semi-metals and non-metals', 'Metale, halfmetale en nie-metale', 2, [
  ['Name four properties of most metals.', 'Shiny, malleable, ductile, good conductors, high melting points (any four).', 'Noem vier eienskappe van die meeste metale.', 'Blink, pletbaar, rekbaar, goeie geleiers, hoë smeltpunte (enige vier).'],
  ['What does “malleable” mean?', 'You can hammer or roll it into thin sheets.', 'Wat beteken “pletbaar”?', 'Jy kan dit in dun plate hamer of rol.'],
  ['What does “ductile” mean?', 'You can pull it into a long wire.', 'Wat beteken “rekbaar” by metale?', 'Jy kan dit in ’n lang draad uittrek.'],
  ['Which metal is liquid at room temperature?', 'Mercury. It is also poisonous.', 'Watter metaal is vloeibaar by kamertemperatuur?', 'Kwik. Dit is ook giftig.'],
  ['What are most solid non-metals like?', 'Dull, brittle and poor conductors, such as sulfur.', 'Hoe is die meeste vaste nie-metale?', 'Dof, bros en swak geleiers, soos swael.'],
  ['What does “brittle” mean?', 'It breaks when you hit it.', 'Wat beteken “bros”?', 'Dit breek as jy dit slaan.'],
  ['Name two non-metals that are gases.', 'Oxygen, nitrogen, chlorine, helium (any two).', 'Noem twee nie-metale wat gasse is.', 'Suurstof, stikstof, chloor, helium (enige twee).'],
  ['Why is graphite unusual?', 'It is a non-metal that conducts electricity.', 'Hoekom is grafiet ongewoon?', 'Dit is ’n nie-metaal wat elektrisiteit gelei.'],
  ['What is a semi-metal?', 'A solid with some properties of metals and some of non-metals.', 'Wat is ’n halfmetaal?', '’n Vaste stof met party eienskappe van metale en party van nie-metale.'],
  ['How is silicon like a metal and like a non-metal? Where is it used?', 'It is shiny like a metal but brittle like a non-metal. It is used in computer chips.', 'Hoe is silikon soos ’n metaal en soos ’n nie-metaal? Waar word dit gebruik?', 'Dit is blink soos ’n metaal, maar bros soos ’n nie-metaal. Dit word in rekenaarskyfies gebruik.'],
  ['Name three metals that are mined in South Africa.', 'Platinum, gold, chromium, manganese, iron (any three).', 'Noem drie metale wat in Suid-Afrika gemyn word.', 'Platinum, goud, chroom, mangaan, yster (enige drie).']
]);

/* ── Term 3 ── */
deck('energy', 'energy-sources', 'Sources of energy', 'Bronne van energie', 3, [
  ['What is a source of energy?', 'Something that has energy that we can use.', 'Wat is ’n bron van energie?', 'Iets wat energie het wat ons kan gebruik.'],
  ['What does “non-renewable” mean? Give two examples.', 'It cannot be replaced once we have used it. Examples: coal, oil, natural gas, uranium (any two).', 'Wat beteken “nie-hernubaar”? Gee twee voorbeelde.', 'Dit kan nie vervang word as ons dit gebruik het nie. Voorbeelde: steenkool, olie, aardgas, uraan (enige twee).'],
  ['What does “renewable” mean? Give two examples.', 'It is replaced all the time. Examples: sunlight, wind, flowing water, wood (any two).', 'Wat beteken “hernubaar”? Gee twee voorbeelde.', 'Dit word die hele tyd aangevul. Voorbeelde: sonlig, wind, vloeiende water, hout (enige twee).'],
  ['Name the three fossil fuels.', 'Coal, oil and natural gas.', 'Noem die drie fossielbrandstowwe.', 'Steenkool, olie en aardgas.'],
  ['Why do fossil fuels run out if they still form?', 'They take millions of years to form. We use them much faster.', 'Hoekom raak fossielbrandstowwe op as hulle steeds vorm?', 'Hulle neem miljoene jare om te vorm. Ons gebruik hulle baie vinniger.'],
  ['Is uranium a fossil fuel?', 'No. It is a metal that is used as nuclear fuel, but it is also non-renewable.', 'Is uraan ’n fossielbrandstof?', 'Nee. Dit is ’n metaal wat as kernbrandstof gebruik word, maar dit is ook nie-hernubaar.'],
  ['When is wood a renewable source?', 'Only if we plant new trees as fast as we cut them down.', 'Wanneer is hout ’n hernubare bron?', 'Net as ons nuwe bome so vinnig plant as wat ons hulle afkap.'],
  ['What is biofuel?', 'Fuel that comes from living things, such as wood, plant oil or gas from dung.', 'Wat is biobrandstof?', 'Brandstof wat van lewende dinge kom, soos hout, plantolie of gas uit mis.'],
  ['Give one advantage and one disadvantage of coal.', 'It works day and night. But burning it pollutes the air and gives off carbon dioxide.', 'Gee een voordeel en een nadeel van steenkool.', 'Dit werk dag en nag. Maar as dit brand, besoedel dit die lug en gee dit koolstofdioksied af.'],
  ['Give one advantage and one disadvantage of solar panels.', 'Sunlight is free and clean. But the panels do not work at night.', 'Gee een voordeel en een nadeel van sonpanele.', 'Sonlig is gratis en skoon. Maar die panele werk nie in die nag nie.'],
  ['From which source does South Africa get most of its electricity?', 'Coal.', 'Uit watter bron kry Suid-Afrika die meeste van sy elektrisiteit?', 'Steenkool.']
]);
deck('energy', 'energy-forms', 'Potential and kinetic energy', 'Potensiële en kinetiese energie', 3, [
  ['What is potential energy?', 'Energy that is stored in a system.', 'Wat is potensiële energie?', 'Energie wat in ’n stelsel gestoor is.'],
  ['What is kinetic energy?', 'The energy that something has because it is moving.', 'Wat is kinetiese energie?', 'Die energie wat iets het omdat dit beweeg.'],
  ['Potential or kinetic: a stretched rubber band, the wind, a battery, a driving car?', 'Potential: rubber band and battery. Kinetic: wind and driving car.', 'Potensieel of kineties: ’n gespanne rekkie, die wind, ’n battery, ’n motor wat ry?', 'Potensieel: rekkie en battery. Kineties: wind en motor wat ry.'],
  ['What happens to potential energy when you lift something higher?', 'It increases.', 'Wat gebeur met die potensiële energie as jy iets hoër oplig?', 'Dit word meer.'],
  ['What two things give a moving object more kinetic energy?', 'A higher speed and a greater mass.', 'Watter twee dinge gee ’n bewegende voorwerp meer kinetiese energie?', '’n Hoër spoed en ’n groter massa.'],
  ['A weight falls off a table. How does its energy change?', 'Potential energy changes into kinetic energy.', '’n Gewig val van ’n tafel af. Hoe verander die energie?', 'Potensiële energie verander in kinetiese energie.'],
  ['Where does a roller-coaster car have the most potential energy?', 'At the top of the highest hill.', 'Waar het ’n tuimeltreintjie die meeste potensiële energie?', 'Bo-op die hoogste heuwel.'],
  ['Why does a real roller-coaster car not climb back to its starting height?', 'Some of the energy becomes heat and sound.', 'Hoekom klim ’n regte tuimeltreintjie nie tot by sy beginhoogte terug nie?', 'Van die energie word hitte en klank.'],
  ['In which unit is energy measured?', 'The joule (J).', 'In watter eenheid word energie gemeet?', 'Die joule (J).'],
  ['How many joules are there in 1 kilojoule?', '1 000 joules.', 'Hoeveel joule is daar in 1 kilojoule?', '1 000 joule.'],
  ['Why do food labels give the energy per 100 g?', 'So that you can compare foods.', 'Hoekom gee kosetikette die energie per 100 g?', 'Sodat jy kossoorte kan vergelyk.']
]);
deck('energy', 'energy-systems', 'Energy in systems', 'Energie in stelsels', 3, [
  ['What is a system?', 'A set of parts that work together.', 'Wat is ’n stelsel?', '’n Stel dele wat saamwerk.'],
  ['What is a mechanical system? Give an example.', 'A system with parts that move. Examples: scissors, a bicycle.', 'Wat is ’n meganiese stelsel? Gee ’n voorbeeld.', '’n Stelsel met dele wat beweeg. Voorbeelde: ’n skêr, ’n fiets.'],
  ['What is a thermal system? Give an example.', 'A system with parts that are heated or cool down. Example: a candle under a tin of water.', 'Wat is ’n termiese stelsel? Gee ’n voorbeeld.', '’n Stelsel met dele wat verhit word of afkoel. Voorbeeld: ’n kers onder ’n blik water.'],
  ['Give an example of an electrical system and of a biological system.', 'Electrical: a cell that works a bulb. Biological: a horse that eats grass and pulls a cart.', 'Gee ’n voorbeeld van ’n elektriese stelsel en van ’n biologiese stelsel.', 'Elektries: ’n sel wat ’n gloeilamp laat werk. Biologies: ’n perd wat gras eet en ’n kar trek.'],
  ['What does a flow diagram of energy begin with?', 'The input energy.', 'Waarmee begin ’n vloeidiagram van energie?', 'Die insetenergie.'],
  ['Complete the energy flow of a horse and cart: sunlight → … → horse → …', 'Sunlight → grass → horse → moving horse and cart.', 'Voltooi die energievloei van ’n perd en kar: sonlig → … → perd → …', 'Sonlig → gras → perd → bewegende perd en kar.'],
  ['Which two systems work together in a fan?', 'An electrical system gives energy to a mechanical system.', 'Watter twee stelsels werk in ’n waaier saam?', '’n Elektriese stelsel gee energie aan ’n meganiese stelsel.'],
  ['Which two systems work together in an electric kettle?', 'An electrical system gives energy to a thermal system.', 'Watter twee stelsels werk in ’n elektriese ketel saam?', '’n Elektriese stelsel gee energie aan ’n termiese stelsel.'],
  ['State the law of conservation of energy.', 'Energy cannot be created or destroyed. It can only be changed from one form to another.', 'Gee die wet van behoud van energie.', 'Energie kan nie geskep of vernietig word nie. Dit kan net van een vorm na ’n ander verander word.'],
  ['A ball does not bounce back to your hand. Where is the “missing” energy?', 'It became heat in the ball and the floor, and sound.', '’n Bal bons nie terug tot by jou hand nie. Waar is die energie wat “kort”?', 'Dit het hitte in die bal en die vloer geword, en klank.']
]);
deck('energy', 'heat-transfer', 'Heat transfer', 'Hitte-oordrag', 3, [
  ['What is heating?', 'The transfer of energy from a hotter body to a cooler body.', 'Wat is verhitting?', 'Die oordrag van energie van ’n warmer liggaam na ’n koeler liggaam.'],
  ['When does the transfer of heat between two bodies stop?', 'When both are at the same temperature.', 'Wanneer stop die oordrag van hitte tussen twee liggame?', 'As albei ewe warm is.'],
  ['Name the three ways in which heat is transferred.', 'Conduction, convection and radiation.', 'Noem die drie maniere waarop hitte oorgedra word.', 'Geleiding, konveksie en straling.'],
  ['What is conduction?', 'Heat travels through a solid object, or between objects that touch each other.', 'Wat is geleiding?', 'Hitte beweeg deur ’n vaste voorwerp, of tussen voorwerpe wat aan mekaar raak.'],
  ['What do the particles do during conduction?', 'At the hot end they vibrate faster. They bump into their neighbours and pass the energy along.', 'Wat doen die deeltjies tydens geleiding?', 'By die warm punt vibreer hulle vinniger. Hulle stamp teen hulle bure en gee die energie aan.'],
  ['What is an insulator? Give two examples.', 'A poor conductor of heat. Examples: plastic, wood, polystyrene (any two).', 'Wat is ’n isoleerder? Gee twee voorbeelde.', '’n Swak geleier van hitte. Voorbeelde: plastiek, hout, polistireen (enige twee).'],
  ['What is convection?', 'Heat is carried by a moving liquid or gas.', 'Wat is konveksie?', 'Hitte word deur ’n bewegende vloeistof of gas gedra.'],
  ['Why does warm air rise?', 'Its particles move further apart, so it is lighter than the same volume of cold air.', 'Hoekom styg warm lug?', 'Die deeltjies beweeg verder uitmekaar, en daarom is dit ligter as dieselfde volume koue lug.'],
  ['What is radiation?', 'Heat travels as rays. It needs no contact and no particles.', 'Wat is straling?', 'Hitte beweeg as strale. Dit het geen kontak en geen deeltjies nodig nie.'],
  ['How does the Sun’s heat reach the Earth?', 'By radiation, because space is nearly empty.', 'Hoe bereik die Son se hitte die Aarde?', 'Deur straling, want die ruimte is byna leeg.'],
  ['Which surface absorbs radiant heat best, and which reflects it best?', 'A dark, dull surface absorbs it best. A shiny surface reflects it best.', 'Watter oppervlak absorbeer stralingshitte die beste, en watter een weerkaats dit die beste?', '’n Donker, dowwe oppervlak absorbeer dit die beste. ’n Blink oppervlak weerkaats dit die beste.']
]);
deck('energy', 'insulation', 'Insulation and saving energy', 'Isolasie en energiebesparing', 3, [
  ['What does an insulating material do?', 'It slows down the transfer of heat.', 'Wat doen ’n isolerende materiaal?', 'Dit vertraag die oordrag van hitte.'],
  ['How can one blanket keep you warm and keep an ice cream cold?', 'It slows heat down in both directions. It keeps your heat in, and it keeps heat out of the ice cream.', 'Hoe kan een kombers jou warm hou en ’n roomys koud hou?', 'Dit vertraag hitte in albei rigtings. Dit hou jou hitte in, en dit hou hitte uit die roomys.'],
  ['Why is trapped air a good insulator?', 'Air is a poor conductor, and in small spaces it cannot form convection currents.', 'Hoekom is vasgevangde lug ’n goeie isoleerder?', 'Lug is ’n swak geleier, en in klein spasies kan dit nie konveksiestrome vorm nie.'],
  ['Name three insulators that contain trapped air.', 'Wool, feathers, polystyrene, crumpled newspaper, thatch (any three).', 'Noem drie isoleerders wat vasgevangde lug bevat.', 'Wol, vere, polistireen, gekreukelde koerantpapier, dekgras (enige drie).'],
  ['How does a wonder box (hotbox) work?', 'The insulation keeps the heat in the hot pot, so the food goes on cooking without electricity, gas or wood.', 'Hoe werk ’n wonderboks (hooikis)?', 'Die isolasie hou die hitte in die warm pot, en daarom kook die kos verder sonder elektrisiteit, gas of hout.'],
  ['Where does most of the heat escape from a house without a ceiling?', 'Through the roof.', 'Waar ontsnap die meeste hitte uit ’n huis sonder ’n plafon?', 'Deur die dak.'],
  ['Why does a rondavel stay comfortable inside?', 'Its thick mud walls warm up and cool down slowly, and its thatched roof is full of trapped air.', 'Hoekom bly dit gemaklik binne-in ’n rondawel?', 'Die dik moddermure word stadig warm en koel stadig af, en die grasdak is vol vasgevangde lug.'],
  ['What happens to the reed mats of a matjieshuis when it rains?', 'The reeds swell and keep the water out.', 'Wat gebeur met die rietmatte van ’n matjieshuis as dit reën?', 'Die riete swel en hou die water uit.'],
  ['Where does each kind of heat transfer happen in a solar water heater?', 'Radiation: the Sun heats the panel. Conduction: through the metal pipes. Convection: warm water rises into the tank.', 'Waar vind elke soort hitte-oordrag in ’n sonwaterverwarmer plaas?', 'Straling: die Son verhit die paneel. Geleiding: deur die metaalpype. Konveksie: warm water styg tot in die tenk.'],
  ['Why is there foam around the tank of a solar water heater?', 'It insulates the tank, so the water stays hot.', 'Hoekom is daar skuim om die tenk van ’n sonwaterverwarmer?', 'Dit isoleer die tenk, en daarom bly die water warm.']
]);
deck('energy', 'useful-wasted-energy', 'Useful and wasted energy', 'Nuttige en vermorste energie', 3, [
  ['What is useful energy?', 'The output of a machine that we want.', 'Wat is nuttige energie?', 'Die uitset van ’n masjien wat ons wil hê.'],
  ['What is wasted energy?', 'Output that we did not want and cannot use. It escapes to the surroundings.', 'Wat is vermorste energie?', 'Uitset wat ons nie wou hê nie en nie kan gebruik nie. Dit ontsnap na die omgewing.'],
  ['Useful or wasted: what is the output of a lamp?', 'Light is useful. Heat is wasted.', 'Nuttig of vermors: wat is die uitset van ’n lamp?', 'Lig is nuttig. Hitte word vermors.'],
  ['Useful or wasted: what is the output of an electric drill?', 'Movement is useful. Sound and heat are wasted.', 'Nuttig of vermors: wat is die uitset van ’n elektriese boor?', 'Beweging is nuttig. Klank en hitte word vermors.'],
  ['Name a machine in which heat is useful and one in which it is wasted.', 'Useful: an iron. Wasted: a lamp or a car engine.', 'Noem ’n masjien waarin hitte nuttig is en een waarin dit vermors word.', 'Nuttig: ’n strykyster. Vermors: ’n lamp of ’n motorenjin.'],
  ['Why is the useful output always less than the input?', 'Some energy escapes to the surroundings.', 'Hoekom is die nuttige uitset altyd minder as die inset?', 'Van die energie ontsnap na die omgewing.'],
  ['What do you get if you add the useful and the wasted energy?', 'The input energy. Nothing is destroyed.', 'Wat kry jy as jy die nuttige en die vermorste energie optel?', 'Die insetenergie. Niks word vernietig nie.'],
  ['A machine gets 100 J and gives 35 J of useful energy. How much is wasted?', '100 J − 35 J = 65 J', '’n Masjien kry 100 J en gee 35 J nuttige energie. Hoeveel word vermors?', '100 J − 35 J = 65 J'],
  ['What does it mean if a machine is more efficient?', 'It wastes less energy. It gives the same useful output for less input.', 'Wat beteken dit as ’n masjien meer doeltreffend is?', 'Dit vermors minder energie. Dit gee dieselfde nuttige uitset vir minder inset.'],
  ['Why is an LED better than an old light bulb?', 'It gives the same light with much less electricity. An old bulb changes only about 5% of its energy into light.', 'Hoekom is ’n LED beter as ’n ou gloeilamp?', 'Dit gee dieselfde lig met baie minder elektrisiteit. ’n Ou gloeilamp verander net omtrent 5% van sy energie in lig.']
]);
deck('energy', 'national-grid', 'The national electricity grid', 'Die nasionale kragnetwerk', 3, [
  ['What is the national electricity grid?', 'A system that connects the power stations to homes, schools, mines and factories all over the country.', 'Wat is die nasionale kragnetwerk?', '’n Stelsel wat die kragstasies met huise, skole, myne en fabrieke oor die hele land verbind.'],
  ['Put in order: generator, home, source, wires, turbine.', 'Source → turbine → generator → wires → home.', 'Plaas in volgorde: generator, huis, bron, drade, turbine.', 'Bron → turbine → generator → drade → huis.'],
  ['What is a turbine, and what makes it turn?', 'A wheel with blades. Steam, water or wind makes it turn.', 'Wat is ’n turbine, en wat laat dit draai?', '’n Wiel met lemme. Stoom, water of wind laat dit draai.'],
  ['What does a generator do?', 'It changes the energy of movement into electricity.', 'Wat doen ’n generator?', 'Dit verander die energie van beweging in elektrisiteit.'],
  ['What is the heat used for in a coal or nuclear power station?', 'To boil water. The steam turns the turbine.', 'Waarvoor word die hitte in ’n steenkool- of kernkragstasie gebruik?', 'Om water te kook. Die stoom draai die turbine.'],
  ['What is inside a generator?', 'Magnets and coils of copper wire that move past each other.', 'Wat is binne-in ’n generator?', 'Magnete en spoele koperdraad wat by mekaar verby beweeg.'],
  ['What is a dynamo? Where can you find one?', 'A small generator. In some bicycle lights, and in wind-up torches and radios.', 'Wat is ’n dinamo? Waar kry jy een?', '’n Klein generator. In party fietsligte, en in opwenflitse en opwenradio’s.'],
  ['What is load-shedding?', 'Parts of the grid are switched off in turns when people use more than the power stations can supply.', 'Wat is beurtkrag?', 'Dele van die netwerk word om die beurt afgeskakel as mense meer gebruik as wat die kragstasies kan lewer.'],
  ['Which appliance is often the biggest user of electricity in a home?', 'The geyser.', 'Watter toestel is dikwels die grootste gebruiker van elektrisiteit in ’n huis?', 'Die geiser.'],
  ['Name three ways to save electricity at home.', 'Take short showers, put the lid on the pot, use LED bulbs, switch off lights and appliances (any three).', 'Noem drie maniere om elektrisiteit by die huis te bespaar.', 'Stort kort, sit die deksel op die pot, gebruik LED-lampe, skakel ligte en toestelle af (enige drie).']
]);

/* ── Term 4 ── */
deck('earth', 'seasons', 'The Sun, the Earth and the seasons', 'Die Son, die Aarde en die seisoene', 4, [
  ['What is solar energy?', 'The energy that the Earth receives from the Sun.', 'Wat is sonenergie?', 'Die energie wat die Aarde van die Son ontvang.'],
  ['How long does the Earth take to spin once, and to orbit the Sun once?', 'It spins once a day. It orbits the Sun once a year.', 'Hoe lank neem die Aarde om een keer te roteer, en om een keer om die Son te wentel?', 'Dit roteer een keer per dag. Dit wentel een keer per jaar om die Son.'],
  ['What is the Earth’s axis, and how far is it tilted?', 'An imaginary line through the centre of the Earth, from pole to pole. It is tilted by 23,5°.', 'Wat is die Aarde se as, en hoe groot is die helling daarvan?', '’n Denkbeeldige lyn deur die middelpunt van die Aarde, van pool tot pool. Dit het ’n helling van 23,5°.'],
  ['What causes the seasons?', 'The tilt of the Earth’s axis while the Earth orbits the Sun.', 'Wat veroorsaak die seisoene?', 'Die helling van die Aarde se as terwyl die Aarde om die Son wentel.'],
  ['Does the Earth’s axis change direction during the year?', 'No. It always points in the same direction in space.', 'Verander die Aarde se as gedurende die jaar van rigting?', 'Nee. Dit wys altyd in dieselfde rigting in die ruimte.'],
  ['Why is it summer in South Africa in December?', 'The southern hemisphere leans towards the Sun, so the rays fall more directly on it and the days are longer.', 'Hoekom is dit in Desember somer in Suid-Afrika?', 'Die suidelike halfrond leun na die Son toe, en daarom val die strale meer direk daarop en is die dae langer.'],
  ['Why do slanting rays heat the ground less?', 'The same energy is spread over a wider area.', 'Hoekom verhit skuins strale die grond minder?', 'Dieselfde energie is oor ’n groter oppervlakte versprei.'],
  ['It is winter in South Africa. Which season is it in Europe?', 'Summer.', 'Dit is winter in Suid-Afrika. Watter seisoen is dit in Europa?', 'Somer.'],
  ['What are the days like near the equator?', 'About 12 hours long all year, and it stays warm.', 'Hoe is die dae naby die ewenaar?', 'Heeljaar omtrent 12 uur lank, en dit bly warm.'],
  ['How do we know that distance from the Sun does not cause the seasons?', 'The Earth is closest to the Sun in January, when it is winter in Europe.', 'Hoe weet ons dat die afstand van die Son af nie die seisoene veroorsaak nie?', 'Die Aarde is in Januarie die naaste aan die Son, as dit winter in Europa is.']
]);
deck('earth', 'stored-solar-energy', 'The Sun, life and fossil fuels', 'Die Son, lewe en fossielbrandstowwe', 4, [
  ['What do plants do with sunlight?', 'They absorb it and use it to make food that contains energy.', 'Wat doen plante met sonlig?', 'Hulle absorbeer dit en gebruik dit om kos te maak wat energie bevat.'],
  ['How do animals get the Sun’s energy?', 'They eat plants, or they eat other animals that ate plants.', 'Hoe kry diere die Son se energie?', 'Hulle eet plante, of hulle eet ander diere wat plante geëet het.'],
  ['What is at the beginning of almost every food chain?', 'The Sun’s energy, which plants use to make food.', 'Wat is aan die begin van amper elke voedselketting?', 'Die Son se energie, wat plante gebruik om kos te maak.'],
  ['Name the four steps in which a fossil fuel forms.', 'Living things store energy. They die and are buried. Layers press down on them. After millions of years they are coal, oil or gas.', 'Noem die vier stappe waarin ’n fossielbrandstof vorm.', 'Lewende dinge stoor energie. Hulle gaan dood en word begrawe. Lae druk op hulle af. Na miljoene jare is hulle steenkool, olie of gas.'],
  ['Why do some remains not rot?', 'Water and mud cover them quickly, and there is little oxygen.', 'Hoekom verrot party oorblyfsels nie?', 'Water en modder bedek hulle vinnig, en daar is min suurstof.'],
  ['From what did South Africa’s coal form, and when?', 'From swamp plants, about 280 million years ago.', 'Waaruit het Suid-Afrika se steenkool gevorm, en wanneer?', 'Uit moerasplante, omtrent 280 miljoen jaar gelede.'],
  ['From what did oil and natural gas mostly form?', 'From tiny living things that sank to the bottom of the sea.', 'Waaruit het olie en aardgas meestal gevorm?', 'Uit klein lewende dingetjies wat na die seebodem gesink het.'],
  ['Why do we call the energy in coal stored solar energy?', 'The plants that became coal had stored the energy of sunlight.', 'Hoekom noem ons die energie in steenkool gestoorde sonenergie?', 'Die plante wat steenkool geword het, het die energie van sonlig gestoor.'],
  ['What is released when we burn fossil fuels?', 'Heat and light, and carbon dioxide, which makes the Earth warmer.', 'Wat word vrygestel as ons fossielbrandstowwe verbrand?', 'Hitte en lig, en koolstofdioksied, wat die Aarde warmer maak.'],
  ['Name an energy source that does not depend on the Sun.', 'Uranium, or the heat from inside the Earth.', 'Noem ’n energiebron wat nie van die Son afhanklik is nie.', 'Uraan, of die hitte binne-in die Aarde.']
]);
deck('earth', 'earth-moon', 'The Moon and gravity', 'Die Maan en swaartekrag', 4, [
  ['What is gravity?', 'The pull between all objects.', 'Wat is swaartekrag?', 'Die aantrekking tussen alle voorwerpe.'],
  ['On which two things does the strength of gravity depend?', 'The mass of the objects and the distance between them.', 'Van watter twee dinge hang die sterkte van swaartekrag af?', 'Die massa van die voorwerpe en die afstand tussen hulle.'],
  ['What is mass?', 'The amount of matter in an object.', 'Wat is massa?', 'Die hoeveelheid materie in ’n voorwerp.'],
  ['What happens to the pull of gravity when two objects move further apart?', 'It becomes weaker.', 'Wat gebeur met die trekkrag van swaartekrag as twee voorwerpe verder uitmekaar beweeg?', 'Dit word swakker.'],
  ['What keeps the Moon in its orbit, and what keeps the Earth in its orbit?', 'The Earth’s gravity holds the Moon. The Sun’s gravity holds the Earth.', 'Wat hou die Maan in sy wentelbaan, en wat hou die Aarde in sy wentelbaan?', 'Die Aarde se swaartekrag hou die Maan. Die Son se swaartekrag hou die Aarde.'],
  ['Why does the Moon not fall onto the Earth?', 'It moves sideways so fast that it keeps missing the Earth.', 'Hoekom val die Maan nie op die Aarde nie?', 'Dit beweeg so vinnig sywaarts dat dit die Aarde aanhoudend mis.'],
  ['How strong is the Moon’s gravity compared with the Earth’s?', 'About one sixth as strong at the surface.', 'Hoe sterk is die Maan se swaartekrag in vergelyking met die Aarde s’n?', 'Omtrent een sesde so sterk by die oppervlak.'],
  ['What happens to an astronaut’s mass on the Moon?', 'It stays the same. Only the pull of gravity is weaker.', 'Wat gebeur met ’n ruimtevaarder se massa op die Maan?', 'Dit bly dieselfde. Net die trekkrag van swaartekrag is swakker.'],
  ['How long is it from one full moon to the next?', 'About 29½ days.', 'Hoe lank is dit van een volmaan tot die volgende?', 'Omtrent 29½ dae.'],
  ['Where is the Moon at new moon and at full moon?', 'New moon: between the Earth and the Sun. Full moon: the Earth is between the Moon and the Sun.', 'Waar is die Maan by nuwemaan en by volmaan?', 'Nuwemaan: tussen die Aarde en die Son. Volmaan: die Aarde is tussen die Maan en die Son.'],
  ['From which side does the lit part of the Moon grow, seen from South Africa?', 'From the left.', 'Van watter kant af groei die verligte deel van die Maan, van Suid-Afrika af gesien?', 'Van links af.']
]);
deck('earth', 'tides', 'Tides and the shoreline', 'Getye en die kuslyn', 4, [
  ['What are tides?', 'The predictable, repeated rise and fall of the level of the sea.', 'Wat is getye?', 'Die voorspelbare, herhaalde styging en daling van die seevlak.'],
  ['What is the main cause of tides?', 'The gravity of the Moon.', 'Wat is die hoofoorsaak van getye?', 'Die swaartekrag van die Maan.'],
  ['How many high and low tides are there usually in a day and a night?', 'Two high tides and two low tides.', 'Hoeveel hoogwaters en laagwaters is daar gewoonlik in ’n dag en ’n nag?', 'Twee hoogwaters en twee laagwaters.'],
  ['How long is it from one high tide to the next?', 'About 12 hours and 25 minutes.', 'Hoe lank is dit van een hoogwater tot die volgende?', 'Omtrent 12 uur en 25 minute.'],
  ['What is a spring tide?', 'High tides are higher and low tides are lower than usual.', 'Wat is ’n springgety?', 'Hoogwater is hoër en laagwater is laer as gewoonlik.'],
  ['When do spring tides happen, and why?', 'At full moon and new moon. The Sun, Earth and Moon are in line, so the Sun’s gravity adds to the Moon’s.', 'Wanneer kom springgety voor, en hoekom?', 'By volmaan en nuwemaan. Die Son, Aarde en Maan is in ’n lyn, en die Son se swaartekrag word by die Maan s’n gevoeg.'],
  ['What is a neap tide, and what does the Moon look like then?', 'The difference between high and low tide is small. We see a half moon.', 'Wat is ’n dooiegety, en hoe lyk die Maan dan?', 'Die verskil tussen hoogwater en laagwater is klein. Ons sien ’n halfmaan.'],
  ['What is an ecosystem?', 'A community of living things and their environment.', 'Wat is ’n ekosisteem?', '’n Gemeenskap van lewende dinge en hulle omgewing.'],
  ['Why is life between the tides difficult?', 'Animals are under water for part of the day, and then lie in the hot sun and the wind.', 'Hoekom is die lewe tussen die getye moeilik?', 'Diere is ’n deel van die dag onder water, en lê dan in die warm son en die wind.'],
  ['How do limpets and mussels survive the waves?', 'Limpets clamp down tightly. Mussels hold on with strong threads.', 'Hoe oorleef klipmossels en swartmossels die golwe?', 'Klipmossels klem styf vas. Swartmossels hou met sterk drade vas.'],
  ['Why do sea urchins and kelp live low on the shore?', 'They dry out quickly.', 'Hoekom leef see-egels en kelp laag op die strand?', 'Hulle droog vinnig uit.']
]);
deck('earth', 'history-of-astronomy', 'The story of astronomy', 'Die verhaal van sterrekunde', 4, [
  ['Which patterns in the sky give us a day, a month and a year?', 'Day: sunrise to sunrise. Month: full moon to full moon. Year: all four seasons.', 'Watter patrone in die lug gee vir ons ’n dag, ’n maand en ’n jaar?', 'Dag: sonsopkoms tot sonsopkoms. Maand: volmaan tot volmaan. Jaar: al vier seisoene.'],
  ['For what did people use the patterns in the sky long ago?', 'To know when to plant, in which direction to travel and when to celebrate holy days.', 'Waarvoor het mense lank gelede die patrone in die lug gebruik?', 'Om te weet wanneer om te plant, in watter rigting om te reis en wanneer om heilige dae te vier.'],
  ['What is isiLimela, and what did it tell people?', 'The “digging stars” (the Pleiades). When they appeared before sunrise in June, it was time to prepare the soil.', 'Wat is isiLimela, en wat het dit vir mense gesê?', 'Die “graafsterre” (die Sewesusters). As hulle in Junie voor sonop verskyn het, was dit tyd om die grond voor te berei.'],
  ['What did the star Naka (Canopus) announce?', 'The winter.', 'Wat het die ster Naka (Canopus) aangekondig?', 'Die winter.'],
  ['How did the Milky Way begin, according to a San story?', 'A girl threw ashes into the sky to light the way home for hunters.', 'Hoe het die Melkweg volgens ’n San-storie begin?', '’n Meisie het as in die lug gegooi om vir jagters die pad huis toe te verlig.'],
  ['What did Copernicus suggest?', 'The Sun is at the centre of the Solar System, and the Earth moves around it.', 'Wat het Copernicus voorgestel?', 'Die Son is in die middel van die Sonnestelsel, en die Aarde beweeg daarom.'],
  ['What did Kepler describe with mathematics?', 'The orbits of the planets. They are slightly oval.', 'Wat het Kepler met wiskunde beskryf?', 'Die wentelbane van die planete. Hulle is effens ovaal.'],
  ['What did Galilei discover around Jupiter, and why was it important?', 'Four moons. They proved that not everything moves around the Earth.', 'Wat het Galilei om Jupiter ontdek, en hoekom was dit belangrik?', 'Vier mane. Hulle het bewys dat nie alles om die Aarde beweeg nie.'],
  ['What did Newton show in 1687?', 'Gravity holds the Solar System together.', 'Wat het Newton in 1687 gewys?', 'Swaartekrag hou die Sonnestelsel bymekaar.'],
  ['Put in order from first to last: Newton, Galilei, Copernicus, Kepler.', 'Copernicus, Kepler, Galilei, Newton.', 'Plaas in volgorde van eerste tot laaste: Newton, Galilei, Copernicus, Kepler.', 'Copernicus, Kepler, Galilei, Newton.'],
  ['What are SALT and MeerKAT?', 'South African telescopes. SALT is an optical telescope near Sutherland. MeerKAT has 64 radio dishes near Carnarvon.', 'Wat is SALT en MeerKAT?', 'Suid-Afrikaanse teleskope. SALT is ’n optiese teleskoop naby Sutherland. MeerKAT het 64 radioskottels naby Carnarvon.']
]);

const man = JSON.parse(fs.readFileSync(path.join(OUT, 'manifest.json'), 'utf8'));
let cards = 0;
Object.keys(G).forEach(k => {
  G[k].forEach(d => { if (!fs.existsSync(path.join(OUT, '..', '..', 'science-sage', 'gr7', k, d.lesson + '.html'))) throw new Error('no lesson ' + k + '/' + d.lesson); });
  const id = 'science-sage-gr7-' + k, file = id + '.json';
  fs.writeFileSync(path.join(OUT, file), JSON.stringify({ id, decks: G[k] }, null, 1) + '\n');
  cards += G[k].reduce((a, d) => a + d.cards.length, 0);
  const entry = { id, file, path: 'science-sage/gr7/' + k, grade: 7, subject: { en: 'Natural Sciences', af: 'Natuurwetenskappe' }, part: STRANDS[k] };
  const i = man.groups.findIndex(g => g.id === id);
  if (i >= 0) man.groups[i] = entry; else man.groups.push(entry);
});
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(man, null, 2) + '\n');
console.log('wrote', n, 'decks,', cards, 'cards in', Object.keys(G).length, 'groups');
