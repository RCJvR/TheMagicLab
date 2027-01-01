{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: write a conversation, repair a horse, and use “touching mouse-pointer” to make a choice.",
s1tag: "Explore 1 · Code",
s1title: "Cow and Dog",
s1how: "Each sprite has its own program. Tap a sprite below the stage to see its blocks. Both programs start at the same moment.",
s1predict: "<strong>Think first:</strong> Both say something for 2 seconds after the flag. What will you see? <strong>Then give them turns.</strong>",
s2tag: "Explore 2 · Debug",
s2title: "The Upside-Down Horse",
s2how: "A horse trots to and fro. But at the edge something strange happens.",
s2predict: "<strong>Think first:</strong> Press Start and watch the horse after it bounces. What is wrong? <strong>Then repair it.</strong>",
s3tag: "Explore 3 · Code",
s3title: "Are You There?",
s3how: "When any key is pressed, the meerkat checks whether the mouse-pointer is on it. Hold your mouse over the meerkat, and press a key.",
s3predict: "<strong>Think first:</strong> The meerkat always says Hello. Even if you aren’t there! <strong>Then give it a choice.</strong>",
m1: [{"goal":"The dog and the cow talk at the same time! Let the <b>cow wait</b> until the dog has finished.","tip":"Choose the cow. Put “wait 2 seconds” below her flag.","win":"The dog talks, the cow waits, and then she answers. Now it is a conversation.","h":["The cow must wait first. Choose the cow and use the “wait” block.","The cow talks too soon. How many seconds does the dog talk?"]},{"goal":"Let the dog say <b>one more thing after the cow</b> has answered.","tip":"The dog also has to wait now: as long as the cow talks. Then he says something new.","win":"Three turns, and nobody interrupts.","h":["The dog needs a second “say” block.","The dog interrupts the cow. Put a “wait” block between his two sentences."]}],
m2: [{"goal":"Let the horse trot <b>forever</b> from side to side <b>without standing on its head</b>.","tip":"Put “set rotation style left-right” below the flag, before the loop.","win":"Left-right means: the sprite only turns to face the other way. Never upside down.","h":["Use the blue “set rotation style” block.","Choose “left-right” in the menu of the block.","The horse must still move and bounce forever."]}],
m3: [{"goal":"When a key is pressed: <b>if the mouse-pointer touches the meerkat</b>, it says <b>Hello!</b> Otherwise it says <b>Bye!</b>","tip":"Use “if … then … else”, and choose “mouse-pointer” in the “touching” block.","win":"One question, two answers. Two friends could now play hide-and-seek with the meerkat.","h":["Use the “if … then … else” block below “when any key pressed”.","The condition must be “touching mouse-pointer?”.","Hello belongs below “then”, and Bye below “else”."]}]
}
