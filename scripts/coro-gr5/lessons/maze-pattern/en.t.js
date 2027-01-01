{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: plan with F, R and L, walk the stairs with a loop, and solve a block puzzle.",
s1tag: "Explore 1 · Plan",
s1title: "F, R and L",
s1how: "The robot knows three commands. F = one square forward. R = turn right on the same square. L = turn left on the same square. The robot starts at the blue dot and looks to the right.",
s1predict: "<strong>Think first:</strong> Does the robot move when it turns? <strong>Then follow it with your finger.</strong>",
s2tag: "Explore 2 · Code",
s2title: "Down the Stairs",
s2how: "Every square is 60 steps. The robot already walks the first step of the staircase, and then it stops.",
s2predict: "<strong>Think first:</strong> How many times must it do the same? <strong>Then use a loop.</strong>",
s3tag: "Explore 3 · Puzzle",
s3title: "The Broken Program",
s3how: "Somebody dropped the program, and now the pieces lie about. Every square of this maze is 30 steps.",
s3predict: "<strong>Think first:</strong> Follow the path with your finger and say F, R or L. Where does the pattern begin again? <strong>Then put the pieces in order.</strong>",
o1: {"ask":"Walk the path with your finger. Which answer is right?","tip":"Pretend that you are the robot. Turn your body at every R and L.","c":[["Which commands bring the robot to the star?",["F F R F","F R F F","R F F F","F L F F"],1,"One forward, turn right (now it looks down), and two forward."],["Which part repeats on this staircase?",["F F","R L R L","F R F L","F R F R"],2,"Forward, turn down, forward, turn back. After that the robot looks to the right again."],["How many times does “F R F L” run until the star?",["2","3","4","8"],2,"Count the steps of the staircase."],["After one round of a pattern the robot must look in the same direction as before. How many turns to the right go with 2 turns to the left?",["1","2","3","4"],1,"Every turn to the left cancels one to the right."]]},
m2: [{"goal":"Bring the robot to the <b>green square</b>. Use a loop, and only <b>two “move” blocks</b>.","tip":"Put the whole pattern (move, turn right, move, turn left) into “repeat 5”.","win":"F R F L, five times. A long way, and a short program.","h":["The robot hasn’t arrived yet. Count the steps of the staircase.","Use a “repeat” block with only two “move” blocks in it.","The robot left the yellow path. Check the turns: first right, then left."]}],
m3: [{"goal":"Put the loose pieces into the loop, in the right order, so that the robot reaches the <b>green square</b>.","tip":"The pattern is: F, R, F F, L, F F, L, F F, R, F. “Move 30” is F and “move 60” is F F.","win":"Three times the same pattern. That is a Parsons puzzle: all the blocks are there, and you find the order.","h":["The loop is still empty, or pieces are missing. Use all of them.","The robot leaves the path in the first round. Walk the first pattern with your finger and compare.","The first round works, but the robot then looks in the wrong direction. Two turns to the left and two to the right belong in the loop."]}]
}
