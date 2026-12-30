[
{ text: 'Which numbers can “pick random 1 to 6” give you?', opts: ['only 1 and 6', '1, 2, 3, 4, 5 or 6', 'any number', '6 numbers at once'], ans: 1, exp: 'It picks one whole number from 1 to 6, just like a dice.' },
{ text: 'A program picks a random number from 1 to 10. You got 4 twice. What comes next?', opts: ['definitely 4', 'definitely not 4', 'nobody knows', 'always 5'], ans: 2, exp: 'Every pick starts afresh. It can be any number from 1 to 10.' },
{ text: 'Which of these is a pattern, so that you can predict the next number?', opts: ['5, 10, 15, 20', '8, 1, 1, 6', '3, 9, 2, 7', '4, 10, 5, 1'], ans: 0, exp: 'It goes up by 5 every time, so 25 comes next.' },
{ text: 'You pick a random number from 1 to 10 a thousand times. How many times do you expect a 7?', opts: ['never', 'exactly 7 times', 'about 100 times', 'about 900 times'], ans: 2, exp: 'There are ten numbers and each comes up about equally often: 1000 ÷ 10 = 100.' },
{ text: 'Why do you put a random number in a variable?', opts: ['So that it gets bigger', 'So that you can use the same number again', 'So that it is always 5', 'So that the owl can fly'], ans: 1, exp: 'The variable remembers the number. A second “pick random” block would pick another number.' },
{ text: 'The program “say pick random 1 to 10” is inside “repeat 5”. What does the sprite do?', opts: ['It says one number', 'It says the same number five times', 'It says the number 5', 'It says five numbers, picked one by one'], ans: 3, exp: 'In every round the computer picks again.' }
]
