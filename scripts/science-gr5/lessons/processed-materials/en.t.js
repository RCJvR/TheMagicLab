{
  intro: 'Three sims, one for each part of the lesson. Play them in order, or jump to the one you need.',
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.', restart: 'Start again',
  // Sim 1
  s1tag: 'Explore 1 · Special properties', s1title: 'Material for the Job',
  s1how: 'Each job needs a material with the right properties. Choose the best material.',
  s1predict: '<strong>Predict first:</strong> What should a firefighter’s suit be made of? <strong>Then test it:</strong> find out when it comes up.',
  ask: 'Which material is best for this job?',
  job: { raincoat: 'A raincoat', window: 'A window', bridge: 'A bridge', mug: 'A mug for hot tea', cast: 'A cast for a broken arm', firesuit: 'A firefighter’s suit', wall: 'Colour for a wall', jersey: 'A warm school jersey' },
  mat: { plastic: 'Plastic', paper: 'Paper', cotton: 'Thin cotton fabric', glass: 'Glass', concrete: 'Concrete', ceramic: 'Ceramic (fired clay)', plaster: 'Plaster of Paris', paint: 'Paint', fireFabric: 'Fire-resistant fabric', wool: 'Wool' },
  why: {
    raincoat: '<b>Plastic</b> is waterproof, so the rain runs off.', window: '<b>Glass</b> is transparent: it lets light in and keeps wind and rain out.', bridge: '<b>Concrete</b> is very strong and durable, so a bridge can last for many years.',
    mug: '<b>Ceramic</b> is hard, waterproof and does not mind heat.', cast: '<b>Plaster of Paris</b> is soft when wet, then sets hard in the shape of the arm.', firesuit: '<b>Fire-resistant fabric</b> does not catch fire easily. Plastic would melt!',
    wall: '<b>Paint</b> adds colour and protects the wall.', jersey: '<b>Wool</b> is a soft fabric that keeps you warm.'
  },
  end: (p, n) => `You chose ${p} out of ${n} correctly!`, endTip: 'Press <b>Play again</b> for new jobs.',
  // Sim 2
  s2tag: 'Explore 2 · Clay pots', s2title: 'Clay Pot Maker',
  s2how: 'Make a coil pot the traditional way. Choose the steps in the right order, then test your pot with water.',
  s2predict: '<strong>Predict first:</strong> Will a pot that is only dried in the sun hold water? <strong>Then test it:</strong> test it before and after firing.',
  s2aria: 'A clay pot being made', s2next: 'What do you do next?', waterTest: 'Pour in water',
  stage: ['A lump of clay', 'Soft, kneaded clay', 'Clay coils', 'Coils stacked into a pot', 'Smooth pot', 'Decorated pot', 'Dry pot', 'Fired pot: ceramic!'],
  step: { knead: 'Knead the clay', coils: 'Roll coils', stack: 'Stack the coils', smooth: 'Smooth the sides', decorate: 'Decorate', dry: 'Dry in the shade', fire: 'Fire it' },
  hint: ['First get the air bubbles out of the clay.', 'You need long snakes of clay.', 'Build the walls of the pot.', 'The coils still show.', 'Add a pattern while the clay is soft.', 'The clay is still wet.', 'Firing makes the clay hard and waterproof.'],
  notYet: (p, h) => `Not yet: <b>${p.toLowerCase()}</b> comes later. ${h}`,
  did: { knead: 'Kneading pushed out the air bubbles, so the pot will not crack.', coils: 'You rolled long, even coils.', stack: 'Coil by coil, the walls of the pot grow.', smooth: 'Smoothing joins the coils into one strong wall.', decorate: 'You pressed a pattern into the soft clay.', dry: 'The pot dried slowly in the shade. It is hard, but still clay.', fire: 'The pit fire baked the clay into hard <b>ceramic</b>. Its properties have changed!' },
  water: { dried: 'Oh no! The dried clay soaked up the water, went soft and collapsed. Drying is not enough.', fired: 'The fired pot holds the water. Firing made it <b>hard and waterproof</b>.' },
  finished: 'Your pot is finished. Press <b>Pour in water</b> to test it.',
  s2start: 'Choose the first step.',
  // Sim 3
  s3tag: 'Explore 3 · Weaving plant fibre', s3title: 'Weave a Grass Mat',
  s3how: 'The brown reeds go up and down. Tap a square to send the grass strand OVER the reed there (tap again for UNDER). Make the pattern, then check it.',
  s3predict: '<strong>Predict first:</strong> If row 1 starts "over, under, over…", how should row 2 start? <strong>Then test it:</strong> weave two rows and check.',
  s3aria: 'A grid of reeds and grass strands for weaving a mat', s3pattern: 'Pattern',
  plain: 'Plain weave (over 1, under 1)', twill: 'Twill (over 2, under 2)',
  check: 'Check my weave', hint: 'Show me a row', clear: 'Clear',
  s3start: { plain: 'Plain weave: over one, under one. Each new row starts the opposite way.', twill: 'Twill: over two, under two. Each new row moves one step along, which makes diagonal lines.' },
  wrongN: n => `${n} square${n === 1 ? ' is' : 's are'} wrong (marked in red). Fix them and check again.`,
  perfect: { plain: 'Perfect plain weave! Every strand is locked in place, so the mat is strong.', twill: 'Perfect twill! See the diagonal stripes? Basket makers use patterns like this.' },
  hinted: r => `Row ${r} is done for you. Can you do the next row?`,
  score: (k, n) => `${k} / ${n} correct`
}
