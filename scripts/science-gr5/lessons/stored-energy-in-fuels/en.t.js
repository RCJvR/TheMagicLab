{
  intro: 'Three sims, one for each part of the lesson. Play them in order, or jump to the one you need.',
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.', restart: 'Start again',
  // Sim 1
  s1tag: 'Explore 1 · Energy stored in fuels', s1title: 'Fuel Lab',
  s1how: 'Choose a fuel. How much heat does it need to start burning (input energy)? Then see what you get out (output energy).',
  s1predict: '<strong>Predict first:</strong> Which needs more heat to light: a candle or a lump of coal? <strong>Then test it:</strong> try a match on both.',
  s1aria: 'A fuel on a fireproof tray, burning or not burning', s1input: 'Input energy: light it with',
  in1: 'A match', in2: 'Hold a flame to it for longer', in3: 'A very hot fire',
  mHeat: 'Heat', mLight: 'Light', mTime: 'Burns for',
  fuel: { candle: 'Candle wax', 'paraffin-lamp': 'Paraffin', 'gas-cylinder': 'Gas', peanut: 'Peanut', biscuit: 'Biscuit', firewood: 'Wood', coal: 'Coal' },
  s1start: 'Choose a fuel, then choose how to light it.',
  picked: n => `You chose <b>${n.toLowerCase()}</b>. How will you light it?`,
  notLit: { 2: 'It does not catch fire yet. This fuel needs <b>more heat</b>: hold a flame to it for longer.', 3: 'It does not catch fire. This fuel needs <b>a lot of heat</b> before it burns: start it in a very hot fire.' },
  tooMuch: '(A match would have been enough.)',
  burns: {
    candle: 'The wick catches with a match. The wax burns slowly with a <b>steady light</b> but not much heat.',
    'paraffin-lamp': 'The wick lights with a match. Paraffin gives good <b>light</b> in a lamp, or <b>heat</b> in a stove.',
    'gas-cylinder': 'Gas lights instantly with a match. It burns with a <b>hot blue flame</b>: great for cooking, but little light.',
    peanut: 'After a while in the flame, the peanut burns! Food <b>stores energy</b> too: it is fuel for your body.',
    biscuit: 'The biscuit chars and burns a little. Food stores energy, but not all food burns well in air.',
    firewood: 'Once a hot fire is going, wood burns for a long time and gives <b>lots of heat and light</b>, smoke and ash.',
    coal: 'Coal needs a very hot fire to start, but then it gives the <b>most heat</b> for the longest time. It also makes smoke and ash.'
  },
  thFuel: 'Fuel', thIn: 'Input energy needed', thOut: 'Output energy',
  inShort: { 1: 'a little (a match)', 2: 'more (hold a flame)', 3: 'a lot (a hot fire)' },
  outShort: r => `heat ${'●'.repeat(r.h)}${'○'.repeat(5 - r.h)}, light ${'●'.repeat(r.l)}${'○'.repeat(5 - r.l)}`,
  // Sim 2
  s2tag: 'Explore 2 · What a fire needs', s2title: 'Candle Jar',
  s2how: 'Choose a jar size, then cover the burning candle. How long does it keep burning?',
  s2predict: '<strong>Predict first:</strong> Will the candle burn longer under the small jar or the large jar? <strong>Then test it:</strong> try all three sizes.',
  s2aria: 'A burning candle and a glass jar', s2size: 'Jar size', small: 'Small jar', medium: 'Medium jar', large: 'Large jar',
  burnTime: 'Time under the jar', cover: 'Cover the candle',
  s2start: 'Choose a jar, then press <b>Cover the candle</b>.',
  covered: 'The jar is on. The candle is using up the oxygen inside it…',
  wentOut: (j, t) => `Under the <b>${j.toLowerCase()}</b> the candle went out after <b>${t} s</b>: it used up the oxygen. A bigger jar holds more air, so the candle burns longer. Without oxygen, a fire cannot keep burning.`,
  // Sim 3
  s3tag: 'Explore 3 · Safety with fire', s3title: 'What Would You Do?',
  s3how: 'Read each situation and choose the safest thing to do.',
  s3predict: '<strong>Predict first:</strong> Should you throw water on a pot of burning oil? <strong>Then test it:</strong> find out below.',
  ask: 'What is the safest thing to do?',
  sc: {
    pot: { q: 'Oil in a pot on the stove catches fire.', o: ['Switch off the stove and cover the pot with a lid', 'Throw a cup of water on it', 'Carry the pot outside'], why: 'The lid takes away the <b>oxygen</b>, so the fire goes out. Water makes burning oil splash and spread the fire!' },
    clothes: { q: 'Your clothes catch fire.', o: ['Stop, drop to the ground and roll', 'Run outside to find help', 'Wave your arms to blow it out'], why: '<b>Stop, drop and roll.</b> Running fans the flames with more oxygen. Rolling smothers them.' },
    smoke: { q: 'Your home fills with smoke at night.', o: ['Crawl low under the smoke, get out and call 112 from a cellphone', 'Hide under the bed', 'Stop to pack your things first'], why: 'Smoke rises, so the cleaner air is near the floor. <b>Get out, stay out</b>, then call for help.' },
    candle: { q: 'A candle is burning next to a curtain.', o: ['Move it away from the curtain onto a safe holder', 'Leave it, it looks nice', 'Open the window so it burns brighter'], why: 'Keep candles away from anything that can burn, and <b>never leave them burning alone</b>.' },
    matches: { q: 'Your little brother is playing with matches.', o: ['Take the matches away and tell an adult', 'Show him how to strike them properly', 'Ignore it'], why: 'Children playing with matches start many fires. Keep matches <b>out of reach</b> and tell an adult.' },
    paraffin: { q: 'The paraffin stove is still hot and needs more paraffin.', o: ['Switch it off, let it cool and refill it outside', 'Pour in paraffin while it is burning', 'Refill it next to the bed'], why: 'Paraffin catches fire easily. Only refill a stove that is <b>off and cool</b>, outside, away from flames.' },
    veld: { q: 'A veld fire is spreading towards the houses.', o: ['Warn people, move away from the fire and call 112', 'Go closer to watch it', 'Burn rubbish to make a fire break'], why: 'Veld fires spread fast in the wind. Get <b>away</b> and call the fire brigade. Never burn rubbish on dry, windy days.' }
  },
  end: (p, n) => `You chose the safe answer ${p} out of ${n} times!`, endTip: 'Press <b>Play again</b> to practise. Talk about these at home too.'
}
