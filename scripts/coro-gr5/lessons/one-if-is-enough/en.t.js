{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: debug a quiz, make a program shorter with “else”, and build a pattern with a forever loop.",
s1tag: "Explore 1 · Debug",
s1title: "The Quiz That Is Always Wrong",
s1how: "The owl asks which number comes next: 4, 8, 12, … Press Start and type the right answer. Then try again with 100.",
s1predict: "<strong>Think first:</strong> What does the owl say if you answer 100? <strong>Then find the mistake.</strong>",
s2tag: "Explore 2 · Improve",
s2title: "From Two to One",
s2how: "The meerkat asks your age. Then it asks itself two questions: younger than 13? And older than 12?",
s2predict: "<strong>Think first:</strong> If you aren’t younger than 13, what do you know already? <strong>Then make it shorter.</strong>",
s3tag: "Explore 3 · Create",
s3title: "A Firework That Never Stops",
s3how: "The pen starts in the middle, glides somewhere, and leaves a line behind.",
s3predict: "<strong>Think first:</strong> What will the picture look like if the pen always goes back to the middle first? <strong>Then build it.</strong>",
m1: [{"goal":"Only <b>16</b> is right. Repair the condition so that the owl says <b>Well done!</b> for 16, and for no other number.","tip":"“Answer > 16” means: greater than 16. You need the block with the = sign.","win":"One sign was wrong, and the whole quiz was wrong.","h":["The owl doesn’t praise 16 yet. Look at the sign in the condition.","Another number also gets Well done! Use “=” and the number 16."]}],
m2: [{"goal":"Let the program do <b>exactly the same</b> with <b>one “if … then … else”</b>, and only <b>one comparison</b>.","tip":"Take the first condition (answer < 13). Child! goes below “then”, and Teenager! below “else”.","win":"One question is enough, because the other answer is everything that is left.","h":["There are still two questions. Keep only one comparison.","Use the “if … then … else” block.","Test it with 9, 12, 13 and 40. Does the meerkat still say the right thing?"]}],
m3: [{"goal":"Draw spikes <b>forever</b>: go back to the <b>middle (0, 0)</b>, and then glide to a <b>random position</b>.","tip":"Put both blocks in a “forever”: first “go to x: 0 y: 0”, and then “glide”.","win":"Every spike begins in the middle. Press Stop when it is beautiful enough.","h":["Use a “forever” block, so that it doesn’t stop after one line.","Inside the loop the pen must go back to x: 0 and y: 0 every time."]},{"goal":"Give every spike <b>another colour</b>.","tip":"Add “change pen colour by 10” inside the loop.","win":"A forever loop with a little change in it gives you something new every time.","h":["Use “change pen colour”.","The colour block must be inside the “forever”, else the colour changes only once."]}]
}
