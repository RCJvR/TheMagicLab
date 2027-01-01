{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: drive the crane, repair a swap, and follow three spotlights.",
s1tag: "Explore 1 · Solve",
s1title: "The Crane in the Harbour",
s1how: "Container A stands on the left and container B on the right. The crane has to swap them. There is place for only one container on each spot.",
s1predict: "<strong>Think first:</strong> Where does A go while B is still standing on the right? <strong>Plan on paper, and then press the buttons.</strong>",
s2tag: "Explore 2 · Debug",
s2title: "The Lost Number",
s2how: "Zodwa has 3 points and Sipho has 7. The program should swap their points, but afterwards both have 7!",
s2predict: "<strong>Think first:</strong> In which line does the 3 get lost? <strong>Remember the crane, and then repair it.</strong>",
s3tag: "Explore 3 · Work Out",
s3title: "The Three Spotlights",
s3how: "Red repeats: 2 minutes off, 2 on. Green repeats: 1 minute off, 1 on. Blue repeats: 4 minutes on, 4 off.",
s3predict: "<strong>Think first:</strong> After how many minutes does the whole pattern begin again? <strong>Read the chart from top to bottom, and then the table of colours.</strong>",
m2: [{"goal":"Use the third variable <b>temp</b> as the empty place. In the end the owl must say <b>7</b> and then <b>3</b>.","tip":"First “set temp to zodwa”. Then “set zodwa to sipho”. Last of all “set sipho to temp”.","win":"Temp kept the 3 safe, just like the empty place in the harbour.","h":["Before zodwa gets a new value, the old one must be stored in temp.","At the end sipho must get the old value of zodwa. That’s in temp.","It must also work with other numbers: don’t simply type 7 and 3."]}],
o3: {"ask":"Which colour is the stage?","tip":"For each minute: which lights are on? Then look for that combination in the table.","c":[["Minute 1",["black","white","red","blue"],3,"Only the blue light is on."],["Minute 2",["cyan","magenta","green","yellow"],0,"Green and blue together make cyan."],["Minute 3",["red","magenta","cyan","blue"],1,"Red and blue together make magenta."],["Minute 4",["black","yellow","white","green"],2,"All three are on, and that makes white light."],["Minute 5: the blue light has just gone off.",["blue","green","red","black"],3,"Red is off for the first two of its next four minutes, and green begins with off. So it’s dark."]]}
}
