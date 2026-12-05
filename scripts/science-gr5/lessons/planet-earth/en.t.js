{
  intro: 'Three sims, one for each part of the lesson. Play them in order, or jump to the one you need.',
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.', restart: 'Start again', check: 'Check',
  sun: 'Sun', earth: 'Earth', play: 'Play', pause: 'Pause',
  // Sim 1
  s1tag: 'Explore 1 · The Earth orbits the Sun', s1title: 'Around the Sun',
  s1how: 'Press Play and watch the Earth travel along its orbit. Count the days it takes to get back to where it started.',
  s1predict: '<strong>Predict first:</strong> How many days does the Earth need to go around the Sun once? <strong>Then test it:</strong> watch the day counter.',
  s1aria: 'The Earth moving in its orbit around the Sun, with the months of the year around the orbit',
  days: 'Days', years: 'Years', plus30: '+30 days',
  months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  monthIs: m => `Month: ${m}`,
  s1start: 'The Earth starts at the top of its orbit on 1 January. Press <b>Play</b>.',
  going: 'The Earth is moving along its orbit. Half of it is lit by the Sun; the dark half has night.',
  yearDone: n => `<b>365 days!</b> The Earth is back where it started: that is <b>one year</b>. Years so far: ${n}.`,
  // Sim 2
  s2tag: 'Explore 2 · Day and night', s2title: 'Spin the Earth',
  s2how: 'Drag the time slider or press Spin. Watch South Africa (the orange dot) turn into the sunlight and out of it again.',
  s2predict: '<strong>Predict first:</strong> If South Africa faces the Sun at midday, where will it be at midnight? <strong>Then test it:</strong> move the slider to 00:00.',
  s2aria: 'The Earth seen from above the South Pole, lit by the Sun from the left, with South Africa marked',
  viewNote: 'Seen from above the South Pole. The Earth spins once every 24 hours.',
  time: 'Time in South Africa', spin: 'Spin', sunlight: 'Sunlight', day: 'Day', night: 'Night', sa: 'SA',
  parts: { night: 'Night', sunrise: 'Sunrise', morning: 'Morning', noon: 'Midday', afternoon: 'Afternoon', sunset: 'Sunset' },
  say: {
    night: 'South Africa is on the half of the Earth facing <b>away</b> from the Sun, so it is <b>night</b>.',
    sunrise: 'South Africa is turning <b>into</b> the sunlight. The Sun seems to rise in the east.',
    morning: 'South Africa faces the Sun more and more: it is <b>morning</b>.',
    noon: 'South Africa faces the Sun most directly: it is <b>midday</b> and the Sun is highest in the sky.',
    afternoon: 'The Earth keeps spinning, and South Africa starts turning away from the Sun.',
    sunset: 'South Africa is turning <b>out of</b> the sunlight. The Sun seems to set in the west.'
  },
  // Sim 3
  s3tag: 'Explore 3 · The solar system', s3title: 'Solar System Explorer',
  s3how: 'Tap a planet to read about it. Then tap the buttons to put the eight planets in order from the Sun.',
  s3predict: '<strong>Predict first:</strong> Which planet is the third from the Sun? <strong>Then test it:</strong> build the order.',
  s3aria: 'The Sun and the eight planets in order. Sizes are only roughly right and distances are not to scale.',
  s3order: 'Planets in order from the Sun',
  pn: { mercury: 'Mercury', venus: 'Venus', earth: 'Earth', mars: 'Mars', jupiter: 'Jupiter', saturn: 'Saturn', uranus: 'Uranus', neptune: 'Neptune' },
  fact: {
    mercury: 'The smallest planet and the closest to the Sun. It has almost no air.',
    venus: 'The hottest planet. Thick clouds trap the heat.',
    earth: 'Our home: the only planet we know with life and liquid water on its surface.',
    mars: 'The red planet. Its soil is full of rusty iron.',
    jupiter: 'The biggest planet, made mostly of gas. More than 1 000 Earths could fit inside it.',
    saturn: 'A gas giant with wide rings made of ice and rock.',
    uranus: 'An icy giant that spins on its side.',
    neptune: 'The planet furthest from the Sun: dark, very cold and very windy.'
  },
  s3start: 'Tap the planet that is <b>closest to the Sun</b> first.',
  wrongOrder: (p, n) => `${p} is not number ${n}. Look at the picture: which planet comes next from the Sun?`,
  allDone: '<b>All eight in order!</b> Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. The Earth is the third planet.',
  placed: n => `${n} of 8 placed`
}
