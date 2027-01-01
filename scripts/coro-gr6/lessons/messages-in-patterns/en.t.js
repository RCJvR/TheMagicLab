{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: a logic puzzle with juice bottles, a Morse lamp, and a shop sign that changes by itself.",
s1tag: "Explore 1 · Solve",
s1title: "The Thirsty Baboon",
s1how: "Bongi the baboon may drink from a bottle only if its rule is true. Look at the neighbours of each bottle.",
s1predict: "<strong>Think first:</strong> Can the first bottle in the row ever have a neighbour on its left? <strong>Then test every bottle with the rule.</strong>",
s2tag: "Explore 2 · Code",
s2title: "Light in the Dark",
s2how: "In Morse code every letter is a pattern of short and long. SOS is <b>short short short, long long long, short short short</b>.",
s2predict: "<strong>Think first:</strong> What does this lamp flash now: S, O or something else? <strong>Then repair the message.</strong>",
s3tag: "Explore 3 · Create",
s3title: "The Talking Shop Sign",
s3how: "A spaza shop wants a sign that attracts people during the day, and tells them at night that it’s shut.",
s3predict: "<strong>Think first:</strong> How can the board know that it’s night? <strong>Then make the sign.</strong>",
o1: {"ask":"Which bottles fit the rule?","tip":"Work from left to right. For every bottle ask about both neighbours. Both parts must be true.","c":[["Rule: directly to the left is a bottle with less juice, AND directly to the right is one with more juice.",["only B","only E","only D","B and D"],2,"D has 4: on its left is 2, and on its right is 6."],["New rule: both neighbours have less juice.",["A and C","B and E","only E","D and F"],1,"B (5) stands between 3 and 2. E (6) stands between 4 and 1."],["In which row may Bongi drink from all the bottles except the first and the last one? The rule: less on the left, more on the right.",["5, 4, 3, 2, 1","1, 5, 2, 4, 3","3, 3, 3, 3, 3","1, 2, 3, 4, 5"],3,"From small to big: that’s sorting!"]]},
m2: [{"goal":"The three flashes in the <b>middle</b> must be <b>long</b>: <b>0.6</b> seconds on. Short is 0.2 seconds on. Off is always 0.2.","tip":"In the second loop, change the first “wait” from 0.2 to 0.6.","win":"SOS! Sailors all over the world understand this pattern.","h":["The middle three flashes must be on for 0.6 seconds.","The first three and the last three flashes stay short, and the lamp is off for 0.2 seconds in between."]},{"goal":"<b>Button A</b> must flash <b>HI</b>: H is <b>4 short</b>, then an extra <b>wait of 0.6</b>, and I is <b>2 short</b>.","tip":"Under button A: repeat 4 (on, wait 0.2, off, wait 0.2), wait 0.6, repeat 2 with the same four blocks.","win":"A greeting without a sound.","h":["H has four short flashes, and I has two. That makes six.","Every flash is on for 0.2 seconds.","Between the two letters there has to be a longer pause, or else it’s one letter."]}],
m3: [{"goal":"<b>Forever</b>: show the word <b>OPEN</b> and then the picture <b>happy</b>, and <b>wait 1 second</b>.","tip":"In a forever loop: show text OPEN, show picture happy, wait 1.","win":"A word and a picture: now people who can’t read understand it too.","h":["The word must come first, and then the happy face.","The sign must go on for ever."]},{"goal":"<b>If</b> the <b>light level</b> is <b>less than 60</b>, the sign must show <b>SHUT</b> and <b>asleep</b>. <b>Otherwise</b> it stays OPEN and happy.","tip":"In the loop: if light level < 60 then text SHUT and picture asleep, else text OPEN and picture happy.","win":"One sign, two messages, and nobody has to touch it.","h":["In the dark it must show SHUT and asleep.","In the light it must show OPEN and happy."]}]
}
