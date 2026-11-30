{
  intro: 'Three sims, one for each part of the lesson. Play them in order, or jump to the one you need.',
  next: 'Next', back: 'Back', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.', restart: 'Start again',
  // Sim 1
  s1tag: 'Explore 1 · Cells and circuits', s1title: 'Circuit Builder',
  s1how: 'Tap each dashed gap to add a wire. Then close the switch. Can you make the bulb light?',
  s1predict: '<strong>Predict first:</strong> Will the bulb light if just one wire is missing? <strong>Then test it:</strong> leave one gap open and close the switch.',
  s1aria: 'A circuit with a cell, wires, a bulb and a switch', s1cells: 'Cells', one: 'One cell', two: 'Two cells', flat: 'A flat cell',
  flip: 'Flip the switch', lab: { cell: 'cell', bulb: 'bulb', sw: 'switch' },
  gapsLeft: n => n ? `${n} gap${n === 1 ? '' : 's'} left` : 'Loop complete',
  s1start: 'Tap the dashed gaps to connect the wires.',
  gaps: n => `There ${n === 1 ? 'is still 1 gap' : `are still ${n} gaps`} in the circuit. Electricity needs a <b>complete loop</b>.`,
  swOpen: 'The wires are all connected, but the <b>switch is open</b>. It makes a gap. Close the switch!',
  flatMsg: 'The loop is complete, but the cell is <b>flat</b>: it has no stored energy left. Nothing happens.',
  lit: 'The bulb lights! Energy stored in the cell flows around the <b>complete circuit</b> and the bulb changes it into light.',
  bright: 'Two cells give the bulb more energy, so it shines <b>brighter</b>.',
  // Sim 2
  s2tag: 'Explore 2 · Mains electricity', s2title: 'Power Journey',
  s2how: 'Press Next to follow the electricity from the power station to a kettle, and back.',
  s2predict: '<strong>Predict first:</strong> Where does the electricity go after it has been through the kettle? <strong>Then test it:</strong> follow it all the way.',
  s2aria: 'A coal power station, pylons, a substation and a house joined by power lines',
  stopLabels: ['Power station', 'Pylon', 'Pylon', 'Substation', 'Street line', 'Box', 'Socket', 'Kettle'],
  stops: [
    '<b>Power station.</b> Coal is burned. The heat boils water into steam, which spins a generator. Stored energy in the coal becomes electrical energy.',
    '<b>Pylons</b> hold up thick cables high above the ground. They carry the electricity hundreds of kilometres.',
    'Pylon after pylon, the electricity crosses the country towards the towns.',
    '<b>Substation.</b> Here the electricity is changed so that it is safer to send into streets and homes.',
    '<b>Street lines</b> on poles, or cables under the ground, bring the electricity to each house.',
    '<b>Electricity box</b> with a meter and safety switches. It measures how much electricity the home uses.',
    'Wires in the walls lead to the <b>wall socket</b>. You push the <b>plug</b> in.',
    'The <b>kettle</b> changes electrical energy into heat to boil water.'
  ],
  loopTag: 'Back to the start',
  loop: 'The electricity returns along the other wire, all the way <b>back to the power station</b>. It is one enormous circuit. Press Next to go round again.',
  // Sim 3
  s3tag: 'Explore 3 · Safety with electricity', s3title: 'Safe or Dangerous?',
  s3how: 'Is each action safe or dangerous?',
  s3predict: '<strong>Predict first:</strong> Is it safe to fly a kite near power lines if you stay on the ground? <strong>Then test it:</strong> sort the cards.',
  safeBin: 'Safe', dangerBin: 'Dangerous', ask: 'Safe or dangerous?',
  card: { wet: 'Switching on a light with wet hands', adapter: 'Plugging six appliances into one adapter', kite: 'Flying a kite near power lines', cord: 'Pulling a plug out by its cord', pylon: 'Climbing a pylon to fetch a ball', illegal: 'Making an illegal connection to the street power line', bath: 'Using a hair dryer next to the bath',
    switchoff: 'Switching off and unplugging the toaster before cleaning it', covers: 'Putting safety covers on sockets where toddlers play', plugpull: 'Holding the plug, not the cord, to unplug', storm: 'Unplugging the TV during a thunderstorm', report: 'Telling an adult about a fallen power line, and staying far away' },
  why: {
    wet: 'Water conducts electricity. Wet hands can give you a deadly <b>shock</b>.', adapter: 'Too many appliances in one adapter <b>overloads</b> it. It can overheat and start a fire.', kite: 'If the kite string touches a power line, electricity can travel down it to you. Fly kites in open fields, far from lines.',
    cord: 'Pulling the cord can break the wires inside and cause a shock or fire.', pylon: 'Pylon cables carry huge amounts of electricity. Never climb pylons, even if they look safe.', illegal: 'Illegal connections cause shocks, fires and deaths. They also cause power cuts for everyone.',
    bath: 'Water and electricity never mix. An appliance falling into water can kill.', switchoff: 'Always switch off and unplug before cleaning or fixing an appliance.', covers: 'Covers stop small children pushing things into sockets.',
    plugpull: 'Holding the plug keeps the cord and the wires inside it undamaged.', storm: 'Lightning can send a power surge along the lines. Unplugging protects you and the TV.', report: 'A fallen line may still be live. Stay at least 10 metres away and tell an adult to call Eskom or the municipality.'
  },
  end: (p, n) => `You sorted ${p} out of ${n} correctly!`, endTip: 'Press <b>Play again</b> for new cards.'
}
