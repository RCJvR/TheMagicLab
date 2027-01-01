{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: debug a song, make code shorter with a loop, and choose the better program.",
s1tag: "Explore 1 · Debug",
s1title: "Fatima’s Song",
s1how: "Fatima wants to sing for the class. The song goes: Head, shoulders, knees and toes, knees and toes. Head, shoulders, knees and toes, knees and toes. Eyes and ears and mouth and nose. Head, shoulders, knees and toes, knees and toes.",
s1predict: "<strong>Think first:</strong> Run the program and sing along. Where do you trip? <strong>Then repair the song.</strong>",
s2tag: "Explore 2 · Improve",
s2title: "A Shorter Walk",
s2how: "The elephant leaves a line, so that you can see where it walked.",
s2predict: "<strong>Think first:</strong> Which two blocks are written over and over? <strong>Then put them in a loop.</strong>",
s3tag: "Explore 3 · Compare",
s3title: "Which One Is Better?",
s3how: "Two programs can do the same thing. Then you choose the one that is shorter and clearer.",
s3predict: "<strong>Think first:</strong> Is the shortest program always the best? <strong>Then compare.</strong>",
m1: [{"goal":"The program has <b>two mistakes</b>. Repair them so that Fatima sings the song correctly.","tip":"Count how many times “knees and toes” is sung every time. And look at the order of the eyes and the mouth.","win":"Now everybody can sing along. Two small repairs made the whole song right.","h":["“Knees and toes” is sung three times in a row. How many times should it be?","The eyes and ears come before the mouth and nose. Swap these two blocks.","Compare every line with the song above, from the beginning."]}],
m2: [{"goal":"Let the elephant do <b>exactly the same walk</b> with only <b>one “move” block</b>.","tip":"Count the move blocks: eight. So “repeat 8” with “move 40” and “wait 0.2” in it.","win":"Sixteen blocks became three. Shorter code has fewer places for mistakes.","h":["There is still more than one “move” block. Take the others away.","The walk is not the same length. It was 8 times 40 steps."]},{"goal":"Now let the elephant walk a <b>rectangle</b>: 200 steps long and 100 steps wide. Use <b>at most two “move” blocks</b>.","tip":"A long side and a short side, each with a turn of 90 degrees. That half happens twice.","win":"You saw the pattern: long, turn, short, turn, and again.","h":["Use “repeat 2”, and put the blocks for one half of the rectangle in it.","After every side the elephant must turn right 90 degrees.","Check the lengths: one side 200, the other 100."]}],
o3: {"ask":"Work it out first, and then choose.","tip":"First correct, then short. A short program that does the wrong thing is worth nothing.","c":[["move 10, move 10, move 10, move 10. Which one does the same?",["repeat 10: move 4","repeat 4: move 10","repeat 4: move 4","repeat 10: move 10"],1,"Four times 10 steps."],["You want to draw a square of 50 steps. Which program works?",["repeat 4: move 50","repeat 2: move 50, turn 90","repeat 4: move 50, turn 90","repeat 4: move 90, turn 50"],2,"Four equal sides, and a turn at every corner."],["Program A has 14 move blocks. Program B has a loop of 14. You want steps of 5 instead of 10. In how many places do you change something?",["A: 1, B: 14","A: 14, B: 14","A: 1, B: 1","A: 14, B: 1"],3,"In the loop the block stands only once."],["Clap, clap, stamp, clap, clap, stamp, clap, clap, stamp. Which is the shortest way to write it?",["repeat 9: clap","repeat 3: clap, clap, stamp","repeat 2: clap, stamp","repeat 6: clap, repeat 3: stamp"],1,"The part that repeats is: clap, clap, stamp."]]}
}
