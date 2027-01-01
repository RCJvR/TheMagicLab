{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: an odd-or-even machine, a quiz about the order of operations, and a fair way to share sweets.",
s1tag: "Explore 1 · Code",
s1title: "The Odd-or-Even Machine",
s1how: "The robot wants to tell for every number whether it is even or odd. The block <b>mod</b> gives what is left over when you divide.",
s1predict: "<strong>Think first:</strong> What is left over if you divide 7 by 2? And 8 by 2? <strong>Then code the machine.</strong>",
s2tag: "Explore 2 · Calculate",
s2title: "Think Like the Computer",
s2how: "In code * means times and / means divide. The order is the same as in Mathematics.",
s2predict: "<strong>Think first:</strong> What do you do first in 2 + 3 x 4? <strong>Calculate each answer on paper, and then choose.</strong>",
s3tag: "Explore 3 · Solve",
s3title: "Share the Sweets",
s3how: "Lwazi has a bag of sweets and a few friends. Everybody must get the same number. What is left over goes back into the bag.",
s3predict: "<strong>Think first:</strong> 23 sweets for 4 friends: how many does each one get, and how many are left over? <strong>Then code it.</strong>",
m1: [{"goal":"If <b>answer mod 2 = 0</b>, the robot says for example <b>12 is even</b>. <b>Otherwise</b> it says <b>13 is odd</b>.","tip":"Below “ask”: if (answer mod 2 = 0) then say join answer “ is even”, else say join answer “ is odd”. The joined texts are ready for you.","win":"It works for 2, for 13 and for a million.","h":["Even numbers must get “is even”. Is it mod 2, and is it compared with 0?","Odd numbers must get “is odd”, in the “else” part."]}],
o2: {"ask":"What does the robot say?","tip":"Brackets first. Then times and divide, and mod goes with them. Plus and minus last.","c":[["The robot divides 5 by 3, and keeps what is left over.",["1","2","3","15"],1,"3 goes into 5 once, and 2 are left over."],["It rounds 2.7 to a whole number.",["2","2.5","3","27"],2,"2.7 is closer to 3 than to 2."],["2 + 3 * 4. In the blocks, 3 * 4 lies inside the plus block.",["20","24","9","14"],3,"First 3 x 4 = 12, then 2 + 12 = 14."],["(2 + 3) * 4. Now 2 + 3 lies inside the times block.",["14","20","9","24"],1,"The inner block is calculated first, just like brackets: 5 x 4 = 20."],["21 mod 7. Which number does the robot give?",["0","3","7","1"],0,"7 goes into 21 exactly three times, and nothing is left over. So 21 is a multiple of 7."]]},
m3: [{"goal":"Set <b>left</b> to <b>sweets mod friends</b>, and <b>say left</b>.","tip":"“Set left to (sweets mod friends)”, and then “say left”.","win":"The remainder is ready. 23 mod 4 = 3.","h":["Calculate sweets mod friends, not friends mod sweets.","Store the answer in the variable left, and say left."]},{"goal":"Now also <b>how many each one gets</b>: say <b>(sweets − left) ÷ friends</b> first, and then <b>left</b>.","tip":"Put a second “say” before “say left”. In it is the divide block, with the minus block inside it on the left.","win":"Nobody gets half a sweet, and nobody has to fight.","h":["For 23 and 4 the robot must first say 5. Take the remainder away before you divide.","After that it must say how many are left over."]}]
}
