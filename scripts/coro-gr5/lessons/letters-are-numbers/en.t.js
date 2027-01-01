{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: read a message in ASCII, sort names the way a computer does, and code a letter detective.",
s1tag: "Explore 1 · Read",
s1title: "Crack the Numbers",
s1how: "The capital letters A to Z are 65 to 90. The small letters a to z are 97 to 122. A space is 32.",
s1predict: "<strong>Think first:</strong> If A is 65, what is C? <strong>Then crack the code.</strong>",
s2tag: "Explore 2 · Sort",
s2title: "Sort Like a Computer",
s2how: "A space (32) comes before a hyphen (45), and that comes before all the letters. All capitals come before all small letters.",
s2predict: "<strong>Think first:</strong> Where will “de Lange” with a small d land? <strong>Then tap the surnames in ASCII order.</strong>",
s3tag: "Explore 3 · Code",
s3title: "The Letter Detective",
s3how: "The owl asks for an ASCII number of a letter, and says what kind of letter it is.",
s3predict: "<strong>Think first:</strong> At which number do the small letters begin? <strong>Then build it.</strong>",
o1: {"ask":"Use the numbers 65 for A and 97 for a.","tip":"Count on from 65 or from 97. C is two places after A, so 67.","c":[["What does 67 65 66 say?",["BAC","CAB","ABC","cab"],1,"67 is C, 65 is A and 66 is B."],["Which number is the small letter d?",["68","99","100","104"],2,"a = 97, b = 98, c = 99, d = 100."],["Which code is “Hi”?",["72 73","104 105","73 72","72 105"],3,"A capital H is 72 and a small i is 105."],["How many codes does “Go on” need?",["4","5","2","6"],1,"Four letters and one space. The space also has a number: 32."],["For a computer, which is the bigger letter: A or a?",["A, because it is taller","they are equal","a, because 97 is more than 65","neither"],2,"The computer compares the numbers, not the size of the picture."]]},
o2: {"ask":"Which surname has the smallest first number?","s":[["Adams","A = 65 is the smallest number of all the first letters."],["De Lange","D, e and then a space. 32 is less than the l of Delport."],["Delport","D, e, and then l = 108."],["Nel","It ends after three letters, and so it comes before longer names that begin in the same way."],["Nel-Pieters","The hyphen is 45, and that is less than the second l of Nell."],["Nell","The fourth sign is l = 108."],["Zulu","Z = 90 is the last capital, but it still comes before every small letter."],["de Lange","A small d is 100."],["van Wyk","A small v is 118."]]},
m3: [{"goal":"If the number is <b>less than 97</b>, the owl says <b>capital letter</b>. Otherwise it says <b>small letter</b>.","tip":"One “if … then … else” with the condition: answer < 97.","win":"Two groups of numbers, one question.","h":["Use “if … then … else” after the question.","Test it with 90 (Z) and 97 (a). The boundary lies between them."]},{"goal":"Every small letter is <b>32 more</b> than its capital. Let the owl ask for the number of a <b>capital letter</b> and <b>say the number of the small letter</b>.","tip":"Put the green “+” block in the “say” block: answer + 32.","win":"65 becomes 97, and 90 becomes 122. That is how a computer changes capitals to small letters.","h":["The owl must say a sum, and not a fixed word.","Add 32 to the answer."]}]
}
