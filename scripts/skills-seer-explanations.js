// Explanations for questions that have none in their own lesson or question bank, used in the Skills Seer teacher check.
// { topic id: [[start of the question, explanation, new wording (optional)]] }
// New wording is for questions that lean on the one before them, because Skills Seer shows questions in any order.
// Mathematics is HTML (write &lt; for <); the rest is plain text. An entry that no longer matches a question stops the build.
module.exports = {
  'ma-9-19': [
    ['For the same bag, what is P(one red and one blue)', '', 'A bag has 3 red and 2 blue counters. Two are taken with replacement. What is P(one red and one blue)? Give a fraction.']],
  'ma-10-14': [
    ['Using the table in the previous question', '', 'Of 50 people, 15 own only a dog, 10 own only a cat, 5 own both and 20 own neither. Find P(owns a dog).']],
  'ma-11-5': [
    ['The axes of symmetry of y = a/(x + p) + q', 'The axes of symmetry pass through the point where the asymptotes meet.<br>Asymptotes: x = −p and y = q<br>Point: (−p; q)'],
    ['y = 2/(x − 1) + 3. The axis of symmetry with gradient 1', 'The asymptotes x = 1 and y = 3 meet at (1; 3).<br>Substitute into y = x + c: 3 = 1 + c<br>c = 2'],
    ['y = −4/(x + 2) − 1. The axis of symmetry with gradient −1', 'The asymptotes x = −2 and y = −1 meet at (−2; −1).<br>Substitute into y = −x + c: −1 = −(−2) + c = 2 + c<br>c = −3'],
    ['y = x + 5 is an axis of symmetry', 'The asymptotes x = −p and y = 1 meet at (−p; 1), and the axis passes through this point.<br>1 = −p + 5<br>p = 4'],
    ['The axes of symmetry of y = 1/x are', 'Swap x and y: x = 1/y gives y = 1/x again, so y = x is an axis of symmetry.<br>Swap them and change both signs: −x = 1/(−y) also gives y = 1/x, so y = −x is one too.<br>x = 0 and y = 0 are the asymptotes.'],
    ['(2; 5) lies on a hyperbola with axis of symmetry y = x + 1', 'Reflect (2; 5) in the line y = x + 1.<br>From y = x + 1: new y = old x + 1 = 2 + 1 = 3<br>From x = y − 1: new x = old y − 1 = 5 − 1 = 4<br>The point is (4; 3). (5; 2) would be the reflection in y = x.']],
  'ma-11-8': [
    ['Which construction is used to prove the tan-chord theorem', 'The diameter gives two right angles to work with: 90° between the diameter and the tangent, and 90° in the semicircle.<br>Both angles in the theorem are then 90° minus the same angle, so they are equal.'],
    ['In the proof that the line from the centre ⊥ chord', 'Join the centre O to the ends A and B of the chord, with OM ⊥ AB.<br>Right angle: ∠OMA = ∠OMB = 90°<br>Hypotenuse: OA = OB (radii)<br>Side: OM is common<br>So the triangles are congruent (RHS) and AM = MB.'],
    ['The proof of ‘∠ at centre = 2 × ∠ at circumference’', 'Draw the line from the point on the circumference through the centre. The radii form isosceles triangles, so the base angles are equal.<br>Each exterior angle at the centre is the sum of two equal angles: 2 × the angle at the circumference.']],
  'ma-12-2': [
    ['The asymptote of y = 2^x + 3', '2^x comes closer and closer to 0 but never reaches it, so y comes closer and closer to 0 + 3.<br>Asymptote: y = 3'],
    ['The vertical asymptote of y = log₂(x − 4)', 'You can only take the log of a positive number: x − 4 > 0, so x > 4.<br>The graph comes closer and closer to the line x = 4.'],
    ['The graph of y = 3^x is shifted 2 units to the left', 'Two units to the left: replace x with x + 2, so y = 3^(x + 2).<br>y-intercept: x = 0 gives y = 3² = 9'],
    ['y = log₃ x shifted 2 units up', 'A shift upwards adds to the y-value: y = log₃ x + 2.<br>log₃(x + 2) is a shift of 2 units to the left.']],
  'ma-12-3': [
    ['R500 is paid at the BEGINNING of each month', 'i = 0,12 ÷ 12 = 0,01 and n = 24<br>Payments at the end of each month: F = 500[(1,01)²⁴ − 1] ÷ 0,01 = R13 486,73<br>At the beginning, each payment earns one more month of interest: 13 486,73 × 1,01 = R13 621,60, so R13 622'],
    ['Other things being equal, which timing', 'Each payment at the beginning of a period earns interest for one period more.<br>The future value is therefore (1 + i) times as large.'],
    ['A loan of R100 000 at 1% per month has no payments', 'Interest is added for 2 months and nothing is paid.<br>A = 100 000(1,01)²<br>= R102 010'],
    ['The same loan is repaid by 12 equal payments', 'Balance after 2 months: 100 000(1,01)² = R102 010<br>This is the present value of the 12 payments, one month before the first one.<br>102 010 = x[1 − (1,01)⁻¹²] ÷ 0,01<br>x ≈ R9 063', 'A loan of R100 000 at 1% interest per month has no payments for the first 2 months. It is then repaid by 12 equal payments at the end of months 3 to 14. The monthly instalment is closest to:']],
  'ma-12-4': [
    ['sin(90° − x) equals', 'In a right-angled triangle the acute angles are x and 90° − x.<br>The side opposite 90° − x is the side adjacent to x.<br>So sin(90° − x) = cos x (co-functions).'],
    ['The period of y = sin 2x + 3', 'Period = 360° ÷ 2 = 180°.<br>The + 3 moves the graph up and does not change the period.'],
    ['cos(90° + x) equals', 'cos(90° + x) = cos 90° cos x − sin 90° sin x<br>= 0 × cos x − 1 × sin x<br>= −sin x'],
    ['cos(2x + 90°) equals', 'cos(90° + A) = −sin A, here with A = 2x.<br>So cos(2x + 90°) = −sin 2x'],
    ['Without a calculator, find sin 150°', '150° is in the second quadrant, where sin is positive.<br>sin 150° = sin(180° − 30°) = sin 30° = 1/2'],
    ['The graph of sin x is shifted 90° to the left', 'Shift 90° to the left: y = sin(x + 90°)<br>= sin x cos 90° + cos x sin 90°<br>= cos x'],
    ['sin(540° + x) simplifies to', 'Take away one full turn: 540° − 360° = 180°<br>sin(540° + x) = sin(180° + x)<br>= −sin x'],
    ['The range of y = 2 sin x − 1', 'sin x lies between −1 and 1, so 2 sin x lies between −2 and 2.<br>Subtract 1: from −3 to 1<br>Range: [−3; 1]']],
  'ma-12-5': [
    ['f(x) = x³ − 4x² + x + 6 and g(x) = x + 6', 'f(x) = g(x): x³ − 4x² + x + 6 = x + 6<br>x³ − 4x² = 0<br>x²(x − 4) = 0<br>x = 0 is a repeated root, so g touches f there. x = 4 is a single root, so g cuts f there.'],
    ['When f(x) − g(x) has a repeated root', 'At a repeated root the graphs meet and f(x) − g(x) also has a derivative of 0.<br>So f(a) = g(a) and f′(a) = g′(a): the same point and the same gradient. That is a tangent.'],
    ['For f(x) = (x − 3)²(x + 3), for which x is f decreasing', 'f(x) = x³ − 3x² − 9x + 27<br>f′(x) = 3x² − 6x − 9 = 3(x − 3)(x + 1)<br>f decreases where f′(x) &lt; 0, between the roots: −1 &lt; x &lt; 3'],
    ['For f(x) = (x − 3)²(x + 3), solve x·f′(x) > 0', 'f′(x) = 3(x − 3)(x + 1): positive for x &lt; −1 or x > 3, negative for −1 &lt; x &lt; 3.<br>x and f′(x) must have the same sign.<br>Both negative: −1 &lt; x &lt; 0<br>Both positive: x > 3']],
  'ma-12-7': [
    ['(x − 3)² + (y − 7)² = 16. Find the shortest distance', 'Centre (3; 7) and radius 4<br>The centre is 7 units from the x-axis.<br>Shortest distance = 7 − 4 = 3'],
    ['For (x − 3)² + (y − 7)² = 16, the circle and the y-axis', 'The centre (3; 7) is 3 units from the y-axis and the radius is 4.<br>3 &lt; 4, so the y-axis cuts the circle in two points.'],
    ['x² + y² = 25 is translated 3 units right', 'The centre is (0; 0) at first.<br>3 right: x = 0 + 3. 8 up: y = 0 + 8<br>New centre: (3; 8)<br>The new equation is (x − 3)² + (y − 8)² = 25.'],
    ['After the translation in the previous question', 'The new centre is (3; 8) and the radius stays 5.<br>The centre is 8 units from the x-axis.<br>Shortest distance = 8 − 5 = 3', 'x² + y² = 25 is translated 3 units right and 8 units up. Find the shortest distance from the new circle to the x-axis.']],
  'ma-12-8': [
    ['The proof of the proportionality theorem uses', 'Triangles with the same height have areas in the ratio of their bases.<br>So area △ADE : area △BDE = AD : DB, and area △ADE : area △CED = AE : EC.<br>△BDE and △CED have equal areas, so AD : DB = AE : EC.'],
    ['Why is area △BDE = area △CED', 'Both triangles have the base DE.<br>DE ∥ BC, so B and C are the same distance from DE: the heights are equal.<br>The same base and height give the same area.'],
    ['In the equiangular-triangles proof, GH ∥ BC because', 'G and H are marked on AB and AC so that △AGH is congruent to △DEF.<br>Then ∠AGH = ∠E, and ∠E = ∠B is given, so ∠AGH = ∠B.<br>These are corresponding angles, so GH ∥ BC.'],
    ['In △ABC, ∠ACB = 90° and CD ⊥ AB', '△ACD ||| △ABC (both have ∠A and a right angle)<br>AC/AB = AD/AC, so AC² = AD × AB<br>AB = 2 + 8 = 10<br>AC² = 2 × 10 = 20<br>AC = √20 = 2√5']],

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
    ['AI literacy is important', 'It means knowing when AI helps, when it is wrong, and how to use it fairly. You still need knowledge of your own to judge its answers.']]
};
