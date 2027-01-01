{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities with one variable and one sensor: a smooth servo, a morning lamp, and a sun pointer.",
s1tag: "Explore 1 · Code",
s1title: "Slowly, Slowly",
s1how: "A servo that jumps from 0 to 180 throws everything over. With small steps it moves gently.",
s1predict: "<strong>Think first:</strong> How many steps of 10 are there from 0 to 180? <strong>Then complete the loop.</strong>",
s2tag: "Explore 2 · Code",
s2title: "Until the Sun Comes Up",
s2how: "The warning light on a fishing boat blinks at night. As soon as it is light enough, it must stop.",
s2predict: "<strong>Think first:</strong> What is the condition for stopping? <strong>Then replace “forever”.</strong>",
s3tag: "Explore 3 · Code",
s3title: "The Sun Pointer",
s3how: "A pointer on a servo shows whether the solar panel gets enough sun. The variable <b>position</b> remembers where it must go.",
s3predict: "<strong>Think first:</strong> Why is one “turn servo” block enough? <strong>Then complete the if-else.</strong>",
m1: [{"goal":"<b>Button A</b>: the servo goes from <b>0 to 180</b> in steps of <b>10</b>. The loop is there already. <b>Change angle by 10</b> is still missing.","tip":"Put “change angle by 10” as the last block in the loop, below the “wait”.","win":"As smooth as a curtain in a theatre.","h":["The servo isn’t moving. What has to change in every round?","The steps must be 10 degrees: 0, 10, 20 … up to 180."]},{"goal":"<b>Button B</b> goes <b>back to 0</b> in the same way: <b>repeat until angle < 0</b>, turn the servo, wait 0.1, and <b>change angle by -10</b>.","tip":"Begin with “set angle to 180”. Then the same loop as at A, with “angle < 0” and “-10”.","win":"Open and shut, step by step.","h":["Button B must move the servo back from 180 to 0.","Also going back in steps of 10.","Button A must still work."]}],
m2: [{"goal":"The LED at <b>pin 0</b> blinks (0.5 on, 0.5 off) <b>until</b> the <b>light level</b> is <b>greater than 100</b>. Then it stays off.","tip":"Replace “forever” with “repeat until (light level > 100)”. Move the four blocks into it.","win":"Good morning! The program saves the battery by itself.","h":["In the dark the LED must blink: 0.5 on and 0.5 off.","As soon as the light is above 100, the blinking must stop. “Forever” never stops."]}],
m3: [{"goal":"<b>Forever</b>: <b>if</b> the <b>light level > 150</b>, set <b>position</b> to <b>0</b>, <b>otherwise</b> to <b>180</b>. Then turn the servo to <b>position</b>.","tip":"Put an if-else above “turn servo to position”. In each part there is only a “set position” block.","win":"First decide, then store, then move. Clean code!","h":["In bright light the pointer must go to 0.","In the dark the pointer must go to 180.","Use the variable position, and only one “turn servo” block."]}]
}
