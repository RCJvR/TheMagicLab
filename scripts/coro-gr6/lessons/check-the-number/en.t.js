{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: put joins inside joins, compare two programs, and check a whole list of numbers with a loop.",
s1tag: "Explore 1 · Code",
s1title: "How Long Is Your Name?",
s1how: "The owl asks for a word and wants to answer in one sentence, such as: Thandi has 6 letters",
s1predict: "<strong>Think first:</strong> How many join blocks do you need for four pieces? <strong>Then build the sentence.</strong>",
s2tag: "Explore 2 · Improve",
s2title: "Is the Number Possible?",
s2how: "A South African cellphone number has 10 digits. This program warns you with two questions: too long? too short?",
s2predict: "<strong>Think first:</strong> If a number isn’t equal to 10, do you have to know whether it’s more or less? <strong>Then make it shorter.</strong>",
s3tag: "Explore 3 · Extend",
s3title: "The Whole List",
s3how: "The secretary doesn’t have one number, but a list.",
s3predict: "<strong>Think first:</strong> Which blocks must happen again for every number? <strong>Then put them in a loop.</strong>",
m1: [{"goal":"For <b>Thandi</b> the owl must say exactly <b>Thandi has 6 letters</b>. It must also work for other words.","tip":"Four pieces: answer, “ has ”, length of answer, “ letters”. So three joins: join (answer) (join “ has ” (join (length of answer) “ letters”)).","win":"Three joins, four pieces. You always need one join less than the number of pieces.","h":["The owl doesn’t say the word yet. Begin with “join”, with “answer” in its first space.","The number of letters is missing. Use “length of” with “answer” in it.","Nearly! Look at the spaces: there is one before and after “has”, and one before “letters”."]}],
m2: [{"goal":"Use <b>only one “if”</b> with the <b>“not”</b> block: if the length is <b>not equal to 10</b>, say <b>Check the number!</b>","tip":"If (not (length of answer = 10)) then say “Check the number!”.","win":"One question instead of two, and the warning stands in one place only.","h":["There are still two “if” blocks. Keep only one.","Use the green “not” block with an “=” in it.","Test numbers with 9, 10 and 11 digits. Only the one with 10 gets no warning."]},{"goal":"Let the program also say <b>Possibly correct</b> if the number has 10 digits.","tip":"Change the “if” into “if … then … else”. Then you can even do without “not”.","win":"“Possibly”, because ten digits don’t prove that somebody answers the phone!","h":["Use “if … then … else”.","10 digits: Possibly correct. Everything else: Check the number!"]}],
m3: [{"goal":"Let the program ask for and check <b>3 numbers</b>, one after the other. At the very end it says <b>Done!</b> once.","tip":"“Repeat 3” around the question and the whole “if … then … else”. Done! comes below the loop.","win":"Change the 3 to a 10, and the program checks ten numbers. Not one extra block!","h":["The program asks only once. Put the question inside the loop too.","Every number must get its own answer: put the “if … then … else” inside the loop.","Done! comes only once, after the loop."]}]
}
