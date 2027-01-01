{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: code a bouncing ball, draw with angles, and find a route without visiting a place twice.",
s1tag: "Explore 1 · Code",
s1title: "The Bouncing Ball",
s1how: "Turn this algorithm into blocks: go to the middle. Turn in a random direction. Forever: move 10 steps, and bounce if you are on the edge.",
s1predict: "<strong>Think first:</strong> Which two blocks belong inside the loop? <strong>Then build it.</strong>",
s2tag: "Explore 2 · Draw",
s2title: "Three Corners, Many Circles",
s2how: "The pen is already down. At every corner you turn on the outside of the shape.",
s2predict: "<strong>Think first:</strong> For a square you turn 90 degrees, four times. What about a triangle? <strong>Then test it.</strong>",
s3tag: "Explore 3 · Route",
s3title: "The Tour Guide",
s3how: "Your tourists want to see all eight places, but none of them twice. In the evening they must be back at the hotel.",
s3predict: "<strong>Think first:</strong> Which place has only two roads? <strong>Then tap the places one by one.</strong>",
m1: [{"goal":"Build the algorithm: <b>middle (0, 0)</b>, turn right a <b>random</b> number of degrees from 1 to 360, and then <b>forever</b> move 10 and bounce.","tip":"In an algorithm the steps inside the loop are written further to the right. Here these are “move 10” and “if on edge, bounce”.","win":"Every time you press Start, the ball takes another way.","h":["The ball must keep moving. Use “forever” with “move” and “if on edge, bounce”.","The ball must begin in the middle: go to x: 0 y: 0.","The direction must be different every time. Put “pick random 1 to 360” in the “turn” block."]}],
m2: [{"goal":"Draw a <b>triangle with three equal sides of 150 steps</b>. This program turns too little.","tip":"The pen turns once right round, and that is 360 degrees. Shared among three corners: 360 ÷ 3.","win":"120 degrees. The angle inside is 60, but the pen turns on the outside.","h":["The triangle isn’t closed. How many degrees do you have to turn at each corner?","Three sides of 150 steps: repeat 3."]},{"goal":"Draw a <b>flower of circles, forever</b>: after each circle the pen turns <b>30 degrees</b> further.","tip":"“Repeat 36: move 10, turn 10” makes one circle. Put it in a “forever”, followed by “turn 30”.","win":"A loop inside a loop! The small one draws a circle, and the big one a flower.","h":["Put the whole circle in a “forever” block.","All the circles are on top of one another. Turn 30 degrees after every circle, outside the small loop."]}]
}
