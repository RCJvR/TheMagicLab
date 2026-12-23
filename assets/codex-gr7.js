/* Computer Codex: Grade 7 Coding & Robotics (CAPS Senior Phase 2025), in term order.
   Loaded before computer-codex.js, which adds these lessons as the "coding7" track.
   A quiz question is [question, right answer, wrong, wrong, why]; the order on
   screen is fixed by a small hash, so the right answer moves around. */
(function () {
  'use strict';
  const H = (icon, t) => `<h3><i data-lucide="${icon}" style="width:14px;height:14px;"></i> ${t}</h3>\n`;
  const P = (...t) => t.map(x => `<p>${x}</p>\n`).join('');
  const UL = (...t) => `<ul>${t.map(x => `<li>${x}</li>`).join('')}</ul>\n`;
  const OL = (...t) => `<ol>${t.map(x => `<li>${x}</li>`).join('')}</ol>\n`;
  const box = k => (h, t) => `<div class="callout ${k}"><strong>${h}</strong> ${t}</div>\n`;
  const TIP = box('tip'), INFO = box('info'), WARN = box('warn');
  const TOOL = (n, p) => `<div data-g7="${n}"${p ? ` data-p="${p}"` : ''}></div>\n`;
  const TBL = (head, ...rows) => `<div class="el-scroll"><table class="ext-table"><tr>${head.map(x => `<th>${x}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>\n`;
  const WORK = (h, ...t) => `<div class="el-work"><strong>${h}</strong>\n${t.join('<br>')}</div>\n`;
  const TRY = (...l) => `<div class="el-try">${l.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener"><i data-lucide="external-link"></i>${t}</a>`).join('')}</div>\n`;
  const Q = (q, m, a) => `<details class="el-q"><summary>${q} <span>(${m} mark${m > 1 ? 's' : ''})</span></summary><div>${a}</div></details>\n`;
  const WRITE = (...q) => H('pen-line', 'Written practice') + P('Write your own answer first, then open the model answer and mark yourself.') + q.map(x => Q(...x)).join('');
  const esc = s => s.replace(/"/g, '&quot;');
  const hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const QUIZ = qs => `<div class="quiz-section"><button class="quiz-toggle" onclick="toggleQuiz(this)">🧩 Practice Quiz — ${qs.length} questions<span class="toggle-icon">▾</span></button><div class="quiz-inner">${qs.map(([q, r, a, b, why], i) => {
    const o = [a, b]; o.splice(hash(q) % 3, 0, r);
    return `<div class="quiz-box" data-why="${esc(why)}"><div class="quiz-q">🧩 Q${i + 1}: ${q}</div><div class="quiz-opts">${o.map(x => `<button class="quiz-opt" data-correct="${x === r}">${x}</button>`).join('')}</div><div class="quiz-feedback"></div></div>`;
  }).join('')}</div></div>`;
  const U = ['',
    'Term 1 · Unit 1 — Thinking Like a Coder', 'Term 1 · Unit 2 — Meet the Robots', 'Term 1 · Unit 3 — Computers and Data',
    'Term 2 · Unit 4 — Patterns and Better Code', 'Term 2 · Unit 5 — Sensors and Microcontrollers', 'Term 2 · Unit 6 — The Connected World',
    'Term 3 · Unit 7 — Lists and Smarter Programs', 'Term 3 · Unit 8 — Robots That Move and Talk', 'Term 3 · Unit 9 — Data, the Web and the Cloud',
    'Term 4 · Unit 10 — Build a Game', 'Term 4 · Unit 11 — Measuring and Timing', 'Term 4 · Unit 12 — Technology and Us'];
  const out = [];
  const L = (u, title, subtitle, body, quiz) => out.push({ unit: U[u], title, subtitle, content: body.join('') + QUIZ(quiz) });

  /* ═══ TERM 1 ═══ */
  L(1, 'Computational Thinking', 'Four thinking skills that turn a big problem into steps', [
    P('A computer cannot solve a problem for you until <strong>you</strong> understand the problem. <em>Computational thinking</em> is a way of working through a problem so that a person or a computer can solve it.'),
    H('brain', 'The four skills'),
    TBL(['Skill', 'What you do', 'Example: plan a class party'],
      ['<strong>Decomposition</strong>', 'Break the problem into smaller parts', 'Food, music, invitations, clean-up'],
      ['<strong>Pattern recognition</strong>', 'Look for things that repeat or are alike', 'Every guest needs one plate, one cup and one chair'],
      ['<strong>Abstraction</strong>', 'Keep what matters and leave out the rest', 'You need the number of guests, not their shoe sizes'],
      ['<strong>Algorithm</strong>', 'Write clear steps in the right order', '1. Count the guests. 2. Buy the food. 3. …']),
    TOOL('sort', 'ct'),
    H('mail', 'Example: happy or unhappy emails?'),
    P('A shop gets many emails about its shoes. The owner wants to know which emails are happy. You decide to count the positive words in each email.'),
    OL('<strong>Understand it.</strong> What must come out? The word "happy" or "unhappy" for each email.', '<strong>What goes in?</strong> The words of the email, and a list of positive words such as <em>great</em>, <em>love</em> and <em>comfortable</em>.', '<strong>What must be done?</strong> Look at each word. If it is on the list, add 1 to a counter.', '<strong>What repeats?</strong> The same check is done for every word, so we can use a loop.'),
    WORK('A first plan (a high-level algorithm)', '1. Set the counter to 0', '2. Repeat for every word in the email', '&nbsp;&nbsp;&nbsp;If the word is on the positive list, add 1 to the counter', '3. If the counter is more than 2, say "happy". Otherwise say "unhappy"'),
    H('refresh-cw', 'Test it, then improve it'),
    P('Test your algorithm on paper first. Try this email: "I love these shoes. They are great and comfortable." The counter goes to 3, so the answer is "happy". Now try: "Not great. I do not love them, and they are not comfortable." The counter is also 3! Our algorithm needs to be improved, because it does not notice the word <em>not</em>.'),
    TIP('Remember:', 'finding a problem in your plan is a good thing. It is much easier to fix a plan than to fix a finished program.'),
    WRITE(['Explain what decomposition means. Give one example.', 2, 'Decomposition means breaking a problem into smaller parts ✓. For example, making a game can be split into drawing the characters, moving them and keeping score ✓.'], ['Write an algorithm of at least four steps to brush your teeth.', 4, 'Any four clear steps in the right order, for example: 1. Wet the toothbrush ✓. 2. Put toothpaste on it ✓. 3. Brush for two minutes ✓. 4. Rinse your mouth and the brush ✓.']),
  ], [
    ['What is an algorithm?', 'Clear steps in the right order to solve a problem', 'A robot that can solve a problem by itself', 'A list of all the mistakes in a program', 'An algorithm is a set of clear, ordered steps. A recipe is an algorithm too.'],
    ['Lerato splits "make a game" into characters, movement and scoring. Which skill is this?', 'Decomposition', 'Abstraction', 'Pattern recognition', 'She breaks a big problem into smaller parts.'],
    ['A bus map leaves out trees and houses. Which skill is this?', 'Abstraction', 'Decomposition', 'Debugging', 'The map keeps only what the traveller needs.'],
    ['Why do we test an algorithm before we write the code?', 'It is easier to fix a plan than a finished program', 'A computer cannot run code that was not tested', 'Testing makes the program run faster', 'You find mistakes early, when they are easy to change.'],
    ['Which of these is the <strong>output</strong> of the email program?', 'The word "happy" or "unhappy"', 'The words of the email', 'The list of positive words', 'The output is the answer that comes out. The other two go in.'],
  ]);

  L(1, 'Your First Block Programs', 'Sequence, input, output and working with numbers', [
    P('In block coding you build a program by joining blocks. The computer runs them one by one, from top to bottom. This order is called a <em>sequence</em>.'),
    H('layers', 'Three kinds of blocks you will use often'),
    TBL(['Block', 'What it does'], ['<strong>ask</strong> … and wait', 'Gets input from the user and keeps it in <strong>answer</strong>'], ['<strong>set</strong> variable to …', 'Stores a value so that you can use it later'], ['<strong>say</strong> …', 'Shows output on the screen']),
    H('calculator', 'Operators do the work'),
    TBL(['Operator', 'Meaning', 'Example'], ['+ − × ÷', 'Add, subtract, multiply, divide', '23 ÷ 5 = 4.6'], ['<strong>floor</strong>', 'Round down to a whole number', 'floor of 4.6 = 4'], ['<strong>mod</strong>', 'The remainder after dividing', '23 mod 5 = 3'], ['<strong>join</strong>', 'Put pieces of text together', 'join "Hello " "Sam" = Hello Sam'], ['= &gt; &lt;', 'Compare. The answer is true or false', '7 &gt; 5 is true']),
    P('Many people find <strong>mod</strong> strange at first. Think of sharing: if 5 learners share 23 apples, each one gets 4 and there are <strong>3 left over</strong>. That is 23 mod 5.'),
    TOOL('code', 'apples'),
    TIP('Try this:', 'use 20 apples and 5 learners. What is left over? What does it tell you when the answer to <strong>mod</strong> is 0?'),
    WRITE(['What is the value of 17 mod 4? Show how you know.', 2, '17 ÷ 4 = 4 groups, because 4 × 4 = 16 ✓. 17 − 16 = 1, so 17 mod 4 = 1 ✓.'], ['Why does the order of the blocks matter? Use the apples program in your answer.', 2, 'The computer runs the blocks from top to bottom ✓. If it divides before it asks for the numbers, it has no correct values to work with ✓.']),
  ], [
    ['What is 14 mod 4?', '2', '3', '3.5', '4 goes into 14 three times (12), and 2 is left over.'],
    ['Which block gets input from the user?', 'ask', 'say', 'join', 'The ask block waits for the user to type, and stores it in answer.'],
    ['A number mod 2 gives 0. What do you know about the number?', 'It is even', 'It is odd', 'It is a prime number', 'It can be divided by 2 with nothing left over.'],
    ['What does <strong>join "Term " 1</strong> give?', 'Term 1', 'Term + 1', 'It is an error', 'The join operator puts the two pieces next to each other.'],
    ['In which order do blocks in a sequence run?', 'From top to bottom', 'The shortest block first', 'All at the same time', 'The order you build them in is the order they run in.'],
  ]);

  L(1, 'Variables', 'A named box that holds one value at a time', [
    P('A <em>variable</em> is a named place in memory that stores a value. The value can change while the program runs, for example your score in a game.'),
    H('box', 'Two blocks, two different jobs'),
    TBL(['Block', 'What happens', 'If score is 10'], ['<strong>set</strong> score to 5', 'The old value is thrown away. The new value takes its place.', 'score is now 5'], ['<strong>change</strong> score by 5', 'The number is added to the old value.', 'score is now 15']),
    TOOL('code', 'assign'),
    H('alert-circle', 'Three mistakes that many people make'),
    UL('<strong>"The variable remembers both values."</strong> No. It holds only one value at a time. The last one wins.', '<strong>"say number shows the word number."</strong> No. It shows the <em>value</em> in the variable. If you put the word in quotation marks, it shows the word.', '<strong>"It starts at 0 by itself."</strong> Do not count on it. In block coding the variable still has its value from the last time you ran the program. Set it at the start.'),
    H('tag', 'Good names'),
    P('Choose a name that tells you what is inside: <span class="key-term">price</span>, <span class="key-term">livesLeft</span> or <span class="key-term">teamA</span>. Names such as <em>x</em> or <em>thing2</em> make a program hard to read.'),
    WRITE(['A program does this: set a to 4, set b to a, set a to 9. What are the values of a and b at the end?', 2, 'a is 9 ✓ and b is still 4 ✓. When b was set, it got a copy of the value that a had at that moment.'], ['Explain the difference between <strong>set lives to 1</strong> and <strong>change lives by 1</strong>.', 2, 'Set replaces the value, so lives becomes 1 ✓. Change adds 1 to the value that lives already has ✓.']),
  ], [
    ['score is 8. The next block is <strong>set score to 3</strong>. What is score now?', '3', '11', '8 and 3', 'Set replaces the old value.'],
    ['lives is 3. The next block is <strong>change lives by −1</strong>. What is lives now?', '2', '−1', '4', 'Change adds to the old value, and 3 + (−1) = 2.'],
    ['Which is the best variable name for the number of apples left over?', 'applesLeft', 'a2', 'number', 'A good name tells the reader what is stored in it.'],
    ['age is 12. What does <strong>say age</strong> show?', '12', 'age', 'say 12', 'The program shows the value of the variable, not its name.'],
    ['Why should you set a score to 0 at the start of a game?', 'It may still have the score of the last game', 'A variable cannot be used in a loop otherwise', 'It makes the score count twice as fast', 'Variables can keep their old values between runs.'],
  ]);

  L(1, 'Making Decisions', 'if, else and tests that are true or false', [
    P('Programs become interesting when they can choose. An <strong>if</strong> block asks a question with only two possible answers: <em>true</em> or <em>false</em>. This question is called a <em>condition</em>.'),
    H('git-branch', 'if … else'),
    UL('If the condition is <strong>true</strong>, the blocks under <strong>if</strong> run.', 'If it is <strong>false</strong>, the blocks under <strong>else</strong> run.', 'Only one of the two paths runs, never both.'),
    TOOL('code', 'oddeven'),
    H('combine', 'Join two conditions'),
    TBL(['Operator', 'True when', 'Example'], ['<strong>and</strong>', 'Both parts are true', 'tall enough <strong>and</strong> has a ticket'], ['<strong>or</strong>', 'At least one part is true', 'it is Saturday <strong>or</strong> it is Sunday'], ['<strong>not</strong>', 'The part is false', '<strong>not</strong> raining']),
    TOOL('code', 'ride'),
    WARN('Watch the edges.', 'You need to be <strong>at least 130 cm</strong>, so someone of exactly 130 cm may ride. The test <strong>height &gt; 129</strong> works for whole numbers. The test <strong>height &gt; 130</strong> would send that person away. Always test the number on the edge.'),
    WRITE(['Write the condition for "the learner is 12 or older AND is in Grade 7".', 2, 'age &gt; 11 ✓ and grade = 7 ✓'], ['A program says "Pass" if mark &gt; 50. Lindi gets exactly 50, which is a pass. What is wrong, and how do you fix it?', 2, '50 &gt; 50 is false, so the program says Lindi did not pass ✓. Change the test to mark &gt; 49 ✓ (or: mark &gt; 50 or mark = 50).']),
  ], [
    ['Which condition is true when temperature is 31?', 'temperature &gt; 30', 'temperature &lt; 30', 'temperature = 30', '31 is more than 30.'],
    ['When is <strong>A and B</strong> true?', 'Only when both are true', 'When at least one is true', 'Only when both are false', 'And needs both parts to be true.'],
    ['The condition of an if … else block is false. What runs?', 'Only the blocks under else', 'Only the blocks under if', 'The blocks under if and else', 'False sends the program to the else part.'],
    ['Entry is free for children younger than 6. Which test is correct?', 'age &lt; 6', 'age &gt; 6', 'age = 6', 'Younger than 6 means that age is less than 6.'],
    ['It is Sunday. Is "it is Saturday or it is Sunday" true?', 'Yes, because one part is true', 'No, because both parts must be true', 'No, because the first part is false', 'Or needs only one true part.'],
  ]);

  L(1, 'Loops and Shape Patterns', 'Let the computer repeat, and discover the 360° rule', [
    P('To draw a square you move and turn, move and turn, move and turn, move and turn. A <em>loop</em> lets you write those two steps once and repeat them four times.'),
    H('repeat', 'Two kinds of loops'),
    TBL(['Block', 'How long it repeats', 'Use it for'], ['<strong>repeat 10</strong>', 'A fixed number of times', 'Drawing a shape or counting to 10'], ['<strong>forever</strong>', 'Until the program stops', 'A game character that follows the mouse']),
    H('hexagon', 'Look for the pattern'),
    P('Use the pen tool to find the turn angle for each shape. Fill in the table in your book before you read on.'),
    TOOL('pen'),
    TBL(['Shape', 'Sides', 'Turn angle', 'Sides × angle'], ['Square', '4', '90°', '360°'], ['Pentagon', '5', '72°', '360°'], ['Hexagon', '6', '60°', '360°'], ['Heptagon', '7', '51.4° (rounded)', '360°'], ['Octagon', '8', '45°', '360°']),
    INFO('The rule:', 'the pen always turns right round once, so <strong>turn angle = 360 ÷ number of sides</strong>. More sides mean a smaller turn, and the shape looks more and more like a circle.'),
    WRITE(['You want to draw a shape with 10 equal sides. Which numbers do you use in the repeat block and in the turn block?', 2, 'Repeat 10 ✓. Turn 360 ÷ 10 = 36 degrees ✓.'], ['Describe what happens to the turn angle when the number of sides doubles.', 1, 'The turn angle halves, for example from 90° for 4 sides to 45° for 8 sides ✓.']),
  ], [
    ['What turn angle draws a regular pentagon (5 sides)?', '72°', '60°', '108°', '360 ÷ 5 = 72. The 108° is the angle inside the shape, not the turn.'],
    ['A loop does <strong>move 50</strong> and <strong>turn 45°</strong>. How many times must it repeat to close the shape?', '8', '4', '45', '360 ÷ 45 = 8, so it is an octagon.'],
    ['What is the main reason to use a loop?', 'You write repeated steps only once', 'The program can then make choices', 'Variables can only change in a loop', 'A loop repeats blocks, so the code is shorter and easier to change.'],
    ['Which loop suits a character that must follow the mouse during the whole game?', 'forever', 'repeat 1', 'repeat 10', 'It must keep going until the program stops.'],
    ['What happens to the turn angle as a shape gets more sides?', 'It gets smaller', 'It gets bigger', 'It stays the same', 'The same 360° is shared between more corners.'],
  ]);

  L(1, 'Trace Tables and Debugging', 'Find mistakes by following the program step by step', [
    P('A mistake in a program is called a <em>bug</em>. Finding and fixing it is called <em>debugging</em>. Good programmers do not guess. They follow the program one step at a time.'),
    H('table', 'What is a trace table?'),
    P('A trace table has a column for each variable. Every time a block runs, you write down the new values. Soon you see exactly where the values go wrong.'),
    WORK('Trace: set number to 0, then repeat 3 times: say number, change number by 1', 'Start: number = 0', 'Loop 1: says 0, then number = 1', 'Loop 2: says 1, then number = 2', 'Loop 3: says 2, then number = 3'),
    P('It says 0, 1, 2. If you wanted 1, 2, 3, you have found a bug.'),
    TOOL('code', 'bugCount'),
    H('scale', 'More than one way to fix it'),
    P('Two of the fixes work. Which one is better? Starting at 1 is easier to read, because the program then says what we mean: "start at 1". When two solutions both work, choose the one that is clearer and shorter.'),
    TIP('Four steps to debug:', '1. Say what <strong>should</strong> happen. 2. Say what <strong>does</strong> happen. 3. Trace the program until the two are different. 4. Change <strong>one</strong> thing and test again.'),
    WRITE(['What is a trace table used for?', 2, 'It records the value of each variable after every step ✓, so that you can see where a program goes wrong ✓.'], ['Trace this program and write down what it says: set total to 0; set n to 1; repeat 4: change total by n, change n by 1; say total.', 4, 'After loop 1: total 1, n 2 ✓. After loop 2: total 3, n 3 ✓. After loop 3: total 6, n 4 ✓. After loop 4: total 10, so it says 10 ✓.']),
  ], [
    ['What is a bug?', 'A mistake in a program', 'A test for a program', 'A loop that repeats', 'Debugging means finding and fixing mistakes.'],
    ['What goes into the columns of a trace table?', 'The values of the variables', 'The names of the programmers', 'The colours of the blocks', 'You write down each new value as the program runs.'],
    ['set n to 2; repeat 3: change n by 2. What is n at the end?', '8', '6', '12', '2 + 2 + 2 + 2 = 8. The loop adds 2 three times.'],
    ['Why should you change only one thing at a time when you debug?', 'So that you know which change fixed it', 'A program can only be changed once a day', 'More changes always add more variables', 'If you change three things, you cannot tell which one helped.'],
    ['Two programs both give the right answer. Which one is better?', 'The one that is shorter and easier to read', 'The one that uses the most blocks', 'The one that was written first', 'Clear code is easier to check and to change later.'],
  ]);

  L(2, 'What Is a Robot?', 'Sense, decide and act', [
    P('A <em>robot</em> is a machine that can <strong>sense</strong> what is happening around it, <strong>decide</strong> what to do by following a program, and then <strong>act</strong> by itself.'),
    TOOL('flow', 'robot'),
    H('puzzle', 'The four things a robot needs'),
    TBL(['Part', 'Job', 'Like your body'], ['<strong>Sensors</strong>', 'Bring information in', 'Eyes, ears and skin'], ['<strong>Controller</strong>', 'Runs the program and decides', 'Brain'], ['<strong>Actuators</strong>', 'Do something: move, light up or make sound', 'Muscles and voice'], ['<strong>Power source</strong>', 'Gives energy to all the parts', 'The food you eat']),
    TOOL('sort', 'robot'),
    H('history', 'How robots have changed'),
    UL('<strong>Early robots</strong> did one job in the same way again and again, for example lifting hot metal in a factory in the 1960s.', '<strong>Robots with sensors</strong> could react. A robot could stop when it touched something.', '<strong>Robots with artificial intelligence (AI)</strong> can learn from examples. A delivery robot can recognise people, dogs and steps, and plan a way round them.'),
    INFO('Is every robot intelligent?', 'No. A robot that follows fixed steps is still a robot. AI is a kind of software that some robots use, and AI also works without a robot, for example in a translation app.'),
    WRITE(['Name the four main parts of a robot.', 4, 'Sensors ✓, a controller ✓, actuators ✓ and a power source ✓.'], ['Is an automatic door at a shop a robot? Give a reason.', 2, 'It works like a simple robot ✓, because it senses a person, decides and then opens the door by itself ✓. (You may also say that it is not a full robot because it can only do one small job. Your reason must be about sensing, deciding and acting.)']),
  ], [
    ['Which three things does a robot do?', 'Sense, decide and act', 'Print, save and copy', 'Read, write and draw', 'It takes information in, runs its program and does something.'],
    ['Which part of a robot is most like your brain?', 'The controller', 'The sensor', 'The actuator', 'The controller runs the program and makes the decisions.'],
    ['Why is a remote-controlled car not a robot?', 'A person makes all its decisions', 'It is too small to be a robot', 'It uses batteries for its power', 'A robot decides for itself by following its program.'],
    ['What do actuators do?', 'They make something happen in the world', 'They measure what is happening nearby', 'They store the program of the robot', 'Motors, lights and buzzers are actuators.'],
    ['Which sentence about AI and robots is true?', 'Some robots use AI, but not all of them', 'Every robot must use AI to work', 'AI can only work inside a robot', 'A robot can follow fixed steps, and AI can run in an app without a robot.'],
  ]);

  L(2, 'Types of Robots', 'From factory arms to chatbots', [
    P('Robots do not all look like people. In fact, very few of them do. A robot has the shape that suits its job.'),
    H('bot', 'Four groups to know'),
    TBL(['Type', 'What it does', 'Example'], ['<strong>Industrial</strong>', 'Does heavy or repeated work in a factory', 'An arm that welds cars'], ['<strong>Service</strong>', 'Helps people at work, at home or in a hospital', 'A trolley that brings medicine to a ward'], ['<strong>Educational</strong>', 'Helps you learn to code and build', 'A floor robot or a micro:bit project'], ['<strong>Virtual (chatbot)</strong>', 'Works only in software and talks to people', 'The chat helper on a website']),
    TOOL('sort', 'bots'),
    H('message-circle', 'Is a chatbot really a robot?'),
    P('A chatbot has no motors and no body, so it cannot act on the physical world. We call it a <em>virtual robot</em>, because it still takes input (your message), decides on an answer and gives output (its reply).'),
    H('hotel', 'A closer look: robots in hotels and hospitals'),
    UL('A <strong>hotel</strong> robot can bring towels to a room. It uses sensors so that it does not bump into guests.', 'A <strong>hospital</strong> robot can clean a room with ultraviolet light, which kills germs. People must stay outside while it works, because this light can hurt eyes and skin.', 'A <strong>surgical</strong> robot does not work alone. A doctor controls it, and it makes the doctor\'s movements very small and steady.'),
    WRITE(['Give one difference between a service robot and a chatbot.', 2, 'A service robot has a body and can move or carry things ✓. A chatbot is only software and gives its answers as text or speech ✓.'], ['Choose a job at your school that a robot could do. Name the type of robot, one sensor and one actuator it needs.', 3, 'For example: a robot that picks up litter is a service robot ✓. It needs a distance sensor to find its way ✓ and motors to move ✓.']),
  ], [
    ['What type of robot packs boxes in a factory all day?', 'Industrial', 'Educational', 'Virtual', 'Industrial robots do repeated work in factories.'],
    ['What does a chatbot not have?', 'A physical body', 'Input', 'Output', 'It has input and output, but it exists only as software.'],
    ['Which robot is a service robot?', 'One that brings food to hotel rooms', 'One that paints new cars in a factory', 'One that learners build to learn coding', 'Service robots do something helpful for people.'],
    ['Why do robots have so many different shapes?', 'Each shape suits the job it must do', 'Robots are not allowed to look alike', 'The shape decides how clever it is', 'An arm is good for welding, and wheels are good for carrying.'],
    ['Who makes the decisions during an operation with a surgical robot?', 'The doctor who controls it', 'The robot by itself', 'The patient', 'The robot makes the movements of the doctor smaller and steadier.'],
  ]);

  L(2, 'Parts of a Robot', 'Buttons, switches, LEDs, buzzers, motors and batteries', [
    P('Here are the electronic parts you will use most in Grade 7. Choose each one and find out whether it brings information <strong>in</strong> or makes something happen.'),
    TOOL('parts', 'button switch resistor led buzzer motor battery'),
    H('git-compare', 'Push button or slide switch?'),
    P('A push button joins the circuit only <strong>while you press it</strong>, like a doorbell. A slide switch <strong>stays</strong> on or off, like a light switch.'),
    TOOL('sort', 'parts'),
    H('shield', 'Why an LED needs a resistor'),
    P('An LED lets too much current through if nothing holds it back, and then it can burn out. A resistor in the same loop limits the current. The LED also works in only one direction: the <strong>long leg goes to positive</strong>.'),
    WARN('Work safely:', 'use only batteries or a USB cable for your projects, never a wall plug. Never join the two ends of a battery with a wire. The wire can get hot enough to burn you.'),
    H('cable', 'Joining the parts'),
    P('In Grade 7 you use <em>crocodile clips</em>: small clips on wires that grip the big holes of a microcontroller or the leg of a part. Nothing needs to be soldered. Check that the clips do not touch each other.'),
    TRY(['Build a light circuit in the simulator', 'model-mage-circuits.html?tutorial=addingLight']),
    WRITE(['Give the purpose of (a) a buzzer and (b) a resistor.', 2, '(a) A buzzer gives a warning or a message with sound ✓. (b) A resistor limits the current, which protects parts such as an LED ✓.'], ['An LED does not light up. The battery is full. Give two things to check.', 2, 'Any two: is the LED the right way round ✓, is every clip making good contact ✓, is the circuit a complete loop, is the switch on?']),
  ], [
    ['Which part gives light?', 'LED', 'Resistor', 'Buzzer', 'LED stands for light-emitting diode.'],
    ['What is the purpose of a resistor?', 'To limit the current in a circuit', 'To store energy for the circuit', 'To switch the circuit on and off', 'It protects parts such as LEDs from too much current.'],
    ['Which one stays on after you let go?', 'A slide switch', 'A push button', 'Neither of them', 'A push button only works while you press it.'],
    ['Which part would you use to turn the wheels of a robot car?', 'DC motor', 'LED', 'Push button', 'A DC motor spins when current flows through it.'],
    ['The long leg of an LED must connect to …', 'the positive side', 'the negative side', 'either side', 'An LED lets current through in only one direction.'],
  ]);

  L(2, 'Meet the micro:bit', 'Events, icons and a game of rock, paper, scissors', [
    P('The <em>micro:bit</em> is a small computer that fits in your hand. It is called a <em>microcontroller</em>. You write a program with blocks on a computer, tablet or phone, and then send it to the micro:bit.'),
    H('cpu', 'What is on the board?'),
    TBL(['Input', 'Output'], ['Buttons A and B', '25 small red LEDs that form a screen'], ['Movement sensor (it feels a shake or a tilt)', 'Speaker (on the newer version 2)'], ['Light and temperature sensors', 'Radio, to talk to another micro:bit'], ['Touch logo and microphone (version 2)', 'Pins 0, 1 and 2 for clips to other parts']),
    H('zap', 'Events'),
    P('A micro:bit program waits for something to happen. This is called an <em>event</em>, for example <strong>on button A pressed</strong> or <strong>on shake</strong>. The blocks inside the event run each time it happens.'),
    H('dices', 'Rock, paper, scissors'),
    P('The program picks a random number: 0, 1 or 2. Each number stands for one shape. Then <strong>if … else if … else</strong> shows the right icon.'),
    TOOL('bit', 'rps'),
    H('trophy', 'Make it better'),
    UL('Add a variable <strong>wins</strong> and use button A to add 1 when you win.', 'If wins = 3, play a sound and show the message "You win!".', 'Then set wins back to 0 for the next game.'),
    H('activity', 'Project: the steady-hand game'),
    P('Bend a piece of thick wire into a wavy path. Make a loop on a stick that fits round it. Clip the path to <strong>pin 1</strong> and the loop to <strong>GND</strong>. When the loop touches the path, the circuit closes and the event <strong>on pin P1 pressed</strong> runs. Use it to count the touches and sound a beep. The player with the fewest touches wins.'),
    WRITE(['What is an event? Give one example from the micro:bit.', 2, 'An event is something that happens and makes blocks run ✓, for example when button A is pressed ✓ (or: on shake, on logo pressed).'], ['In the rock, paper, scissors game, why does the program pick a number from 0 to 2 and not from 0 to 3?', 2, 'There are three shapes ✓ and 0, 1 and 2 are three numbers ✓. With 3 as well, there would be four numbers.']),
  ], [
    ['What is a micro:bit?', 'A small computer called a microcontroller', 'A battery that powers small robots', 'A game that you download on a phone', 'It has a processor, memory, sensors and pins on one small board.'],
    ['Which of these is an event?', 'on shake', 'show number 5', 'set wins to 0', 'An event starts blocks when something happens.'],
    ['Which part of the micro:bit is an output?', 'The 25 LEDs', 'Button A', 'The movement sensor', 'The LEDs show information. The other two bring information in.'],
    ['<strong>pick random 0 to 2</strong> can give how many different numbers?', '3', '2', '4', 'It can give 0, 1 or 2.'],
    ['In the steady-hand game, what closes the circuit?', 'The loop touching the wire path', 'The player pressing button A', 'The micro:bit being shaken', 'When metal touches metal, current can flow from pin 1 to GND.'],
  ]);

  L(3, 'From Data to Decisions', 'What information technology is for', [
    P('<em>Information technology</em> (IT) means using computers to collect, store, work with and share data. Its main purpose is to help people make good decisions.'),
    H('arrow-right', 'Data → processing → information → decision'),
    TBL(['Step', 'Meaning', 'Example: the school tuck shop'], ['<strong>Data</strong>', 'Raw facts', 'Mon 34 pies, Tue 31, Wed 30, Thu 36, Fri 62'], ['<strong>Processing</strong>', 'Working with the data', 'Add, compare and draw a graph'], ['<strong>Information</strong>', 'Data that now means something', 'Fridays sell almost twice as many pies'], ['<strong>Decision</strong>', 'Choosing what to do', 'Order more pies for Fridays']),
    TOOL('sort', 'data'),
    H('bar-chart-3', 'Statistics help us decide'),
    P('Statistics such as the <strong>average</strong> turn a long list into one useful number. The tuck shop sold 34 + 31 + 30 + 36 + 62 = 193 pies in 5 days. That is an average of 193 ÷ 5 = 38.6 pies a day.'),
    WARN('Be careful:', 'an average can hide things. If you order 39 pies every day, you waste pies from Monday to Thursday and run out on Friday.'),
    H('gamepad-2', 'Simulations: try it before you do it'),
    P('A <em>simulation</em> is a computer model of something real. You can change one thing and see what may happen, without any danger or cost. Pilots practise in flight simulators. A shop owner can test a new price in a spreadsheet first.'),
    WRITE(['Explain the difference between data and information. Use the marks of your class as an example.', 4, 'Data are raw facts that have not been worked with ✓, for example a list of all the marks ✓. Information is data that has been processed so that it means something ✓, for example "the class average went up by 5%" ✓.'], ['Give one advantage of using a simulation to train pilots.', 1, 'They can practise dangerous situations without getting hurt or damaging a plane ✓.']),
  ], [
    ['Which one is information?', 'Fridays are our busiest day', '34, 31, 30, 36, 62', 'A list of all the pies sold', 'It is the result of comparing the numbers, and it helps you to decide.'],
    ['What turns data into information?', 'Processing', 'Printing', 'Deleting', 'Processing means working with the data, for example by adding or sorting.'],
    ['What is the average of 4, 6 and 11?', '7', '6', '21', '4 + 6 + 11 = 21, and 21 ÷ 3 = 7.'],
    ['What is a simulation?', 'A computer model of something real', 'A photo of something real', 'A list of facts about something real', 'You can change things in the model and see what may happen.'],
    ['What is the main purpose of IT?', 'To help people make good decisions', 'To replace every person at work', 'To make computers more expensive', 'IT turns data into information that people can use.'],
  ]);

  L(3, 'Inside a Computer', 'Devices, input, processing, output and storage', [
    P('A <em>computing device</em> takes in data, works with it by following instructions, and gives a result. Computers come in many shapes.'),
    H('monitor-smartphone', 'Kinds of computing devices'),
    TBL(['Device', 'Good for'], ['Desktop or all-in-one', 'Working at one place. In an all-in-one the computer is built into the screen'], ['Laptop or hybrid', 'Working anywhere. A hybrid can also be used as a tablet'], ['Tablet or smartphone', 'Touch, photos and messages'], ['Wearable, such as a smartwatch', 'Counting steps and measuring your heart rate'], ['Server', 'Sharing files and websites with many people, day and night'], ['Embedded computer', 'A computer inside another machine, for example in a microwave or a car']),
    H('workflow', 'What happens when you press a key?'),
    TOOL('flow', 'cpu'),
    H('hard-drive', 'RAM and storage are not the same'),
    TBL(['', 'RAM', 'Storage (SSD, hard disk, SD card, flash drive)'], ['What it keeps', 'What you are busy with now', 'Files and programs that you saved'], ['When the power goes off', 'Everything is lost', 'Everything stays'], ['Speed', 'Very fast', 'Slower'], ['Like', 'The top of your desk', 'The cupboard']),
    TIP('This is why you must save.', 'Until you save, your work is only in RAM. If the power fails, it is gone.'),
    TOOL('sort', 'ipo'),
    INFO('Computer or robot?', 'Both follow programs. A robot also has actuators, so it can do something in the physical world. A robot always has a computer inside it, but a computer is not always part of a robot.'),
    WRITE(['Name one input device, one output device and one storage device.', 3, 'For example: keyboard ✓, screen ✓ and SSD ✓.'], ['Thabo types for an hour without saving. Then the power goes off. Explain why his work is lost.', 2, 'His work was only in RAM ✓, and RAM loses everything when the power goes off ✓.']),
  ], [
    ['Which part carries out the instructions of a program?', 'CPU', 'RAM', 'SSD', 'The CPU (central processing unit) is the processor.'],
    ['What happens to the contents of RAM when the power goes off?', 'They are lost', 'They are printed', 'They move to the CPU', 'RAM is temporary memory.'],
    ['Which one is a storage device?', 'Flash drive', 'Microphone', 'Monitor', 'It keeps files even without power.'],
    ['What do we call a computer inside a washing machine?', 'An embedded computer', 'A server computer', 'A hybrid computer', 'It is built into another machine to do one job.'],
    ['Which list is in the correct order?', 'Input, processing, output', 'Output, input, processing', 'Processing, output, input', 'Data goes in, is worked with, and the result comes out.'],
  ]);

  L(3, 'Files and Folders', 'Names, extensions and paths that make sense', [
    P('Everything you save is a <em>file</em>: an essay, a photo or a program. A <em>folder</em> holds files and other folders. Good folders save you time every day.'),
    H('folder-tree', 'A folder tree'),
    '<div class="file-tree"><div class="file-row">📁 Documents</div><div class="file-row" style="padding-left:22px">📁 Grade 7</div><div class="file-row" style="padding-left:44px">📁 Coding</div><div class="file-row" style="padding-left:66px">📄 shapes-game-v1.sb3</div><div class="file-row" style="padding-left:66px">📄 shapes-game-v2.sb3</div><div class="file-row" style="padding-left:44px">📁 History</div><div class="file-row" style="padding-left:66px">📄 mali-essay.docx</div></div>\n',
    P('The <em>path</em> is the address of a file. It lists every folder on the way: <span class="key-term">Documents\\Grade 7\\History\\mali-essay.docx</span>.'),
    H('tag', 'Good file names'),
    UL('Say what is inside: <strong>mali-essay</strong>, not <strong>Document1</strong>.', 'Add a version or a date if you need it: <strong>shapes-game-v2</strong>.', 'Do not use the characters <strong>\\ / : * ? " &lt; &gt; |</strong>. Windows does not allow them in a name.'),
    H('file-type', 'The extension'),
    P('The letters after the last dot are the <em>extension</em>. They tell the computer what kind of file it is, and which program can open it.'),
    TOOL('sort', 'ext'),
    WARN('Changing the extension does not change the file.', 'If you rename photo.jpg to photo.mp3, it does not become music. It only confuses the computer.'),
    WRITE(['What is the difference between a file and a folder?', 2, 'A file holds data such as text or a picture ✓. A folder is used to organise files and other folders ✓.'], ['Write a good file name for the second version of your Natural Sciences project on volcanoes.', 1, 'For example: ns-volcanoes-v2 ✓']),
  ], [
    ['What does a file extension tell the computer?', 'What kind of file it is', 'Who made the file', 'How old the file is', 'It also helps the computer to choose the right program.'],
    ['Which file is a picture?', 'beach.png', 'beach.docx', 'beach.mp3', 'png and jpg are common picture files.'],
    ['Which is the best name for a file?', 'grade7-maths-homework-3', 'Document1', 'stuff', 'It tells you what is inside without opening it.'],
    ['What is a path?', 'The address that shows where a file is stored', 'The program that opens a certain file', 'The size that a file takes up on the disk', 'It lists the folders that lead to the file.'],
    ['What happens if you rename song.mp3 to song.jpg?', 'It is still sound, but may not open', 'It turns into a picture of the song', 'It is deleted from the computer', 'The name changes, but the data inside stays the same.'],
  ]);

  /* ═══ TERM 2 ═══ */
  L(4, 'Number Patterns and Growing Shapes', 'Find the rule, then let the program use it', [
    P('A pattern helps you to <strong>predict</strong>. When you can describe the pattern with a rule that works for any number, you have made a <em>generalisation</em>.'),
    H('grid-3x3', 'Tiles in a square'),
    TOOL('squares'),
    TBL(['Figure (n)', '1', '2', '3', '4', '5', 'n'], ['Tiles', '1', '4', '9', '16', '25', '<strong>n × n = n²</strong>']),
    P('You do not have to draw figure 50 to know that it has 50 × 50 = 2 500 tiles. That is the power of a rule.'),
    WORK('An algorithm that uses the rule', '1. Ask for the number of rows', '2. Set tiles to rows × rows', '3. Say tiles'),
    H('trending-up', 'Lines that grow'),
    P('In a spiral each line is a little longer than the one before. The loop stays the same, but a <strong>variable</strong> changes each time. In the tool below, choose <strong>Square spiral</strong>, and then change <strong>Grow each time</strong> and the turn angle.'),
    TOOL('pen'),
    TIP('Look closely:', 'what happens if you turn 91° and not 90°? A very small change in the rule can make a big change in the pattern.'),
    WRITE(['Look at the pattern 3, 7, 11, 15, … Describe the rule and give the next two numbers.', 3, 'Add 4 each time ✓. The next numbers are 19 ✓ and 23 ✓.'], ['A pattern of tables: 1 table seats 4 people, 2 tables seat 6, 3 tables seat 8. How many people can sit at 10 tables? Give the rule.', 3, 'Each extra table adds 2 seats ✓. The rule is number of tables × 2 + 2 ✓. For 10 tables: 10 × 2 + 2 = 22 people ✓.']),
  ], [
    ['How many tiles are in a square pattern with 12 rows of 12?', '144', '24', '48', '12 × 12 = 144.'],
    ['What is the next number: 2, 5, 8, 11, …?', '14', '13', '15', 'The rule is to add 3 each time.'],
    ['What is a generalisation?', 'A rule that works for any number', 'A guess about the next number', 'A drawing of the first figure', 'It describes the whole pattern, not only the next step.'],
    ['What makes a square spiral different from a square?', 'The move gets longer each time', 'The turn gets bigger each time', 'The loop runs only once', 'The turn stays 90°, but the length of each line grows.'],
    ['Figure 6 of the square pattern has 36 tiles. How many tiles must you add to make figure 7?', '13', '7', '12', '7 × 7 = 49, and 49 − 36 = 13.'],
  ]);

  L(4, 'Reading Code and Fixing Odd or Even', 'Say what a program does, then find what is wrong', [
    P('Programmers read code much more often than they write it. A good reader can say what a whole program is <strong>for</strong>, not only what each block does.'),
    H('book-open', 'Explain it in one sentence'),
    P('Too much detail: "It asks for a number, sets number to the answer, sets count to 1, repeats …". Better: <strong>"It shows the multiples of a number."</strong> Step through this program and check that the sentence is right.'),
    TOOL('code', 'table'),
    H('bug', 'Debug: odd or even'),
    P('This program should tell odd and even numbers apart, but it is often wrong. Test it with <strong>8</strong>. Then test it with <strong>2</strong>. Why is 2 correct?'),
    TOOL('code', 'bugOdd'),
    INFO('Lucky answers:', 'the wrong program gives the right answer for <strong>every odd number</strong>. If you test only one number, you can miss a bug. Test different kinds of values: odd, even, zero and a large number.'),
    H('list-checks', 'Kinds of coding questions'),
    UL('<strong>Read:</strong> what does this program do?', '<strong>Trace:</strong> what are the values after each step?', '<strong>Complete:</strong> which block is missing?', '<strong>Translate:</strong> turn an algorithm into blocks.', '<strong>Extend:</strong> add something new.', '<strong>Debug:</strong> find the mistake and fix it.', '<strong>Create:</strong> write your own solution.'),
    WRITE(['Which block tests whether a number can be divided by 5 with nothing left over?', 2, 'if number mod 5 ✓ = 0 ✓'], ['Give three good test values for a program that says whether a number is positive, negative or zero. Say why you chose them.', 3, 'For example: 7 to test positive ✓, −7 to test negative ✓ and 0 to test the value on the edge ✓.']),
  ], [
    ['Which test is true for every even number?', 'number mod 2 = 0', 'number ÷ 2 = 0', 'number mod 2 = 1', 'An even number has no remainder when you divide it by 2.'],
    ['Why must you test a program with more than one value?', 'A wrong program can still be right sometimes', 'The first value is never used by the program', 'A program works only after three tests', 'One lucky answer does not prove that the program is correct.'],
    ['Which sentence describes the purpose of a program best?', 'It works out the total price with VAT', 'It has a variable, a loop and a say block', 'It sets a variable to 0 at the start', 'The purpose is what the program is for.'],
    ['What is 0 mod 2?', '0', '1', '2', '0 can be divided by 2 with nothing left over, so 0 is even.'],
    ['You get an algorithm in words and must build it with blocks. What kind of question is this?', 'Translate', 'Trace', 'Debug', 'You change the algorithm into code.'],
  ]);

  L(4, 'Improving a Program', 'Shorter, clearer and easier to change', [
    P('A program that works is not always finished. Ask: could it be shorter, clearer or easier to change?'),
    H('copy', 'The same thing again and again'),
    P('Suppose you want 6 × 4, and you write it as adding:'),
    WORK('Version 1', 'set answer to 0', 'change answer by 4', 'change answer by 4', 'change answer by 4', 'change answer by 4', 'change answer by 4', 'change answer by 4', 'say answer'),
    WORK('Version 2', 'set answer to 0', 'repeat 6: change answer by 4', 'say answer'),
    WORK('Version 3', 'say 6 × 4'),
    P('All three say 24. Version 3 is the best for this problem. Version 2 shows how to use a loop when there is no single operator that does the job.'),
    H('sliders-horizontal', 'Make it work for any number'),
    P('Version 3 can only work out 6 × 4. If you ask the user for two numbers and store them in variables, the same program works for <strong>any</strong> two numbers.'),
    TOOL('code', 'area'),
    H('check-check', 'Questions to ask about your program'),
    UL('Does it give the right answer for every kind of input?', 'Are there blocks that repeat? Put them in a loop.', 'Are the variable names clear?', 'Are there blocks that do nothing? Take them out.', 'Can another person understand it?'),
    WRITE(['Improve this program: say 5, say 10, say 15, say 20, say 25, say 30. Write your version in words.', 3, 'Set number to 5 ✓. Repeat 6 times ✓: say number, change number by 5 ✓.'], ['Give one reason why a shorter program is not always a better program.', 1, 'It can be harder to read ✓ (or: it may not work for every input).']),
  ], [
    ['The same block appears 20 times in a row. What is the best improvement?', 'Put the block in a repeat loop', 'Give each block a different colour', 'Copy the block another 20 times', 'A loop lets you write it once and change it in one place.'],
    ['How do you make a program work for any two numbers?', 'Ask for them and store them in variables', 'Write a new program for each pair', 'Use only numbers smaller than 10', 'Variables let the same blocks work with different values.'],
    ['repeat 7: change total by 3. What does it add to total?', '21', '10', '37', '7 × 3 = 21.'],
    ['You find a block that does nothing useful. What should you do?', 'Take it out and test the program again', 'Leave it, because it does no harm', 'Move it to the end of the program', 'Useless blocks make a program harder to read. Always test after a change.'],
    ['Which of these is NOT a good reason to improve a working program?', 'To make it harder for others to read', 'To make it easier to change later', 'To make it work for more inputs', 'Good code is clear to other people.'],
  ]);

  L(4, 'Flow Diagrams', 'Draw the path that a program follows', [
    P('A <em>flow diagram</em> (or flowchart) shows an algorithm as shapes and arrows. You can follow it with your finger.'),
    H('shapes', 'The shapes'),
    TBL(['Shape', 'Meaning', 'Example'], ['Rounded box', 'Start or end', 'Start'], ['Slanted box (parallelogram)', 'Input or output', 'Ask for the mark'], ['Rectangle', 'A step to do', 'total = a + b'], ['Diamond', 'A question with the answer yes or no', 'Is mark &gt; 49?'], ['Arrow', 'Where to go next', '']),
    H('library', 'Sort the books'),
    P('A library robot decides on a shelf by asking two questions about each title. Read the title, follow the arrows and choose the shelf.'),
    TOOL('shelf'),
    TIP('Order matters:', 'the title "My Robot Friend" has three words, but the robot never asks the second question, because the first answer was already Yes.'),
    H('code', 'From diagram to blocks'),
    P('Each diamond becomes an <strong>if … else</strong> block. A second diamond on the "No" arrow becomes a second <strong>if</strong> inside the <strong>else</strong>.'),
    WORK('The same plan in words', 'if title contains "Robot" then', '&nbsp;&nbsp;&nbsp;Shelf A', 'else', '&nbsp;&nbsp;&nbsp;if number of words &gt; 3 then Shelf B, else Shelf C'),
    WRITE(['Which shape do you use for a question, and how many arrows leave it?', 2, 'A diamond ✓. Two arrows leave it: one for yes and one for no ✓.'], ['Draw a flow diagram that asks for a mark and shows "Pass" if it is 50 or more, or "Try again" if it is not.', 5, 'Start ✓ → slanted box: ask for mark ✓ → diamond: is mark &gt; 49? ✓ → Yes: slanted box "Pass"; No: slanted box "Try again" ✓ → both arrows go to End ✓.']),
  ], [
    ['Which shape shows a question?', 'Diamond', 'Rectangle', 'Rounded box', 'A diamond has a yes arrow and a no arrow.'],
    ['Which shape shows input or output?', 'Slanted box (parallelogram)', 'Diamond', 'Arrow', 'Data comes in or goes out there.'],
    ['Look at the library diagram. On which shelf does "The Robot" go?', 'Shelf A', 'Shelf B', 'Shelf C', 'The title includes the word Robot, so the first answer is Yes.'],
    ['Which block matches a diamond?', 'if … else', 'repeat', 'say', 'A question with two paths is an if … else.'],
    ['What do the arrows show?', 'The order of the steps', 'The size of the program', 'The values of the variables', 'You follow the arrows from one shape to the next.'],
  ]);

  L(5, 'The Microcontroller: a Robot\'s Brain', 'How a sensor can trigger an action', [
    P('A <em>processor</em> carries out instructions and does calculations. A <em>microcontroller</em> is a small computer on one chip: it has a processor, memory and pins that connect to other parts.'),
    TOOL('parts', 'bit pir button led buzzer motor'),
    H('repeat', 'What does it do all day?'),
    OL('It <strong>reads</strong> the sensors through its input pins.', 'It <strong>follows</strong> your code to decide.', 'It <strong>controls</strong> the actuators through its output pins.', 'It starts again, thousands of times a second.'),
    TOOL('flow', 'robot'),
    H('upload', 'From your computer to the board'),
    P('You write the code on a computer. Then you <em>upload</em> it: the code is copied into the memory of the microcontroller. After that you can unplug the board, connect a battery, and it runs by itself.'),
    TBL(['', 'Laptop', 'Microcontroller'], ['Runs', 'Many programs', 'One program'], ['Has', 'Screen, keyboard and lots of memory', 'Pins and very little memory'], ['Costs', 'Thousands of rand', 'Much less'], ['Good for', 'Writing, browsing, games', 'Controlling one machine']),
    WRITE(['What is the main purpose of a microcontroller in a robot?', 2, 'It runs the program ✓ and uses the information from the sensors to control the actuators ✓.'], ['A heater must go on when it is colder than 18 °C. Name the sensor, the decision and the action.', 3, 'Sensor: temperature sensor ✓. Decision: is the temperature less than 18? ✓ Action: switch the heater on ✓.']),
  ], [
    ['What is a microcontroller?', 'A small computer on one chip', 'A motor that turns very slowly', 'A sensor that measures size', 'It has a processor, memory and pins.'],
    ['What does "upload the code" mean?', 'Copy the program to the board', 'Save the program on the desktop', 'Send the program to a friend', 'After uploading, the board can run without the computer.'],
    ['Which one is read by the microcontroller as input?', 'A sensor', 'A motor', 'A buzzer', 'Sensors bring information in. Motors and buzzers are outputs.'],
    ['Why is a laptop a poor choice for controlling a gate?', 'It costs too much and does far more than needed', 'It cannot follow any instructions', 'It has no processor inside', 'A microcontroller is cheap, small and does one job well.'],
    ['What comes between the sensor and the action?', 'The decision made by the code', 'The battery being charged', 'The upload of a new program', 'Sense, decide, act.'],
  ]);

  L(5, 'Robots and People', 'Advantages, disadvantages and doing the right thing', [
    P('Robots change the way people work and live. Some of these changes are good and some are difficult. A good designer thinks about both <strong>before</strong> building.'),
    H('scale', 'Two sides'),
    TBL(['Advantages', 'Disadvantages'], ['They can do dangerous work, such as going into a mine after a rockfall', 'Some people may lose their jobs'], ['They work day and night without getting tired', 'They cost a lot to buy and repair'], ['They do the same task very precisely every time', 'They cannot easily handle something unexpected'], ['They can help people who are ill or have a disability', 'People may miss human care and contact']),
    INFO('Jobs change:', 'when a factory buys robots, fewer people may be needed on the line, but others are needed to program, check and repair the robots. The question is whether the same workers get the chance to learn those skills.'),
    H('heart-handshake', 'Questions about right and wrong'),
    UL('<strong>Safety:</strong> could it hurt someone? How do you stop it in an emergency?', '<strong>Privacy:</strong> does it have a camera? Who can see the pictures?', '<strong>Fairness:</strong> does it work well for everyone who will use it?', '<strong>Responsibility:</strong> who must fix things when it makes a mistake?'),
    H('lightbulb', 'Design your own robot'),
    P('Choose a problem at home, at school or in your community. Then answer these questions on one page and present it to your class:'),
    OL('What task will the robot do, and who will it help?', 'Which sensors does it need?', 'What must it decide?', 'Which actuators does it need?', 'What is one good effect and one risk? How will you make the risk smaller?'),
    WRITE(['Give two advantages and two disadvantages of robots in a factory.', 4, 'Any two advantages, for example they do not get tired ✓ and they work precisely ✓. Any two disadvantages, for example workers may lose their jobs ✓ and robots are expensive ✓.'], ['A care home wants a robot with a camera in each bedroom. Explain one ethical problem and suggest a solution.', 2, 'Problem: the camera can film people in private moments ✓. Solution: use a movement sensor and no camera, or let each person switch the camera off ✓.']),
  ], [
    ['Which is an advantage of robots?', 'They can work in dangerous places', 'They never need to be repaired', 'They always know what is fair', 'A robot can go where people would get hurt.'],
    ['Which question is about privacy?', 'Who can see the pictures from its camera?', 'How fast can the robot move its arm?', 'How much does the battery weigh?', 'Privacy is about who may see or use personal information.'],
    ['What is a possible disadvantage of robots in a factory?', 'Some workers may lose their jobs', 'The products are all made the same', 'The factory can work at night', 'The other two are usually advantages.'],
    ['Why do robots need an emergency stop?', 'To prevent injuries when something goes wrong', 'To save the battery when nobody is there', 'To teach the robot how to do a new job', 'Safety comes first in every design.'],
    ['When should a designer think about risks?', 'Before the robot is built', 'After someone was hurt', 'Only if a customer complains', 'It is safer and cheaper to plan for risks early.'],
  ]);

  L(5, 'Project: a Plant That Asks for Water', 'Build a soil moisture sensor with two nails', [
    P('In this project your plant tells you when it is thirsty. The sensor is very simple: <strong>two nails</strong> in the soil.'),
    H('droplets', 'How does it work?'),
    P('Water in soil has tiny amounts of salts in it, so <strong>wet soil conducts electricity better than dry soil</strong>. The micro:bit measures the voltage on a pin and turns it into a number from 0 to 1 023. The wetter the soil, the higher the number.'),
    TOOL('bit', 'plant'),
    H('list-ordered', 'Build it'),
    OL('Push two clean nails into the soil, about 3 cm apart. They must not touch.', 'Clip one nail to <strong>3V</strong> and the other to <strong>P0</strong>.', 'First upload a program that only shows the reading. Write it down for dry soil and for wet soil.', 'Choose a number between the two readings. This is your <em>threshold</em>.', 'Now add an LED with a resistor to <strong>P1</strong> and <strong>GND</strong>, and add the <strong>if … else</strong>.'),
    TIP('Your number will be different.', 'We use 400 here, but your soil, your nails and the distance between them change the reading. That is why you must measure first.'),
    WARN('Look after your nails:', 'electricity makes them rust faster in wet soil. Take a reading only every few seconds, and take the nails out when you are finished.'),
    WRITE(['Why does the reading go up when you water the plant?', 2, 'Wet soil conducts electricity better ✓, so the voltage on the pin is higher ✓.'], ['Your dry soil gives 250 and your wet soil gives 750. Suggest a threshold and give a reason.', 2, 'About 500 ✓, because it lies between the dry and the wet readings ✓. Any number clearly between 250 and 750 is correct.']),
  ], [
    ['What do the two nails do in this project?', 'They work as a sensor', 'They work as a battery', 'They work as an actuator', 'Together they let the micro:bit measure how well the soil conducts.'],
    ['Why does wet soil give a higher reading?', 'It conducts electricity better', 'It is much warmer than dry soil', 'It is much heavier than dry soil', 'The water with dissolved salts lets more current flow.'],
    ['What is a threshold?', 'The value where the decision changes', 'The largest value a sensor can give', 'The first value that is measured', 'Below it one thing happens, and above it something else.'],
    ['The test is <strong>moisture &lt; 400</strong> and the reading is 612. What happens?', 'The LED stays off', 'The LED goes on', 'The program stops', '612 is not less than 400, so the test is false.'],
    ['Why must you measure your own soil before you choose the threshold?', 'Each soil and set-up gives different readings', 'The micro:bit forgets its readings each day', 'The plant needs time to learn the number', 'Soil, nails and distance all change the reading.'],
  ]);

  L(5, 'Dice, Beeps and Random Numbers', 'Program a dice that everyone can use', [
    P('A learner who cannot see well cannot read the dots on a dice. Let us make one that also <strong>beeps</strong>: three beeps for a three.'),
    TOOL('bit', 'dice'),
    H('repeat', 'The clever part'),
    P('The loop does not repeat a fixed number of times. It uses the variable: <strong>repeat roll</strong>. If roll is 5, it beeps 5 times. If roll is 2, it beeps twice.'),
    INFO('Accessible design:', 'when you design for people with a disability, the product often becomes better for everybody. The beeping dice also works in the dark!'),
    H('users', 'Find the bug: the friendship machine'),
    P('This is only a game. Learner A holds button A and gets a random number from 0 to 9. Learner B does the same with button B. The program then compares the two numbers:'),
    WORK('Code', 'set difference to numberA − numberB', 'if difference &lt; 10 then show a happy face', 'else show X'),
    P('Everybody gets a happy face! Before you read on, work out why.'),
    '<details class="el-q"><summary>Show the reason</summary><div>The numbers are from 0 to 9, so the biggest possible difference is 9. A difference is <strong>always</strong> less than 10, and the test can never be false. Try a smaller number, such as 4. There is a second problem: if numberB is bigger, the difference is negative, for example 2 − 9 = −7, and this is also less than 4. Use the <strong>absolute value</strong> block, which makes −7 into 7.</div></details>\n',
    WRITE(['Which numbers can <strong>pick random 1 to 6</strong> give?', 1, '1, 2, 3, 4, 5 or 6 ✓'], ['Change the talking dice so that it flashes the screen and does not beep. Which block changes, and which one stays the same?', 2, 'The play tone block is replaced by blocks that switch the screen on and off ✓. The loop, repeat roll, stays the same ✓.']),
  ], [
    ['roll is 4. How many times does <strong>repeat roll</strong> run?', '4', '6', '1', 'The loop uses the value of the variable.'],
    ['Why does this dice also beep?', 'So that people who cannot see the dots can use it', 'So that the random numbers are more fair', 'So that the micro:bit uses less battery power', 'Sound gives the same information in another way.'],
    ['numberA and numberB are each from 0 to 9. What is the biggest possible difference?', '9', '10', '18', 'The furthest apart they can be is 9 and 0.'],
    ['What is wrong with a condition that is always true?', 'The else part can never run', 'The program cannot start', 'The variable is deleted', 'If the test is never false, the program makes no real choice.'],
    ['You toss a coin with <strong>pick random 0 to 1</strong>. How many results are possible?', '2', '1', '3', 'It gives 0 or 1: one for heads and one for tails.'],
  ]);

  L(6, 'Living in a Digital World', 'Being a good and safe digital citizen', [
    P('You use technology every day, even when you do not notice it: at the till, at a traffic light or on your phone. When you use the internet, you are a <em>digital citizen</em>. Like any citizen, you have rights and responsibilities.'),
    H('user', 'Your online self and your offline self'),
    TBL(['Offline', 'Online'], ['People see your face and hear your voice', 'People see only what you post'], ['What you say is soon forgotten', 'What you post can be copied and kept for years'], ['You know who you are talking to', 'Someone can pretend to be another person']),
    H('shield-check', 'Share or keep private?'),
    TOOL('sort', 'safe'),
    H('alert-triangle', 'Dangers online, and what to do'),
    UL('<strong>Strangers:</strong> never meet someone you only know online without telling an adult you trust.', '<strong>Cyberbullying:</strong> do not answer. Save the evidence, block the person and tell an adult.', '<strong>Phishing:</strong> messages that try to trick you into giving your password. Do not click on the link.', '<strong>False information:</strong> check who wrote it and whether other good sources say the same.'),
    INFO('Need to talk?', 'Childline South Africa listens to children, free of charge. Phone <strong>116</strong> at any time.'),
    H('copyright', 'Be fair to others'),
    P('Ask before you post a photo of someone. Do not copy somebody else\'s work and say that it is yours. Say where you found your pictures and facts.'),
    WRITE(['Name two pieces of information that you should not post in public, and say why.', 3, 'For example your address ✓ and the name of your school ✓, because a stranger could use them to find you ✓.'], ['Your friend posts an embarrassing photo of a classmate. Give two things you should do.', 2, 'Any two: do not like or share it ✓, ask your friend to take it down ✓, support the classmate, tell a teacher or a parent.']),
  ], [
    ['What is a digital citizen?', 'Anyone who uses the internet and technology', 'Someone who builds and sells computers', 'A person who lives in a very large city', 'If you go online, you are a digital citizen.'],
    ['Which one is safe to share in public?', 'Your favourite sport', 'Your home address', 'Your password', 'The other two can help a stranger to find you or to use your account.'],
    ['A message says you won a phone and must "click here to log in". What is it probably?', 'Phishing', 'Programming', 'Processing', 'It tries to trick you into giving your password.'],
    ['Someone is bullying you online. What is the best first step?', 'Save the evidence and tell an adult', 'Send an even worse message back', 'Delete everything and tell nobody', 'Evidence helps an adult to stop the bully.'],
    ['Why must you think before you post?', 'A post can be copied and kept for years', 'A post disappears after one day', 'Only your close friends can ever see it', 'Even a deleted post may have been copied.'],
  ]);

  L(6, 'Networks, Routers and ICT', 'How devices talk to each other', [
    P('A <em>network</em> is a group of devices that are connected so that they can share data. Think of roads that join houses. The data are the cars.'),
    H('radio-tower', 'IT and ICT'),
    TBL(['', 'What it means', 'Example'], ['<strong>IT</strong>', 'Using computers to store and work with data', 'A program that adds up marks'], ['<strong>ICT</strong>', 'IT <strong>plus communication</strong>: sending information between people and devices', 'A video call with your grandmother']),
    P('In a video call the camera and microphone take in picture and sound. The app changes them into digital data. The internet carries the data, and your grandmother\'s phone changes them back into picture and sound. This happens many times a second, in both directions.'),
    H('router', 'Modem and router'),
    UL('A <em>modem</em> connects your home to the internet.', 'A <em>router</em> shares that connection between your devices, and sends each piece of data to the right one.', 'Many homes have one box that does both jobs.'),
    TOOL('flow', 'net'),
    H('wifi', 'Wired or wireless?'),
    TBL(['Connection', 'Good', 'Not so good'], ['Cable', 'Fast and steady', 'You cannot walk around with it'], ['Wi-Fi', 'No cables in the house', 'Weaker behind thick walls'], ['Cellular (4G, 5G)', 'Works almost anywhere', 'Data can be expensive'], ['Bluetooth', 'Easy for headphones', 'Works only over a short distance']),
    P('A shop has an ICT system too. The scanner reads the barcode, the till looks up the price on a server, and the card machine asks the bank to approve the payment.'),
    WRITE(['What is the difference between a modem and a router?', 2, 'A modem connects a home or an office to the internet ✓. A router shares the connection and sends data to the right device ✓.'], ['Which type of connection would you use for (a) wireless earphones and (b) a computer that must have the steadiest connection? Give reasons.', 4, '(a) Bluetooth ✓, because the phone is close by ✓. (b) A cable ✓, because it is fast and is not disturbed by walls ✓.']),
  ], [
    ['What is a network?', 'Devices that are connected to share data', 'A program for writing long documents', 'A place where broken computers are kept', 'The devices can be connected by cable or without wires.'],
    ['What does the C in ICT stand for?', 'Communication', 'Computer', 'Coding', 'ICT is information and communication technology.'],
    ['What does a router do?', 'It sends data to the right device', 'It stores all your photos for you', 'It charges the phones in a house', 'It shares one connection between many devices.'],
    ['Which connection works only over a short distance?', 'Bluetooth', 'Cellular', 'Fibre cable', 'It suits headphones, keyboards and watches.'],
    ['What is the input during a video call?', 'The camera picture and the sound', 'The router and the modem', 'The screen and the speaker', 'The camera and microphone take in picture and sound.'],
  ]);

  L(6, 'Binary Numbers', 'Counting with only 0 and 1', [
    P('We count with ten digits, 0 to 9, probably because we have ten fingers. A computer is made of millions of tiny switches. A switch has only two positions, <strong>off (0)</strong> and <strong>on (1)</strong>, so a computer counts with two digits. This is the <em>binary</em> system. One binary digit is called a <em>bit</em>.'),
    H('columns-3', 'Each place is worth twice as much'),
    TBL(['Decimal', '1000s', '100s', '10s', '1s'], ['4 567 =', '4 × 1 000', '5 × 100', '6 × 10', '7 × 1']),
    TBL(['Binary', '16s', '8s', '4s', '2s', '1s'], ['10011 =', '1 × 16', '0', '0', '1 × 2', '1 × 1']),
    P('So 10011 in binary is 16 + 2 + 1 = <strong>19</strong>.'),
    TOOL('binary', 'cards'),
    H('arrow-left-right', 'From decimal to binary'),
    WORK('Write 22 in binary', 'Biggest card that fits in 22: 16 → write 1. Left: 6', '8 does not fit in 6 → write 0', '4 fits → write 1. Left: 2', '2 fits → write 1. Left: 0', '1 is not needed → write 0', '22 = 10110'),
    H('key-round', 'Letters, pictures and sound are numbers too'),
    P('A computer stores <strong>everything</strong> as binary. Each letter gets a number, each dot of a picture gets numbers for its colour, and sound is stored as a long list of numbers.'),
    TOOL('binary', 'code'),
    TIP('Make your own:', 'write your name in this code and let a friend crack it. Or draw a clock face with binary numbers from 1 to 1100.'),
    WRITE(['Change 1101 from binary to decimal. Show your work.', 2, '8 + 4 + 0 + 1 ✓ = 13 ✓'], ['Change 10 from decimal to binary. Show your work.', 2, '10 = 8 + 2 ✓, so 10 = 1010 ✓.'], ['Why do computers use binary?', 2, 'They are built from electronic switches ✓ that have only two states, on and off ✓.']),
  ], [
    ['What is 101 in binary as a decimal number?', '5', '6', '101', '4 + 0 + 1 = 5.'],
    ['What is 9 in binary?', '1001', '1010', '0111', '9 = 8 + 1.'],
    ['What is one binary digit called?', 'A bit', 'A byte', 'A card', 'The word bit is short for binary digit.'],
    ['The places in binary are 1, 2, 4, 8, 16. What comes next?', '32', '20', '24', 'Each place is worth twice as much as the one before.'],
    ['How can you see at once that a binary number is even?', 'It ends with 0', 'It starts with 0', 'It has two digits', 'Only the last place is worth 1. All the other places are even.'],
  ]);

  L(6, 'Working with Files and Pictures', 'Copy, move, save and make your own sprite', [
    P('You already know how to name and organise files. Now you will work with them, and make a picture for your own game.'),
    H('files', 'What is the difference?'),
    TBL(['Do this', 'What happens'], ['<strong>Copy</strong> and paste', 'The file stays where it is, and there is now a second one'], ['<strong>Move</strong> (cut and paste)', 'The file goes to a new place. It is no longer in the old place'], ['<strong>Save</strong>', 'The same file is updated'], ['<strong>Save as</strong>', 'A new file is made, with another name or in another place'], ['<strong>Rename</strong>', 'Only the name changes'], ['<strong>Delete</strong>', 'The file goes to the Recycle Bin. You can restore it until the bin is emptied']),
    WARN('Not every delete goes to the bin.', 'Files that you delete from a flash drive usually disappear at once. Keep a copy of important work in another place.'),
    H('paintbrush', 'Make a sprite in Paint'),
    P('A <em>sprite</em> is a picture that can move in a program. A <em>background</em> (or backdrop) stays behind it.'),
    OL('Open Paint and choose a small canvas, for example 200 by 200 pixels.', 'Draw your character. Use thick lines and only a few colours.', 'Choose <strong>Save as</strong> and then <strong>PNG</strong>. PNG keeps the lines sharp.', 'Give it a clear name, such as <strong>robot-sprite.png</strong>, and save it in your Coding folder.', 'In your block-coding program, choose <strong>Upload sprite</strong> and find the file.'),
    TIP('White block round your sprite?', 'Paint fills the background with white. Use the <strong>Remove background</strong> button in the newer Paint, or erase the white in the costume editor of your coding program.'),
    WRITE(['Explain the difference between copying and moving a file.', 2, 'When you copy, the file is in both places ✓. When you move it, it is only in the new place ✓.'], ['You want to try a new idea in your game, but you want to keep the version that works. Which command do you use, and why?', 2, 'Save as ✓, because it makes a new file and leaves the old one unchanged ✓.']),
  ], [
    ['You copy a photo from Pictures to Coding. Where is it now?', 'In both folders', 'Only in Coding', 'Only in Pictures', 'Copying makes a second one. Moving takes it away from the first place.'],
    ['Which command makes a new file and keeps the old one?', 'Save as', 'Save', 'Rename', 'Save changes the file that is open. Save as makes another one.'],
    ['Where does a deleted file on your computer usually go first?', 'The Recycle Bin', 'The Documents folder', 'The internet', 'You can restore it until the bin is emptied.'],
    ['What is a sprite?', 'A picture that can move in a program', 'A sound that plays in a program', 'A mistake that hides in a program', 'Your game characters are sprites.'],
    ['Which file type is a good choice for a sprite?', 'PNG', 'MP3', 'DOCX', 'PNG is a picture file that keeps lines sharp.'],
  ]);

  /* ═══ TERM 3 ═══ */
  L(7, 'Breaking Big Tasks into Small Ones', 'From a rough plan to a program', [
    P('A big task can feel like too much. Break it into parts, and then break each part up again, until every step is easy. Programmers call this <em>refinement</em>.'),
    H('list-tree', 'Example: put a picture into your game'),
    TBL(['High-level step', 'Smaller steps'], ['1. Find a picture', 'Open the browser → search for a free picture → check that you may use it → save it in the Coding folder'], ['2. Bring it into the program', 'Open the project → choose Upload sprite → find the folder → choose the file'], ['3. Make it fit', 'Change the size → put it in the right place → test']),
    INFO('Two levels:', 'a <strong>high-level algorithm</strong> has only the main steps. A <strong>refined</strong> algorithm has all the detail, so that someone can follow it without asking questions.'),
    H('binary', 'Example: binary to decimal'),
    P('The task: the user gives a binary number of 3 digits, and the program must show the decimal number.'),
    OL('Set the answer to 0.', 'Ask for the first digit. If it is 1, add <strong>4</strong>.', 'Ask for the second digit. If it is 1, add <strong>2</strong>.', 'Ask for the third digit. If it is 1, add <strong>1</strong>.', 'Show the answer.'),
    TOOL('code', 'binary'),
    TIP('Extend it:', 'what must you add to make it work for 4 digits? You need one more <strong>ask</strong>, one more <strong>if</strong>, and the value <strong>8</strong> at the start.'),
    WRITE(['Refine this step into at least three smaller steps: "Send the photo to your teacher by email."', 3, 'For example: open your email and start a new message ✓, type the address of your teacher and a subject ✓, attach the photo and press Send ✓.'], ['Why is it useful to write the high-level steps first?', 1, 'You see the whole plan before you get lost in the detail ✓.']),
  ], [
    ['What does refinement mean?', 'Adding detail to the steps of a plan', 'Removing the first step of a plan', 'Drawing a picture of a finished plan', 'You break each step into smaller ones until they are easy to do.'],
    ['Which one is a high-level step?', 'Make the game character', 'Click on the red colour', 'Press the S key', 'It is one of the main parts, and it still has to be broken up.'],
    ['In the binary program, how much is the first of the three digits worth?', '4', '1', '3', 'The places are 4, 2 and 1.'],
    ['What does the binary program say for 1, 1, 0?', '6', '3', '110', '4 + 2 + 0 = 6.'],
    ['What is the biggest number that 3 binary digits can make?', '7', '8', '3', '4 + 2 + 1 = 7.'],
  ]);

  L(7, 'Lists', 'Store many values under one name', [
    P('Suppose you want to store the prices of 30 things. You could make 30 variables, or you could use one <em>list</em>. A list keeps many values in order under one name.'),
    H('list-ordered', 'Items have numbers'),
    TBL(['Position (index)', '1', '2', '3', '4'], ['<strong>prices</strong>', '450', '380', '70', '600']),
    UL('<strong>item 3 of prices</strong> is 70.', '<strong>length of prices</strong> is 4.', '<strong>add 25 to prices</strong> puts 25 at the end, as item 5.', '<strong>delete all of prices</strong> makes the list empty.'),
    H('repeat', 'A loop and a counter walk through the list'),
    P('The variable <strong>counter</strong> starts at 1. Each time the loop runs, the program uses <strong>item counter of prices</strong> and then adds 1 to counter.'),
    TOOL('code', 'shop'),
    WORK('Check the program by hand', '450 + 380 + 70 + 600 = 1 500', 'VAT at 15%: 1 500 × 0.15 = 225', 'Total: 1 500 + 225 = R1 725'),
    WARN('Common mistakes with lists:', 'forgetting to empty the list at the start, forgetting to change the counter, or asking for item 5 of a list that has only 4 items.'),
    WRITE(['The list <strong>names</strong> is: Ayanda, Bongi, Chris, Dineo. What is item 2, and what is the length?', 2, 'Item 2 is Bongi ✓. The length is 4 ✓.'], ['Why is <strong>repeat length of prices</strong> better than <strong>repeat 4</strong>?', 2, 'The program still works when the list gets longer or shorter ✓, because it always looks at how many items there are ✓.']),
  ], [
    ['What is a list?', 'Many values stored in order under one name', 'One value that changes in a loop', 'A block that shows text on the screen', 'Each value has a position number.'],
    ['animals is: cat, dog, hen. What is <strong>item 2 of animals</strong>?', 'dog', 'cat', 'hen', 'In block coding the first item is number 1.'],
    ['A list has 6 items. What happens to its length when you add one more?', 'It becomes 7', 'It stays 6', 'It becomes 1', 'The new item goes to the end of the list.'],
    ['Why must the counter change by 1 inside the loop?', 'To move to the next item in the list', 'To make the list one item longer', 'To delete the item that was used', 'If it does not change, the program uses the same item again and again.'],
    ['Why do we empty the list at the start of the program?', 'Old items from the last run may still be there', 'A list can only be used once in a program', 'An empty list makes the program run faster', 'Otherwise the total includes old prices as well.'],
  ]);

  L(7, 'Which Program Is Better?', 'Debug a loop and compare two solutions', [
    P('Today you use two skills that you already know: tracing and comparing.'),
    H('bug', 'The loop that does not move on'),
    P('This program should show the first four multiples of 12. Look at the trace table. Which variable never changes?'),
    TOOL('code', 'bugTable'),
    INFO('Do not give up:', 'very few programs work the first time. Test, change one thing, and test again.'),
    H('scale', 'Two ways to find an average'),
    P('Five judges score a robot out of 10. The final mark is the average of the five scores. Run both programs with the same scores.'),
    TOOL('code', 'judgesA'), TOOL('code', 'judgesB'),
    TBL(['', 'Program 1', 'Program 2'], ['Correct answer?', 'Yes', 'Yes'], ['Number of blocks', 'Fewer', 'More'], ['If there are 20 judges', 'Change two numbers', 'Add 30 blocks'], ['Chance of a mistake', 'Small', 'Larger']),
    P('Both programs are correct, but Program 1 is better. It is shorter, easier to read and easier to change.'),
    WRITE(['In Program 1, which two numbers must change if there are 8 judges?', 2, 'The number in the repeat block becomes 8 ✓, and the total is divided by 8 ✓.'], ['How could you change Program 1 so that you never have to change those numbers?', 2, 'Ask for the number of judges at the start and store it in a variable ✓. Use the variable in the repeat block and in the division ✓.']),
  ], [
    ['The program says 12, 12, 12, 12. What is probably wrong?', 'The counter never changes in the loop', 'The loop runs too many times', 'The say block is outside the loop', 'With the same counter you get the same answer every time.'],
    ['What makes Program 1 better than Program 2?', 'It uses a loop, so it is easier to change', 'It gives a higher average for the robot', 'It does not need any scores from judges', 'Both give the same answer, but the loop is shorter.'],
    ['What is the average of 7, 8, 6, 9 and 10?', '8', '9', '40', 'The sum is 40, and 40 ÷ 5 = 8.'],
    ['Two programs always give the same output. Are they equally good?', 'Not always, because one may be clearer', 'Yes, because the output is the same', 'No, because the longer one is better', 'We also look at how easy a program is to read and to change.'],
    ['Where must <strong>set sum to 0</strong> be?', 'Before the loop', 'Inside the loop', 'After the loop', 'Inside the loop it would wipe out the sum each time.'],
  ]);

  L(7, 'Puzzles with Rules', 'Plan your moves and look for the shortest way', [
    P('A puzzle with rules is good practice for coding. You must follow the rules exactly, think ahead and look for the best solution.'),
    H('test-tubes', 'Sort the balls'),
    TOOL('tubes'),
    H('brain', 'How to think about it'),
    OL('Look at the <strong>goal</strong> first: every tube must have only one colour.', 'An <strong>empty tube</strong> is valuable. Do not fill it with something that you must take out again.', 'Think <strong>two moves ahead</strong>: which ball will be on top after this move?', 'If you get stuck, go <strong>back</strong> to the last good position.'),
    INFO('What is a minimum?', 'the smallest number that is possible. To say that 5 is the minimum number of moves, you must show that 5 works <strong>and</strong> that it cannot be done in 4.'),
    H('users', 'Turn it into an algorithm'),
    P('Write down the moves of puzzle 1 as steps, for example "Move a ball from tube 1 to tube 3". Give your steps to a friend who cannot see the puzzle on your screen. If your friend can solve it with only your steps, your algorithm is good.'),
    H('grid-3x3', 'Another puzzle: tree sudoku'),
    P('Nine trees grow in 3 rows of 3. Each row and each column has one short (S), one medium (M) and one tall (T) tree. From the front of a row you cannot see a tree behind a taller one. If the row is <strong>S M T</strong>, you see 3 trees from the left, but only 1 from the right.'),
    WRITE(['How many trees do you see from the left if the row is <strong>M S T</strong>? Explain.', 2, 'Two trees: M and T ✓. The short tree hides behind the medium one ✓.'], ['From the left you see 1 tree, and from the right you see 3. What is the order of the trees from left to right?', 2, 'T M S ✓. The tall tree is in front on the left and hides the others, and from the right the trees get taller ✓.']),
  ], [
    ['Why is an empty tube useful in the ball puzzle?', 'Any ball may be moved into it', 'It gives you one extra move', 'It changes the colour of a ball', 'A ball may go on its own colour or into an empty tube.'],
    ['You can solve a puzzle in 6 moves. Is 6 the minimum?', 'Only if it cannot be done in fewer moves', 'Yes, because you solved the puzzle', 'No, because the minimum is always 1', 'You must also show that no shorter solution exists.'],
    ['The trees stand in the order T S M from the left. How many do you see from the left?', '1', '2', '3', 'The tall tree is in front and hides the other two.'],
    ['What must you be able to do to solve puzzles like these well?', 'Think ahead and follow the rules exactly', 'Work as fast as you can without a plan', 'Change a rule when you get stuck', 'Planning and exact rules are also what coding needs.'],
    ['A friend follows your steps and gets another result. What does this tell you?', 'Your steps are probably not clear enough', 'Your friend must be bad at puzzles', 'The puzzle has no solution at all', 'An algorithm must be clear enough for anyone to follow.'],
  ]);

  L(8, 'Servos and Motion Sensors', 'Build an automatic gate', [
    P('This term your robots start to move. You need one new actuator and one new sensor.'),
    TOOL('parts', 'servo pir'),
    H('rotate-cw', 'Servo or DC motor?'),
    TBL(['', 'DC motor', 'Servo motor'], ['Movement', 'Spins round and round', 'Turns to an angle and stays there'], ['You control', 'On, off and direction', 'The exact angle, usually 0° to 180°'], ['Use it for', 'Wheels and fans', 'Gates, arms, grippers and steering']),
    H('person-standing', 'What does a PIR sensor see?'),
    P('All warm things give off <em>infrared</em> radiation. You cannot see it, but you can feel it when you stand near a fire. A PIR sensor notices when the infrared in front of it <strong>changes</strong>. That is why it reacts when you walk past, but not when you sit very still.'),
    TOOL('bit', 'gate'),
    H('door-open', 'Project ideas'),
    UL('<strong>Boom gate:</strong> a PIR sensor and a servo, as in the simulation.', '<strong>Door that opens when you clap:</strong> the microphone of the micro:bit (version 2) and a servo.', '<strong>Alarm:</strong> a PIR sensor and a buzzer.'),
    TIP('Plan before you build:', 'draw your model, list the parts and write the algorithm first. Test the servo by itself, then the sensor by itself, and only then both together.'),
    WRITE(['Why is a servo better than a DC motor for a boom gate?', 2, 'A servo can turn to an exact angle, such as 90° ✓, and hold the boom there ✓. A DC motor would keep on spinning.'], ['Write the algorithm for an alarm that sounds when someone moves.', 3, 'Repeat forever ✓: if the PIR sensor detects movement ✓, sound the buzzer, else switch the buzzer off ✓.']),
  ], [
    ['What can a servo motor do that a DC motor cannot do by itself?', 'Turn to an exact angle and stay there', 'Turn when current flows through it', 'Work with a battery as its power source', 'You tell a servo which angle you want.'],
    ['What does a PIR sensor detect?', 'Movement of warm things', 'The distance to a wall', 'The loudness of a sound', 'It notices changes in infrared radiation.'],
    ['Someone sits very still in front of a PIR sensor. What will probably happen?', 'It stops detecting the person', 'It measures how far the person is', 'It detects the person even better', 'The sensor reacts to change, not to a warm body that does not move.'],
    ['Why does the gate program wait before it closes the boom?', 'To give the car time to drive through', 'To give the servo time to cool down', 'To let the sensor charge its battery', 'If it closed at once, it would hit the car.'],
    ['Which two parts make a movement alarm?', 'A PIR sensor and a buzzer', 'A servo and a DC motor', 'An LED and a resistor', 'You need one sensor (input) and one part that makes sound (output).'],
  ]);

  L(8, 'Sending Messages by Radio', 'Let two micro:bits talk to each other', [
    P('Two micro:bits can send messages to each other without wires. They use radio waves, just like Wi-Fi and Bluetooth do.'),
    H('radio', 'Sender, receiver and group'),
    UL('The <strong>sender</strong> broadcasts a message.', 'The <strong>receiver</strong> gets it and does something.', 'Both must be in the same <strong>group</strong>. A group is a number from 0 to 255. It works like a channel: if you are on another channel, you hear nothing.'),
    TOOL('bit', 'radio'),
    H('hash', 'Agree on a code'),
    P('The sender sends only the number 1 or 2. The receiver knows that 1 means "happy" and 2 means "heart". Both programs must use the <strong>same</strong> code. An agreement like this is called a <em>protocol</em>. The internet works because all devices follow the same protocols.'),
    WARN('Radio is not private.', 'Every micro:bit nearby that is set to your group receives your message. Never send a password this way.'),
    H('lightbulb', 'Ideas to try'),
    UL('A wireless doorbell for your bedroom', 'A quiz buzzer: the first player who presses sends a number to the teacher\'s micro:bit', 'Secret messages in Morse code'),
    WRITE(['Two micro:bits run the right code, but the message does not arrive. Give two things to check.', 2, 'Are both in the same radio group ✓? Are they close enough to each other and switched on ✓?'], ['Why must the sender and the receiver agree on what each number means?', 2, 'Only a number is sent ✓. Without the agreement the receiver does not know what to do with it ✓.']),
  ], [
    ['What must be the same on both micro:bits?', 'The radio group', 'The battery', 'The colour', 'It works like a channel.'],
    ['What is a protocol?', 'An agreement about how to communicate', 'A sensor that measures radio waves', 'A battery for wireless devices', 'Both sides must follow the same rules.'],
    ['The sender is in group 5 and the receiver is in group 6. What happens?', 'The receiver gets nothing', 'The message arrives a little later', 'The message is changed to a 6', 'They are on different channels.'],
    ['Who can receive a message that you send in group 7?', 'Every micro:bit nearby in group 7', 'Only the micro:bit of your best friend', 'Every micro:bit nearby in any group', 'Radio messages are broadcast to everyone in the group.'],
    ['Can one micro:bit both send and receive?', 'Yes, if its program has both parts', 'No, it must be one or the other', 'Only if it is joined to a computer', 'The same program can have send blocks and an "on radio received" event.'],
  ]);

  L(8, 'Robots at Work', 'Compare robots and judge their effect', [
    P('Last term you looked at the good and the bad side of robots. Now you will do your own research on one field.'),
    H('briefcase', 'Robots in different fields'),
    TBL(['Field', 'Robot', 'Good for people', 'Possible problem'], ['Farming', 'A drone that sprays only the sick plants', 'Less poison is used', 'It is expensive for small farmers'], ['Mining', 'A machine that drills where the roof is unsafe', 'Miners stay out of danger', 'Fewer jobs underground'], ['Hospitality', 'A robot that carries bags or food', 'Staff have more time for guests', 'Guests may miss a friendly face'], ['Medicine', 'A robot arm that helps a surgeon', 'Smaller cuts, faster healing', 'It costs a lot, so not every hospital has one']),
    TOOL('sort', 'bots'),
    H('clipboard-list', 'A KWLS chart'),
    P('Use this chart while you watch a video or read about your robot:'),
    TBL(['K', 'W', 'L', 'S'], ['What I already <strong>know</strong>', 'What I <strong>want</strong> to know', 'What I have <strong>learnt</strong>', 'What I <strong>still</strong> want to find out']),
    H('presentation', 'Work in pairs'),
    OL('Choose one field and one robot.', 'Describe what it senses, decides and does.', 'Give two advantages and two disadvantages.', 'Design one new task for it, and explain who will benefit.', 'Present your ideas in two minutes. Say where you found your facts.'),
    WRITE(['Choose one robot from the table. Explain whether you think it does more good than harm. Give two reasons.', 3, 'A clear opinion ✓ with two reasons that match the robot ✓✓. For example: the mining robot does more good, because it saves lives and because workers can be trained to control it from the surface.'], ['What is an autonomous robot?', 1, 'A robot that can work by itself, without a person controlling each movement ✓.']),
  ], [
    ['What does autonomous mean?', 'It works without a person controlling each step', 'It works only when it is joined to the internet', 'It works with a remote control and a camera', 'An autonomous robot makes its own decisions with its program and sensors.'],
    ['How can a spraying drone help the environment?', 'It sprays only the plants that need it', 'It keeps all birds away from the farm', 'It makes the plants grow at night', 'Less poison ends up in the soil and the water.'],
    ['What goes under the S in a KWLS chart?', 'What I still want to find out', 'What I already know', 'What the source is called', 'K is know, W is want to know, L is learnt and S is still want to know.'],
    ['What is a fair statement about robots and jobs?', 'Some jobs disappear and new jobs are created', 'Robots take all the jobs in every country', 'Robots have no effect at all on any job', 'People are needed to design, program and repair robots.'],
    ['Why must you say where you found your facts?', 'So that others can check them', 'So that your talk is longer', 'So that nobody else may use them', 'It is honest, and it helps people to trust your work.'],
  ]);

  L(8, 'A Score Keeper for Your Game', 'Use the buttons to count points for two teams', [
    P('In the game "Names, places, objects and animals", the micro:bit picks a random letter. A team has 30 seconds to think of a name, a place, an object and an animal that start with that letter. Each right answer is worth one point.'),
    H('type', 'Pick a random letter'),
    P('Store the alphabet as one piece of text and pick a random position. In the micro:bit editor the first character of a text has the position <strong>0</strong>, so for 26 letters you pick a random number from <strong>0 to 25</strong>.'),
    WORK('Code in words', 'on shake:', '&nbsp;&nbsp;&nbsp;set position to pick random 0 to 25', '&nbsp;&nbsp;&nbsp;show the character at that position in "ABCDEFGHIJKLMNOPQRSTUVWXYZ"'),
    WARN('Different tools count differently.', 'In block coding the first item of a list is number <strong>1</strong>. On the micro:bit, and in most text languages, it is number <strong>0</strong>. Always check.'),
    H('trophy', 'Keep the score'),
    TOOL('bit', 'score'),
    P('Did you notice that the program says "B wins" when it is a draw? It needs one more test:'),
    WORK('Fixed', 'if teamA &gt; teamB then show "A wins"', 'else if teamB &gt; teamA then show "B wins"', 'else show "Draw"'),
    WRITE(['A team gets three answers right. What must the players do so that the micro:bit adds 3 points?', 1, 'Press the button of their team three times ✓.'], ['Which two variables does the program need, and what must their values be at the start?', 2, 'teamA and teamB ✓. Both must be 0 ✓.']),
  ], [
    ['A = 3 and B = 3. What must a good score keeper show?', 'Draw', 'A wins', 'B wins', 'Neither score is larger, so the program needs an else for a draw.'],
    ['Where must <strong>set teamA to 0</strong> be?', 'In the on start block', 'In the button A event', 'In the button B event', 'In the button event the score would go back to 0 every time.'],
    ['On the micro:bit, what is the position of the first letter of a text?', '0', '1', '26', 'It starts to count at 0, so 26 letters have the positions 0 to 25.'],
    ['Which test shows that Team B is ahead?', 'teamB &gt; teamA', 'teamB = teamA', 'teamB &lt; teamA', 'Ahead means that the score of B is larger.'],
    ['Why does the program use two variables?', 'Each team needs its own score', 'One is for letters, one for numbers', 'The micro:bit has two batteries', 'One variable can hold only one value.'],
  ]);

  L(9, 'How IT People Use Data', 'From collecting to deciding, safely', [
    P('Raw data are like the pieces of a puzzle spread all over the floor. IT professionals find the pieces, put them together and show people the picture.'),
    H('workflow', 'What happens to data?'),
    TBL(['Step', 'What it means', 'Example: a clinic'], ['Collect', 'Get the raw facts', 'Nurses record the reason for each visit'], ['Organise', 'Put them in order', 'Sort the visits by date and by illness'], ['Store', 'Keep them safely in a <em>database</em>', 'On a server with a backup'], ['Process', 'Add up, compare, look for patterns', 'Count the flu cases per week'], ['Show', 'Make a graph', 'A line graph that goes up sharply in June'], ['Decide', 'Use the information', 'Order more medicine before winter'], ['Protect', 'Keep the data private', 'Only medical staff may log in']),
    H('user-round-cog', 'Who does this work?'),
    UL('A <strong>programmer</strong> writes the software.', 'A <strong>data analyst</strong> looks for patterns and explains them.', 'A <strong>security specialist</strong> protects the data from criminals.', 'A <strong>technician</strong> keeps the computers and the network working.'),
    TOOL('sort', 'data'),
    TIP('Good questions first:', 'before you collect data, ask what you want to decide. If you do not know the question, more data will not help.'),
    WRITE(['Your school wants to know which sport to add. Describe how you would collect, process and use the data.', 3, 'Collect: ask all learners to choose a sport on a form ✓. Process: count the votes and draw a graph ✓. Use: add the sport with the most votes, if there is a coach and a field ✓.'], ['Why must a clinic protect its data?', 2, 'Health information is personal ✓, and other people could misuse it or embarrass the patient ✓.']),
  ], [
    ['What is a database?', 'An organised store of data', 'A drawing made from data', 'A place where computers are sold', 'Programs can search and sort the data in it.'],
    ['Why do we draw a graph of the data?', 'It makes patterns easier to see', 'It makes the data more private', 'It keeps the data safe from fire', 'People see a pattern in a graph much faster than in a long list.'],
    ['Who looks for patterns in data and explains them?', 'A data analyst', 'A technician', 'A security specialist', 'The analyst turns data into information for others.'],
    ['What should you do before you collect data?', 'Decide which question you want to answer', 'Draw the final graph on paper', 'Delete all the data from last year', 'The question tells you which data you need.'],
    ['Flu cases rise each June. What is a sensible decision for a clinic?', 'Order more medicine in May', 'Stop recording visits in June', 'Close the clinic during winter', 'The information helps the clinic to prepare in time.'],
  ]);

  L(9, 'Passwords and Digital Footprints', 'Lock your accounts and mind your trail', [
    P('Your password is the key to your account. Your <em>digital footprint</em> is the trail that you leave behind when you go online.'),
    H('lock', 'What makes a password strong?'),
    TOOL('pass'),
    UL('<strong>Length</strong> helps the most. Four random words are strong and easy to remember.', 'Do not use your name, your birthday, your pet or your team.', 'Use a <strong>different</strong> password for each account. If one is stolen, the others stay safe.', 'Turn on <strong>two-step verification</strong>: the account also asks for a code from your phone.', 'Log out when you use a shared computer at school.'),
    H('footprints', 'Your digital footprint'),
    TBL(['You leave it on purpose', 'You leave it without noticing'], ['Posts, photos and comments', 'The websites that you visit'], ['Your profile', 'What you search for'], ['Forms that you fill in', 'Where your phone has been']),
    INFO('It stays there.', 'A future school or employer may search for your name. Before you post, ask: would I be happy if my grandmother, my teacher and a stranger saw this in ten years?'),
    H('brush-cleaning', 'Keep it clean'),
    OL('Search for your own name and see what you find.', 'Check the privacy settings of each app.', 'Delete accounts that you do not use any more.', 'Turn off location for apps that do not need it.'),
    WRITE(['Give two reasons why "Tshepo2013" is a weak password.', 2, 'It has a name in it ✓ and probably a birth year ✓, so it is easy to guess. (It is also short.)'], ['Explain what a digital footprint is, and give one example that you leave without noticing.', 2, 'It is the trail of information that you leave when you use the internet ✓, for example your search history ✓.']),
  ], [
    ['Which password is the strongest?', 'kettle purple giraffe Monday', 'Password123', 'sipho2013', 'It is long and made of random words.'],
    ['Why should you use a different password for every account?', 'If one is stolen, the others stay safe', 'Websites do not allow the same one', 'It makes each password shorter', 'Criminals try a stolen password on other sites too.'],
    ['What is a digital footprint?', 'The trail of data you leave online', 'The size of a file on your computer', 'A picture of your foot on a website', 'It includes your posts, your searches and the sites you visit.'],
    ['Which one is left without you noticing?', 'Your search history', 'A comment that you write', 'A photo that you post', 'The other two you do on purpose.'],
    ['What does two-step verification add?', 'A second check, such as a code on your phone', 'A second person who knows your password', 'A second copy of all your files', 'A thief who has only your password still cannot get in.'],
  ]);

  L(9, 'The Internet and the World Wide Web', 'Two things that people often mix up', [
    P('People often say "the internet" when they mean "the web". They are not the same.'),
    TBL(['', 'Internet', 'World Wide Web (WWW)'], ['What is it?', 'A worldwide <strong>network</strong> of connected devices', 'A <strong>service</strong> with web pages that uses the internet'], ['Made of', 'Cables, routers, satellites and servers (hardware)', 'Pages, links and sites (software)'], ['Like', 'The roads', 'One kind of traffic on the roads'], ['Also uses the internet', '', 'Email, video calls, online games and messages are other services']),
    TOOL('sort', 'net'),
    H('link', 'The address of a web page'),
    P('Every page has a <em>URL</em>. In <span class="key-term">https://www.example.co.za/sport</span>:'),
    TBL(['Part', 'Meaning'], ['https', 'The rules (protocol) for sending the page. The <strong>s</strong> means that the data are encrypted, so others cannot read them on the way'], ['www.example.co.za', 'The name of the website. <strong>.co.za</strong> is used for South African sites'], ['/sport', 'The page on that site']),
    WARN('The s is not a promise.', 'https keeps others from reading along, but a criminal can also make an https website. Read the name of the site carefully.'),
    H('file-code', 'Static and dynamic pages'),
    UL('A <strong>static</strong> page is the same for everyone, for example a page with the school rules.', 'A <strong>dynamic</strong> page changes. It is made for you at that moment, for example the weather for your town or your own messages.'),
    H('route', 'How does the page get to you?'),
    TOOL('flow', 'net'),
    WRITE(['Explain the difference between the internet and the World Wide Web.', 2, 'The internet is the worldwide network of connected devices ✓. The World Wide Web is a service with web pages that uses the internet ✓.'], ['What do you need to connect to the internet at home? Name three things.', 3, 'A device such as a laptop ✓, a modem or router ✓, and a connection from an internet service provider ✓.']),
  ], [
    ['Which one is the internet?', 'The worldwide network of connected devices', 'All the pages that have links to other pages', 'A program that opens web pages for you', 'The pages belong to the web, and the program is a browser.'],
    ['Which service uses the internet, but is not part of the web?', 'An online game app', 'A web page with links', 'A school website', 'The web is only one of many services that use the internet.'],
    ['What does the <strong>s</strong> in https tell you?', 'The data are encrypted on the way', 'The website is always honest', 'The page is from South Africa', 'It protects the connection, but it does not prove who made the site.'],
    ['Which page is dynamic?', 'A page with today\'s weather for your town', 'A page with the history of the school', 'A page with the rules of chess', 'It changes and is made at the moment you ask for it.'],
    ['What is a URL?', 'The address of a web page', 'A type of network cable', 'The password of a website', 'You type it in the address bar of the browser.'],
  ]);

  L(9, 'The Cloud', 'Your files on somebody else\'s computer', [
    P('The <em>cloud</em> is not in the sky. It is a large number of servers in big buildings called data centres, joined to the internet. When you save a file "in the cloud", it is stored on one of these servers.'),
    TOOL('flow', 'cloud'),
    H('scale', 'Good and not so good'),
    TBL(['Benefits', 'Risks'], ['You can open your files from any device', 'You need the internet (and data)'], ['Your files are safe if your phone is lost', 'If someone gets your password, they get your files'], ['You can share a file and work on it together', 'You can share with the wrong person by accident'], ['The company makes backups', 'Free space is limited, and you may have to pay for more']),
    P('Examples are Google Drive, OneDrive, iCloud and Dropbox. They do the same job, but the amount of free space and the features differ.'),
    H('network', 'Input, processing and output in a network'),
    TBL(['', 'What happens', 'Example'], ['Input', 'The network receives data', 'You type an address or send a photo'], ['Processing', 'The data are checked, encrypted and sent the right way', 'Routers choose the path'], ['Output', 'The data reach the person or device', 'The page opens or the photo arrives']),
    TIP('Two copies are better than one.', 'Keep important work in the cloud <strong>and</strong> on your own computer or a flash drive.'),
    WRITE(['Give two benefits and one risk of cloud storage.', 3, 'Benefits, any two: open files from any device ✓, share files easily ✓, files are safe if your device breaks. Risk: someone who has your password can see your files ✓ (or: you need the internet).'], ['Is "the cloud" wireless storage that floats in the air? Explain.', 2, 'No ✓. The files are stored on real servers in data centres, and you reach them through the internet ✓.']),
  ], [
    ['Where are your cloud files really stored?', 'On servers in a data centre', 'In satellites above the earth', 'In the router in your home', 'The cloud is made of real computers in real buildings.'],
    ['What is a benefit of cloud storage?', 'You can open your files on any device', 'You never need the internet for it', 'You do not need a password for it', 'You sign in to your account from any connected device.'],
    ['What is the biggest risk if your password is stolen?', 'Someone else can open your files', 'Your screen can get damaged', 'Your files become much larger', 'Use a strong password and two-step verification.'],
    ['Which one is a cloud storage service?', 'OneDrive', 'Paint', 'Bluetooth', 'Google Drive, iCloud and Dropbox are other examples.'],
    ['You have no internet. How can you still use a cloud file?', 'Open a copy that you saved on your device earlier', 'Restart the router until the file appears', 'Ask the server to send it by Bluetooth', 'Without a connection you can only use what is already on your device.'],
  ]);

  /* ═══ TERM 4 ═══ */
  L(10, 'Random Items from a List', 'Show a surprise every time', [
    P('A list and a random number make a good team. You can pick a random animal, question, joke or treasure.'),
    H('shuffle', 'Pick one'),
    TOOL('code', 'animals'),
    P('The program does not say "pick random 1 to 5". It says <strong>pick random 1 to length of animals</strong>. When you add a sixth animal, the program still works.'),
    H('image', 'Show a picture as well'),
    P('In block coding a sprite can have many <em>costumes</em>. Put the costumes in the <strong>same order</strong> as the items in the list. Then one number gives you both the name and the picture:'),
    WORK('Code in words', 'set pick to random 1 to length of animals', 'switch costume to pick', 'say item pick of animals'),
    WARN('Keep them the same.', 'If costume 3 is the shark but item 3 is "giraffe", your program will show a shark and say giraffe. The program is not broken, but the data do not match.'),
    H('alert-circle', 'Check your list'),
    UL('Is the list filled before you use it?', 'Do you use the right number (index)?', 'Could the number be larger than the length of the list?', 'Do the variables have clear names?'),
    H('gem', 'Your turn'),
    P('Make a treasure chest. When you click on it, it opens and shows a random treasure from a list of at least six. Extra: add up the value of the treasures that you find.'),
    WRITE(['A list has 8 items. A program uses <strong>pick random 1 to 10</strong>. What can go wrong?', 2, 'It can pick 9 or 10 ✓, and there are no such items, so nothing is shown ✓.'], ['Rewrite the block so that it always works.', 1, 'pick random 1 to length of list ✓']),
  ], [
    ['Why use <strong>length of animals</strong> and not the number 5?', 'It still works when the list changes', 'It makes the numbers more random', 'It gives the list a better name', 'The length always matches the number of items.'],
    ['A list has 4 items. Which number is out of range?', '5', '4', '1', 'The items are numbered 1 to 4.'],
    ['The program says "giraffe" but shows a shark. What is probably wrong?', 'The costumes and items are in a different order', 'The random number was picked too slowly', 'The list has too many clear names in it', 'The same number must give the matching picture.'],
    ['What is a costume in block coding?', 'A picture that a sprite can show', 'A sound that a sprite can play', 'A list that a sprite can use', 'A sprite can switch between its costumes.'],
    ['Which line picks a random question from a list?', 'item (random 1 to length) of questions', 'length of questions + random 1', 'add random 1 to questions', 'The random number is used as the position in the list.'],
  ]);

  L(10, 'Plan and Build a Two-Sprite Game', 'Whack the troll, step by step', [
    P('In this lesson you plan a real game: a troll appears in random places, and the player hits it with a hammer. If you plan well, the coding is much easier.'),
    H('clipboard-list', 'Break it up'),
    TBL(['Part', 'What must happen'], ['The hammer', 'Follows the mouse. Swings when you click'], ['The troll', 'Jumps to a new random place every second'], ['The hit', 'If the hammer touches the troll when you click, the score goes up'], ['The end', 'After 30 seconds the game stops and shows the score']),
    H('hammer', 'Sprite 1: the hammer'),
    WORK('When the green flag is clicked', 'set score to 0', 'forever: go to the mouse pointer'),
    WORK('When the mouse is clicked', 'turn left 45 degrees, wait 0.1 seconds, turn right 45 degrees', 'if touching Troll then: change score by 1, broadcast "hit"'),
    H('ghost', 'Sprite 2: the troll'),
    WORK('When the green flag is clicked', 'forever: go to a random place, wait 1 second'),
    WORK('When I receive "hit"', 'switch costume to "ouch", wait 0.2 seconds, switch costume to "normal"'),
    H('megaphone', 'Broadcast'),
    P('Sprites cannot see each other\'s code. A <em>broadcast</em> is a message that one sprite sends to all the others. The troll waits for the message "hit" and then reacts.'),
    TIP('Build and test one part at a time.', 'First make the hammer follow the mouse, and test it. Then add the troll, and test again. If something breaks, you know that it is in the part that you added last.'),
    H('sparkles', 'Make it your own'),
    UL('Make the troll faster as the score goes up.', 'Add a second troll that takes points away.', 'Let two players take turns, and store both scores.'),
    WRITE(['Why does <strong>go to the mouse pointer</strong> have to be in a forever loop?', 2, 'Without the loop the hammer moves to the mouse only once ✓. The loop makes it follow the mouse all the time ✓.'], ['How would you make the troll harder to hit when the score is more than 10?', 2, 'Use an if block: if score &gt; 10 ✓, wait only 0.5 seconds before the troll moves, else wait 1 second ✓.']),
  ], [
    ['What does a broadcast do?', 'Sends a message to other sprites', 'Saves the game on the internet', 'Picks a random place on the screen', 'Other sprites can react with "when I receive".'],
    ['Why must you test each part as you build it?', 'You know that a new bug is in the newest part', 'The program will not run without a test', 'It gives the player a higher score', 'It is much easier to find a mistake in a small part.'],
    ['Which test shows that the troll was hit?', 'touching Troll?', 'score = 0', 'timer &gt; 30', 'The hammer checks whether it touches the troll.'],
    ['How do you make the troll jump around faster?', 'Make the wait time shorter', 'Make the hammer bigger', 'Set the score to 0 more often', 'It then moves again after a shorter time.'],
    ['Where must the score be set to 0?', 'When the green flag is clicked', 'When the hammer hits the troll', 'Inside the forever loop', 'It must happen once, at the start of the game.'],
  ]);

  L(10, 'Explain a Game as an Algorithm', 'Write rules that anyone can follow', [
    P('Choose a game or a sport that you know well: soccer, netball, cricket, chess or snakes and ladders. Can you write down exactly how the points work, so that someone who has never seen it can keep the score?'),
    H('dice-5', 'Example: a game with two dice'),
    WORK('Rules in everyday words', '"You roll and add up. A double gives you a bonus. The first one to 50 wins."'),
    P('A computer would have questions. How big is the bonus? What happens after a double? Must you get exactly 50? Here is a clearer version:'),
    WORK('Algorithm', '1. Set the score of each player to 0', '2. The next player rolls two dice', '3. Add the two numbers to the score of that player', '4. If the two numbers are the same, add 10 as well', '5. If the score is more than 49, that player wins and the game stops', '6. Otherwise go back to step 2 with the other player'),
    H('brain', 'Which thinking skills did we use?'),
    TBL(['Skill', 'In this game'], ['Decomposition', 'Rolling, adding, checking the bonus and checking for a winner'], ['Pattern recognition', 'Each turn has the same steps, so we can use a loop'], ['Abstraction', 'The colour of the dice does not matter'], ['Algorithm', 'The numbered steps']),
    H('users', 'Test it on another pair'),
    P('Swap algorithms with another pair. Follow their steps <strong>exactly</strong>, even if you know the game. Mark every place where you had to guess. Then improve your own algorithm.'),
    WRITE(['In soccer a win gives 3 points, a draw gives 1 and a loss gives 0. Write an algorithm that works out the points for one match.', 4, 'Ask for the goals of both teams ✓. If our goals &gt; their goals, add 3 points ✓. Else, if our goals = their goals, add 1 point ✓. Else add 0 points ✓.'], ['Read the dice algorithm again. A player has 38 and rolls 4 and 4. What is the new score, and is the game over?', 3, '38 + 8 = 46 ✓, plus the bonus of 10 is 56 ✓. 56 is more than 49, so that player wins ✓.']),
  ], [
    ['What is the best test for your algorithm?', 'Someone else follows it exactly', 'You read it again very quickly', 'You count the number of words', 'Another person finds the places where the steps are not clear.'],
    ['Each turn in a game has the same steps. What does this tell you?', 'You can use a loop', 'You need more dice', 'You can skip the rules', 'Steps that repeat are a sign that you need a loop.'],
    ['Which instruction is the clearest?', 'If the score is more than 49, stop', 'Stop when somebody has enough', 'Play until it feels like the end', 'It gives an exact condition.'],
    ['Which detail can you leave out of the dice algorithm?', 'The colour of the dice', 'The number of dice', 'The size of the bonus', 'It has no effect on the score. Leaving it out is abstraction.'],
    ['3 points for a win, 1 for a draw. A team wins 2, draws 1 and loses 1. How many points?', '7', '6', '8', '2 × 3 + 1 × 1 + 0 = 7.'],
  ]);

  L(10, 'Codes and Symbols', 'Read a table to crack a pattern', [
    P('Symbols can stand for numbers, letters or ideas, as long as everybody uses the same table. You have already seen this in binary. Here is another system.'),
    H('grid-3x3', 'Two symbols make one digit'),
    P('In this secret system the row symbol comes first, and the column symbol comes second.'),
    TBL(['', '○', '△', '□', '☆', '◇'], ['<strong>▲</strong>', '0', '1', '2', '3', '4'], ['<strong>▼</strong>', '5', '6', '7', '8', '9']),
    UL('<strong>▼○</strong> is row ▼ and column ○, so it is 5.', '<strong>▲☆</strong> is row ▲ and column ☆, so it is 3.', 'The house number <strong>▲△ ▼□</strong> is 1 and 7, so it is 17.'),
    '<details class="el-q"><summary>What is the house number ▼☆ ▲○ ▲◇?</summary><div>▼☆ is 8, ▲○ is 0 and ▲◇ is 4, so the number is <strong>804</strong>.</div></details>\n',
    H('table', 'Why does this work?'),
    P('There are 2 row symbols and 5 column symbols, so there are 2 × 5 = 10 pairs. That is exactly enough for the digits 0 to 9. If you had 3 row symbols, you could make 3 × 5 = 15 pairs.'),
    H('qr-code', 'Symbols that you see every day'),
    UL('A <strong>barcode</strong> stands for the number of a product.', 'A <strong>QR code</strong> stands for text, often a web address.', '<strong>Emoji</strong> are stored as numbers, so your friend\'s phone knows which picture to show.'),
    H('key-round', 'One more: a shift code'),
    P('Move each letter 3 places on in the alphabet: A becomes D, B becomes E. The word <strong>ROBOT</strong> becomes <strong>URERW</strong>. To read it, move each letter 3 places back.'),
    WARN('Do not use it for real secrets.', 'There are only 25 possible shifts, so a computer can try all of them in less than a second.'),
    WRITE(['Write 29 in the secret system.', 2, '2 is ▲□ ✓ and 9 is ▼◇ ✓, so 29 is ▲□ ▼◇.'], ['The word <strong>FRGH</strong> was made with a shift of 3. What is the word? Show how you got it.', 2, 'Move each letter 3 back: F → C, R → O, G → D, H → E ✓. The word is CODE ✓.']),
  ], [
    ['Which digit is ▼△ in the table?', '6', '1', '5', 'Row ▼ and column △ give 6.'],
    ['How many different pairs can you make with 4 row symbols and 5 column symbols?', '20', '9', '45', '4 × 5 = 20.'],
    ['With a shift of 3, what does the letter M become?', 'P', 'J', 'O', 'M, N, O, P: three places on.'],
    ['Why must the sender and receiver have the same table?', 'Otherwise the symbols mean something else', 'Otherwise the message is too long', 'Otherwise the symbols cannot be drawn', 'A code only works if both sides agree on the meaning.'],
    ['Why is a shift code not safe?', 'There are only a few shifts to try', 'It uses letters and not numbers', 'It makes the message shorter', 'A computer can test all 25 shifts at once.'],
  ]);

  L(11, 'Measuring Distance with Sound', 'The ultrasonic sensor', [
    P('A bat finds its way in the dark by calling and listening for the echo. An <em>ultrasonic sensor</em> does the same. It sends out a sound that is too high for people to hear, and measures how long the echo takes.'),
    TOOL('parts', 'sonic buzzer led'),
    H('waves', 'From time to distance'),
    P('Sound moves through air at about 34 300 cm per second (343 m/s). The sound travels <strong>to</strong> the object and <strong>back</strong>, so we must halve the distance.'),
    WORK('The echo comes back after 0.002 seconds. How far away is the wall?', 'Total distance = 34 300 × 0.002 = 68.6 cm', 'Distance to the wall = 68.6 ÷ 2 = 34.3 cm'),
    P('You do not have to do this sum yourself. The <strong>ping</strong> block in the sonar extension does it, and gives you the answer in centimetres.'),
    TOOL('bit', 'distance'),
    H('wrench', 'Project: a distance meter or an alarm'),
    OL('Plan first: draw your model, list your parts and write the algorithm.', 'The sensor has four pins: power, GND, <strong>trig</strong> (send) and <strong>echo</strong> (receive). Check whether yours works with 3 V.', 'First show the distance when you press button A. Check it with a ruler at 10 cm, 20 cm and 50 cm.', 'Then add the <strong>if</strong> block and a buzzer or an LED.'),
    INFO('When does it fail?', 'soft things such as curtains absorb the sound, and a slanted surface sends the echo in another direction. Test your robot with different objects.'),
    WRITE(['Why do we divide the total distance by 2?', 2, 'The sound travels to the object and back ✓, so it covers the distance twice ✓.'], ['Describe one way in which a robot can use an ultrasonic sensor.', 2, 'A robot car measures the distance in front of it ✓ and stops or turns when something is too close ✓.']),
  ], [
    ['What does an ultrasonic sensor measure?', 'Distance', 'Temperature', 'Moisture', 'It uses the time that an echo takes to come back.'],
    ['Why can you not hear the sensor?', 'Its sound is too high for people to hear', 'Its sound is made of infrared light', 'Its sound only starts at 100 cm', 'Ultrasonic means above the range that people can hear.'],
    ['The sound travels 80 cm in total. How far is the object?', '40 cm', '80 cm', '160 cm', 'It goes there and back, so you must halve it.'],
    ['Which object is probably the hardest to measure?', 'A thick, soft curtain', 'A flat brick wall', 'A closed wooden door', 'Soft material absorbs the sound, so the echo is weak.'],
    ['How do you check that your sensor is correct?', 'Compare its reading with a ruler', 'Read the number twice very fast', 'Point it at a different colour', 'You need another measurement that you can trust.'],
  ]);

  L(11, 'A 30-Second Game Timer', 'Count down, keep score and announce the winner', [
    P('This program brings together almost everything you have learnt this year: events, variables, a loop, conditions and sound.'),
    H('timer', 'What must it do?'),
    UL('Shake: start a countdown from 30 to 0, and then make a sound.', 'Button A: one point for Team A. Button B: one point for Team B.', 'Buttons A and B together: show who won.'),
    TOOL('bit', 'timer'),
    H('calculator', 'Why does the loop work?'),
    P('The loop repeats 30 times. Each time it shows the time, waits 1 000 milliseconds (1 second) and takes 1 away. After 30 rounds, <strong>time</strong> is 0.'),
    TBL(['Loop', 'Shows', 'time after the loop'], ['1', '30', '29'], ['2', '29', '28'], ['…', '…', '…'], ['30', '1', '0']),
    WARN('It is a little slow.', 'It takes time to scroll a number across the small screen. So 30 rounds take longer than 30 seconds. If you need exact time, use the <strong>running time</strong> block and compare it with the time at the start.'),
    H('bug', 'Plan your tests'),
    TBL(['Test', 'What should happen'], ['Shake', 'The countdown starts at 30'], ['Press A twice and B once, then A + B', 'Team A has won'], ['Press A once and B once, then A + B', 'It is a draw'], ['Start a second game', 'Both scores are 0 again']),
    WRITE(['How many milliseconds are there in 5 seconds?', 1, '5 000 ✓'], ['The scores of the first game are still there when the second game starts. Which blocks do you add, and where?', 3, 'set teamA to 0 ✓ and set teamB to 0 ✓, at the start of the on shake event ✓.'], ['Change the plan so that the micro:bit beeps for each of the last 5 seconds.', 2, 'Add an if block inside the loop: if time &lt; 6 ✓, then play a short tone ✓.']),
  ], [
    ['How long is <strong>pause 1000 ms</strong>?', '1 second', '10 seconds', '1 minute', '1 000 milliseconds are 1 second.'],
    ['time is 30. The loop runs 12 times and takes 1 away each time. What is time?', '18', '12', '42', '30 − 12 = 18.'],
    ['Which event starts the countdown?', 'on shake', 'on button B pressed', 'on start', 'The program waits until someone shakes the micro:bit.'],
    ['Why should you write down your tests before you test?', 'You know what should happen in each case', 'The micro:bit reads the list of tests', 'The program then has fewer variables', 'You can compare what happens with what should happen.'],
    ['What must happen to the scores before a new game?', 'They must be set to 0', 'They must be added together', 'They must be shown twice', 'Otherwise the old points count in the new game.'],
  ]);

  L(12, 'Solve a Mystery with an IPO Table', 'Input, processing and output for real problems', [
    P('An <em>IPO table</em> helps you to plan. You write down what goes <strong>in</strong>, what must be <strong>done</strong> and what must come <strong>out</strong>.'),
    H('table', 'Three kinds of input, processing and output'),
    TBL(['Input', 'Processing', 'Output'], ['A key press or a mouse click', 'The CPU fetches, decodes and carries out instructions', 'A message on the screen'], ['A number that the user types', 'A calculation', 'The answer'], ['The test marks of a class', 'Work out the average', 'A printed report'], ['A reading from a sensor', 'Compare it with a threshold', 'A motor moves or a buzzer sounds']),
    H('square', 'Example: the area of a rectangle'),
    TBL(['Input', 'Processing', 'Output'], ['length<br>width', 'area = length × width', 'area']),
    TOOL('code', 'area'),
    H('search', 'The case of the missing trophy'),
    P('The netball trophy was in the glass cabinet at 14:00. At 15:00 it was gone. The cabinet was not broken. Here are your clues:'),
    UL('The cabinet can only be opened with a key. Only the caretaker, the coach and the principal have one.', 'The caretaker was at the shop from 13:30 to 15:30. The shop has a receipt and a video.', 'The principal was in a meeting with ten parents from 13:45 to 15:15.', 'The engraver\'s shop phoned: "The names are finished. You may fetch your trophy."'),
    P('Make an IPO table before you open the answer. What is your input? How do you process it? What is your output?'),
    '<details class="el-q"><summary>Show a possible answer</summary><div><strong>Input:</strong> the four clues and the times. <strong>Processing:</strong> only someone with a key could open the cabinet. The caretaker and the principal were somewhere else, and other people saw them. That leaves the coach. The phone call explains why. <strong>Output:</strong> the coach took the trophy to have the names engraved. Nobody stole it!</div></details>\n',
    INFO('What did you learn?', 'you used the same three steps as a computer. Good input matters: if one clue is false, your output is wrong too.'),
    WRITE(['Make an IPO table for a program that changes rand to dollars.', 3, 'Input: the amount in rand and the exchange rate ✓. Processing: divide the rand by the number of rand for one dollar ✓. Output: the amount in dollars ✓.'], ['Make an IPO table for an automatic tap.', 3, 'Input: the sensor detects hands ✓. Processing: is there a hand under the tap? ✓ Output: the tap opens or closes ✓.']),
  ], [
    ['What does IPO stand for?', 'Input, processing, output', 'Internet, program, online', 'Input, printing, order', 'It is a way to plan a program.'],
    ['A program works out the average of five marks. What is the input?', 'The five marks', 'The average', 'Adding and dividing', 'The average is the output, and the calculation is the processing.'],
    ['Length is 9 cm and width is 4 cm. What is the output of the area program?', '36', '13', '26', '9 × 4 = 36. The unit is square centimetres.'],
    ['One of the clues is false. What can happen?', 'The conclusion can be wrong', 'The conclusion is still right', 'The processing step disappears', 'Wrong input leads to wrong output.'],
    ['When do you make an IPO table?', 'Before you write the code', 'After the program is finished', 'Only when there is a bug', 'It is a planning tool.'],
  ]);

  L(12, 'Digital Dilemmas', 'What would you do?', [
    P('A <em>dilemma</em> is a difficult choice. Often there is no perfect answer, but some choices are kinder, safer and more honest than others. Read each story, talk about it, and then compare your ideas with ours.'),
    H('message-square-warning', '1. A friend who posts hurtful things'),
    P('Mpho sees that a good friend, Sam, posts untrue and hurtful things about another learner. Should Mpho say something in public, talk to Sam privately, or do nothing?'),
    '<details class="el-q"><summary>Ideas to compare</summary><div>A private talk is usually a good first step. Sam can listen without feeling attacked in front of everyone, and can still take the post down. A public comment may start a bigger fight. Doing nothing lets the learner get hurt. If Sam does not stop, Mpho should tell an adult.</div></details>\n',
    H('users', '2. Bullying in a group chat'),
    P('Alex sees that a classmate is being bullied in a group chat. Forty people can see it, and nobody says anything.'),
    '<details class="el-q"><summary>Ideas to compare</summary><div>Someone who sees bullying and says nothing is called a <strong>bystander</strong>. Alex can send the classmate a kind private message, take screenshots, report the messages in the app and tell a teacher or parent. Alex should not bully the bully.</div></details>\n',
    H('map-pin', '3. A useful app that wants to know too much'),
    P('Emily wants a free drawing app. It asks for access to her contacts, her location and her microphone.'),
    '<details class="el-q"><summary>Ideas to compare</summary><div>A drawing app does not need any of these. Emily can say no to each permission and see if the app still works, look for another app, or ask an adult to read the privacy policy with her. "Free" apps often earn money from your data.</div></details>\n',
    H('gamepad-2', '4. Always online'),
    P('Chris plays games for hours every day. His marks are dropping, he sleeps badly and he gets angry when someone switches off the Wi-Fi.'),
    '<details class="el-q"><summary>Ideas to compare</summary><div>These are signs of unhealthy use. Chris can set a time limit, keep the phone out of the bedroom at night, turn off notifications and plan things with friends offline. If he cannot do it alone, he should ask someone he trusts for help.</div></details>\n',
    TIP('Four questions for any dilemma:', '1. Who can get hurt? 2. Is it honest and legal? 3. How would I feel if it happened to me? 4. Whom can I ask for help?'),
    WRITE(['Choose one of the four stories. Give two possible actions and one likely result of each.', 4, 'Two sensible actions ✓✓ and a likely result for each ✓✓. For example: Alex reports the messages, and the app can remove them. Alex sends a kind message, and the classmate feels less alone.'], ['Give two signs that someone spends too much time online.', 2, 'Any two: poor sleep ✓, lower marks ✓, no time for friends or sport, anger when the device is taken away.']),
  ], [
    ['What is a bystander?', 'Someone who sees bullying and does nothing', 'Someone who sends hurtful messages', 'Someone who manages a group chat', 'A bystander can become a helper by supporting the person or telling an adult.'],
    ['A torch app asks for your contacts. What should you do?', 'Say no, because it does not need them', 'Say yes, because the app is free', 'Send it only a few of your contacts', 'Give an app only the permissions that it really needs.'],
    ['Why is a private talk often a good first step?', 'The other person can listen without an audience', 'Nobody will ever know what you have said', 'The app cannot record any private messages', 'People often defend themselves when others are watching.'],
    ['How do many free apps earn money?', 'From your data and from advertising', 'From the electricity of your phone', 'From the shop that sold your phone', 'Your information is valuable to advertisers.'],
    ['Which habit helps against too much screen time?', 'Keep the phone out of the bedroom at night', 'Turn on every notification you can find', 'Play only games that never come to an end', 'You sleep better without a phone next to your bed.'],
  ]);

  L(12, 'How Technology Changes Our Lives', 'Past, present and future', [
    P('Ask your grandparents how they sent a message to family far away when they were your age. A letter took days or weeks. You can do it in a second.'),
    H('history', 'Then and now'),
    TBL(['', 'About 50 years ago', 'Today'], ['Communication', 'Letters and telephones with a cord', 'Messages and video calls'], ['Work', 'Typewriters and paper files', 'Computers, and some people work from home'], ['Learning', 'Books in the library', 'Online lessons, videos and AI helpers'], ['Shopping', 'Cash in a shop', 'Cards, apps and delivery'], ['Health', 'Paper records at the clinic', 'Scans, health apps and doctors by video'], ['Fun', 'One or two TV channels, or none', 'Streaming and online games']),
    H('bot', 'Chatbots in learning and entertainment'),
    P('A chatbot can explain a sum in another way, practise a language with you, or play a character in a story. But it can also make mistakes and sound very sure of itself. Use it to help you think, not to think for you, and check important facts.'),
    H('scale', 'Not everyone has the same chance'),
    P('Many homes in South Africa do not have a computer or cheap data. The gap between people who have access to technology and people who do not is called the <em>digital divide</em>. Free Wi-Fi at libraries and schools helps to make it smaller.'),
    H('telescope', 'Look ahead'),
    UL('Which jobs will change because of AI and robots?', 'What must we do about privacy when more devices have cameras?', 'How do we recycle old phones safely? Electronic waste (<em>e-waste</em>) contains metals that can poison soil and water.'),
    H('mic', 'Interview project'),
    P('Interview someone older than 50. Ask five questions about how technology changed the way they work, learn, shop and stay in touch. Ask what is better now, and also what they miss. Present what you learnt on one page.'),
    WRITE(['Name one way in which technology made life better and one way in which it made life harder. Explain each.', 4, 'For example: better, because we can see family far away on a video call ✓✓. Harder, because people expect an answer at any time, so it is difficult to rest ✓✓.'], ['What is the digital divide? Give one way to make it smaller.', 2, 'It is the gap between people who have access to technology and people who do not ✓. Free Wi-Fi at schools and libraries makes it smaller ✓.']),
  ], [
    ['What is the digital divide?', 'The gap between people with and without access', 'The line between two parts of a screen', 'The difference between a phone and a tablet', 'Not everyone has a device, electricity or data.'],
    ['Why should you check what a chatbot tells you?', 'It can be wrong and still sound sure', 'It is not allowed to use any facts', 'It can only answer in one language', 'Always check important facts in another source.'],
    ['What is e-waste?', 'Old electronic devices that are thrown away', 'Emails that you never want to read again', 'Electricity that a computer does not use', 'It must be recycled safely, because it can contain poisonous metals.'],
    ['Which change made it possible for many people to work from home?', 'Fast internet and video calls', 'Cheaper paper and typewriters', 'More post offices in every town', 'They can share files and meet online.'],
    ['Which sentence is the most balanced?', 'Technology solves problems and also makes new ones', 'Technology only makes the lives of people better', 'Technology only makes the lives of people worse', 'A good argument looks at both sides.'],
  ]);

  L(12, 'Binary Bingo and Final Challenge', 'Practise binary and look back at the year', [
    P('You have reached the end of Grade 7 Coding and Robotics. Let us finish with a game and some mixed questions.'),
    H('trophy', 'Binary bingo'),
    OL('Draw a grid of 5 by 5. Write a different binary number between 1 and 1000000 (64) in each block. The block in the middle is free.', 'The caller calls <strong>decimal</strong> numbers from 1 to 64.', 'If you have that number in binary, cross it out.', 'The first player with a full row, column or diagonal shouts "Bingo!". Check the numbers before you hand out the prize.'),
    P('You can make your cards in Paint or in a spreadsheet. Warm up here first:'),
    TOOL('binary', 'cards'),
    H('hand', 'Count to 1 023 on your fingers'),
    P('A finger that is up is 1, and a finger that is down is 0. From right to left your fingers are worth 1, 2, 4, 8, 16, 32, 64, 128, 256 and 512. With all ten up you have 1 023. That is one less than 1 024, the next place.'),
    H('eye-off', 'Binary with other symbols'),
    P('Binary does not need the digits 0 and 1. Any two signs will do. If ✓ is 1 and ✗ is 0, then ✓✗✓✓ is 1011, which is 8 + 2 + 1 = 11.'),
    TOOL('binary', 'code'),
    H('clipboard-check', 'Mixed revision'),
    WRITE(['Change 100110 to decimal and 45 to binary.', 4, '100110 = 32 + 4 + 2 ✓ = 38 ✓. 45 = 32 + 8 + 4 + 1 ✓ = 101101 ✓.'], ['A robot must stop when something is closer than 15 cm. Name the sensor, write the condition and name the actuator.', 3, 'Ultrasonic sensor ✓; distance &lt; 15 ✓; motors ✓.'], ['Trace this program: set a to 1; repeat 5: set a to a × 2; say a.', 3, 'a becomes 2, 4, 8, 16, 32 ✓✓. It says 32 ✓. These are the binary place values!'], ['Give one example each of input, processing, output and storage when you take a photo with a phone.', 4, 'Input: the camera takes in light ✓. Processing: the phone changes it into digital data ✓. Output: the photo appears on the screen ✓. Storage: it is saved in the memory of the phone ✓.']),
  ], [
    ['What is 11111 in binary as a decimal number?', '31', '32', '15', '16 + 8 + 4 + 2 + 1 = 31.'],
    ['What is 40 in binary?', '101000', '100100', '110000', '40 = 32 + 8.'],
    ['If ☺ = 1 and ☹ = 0, what is ☺☺☹?', '6', '3', '5', '110 in binary is 4 + 2 = 6.'],
    ['What is the biggest number that you can show with 6 bits?', '63', '64', '60', '32 + 16 + 8 + 4 + 2 + 1 = 63.'],
    ['A binary number gets an extra 0 at the end. What happens to its value?', 'It doubles', 'It stays the same', 'It becomes ten times larger', 'Every 1 moves to a place that is worth twice as much: 11 is 3 and 110 is 6.'],
  ]);

  window.CC_GR7_LESSONS = out;
})();
