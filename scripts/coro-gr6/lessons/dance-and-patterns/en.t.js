{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: plan a dance, match a pattern with its algorithm, and code a wall and a dance.",
s1tag: "Explore 1 · Order",
s1title: "From Idea to Dance",
s1how: "Your group writes a dance of one minute for another group. They may read, but not ask questions.",
s1predict: "<strong>Think first:</strong> How many beats fit into one minute if there are two beats in a second? <strong>Then put the work in order.</strong>",
s2tag: "Explore 2 · Recognise",
s2title: "Which Algorithm Makes This Pattern?",
s2how: "A robot starts at the red dot. After every step it lays a black tile.",
s2predict: "<strong>Think first:</strong> Where does the pattern begin again? Cover the rest with your hand. <strong>Then choose.</strong>",
s3tag: "Explore 3 · Code",
s3title: "The Wall and the Dance",
s3how: "The little plane wants to draw a castle wall, but it’s drawing stairs. Something is missing from the loop.",
s3predict: "<strong>Think first:</strong> One piece of the wall is: right, up, right … and then? <strong>Then repair the loop.</strong>",
o1: {"ask":"What is the next step?","s":[["Choose the music, and count the beats","You have to know how long the dance is."],["Divide the dance into four parts of 15 seconds","Breaking down: small parts are easier."],["Invent the moves for each part","Use moves again: that gives a pattern."],["Write every move with a direction, a side and a number of beats","“Right foot, one step forward, 2 beats” can be understood in only one way."],["Swap your page with another group","Now your words must do all the work."],["Watch quietly while they dance, and note what goes wrong","A mistake shows where an instruction isn’t clear."],["Improve the unclear instructions, and test again","Testing and improving until it works."]]},
o2: {"ask":"Which steps are repeated?","tip":"Walk along with your finger from the red dot, and say each step aloud: right, up, down.","c":[["Which algorithm is this?",["repeat 6 times: right, up","repeat 2 times: right, up, right, right","repeat 3 times: right, up, right, right, down, right","repeat 3 times: right, right, down, right, right, up"],2,"Six steps form one piece of the wall."],["And this staircase?",["repeat 5 times: right, up","repeat 5 times: right, down","repeat 10 times: right","repeat 2 times: right, right, up, up"],0,"Each stair is one step right and one step up."],["How many tiles does this pattern have: repeat 4 times: right, right, right, up?",["4","7","12","16"],3,"Four steps in the loop, four times: 4 x 4 = 16."],["Which algorithm makes the valleys?",["repeat 2 times: right, down, right, up","repeat 2 times: down, down, up, up","repeat 4 times: right, right, down, down","repeat 2 times: right, right, down, down, right, right, up, up"],3,"Two right, two down, two right, two up, and again."]]},
m3: [{"goal":"Draw a wall with <b>5 pieces</b>. Each piece is <b>right, up, right, down</b>, with steps of <b>40</b>.","tip":"The last block in the loop must be “change y by -40”.","win":"One piece of pattern, five times: a whole wall.","h":["The line must come down again at the end of every piece. Which block goes down?","The wall needs exactly five pieces, with steps of 40."]},{"goal":"The dance card says: <b>repeat 4 times:</b> 40 right, wait 0.5, 30 up, wait 0.5, 30 down, wait 0.5, 40 left, wait 0.5.","tip":"Right and left: change x by 40 and by -40. Up and down: change y by 30 and by -30. A wait after each one.","win":"The card was clear, so the computer can dance it too.","h":["Follow the card in this order: right, up, down, left.","The dance must be repeated exactly 4 times.","There is a wait of 0.5 seconds after every move, also after the last one."]}]
}
