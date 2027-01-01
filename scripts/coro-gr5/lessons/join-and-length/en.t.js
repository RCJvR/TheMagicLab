{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: join words together, guess what a stack of join blocks will say, and let the computer measure a word.",
s1tag: "Explore 1 · Code",
s1title: "Hello, You!",
s1how: "The owl asks for your name. Use the green “join” block to put your answer into its greeting.",
s1predict: "<strong>Think first:</strong> What does “join” do with a space at the end of a word? <strong>Then build it.</strong>",
s2tag: "Explore 2 · Read",
s2title: "What Will It Say?",
s2how: "Work from the inside to the outside: first the inner “join”, then the outer one.",
s2predict: "<strong>Think first:</strong> Does the computer put in spaces by itself? <strong>Then choose.</strong>",
s3tag: "Explore 3 · Code",
s3title: "How Long Is It?",
s3how: "The “length of” block counts all the characters in a text. The owl can use that number to decide.",
s3predict: "<strong>Think first:</strong> Which word in your class list is the longest? <strong>Then let the owl count.</strong>",
m1: [{"goal":"Let the owl say <b>Hello</b> and then <b>the name that was typed</b>, in one sentence.","tip":"Drop “join” into the “say” block. Put “Hello ” in the first place, and the blue “answer” block in the second.","win":"Now the owl can greet everybody in the world with one program.","h":["The owl only says a fixed word. Drop the “join” block into the “say” block.","The name is missing. Put the blue “answer” block in the second place of “join”.","Begin the sentence with the word Hello, with a space after it."]},{"goal":"Make the sentence longer: <b>Hello Zola, how are you?</b> It must work for every name.","tip":"One “join” has only two places. Drop a second “join” into one of them.","win":"Three pieces need two joins. That is called a stack of joins.","h":["You need two “join” blocks for three pieces of text.","The sentence must end with: , how are you?","Check the spaces. Is there one after Hello, and one after the comma?"]}],
o2: {"ask":"What does the program say?","tip":"The computer joins exactly what you give it. If you want a space, you have to type it.","c":[["join “sun” “flower”",["sun flower","sunflower","flowersun","sun+flower"],1,"There is no space in the two pieces, so there is none in the answer."],["join “I am ” “10”",["I am10","11","I am 10","I am + 10"],2,"The space after “am” is part of the first piece."],["join “5” “3”",["8","5 3","15","53"],3,"Join does not add. It puts the two next to each other."],["length of “frog”",["4","1","frog","5"],0,"f, r, o, g: four characters."],["length of “my dog”",["5","2","6","3"],2,"The space counts too."]]},
m3: [{"goal":"Let the owl say <b>how many letters</b> there are in the word that was typed.","tip":"Put “length of” into the “say” block, and “answer” into “length of”.","win":"The owl counts faster than you can read.","h":["Use the green “length of” block.","The owl must count the letters of the <b>answer</b>, not of a fixed word."]},{"goal":"If the word has <b>more than 6 letters</b>, the owl says <b>Long!</b> Otherwise it says <b>Short!</b>","tip":"Use one “if … then … else” block. The condition is: length of answer > 6.","win":"One condition, two roads. The program chooses the right one every time.","h":["Use the “if … then … else” block.","The condition must compare the length of the answer with 6. Is it > and not <?","A word of exactly 6 letters is not more than 6, so it is short."]}]
}
