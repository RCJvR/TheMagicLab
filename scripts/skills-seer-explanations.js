// Explanations for questions that have none in their own lesson or question bank, used in the Skills Seer teacher check.
// { topic id: [[start of the question, explanation, new wording (optional)]] }
// New wording is for questions that lean on the one before them, because Skills Seer shows questions in any order.
// Mathematics is HTML (write &lt; for <); the rest is plain text. An entry that no longer matches a question stops the build.
module.exports = {
  'ma-9-19': [
    ['For the same bag, what is P(one red and one blue)', '', 'A bag has 3 red and 2 blue counters. Two are taken with replacement. What is P(one red and one blue)? Give a fraction.']],
  'ma-10-14': [
    ['Using the table in the previous question', '', 'Of 50 people, 15 own only a dog, 10 own only a cat, 5 own both and 20 own neither. Find P(owns a dog).']],
  'ma-12-3': [
    ['The same loan is repaid by 12 equal payments', '', 'A loan of R150 000 at 1% interest per month has no payments for the first 3 months. It is then repaid by 12 equal payments at the end of months 4 to 15. The monthly instalment is closest to:']],
  'ma-12-7': [
    ['After the translation in the previous question', '', 'x² + y² = 25 is translated 3 units right and 8 units up. Find the shortest distance from the new circle to the x-axis.']],
  'java-basics': [
    ['What keyword is used to define a class', 'For example: public class Turtle { … }. The keyword class comes just before the name of the class.'],
    ['Where does Java always begin', 'Java looks for public static void main(String[] args) and starts with its first statement, wherever it is in the file.'],
    ['What do curly braces', 'The { opens a block, such as a class, a method or a loop, and the } closes it. Every { needs a }.'],
    ['Which symbol ends most Java statements', 'The semicolon works like the full stop of a sentence. A line that opens a block, such as a for or if line, does not get one.'],
    ['What data type would you use to store the number 42', '42 is a whole number, so int. String is for text, and boolean holds only true or false.'],
    ['Which of these is a valid Java variable name', 'A name may not contain a space or begin with a digit. sideCount follows the Java style: a small first letter, and a capital for each new word.'],
    ['What does the keyword new do', 'The class is the plan. new builds a real object from it, and runs its constructor.'],
    ['In Java, how do class names typically start', 'It is a convention: Turtle is a class and turtle is a variable. The program would run without it, but other people read your code more easily.'],
    ['What is a class in Java', 'A class describes what its objects know (fields) and can do (methods). You can create many objects from one class.'],
    ['What symbol connects an object to its method', 'In n.move(), the dot says: use the move() method of the object n.'],
    ['In n.turnRight(90), what is the value 90', 'An argument is the value that you give to a method when you call it. Here it tells the pen how many degrees to turn.'],
    ['What does n.penUp() do', 'With the pen up, it is off the paper: it still moves, but leaves no line. penDown() starts drawing again.'],
    ['In what order does Java execute', 'Each statement is finished before the next one starts. That is why the order of the lines matters.'],
    ['If you call n.move(); five times', 'Each call moves the pen one step in the direction it faces. Five calls, one after the other, give five steps in a line.'],
    ['Why is a sequence alone not efficient', 'A side of 20 steps needs 20 lines that look the same. A loop does it in one or two lines, and you change the length in one place.'],
    ['How many times does for(int i = 0; i < 20; i++)', 'i takes the values 0, 1, 2 … 19. That is 20 values. When i is 20, the condition i < 20 is false and the loop stops.'],
    ['What is i++ shorthand for', '++ adds 1 to the variable. In a for loop it counts the rounds.'],
    ['In a for loop, what happens when the condition becomes false', 'Java tests the condition before each round. If it is false, the body is skipped and the program goes on after the loop.'],
    ['In the square program, how many times', 'A square has 4 sides, so the outer loop runs once for each side. The inner loop draws the steps of one side.', 'A program draws a square with a loop inside a loop: the inner loop draws one side. How many times does the outer loop run?'],
    ['What does n.turnRight(90) do after each side', 'The corners of a square are 90°, so the pen turns 90° to the right to begin the next side. Turning does not draw anything.', 'In a program that draws a square, what does n.turnRight(90) do after each side?'],
    ['To draw a triangle instead of a square', 'A triangle has 3 sides. The pen makes one full turn on its way around: 360° ÷ 3 = 120° at each corner. It turns through the outside angle, not the 60° inside.'],
    ['In the stairs example, what is the "tread"', 'The tread is the part you step on. The part that goes up is the riser.', 'A program draws a staircase. What is the "tread" of each stair?'],
    ['Why is writing stairs without a loop', 'If every stair is written out, a change to one number must be made at every stair. In a loop you change it once.'],
    ['What does draw.setDirection(Pen.UP)', 'It only sets the direction in which the pen faces. Nothing is drawn until you call move(). To lift the pen off the paper you use penUp().']],
  'ai-prompt': [
    ['What is the key difference between traditional software', 'For a spam filter, a programmer could write rules such as “block messages with this word”. With machine learning you give it thousands of examples, and it finds the patterns itself.'],
    ['Which is the most specific term for an AI that generates', 'The terms fit inside each other: AI is the widest, then machine learning, then deep learning. Generative AI is the part that creates new text, images or sound.'],
    ['What are the learnable parameters in a neural network', 'Each connection has a weight that shows how strongly one neuron influences the next. Training changes the weights until the answers improve.'],
    ['Why is biased training data', 'A model learns whatever is in its data. If one group was treated unfairly in the examples, the model repeats this, and does so for many people at once.'],
    ['What is "hallucination" in the context', 'The model predicts words that are likely to follow; it does not check whether they are true. So a made-up book or date can sound just as sure as a real one.'],
    ['An LLM\'s training cutoff', 'It learnt from text up to a certain date. It can only know about later events if it can search, or if you give it the information.'],
    ['Which prompt element tells the AI the expertise level', '“You are a patient Grade 8 science teacher” gives the role: it sets the level and the tone. The task says what to do, the context gives the background, and the format says how the answer must look.'],
    ['Which is a better prompt for getting help', 'It gives a role, a level, the exact problem and the form of the answer. The other prompts leave the AI to guess.'],
    ['What does "chain-of-thought" prompting', 'Working step by step often gives better answers to problems with several steps. You can also see where a mistake was made.'],
    ['Few-shot prompting', '“Shot” means example. A few examples show the AI the pattern, style and length that you want.'],
    ['Which prompt best helps you LEARN', 'You remember more if you have to find the answer yourself. Here the AI asks, and the learner does the thinking.'],
    ['Which of the following is ALWAYS acceptable', 'The learner uses the AI to understand, and then writes in their own words. In the other cases the AI does the work that shows what the learner can do.'],
    ['Why is it harmful to have AI write', 'The effort of writing is what builds the skill. In an exam or at work, the learner will not have it.'],
    ['Why should you always verify specific facts', 'Details such as dates, numbers and sources are where a made-up answer is hardest to notice. Check them against a source that you trust.'],
    ['In the SIFT method, what does the "T"', 'SIFT: Stop, Investigate the source, Find better coverage, Trace claims back to the original.'],
    ['Which prompt best exemplifies using AI as a study partner', 'The AI asks one question at a time and gives feedback, so the learner has to remember and explain. The others ask for finished work or a prediction.'],
    ['AI literacy is important', 'It means knowing when AI helps, when it is wrong, and how to use it fairly. You still need knowledge of your own to judge its answers.']],
};
