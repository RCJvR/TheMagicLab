[
{ text: 'What is the address of the middle of the stage?', opts: ['x: 100, y: 100', 'x: 0, y: 0', 'x: 240, y: 180', 'x: 10, y: 0'], ans: 1, exp: 'You count from the middle to the left, right, up and down.' },
{ text: 'A sprite is at x: −150 and y: 100. Where is it?', opts: ['to the right of the middle and below it', 'exactly in the middle', 'to the right of the middle and above it', 'to the left of the middle and above it'], ans: 3, exp: 'A minus sign at x means left. There is no minus sign at y, so it is above the middle.' },
{ text: 'How many degrees must a sprite turn to go straight back?', opts: ['180', '10', '90', '360'], ans: 0, exp: '180 degrees is completely around.' },
{ text: 'Why must “if touching edge” be inside the forever loop?', opts: ['Then the block has another colour', 'It doesn’t fit anywhere else', 'Then the sprite keeps checking while it moves', 'Then the sprite moves faster'], ans: 2, exp: 'Outside the loop it would check only once.' },
{ text: 'What does “random place” mean?', opts: ['always the middle', 'a place that nobody knows beforehand', 'the same place as before', 'the edge of the stage'], ans: 1, exp: 'That makes the game exciting.' },
{ text: 'Why does the game start with “set score to 0”?', opts: ['The mouse then jumps higher', 'Then the time stops', 'The player then wins at once', 'Otherwise the score of the previous game is still there'], ans: 3, exp: 'Every new game must begin at 0.' }
]
