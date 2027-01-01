{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities on the virtual microcontroller. If your school has a real one, the same blocks work there.",
s1tag: "Explore 1 · Blink",
s1title: "The First Light",
s1how: "A red LED is joined to pin 0. One wire goes to the pin, the other to GND, and a resistor protects the LED.",
s1predict: "<strong>Think first:</strong> The LED is switched on and off, and yet you don’t see it blink. Why? <strong>Then repair it.</strong>",
s2tag: "Explore 2 · Sense",
s2title: "Light in the Dark",
s2how: "The light sensor gives a number from 0 (dark) to 255 (very bright). Use the slider below the board to make the room darker.",
s2predict: "<strong>Think first:</strong> This LED is on when the sun shines. What’s wrong? <strong>Then test with the slider.</strong>",
s3tag: "Explore 3 · Play",
s3title: "The Light Show",
s3how: "The board can do two things at the same time if you give it two stacks, each with its own “when the board switches on”.",
s3predict: "<strong>Think first:</strong> What do you have to do so that the light doesn’t wait for the music? <strong>Then build the second stack.</strong>",
m1: [{"goal":"Let the LED blink <b>forever</b>: <b>1 second on, 1 second off</b>.","tip":"The board is very fast. After “on” it has to wait 1 second, and after “off” too.","win":"Two waits for one blink. Most beginners forget the second one.","h":["The LED must stay on for 1 second. Put “wait 1” after switching on.","It must also stay off for 1 second, before the loop begins again."]}],
m2: [{"goal":"The LED must be <b>on when it is dark</b> (light level below 60) and <b>off when it is light</b>.","tip":"Look at the condition: light level < 60. Which block belongs below “then”, and which below “else”?","win":"That is how street lights know when it is evening.","h":["In the dark (below 60) the LED must be on.","In the light the LED must go off again."]},{"goal":"Also show a <b>moon</b> on the screen when it is dark, and a <b>sun</b> when it is light.","tip":"Put “show picture moon” together with “on”, and “show picture sun” together with “off”.","win":"One input, two outputs: the LED and the screen.","h":["The moon belongs to the dark.","The sun belongs to the light."]}],
m3: [{"goal":"The melody is ready. Add a <b>second stack</b> in which the LED blinks forever: <b>half a second on, half a second off</b>.","tip":"Begin a new stack with “when the board switches on”. Half a second is 0.5.","win":"Music and light together. Each stack runs by itself.","h":["The LED doesn’t blink yet. Use on, wait 0.5, off, wait 0.5 in a forever loop.","Leave the melody as it is. The blinking must be in its own stack."]},{"goal":"Surprise! Let the melody choose by <b>chance</b>: <b>if</b> a random number from 1 to 2 is equal to 1, play <b>C</b>, <b>otherwise</b> play <b>G</b>. Again and again.","tip":"In the forever loop of the melody: if (pick random 1 to 2 = 1) then play C, else play G.","win":"The board is now composing its own song.","h":["Use “if … then … else” with “pick random 1 to 2”.","Only the notes C and G may be heard, in a different order every time.","The LED must keep blinking at the same time."]}]
}
