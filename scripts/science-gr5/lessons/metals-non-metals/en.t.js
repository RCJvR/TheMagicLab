{
  intro: 'Three sims, one for each part of the lesson. Play them in order, or jump to the one you need.',
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.', restart: 'Start again',
  obj: { 'copper-wire': 'Copper wire', coins: 'Coins', nail: 'Nail', cutlery: 'Knife and fork', 'cooking-pot': 'Cooking pot', chalk: 'Chalk', rock: 'Stone', coal: 'Coal', sand: 'Sand',
    'paper-clip': 'Paper clip', 'drawing-pin': 'Drawing pin', magnet: 'Magnet', 'wooden-chair': 'Wooden chair', 'plastic-bottle': 'Plastic bottle', 'ceramic-mug': 'Clay mug', 'glass-jar': 'Glass jar' },
  // Sim 1
  s1tag: 'Explore 1 · Properties of metals', s1title: 'Metal Detective',
  s1how: 'Choose an object. Do all three tests, then decide: is it a metal or a non-metal?',
  s1predict: '<strong>Predict first:</strong> What will happen when you hit chalk with a hammer? And copper wire? <strong>Then test it:</strong> try both.',
  s1aria: 'The object you chose, being tested', s1tests: 'Tests',
  tLook: 'Look', tHammer: 'Hammer', tBend: 'Bend',
  s1start: 'Choose an object, then test it.',
  s1pickd: n => `You chose <b>${n.toLowerCase()}</b>. Do all three tests.`,
  res: {
    look: { m: n => `The ${n.toLowerCase()} is <b>shiny</b>. It reflects the light.`, n: n => `The ${n.toLowerCase()} is <b>dull</b>. It does not shine.`, s: n => `The sand is <b>dull</b>. The grains do not shine.` },
    hammer: { m: n => `The ${n.toLowerCase()} <b>flattens and changes shape</b>, but it does not break: it is <b>malleable</b>.`, n: n => `The ${n.toLowerCase()} <b>cracks and breaks</b> into pieces: it is <b>brittle</b>.`, s: n => `The sand grains just <b>scatter</b>. Each tiny grain is hard and brittle.` },
    bend: { m: n => `The ${n.toLowerCase()} <b>bends</b> without breaking.`, n: n => `The ${n.toLowerCase()} <b>snaps</b> or crumbles. It cannot bend.`, s: n => `You cannot bend sand: it <b>falls apart</b>.` }
  },
  short: { look: ['dull', 'shiny'], hammer: ['breaks', 'flattens'], bend: ['snaps', 'bends'] },
  testAll: 'Do all three tests, then decide.', decide: 'Metal or non-metal?', metal: 'Metal', nonmetal: 'Non-metal',
  isMetal: n => `The ${n.toLowerCase()} is a <b>metal</b>: shiny, hammers flat and bends.`,
  isNon: n => `The ${n.toLowerCase()} is a <b>non-metal</b>: dull and brittle.`,
  thObj: 'Object', thV: 'Metal?',
  // Sim 2
  s2tag: 'Explore 2 · Properties of non-metals', s2title: 'Metal or Non-metal?',
  s2how: 'Sort each object. Is it made of metal, or of a non-metal material?',
  s2predict: '<strong>Predict first:</strong> Is a glass jar a metal? It is shiny! <strong>Then test it:</strong> sort it and read why.',
  metalBin: 'Metal<small>shiny, bends</small>', nonBin: 'Non-metal<small>dull, brittle</small>',
  ask: 'Is it made of metal or a non-metal?',
  why: {
    'copper-wire': 'Copper is a <b>metal</b>: shiny and ductile, so it can be pulled into wire.', coins: 'Coins are made of <b>metal</b>: hard, strong and long-lasting.', nail: 'A nail is made of iron or steel, a <b>metal</b>: hard and strong.',
    cutlery: 'Knives and forks are made of steel, a <b>metal</b>: shiny and strong.', 'cooking-pot': 'A pot is made of <b>metal</b>: it is strong and does not melt on the stove.', 'paper-clip': 'A paper clip is steel wire, a <b>metal</b>. It bends without breaking.',
    'drawing-pin': 'A drawing pin has a sharp <b>metal</b> point that is hard and strong.', magnet: 'A magnet is made of a <b>metal</b> such as iron, with special magnetic properties.',
    chalk: 'Chalk is a <b>non-metal</b>: dull, and it breaks easily.', rock: 'A stone is a <b>non-metal</b>: dull, and it cracks when hit hard.', coal: 'Coal is a <b>non-metal</b>: dull, black and brittle.', sand: 'Sand is a <b>non-metal</b>: tiny, dull grains of rock.',
    'wooden-chair': 'Wood is a <b>non-metal</b> material. It is not shiny and does not bend like metal.', 'plastic-bottle': 'Plastic is a <b>non-metal</b> material, made by people.',
    'ceramic-mug': 'A clay mug is a <b>non-metal</b>: it is brittle and smashes if you drop it.', 'glass-jar': 'Glass can be shiny, but it is a <b>non-metal</b>: it is brittle and shatters.'
  },
  end: (p, n) => `You sorted ${p} out of ${n} correctly!`, endTip: 'Press <b>Play again</b> for a new set.',
  // Sim 3
  s3tag: 'Explore 3 · Making metal shiny again', s3title: 'Shine It Again',
  s3how: 'This old metal is dull and tarnished. Choose a cleaner and rub. Which cleaner works best?',
  s3predict: '<strong>Predict first:</strong> Will plain water make the brown coin shiny? <strong>Then test it:</strong> try water, then vinegar and salt.',
  s3aria: 'An old, tarnished metal object being cleaned', s3obj: 'Object', coin: 'Copper coin', fork: 'Silver fork',
  s3with: 'Clean it with', mWater: 'Water', mSoap: 'Soap and water', mVinegar: 'Vinegar and salt', mPolish: 'Metal polish',
  s3shine: 'How shiny?', rub: 'Rub it',
  s3start: n => `This ${n.toLowerCase()} has become dull. Choose a cleaner and rub it.`,
  chose: m => `You chose <b>${m.toLowerCase()}</b>. Now rub!`,
  noEffect: 'Nothing happens. Plain water does not remove tarnish.',
  slow: 'It is working, but very slowly. Try a different cleaner.',
  working: 'It is getting shinier! Keep rubbing.',
  shiny: (n, r) => `The ${n.toLowerCase()} is shiny again after ${r} rubs! The cleaner removed the dull layer on the surface.`
}
