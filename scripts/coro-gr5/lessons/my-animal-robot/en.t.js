{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: plan the project, program the face and the voice, and let the animal move.",
s1tag: "Explore 1 · Plan",
s1title: "From Idea to Animal",
s1how: "You want to build a dog that wags its tail. These are the steps of the design process.",
s1predict: "<strong>Think first:</strong> When do you start cutting? <strong>Then tap the steps in order.</strong>",
s2tag: "Explore 2 · Code",
s2title: "A Face and a Voice",
s2how: "The board on the screen is the head of your animal.",
s2predict: "<strong>Think first:</strong> How does an animal show that it is glad to see you? <strong>Then give it a face.</strong>",
s3tag: "Explore 3 · Move",
s3title: "Wag the Tail",
s3how: "A servo motor can turn to an exact angle, from 0 to 180 degrees. Stick the tail to it.",
s3predict: "<strong>Think first:</strong> Between which two angles must a tail wag? <strong>Then code it.</strong>",
o1: {"ask":"What comes first?","s":[["Ask: which animal, for whom, and what must it do?","First know what you want."],["Look at real dogs: how do they move and sound?","Research gives you good ideas."],["Draw the dog with labels, and make a list of materials","Now everybody can see the plan."],["Build the body from boxes, rolls and lids","Leave a window for the screen of the board."],["Write the code: face, sound and movement","Every part of the code belongs to something in your drawing."],["Test the dog, and write down what doesn’t work","Test one thing at a time."],["Improve it, and show it to the class","Tell them about the mistakes too. They make a good story."]]},
m2: [{"goal":"When you press button <b>A</b>, the animal shows a <b>happy</b> face and sings <b>three notes</b>.","tip":"Below “when button A pressed”: “show picture happy”, and then three times “play note”. Choose your own notes.","win":"It is glad to see you! A face and a sound together make a character.","h":["Begin with the picture: show happy.","Now three notes, with the “play note” block."]},{"goal":"If you <b>shake</b> the animal, it gets a fright: show <b>surprised</b>, and then <b>wait 1 second</b> and go to <b>sleep</b> (asleep).","tip":"A second program: “when shaken”, “show picture surprised”, “wait 1”, “show picture asleep”.","win":"Two inputs, two moods. Now it almost has a life of its own.","h":["You need a second program that begins with “when shaken”.","First surprised and then asleep, with a wait of 1 second between them.","Button A must still show the happy face and play the three notes."]}],
m3: [{"goal":"With button <b>B</b> the tail wags <b>4 times</b>: to <b>45</b> degrees, wait a moment, to <b>135</b> degrees, wait a moment.","tip":"“Repeat 4” with four blocks in it: servo 45, wait 0.3, servo 135, wait 0.3.","win":"To and fro, four times. A loop is the best friend of every tail.","h":["The tail must go to 45 and to 135. Use two servo blocks.","Put a “wait” after every servo block, otherwise you can’t see the movement.","The tail must wag 4 times. Use “repeat 4”."]}]
}
