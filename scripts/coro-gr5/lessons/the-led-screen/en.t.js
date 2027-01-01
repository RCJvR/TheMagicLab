{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: give each button its own picture, draw and animate with 25 lights, and name the parts of the coding program.",
s1tag: "Explore 1 · Code",
s1title: "A, B and A+B",
s1how: "This microcontroller is on your screen only. Press Start, and then press its buttons with your mouse.",
s1predict: "<strong>Think first:</strong> How many different things can two buttons do? <strong>Then find out.</strong>",
s2tag: "Explore 2 · Draw",
s2title: "Draw with Light",
s2how: "In the “show LEDs” block you tick the lights that must be on. There are 5 rows of 5.",
s2predict: "<strong>Think first:</strong> How many lights do you need for the letter T? <strong>Then draw it.</strong>",
s3tag: "Explore 3 · Look around",
s3title: "Where Do I Find It?",
s3how: "The program in which you write code is called an IDE. It has a toolbox, a workspace and a simulator.",
s3predict: "<strong>Think first:</strong> Which part shows what your code does? <strong>Then answer.</strong>",
m1: [{"goal":"Button A already shows a heart. Let <b>button B</b> show a <b>happy</b> face.","tip":"Drag a new “when button A pressed” out, and change the A to B. Put “show picture” below it.","win":"Input: a button. Output: a picture. And the microcontroller does the work in between.","h":["You need a second program that begins with “when button B pressed”.","Button B must show the picture “happy”.","Button A must still show its heart."]},{"goal":"Now press <b>both buttons together</b>: for <b>A+B</b> the screen shows the <b>text Hi</b>.","tip":"A third program: “when button A+B pressed”, with “show text” below it.","win":"Two buttons, three inputs!","h":["You need a third program that begins with “when button A+B pressed”.","Use the “show text” block and type Hi."]}],
m2: [{"goal":"Draw a big <b>T</b>: the whole top row, and the middle light of every row below it.","tip":"Tick all five blocks in row 1. In rows 2 to 5 you tick only the third one.","win":"Nine lights make a T. Every letter on such a screen is a pattern of on and off.","h":["The top row must be on from left to right: five ticks.","In the other rows only the middle light is on."]},{"goal":"Make a <b>heart that beats 5 times</b>: big, small, big, small …","tip":"Put “show picture heart” and “show picture small heart” in a “repeat 5”.","win":"Two pictures after each other look like movement. That is how a cartoon works too.","h":["Show two pictures after each other: heart and small heart.","Put both in a “repeat 5” loop."]}],
o3: {"ask":"Which part do you need?","tip":"Toolbox, workspace, simulator: take it, build it, see it.","c":[["You are looking for the “show picture” block.",["the simulator","the toolbox","the workspace","the rubbish bin"],1,"All the blocks wait in the toolbox, sorted by colour."],["You want to click your blocks together into a program.",["the workspace","the toolbox","the simulator","the project name"],0,"This is where the coding happens."],["You want to see whether the heart beats, but you have no real board.",["the toolbox","the printer","the workspace","the simulator"],3,"It is a microcontroller on your screen."],["You start a new project. What do you do first?",["switch everything off","delete the toolbox","give it a clear name, such as “beating-heart”","draw a picture"],2,"Then you will find it again next week."]]}
}
