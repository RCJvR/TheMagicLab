{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: give two sprites the same program, work with graphic effects, and change the whole scene with one choice.",
s1tag: "Explore 1 · Code",
s1title: "Two Fish",
s1how: "The tuna swims, bounces, and says Green! when it touches a green block. The shark is still asleep.",
s1predict: "<strong>Think first:</strong> Can two sprites have exactly the same code and still do different things? <strong>Then try it.</strong>",
s2tag: "Explore 2 · Effects",
s2title: "Lights Out, Lights On",
s2how: "Brightness 0 is normal. At −100 a sprite is completely black.",
s2predict: "<strong>Think first:</strong> What is the difference between “change by” and “set to”? <strong>Then let the sun set.</strong>",
s3tag: "Explore 3 · Choose",
s3title: "Day or Night?",
s3how: "The owl asks whether you want day or night. Your answer changes the whole scene.",
s3predict: "<strong>Think first:</strong> Why does the owl always end up in the night? <strong>Then find the mistake.</strong>",
m1: [{"goal":"Give the <b>shark</b> the same program: <b>forever</b> move 6, say <b>Green!</b> if it touches green, and bounce.","tip":"Choose the shark. Build the same blocks as the tuna has. Tap the tuna if you want to see them again.","win":"The code is the same, but each begins in another place and looks another way. So they do different things.","h":["The shark doesn’t swim yet. Use “forever” with “move 6” and “if on edge, bounce”.","The shark must say Green! when it touches the colour green. Use “touching colour”."]}],
m2: [{"goal":"Let the house become dark <b>step by step</b>: <b>10 times</b> change brightness by <b>−10</b>, with a short wait each time.","tip":"“Repeat 10” with “change brightness effect by −10” and “wait 0.1” in it.","win":"10 times −10 is −100. Small steps look like a real sunset.","h":["Use “change brightness effect” in a loop.","Count again: after the loop the brightness must be −100."]},{"goal":"If you run it again now, the house stays black. Put a block at the <b>very top</b> that makes everything normal again.","tip":"“Clear graphic effects” directly below the flag.","win":"A good program always begins in the same way, no matter what happened before.","h":["Use “clear graphic effects” (or “set brightness effect to 0”).","That block must come before the loop, otherwise the house becomes light again at the end."]}],
m3: [{"goal":"If the answer is <b>day</b>, the backdrop becomes <b>Veld</b>. Otherwise it becomes <b>Night</b>. Find the <b>mistake</b> in the condition.","tip":"The condition compares the answer with the wrong word. Look carefully at the text in the “=” block.","win":"One letter too many, and the condition was never true. Computers read very precisely.","h":["Type day when the owl asks. Does the backdrop become Veld?","Other answers must still give Night."]},{"goal":"Let the owl become a <b>ghost</b> at night: set the <b>ghost effect to 50</b>. By day the effects are <b>cleared</b>.","tip":"Put “set ghost effect to 50” below “else”, and “clear graphic effects” below “then”.","win":"Each road may have more than one block.","h":["At night the ghost effect must be 50. That belongs below “else”.","By day the owl must be normal: clear the effects below “then”."]}]
}
