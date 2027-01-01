{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities with one variable. It remembers the number that chance has chosen.",
s1tag: "Explore 1 · Code",
s1title: "The Electronic Die",
s1how: "A lost die is no problem if you have a microcontroller.",
s1predict: "<strong>Think first:</strong> Which numbers may appear, and which may not? <strong>Then code the die.</strong>",
s2tag: "Explore 2 · Debug",
s2title: "Rock, Paper, Scissors",
s2how: "Shake the board: 1 is rock, 2 is paper, 3 is scissors. But sometimes nothing appears, and sometimes two pictures!",
s2predict: "<strong>Think first:</strong> How many times does this program throw the die? <strong>Count, and then repair it.</strong>",
s3tag: "Explore 3 · Mimic",
s3title: "The Musical Die",
s3how: "A die for people who can’t see the screen: you hear the throw. The numbers 1 to 4 already have a note.",
s3predict: "<strong>Think first:</strong> Which notes come after C, D, E and F? <strong>Then complete the die.</strong>",
m1: [{"goal":"When <b>A</b> is pressed: set <b>dice</b> to a <b>random number from 1 to 6</b>, and <b>show</b> it.","tip":"“Set dice to pick random 1 to 6”, and below it “show number dice”.","win":"A die that never rolls under the couch.","h":["Store the random number in the variable dice, and show dice.","A die has the numbers 1 to 6. No 0, no 7, and no number may be missing."]},{"goal":"Cheers for a six! <b>If dice = 6</b>, show the picture <b>happy</b> as well, after the number.","tip":"Below “show number dice”: if dice = 6, then show picture happy.","win":"The variable remembers the throw, so you can look at it twice.","h":["After a 6 the happy face must appear.","With other numbers there must be no face."]}],
m2: [{"goal":"Throw <b>only once</b>: set <b>hand</b> to random 1 to 3 at the beginning, and compare <b>hand</b> in all three ifs.","tip":"Put “set hand to pick random 1 to 3” directly below “when shaken”. Then replace every “pick random” in the ifs with “hand”.","win":"One throw, three questions about it. That is what the variable is for.","h":["Every “pick random” gives a new number. You may use it only once.","Each shake must give exactly one picture. Do all three ifs compare hand?","Rock, paper and scissors must all be possible."]}],
m3: [{"goal":"Add two ifs: at <b>5</b> the note <b>G</b> sounds, and at <b>6</b> the note <b>A</b>.","tip":"If dice = 5 then play note G for 1 beat. If dice = 6 then play note A for 1 beat.","win":"Close your eyes and throw. Can you hear the number?","h":["There is no note yet for 5. It should be G.","There is no note yet for 6. It should be A.","Each throw must give one number and one note that belongs to it."]}]
}
