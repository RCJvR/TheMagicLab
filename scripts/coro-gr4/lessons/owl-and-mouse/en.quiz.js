[
{ text: 'Which block moves a sprite to the left?', opts: ['change x by 10', 'change y by 10', 'change y by −10', 'change x by −10'], ans: 3, exp: 'To the left x gets smaller.' },
{ text: 'The owl is at y: 50. You do “change y by 10” twice. Where is it now?', opts: ['y: 10', 'y: 20', 'y: 70', 'y: 60'], ans: 2, exp: '50 + 10 + 10 = 70. “Change” adds to where it already is.' },
{ text: 'Why does the mouse turn by a random number?', opts: ['So that nobody knows where it is going', 'So that it gets bigger', 'So that it stops', 'So that it counts the points'], ans: 0, exp: 'A mouse that runs in a straight line is easy to catch.' },
{ text: 'What does “if on edge, bounce” do?', opts: ['It ends the game', 'It turns the sprite back at the edge', 'It makes the stage bigger', 'It plays a sound'], ans: 1, exp: 'Then the mouse never gets stuck at the edge.' },
{ text: 'After a catch the mouse jumps to a random place. Why?', opts: ['Otherwise it touches the owl again at once and you get too many points', 'It is tired', 'The owl needs a new colour', 'The points must become 0'], ans: 0, exp: 'The loop asks the question again in every round.' },
{ text: 'The game must stop after five catches. Which condition do you use?', opts: ['points < 4', 'points > 40', 'points > 4', 'points = 0'], ans: 2, exp: '5 is the first whole number that is greater than 4.' }
]
