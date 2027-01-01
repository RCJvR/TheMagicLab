{
  next: 'Next', again: 'Play again', right: 'Correct!', notQuite: 'Not quite.',
intro: "Three activities: put the party tasks in order, find the trick with the house, and draw patterns with coordinates.",
s1tag: "Explore 1 · Order",
s1title: "From Idea to Birthday",
s1how: "A month is long, but everything depends on something else. You can’t invite people before you know where the party is.",
s1predict: "<strong>Think first:</strong> What is the very first thing that you have to know? <strong>Then tap the tasks in order.</strong>",
s2tag: "Explore 2 · Draw",
s2title: "The House Without Lifting",
s2how: "Draw the whole house with the cross in one go. You may not lift the pen, and you may not draw a line twice.",
s2predict: "<strong>Think first:</strong> Does it matter in which corner you begin? <strong>Then tap the corners one by one.</strong>",
s3tag: "Explore 3 · Code",
s3title: "Draw with Coordinates",
s3how: "When the pen is down, “go to x y” draws a straight line to that point.",
s3predict: "<strong>Think first:</strong> Which corner has a negative x and a positive y? <strong>Then complete the drawing.</strong>",
o1: {"ask":"What has to be done next?","s":[["1 month before: choose the date, and decide how much money there is","Everything else depends on the day and the budget."],["4 weeks before: book the community hall","You can only give people an address when you have a place."],["3 weeks before: make the guest list and send the invitations","The date, the time and the place are now known."],["1 week before: count who is coming, and write the shopping list","Without a number you buy too much or too little."],["1 day before: bake the cake and blow up the balloons","A cake that is a week old tastes stale."],["On the day, 1 hour before: put out the plates and switch on the music","Now the guests can come."],["After the party: clean up, and say thank you","This belongs to the plan too!"]]},
m3: [{"goal":"The plane draws the house from the bottom right. The <b>last two lines</b> are missing. Each line may be drawn <b>only once</b>.","tip":"The pen stands at the point (0, 90), the tip of the roof. Which two lines aren’t there yet? Use “go to” twice.","win":"Eight lines, no lifting, nothing twice.","h":["First the other side of the roof: from the tip to the top left corner (-100, 10).","Then the last wall: from the top left corner straight down to (-100, -110).","A line has been drawn twice. Each of the eight lines may be drawn only once."]},{"goal":"Now a firework for the party! Let this pattern repeat <b>forever</b>, and <b>change the pen colour by 1</b> after every round.","tip":"Put turn, move, turn, move in a “forever” block, and below them “change pen colour by 1”.","win":"Four small steps, and the loop makes a work of art.","h":["The pattern must go on and on. Use “forever”.","The colour must change a little in every round: change pen colour by 1, inside the loop."]}]
}
