{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three projects for your board: a lamp, a mood detector and a traffic light.",
s1tag: "Explore 1 · Code",
s1title: "The Light Pole that Listens",
s1how: "The board has a microphone. Silence is about 20, and a clap goes far above 150.",
s1predict: "<strong>Think first:</strong> Which number do you choose as the limit, and why not 25? <strong>Then code the lamp.</strong>",
s2tag: "Explore 2 · Complete",
s2title: "The Pet Mood Detector",
s2how: "Hold the board near your pet and shake it. It chooses a mood by chance. It’s a game: a real sensor for moods doesn’t exist!",
s2predict: "<strong>Think first:</strong> There are six moods, with the numbers 0 to 5. Which ones are missing? <strong>Then complete the program.</strong>",
s3tag: "Explore 3 · Debug",
s3title: "Traffic Chaos",
s3how: "Green is at pin 0, red at pin 1 and amber at pin 2. But this traffic light jumps from green straight to red!",
s3predict: "<strong>Think first:</strong> In which order do our traffic lights change? <strong>Then put the blocks in the right order.</strong>",
m1: [{"goal":"<b>Forever</b>: <b>if</b> the <b>sound level</b> is <b>greater than 150</b>, show <b>yes</b>, switch on the LED at <b>pin 1</b>, and play the note <b>G</b>.","tip":"When the board switches on: forever, if sound level > 150, then the picture, the LED and the note.","win":"Clap! And there was light.","h":["After a clap the LED at pin 1 must go on and stay on.","After a clap there must also be the picture yes and the note G.","If it is quiet, or only a whisper, nothing may happen."]},{"goal":"Now it needs a way out. <b>Button B</b>: show <b>no</b> and switch the LED <b>off</b>.","tip":"A second program beside the first one: when button B is pressed, picture no, LED pin 1 off.","win":"On with a clap, and off with a button.","h":["Button B must switch the LED off and show no.","The clap must still work."]}],
m2: [{"goal":"Add: at <b>4</b> the pet is scared (<b>surprised</b>), and at <b>5</b> it loves you (<b>heart</b>). Choose from <b>0 to 5</b>.","tip":"Change “pick random 0 to 3” to “0 to 5”, and add two ifs at the bottom.","win":"Six moods, one variable. What does your cat say?","h":["The moods 4 and 5 must also be chosen sometimes. Look at “pick random”.","At 4 show surprised, and at 5 heart.","Every shake must give exactly one picture, and 0 to 3 must stay as they were."]}],
m3: [{"goal":"The order must be <b>green for 3 seconds</b>, <b>amber for 1</b>, <b>red for 3</b>, and then green again. Only one light at a time.","tip":"Drag the amber piece (pin 2 on, wait 1, pin 2 off) up between green and red.","win":"Green, amber, red, green. Everybody gets home safely.","h":["After green comes amber (pin 2), and only then red (pin 1).","Only one light may be on at a time. Is every one switched off after its wait?","Green and red stay on for 3 seconds, and amber for 1."]}]
}
