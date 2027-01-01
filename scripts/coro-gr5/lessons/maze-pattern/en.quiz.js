[
{ text: "The robot looks up. It gets the command R. Where does it look now?", opts: ["left","down","right","still up"], ans: 2, exp: "From up, a turn to the right ends at right." },
{ text: "How many squares does the robot move with F F R F L?", opts: ["5","3","2","4"], ans: 1, exp: "Only F moves it. R and L only turn it." },
{ text: "What is the repeating part of F F R F F R F F R F F R?", opts: ["F F","R F","F F R","F R F"], ans: 2, exp: "Two forward and a turn, four times. It makes a square." },
{ text: "After every round the robot looks one quarter turn further. Why does the maze go wrong?", opts: ["the loop is too short","the pattern has one turn too many or too few","the robot is too slow","the squares are too big"], ans: 1, exp: "A maze pattern must end in the direction in which it began." },
{ text: "What is a Parsons puzzle?", opts: ["a puzzle with numbers","a maze without an exit","a picture in pieces","a program in pieces that you must put in order"], ans: 3, exp: "All the blocks are there already." },
{ text: "One square is 60 steps. Which block is F F?", opts: ["move 120","move 62","move 60","turn 120"], ans: 0, exp: "Two squares of 60 steps." }
]
