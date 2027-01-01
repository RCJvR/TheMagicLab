{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: play the first line of a song, add the second line, and read notes and beats like code.",
s1tag: "Explore 1 · Code",
s1title: "Bana ba Sekolo, Line 1",
s1how: "The first line goes: C, C, C, D, E (2 beats), C, rest (1 beat). Then the same again. Switch your sound on, press Start and then button A.",
s1predict: "<strong>Think first:</strong> How many notes will you have to place if you use a loop? <strong>Then write the music.</strong>",
s2tag: "Explore 2 · Code",
s2title: "The Next Part",
s2how: "Further on in the song comes another line, which is also played twice: G, A, G, F, E (2 beats), C, rest.",
s2predict: "<strong>Think first:</strong> Does the tune go up or down after the A? <strong>Then add it.</strong>",
s3tag: "Explore 3 · Read",
s3title: "Music Is Code",
s3how: "A note tells you two things: how high the sound is, and how long it lasts.",
s3predict: "<strong>Think first:</strong> Which is higher, C or G? <strong>Then answer.</strong>",
m1: [{"goal":"Two notes are wrong. Repair the line: <b>C, C, C, D, E for 2 beats, C</b>.","tip":"Read the notes in the program from top to bottom, and compare them with the line above. Look at the beats too.","win":"Do you recognise the tune? The name means “children of the school”.","h":["The fourth note must be a D.","The E must last 2 beats. Choose 2 in the menu of the block.","The line has six notes. Check them one by one."]},{"goal":"Play the line <b>twice</b>, with a <b>rest of half a second</b> after it. Use a <b>loop</b>, and not twelve notes.","tip":"“Repeat 2” around the whole line, and “wait 0.5” as the last block inside.","win":"One beat is half a second here. So a rest of one beat is “wait 0.5”.","h":["Put all six notes in a “repeat 2”.","Add the rest inside the loop: wait 0.5 seconds."]}],
m2: [{"goal":"Let button <b>B</b> play the new line <b>twice</b>: <b>G, A, G, F, E for 2 beats, C</b>, and a rest.","tip":"Build it like the first line: a “repeat 2” with six notes and a “wait 0.5”.","win":"A plays the one part, and B the other. You have made an instrument.","h":["You need a program that begins with “when button B pressed”.","Check the six notes: G, A, G, F, E, C.","The E lasts 2 beats, and the line is played twice with a rest."]}],
o3: {"ask":"Work it out.","tip":"Musicians also use loops. They write a sign at the end of the line that means: play it again.","c":[["The line C, C, C, D, E (2 beats), C, rest: how many beats is that altogether?",["6","7","8","9"],2,"1 + 1 + 1 + 1 + 2 + 1 + 1 = 8."],["One beat is half a second. How long do 8 beats take?",["2 seconds","4 seconds","8 seconds","16 seconds"],1,"8 halves make 4."],["Which notes go up, step by step?",["E, D, C","G, E, C","C, G, D","C, D, E"],3,"After C comes D, and after D comes E."],["The song plays, but everything runs together without a pause. What is missing?",["a rest: a wait block","a higher note","another button","a picture"],0,"Silence is also part of music."]]}
}
