{
  intro: 'Three sims, one for each part of the lesson. Play them in order, or jump to the one you need.',
  next: 'Next', back: 'Back', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.', restart: 'Start again', check: 'Check',
  // Sim 1
  s1tag: 'Explore 1 · How a fossil forms', s1title: 'Fossil Maker',
  s1how: 'Step through the five stages to see how a fish that died long ago became a fossil in rock.',
  s1predict: '<strong>Predict first:</strong> Which parts of the fish do you think will become a fossil: the soft parts or the hard parts? <strong>Then test it:</strong> step through.',
  s1aria: 'A fish dies and sinks to the sea floor, is buried in layers of mud and sand, turns to stone and is later found by scientists',
  stepOf: n => `Step ${n} of 5`,
  millions: 'Millions of years pass…', found: 'A palaeontologist finds the fossil!',
  steps: [
    { name: '1. A fish dies', say: '<b>Step 1:</b> Long ago, a fish dies and sinks to the bottom of the sea.' },
    { name: '2. Soft parts rot', say: '<b>Step 2:</b> The soft parts of its body rot away or are eaten. The <b>hard parts</b>, the bones, are left on the sea floor.' },
    { name: '3. Buried', say: '<b>Step 3:</b> Mud and sand settle on top and quickly cover the bones, so they are protected.' },
    { name: '4. Turned to stone', say: '<b>Step 4:</b> More layers pile up. Over <b>millions of years</b> the layers harden into sedimentary rock, and minerals from the water slowly turn the bones into stone.' },
    { name: '5. Found!', say: '<b>Step 5:</b> Much later the sea is gone, and wind and rain wear the rock away. The fossil is exposed, and a palaeontologist carefully digs it out. It is a record of life long ago.' }
  ],
  // Sim 2
  s2tag: 'Explore 2 · Body and trace fossils', s2title: 'Body or Trace?',
  s2how: 'Is each fossil part of a body, or a trace that an animal left behind? Sort them.',
  s2predict: '<strong>Predict first:</strong> Is a dinosaur footprint a body fossil or a trace fossil? <strong>Then test it:</strong> sort the cards.',
  bodyBin: 'Body fossil<small>hard body parts</small>', traceBin: 'Trace fossil<small>signs left behind</small>',
  ask: 'Body fossil or trace fossil?',
  obj: { bone: 'A fossil bone', 'sharp-teeth': 'Fossil shark teeth', 'snail-shell': 'A fossil shell', 'dry-leaf': 'A fossil leaf', fish: 'A fossil fish skeleton', 'paw-prints': 'Fossil footprints', 'nest-eggs': 'Fossil eggs in a nest', earthworm: 'Fossil worm burrows' },
  why: {
    bone: 'Bones are hard body parts: a <b>body fossil</b>.',
    'sharp-teeth': 'Teeth are the hardest part of an animal and often become <b>body fossils</b>.',
    'snail-shell': 'A shell is a hard body part: a <b>body fossil</b>.',
    'dry-leaf': 'Leaves, stems and seeds of plants can become <b>body fossils</b>.',
    fish: 'The skeleton is part of the fish’s body: a <b>body fossil</b>.',
    'paw-prints': 'A footprint is a sign the animal left behind, not part of its body: a <b>trace fossil</b>.',
    'nest-eggs': 'Nests and eggs show how animals lived and bred. CAPS counts them as <b>trace fossils</b>.',
    earthworm: 'The burrow is a tunnel the animal dug, not part of its body: a <b>trace fossil</b>.'
  },
  end: (p, n) => `You sorted ${p} out of ${n} correctly!`, endTip: 'Body fossils come from hard body parts; trace fossils are signs animals left behind. Press <b>Play again</b> to try again.',
  // Sim 3
  s3tag: 'Explore 3 · South Africa’s fossils', s3title: 'Fossil Map of South Africa',
  s3how: 'Tap each numbered dot on the map to read about an important fossil site.',
  s3predict: '<strong>Predict first:</strong> Where do you think the Cradle of Humankind is? <strong>Then test it:</strong> tap the dots.',
  s3aria: 'A simple map of South Africa with six fossil sites marked',
  mapNote: 'Simplified map, not to scale.',
  saName: 'SOUTH AFRICA', lesotho: 'Lesotho', ocean: 'Indian Ocean',
  cardStart: 'Tap a dot on the map to read about the fossils found there.',
  s3start: 'Six famous fossil sites are marked on the map. Tap them all.',
  keepGoing: n => `${n} site${n > 1 ? 's' : ''} left to explore.`,
  allSeen: '<b>You visited all six sites!</b> South Africa has fossils of early humans, dinosaurs, reptiles older than the dinosaurs, and even a "living fossil" fish.',
  seen: (n, m) => `${n} of ${m} sites explored`,
  site: {
    cradle: { name: 'Cradle of Humankind', age: 'Over 2 million years old', txt: 'Caves near Johannesburg, such as Sterkfontein, where many fossils of early humans have been found. They include <b>Mrs Ples</b> (a skull found in 1947), <b>Little Foot</b> (an almost complete skeleton) and <i>Homo naledi</i>. It is a World Heritage Site.' },
    taung: { name: 'Taung', age: 'About 2.8 million years old', txt: 'In 1924 the skull of a young child was found here, in North West. The <b>Taung Child</b> was the first fossil of its kind ever found, and it showed that Africa is very important in the story of early humans.' },
    golden: { name: 'Golden Gate Highlands', age: 'About 190 million years old', txt: 'In the Free State, scientists found nests and eggs of the dinosaur <b><i>Massospondylus</i></b>, some with tiny babies still inside. It was a plant-eater about 5 m long.' },
    karoo: { name: 'The Karoo', age: 'About 250 million years old', txt: 'The rocks of the Karoo hold fossils of reptiles that lived even before the dinosaurs, some with features like those of mammals. You can see them at the fossil centre in Nieu-Bethesda.' },
    east: { name: 'East London: the coelacanth', age: 'Fossils over 300 million years old', txt: 'Scientists knew the <b>coelacanth</b> only from fossils and thought it had died out with the dinosaurs. Then in 1938 a fisherman caught a living one near East London! Museum curator Marjorie Courtenay-Latimer saw how special it was. It looks very like its fossil relatives.' },
    west: { name: 'West Coast Fossil Park', age: 'About 5 million years old', txt: 'Near Langebaan, in the Western Cape. Thousands of fossils of animals that lived here long ago have been found, including bears, sabre-toothed cats and short-necked giraffes.' }
  }
}
