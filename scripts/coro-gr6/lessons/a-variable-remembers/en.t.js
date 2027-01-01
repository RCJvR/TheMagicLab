{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: code a scoreboard, judge the names of variables, and repair a program that forgets.",
s1tag: "Explore 1 · Code",
s1title: "Bafana Against Brazil",
s1how: "At the top left of the field you see two variables. Each holds only one value at a time.",
s1predict: "<strong>Think first:</strong> What must the scoreboard show before the match? <strong>Then code it.</strong>",
s2tag: "Explore 2 · Sort",
s2title: "What’s in a Name?",
s2how: "Programmers have rules for names, so that everybody can read the code.",
s2predict: "<strong>Think first:</strong> Would you know what x7 means a month from now? <strong>Then sort.</strong>",
s3tag: "Explore 3 · Debug",
s3title: "The Forgetful Owl",
s3how: "The owl asks two questions. “Answer” keeps only the last thing that was typed.",
s3predict: "<strong>Think first:</strong> What is in “answer” after the second question? <strong>Then help the owl remember.</strong>",
m1: [{"goal":"When the flag is clicked, <b>both scores become 0</b>.","tip":"Use “set … to 0” twice, once for each variable.","win":"Always set a variable to its first value. Otherwise it still remembers the previous match.","h":["One of the scores isn’t set yet. Choose the other name in the block."]},{"goal":"<b>Key a</b>: Bafana scores, so their score goes <b>up by 1</b>. <b>Key b</b>: the same for Brazil.","tip":"“When a key pressed: change scoreBafana by 1”. Then the same with b and scoreBrazil.","win":"Change adds to the old value. Set would forget it.","h":["Key a must add 1 to the score of Bafana every time. Use “change”, and not “set”.","Key b must do the same for Brazil.","At the flag both scores must still go to 0."]}],
o2: {"ask":"Is this a good name for a variable?","tip":"No spaces, no number in front, no strange characters. And it must say what is in the box.","n":9,"b":[["g","Good name","green"],["r","Breaks a rule","pink"],["v","Allowed, but vague","yellow"]],"d":[["scoreBafana","g","It describes the value, and the second word begins with a capital letter.",""],["numberOfLearners","g","You know at once what it counts.",""],["home_team","g","An underscore is allowed.",""],["2ndTeam","r","A name may not begin with a number.",""],["my score","r","No spaces. Write myScore.",""],["price&tax","r","No special characters such as & or %.",""],["x","v","What is x? Nobody knows after a week.",""],["thing","v","What kind of thing?",""],["number1","v","Number of what?",""]]},
m3: [{"goal":"For <b>Vusi</b> and <b>11</b> the owl must say <b>Vusi is 11</b>. Now it says 11 is 11. Keep the name in the variable.","tip":"Straight after the first question: set theName to answer. In the sentence, use theName instead of the first “answer”.","win":"Saved in time! The second answer may now overwrite “answer”.","h":["Store the answer in the variable before the next question comes.","The name is stored. Now use the variable in the sentence too."]},{"goal":"Store the age too. Then say a second sentence. For 11 it is: <b>Next year: 12</b>. Use <b>change age by 1</b>.","tip":"Set age to answer. After the first sentence: change age by 1, and say join “Next year: ” age.","win":"11 became 12, and the 11 is gone. A variable holds only one value.","h":["The first sentence must stay right: Vusi is 11.","The second sentence isn’t right yet. Look at the space after the colon.","Use “change age by 1”, so that the variable itself grows."]}]
}
