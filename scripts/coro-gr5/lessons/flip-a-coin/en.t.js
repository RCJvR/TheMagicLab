{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: build a coin that is fair, let a pet walk over the screen, and think about chance.",
s1tag: "Explore 1 · Code",
s1title: "Heads or Tails",
s1how: "A happy face is heads, and a house is tails. Press Start, and then the “Shake” button.",
s1predict: "<strong>Think first:</strong> This coin always shows heads. Is that fair? <strong>Then repair it.</strong>",
s2tag: "Explore 2 · Animate",
s2title: "A Pet on the Move",
s2how: "The pet is made of four lights. In every picture it stands one column further. Press Start and then button A.",
s2predict: "<strong>Think first:</strong> How many pictures does it need to walk right off the screen? <strong>Then draw the missing ones.</strong>",
s3tag: "Explore 3 · Think",
s3title: "Is It Fair?",
s3how: "A coin has no memory. Every throw begins from scratch.",
s3predict: "<strong>Think first:</strong> You got heads three times in a row. Is tails next? <strong>Then answer.</strong>",
m1: [{"goal":"When you shake the board, choose a <b>random number from 0 to 1</b>. If it is <b>0</b>, show <b>happy</b>, else show <b>house</b>.","tip":"“If … then … else” below “when shaken”. The condition: random from 0 to 1 = 0.","win":"Shake it ten times. Do you get exactly five and five? Probably not, and the coin is still fair.","h":["Use the “random” block in the condition of an “if … then … else”.","The coin never shows the house. Choose from 0 to 1, and compare with 0.","Every shake must show exactly one picture: happy or house."]}],
m2: [{"goal":"The walk stops too soon. Add the <b>two missing pictures</b> and then <b>clear the screen</b>.","tip":"Copy the last picture and move every light one column to the right. In the last picture only the tail is left in column 5.","win":"Column by column, and then it’s gone. Every film is made like this.","h":["The next picture must have the whole pet in columns 4 and 5.","In the last picture there is only the part that is still on the screen, in column 5.","Put “clear screen” at the very end."]},{"goal":"Now let button <b>B</b> bring the pet <b>back, from right to left</b>. The pictures are ready, but they lie about.","tip":"Begin with the picture where only column 5 is on. End with the picture in columns 1 and 2, and then clear the screen.","win":"The same pictures in another order tell another story.","h":["Click all five pictures and “clear screen” below “when button B pressed”.","The pet must begin at the right: first column 5, and then one column further to the left every time."]}],
o3: {"ask":"Think about chance.","tip":"Count the possibilities. If each has the same chance, it is fair.","c":[["You got heads five times in a row. What is the chance of heads on the next throw?",["smaller than half","still a half","bigger than half","zero"],1,"The coin doesn’t remember anything."],["“Random from 0 to 2. If it is 0 then heads, else tails.” Is this fair?",["Yes, both are equal","No, tails comes twice as often","No, heads comes more often","It never stops"],1,"1 and 2 both give tails."],["You want a fair choice between three friends. What do you choose?",["random from 0 to 1","random from 1 to 2","random from 1 to 3","random from 1 to 10"],2,"One number for each friend."],["Two teams use the coin to decide who begins. Why is this better than asking a friend?",["It is louder","It takes longer","The friend is tired","Nobody can choose the answer"],3,"Chance has no favourites."]]}
}
