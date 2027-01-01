{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: complete a times table, find out why a program greets you with your age, and shorten ten blocks to one loop.",
s1tag: "Explore 1 · Code",
s1title: "The 12 Times Table",
s1how: "The owl wants to say the whole 12 times table. But it gets stuck at 1 x 12 and says the same thing twelve times.",
s1predict: "<strong>Think first:</strong> Which value must be different in each round? <strong>Then repair the loop.</strong>",
s2tag: "Explore 2 · Debug",
s2title: "Hello, 12!",
s2how: "Test it with the name Anele and the age 12. The program says “Hello 12”.",
s2predict: "<strong>Think first:</strong> Which variable gets a value twice? <strong>Repair one block.</strong>",
s3tag: "Explore 3 · Improve",
s3title: "Ten Blocks Too Many",
s3how: "This program counts in fives for hide-and-seek. It works, but what if you want to count up to 500?",
s3predict: "<strong>Think first:</strong> What is the same in every line, and what changes? <strong>Then write it shorter.</strong>",
m1: [{"goal":"Let <b>n</b> go up by <b>1</b> at the end of every round, so that the owl says 1 x 12 = 12 up to <b>12 x 12 = 144</b>.","tip":"Put “change n by 1” as the last block in the loop, below the two “say” blocks.","win":"Three blocks in a loop, and twelve sums are done.","h":["n must change inside the loop. Is it “change”, and not “set”?","The table must begin at 1 x 12. Change n only after the two “say” blocks."]},{"goal":"Now make it the <b>7 times table</b>, from 1 x 7 = 7 up to <b>12 x 7 = 84</b>.","tip":"Two places need a 7: the text “ x 12 =” and the times block.","win":"With two small changes you can make any times table.","h":["The text must say “ x 7 =”.","The answers must be 7, 14, 21 … Look inside the times block."]}],
m2: [{"goal":"For Anele and 12 the robot must say <b>Hello Anele</b>, and then <b>Make the most of your life!</b> For somebody older than 18: <b>Wow, time flies!</b>","tip":"The first “set” must store the answer in myName, not in myAge.","win":"The first answer was overwritten. Two answers need two variables.","h":["The name must be in the greeting. Which variable does the first answer go into?","The age must still be tested: older than 18 or not?"]}],
m3: [{"goal":"Say <b>5, 10, 15 … 50</b> with only <b>one “say” block</b>, a <b>loop</b> and the variable <b>n</b>.","tip":"Set n to 5. Repeat 10: say n, change n by 5. Drag the old blocks into the bin.","win":"Up to 500? Change one number: repeat 100.","h":["Use only one “say” block, inside a loop.","The first number must be 5, and each next one 5 more.","It must stop after 50. How many rounds are there?"]}]
}
