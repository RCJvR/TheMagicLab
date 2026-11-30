{
  intro: 'Three sims, one for each part of the lesson. Play them in order, or jump to the one you need.',
  restart: 'Start again',
  // Sim 1
  s1tag: 'Explore 1 · Growing and developing', s1title: 'Many Eggs or Much Care?',
  s1how: 'Follow a frog’s eggs and an elephant calf through their lives. Press "Next stage" and count how many are still alive.',
  s1predict: '<strong>Predict first:</strong> Out of 200 frog eggs, how many will grow into adult frogs? <strong>Then test it:</strong> follow them to the end.',
  s1aria: 'The young of the animal you chose, at one stage of its life', s1animal: 'Choose an animal',
  frog: 'Frog', elephant: 'Elephant', alive: 'Still alive', nextStage: 'Next stage',
  stages: { frog: ['Eggs', 'Tadpoles', 'Froglets', 'Adult frogs'], elephant: ['Newborn calf', 'Young calf', 'Young elephant', 'Adult elephant'] },
  say: {
    frog: ['A female frog lays <b>hundreds of eggs</b> in the water, then leaves them. Nobody looks after them.',
      'Many eggs were eaten by fish and birds, or dried out. The rest hatched into <b>tadpoles</b>.',
      'Most tadpoles were eaten. The few that are left grew legs and became <b>froglets</b>.',
      'Only <b>2 out of 200</b> grew into adult frogs. Frogs lay so many eggs because so many die at every stage of the life cycle.'],
    elephant: ['An elephant mother has <b>one calf</b> at a time, after carrying it for almost two years.',
      'The mother feeds the calf milk, and the whole herd protects it from lions and hyenas.',
      'The young elephant stays with its mother for years and learns where to find food and water.',
      'Because it was cared for, the calf <b>survived</b> to become an adult. Animals that care for their young have only a few babies.']
  },
  // Sim 2
  s2tag: 'Explore 2 · The life cycle of a plant', s2title: 'Grow a Bean Plant',
  s2how: 'What happens next? Choose the right process to move the bean to the next stage of its life cycle.',
  s2predict: '<strong>Predict first:</strong> Which comes first: flowering or making seeds? <strong>Then test it:</strong> grow the bean all the way round.',
  s2aria: 'A bean plant at one stage of its life cycle', s2what: 'What happens next?',
  beanStages: ['Stage 1 · Seed', 'Stage 2 · Seedling', 'Stage 3 · Adult plant', 'Stage 4 · Flowering plant', 'Stage 5 · Fruiting plant', 'Seeds spread: a new generation!'],
  proc: { germinate: 'Germinating', grow: 'Growing and maturing', flower: 'Flowering', pollinate: 'Being pollinated', disperse: 'Dispersing seeds' },
  hintProc: ['A seed needs to sprout first.', 'It is still small.', 'It needs flowers before it can make seeds.', 'Pollen must reach the flowers before fruit can form.', 'The seeds must get out of the pods.'],
  s2start: 'This is a bean seed in damp soil. What happens to it first?',
  notYet: (p, st, h) => `Not yet: <b>${p.toLowerCase()}</b> does not come next. ${h}`,
  did: {
    germinate: 'The seed <b>germinated</b>: a root grew down and a shoot grew up. It is now a <b>seedling</b>.',
    grow: 'The seedling <b>grew and matured</b> into an adult plant with lots of leaves.',
    flower: 'The adult plant <b>flowered</b>. A bee comes to visit the flowers.',
    pollinate: 'The bee carried pollen between the flowers: they were <b>pollinated</b>. Now the flowers turn into fruit: bean pods with seeds inside.',
    disperse: 'The pods dried and burst open, <b>dispersing the seeds</b>. Press any process to start the next generation!'
  },
  newGen: 'One of the seeds landed in the soil. The life cycle starts again with a <b>new generation</b>.',
  gen: n => `Generation ${n}`,
  // Sim 3
  s3tag: 'Explore 3 · The life cycle of a vertebrate', s3title: 'Life Cycle Wheel',
  s3how: 'Choose an animal. Tap the stage cards in order, starting with the youngest, to build its life cycle.',
  s3predict: '<strong>Predict first:</strong> What comes after the chick? <strong>Then test it:</strong> build the chicken’s life cycle.',
  s3animal: 'Choose an animal', s3cards: 'Stage cards',
  cyAni: { chicken: 'Chicken', elephant: 'Elephant', human: 'Human' },
  cyStage: { chicken: ['Egg', 'Chick', 'Adult hen and rooster'], elephant: ['Calf (baby)', 'Young elephant', 'Adult cow and bull'], human: ['Baby', 'Child', 'Adult man and woman'] },
  cyProc: { chicken: ['hatching', 'growing, maturing', 'mating, laying eggs'], elephant: ['growing', 'maturing', 'mating, giving birth'], human: ['growing', 'growing up', 'having a baby'] },
  s3start: 'Which stage comes first? Start with the youngest.',
  startYoung: 'Start with the <b>youngest</b> stage: the egg or the baby.',
  notNext: prev => `That does not come right after the <b>${prev.toLowerCase()}</b>. What does it grow into next?`,
  cyOk: s => `Yes: <b>${s.toLowerCase()}</b>. What comes next?`,
  cyDone: {
    chicken: 'Life cycle complete! The hen and rooster <b>mate</b>, and the hen lays eggs. She sits on them for about 3 weeks to keep them warm, then <b>cares for her chicks</b>. The cycle starts again.',
    elephant: 'Life cycle complete! An elephant cow gives birth to one calf after almost 2 years. The <b>herd cares for the calf</b> for many years.',
    human: 'Life cycle complete! Human babies need their parents to <b>care for them</b> for many years while they grow up.'
  }
}
