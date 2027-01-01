{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: a monster that answers your clap, a music box with two doors, and the plan for your own project.",
s1tag: "Explore 1 · Code",
s1title: "Clap, and It Smiles",
s1how: "The monster sleeps with its mouth shut. Your clap wakes it.",
s1predict: "<strong>Think first:</strong> Which parts are the input, the processing and the output? <strong>Then bring it to life.</strong>",
s2tag: "Explore 2 · Debug",
s2title: "The Musical Memory Box",
s2how: "Behind each door lives a tune. <b>A</b> opens with the servo at 90 and plays <b>C E G</b>. <b>B</b> must sound different, but it has the same tune, and its door stays open!",
s2predict: "<strong>Think first:</strong> Two mistakes are hiding in the code of button B. <strong>Compare it with A, and repair it.</strong>",
s3tag: "Explore 3 · Plan",
s3title: "Your Own Automatic System",
s3how: "You have three weeks to build a robot for the class exhibition. How do engineers work?",
s3predict: "<strong>Think first:</strong> What goes wrong if you start with the paint and the glue? <strong>Then tap the steps in order.</strong>",
m1: [{"goal":"<b>Forever</b>: <b>if</b> the <b>sound level > 150</b>: picture <b>happy</b>, servo to <b>90</b>, <b>wait 1</b>, servo to <b>0</b>, picture <b>asleep</b>.","tip":"Five blocks in the “if”, in exactly this order.","win":"Hello, monster!","h":["After a clap the face must be happy, and the mouth open at 90.","After 1 second the mouth must shut (0), and the monster goes back to sleep.","If it is quiet, the monster mustn’t do anything."]},{"goal":"A monster can be scared too. <b>If</b> the <b>light level < 50</b> (somebody covers it), show <b>surprised</b> and play the note <b>C</b>. Put it into the same loop.","tip":"A second “if” below the first one, still in the “forever” loop.","win":"Two senses, two feelings.","h":["In the dark it must show surprised and play the note C.","In the light it may not be scared.","The clap must still work."]}],
m2: [{"goal":"<b>Button B</b> must play <b>G E C</b>, and at the end <b>shut</b> the door (servo to <b>0</b>).","tip":"Change the first note to G and the last one to C. Put “turn servo to 0” right at the bottom.","win":"Who can remember which door sings which tune?","h":["B must play the tune backwards: G, E, C.","After the tune the door must shut: servo to 0.","Button A must stay as it was."]}],
o3: {"ask":"What comes next?","s":[["Choose a problem, and ask who the robot is for","A robot needs a purpose."],["Make a table: input, processing and output","Then you know which parts you need."],["Draw the robot and the wires, with the number of every pin","Now somebody else could build it too."],["Write the code and test it on the virtual board","Mistakes cost nothing here."],["Connect the real parts, and test each one by itself","Is it the sensor, the wire or the code?"],["Build the body around it, and test the whole robot","Everything together, in the real box."],["Let a friend try it, and improve what didn’t work","Other people find other mistakes."],["Show it, and explain how it works","Engineers share what they have learned."]]}
}
