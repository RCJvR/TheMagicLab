/* Merge Mage: the 118 elements. symbol | name | family | one thing worth knowing */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.MergeElements = make(); })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const FAMILY = { n: 'non-metal', g: 'noble gas', a: 'alkali metal', e: 'alkaline earth metal', m: 'metalloid', h: 'halogen', t: 'transition metal', o: 'metal', l: 'lanthanide', c: 'actinide', u: 'family not yet confirmed' };
  const LIST = `
H|Hydrogen|n|The lightest element of all, and most of what the Sun is made of.
He|Helium|g|Lifts party balloons. It was spotted in sunlight before it was found on Earth.
Li|Lithium|a|Stores the energy in phone and laptop batteries.
Be|Beryllium|e|The mirrors of the James Webb Space Telescope are made of it.
B|Boron|m|Added to glass so that oven dishes do not crack in the heat.
C|Carbon|n|Diamond and pencil lead are both carbon. So is a big part of you.
N|Nitrogen|n|Makes up 78% of the air around you.
O|Oxygen|n|About a fifth of the air, and the part your body needs.
F|Fluorine|h|The fluoride in toothpaste contains it. It helps to protect your teeth.
Ne|Neon|g|Glows orange-red inside neon signs.
Na|Sodium|a|One half of table salt. The pure metal is soft enough to cut with a knife.
Mg|Magnesium|e|Burns with a blinding white light. Green leaves need it too.
Al|Aluminium|o|The most common metal in the Earth's crust, used for cans and aircraft.
Si|Silicon|m|Computer chips are made of it, and most sand contains it.
P|Phosphorus|n|Found in your bones and your DNA, and on the side of a matchbox.
S|Sulfur|n|Bright yellow crystals that form around volcanoes.
Cl|Chlorine|h|Keeps swimming pools clean, and is the other half of table salt.
Ar|Argon|g|Nearly 1% of the air. It hardly reacts with anything.
K|Potassium|a|Found in bananas and potatoes. Your nerves and muscles need it.
Ca|Calcium|e|Found in bones, teeth, chalk and seashells.
Sc|Scandium|t|A little of it makes aluminium much stronger, for light bicycle frames.
Ti|Titanium|t|Strong, light and safe inside the body, so it is used for new hip joints.
V|Vanadium|t|Makes steel tough enough for spanners. Named after a Norse goddess.
Cr|Chromium|t|Gives chrome its shine and rubies their red. South Africa mines more than any other country.
Mn|Manganese|t|Makes steel harder. Much of the world's supply comes from the Kalahari.
Fe|Iron|t|Most of the Earth's core is iron, and it makes your blood red.
Co|Cobalt|t|Has coloured glass and pottery deep blue for thousands of years.
Ni|Nickel|t|Used in coins and stainless steel.
Cu|Copper|t|Carries electricity through the wires in your home.
Zn|Zinc|t|A thin coat of it keeps steel from rusting.
Ga|Gallium|o|A metal that melts in your hand, at about 30 °C.
Ge|Germanium|m|Mendeleev predicted it 15 years before anyone found it.
As|Arsenic|m|A famous poison in old detective stories.
Se|Selenium|n|Named after the Moon. Brazil nuts are full of it.
Br|Bromine|h|One of only two elements that are liquid at room temperature.
Kr|Krypton|g|A real gas, used in some bright lamps. Superman borrowed the name.
Rb|Rubidium|a|Keeps time in the atomic clocks on board GPS satellites.
Sr|Strontium|e|Makes fireworks burn red.
Y|Yttrium|t|One of four elements named after the same Swedish village, Ytterby.
Zr|Zirconium|t|Zirconia, a sparkling stand-in for diamond, is made from it.
Nb|Niobium|t|Used in the powerful magnets of MRI scanners.
Mo|Molybdenum|t|Keeps steel strong when it gets very hot.
Tc|Technetium|t|The first element made by people. Doctors use it for body scans.
Ru|Ruthenium|t|Makes platinum and palladium harder.
Rh|Rhodium|t|Helps to clean car exhaust fumes. Most of it comes from South Africa.
Pd|Palladium|t|Can soak up hundreds of times its own volume of hydrogen.
Ag|Silver|t|Conducts electricity better than any other metal.
Cd|Cadmium|t|Gave painters like Monet their bright yellows. It is poisonous.
In|Indium|o|Part of the see-through layer that makes touchscreens work.
Sn|Tin|o|Melted together with copper it makes bronze.
Sb|Antimony|m|Ancient Egyptians used a mineral of it as eye make-up.
Te|Tellurium|m|Used in some solar panels.
I|Iodine|h|Added to table salt, because your thyroid gland needs it.
Xe|Xenon|g|Pushes spacecraft along in ion engines.
Cs|Caesium|a|The length of a second is measured with caesium atoms.
Ba|Barium|e|Makes fireworks burn green.
La|Lanthanum|l|Used in the glass of good camera lenses.
Ce|Cerium|l|Makes the sparks in a lighter flint.
Pr|Praseodymium|l|Helps the glass in some welding goggles to block glare.
Nd|Neodymium|l|Makes the strongest magnets you can buy. There are some in headphones.
Pm|Promethium|l|Radioactive and very rare. Named after Prometheus, who stole fire from the gods.
Sm|Samarium|l|Used in magnets that keep working when they get very hot.
Eu|Europium|l|Makes euro banknotes glow under ultraviolet light, to catch fakes.
Gd|Gadolinium|l|Helps doctors to see more on an MRI scan.
Tb|Terbium|l|Gives some lamps and screens their green.
Dy|Dysprosium|l|Helps the magnets in electric cars to work when they are hot.
Ho|Holmium|l|Used in lasers that break up kidney stones.
Er|Erbium|l|Boosts the light signals that carry the internet under the sea.
Tm|Thulium|l|Used in small X-ray machines that can be carried around.
Yb|Ytterbium|l|Runs some of the most accurate clocks ever built.
Lu|Lutetium|l|One form of it is used to treat cancer.
Hf|Hafnium|t|Found in the control rods of some nuclear reactors.
Ta|Tantalum|t|Used in tiny parts inside nearly every phone.
W|Tungsten|t|Has the highest melting point of all metals: 3 422 °C.
Re|Rhenium|t|Used in the blades of jet engines, which get extremely hot.
Os|Osmium|t|The densest element in nature, about twice as dense as lead.
Ir|Iridium|t|A layer of it in rocks is a clue that an asteroid ended the age of dinosaurs.
Pt|Platinum|t|Most of the world's platinum is mined in South Africa.
Au|Gold|t|Never rusts. Johannesburg grew up around it.
Hg|Mercury|t|The only metal that is liquid at room temperature.
Tl|Thallium|o|Very poisonous. Its name comes from the Greek for a green shoot.
Pb|Lead|o|So dense that it is used to block X-rays.
Bi|Bismuth|o|Grows rainbow-coloured crystals shaped like staircases.
Po|Polonium|o|Discovered by Marie and Pierre Curie, and named after Poland.
At|Astatine|h|The rarest element found in the Earth's crust.
Rn|Radon|g|A radioactive gas that seeps out of some rocks.
Fr|Francium|a|Half of it is gone after only 22 minutes.
Ra|Radium|e|Once painted onto watch hands to make them glow, before people knew the danger.
Ac|Actinium|c|So radioactive that it glows pale blue in the dark.
Th|Thorium|c|Named after Thor, the Norse god of thunder.
Pa|Protactinium|c|Helps scientists to work out the age of mud on the sea floor.
U|Uranium|c|The fuel in nuclear power stations such as Koeberg.
Np|Neptunium|c|Follows uranium, just as Neptune comes after Uranus.
Pu|Plutonium|c|Powers the Curiosity and Perseverance rovers on Mars.
Am|Americium|c|A tiny speck of it works inside some smoke detectors.
Cm|Curium|c|Named after Marie and Pierre Curie.
Bk|Berkelium|c|Named after Berkeley, the city in California where it was first made.
Cf|Californium|c|Can be used to start up a nuclear reactor.
Es|Einsteinium|c|Named after Albert Einstein.
Fm|Fermium|c|Named after Enrico Fermi, who built the first nuclear reactor.
Md|Mendelevium|c|Named after Dmitri Mendeleev, who drew up the periodic table.
No|Nobelium|c|Named after Alfred Nobel, who started the Nobel Prizes.
Lr|Lawrencium|c|Named after Ernest Lawrence, who invented the cyclotron.
Rf|Rutherfordium|t|Named after Ernest Rutherford, who discovered the nucleus.
Db|Dubnium|t|Named after Dubna, a Russian town with a famous laboratory.
Sg|Seaborgium|t|Named after Glenn Seaborg while he was still alive.
Bh|Bohrium|t|Named after Niels Bohr, who pictured electrons in shells.
Hs|Hassium|t|Named after the German state of Hesse.
Mt|Meitnerium|u|Named after Lise Meitner, who helped to explain how atoms split.
Ds|Darmstadtium|u|Named after the German city of Darmstadt, where it was first made.
Rg|Roentgenium|u|Named after Wilhelm Röntgen, who discovered X-rays.
Cn|Copernicium|t|Named after Copernicus, who said the Earth goes around the Sun.
Nh|Nihonium|u|Named after Japan, which is Nihon in Japanese.
Fl|Flerovium|u|Named after the Flerov laboratory in Russia.
Mc|Moscovium|u|Named after the Moscow region.
Lv|Livermorium|u|Named after the Livermore laboratory in California.
Ts|Tennessine|u|Named after the American state of Tennessee.
Og|Oganesson|u|Named after Yuri Oganessian. Only a handful of atoms have ever been made.`.trim().split('\n').map(l => { const [s, name, f, fact] = l.split('|'); return { s, name, family: FAMILY[f], fact }; });
  // where each one sits in the table: [column, row], with the two long rows underneath
  const spot = n => {
    if (n === 1) return [1, 1]; if (n === 2) return [18, 1];
    if (n >= 57 && n <= 71) return [n - 54, 9]; if (n >= 89 && n <= 103) return [n - 86, 10];
    if (n < 19) { const i = (n - 3) % 8, r = n < 11 ? 2 : 3; return [i < 2 ? i + 1 : i + 11, r]; }
    if (n < 55) return [(n - 19) % 18 + 1, n < 37 ? 4 : 5];
    const r = n < 87 ? 6 : 7, i = n - (r === 6 ? 55 : 87); return [i < 2 ? i + 1 : i - 13, r];
  };
  return { LIST, spot, get: n => LIST[n - 1] };
});
