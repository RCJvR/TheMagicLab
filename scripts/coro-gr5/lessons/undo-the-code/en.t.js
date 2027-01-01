{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: undo one step at a time, encrypt and decrypt whole words, and show a secret on your microcontroller.",
s1tag: "Explore 1 · Think",
s1title: "One Step Back",
s1how: "Agent Sipho encrypts a word like this: turn the word round, move the first two letters to the end, and replace every letter with the next one in the alphabet.",
s1predict: "<strong>Think first:</strong> You put on your socks and then your shoes. What do you take off first? <strong>Then undo it.</strong>",
s2tag: "Explore 2 · Crack",
s2title: "Messages for the Agents",
s2how: "The picture shows the three steps with the word LION. Use pencil and paper, and write down every step.",
s2predict: "<strong>Think first:</strong> In which order do you work when you decrypt? <strong>Then crack the messages.</strong>",
s3tag: "Explore 3 · Code",
s3title: "The Agent’s Board",
s3how: "A microcontroller must show the secret message with button A, and the real word with button B.",
s3predict: "<strong>Think first:</strong> Which word is hidden in PNOP? <strong>Decrypt it on paper, and then code it.</strong>",
o1: {"ask":"What undoes this step?","tip":"The last step is undone first, and each step becomes its opposite.","c":[["Which step do you undo first when you decrypt?",["turning the word round","moving the two letters","replacing the letters, because that was the last step","it doesn’t matter"],2,"The shoes come off before the socks."],["How do you undo “replace every letter with the next one”?",["replace it with the next one again","replace it with the one before","turn the word round","leave out the letter"],1,"J becomes I, and M becomes L."],["How do you undo “move the first two letters to the end”?",["move the first two to the end again","swap the first and the last","move the last two letters to the front","take two letters away"],2,"ILNO becomes NOIL."],["How do you undo “turn the word round”?",["turn it round once more","write it in capitals","move it one letter","you can’t"],0,"NOIL becomes LION."]]},
m3: [{"goal":"Button A shows the secret word <b>PNOP</b>. Let button <b>B</b> show the <b>real word</b>.","tip":"One letter back: O, M, N, O. Move the last two to the front: N, O, O, M. Now turn it round.","win":"You cracked it! In wrong hands the board shows only nonsense, unless they know about button B …","h":["You need a program that begins with “when button B pressed” and uses “show text”.","That is not the word yet. Undo the three steps in the opposite order."]},{"goal":"Nobody must guess it by accident. Let the real word appear only with <b>A+B together</b>, and let <b>B</b> show a <b>no</b> (the cross).","tip":"Change the B of your program into A+B. Then make a new program for B with “show picture no”.","win":"Secret, trap and key. You think like an agent.","h":["The word must appear with A+B.","Button B must show only the picture “no”."]}]
}
