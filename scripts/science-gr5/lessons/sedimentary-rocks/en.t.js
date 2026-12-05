{
  intro: 'Three sims, one for each part of the lesson. Play them in order, or jump to the one you need.',
  next: 'Next', back: 'Back', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.', restart: 'Start again', check: 'Check',
  rn: { shale: 'Shale', sandstone: 'Sandstone', limestone: 'Limestone' },
  // Sim 1
  s1tag: 'Explore 1 · Formation of sedimentary rock', s1title: 'Rock in the Making',
  s1how: 'Step through the five stages. Watch where the mud and sand come from and where they end up.',
  s1predict: '<strong>Predict first:</strong> Which layer of sedimentary rock is the oldest: the top one or the bottom one? <strong>Then test it:</strong> watch the layers build up.',
  s1aria: 'A mountain, a river and the sea. Sand and mud wash into the sea and settle in layers that harden into rock.',
  stepOf: n => `Step ${n} of 5`,
  oldest: 'oldest', youngest: 'youngest', squeeze: 'Weight of the layers squeezes', sedRock: 'Sedimentary rock',
  steps: [
    { name: '1. Break down', say: '<b>Step 1:</b> Sun, rain, ice and plant roots slowly break the rocks of the mountain into small grains.' },
    { name: '2. Move', say: '<b>Step 2:</b> Rivers (and the wind) carry the mud and sand away, down towards the sea.' },
    { name: '3. Settle', say: '<b>Step 3:</b> In the still water of the sea, the mud and sand sink and settle on the bottom. This is called <b>depositing</b>.' },
    { name: '4. Pile up', say: '<b>Step 4:</b> Over thousands of years, new layers settle on top of the older layers. The bottom layer is the oldest.' },
    { name: '5. Harden', say: '<b>Step 5:</b> The weight of all the layers on top squeezes the layers below. After <b>millions of years</b> they harden into <b>sedimentary rock</b>, with the layers still visible.' }
  ],
  // Sim 2
  s2tag: 'Explore 2 · Shale, sandstone and limestone', s2title: 'Rock Detective',
  s2how: 'Three mystery rocks: A, B and C. Pick a sample, run the tests, and then name the rock.',
  s2predict: '<strong>Predict first:</strong> Which rock will fizz when you drop vinegar on it? <strong>Then test it:</strong> try the vinegar test on each sample.',
  s2aria: 'A mystery rock sample to test and identify',
  s2sample: 'Sample', s2test: 'Tests', s2name: 'This rock is…', sample: 'Sample',
  test: { look: 'Look with a magnifier', feel: 'Feel it', vinegar: 'Drop vinegar' },
  obs: {
    shale: { look: 'Dark grey with many very thin layers. You cannot see separate grains.', feel: 'Smooth. It splits easily into thin, flat sheets.', vinegar: 'Nothing happens. No fizz.' },
    sandstone: { look: 'Yellow-brown. You can see lots of tiny sand grains stuck together, and a few layers.', feel: 'Rough and gritty, like sandpaper. Some grains rub off.', vinegar: 'Nothing happens. No fizz.' },
    limestone: { look: 'Pale cream with faint layers. You can see tiny shell fossils in it!', feel: 'Fairly smooth and quite soft.', vinegar: 'It <b>fizzes</b>! Bubbles of gas form where the vinegar touches the rock.' }
  },
  fizzWord: 'fizz fizz!',
  s2start: 'Start with <b>Sample A</b>. Run a test or two, then choose a name.',
  pickTest: 'Run a test on this sample.',
  yes: k => `Yes! That is <b>${k}</b>. Now try another sample.`,
  no: k => `It is not ${k}. Run another test and look again.`,
  already: k => `You already identified this one: <b>${k}</b>.`,
  allSolved: '<b>Case closed!</b> Shale has thin layers and splits into sheets, sandstone is gritty with sand grains, and limestone fizzes with vinegar.',
  solved: n => `${n} of 3 identified`,
  // Sim 3
  s3tag: 'Explore 3 · Layers and uses', s3title: 'Read the Cliff',
  s3how: 'Tap the layers of the cliff from the oldest to the youngest. Then answer the questions about how we use the rocks.',
  s3predict: '<strong>Predict first:</strong> Which layer will you tap first? <strong>Then test it:</strong> tap the layers.',
  s3aria: 'A cliff with five layers of sedimentary rock',
  tapOldest: 'Tap the layers: oldest first', cliffDone: 'Oldest at the bottom, youngest at the top',
  orderQ: 'Tap the layers of the cliff, starting with the oldest.',
  s3start: 'Which layer settled first? Tap it.',
  notOldest: 'Not yet. Remember: the layer that settled first is at the <b>bottom</b>, under all the others.',
  layerOk: (n, k) => `Layer ${n}: ${k}. Now the next oldest one.`,
  orderDone: '<b>Well done!</b> The bottom layer is the oldest and the top layer is the youngest. Look: the limestone has shell fossils in it.',
  useQ: (n, q) => `Question ${n}: ${q}`,
  uses: [
    { q: 'Which rock is used to make cement?', a: 'limestone', why: 'Right: limestone is heated and crushed to make <b>cement</b>.' },
    { q: 'Which rock is cut into blocks for buildings, like the Union Buildings?', a: 'sandstone', why: 'Right: <b>sandstone</b> blocks are used for buildings and walls.' },
    { q: 'Which rock is crushed and baked to make bricks?', a: 'shale', why: 'Right: <b>shale</b> is used to make bricks and tiles for buildings.' }
  ],
  tryAgainUse: 'Not that one. Look back at the lesson and try again.',
  allDoneQ: 'All done! Limestone makes cement; sandstone and shale are used in buildings.',
  usesScore: (n, m) => `${n} of ${m} answered`
}
