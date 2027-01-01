{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: put the steps of a robot in order, program a lawnmower, and sort its parts.",
s1tag: "Explore 1 · Order",
s1title: "One Second in the Life of a Robot",
s1how: "A robot on a farm picks tomatoes. What happens between “there is something red” and “the tomato is in the basket”?",
s1predict: "<strong>Think first:</strong> Does a camera know what a tomato is? <strong>Then tap the steps in order.</strong>",
s2tag: "Explore 2 · Code",
s2title: "The Lawnmower",
s2how: "This robot cuts the grass all by itself. Its colour sensor looks down. The fence is red.",
s2predict: "<strong>Think first:</strong> What does the robot have to do as soon as it feels red? <strong>Then program its decision.</strong>",
s3tag: "Explore 3 · Sort",
s3title: "Who Does What?",
s3how: "The same lawnmower, piece by piece. Every part has one job in the circle.",
s3predict: "<strong>Think first:</strong> Is a motor an input or an output? <strong>Then sort.</strong>",
o1: {"ask":"What happens next?","s":[["The farmer gives the instruction: pick the ripe tomatoes","Input from a person. Without a task the robot does nothing."],["The camera takes a picture of the plant","Sensing: collecting data from the world."],["The program finds a round, red shape in the picture","Perception: understanding what the data means."],["The controller decides: ripe, so pick it","Thinking: using rules, or what it has learned."],["The motors move the arm, and the gripper closes","Acting: the actuators do the work."],["The camera looks again: is the tomato in the basket?","Feedback: checking whether it worked."],["If not, the robot tries again, a little more to the left","And the circle begins again."]]},
m2: [{"goal":"The robot drives <b>forever</b>. <b>If</b> it touches <b>red</b>, it must drive <b>20 steps back</b> and <b>turn 130 degrees</b>.","tip":"Below “move 4”, in the loop: if touching colour red, then move -20 and turn 130.","win":"Sense, decide, act, and sense again. That’s a real robot!","h":["The robot drives through the fence. Use “if touching colour red” in the loop.","Going back isn’t enough, otherwise it bumps into the same place again. It has to turn as well.","The robot must go on driving after it turned."]},{"goal":"Most mowers turn by <b>chance</b>, so that they reach every corner. Turn a <b>random</b> number of degrees <b>from 90 to 180</b>.","tip":"Put “pick random 90 to 180” in the “turn” block.","win":"Each time another path. After a while it has been almost everywhere.","h":["Use “pick random” in the turn block.","The robot must still stay inside the fence."]}],
o3: {"ask":"Which job does it do?","tip":"Does it bring in information? Input. Does it decide? Processing. Does it do something in the world? Output.","n":9,"b":[["i","Input","yellow"],["p","Processing","pink"],["o","Output","green"]],"d":[["The owner presses Start on a phone","i","An instruction from a person.",""],["The rain sensor feels drops","i","Data about the environment.",""],["The bumper notices that it touches a tree","i","A touch sensor.",""],["The controller compares: is the battery below 20%?","p","Comparing is processing.",""],["The program chooses a new direction by chance","p","It decides before anything moves.",""],["The program works out how much grass is left","p","A calculation in the controller.",""],["The motors turn the wheels","o","Actuators make movement.",""],["It beeps because the blade is stuck","o","Sound is an output too.","","loudspeaker"],["A green light shows that it is charging","o","Light tells people something.","","bulb"]]}
}
