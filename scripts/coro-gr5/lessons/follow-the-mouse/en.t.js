{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: chase the mouse, draw a trail, and predict which way the beetle looks.",
s1tag: "Explore 1 · Code",
s1title: "The Hungry Beetle",
s1how: "Press Start, and then move your mouse (or your finger) over the stage.",
s1predict: "<strong>Think first:</strong> The beetle looks at the mouse once. Is that enough? <strong>Then make it follow.</strong>",
s2tag: "Explore 2 · Draw",
s2title: "The Beetle Gets a Pen",
s2how: "The pink blocks work like a pen under the beetle’s tummy.",
s2predict: "<strong>Think first:</strong> What does the pen do if you forget to lift it? <strong>Then draw a triangle with your mouse.</strong>",
s3tag: "Explore 3 · Predict",
s3title: "Which Way Does It Look?",
s3how: "The stage has directions: 0 is up, 90 is right, 180 is down and −90 is left.",
s3predict: "<strong>Think first:</strong> If the mouse is straight above the beetle, which number is its direction? <strong>Then choose.</strong>",
m1: [{"goal":"Let the beetle <b>point towards the mouse-pointer</b> and run after it, <b>forever</b>.","tip":"Put “point towards mouse-pointer” and “move 4 steps” together in one “forever” loop.","win":"The beetle looks again before every small step, so it never loses you.","h":["The beetle stops too soon. Put the two blocks in a “forever” loop.","The beetle has to look at the mouse in every round. Use “point towards mouse-pointer” inside the loop.","It looks, but does it move? Put “move” in the same loop, with a small number."]}],
m2: [{"goal":"Let the beetle <b>leave a line</b> while it runs. Every time you press Start, it must begin on a <b>clean stage</b>.","tip":"Below the flag, before the loop: “erase all” and then “pen down”.","win":"Move your mouse in three straight lines. Did you get a triangle?","h":["There is no line yet. Use the “pen down” block.","Old lines stay on the stage. Begin with “erase all”.","The beetle must still follow the mouse. Keep the loop at the bottom."]},{"goal":"Draw only when you <b>hold the mouse button down</b> (or press your finger on the stage). Otherwise the pen must be up.","tip":"In the loop: if “mouse down?” then “pen down”, else “pen up”. Take the other “pen down” away.","win":"Now you can lift the pen and draw separate lines, just like on paper.","h":["Put an “if … then … else” in the forever loop, with “mouse down?” as the condition.","The pen still writes when the mouse is not pressed. Use “pen up” below “else”."]}],
o3: {"ask":"Look at where the mouse is, seen from the beetle.","tip":"“Point towards” works out the number for you. That is why it is so useful.","c":[["The mouse is exactly to the right of the beetle. Which direction does “point towards” give?",["0","90","180","−90"],1,"Right is 90."],["The mouse is straight below the beetle. Which direction?",["90","0","−90","180"],3,"Down is 180."],["The mouse is up and to the right, exactly between the two. Which direction?",["45","135","180","−45"],0,"Halfway between 0 and 90 is 45."],["The program points towards the mouse once, and then moves forever. You move the mouse away. What happens?",["The beetle turns with the mouse","The beetle stops","The beetle goes straight on","The program ends"],2,"It looked only once, so it keeps its old direction."],["In the loop you change “move 4 steps” into “move 12 steps”. What do you see?",["The line gets thicker","The beetle is faster","The beetle is smaller","The beetle turns less often"],1,"Bigger steps in every round means more speed."]]}
}
