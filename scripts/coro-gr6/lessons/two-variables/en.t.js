{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: who is still at school, a puzzle of loose blocks, and following a program line by line.",
s1tag: "Explore 1 · Code",
s1title: "Still at School?",
s1how: "Turn the algorithm into code: ask the name, ask the age. If the age is under 19, the person is probably still at school.",
s1predict: "<strong>Think first:</strong> What does the program have to say to somebody who is exactly 19? <strong>Then code it.</strong>",
s2tag: "Explore 2 · Puzzle",
s2title: "Loose Blocks",
s2how: "You have all the blocks, but they are scattered. The program must tell you whether there are enough packets of chips for your friends.",
s2predict: "<strong>Think first:</strong> What has to be known before the computer can compare? <strong>Then click the blocks together.</strong>",
s3tag: "Explore 3 · Trace",
s3title: "Be the Computer",
s3how: "Read the program line by line, and write the values on paper.",
s3predict: "<strong>Think first:</strong> Why is paper better than your head here? <strong>Then trace the code.</strong>",
m1: [{"goal":"If <b>age < 19</b>, say: <b>Thabo, you are still at school</b>. <b>Otherwise</b> say: <b>Thabo, you are finished with school</b>.","tip":"Both questions are ready. Below them comes “if … then … else” with “age < 19”. In each road: say join theName and the text.","win":"Two variables, one decision, and the name fits every time.","h":["For a 12-year-old the program must say that they are still at school.","For somebody of 30 it must say that they are finished with school.","Test the boundary: 18 is still at school, 19 not any more."]}],
m2: [{"goal":"Ask for the <b>friends</b> first and then the <b>packets</b>. If <b>packets < friends</b>, say <b>Buy more!</b>, otherwise say <b>Enough!</b>","tip":"Flag, ask friends, set friends, ask packets, set packets, and at the end the if. Put “Buy more!” below “then”.","win":"Each answer was put away before the next question came.","h":["Two questions must be asked: first the friends, and then the packets.","Each “set” belongs directly below its own question.","With 8 friends and 5 packets you have to buy more. With 5 friends and 5 packets there are enough."]}],
o3: {"ask":"What does the program say?","tip":"Make a table with one column for each variable. Cross out the old value as soon as a new one comes.","c":[["What does it say?",["5","7","52","12"],1,"a is 5, and then 5 + 2 = 7."],["What does it say?",["3","8","11","38"],2,"3 + 8 = 11."],["What does it say?",["9","4 and 9","13","4"],3,"b gets the value of a, which is 4. The 9 is overwritten."],["What does it say?",["big","small","both","nothing"],1,"6 isn’t greater than 6, so “else” runs."],["What does it say?",["2","6","8","222"],2,"a begins at 2 and grows by 2, three times: 4, 6, 8."]]}
}
