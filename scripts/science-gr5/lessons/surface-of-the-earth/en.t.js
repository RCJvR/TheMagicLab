{
  intro: 'Three sims, one for each part of the lesson. Play them in order, or jump to the one you need.',
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.', restart: 'Start again', check: 'Check',
  // Sim 1
  s1tag: 'Explore 1 · Soil comes from rocks', s1title: 'Rock to Soil',
  s1how: 'Press More time (or drag the slider) to fast-forward thousands of years. Watch what breaks the rock down.',
  s1predict: '<strong>Predict first:</strong> What do you think can break a hard rock into small grains? <strong>Then test it:</strong> fast-forward time.',
  s1aria: 'A big rock slowly breaking into smaller pieces and grains, and finally becoming layers of soil',
  timePassed: 'Time passed', moreTime: 'More time',
  topsoil: 'Topsoil', subsoil: 'Subsoil', rockL: 'Rock',
  stages: [
    { time: 'Today', tag: 'Solid rock', say: 'A big, solid rock lies on the ground. It looks as if it will last forever. Press <b>More time</b>.' },
    { time: 'Hundreds of years', tag: 'Cracks', say: 'The Sun heats the rock by day and it cools at night. Rainwater gets into the cracks and freezes, pushing them wider.' },
    { time: 'Thousands of years', tag: 'Roots and pieces', say: 'A seed grows in a crack. Its roots push the crack open and pieces of rock break off.' },
    { time: 'Tens of thousands of years', tag: 'Stones and sand', say: 'Wind and water wear the pieces down into small stones and tiny grains of sand and clay.' },
    { time: 'A very, very long time', tag: 'Soil!', say: 'The grains mix with humus from dead plants and animals. Now there is <b>topsoil</b> on top, <b>subsoil</b> below it and solid <b>rock</b> at the bottom.' }
  ],
  // Sim 2
  s2tag: 'Explore 2 · Conserve topsoil', s2title: 'Save the Topsoil',
  s2how: 'Two slopes have the same topsoil (the dark brown layer). One is covered with plants; one is bare. Press Rain and watch the trays at the bottom.',
  s2predict: '<strong>Predict first:</strong> Which slope will lose its topsoil first? <strong>Then test it:</strong> make it rain a few times.',
  s2aria: 'Two slopes in the rain, one covered with grass and one bare, with trays catching the water that runs off',
  rain: 'Rain', withPlants: 'With plants', bare: 'Bare ground',
  storms: n => `Rainstorms: ${n}`,
  s2start: 'Press <b>Rain</b> to send a rainstorm over both slopes.',
  afterStorm: (n, a, b) => `After ${n} storm${n > 1 ? 's' : ''}: the slope with plants still has <b>${a}%</b> of its topsoil, but the bare slope has only <b>${b}%</b>. Look at the muddy water in its tray!`,
  allGone: (n, a) => `After ${n} storms the bare slope has <b>lost all its topsoil</b>: only rock is left, and plants cannot grow on it. The slope with plants still has ${a}%. Roots hold the soil, and leaves soften the rain. Topsoil takes hundreds of years to form, so we must protect it.`,
  // Sim 3
  s3tag: 'Explore 3 · Soil types', s3title: 'Soil Lab',
  s3how: 'Pick a soil and pour 100 ml of water onto it. Measure how much water drips through into the cylinder. Test all three soils.',
  s3predict: '<strong>Predict first:</strong> Which soil will hold the most water: sandy, clayey or loamy? <strong>Then test it:</strong> try all three.',
  s3aria: 'A funnel of soil on a stand, dripping water into a measuring cylinder',
  graphAria: 'A bar graph of how much water each soil held',
  s3pick: 'Soil', sandy: 'Sandy', clayey: 'Clayey', loamy: 'Loamy', pour: 'Pour 100 ml',
  through: 'Dripped through', thSoil: 'Soil', thThrough: 'Dripped through', thHeld: 'Water held',
  axisY: 'Water held (ml)', graphTitle: 'Water held by 200 g of each soil',
  feel: {
    sandy: '<b>Sandy soil:</b> light brown, gritty and loose. Big grains with big spaces between them.',
    clayey: '<b>Clayey soil:</b> red-brown, sticky and smooth when wet. Tiny grains packed tightly together.',
    loamy: '<b>Loamy soil:</b> dark brown, soft and crumbly, and smells earthy. A mixture of grains plus humus.'
  },
  s3start: 'Fair test: every funnel has <b>200 g of soil</b> and gets <b>100 ml of water</b>. Choose a soil and press <b>Pour</b>.',
  dripping: 'Water is soaking into the soil and dripping through…',
  full: { sandy: 'Sandy soil', clayey: 'Clayey soil', loamy: 'Loamy soil' },
  result: (k, d, h) => `${k}: <b>${d} ml</b> dripped through, so the soil held <b>${h} ml</b> (100 − ${d}). Now test another soil.`,
  conclude: '<b>Results:</b> clayey soil held the most water (70 ml) but drained very slowly; sandy soil held the least (20 ml). Loamy soil held 50 ml: enough water for roots, with air spaces and humus too. That is why loamy soil is best for most plants.'
}
