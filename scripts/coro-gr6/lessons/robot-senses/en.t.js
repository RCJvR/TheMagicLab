{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: sort sensors by the question that they answer, equip a delivery robot, and measure with echoes and wheels.",
s1tag: "Explore 1 · Sort",
s1title: "Which Question?",
s1how: "Every sensor answers one question for the robot. What does the robot want to know here?",
s1predict: "<strong>Think first:</strong> Which of your own senses would you use? <strong>Then sort.</strong>",
s2tag: "Explore 2 · Equip",
s2title: "The Delivery Robot",
s2how: "This robot brings medicine to patients in a hospital. Choose the best sensor for each job.",
s2predict: "<strong>Think first:</strong> What could go wrong in a long passage full of people? <strong>Then choose the sensors.</strong>",
s3tag: "Explore 3 · Measure",
s3title: "Echoes and Wheels",
s3how: "Robots do sums with what their sensors measure. Do the sums yourself.",
s3predict: "<strong>Think first:</strong> How does a bat know how far the wall is? <strong>Then calculate.</strong>",
o1: {"ask":"What does the sensor tell the robot?","tip":"What is it? Cameras and microphones. How far? Infrared and ultrasonic. Does it move? Motion sensors and wheel encoders.","n":9,"b":[["w","What is it?","yellow"],["f","How far away is it?","pink"],["m","Does it move, and how much?","blue"]],"d":[["A camera sees whether the tomato is red or green","w","A vision sensor recognises colours and shapes.","","tomato"],["A microphone hears the word “stop”","w","A sound sensor picks up voices and noises.","","microphone"],["A camera reads the number on a door","w","Recognising shapes is the job of a vision sensor.",""],["An ultrasonic sensor sends out a sound and waits for the echo","f","A bat measures distance in the same way.","","bat"],["An infrared sensor notices that a wall is very close","f","Invisible light comes back from the wall.",""],["The back of a car beeps faster as you get closer to a pole","f","Usually ultrasonic sensors in the bumper measure this.","","car"],["A light goes on when somebody walks past","m","A motion sensor noticed the change.",""],["A wheel encoder counts how many times the wheel turned","m","From that the robot works out how far it drove.","","tyre"],["An alarm in the school hall goes off when something moves at night","m","A motion sensor triggers the alarm.",""]]},
o3: {"ask":"Which answer is right?","tip":"An echo travels there and back, so halve it. For a wheel: turns × distance per turn.","c":[["One turn of the wheel is 20 cm. The encoder counts 5 turns. How far did the robot drive?",["25 cm","4 cm","100 cm","205 cm"],2,"5 × 20 cm = 100 cm."],["The sound travelled 60 cm altogether, to the wall and back. How far is the wall?",["60 cm","30 cm","120 cm","6 cm"],1,"Half of the way is there, and half is back."],["The echo comes back sooner than a moment ago. What does this mean?",["The wall is gone","The battery is flat","The robot is standing still","The robot is closer to the wall"],3,"A shorter way takes less time."],["The robot must drive 3 metres, and one turn is 50 cm. After how many turns must it stop?",["3","6","15","150"],1,"300 cm ÷ 50 cm = 6."],["The wheel spins in loose sand, but the robot stays where it is. What does the encoder say?",["nothing","that the robot is driving","that it is standing still","that there is sand"],1,"The encoder counts only turns of the wheel. That’s why robots use more than one sensor."]]}
}
